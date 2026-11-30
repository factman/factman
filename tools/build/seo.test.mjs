// SEO check on the prerendered pages (ETE-112, audited in ETE-128): every page has one title, its own description, a
// canonical URL on the production origin, and the Open Graph and Twitter tags with the image, its
// size and alt. The not-found page is noindex with no canonical URL; a preview build is noindex
// everywhere. Runs in pnpm test:build (preview) and pnpm test:build-production.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { DIST, PREVIEW_LIKE } from './inline-scripts.mjs';

const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const projects = JSON.parse(readFileSync('src/data/projects.json', 'utf8'));
const services = JSON.parse(readFileSync('src/data/services.json', 'utf8'));

/** Every indexable prerendered page, by path. */
const PAGES = [
  '/',
  '/services',
  '/projects',
  '/blog',
  '/privacy',
  ...services.map((s) => `/services/${s.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
];

/** Detail pages: their tags come from the project or service. */
const DETAIL = /^\/(services|projects)\/./;

const file = (path) => join(DIST, path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);

const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

/** The head of a built page: titles, canonical links, and meta content by name or property. */
function head(html) {
  const part = html.slice(0, html.indexOf('</head>'));
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
  const meta = {};
  for (const [tag] of part.matchAll(/<meta\s[^>]*>/g)) {
    const key = attr(tag, 'name') ?? attr(tag, 'property');
    if (key) (meta[key] ??= []).push(decode(attr(tag, 'content') ?? ''));
  }
  return {
    titles: [...part.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => decode(m[1])),
    canonicals: [...part.matchAll(/<link\s[^>]*rel="canonical"[^>]*>/g)].map((m) =>
      attr(m[0], 'href'),
    ),
    meta,
  };
}

const robots = PREVIEW_LIKE ? 'noindex' : site.robots;

test('every page has one title, its own description and a canonical URL', () => {
  const descriptions = new Map();
  for (const path of PAGES) {
    assert.ok(existsSync(file(path)), `${path} is not prerendered`);
    const { titles, canonicals, meta } = head(readFileSync(file(path), 'utf8'));
    assert.equal(titles.length, 1, `${path}: ${titles.length} titles`);
    assert.ok(titles[0].endsWith(site.name), `${path}: title ${titles[0]}`);
    assert.deepEqual(canonicals, [`${site.url}${path}`], `${path}: canonical`);
    assert.equal(meta.description?.length, 1, `${path}: description tags`);
    const [description] = meta.description;
    // Route descriptions are written to 50 to 160 characters; detail pages use the data's summary.
    if (!DETAIL.test(path)) {
      assert.ok(description.length >= 50 && description.length <= 160, `${path}: ${description}`);
    }
    assert.ok(!descriptions.has(description), `${path} repeats ${descriptions.get(description)}`);
    descriptions.set(description, path);
    assert.deepEqual(meta.robots, [robots], `${path}: robots`);
  }
});

test('every page has Open Graph and Twitter tags, with the image, its size and alt', () => {
  const image = `${site.url}/assets/${site.ogImage}`;
  for (const path of PAGES) {
    const { titles, meta } = head(readFileSync(file(path), 'utf8'));
    const one = (key) => {
      assert.equal(meta[key]?.length, 1, `${path}: ${key} appears ${meta[key]?.length ?? 0} times`);
      return meta[key][0];
    };
    assert.equal(one('og:title'), titles[0], path);
    assert.equal(one('twitter:title'), titles[0], path);
    assert.equal(one('og:description'), one('description'), path);
    assert.equal(one('twitter:description'), one('description'), path);
    assert.equal(one('og:url'), `${site.url}${path}`, path);
    assert.equal(one('og:site_name'), site.name, path);
    assert.equal(one('og:locale'), site.locale, path);
    assert.equal(one('og:type'), DETAIL.test(path) ? 'article' : 'website');
    assert.equal(one('og:image'), image, path);
    assert.equal(one('og:image:width'), '1200', path);
    assert.equal(one('og:image:height'), '630', path);
    assert.equal(one('og:image:alt'), site.ogImageAlt, path);
    assert.equal(one('twitter:card'), 'summary_large_image', path);
    assert.equal(one('twitter:image'), image, path);
    assert.equal(one('twitter:image:alt'), site.ogImageAlt, path);
  }
  assert.ok(existsSync(join('src/assets', site.ogImage)), `src/assets/${site.ogImage} is missing`);
});

test('detail pages take their title and description from their data', () => {
  for (const [kind, items] of [
    ['services', services],
    ['projects', projects],
  ]) {
    for (const item of items) {
      const { titles, meta } = head(readFileSync(file(`/${kind}/${item.slug}`), 'utf8'));
      assert.equal(titles[0], site.titleTemplate.replace('%s', item.title));
      assert.deepEqual(meta.description, [item.summary]);
    }
  }
});

test('the not-found page is noindex, with no canonical URL', () => {
  for (const page of ['404.html', '404/index.html']) {
    const { canonicals, meta } = head(readFileSync(join(DIST, page), 'utf8'));
    assert.deepEqual(meta.robots, ['noindex'], page);
    assert.deepEqual(canonicals, [], page);
  }
});

// ETE-113: sitemap.xml, robots.txt and the structured data.
test('sitemap.xml lists every indexable page by its canonical URL, and not the 404 page', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const path of PAGES) assert.ok(locs.includes(`${site.url}${path}`), `${path} is missing`);
  assert.ok(!locs.some((u) => /\/404\b/.test(u)), 'the not-found page is in the sitemap');
  assert.equal(new Set(locs).size, locs.length, 'the sitemap repeats a URL');
});

test('robots.txt disallows a preview, and points to the sitemap in production', () => {
  const txt = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  if (PREVIEW_LIKE) assert.match(txt, /^Disallow: \/$/m);
  else assert.ok(txt.includes(`Sitemap: ${site.url}/sitemap.xml`), txt);
});

/** The page's JSON-LD block, parsed. */
const jsonLd = (path) => {
  const html = readFileSync(file(path), 'utf8');
  const raw = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  return raw && JSON.parse(raw);
};

test('the home page describes the Person and the WebSite, with a city and country only', () => {
  const data = jsonLd('/');
  assert.ok(data, 'no JSON-LD on the home page');
  assert.equal(data['@context'], 'https://schema.org');
  const types = data['@graph'].map((n) => n['@type']);
  assert.deepEqual(types, ['Person', 'WebSite']);
  const [person] = data['@graph'];
  assert.equal(person.address.streetAddress, undefined);
  assert.ok(person.sameAs.length > 0);
});

test('each service page describes its Service, provided by the Person, with breadcrumbs', () => {
  for (const s of services) {
    const path = `/services/${s.slug}`;
    const [service, crumbs] = jsonLd(path)['@graph'];
    assert.equal(service['@type'], 'Service', s.slug);
    assert.equal(service.name, s.title);
    assert.equal(service.provider['@id'], `${site.url}/#person`);
    checkBreadcrumbs(crumbs, ['Home', 'Services', s.title], path);
  }
});

