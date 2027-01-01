import { expect, type Page, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

import { CONSENT_COOKIE } from './fixtures/consent';
import { stubGoogle } from './fixtures/google';

// ETE-120: Google Tag Manager's script loads with the page, with consent denied by default; GA4 is
// on only once the visitor allows analytics, now or on an earlier visit. Runs against the
// production build (pnpm e2e:production), the only one with analytics on, under the app's own CSP
// from vercel.json so Trusted Types are enforced. Google's hosts are stubbed: no real tag loads and
// no hit is sent.
test.use({ storageState: { cookies: [], origins: [] } });

const site = JSON.parse(readFileSync('src/data/site.json', 'utf8')) as {
  analytics: { gtmId: string; ga4Id: string };
  consent: { version: number };
};
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
  headers: { source: string; has?: unknown[]; headers: { key: string; value: string }[] }[];
};
/** The app's CSP, without upgrade-insecure-requests (the test server is plain http). */
const CSP = (
  vercel.headers
    .find((h) => h.source === '/((?!(?:storybook|coverage|playwright)(?:/|$)).*)' && h.has)
    ?.headers.find((h) => h.key === 'Content-Security-Policy')?.value ?? ''
)
  .replace(/;\s*upgrade-insecure-requests/, '')
  .trim();

const GTM = `https://www.googletagmanager.com/gtm.js?id=${site.analytics.gtmId}`;
const banner = (page: Page) => page.getByRole('dialog', { name: 'Cookie settings' });

/** Serves pages with the app's CSP and records CSP and Trusted Types errors. */
async function withCsp(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && /Content Security Policy|Trusted Type/i.test(m.text()))
      errors.push(m.text());
  });
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.fallback();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': CSP },
    });
  });
  return errors;
}

/** The data layer's entries: gtag commands as arrays, events as objects. */
const layer = (page: Page) =>
  page.evaluate(() =>
    ((window as { dataLayer?: unknown[] }).dataLayer ?? []).map((e) =>
      e && typeof e === 'object' && 'length' in e ? Array.from(e as ArrayLike<unknown>) : e,
    ),
  );
/** GA4's opt-out flag (`ga-disable-<id>`): true until the visitor allows analytics. */
const gaDisabled = (page: Page) =>
  page.evaluate((id) => (window as never)[`ga-disable-${id}`], site.analytics.ga4Id);
const pageViews = async (page: Page) =>
  (await layer(page)).filter(
    (e): e is { event: string; page_path: string } =>
      !Array.isArray(e) && (e as { event?: string })?.event === 'page_view',
  );

