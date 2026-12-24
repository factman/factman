import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { Button, type ButtonSize, type ButtonVariant } from '@ui/atoms/button/button';
import { iconCheck, iconCopy } from '@ui/atoms/icon/icons';

/** How long the button says "Copied" before it resets, in ms. */
export const COPIED_FOR = 2000;

/**
 * Copies `value` (an email address, a phone number) with the Async Clipboard API: the site is
 * HTTPS-only, so no `execCommand` fallback (copy-button guide). The button shows a tick and
 * "Copied" for two seconds, and a polite live region tells screen readers. If copying fails (the
 * permission is denied), the live region says so and the value stays visible to copy by hand.
 * @level molecule
 */
@Component({
  selector: 'fm-copy-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button],
  host: { style: 'display: contents' },
  templateUrl: './copy-button.html',
})
export class CopyButton {
  /** The text to copy. */
  readonly value = input.required<string>();
  /** The button text, e.g. "Copy email". */
  readonly label = input('Copy');
  readonly variant = input<ButtonVariant>('secondary');
  readonly size = input<ButtonSize>('sm');
  /** A fuller name when the label is short, e.g. "Copy email address"; it must contain the label. */
  readonly ariaLabel = input<string>();

  readonly copied = output<string>();

  private readonly doc = inject(DOCUMENT);
  protected readonly state = signal<'idle' | 'copied' | 'failed'>('idle');
  protected readonly icon = computed(() => (this.state() === 'copied' ? iconCheck : iconCopy));
  protected readonly text = computed(() => (this.state() === 'copied' ? 'Copied' : this.label()));
  /** Alternates a trailing no-break space so VoiceOver announces a repeated message too. */
  private readonly repeat = signal(false);
  protected readonly announcement = computed(() => {
    const end = this.repeat() ? '\u00A0' : '';
    if (this.state() === 'copied') return `Copied ${this.value()} to the clipboard${end}`;
    if (this.state() === 'failed')
      return `Couldn't copy. Select ${this.value()} and copy it.${end}`;
    return '';
  });

  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    const value = this.value();
    let ok = true;
    try {
      await this.doc.defaultView!.navigator.clipboard.writeText(value);
    } catch {
      ok = false; // no clipboard, or permission denied
    }
    this.repeat.update((r) => !r);
    this.state.set(ok ? 'copied' : 'failed');
    if (ok) this.copied.emit(value);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.state.set('idle'), COPIED_FOR);
  }
}
