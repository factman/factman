import { Component, importProvidersFrom, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ANALYTICS_TRACKER } from '@shared';

import { CoreModule } from '../core.module';
import { ConsentService } from '../consent/consent.service';
import { AnalyticsService } from './analytics.service';
import { ANALYTICS } from './analytics.token';
import { clearAnalyticsCookies, gtag, pageLocation } from './gtm';

type LayerWindow = Window & { dataLayer?: unknown[] } & Record<string, unknown>;
const win = window as unknown as LayerWindow;
const layer = () => win.dataLayer ?? [];
/** The data layer's events (`{ event, … }`), leaving out gtag commands. */
const events = () =>
  layer().filter((e): e is Record<string, unknown> => !!e && !('length' in (e as object)));
/** The gtag commands queued, as plain arrays. */
const commands = () =>
  layer()
    .filter((e) => !!e && typeof e === 'object' && 'length' in e)
    .map((e) => Array.from(e as ArrayLike<unknown>));
const gtmScripts = () => document.querySelectorAll('script[src*="googletagmanager.com/gtm.js"]');

@Component({ template: '' })
class Page {}

const ON = { enabled: true, gtmId: 'GTM-TEST1', ga4Id: 'G-TEST1' };

const setup = (
  analytics: {
    enabled: boolean;
    debug?: boolean;
    gtmId: string | null;
    ga4Id: string | null;
  } = ON,
  platform = 'browser',
) => {
  TestBed.configureTestingModule({
    providers: [
      importProvidersFrom(CoreModule.forRoot({ environment: 'production' })),
      provideRouter([{ path: '**', component: Page }]),
      { provide: ANALYTICS, useValue: analytics },
      { provide: PLATFORM_ID, useValue: platform },
    ],
  });
  const consent = TestBed.inject(ConsentService);
  const service = TestBed.inject(AnalyticsService);
  TestBed.tick();
  return { analytics: service, consent, router: TestBed.inject(Router) };
};

/** Decides, then lets the consent effect run. */
const decide = (consent: ConsentService, choice: 'acceptAll' | 'declineAll') => {
  consent[choice]();
  TestBed.tick();
};

