# Design tokens and the Factman Design System

The site's look comes only from the [Factman Design System](https://claude.ai/artifact/BKe8bcinFg9dC6H9ChDRBm) (PRD section 6). Everything under `src/styles/factman/` came from the design system once and is now ordinary source: Prettier and stylelint skip it, and you edit it in place.

| File                       | What it is                                                                                                 | Loaded                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `tokens.css`               | Every token as a custom property, Light on `:root`, Dark on `[data-theme="dark"]`. 15.8 kB, 3.5 kB gzipped | **Globally**                             |
| `global.css`               | What every page needs: `.fm-backdrop`, `.fm-icon`, the shared tone, glass and arrow helpers. 2.8 kB        | **Globally**                             |
| `components/<section>.css` | One file per design-system component the site uses (`button.css`, `tag.css`, `table.css` …)                | **Only with the component that uses it** |

`angular.json` loads `tokens.css`, `global.css`, then `src/styles.scss`.

## Loading component styles per component

The design system ships every component's CSS in one bundle. Loading it globally would make every page download styles for components it never renders, so component CSS is not global: only the sections the site uses are kept, one file each. Each Angular component that ports a design-system component adds that section to its own styles:

```scss
// button.scss
@use 'factman/components/button'; // resolved through stylePreprocessorOptions.includePaths: ["src/styles"]

// component-specific additions below, tokens only
```

```ts
@Component({
  selector: 'fm-button',
  styleUrl: './button.scss',
  // fm-* classes are the shared contract (PRD §6), so they are not scoped per component:
  encapsulation: ViewEncapsulation.None,
  …
})
```

Angular compiles a component's styles into that component, inside the JS chunk of the route that uses it, and adds them to the page only when the component renders. A prerendered page inlines only the styles of the components on it. Nothing is merged back into one global file. This was verified on a build (PR #26): a test component's `tag` section appeared only in its route chunk and that page's HTML, never in the global stylesheet, which dropped from 160.5 kB to 16.9 kB.

`ViewEncapsulation.None` keeps the design system's selectors working as written (for example `.fm-card .fm-btn`, tones), and the CSS still only loads with the component. If two components need the same section, both `@use` it; Sass emits it once per component, which is fine at section size.

## Token layers

1. **Primitives:** raw values: `neutral-*`, `blue-*`, `red-*`, `green-*`, `amber-*`, `ice-*`, `alpha-*` (and the `legacy-*` palette kept for old frames). **Never used directly.**
2. **Semantic tokens:** what components use. Each points at a primitive and carries a Light and a Dark value:
   - ground: `bg-canvas`, `bg-surface`, `bg-sunken`, `bg-inverse` …
   - glass: `glass-fill*`, `glass-panel`, `glass-stroke*`, `glass-chrome*`, `glass-popover`
   - text, icon and border: `text-primary` … `text-tertiary`, `icon-*`, `border-*`, plus status (`danger`, `success`, `warning`, `info`)
   - data: `chart-series-1` … `chart-series-8`
3. **Component and portfolio tokens:** values for one family of components:
   - code editor: `code-*`, `syntax-*`
   - terminal (always dark): `terminal-*`
   - window chrome: `window-dot-*`
   - portfolio accents: `accent-glow`, `status-available`
   - tables and loading: `table-*`, `skeleton-*`
4. **Scales:** spacing (`gap-*`, `padding-*` on a 4px rhythm), `radius-*`, `border-width-*`, `shadow-*` (Light and Dark), `blur-*`, `opacity-*`, layout (`breakpoint-*`, `content-max`, `navbar-height`), motion (`duration-*`, `ease-*`) and fonts (`font-sans`, `font-logo`, `font-mono`).

Dark mode is `data-theme="dark"` on `<html>`. Wrap pages in `.fm-backdrop` for the canvas glow that makes glass read.

### Theme (FR-04)

- **Order:** the visitor's stored choice (`localStorage` key `fm_theme`), then the system preference (`prefers-color-scheme`), then `site.defaultTheme` (`system`, so Light when nothing else is known). `resolveTheme()` in `@core/theme` is the one implementation.
- **No flash:** an inline script at the top of `src/index.html` sets `data-theme` before first paint, in the same order. `pnpm test:scripts` checks the two agree. Its CSP hash is in `vercel.json`: after editing the script, run `pnpm csp:hashes` (`pnpm test:build` fails until you do).
- **`ThemeService`** (`ThemeModule`) keeps `data-theme` in step after hydration: `set('light' | 'dark' | 'system')`, `toggle()`, and `command(arg)` for the terminal's `theme` command. Storage failures (private mode, blocked cookies) are caught; the theme still switches for the visit.
- **Storybook:** the Theme toolbar renders any story in Light or Dark.