test('each project page describes its work by the Person, with breadcrumbs (ETE-128)', () => {
  for (const p of projects) {
    const path = `/projects/${p.slug}`;
    const [work, crumbs] = jsonLd(path)['@graph'];
    const open = p.visibility === 'public' && p.links.source;
    assert.equal(work['@type'], open ? 'SoftwareSourceCode' : 'CreativeWork', p.slug);
    assert.equal(work.name, p.title);
    assert.equal(work.description, p.summary);
    assert.equal(work.url, `${site.url}${path}`);
    assert.equal(work.author['@id'], `${site.url}/#person`);
    assert.equal(work.codeRepository, open ? p.links.source : undefined, p.slug);
    if (p.visibility === 'private') assert.equal(work.sameAs, undefined, p.slug);
    checkBreadcrumbs(crumbs, ['Home', 'Projects', p.title], path);
  }
});

/** A BreadcrumbList whose items are, in order, the named pages, each a prerendered page. */
function checkBreadcrumbs(list, names, path) {
  assert.equal(list['@type'], 'BreadcrumbList', path);
  const items = list.itemListElement;
  assert.deepEqual(
    items.map((i) => i.name),
    names,
    path,
  );
  items.forEach((item, i) => {
    assert.equal(item['@type'], 'ListItem');
    assert.equal(item.position, i + 1);
    assert.ok(
      PAGES.some((page) => item.item === `${site.url}${page}`),
      `${path}: ${item.item}`,
    );
  });
  assert.equal(items.at(-1).item, `${site.url}${path}`, path);
}

test('every structured-data block is valid JSON-LD on schema.org', () => {
  for (const path of PAGES) {
    const data = jsonLd(path);
    if (!data) continue;
    assert.equal(data['@context'], 'https://schema.org', path);
    for (const node of data['@graph'] ?? [data])
      assert.ok(node['@type'], `${path}: a node has no @type`);
  }
});

test('every page has its own title and exactly one h1 (ETE-128)', () => {
  const titles = new Map();
  for (const path of [...PAGES, '/404']) {
    const html = readFileSync(path === '/404' ? join(DIST, '404.html') : file(path), 'utf8');
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    assert.equal(h1, 1, `${path}: ${h1} h1 elements`);
    const [title] = head(html).titles;
    assert.ok(!titles.has(title), `${path} repeats the title of ${titles.get(title)}`);
    titles.set(title, path);
  }
});

test('every internal link and asset on every page resolves to a built file (ETE-128)', () => {
  const exists = (path) => {
    const clean = decodeURIComponent(path.split(/[?#]/)[0]).replace(/\/$/, '');
    if (clean === '') return existsSync(join(DIST, 'index.html'));
    return (
      existsSync(join(DIST, clean, 'index.html')) ||
      (existsSync(join(DIST, clean)) && !clean.endsWith('/'))
    );
  };
  for (const path of [...PAGES, '/404']) {
    const html = readFileSync(path === '/404' ? join(DIST, '404.html') : file(path), 'utf8');
    for (const [, url] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
      assert.ok(exists(decode(url)), `${path} links to ${url}, which isn't built`);
    }
    // <base href="/"> makes bare file names (scripts, styles) root-relative.
    for (const [, url] of html.matchAll(
      /\s(?:href|src)="((?:chunk|main|styles|polyfills)-[^"]+)"/g,
    )) {
      assert.ok(exists(`/${url}`), `${path} loads ${url}, which isn't built`);
    }
  }
});