describe('AnalyticsService', () => {
  beforeEach(() => {
    document.cookie = 'fm_consent=; Max-Age=0; Path=/';
    localStorage.clear();
    delete win.dataLayer;
    delete win['ga-disable-G-TEST1'];
    document.querySelectorAll('script#fm-gtm').forEach((s) => s.remove());
  });

  it('is the tracker components send to', () => {
    const { analytics } = setup();
    expect(TestBed.inject(ANALYTICS_TRACKER)).toBe(analytics);
  });

  it('turns analytics off in dev mode (ng serve)', () => {
    TestBed.configureTestingModule({
      providers: [importProvidersFrom(CoreModule.forRoot({ environment: 'production' }))],
    });
    expect(TestBed.inject(ANALYTICS).enabled).toBe(false);
  });

  describe('before consent', () => {
    it('loads nothing and sends nothing before a decision', () => {
      const { analytics } = setup();
      analytics.track('resume_download', { resume_id: 'fullstack', source: 'card' });
      expect(analytics.active).toBe(false);
      expect(gtmScripts()).toHaveLength(0);
      expect(layer()).toEqual([]);
    });

    it('sends nothing after Accept necessary, and keeps GA4 off', () => {
      const { analytics, consent } = setup();
      decide(consent, 'declineAll');
      analytics.track('cta_click', { cta_id: 'book', location: 'hero' });
      expect(gtmScripts()).toHaveLength(0);
      expect(layer()).toEqual([]);
      expect(win['ga-disable-G-TEST1']).toBe(true);
    });
  });

  describe('after Accept all', () => {
    it('queues one consent update, granted, and switches GA4 on (GTM is in the HTML)', () => {
      const { consent } = setup();
      decide(consent, 'acceptAll');
      decide(consent, 'acceptAll');
      // GTM's script is in src/index.html (ETE-120); the service never adds it.
      expect(gtmScripts()).toHaveLength(0);
      expect(commands()).toEqual([
        [
          'consent',
          'update',
          {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
          },
        ],
      ]);
      expect(win['ga-disable-G-TEST1']).toBe(false);
    });

    it('switches GA4 on and sends the first page for a visitor who allowed it before', () => {
      setup().consent.acceptAll();
      TestBed.resetTestingModule();
      delete win.dataLayer;
      win['ga-disable-G-TEST1'] = true; // as the page's snippet leaves it until consent applies
      setup();
      expect(win['ga-disable-G-TEST1']).toBe(false);
      expect(events().filter((e) => e['event'] === 'page_view')).toHaveLength(1);
    });

    it('sends each page once, with its path only: no fragment or query', async () => {
      const { consent, router } = setup();
      decide(consent, 'acceptAll');
      const go = async (url: string) => {
        await router.navigateByUrl(url);
        TestBed.tick();
      };
      await go('/projects?q=me@example.com#resume=fullstack');
      await go('/projects#about');
      await go('/services');
      const views = events().filter((e) => e['event'] === 'page_view');
      expect(views.map((v) => v['page_path'])).toEqual(['/', '/projects', '/services']);
      expect(views[1]).toEqual({
        event: 'page_view',
        page_location: `${location.origin}/projects`,
        page_path: '/projects',
        page_title: document.title,
      });
    });

    it('pushes { event, ...params } for the catalogue', () => {
      const { analytics, consent } = setup();
      decide(consent, 'acceptAll');
      analytics.track('resume_download', { resume_id: 'fullstack', source: 'card' });
      expect(events().at(-1)).toEqual({
        event: 'resume_download',
        resume_id: 'fullstack',
        source: 'card',
      });
    });

    it('queues the consent state before an event sent right after the decision', () => {
      const { analytics, consent } = setup();
      consent.acceptAll();
      analytics.track('consent_update', { analytics: true, source: 'prompt' });
      expect(commands()[0]?.[0]).toBe('consent');
    });

    it('drops events whose parameters look like personal data', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      const { analytics, consent } = setup();
      decide(consent, 'acceptAll');
      const before = layer().length;
      analytics.track('filter_used', { scope: 'blog', value: 'me@example.com' });
      expect(layer()).toHaveLength(before);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('"value"'));
      warn.mockRestore();
    });
  });

  describe('withdrawing consent', () => {
    it('updates consent to denied, switches GA4 off, deletes its cookies and stops events', () => {
      const { analytics, consent } = setup();
      decide(consent, 'acceptAll');
      document.cookie = '_ga=GA1.1.1; Path=/';
      document.cookie = '_ga_TEST1=GS1.1; Path=/';
      decide(consent, 'declineAll');

      expect(commands().at(-1)).toEqual([
        'consent',
        'update',
        expect.objectContaining({ analytics_storage: 'denied' }),
      ]);
      expect(win['ga-disable-G-TEST1']).toBe(true);
      expect(document.cookie).not.toMatch(/_ga/);
      const before = layer().length;
      analytics.track('cta_click', { cta_id: 'book', location: 'hero' });
      expect(layer()).toHaveLength(before);
    });

    it('turns it back on when allowed again in the same page view', () => {
      const { consent } = setup();
      decide(consent, 'acceptAll');
      decide(consent, 'declineAll');
      decide(consent, 'acceptAll');
      expect(commands().at(-1)).toEqual([
        'consent',
        'update',
        expect.objectContaining({ analytics_storage: 'granted' }),
      ]);
      expect(win['ga-disable-G-TEST1']).toBe(false);
    });

    it("deletes GA's cookies left from an earlier visit", () => {
      document.cookie = '_ga=GA1.1.1; Path=/';
      const { consent } = setup();
      decide(consent, 'declineAll');
      expect(document.cookie).not.toMatch(/_ga/);
    });
  });

  describe('debug mode (the dev branch build)', () => {
    it('logs each consent update, page view and event to the console', () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => undefined);
      const { analytics, consent } = setup({ ...ON, debug: true });
      decide(consent, 'acceptAll');
      analytics.track('cta_click', { cta_id: 'book', location: 'hero' });
      expect(debug.mock.calls.map((c) => c[0])).toEqual([
        '[analytics] consent update',
        '[analytics] page_view',
        '[analytics] cta_click',
      ]);
      debug.mockRestore();
    });

    it('logs nothing in production', () => {
      const debug = vi.spyOn(console, 'debug').mockImplementation(() => undefined);
      const { analytics, consent } = setup();
      decide(consent, 'acceptAll');
      analytics.track('cta_click', { cta_id: 'book', location: 'hero' });
      expect(debug).not.toHaveBeenCalled();
      debug.mockRestore();
    });
  });

  describe('switched off', () => {
    it('on preview builds, even with consent', () => {
      const { analytics, consent } = setup({ ...ON, enabled: false });
      decide(consent, 'acceptAll');
      analytics.track('cta_click', { cta_id: 'book', location: 'hero' });
      expect(gtmScripts()).toHaveLength(0);
      expect(layer()).toEqual([]);
    });

    it('on the server', () => {
      const { analytics, consent } = setup(ON, 'server');
      decide(consent, 'acceptAll');
      analytics.track('cta_click', { cta_id: 'book', location: 'hero' });
      expect(gtmScripts()).toHaveLength(0);
      expect(layer()).toEqual([]);
    });
  });
});

describe('gtm helpers', () => {
  it('queues gtag commands as arguments objects, as GTM expects', () => {
    delete win.dataLayer;
    gtag(win as never, 'consent', 'update', { analytics_storage: 'denied' });
    expect(Array.isArray(layer()[0])).toBe(false);
    expect(Object.prototype.toString.call(layer()[0])).toBe('[object Arguments]');
  });

  it('keeps only the origin and path of a page', () => {
    expect(pageLocation('https://factman.dev/projects/x?ref=a#resume=fullstack')).toEqual({
      page_location: 'https://factman.dev/projects/x',
      page_path: '/projects/x',
    });
  });

  it('deletes only GA cookies', () => {
    document.cookie = '_ga=1; Path=/';
    document.cookie = '_gid=1; Path=/';
    document.cookie = 'fm_theme=dark; Path=/';
    clearAnalyticsCookies(document);
    expect(document.cookie).not.toMatch(/_ga|_gid/);
    expect(document.cookie).toContain('fm_theme=dark');
    document.cookie = 'fm_theme=; Max-Age=0; Path=/';
  });
});
