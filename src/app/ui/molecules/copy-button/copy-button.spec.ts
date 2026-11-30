import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';

import { COPIED_FOR, CopyButton } from './copy-button';

/** jsdom has no Clipboard API; tests give it one (or none). */
function setClipboard(clipboard: Partial<Clipboard> | undefined) {
  Object.defineProperty(navigator, 'clipboard', { value: clipboard, configurable: true });
}

describe('CopyButton', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('copies, says so politely, then resets', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard({ writeText });
    const copied = vi.fn();
    const { fixture } = await render(
      `<fm-copy-button value="hello@example.com" label="Copy email" (copied)="copied($event)" />`,
      { imports: [CopyButton], componentProperties: { copied } },
    );
    await user.click(screen.getByRole('button', { name: 'Copy email' }));
    expect(writeText).toHaveBeenCalledWith('hello@example.com');
    expect(copied).toHaveBeenCalledWith('hello@example.com');
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeTruthy();
    expect(screen.getByRole('status').textContent?.trim()).toBe(
      'Copied hello@example.com to the clipboard',
    );
    vi.advanceTimersByTime(COPIED_FOR);
    fixture.detectChanges();
    expect(screen.getByRole('button', { name: 'Copy email' })).toBeTruthy();
  });

  it('tells the visitor when copying fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    setClipboard({ writeText });
    const copied = vi.fn();
    await render(`<fm-copy-button value="+234 706" (copied)="copied()" />`, {
      imports: [CopyButton],
      componentProperties: { copied },
    });
    await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect((await screen.findByRole('status')).textContent?.trim()).toBe(
      "Couldn't copy. Select +234 706 and copy it.",
    );
    expect(copied).not.toHaveBeenCalled();
  });

  it('fails cleanly where there is no Clipboard API', async () => {
    setClipboard(undefined);
    await render(`<fm-copy-button value="a@b.c" />`, { imports: [CopyButton] });
    await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect((await screen.findByRole('status')).textContent).toContain("Couldn't copy");
  });

  it('changes a repeated message so VoiceOver announces it again', async () => {
    setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) });
    await render(`<fm-copy-button value="a@b.c" />`, { imports: [CopyButton] });
    const button = screen.getByRole('button', { name: 'Copy' });
    await userEvent.click(button);
    const first = (await screen.findByRole('status')).textContent;
    await userEvent.click(screen.getByRole('button', { name: 'Copied' }));
    const second = screen.getByRole('status').textContent;
    expect(second?.trim()).toBe(first?.trim());
    expect(second).not.toBe(first);
  });
});