test.describe('analytics after consent (ETE-120)', () => {
  test('GTM loads with the page; before a decision or after Accept necessary GA4 stays off', async ({
    page,
    context,
  }) => {
    const errors = await withCsp(page);
    const google = await stubGoogle(page);
    await page.goto('/');
    await expect(banner(page).getByRole('button', { name: 'Accept necessary' })).toBeVisible();
    // GTM's snippet is in the HTML (ETE-120): its script, and nothing else from Google.
    await expect.poll(() => google).toEqual([GTM]);
    expect((await layer(page))[0]).toEqual([
      'consent',
      'default',
      expect.objectContaining({ analytics_storage: 'denied', ad_storage: 'denied' }),
    ]);
    expect(await gaDisabled(page)).toBe(true);

    await banner(page).getByRole('button', { name: 'Accept necessary' }).click();
    await page.goto('/services');
    await expect(page.locator('main h1')).toBeVisible();
    await expect.poll(() => google).toEqual([GTM, GTM]);
    expect(await gaDisabled(page)).toBe(true);
    expect(await pageViews(page)).toEqual([]);
    expect((await context.cookies()).filter((c) => c.name.startsWith('_ga'))).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('Accept all switches GA4 on under Trusted Types and sends each page by path', async ({
    page,
  }) => {
    const errors = await withCsp(page);
    const google = await stubGoogle(page);
    await page.goto('/privacy?ref=newsletter#top');
    await expect.poll(() => google).toEqual([GTM]);
    await banner(page).getByRole('button', { name: 'Accept all' }).click();

    await expect
      .poll(async () => (await layer(page)).filter(Array.isArray).at(-1))
      .toEqual([
        'consent',
        'update',
        expect.objectContaining({ analytics_storage: 'granted', ad_storage: 'denied' }),
      ]);
    expect(await gaDisabled(page)).toBe(false);
    expect(await pageViews(page)).toEqual([
      expect.objectContaining({
        page_path: '/privacy',
        page_location: expect.stringMatching(/:\d+\/privacy$/),
      }),
    ]);

    // A page change in the app is one more page view; GTM isn't loaded again.
    await page
      .getByRole('navigation', { name: 'Breadcrumb' })
      .getByRole('link', { name: 'Home' })
      .click();
    await expect(page.locator('#about')).toBeAttached();
    await expect
      .poll(async () => (await pageViews(page)).map((v) => v.page_path))
      .toEqual(['/privacy', '/']);
    expect(google).toEqual([GTM]);

    // A returning visitor's page starts with analytics granted, from the stored decision.
    await page.goto('/services');
    await expect.poll(() => google).toEqual([GTM, GTM]);
    expect((await layer(page))[0]).toEqual([
      'consent',
      'default',
      expect.objectContaining({ analytics_storage: 'granted' }),
    ]);
    expect(await gaDisabled(page)).toBe(false);
    expect(errors).toEqual([]);
  });

  test('a decision kept in localStorage (cookies blocked) is the default too', async ({ page }) => {
    const google = await stubGoogle(page);
    const now = Date.now();
    await page.addInitScript(
      ([key, value]) => localStorage.setItem(key, value),
      [
        CONSENT_COOKIE,
        JSON.stringify({
          version: site.consent.version,
          decidedAt: now,
          expiresAt: now + 60_000,
          choices: { necessary: true, analytics: true, advertising: false },
        }),
      ],
    );
    await page.goto('/services');
    await expect.poll(() => google).toEqual([GTM]);
    expect((await layer(page))[0]).toEqual([
      'consent',
      'default',
      expect.objectContaining({ analytics_storage: 'granted', ad_storage: 'denied' }),
    ]);
    expect(await gaDisabled(page)).toBe(false);
  });

  test('withdrawing consent switches GA4 off and deletes its cookies', async ({
    page,
    context,
    baseURL,
  }) => {
    const errors = await withCsp(page);
    await stubGoogle(page);
    await page.goto('/privacy');
    await banner(page).getByRole('button', { name: 'Accept all' }).click();
    await expect(banner(page)).toBeHidden();
    const host = new URL(baseURL!).hostname;
    await context.addCookies([
      { name: '_ga', value: 'GA1.1.1', domain: host, path: '/' },
      { name: `_ga_${site.analytics.ga4Id.slice(2)}`, value: 'GS1.1', domain: host, path: '/' },
    ]);

    await page.getByRole('button', { name: /Change cookie settings/ }).click();
    await banner(page).getByRole('button', { name: 'Accept necessary' }).click();
    await expect(banner(page)).toBeHidden();

    expect((await layer(page)).at(-1)).toEqual([
      'consent',
      'update',
      expect.objectContaining({ analytics_storage: 'denied' }),
    ]);
    expect(
      await page.evaluate((id) => (window as never)[`ga-disable-${id}`], site.analytics.ga4Id),
    ).toBe(true);
    const names = (await context.cookies()).map((c) => c.name);
    expect(names).toContain(CONSENT_COOKIE);
    expect(names.filter((n) => n.startsWith('_ga'))).toEqual([]);
    expect(errors).toEqual([]);
  });
});

/**
 * Stands in for Vercel's insights script (served only on Vercel): records each page view as
 * `beforeSend` leaves it, as the real script would send it.
 */
const FAKE_INSIGHTS = `(() => {
  const queue = window.vaq || [];
  let beforeSend = (e) => e;
  window.__views = [];
  const send = () => {
    const event = beforeSend({ type: 'pageview', url: location.href });
    if (event) window.__views.push(event.url);
  };
  window.vai = true;
  window.va = (type, props) => {
    if (type === 'beforeSend') beforeSend = props;
    else if (type === 'pageview') send();
  };
  queue.forEach(([type, props]) => window.va(type, props));
  send();
})();`;

async function stubInsights(page: Page): Promise<string[]> {
  const requests: string[] = [];
  await page.route('**/_vercel/insights/**', (route) => {
    requests.push(new URL(route.request().url()).pathname);
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: FAKE_INSIGHTS });
  });
  return requests;
}
const views = (page: Page) =>
  page.evaluate(() => (window as unknown as { __views?: string[] }).__views ?? []);

