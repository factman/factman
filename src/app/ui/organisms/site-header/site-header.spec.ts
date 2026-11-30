import { provideRouter } from '@angular/router';
import { render, screen, within } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';

import { ANALYTICS_TRACKER, type SiteNavItem } from '@shared';

import { SiteHeader } from './site-header';

/** Any URL renders nothing, so clicking a link in a test navigates without an error. */
const ANY_ROUTE = [{ path: '**', children: [] }];

const nav: SiteNavItem[] = [
  { id: 'about', label: 'About', anchor: '#about' },
  { id: 'services', label: 'Services', anchor: '#services', route: '/services' },
  { id: 'projects', label: 'Projects', anchor: '#projects', route: '/projects' },
  { id: 'contact', label: 'Contact', anchor: '#contact' },
];

// jsdom doesn't evaluate media queries, so the mobile-only controls would stay `display: none`.
// After each render this sheet shows them as a phone-width screen would (jsdom's cascade goes by
// source order, so it has to come after the component's styles); the Mobile story checks 390px.
const phone = document.createElement('style');
phone.textContent = '.site-header-mobile { display: flex !important; }';
afterAll(() => phone.remove());

async function renderHeader(props: Record<string, unknown> = {}) {
  const resume = vi.fn();
  const themeChange = vi.fn();
  const result = await render(
    `<fm-site-header [nav]="nav" [current]="current" [theme]="theme" [active]="active"
       (openResume)="resume()" (themeChange)="themeChange($event)" />
     <p><button>Outside</button></p>`,
    {
      imports: [SiteHeader],
      providers: [provideRouter([])],
      componentProperties: {
        nav,
        current: 'home',
        theme: 'light',
        active: undefined,
        resume,
        themeChange,
        ...props,
      },
    },
  );
  document.head.append(phone);
  return { ...result, resume, themeChange };
}

const primary = () => within(screen.getByRole('navigation', { name: 'Primary' }));
const menuButton = () => screen.getByRole('button', { name: 'Menu' });
const menuNav = () => screen.queryByRole('navigation', { name: 'Menu' });

