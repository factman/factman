import assert from 'node:assert/strict';
import { test } from 'node:test';

import { classify, extractLinks, report, sitemapUrls } from './check-links.mjs';

const SITE = 'https://www.factman.dev';

test('reads page URLs from a sitemap', () => {
  const xml = `<urlset><url><loc>${SITE}/</loc></url><url><loc> ${SITE}/blog?a=1&amp;b=2 </loc></url></urlset>`;
  assert.deepEqual(sitemapUrls(xml), [`${SITE}/`, `${SITE}/blog?a=1&b=2`]);
});

test('extracts links and assets against <base href>, without hints or non-web schemes', () => {
  const html = `<head><base href="/"><link rel="preconnect" href="https://fonts.example">
    <link rel="stylesheet" href="styles-1.css"><script src="main-2.js"></script></head>
    <a href="/services#top">S</a><a href="mailto:a@b.c">M</a><a href="tel:+1">T</a><a href="#x">H</a>
    <a href="https://github.com/factman">G</a>
    <img src="/a.webp" srcset="/a-1x.webp 1x, /a-2x.webp 2x">`;
  assert.deepEqual(extractLinks(html, `${SITE}/projects/x`).sort(), [
    'https://github.com/factman',
    `${SITE}/a-1x.webp`,
    `${SITE}/a-2x.webp`,
    `${SITE}/a.webp`,
    `${SITE}/main-2.js`,
    `${SITE}/services`,
    `${SITE}/styles-1.css`,
  ]);
});

test('resolves relative links from the page when there is no <base>', () => {
  assert.deepEqual(extractLinks('<a href="next">n</a>', `${SITE}/blog/`), [`${SITE}/blog/next`]);
});

test('internal links must be 200; external below 400; bot refusals are unverified', () => {
  assert.equal(classify(`${SITE}/services`, 200, SITE), 'ok');
  assert.equal(classify(`${SITE}/contact`, 404, SITE), 'broken');
  assert.equal(classify(`${SITE}/old`, 301, SITE), 'broken');
  assert.equal(classify('https://github.com/x', 200, SITE), 'ok');
  assert.equal(classify('https://github.com/x', 404, SITE), 'broken');
  assert.equal(classify('https://example.com', 0, SITE), 'broken');
  assert.equal(classify('https://www.linkedin.com/in/x', 999, SITE), 'unverified');
  assert.equal(classify('https://x.com/x', 403, SITE), 'unverified');
});

test('reports broken and unverified URLs with the pages they are on', () => {
  const text = report({
    site: SITE,
    pages: 2,
    results: [
      { url: `${SITE}/contact`, status: 404, result: 'broken', pages: ['/a', '/b', '/c', '/d'] },
      { url: 'https://www.linkedin.com/in/x', status: 999, result: 'unverified', pages: ['/'] },
      { url: `${SITE}/`, status: 200, result: 'ok', pages: [] },
    ],
  });
  assert.match(text, /2 pages, 3 URLs, 1 broken, 1 unverified/);
  assert.match(text, /\| https:\/\/www\.factman\.dev\/contact \| 404 \| \/a, \/b, \/c, … \|/);
  assert.match(text, /## Unverified/);
  assert.doesNotMatch(report({ site: SITE, pages: 1, results: [] }), /## Broken/);
});
