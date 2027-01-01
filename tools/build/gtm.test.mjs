// Google Tag Manager in the HTML (ETE-120): every prerendered page carries Google's snippet first
// in <head> and its <noscript> iframe at the start of <body>, with the IDs, consent cookie and policy
// version site.json holds (src/index.html repeats them, as a static file must). The snippet runs only
// on pages the prerender marks <html data-analytics="gtm">: production builds, not previews. Runs in pnpm test:build (preview) and
// pnpm test:build-production.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { BUILD_VARIANT, DIST } from './inline-scripts.mjs';

const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const { gtmId, ga4Id } = site.analytics;

/** Every prerendered page under dist, except the tools (Storybook, reports). */
function pages(dir = DIST) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory())
      return ['storybook', 'coverage', 'playwright'].includes(name) ? [] : pages(path);
    return name.endsWith('.html') && name !== 'index.csr.html' ? [path] : [];
  });
}

test('every page has the GTM snippet first in <head>, with site.json values', () => {
  const files = pages();
  assert.ok(files.length > 0, 'no prerendered pages in dist');
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>'));
    const first = head.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? '';
    assert.match(
      first,
      /googletagmanager\.com\/gtm\.js\?id=/,
      `${file}: GTM is not the first script`,
    );
    assert.ok(first.includes(`'${gtmId}'`), `${file}: GTM id is not ${gtmId}`);
    assert.ok(first.includes(`'${ga4Id}'`), `${file}: GA4 id is not ${ga4Id}`);
    assert.ok(first.includes(`${site.consent.cookie}=`), `${file}: consent cookie name`);
    assert.ok(
      first.includes(`localStorage.getItem('${site.consent.cookie}')`),
      `${file}: consent fallback in localStorage`,
    );
    assert.ok(
      first.includes(`c.version !== ${site.consent.version}`),
      `${file}: consent version is not ${site.consent.version}`,
    );
    // Only where the prerender marked the page (builds with analytics on).
    assert.ok(
      first.includes("if (mode !== 'gtm' && mode !== 'gtm-debug') return;"),
      `${file}: build guard`,
    );
    assert.ok(
      first.includes("if (mode === 'gtm-debug') gtag('set', { debug_mode: true });"),
      `${file}: debug mode for the dev build`,
    );
    // GA4 stays off until analytics is allowed.
    assert.ok(first.includes("w['ga-disable-' + ga] = !analytics"), `${file}: ga-disable`);
    // The script URL goes through the Trusted Types policy the CSP lists.
    assert.ok(first.includes("createPolicy('fm-gtm'"), `${file}: fm-gtm policy`);
  }
});

test('every page has the GTM <noscript> iframe at the start of <body>', () => {
  for (const file of pages()) {
    const html = readFileSync(file, 'utf8');
    const body = html.slice(html.indexOf('</head>'));
    // Angular's prerender puts its event-replay contract first in <body>; the iframe comes
    // straight after it, before the app.
    const iframe = body.search(
      new RegExp(
        `<noscript\\s*><iframe[^>]*src="https://www\\.googletagmanager\\.com/ns\\.html\\?id=${gtmId}"`,
      ),
    );
    assert.ok(iframe > 0, `${file}: no GTM noscript iframe in <body>`);
    assert.ok(
      iframe < body.indexOf('<fm-root'),
      `${file}: the noscript iframe is not before the app`,
    );
  }
});

test('only builds with analytics on mark their pages for GTM, the dev build for debug mode', () => {
  const mark = { production: 'gtm', dev: 'gtm-debug' }[BUILD_VARIANT] ?? null;
  for (const file of pages()) {
    const html = readFileSync(file, 'utf8');
    const found = /<html[^>]*\sdata-analytics="([^"]*)"/.exec(html)?.[1] ?? null;
    assert.equal(found, mark, `${file}: data-analytics is ${found}, not ${mark}`);
  }
});

test("the CSP lets GTM's noscript iframe and its policy in", () => {
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const app = vercel.headers.find(
    (h) => h.source === '/((?!(?:storybook|coverage|playwright)(?:/|$)).*)' && h.has,
  );
  const csp = app.headers.find((h) => h.key === 'Content-Security-Policy').value;
  assert.match(csp, /frame-src [^;]*https:\/\/www\.googletagmanager\.com/);
  assert.match(csp, /trusted-types [^;]*\bfm-gtm\b/);
  assert.match(csp, /script-src [^;]*https:\/\/www\.googletagmanager\.com/);
});