## Motion (ETE-26)

- **Tokens:** `--duration-reveal` (600ms, scroll reveals), `--duration-typing` (35ms per character), `--duration-count` (1400ms, counters), `--duration-blink` (caret), `--duration-instant` … `--duration-slow` for UI, and the `--ease-*` curves. Durations always come from tokens.
- **Only `transform` and `opacity` animate.** stylelint rejects any other `transition` or `transition-property` (and `transition: all`); keep `@keyframes` to those two properties as well.
- **Reveal on scroll:** add `fmReveal` (from `SharedModule`, optional `[fmRevealDelay]` stagger in ms) to an element. It uses the design system's `.fm-reveal` / `.is-in` classes, which live in `global.css`. Prerendered HTML is never hidden: an element only starts hidden in the browser, and only when it begins below the fold.
- **Reduced motion:** a global rule in `src/styles.scss` makes every animation and transition finish at once and turns off smooth scrolling. `fmReveal` hides nothing. Components check `prefersReducedMotion()` (`@shared`): counters show their final value, typing shows the first role in full.
- **Per-pattern spec:** timings, reduced-motion behaviour, hover, focus and pressed states, and breakpoint rules for every component are in [interaction-and-motion.md](interaction-and-motion.md) (ETE-197).

## Rules for component styles

`pnpm lint:styles` (stylelint, also part of `pnpm lint` and the pre-commit hook) rejects:

- hex colours, named colours and `rgb()`, `hsl()` …: use `var(--text-primary)`, `var(--glass-fill)` …
- raw values for colour, background, font-size, font-family, border-radius, box-shadow, gap, padding, margin and transition and animation durations: use `var(--gap-md)`, `var(--radius-lg)`, `var(--shadow-glass-regular)`, `var(--duration-fast)` …

Allowed without tokens: `0`, `auto`, `inherit`, `initial`, `unset`, `none`, `transparent`, `currentColor`.

## Updating from the design system

The files were copied from the design system once (the copy scripts were removed once the copy was done). To take a later design-system change, copy the changed rules or tokens into the matching file by hand. Font sizes and line heights are in `rem` (px / 16, ETE-263); keep new ones in `rem` too.

## Icons (ETE-69, ADR-004)

The design system's 227 icons live in `src/app/ui/atoms/icon/icons.ts`: one constant per icon (`arrow-right` → `iconArrowRight`), so a bundle carries only the icons its components import ([ADR-004](adr/004-per-icon-imports.md)).

```ts
import { Icon, iconArrowRight } from '@ui/atoms';
// template: <fm-icon [icon]="arrow" [size]="16" />
```