describe('SiteHeader', () => {
  it('links to home sections on the home page and marks the one in view', async () => {
    await renderHeader({ active: 'projects' });
    expect(primary().getByRole('link', { name: 'About' }).getAttribute('href')).toBe('/#about');
    const services = primary().getByRole('link', { name: 'Services' });
    expect(services.getAttribute('href')).toBe('/#services');
    expect(services.getAttribute('aria-current')).toBeNull();
    const projects = primary().getByRole('link', { name: 'Projects' });
    expect(projects.getAttribute('aria-current')).toBe('location');
    expect(projects.classList).toContain('is-active');
  });

  it('opens pages from other pages and marks the current page', async () => {
    await renderHeader({ current: 'services' });
    const services = primary().getByRole('link', { name: 'Services' });
    expect(services.getAttribute('href')).toBe('/services');
    expect(services.getAttribute('aria-current')).toBe('page');
    expect(primary().getByRole('link', { name: 'About' }).getAttribute('href')).toBe('/#about');
    expect(primary().getByRole('link', { name: 'Contact' }).getAttribute('href')).toBe('/#contact');
  });

  it('has a home link, Résumé, the theme toggle and Book a service', async () => {
    const { resume, themeChange } = await renderHeader({ current: 'other' });
    expect(screen.getByRole('link', { name: 'Odunayo Mohammed, home' }).getAttribute('href')).toBe(
      '/',
    );
    const [resumeButton] = screen.getAllByRole('button', { name: 'Résumé' });
    expect(resumeButton.getAttribute('aria-haspopup')).toBe('dialog');
    await userEvent.click(resumeButton);
    expect(resume).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole('button', { name: 'Dark theme' }));
    expect(themeChange).toHaveBeenCalledWith('dark');
    expect(screen.getByRole('link', { name: 'Book a service' }).getAttribute('href')).toBe(
      '/services',
    );
  });

  it('scrolls to the top when the logo is clicked on the home page', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    await renderHeader();
    await userEvent.click(screen.getByRole('link', { name: 'Odunayo Mohammed, home' }));
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
    scrollTo.mockRestore();
  });

  it('opens the menu, moves focus in, lets Tab leave (no trap) and closes on Escape', async () => {
    await renderHeader();
    const button = menuButton();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(menuNav()).toBeNull();

    await userEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    const menu = within(menuNav()!);
    expect(button.getAttribute('aria-controls')).toBe(menuNav()!.id);
    const first = menu.getByRole('link', { name: 'About' });
    expect(document.activeElement).toBe(first);

    // The panel follows the menu button in the tab order.
    await userEvent.tab({ shift: true });
    expect(document.activeElement).toBe(button);
    await userEvent.tab();
    expect(document.activeElement).toBe(first);

    await userEvent.keyboard('{Escape}');
    expect(menuNav()).toBeNull();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);

    // Not modal: Tab past the last item leaves the header, and the panel closes (ETE-257).
    await userEvent.click(button);
    within(menuNav()!).getByRole('link', { name: 'Book a service' }).focus();
    await userEvent.tab();
    expect(menuNav()).toBeNull();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the menu when a link is followed or on a click outside', async () => {
    await renderHeader();
    await userEvent.click(menuButton());
    const menu = within(menuNav()!);
    await userEvent.click(menu.getByRole('link', { name: 'Contact' }));
    expect(menuNav()).toBeNull();

    await userEvent.click(menuButton());
    expect(menuNav()!).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
    expect(menuNav()).toBeNull();
  });

  it('stays open when focus goes nowhere, as a Safari tap on a panel link does (ETE-124)', async () => {
    await renderHeader();
    await userEvent.click(menuButton());
    const about = within(menuNav()!).getByRole('link', { name: 'About' });
    expect(document.activeElement).toBe(about);
    // Safari does not focus a tapped link: the focused item blurs with no relatedTarget first.
    about.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }));
    expect(menuNav()).toBeTruthy();
    await userEvent.click(within(menuNav()!).getByRole('link', { name: 'Contact' }));
    expect(menuNav()).toBeNull();
  });

  it('closes the menu before asking for the résumé, with focus back on the menu button', async () => {
    const { resume } = await renderHeader();
    await userEvent.click(menuButton());
    const menu = within(menuNav()!);
    await userEvent.click(menu.getByRole('button', { name: 'Résumé' }));
    expect(resume).toHaveBeenCalledOnce();
    expect(menuNav()).toBeNull();
    expect(document.activeElement).toBe(menuButton());
  });
});

describe('SiteHeader analytics (cta_click)', () => {
  it('sends cta_click from "Book a service" with location header', async () => {
    const track = vi.fn();
    await render(`<fm-site-header [nav]="nav" current="home" theme="light" />`, {
      imports: [SiteHeader],
      providers: [provideRouter(ANY_ROUTE), { provide: ANALYTICS_TRACKER, useValue: { track } }],
      componentProperties: { nav },
    });
    const link = screen.getAllByRole('link', { name: /Book a service/ })[0];
    link.addEventListener('click', (e) => e.preventDefault());
    await userEvent.click(link);
    expect(track).toHaveBeenCalledWith('cta_click', {
      cta_id: 'book_a_service',
      location: 'header',
    });
  });

  it('sends nav_click from the navbar and from the menu', async () => {
    const track = vi.fn();
    await render(`<fm-site-header [nav]="nav" current="projects" theme="light" />`, {
      imports: [SiteHeader],
      providers: [provideRouter(ANY_ROUTE), { provide: ANALYTICS_TRACKER, useValue: { track } }],
      componentProperties: { nav },
    });
    document.head.append(phone);
    await userEvent.click(primary().getByRole('link', { name: 'Services' }));
    expect(track).toHaveBeenCalledWith('nav_click', { item_id: 'services', location: 'header' });
    await userEvent.click(menuButton());
    await userEvent.click(within(menuNav()!).getByRole('link', { name: 'Contact' }));
    expect(track).toHaveBeenCalledWith('nav_click', {
      item_id: 'contact',
      location: 'mobile_menu',
    });
  });
});
