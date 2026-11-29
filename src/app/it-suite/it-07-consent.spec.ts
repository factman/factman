import { TestBed } from '@angular/core/testing';
import { ANALYTICS } from '@core/analytics';
import { ConsentService } from '@core/consent';
import { site } from '@data/site';

import { openApp } from './it-harness';

// IT-07 (US-17, US-18, US-19): Accept switches GA4 on and pushes page_view; Reject sends nothing.
// GTM's script is in the page's HTML (src/index.html, ETE-120), checked by tools/build/gtm.test.mjs
// and the production e2e; the app never adds it. Analytics is on as in the production build
// (tests run in dev mode, where it is off). The banner itself is covered by e2e/consent.spec.ts;
// here the decision goes through ConsentService.
type LayerWindow = Window & { dataLayer?: unknown[] };
const ON = { provide: ANALYTICS, useValue: { ...site.analytics, enabled: true } };
const GA_OFF = `ga-disable-${site.analytics.ga4Id}`;
const gaOff = () => (window as unknown as Record<string, unknown>)[GA_OFF];
const commands = () =>
  ((window as LayerWindow).dataLayer ?? [])
    .filter((e) => !!e && typeof e === 'object' && 'length' in e)
    .map((e) => Array.from(e as ArrayLike<unknown>));
const gtm = () => document.querySelectorAll('script[src*="googletagmanager.com/gtm.js"]');
const events = () =>
  ((window as LayerWindow).dataLayer ?? []).filter(
    (e): e is Record<string, unknown> => !!e && typeof e === 'object' && !('length' in e),
  );

describe('IT-07 Accept switches GA4 on and pushes page_view; Reject sends nothing', () => {
  beforeEach(() => {
    document.cookie = `${site.consent.cookie}=; Max-Age=0; Path=/`;
    localStorage.clear();
    delete (window as LayerWindow).dataLayer;
    gtm().forEach((s) => s.remove());
    // As the page's snippet leaves it until consent applies.
    (window as unknown as Record<string, unknown>)[GA_OFF] = true;
  });

  it('Accept all grants analytics, switches GA4 on and pushes page_view', async () => {
    const { go } = await openApp('/services', [ON]);
    TestBed.inject(ConsentService).acceptAll();
    TestBed.tick();
    expect(commands().at(-1)).toEqual([
      'consent',
      'update',
      expect.objectContaining({ analytics_storage: 'granted' }),
    ]);
    expect(gaOff()).toBe(false);
    expect(gtm()).toHaveLength(0);
    await go('/projects');
    const views = events().filter((e) => e['event'] === 'page_view');
    expect(views.at(-1)).toMatchObject({ page_path: '/projects' });
  });

  it('Reject all sends nothing, keeps GA4 off and sets no analytics cookie', async () => {
    await openApp('/services', [ON]);
    TestBed.inject(ConsentService).declineAll();
    TestBed.tick();
    expect(gtm()).toHaveLength(0);
    expect((window as LayerWindow).dataLayer ?? []).toEqual([]);
    expect(gaOff()).toBe(true);
    expect(document.cookie).not.toMatch(/(^|;\s*)_ga/);
  });
});