- **Colour:** icons draw in `currentColor`; set the colour on a parent with an `--icon-*` or `--text-*` token.
- **Size:** 16 (inline with small text), 20 (in controls) or 24 (on its own, the default).
- **Accessibility:** decorative by default (`aria-hidden`); pass `label` when the icon stands alone.
- **Icons chosen by data** (a skill's `icon` in `skills.json`): the page registers them on its route with `provideIcons([iconCloud, …])`, then `<fm-icon icon="cloud" />` works. `scripts/data/icons.test.ts` checks that every `icon` in `src/data` exists in the set.
- **A new icon:** add its `IconDef` constant (the path data from the design system) and its name to `IconName` in `icons.ts`.

## Fonts

Plus Jakarta Sans (body), JetBrains Mono (code, terminal, eyebrows) and Jost (logo wordmarks only) are **self-hosted**. Nothing is loaded from Google, so no request leaves the site before consent (SEC-02).

- The Latin and Latin-Extended `woff2` files are in `src/assets/fonts/`, with the font version in the file name (OFL-1.1, from `@fontsource`). Vercel caches them as immutable.
- `src/styles/generated/fonts.css`, loaded right after `tokens.css`, holds:
  - `@font-face` rules with `font-display: swap` and a `unicode-range` per subset, so a page downloads only the subsets its text needs
  - size-adjusted local fallbacks (`Plus Jakarta Sans Fallback` on Arial, `JetBrains Mono Fallback` on Courier New, `Jost Fallback` on Arial), computed from Capsize metrics to limit layout shift while fonts load
  - the `--font-sans`, `--font-mono` and `--font-logo` tokens with those fallbacks inserted
- Only the critical file is preloaded: Plus Jakarta Sans Latin, via a `<link rel="preload">` in `src/index.html`.
- Fonts load on use: Jost is fetched only on pages that render a logo wordmark, and JetBrains Mono only where code or mono text appears.
- `e2e/fonts.spec.ts` checks that no request goes to `fonts.googleapis.com` or `fonts.gstatic.com`, and that fonts come from `/assets/fonts/`.

To change a font: add its `woff2` files to `src/assets/fonts/` (new version in the name), then update the `@font-face` rules in `fonts.css` and the preload link in `src/index.html`.

## Brand assets (logo, favicons)

The AY mark and the ODUNAYO lockup come from the design system's `assets/Logos` artwork. **The mark is never redrawn, recoloured or cropped:** everything the site serves is a resize of those files.

- `src/assets/brand/`: `ay-mark-{light,dark}-{128,256}.webp` and `odunayo-lockup-{light,dark}-{96,192}.webp` (1x and 2x), resized from the design system's 1024 × 1024 mark and 2512 × 768 lockup.
- `public/`: `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180, on the light canvas colour because iOS fills transparent corners with black), `icon-192.png`, `icon-512.png`, the maskable `icon-maskable-192.png` and `icon-maskable-512.png` (the mark at 56% of the icon on the light canvas colour, so Android's masks never cut into it) and `site.webmanifest`.
- `src/index.html` links the icons, the manifest and `theme-color` (`--blue-900`).

Use the `fm-logo` atom (`@ui/atoms`), never an `<img>` of the artwork:

```html
<fm-logo />
<!-- ODUNAYO lockup, light, 48px mark -->
<fm-logo type="mark" theme="dark" [size]="36" />
<fm-logo [artwork]="true" />
<!-- lockup from its artwork (no Jost needed) -->
```

`theme="light"` artwork (navy bezel and wordmark) goes on light grounds and `theme="dark"` (silver bezel, near-white wordmark) on dark grounds. The live wordmark uses `--font-logo` (Jost), so Jost loads only on pages that render a lockup.

To update: resize the new design-system artwork to the same file names and sizes.

## Profile photos (responsive exports)

The hero, About and contact photos (`src/assets/profile/`, described in `profile.json`) are the approved canvas images. `pnpm ds:portraits` exports each one at half, three-quarters and full width, as AVIF and WebP, next to the source, and never enlarges past the source:

| Photo   | Source                 | Exports (AVIF and WebP)                     |
| ------- | ---------------------- | ------------------------------------------- |
| Hero    | `odunayo-hero.webp`    | `odunayo-hero-{360,540,720}.{avif,webp}`    |
| About   | `odunayo-about.webp`   | `odunayo-about-{360,540,720}.{avif,webp}`   |
| Contact | `odunayo-contact.webp` | `odunayo-contact-{450,676,900}.{avif,webp}` |

Use them in a `<picture>` with `srcset` (ETE-91): AVIF first, then WebP, with the source's `width` and `height` set so the layout doesn't shift. The largest export is 720 px wide (900 for contact), which covers a 360 px slot at 2x; a higher-resolution original would sharpen larger slots on high-density screens. After replacing a photo, run `pnpm ds:portraits`; `pnpm test:scripts` fails while an export is missing or the wrong size.

## Open Graph image

`src/assets/og/default.jpg` (1200 × 630) is the image shown when a link to the site is shared. `pnpm ds:og` builds it as HTML in the site's fonts and brand colours, fills it from the data files (name, headline, location, years of experience, site URL, hero portrait) and renders it with Playwright's Chromium, so it updates itself when the data changes: run `pnpm ds:og` after editing those fields. `site.json` → `ogImage` points at it and `ogImageAlt` describes it; every page shares it in its Open Graph and Twitter tags (ETE-112). ETE-113 can also render per-page variants (an `eyebrow` such as "Services") from the same template. `pnpm test:scripts` fails while the image is missing or not 1200 × 630.
