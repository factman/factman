import {
  afterNextRender,
  DestroyRef,
  EnvironmentInjector,
  DOCUMENT,
  effect,
  inject,
  Injectable,
  isDevMode,
  PLATFORM_ID,
  untracked,
} from '@angular/core';
import { isPlatformBrowser, Location } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import {
  type AnalyticsEventName,
  type AnalyticsEvents,
  type AnalyticsTracker,
  checkParams,
} from '@shared';

import { ConsentService } from '../consent/consent.service';
import { ANALYTICS } from './analytics.token';
import { VercelInsights } from './vercel-insights';
import { clearAnalyticsCookies, dataLayer, type DataLayerWindow, gtag, pageLocation } from './gtm';

/**
 * Google Analytics 4 through Google Tag Manager, after consent (FR-35, ETE-120), and the
 * catalogue's events (ETE-121) through GTM's data layer: `dataLayer.push({ event, ...params })`.
 * Key actions also go to Vercel Web Analytics (`VercelInsights`, ETE-271), which needs no consent.
 *
 * GTM itself is in the page's HTML, as Google's install guide places it (src/index.html), on the
 * production hosts only. That snippet sets Consent Mode's defaults from the stored decision and
 * keeps GA4 switched off (`ga-disable-<id>`) until analytics is allowed, so Google Analytics sends
 * nothing and sets no cookie before consent. This service applies each decision: allowing
 * analytics queues `gtag('consent', 'update', …)` granted, switches GA4 on and sends the page
 * (origin and path only, no fragment or query) as a `page_view` event; withdrawing it queues
 * the update denied, switches GA4 off, deletes GA's cookies and stops all events. The GTM
 * container must fire GA4's page view on that event, not on load or history changes (ETE-122).
 *
 * On the dev branch's build (`analytics.debug`) GA4 runs in debug mode (DebugView only) and each
 * push is logged to the console. Nothing runs on the server, in dev mode (`ng serve`), or on
 * builds where analytics is off (pull request previews). An
 * event refused is dropped, not queued; one whose parameters look like personal data is refused
 * too (a dev-mode warning names the key).
 */
@Injectable()
export class AnalyticsService implements AnalyticsTracker {
  private readonly config = inject(ANALYTICS);
  private readonly consent = inject(ConsentService);
  private readonly vercel = inject(VercelInsights);
  private readonly doc = inject(DOCUMENT);
  private readonly window = this.doc.defaultView as DataLayerWindow | null;
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly location = inject(Location);
  /** The consent last applied to Google's tags: null until the first decision is applied. */
  private applied: boolean | null = null;
  /** The last page sent, so fragment-only navigation (`/#about`) isn't a second page view. */
  private lastPage: string | null = null;

  constructor() {
    if (!this.enabled) return;
    // The consent in force now, and every change to it.
    effect(() => {
      this.consent.choices();
      untracked(() => this.sync());
    });
    // After the new page renders, so its title is set.
    const injector = inject(EnvironmentInjector);
    const events = inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationEnd)
        afterNextRender({ read: () => this.pageView() }, { injector });
    });
    inject(DestroyRef).onDestroy(() => events.unsubscribe());
  }

  /** A browser, analytics on for this build. */
  private get enabled(): boolean {
    return this.browser && !!this.window && this.config.enabled;
  }

  /** Whether events are sent now: analytics on for this build, and allowed. */
  get active(): boolean {
    return this.enabled && this.consent.granted('analytics');
  }

  /**
   * Sends an event: to Vercel Web Analytics if it is a key action (no consent needed, ETE-271),
   * and to GTM once analytics is allowed.
   */
  track<K extends AnalyticsEventName>(name: K, params: AnalyticsEvents[K]): void {
    if (!this.enabled) return;
    const bad = checkParams(params as Record<string, unknown>);
    if (bad) {
      if (isDevMode())
        console.warn(`analytics: ${name} dropped, "${bad}" looks like personal data`);
      return;
    }
    this.vercel.action(name, params);
    if (!this.active) return;
    this.sync();
    this.push({ event: name, ...params });
  }

  /** Brings Google's tags in line with the visitor's consent. */
  private sync(): void {
    const win = this.window!;
    const allowed = this.active;
    if (allowed === this.applied) {
      if (!allowed) clearAnalyticsCookies(this.doc);
      return;
    }
    const ga4 = this.config.ga4Id;
    if (ga4) win[`ga-disable-${ga4}`] = !allowed;
    // The page's snippet set the defaults from the stored decision; on the first sync that is
    // already in force, so only a change is sent.
    if (this.applied !== null || allowed) {
      const mode = this.consent.consentMode();
      gtag(win, 'consent', 'update', mode);
      this.log('consent update', mode);
    }
    this.applied = allowed;
    if (allowed) {
      this.lastPage = null;
      this.pageView();
    } else {
      clearAnalyticsCookies(this.doc);
    }
  }

  /** Sends the current page once per path, while GTM is loaded and allowed. */
  private pageView(): void {
    if (!this.active || !this.applied) return;
    const path = this.location.prepareExternalUrl(this.location.path(true) || '/');
    const page = pageLocation(new URL(path, this.doc.location.origin).href);
    if (page.page_location === this.lastPage) return;
    this.lastPage = page.page_location;
    this.push({ event: 'page_view', ...page, page_title: this.doc.title });
  }

  /** Pushes an event to the data layer. */
  private push(entry: Record<string, unknown>): void {
    dataLayer(this.window!).push(entry);
    this.log(String(entry['event']), entry);
  }

  /** The dev branch's build (`analytics.debug`): each push goes to the console as well. */
  private log(label: string, data: unknown): void {
    if (this.config.debug) console.debug(`[analytics] ${label}`, data);
  }
}
