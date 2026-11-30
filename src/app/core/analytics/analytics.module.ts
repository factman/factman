import { DOCUMENT, inject, NgModule, PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { ANALYTICS_TRACKER } from '@shared';

import { AnalyticsService } from './analytics.service';
import { ANALYTICS } from './analytics.token';
import { GTM_MARK } from './gtm';
import { VercelInsights } from './vercel-insights';

/**
 * Analytics: AnalyticsService (GTM and GA4 after consent), which components reach through
 * `ANALYTICS_TRACKER` (@shared), and VercelInsights (Vercel Web Analytics, cookieless, ETE-271).
 * Created with the app, so both start on the first page: Vercel's for everyone, GA4 when the
 * visitor allowed analytics before (ETE-120).
 *
 * GTM's snippet is in the page's HTML (src/index.html). It runs only on a page marked
 * `<html data-analytics="gtm">`, which the prerender adds on builds with analytics on: production,
 * and the dev branch's build, marked `gtm-debug` so GA4 runs in debug mode (DebugView only). Pull
 * request previews and `ng serve` are not marked, so they load nothing from Google.
 */
@NgModule({
  providers: [
    VercelInsights,
    AnalyticsService,
    { provide: ANALYTICS_TRACKER, useExisting: AnalyticsService },
  ],
})
export class AnalyticsModule {
  constructor() {
    inject(AnalyticsService);
    const analytics = inject(ANALYTICS);
    if (isPlatformServer(inject(PLATFORM_ID)) && analytics.enabled)
      inject(DOCUMENT).documentElement.setAttribute(
        GTM_MARK,
        analytics.debug ? 'gtm-debug' : 'gtm',
      );
  }
}
