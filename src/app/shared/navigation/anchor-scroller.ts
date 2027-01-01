import { ViewportScroller, isPlatformBrowser } from '@angular/common';
import { DOCUMENT, Injectable, PLATFORM_ID, inject } from '@angular/core';

import { prefersReducedMotion } from '../motion/reduced-motion';

/** How long an anchor is kept in place while the page around it renders, in ms. */
export const ANCHOR_HOLD_MS = 5000;

/** What a visitor does to take over the scroll; any of these ends the hold. */
const TAKEOVER = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

/**
 * The router's scroller (FR-37): anchors (`/#projects`) scroll smoothly, or jump at once under
 * reduced motion; positions (back and forward, a new page) are left to the router, which asks for an
 * instant scroll. Anchors use `scrollIntoView`, so `scroll-margin-top` keeps the section below the
 * fixed header. Angular's own scroller computes the position itself and ignores that margin.
 * Provided in app.config.ts in place of `ViewportScroller`; does nothing on the server.
 *
 * An anchor on another page (`/#contact` from `/privacy`) is jumped to, not scrolled to: Home's
 * sections render as they come into view (`@defer (on viewport)`), so a smooth scroll past them
 * made each one grow and pushed the target away. Whatever still renders after the jump is
 * followed: for a few seconds each change in the page's height brings the target back, until the
 * visitor scrolls, taps or types.
 */
@Injectable()
export class AnchorScroller implements ViewportScroller {
  private readonly document = inject(DOCUMENT);
  private readonly window = isPlatformBrowser(inject(PLATFORM_ID))
    ? this.document.defaultView
    : null;
  /** The path last scrolled on, to tell a link to another page from one within the page. */
  private path = this.window?.location.pathname;
  /** Ends the hold on the last anchor, while there is one. */
  private release: (() => void) | null = null;

  /**
   * Part of the ViewportScroller contract, unused here: the sections' `scroll-margin-top` clears
   * the header, so there is no offset to apply.
   */
  setOffset(): void {
    // Nothing to store.
  }

  getScrollPosition(): [number, number] {
    return this.window ? [this.window.scrollX, this.window.scrollY] : [0, 0];
  }

  scrollToPosition(position: [number, number], options?: ScrollOptions): void {
    this.release?.();
    this.path = this.window?.location.pathname;
    this.window?.scrollTo({ ...options, left: position[0], top: position[1] });
  }

  scrollToAnchor(anchor: string, options?: ScrollOptions): void {
    if (!this.window) return;
    this.release?.();
    const newPage = this.path !== this.window.location.pathname;
    this.path = this.window.location.pathname;
    const target =
      this.document.getElementById(anchor) ?? this.document.getElementsByName(anchor)[0];
    if (!target) return;
    const behavior =
      options?.behavior ?? (newPage || prefersReducedMotion(this.window) ? 'instant' : 'smooth');
    target.scrollIntoView({ block: 'start', behavior });
    target.focus({ preventScroll: true });
    this.hold(target, behavior);
  }

  /** Scrolls back to the target whenever the page's height changes, until the visitor takes over. */
  private hold(target: HTMLElement, behavior: ScrollBehavior): void {
    const win = this.window!;
    const body = this.document.body;
    if (!('ResizeObserver' in win)) return;
    let height = body.offsetHeight;
    const observer = new ResizeObserver(() => {
      // The first call only reports the size the page already has.
      if (body.offsetHeight === height) return;
      height = body.offsetHeight;
      if (target.isConnected) target.scrollIntoView({ block: 'start', behavior });
      else release();
    });
    const release = () => {
      observer.disconnect();
      win.clearTimeout(timer);
      for (const type of TAKEOVER) win.removeEventListener(type, release, true);
      if (this.release === release) this.release = null;
    };
    const timer = win.setTimeout(release, ANCHOR_HOLD_MS);
    for (const type of TAKEOVER)
      win.addEventListener(type, release, { capture: true, passive: true });
    observer.observe(body);
    this.release = release;
  }

  setHistoryScrollRestoration(scrollRestoration: 'auto' | 'manual'): void {
    try {
      if (this.window) this.window.history.scrollRestoration = scrollRestoration;
    } catch {
      // Some sandboxed frames refuse it; the browser's own restoration then stays on.
    }
  }
}
