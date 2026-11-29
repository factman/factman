/**
 * Google Tag Manager plumbing for AnalyticsService (ETE-120): the gtag-style command queue, and
 * clearing GA's cookies on withdrawal. GTM's script is in src/index.html.
 */

/**
 * The attribute the prerender sets on <html> on builds with analytics on: `gtm` in production,
 * `gtm-debug` on the dev branch's build (GA4 debug mode). src/index.html's GTM snippet runs only
 * where it is set.
 */
export const GTM_MARK = 'data-analytics';

/** The Trusted Types policy src/index.html's GTM snippet sets the script URL through. */
export const GTM_POLICY = 'fm-gtm';

export type DataLayerWindow = Window & {
  dataLayer?: unknown[];
} & Record<`ga-disable-${string}`, boolean | undefined>;

/** The data layer, created on first use. */
export function dataLayer(win: DataLayerWindow): unknown[] {
  return (win.dataLayer ??= []);
}

/** A command as GTM reads it: an `arguments` object, not an array. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function asArguments(...command: unknown[]): IArguments {
  // eslint-disable-next-line prefer-rest-params
  return arguments;
}

/** Queues a gtag command (`consent`, `set`, …), as Google's `gtag()` does. */
export function gtag(win: DataLayerWindow, ...command: unknown[]): void {
  dataLayer(win).push(asArguments(...command));
}

/** GA4's cookies: `_ga`, `_ga_<id>`, and the older `_gid` and `_gat*`. */
const GA_COOKIE = /^_(ga|gid|gat)(_|$)/;

/**
 * Deletes GA's cookies. GA sets them on the widest domain it may (`.factman.dev`), so each is
 * expired on the host and on every parent domain.
 */
export function clearAnalyticsCookies(doc: Document): void {
  const names = doc.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => GA_COOKIE.test(n));
  if (!names.length) return;
  const labels = (doc.location?.hostname ?? '').split('.');
  const domains = [
    '',
    ...labels.slice(0, -1).map((_, i) => `; Domain=.${labels.slice(i).join('.')}`),
  ];
  for (const name of names) {
    for (const domain of domains) {
      doc.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
    }
  }
}

/**
 * The page as analytics sees it: origin and path only. Fragments (`#resume=fullstack`) and query
 * strings are left out, so nothing a visitor typed or was sent reaches Google.
 */
export function pageLocation(href: string): { page_location: string; page_path: string } {
  const url = new URL(href);
  return { page_location: url.origin + url.pathname, page_path: url.pathname };
}
