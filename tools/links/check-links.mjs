// Link checker (ETE-131): reads the live site's sitemap, fetches every page and checks every link
// and asset on it. Internal URLs must answer 200; external ones must answer below 400. Hosts that
// refuse automated requests (LinkedIn's 999, rate limits) are reported as unverified, not broken.
//
//   node tools/links/check-links.mjs [--site https://www.factman.dev] [--report links-report.md]
//
// Exit code 1 when a link is broken. The weekly workflow (.github/workflows/link-check.yml) opens or
// updates an issue with the report; docs/scheduled-jobs.md says how to run or disable it.
import { writeFileSync } from 'node:fs';

const TIMEOUT_MS = 15_000;
const CONCURRENCY = 8;
const USER_AGENT = 'factman-link-check (+https://github.com/factman/factman)';
/** Answers that mean "won't tell a bot", not "gone". */
const UNVERIFIABLE = new Set([401, 403, 429, 999]);
const SKIP = /^(mailto:|tel:|javascript:|data:|#)/i;

/** The page URLs listed in a sitemap. */
export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => decode(m[1]));
}

/** Every link and asset URL in a page (href, src, the first srcset candidate), absolute. */
export function extractLinks(html, pageUrl) {
  const found = new Set();
  // Relative URLs resolve against <base href> when the page has one (Angular's is "/").
  const base = /<base\s[^>]*href="([^"]*)"/i.exec(html)?.[1];
  const resolveFrom = base ? new URL(decode(base), pageUrl).href : pageUrl;
  const add = (raw) => {
    const value = decode(raw.trim());
    if (!value || SKIP.test(value)) return;
    try {
      const url = new URL(value, resolveFrom);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
      url.hash = '';
      found.add(url.href);
    } catch {
      /* not a URL */
    }
  };
  // Resource hints and <base> itself aren't links a visitor follows.
  const body = html
    .replace(/<link[^>]+rel="(?:preconnect|dns-prefetch)"[^>]*>/gi, '')
    .replace(/<base\s[^>]*>/gi, '');
  for (const m of body.matchAll(/\s(?:href|src)="([^"]*)"/gi)) add(m[1]);
  for (const m of body.matchAll(/\ssrcset="([^"]*)"/gi))
    for (const candidate of m[1].split(',')) add(candidate.trim().split(/\s+/)[0] ?? '');
  return [...found];
}

/** `ok`, `unverified` or `broken`, from the URL's origin and the answer's status (0: no answer). */
export function classify(url, status, siteOrigin) {
  const internal = new URL(url).origin === siteOrigin;
  if (internal) return status === 200 ? 'ok' : 'broken';
  if (status >= 200 && status < 400) return 'ok';
  if (UNVERIFIABLE.has(status)) return 'unverified';
  return 'broken';
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
}

async function request(url, method) {
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    headers: { 'user-agent': USER_AGENT, accept: '*/*' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await response.body?.cancel();
  return response.status;
}

/** The status a URL answers with: HEAD first, GET when HEAD isn't allowed or fails; 0 on error. */
async function status(url) {
  try {
    const head = await request(url, 'HEAD');
    if (head < 400) return head;
  } catch {
    /* try GET */
  }
  try {
    return await request(url, 'GET');
  } catch {
    return 0;
  }
}

async function pool(items, worker) {
  const results = [];
  let next = 0;
  const run = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await worker(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, run));
  return results;
}

/** Checks the site; returns the per-URL results and the pages each URL is on. */
export async function checkSite(site) {
  const origin = new URL(site).origin;
  const sitemap = await fetch(new URL('/sitemap.xml', origin), {
    headers: { 'user-agent': USER_AGENT },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!sitemap.ok) throw new Error(`sitemap.xml answered ${sitemap.status}`);
  const pages = sitemapUrls(await sitemap.text());
  const where = new Map();
  await pool(pages, async (page) => {
    const response = await fetch(page, {
      headers: { 'user-agent': USER_AGENT },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const html = await response.text();
    for (const link of [page, ...extractLinks(html, page)]) {
      if (!where.has(link)) where.set(link, new Set());
      if (link !== page) where.get(link).add(new URL(page).pathname);
    }
  });
  const urls = [...where.keys()].sort();
  const results = await pool(urls, async (url) => {
    const code = await status(url);
    return { url, status: code, result: classify(url, code, origin), pages: [...where.get(url)] };
  });
  return { site: origin, pages: pages.length, results };
}

/** The Markdown report (used as the issue body). */
export function report({ site, pages, results }) {
  const broken = results.filter((r) => r.result === 'broken');
  const unverified = results.filter((r) => r.result === 'unverified');
  const row = (r) =>
    `| ${r.url} | ${r.status || 'no answer'} | ${r.pages.slice(0, 3).join(', ')}${r.pages.length > 3 ? ', …' : ''} |`;
  const table = (rows) => ['| URL | Status | On pages |', '| --- | --- | --- |', ...rows.map(row)];
  return [
    `Link check of ${site}: ${pages} pages, ${results.length} URLs, ${broken.length} broken, ${unverified.length} unverified.`,
    '',
    ...(broken.length ? ['## Broken', '', ...table(broken), ''] : ['No broken links.', '']),
    ...(unverified.length
      ? [
          '## Unverified',
          '',
          'These hosts refuse automated requests; open them by hand if in doubt.',
          '',
          ...table(unverified),
          '',
        ]
      : []),
  ].join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (name, fallback) => {
    const i = process.argv.indexOf(name);
    return i > -1 ? process.argv[i + 1] : fallback;
  };
  const summary = await checkSite(arg('--site', 'https://www.factman.dev'));
  const text = report(summary);
  const out = arg('--report');
  if (out) writeFileSync(out, `${text}\n`);
  console.log(text);
  process.exitCode = summary.results.some((r) => r.result === 'broken') ? 1 : 0;
}