test.describe('Vercel Web Analytics (ETE-271)', () => {
  test('counts the page without consent or cookies, redacted, under Trusted Types', async ({
    page,
    context,
  }) => {
    const errors = await withCsp(page);
    const google = await stubGoogle(page);
    const insights = await stubInsights(page);
    await page.goto('/privacy?utm_source=e2e&email=me%40example.com#top');
    // The banner still asks about Google Analytics; Vercel's runs already.
    await expect(banner(page)).toBeVisible();
    await expect.poll(() => insights).toEqual(['/_vercel/insights/script.js']);
    await expect
      .poll(() => views(page))
      .toEqual([expect.stringMatching(/:\d+\/privacy\?utm_source=e2e$/)]);
    // Google's: only GTM's script, which keeps GA4 off and sets no cookie before consent.
    expect(google).toEqual([GTM]);
    expect((await context.cookies()).map((c) => c.name)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('sends a key action as a virtual page view on /_action/<event>', async ({ page }) => {
    await withCsp(page);
    await stubGoogle(page);
    await stubInsights(page);
    await page.goto('/#contact');
    await expect.poll(() => views(page)).toHaveLength(1);
    await page.locator('#contact a[href^="mailto:"]').first().click();
    await expect
      .poll(() => views(page))
      .toContainEqual(expect.stringMatching(/\/_action\/contact_click\?page=%2F&channel=email$/));
  });
});

// ETE-123: before consent, everything is first party except GTM's script, which the HTML loads as
// Google's install guide places it (ETE-120) and which keeps GA4 off until consent.
test.describe('first-party only before consent (ETE-123)', () => {
  /** Third-party hosts a first visit may load: Medium's blog cover images. */
  const ALLOWED = new Set(['cdn-images-1.medium.com', 'miro.medium.com']);

  test("a first visit loads fonts and assets from this site, and only GTM's script from Google", async ({
    page,
    baseURL,
  }) => {
    const origin = new URL(baseURL!).origin;
    const google = await stubGoogle(page);
    await stubInsights(page);
    const foreign: string[] = [];
    const fonts: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (!/^https?:$/.test(url.protocol)) return;
      if (request.resourceType() === 'font') fonts.push(url.origin);
      if (url.origin !== origin && !ALLOWED.has(url.hostname)) foreign.push(url.href);
    });
    for (const path of ['/', '/services', '/projects', '/blog', '/privacy']) {
      await page.goto(path);
      await expect(page.locator('main h1')).toBeVisible();
      await page.mouse.wheel(0, 20000);
    }
    expect(fonts.length).toBeGreaterThan(0);
    expect([...new Set(fonts)]).toEqual([origin]);
    expect([...new Set(foreign)]).toEqual([GTM]);
    expect([...new Set(google)]).toEqual([GTM]);
  });

  test('after Accept all, a CTA click and a section view reach the data layer', async ({
    page,
  }) => {
    await withCsp(page);
    await stubGoogle(page);
    await stubInsights(page);
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Accept all' }).click();
    await expect(banner(page)).toBeHidden();
    await page.locator('#stack').scrollIntoViewIfNeeded();
    await expect
      .poll(async () => (await layer(page)).filter((e) => !Array.isArray(e)))
      .toContainEqual(expect.objectContaining({ event: 'section_view', section_id: 'stack' }));
    await page
      .locator('main')
      .getByRole('link', { name: /Book a service/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/services$/);
    expect(await layer(page)).toContainEqual(
      expect.objectContaining({ event: 'cta_click', cta_id: 'book_a_service', location: 'hero' }),
    );
  });
});
