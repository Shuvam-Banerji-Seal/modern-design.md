# North Kingdom — design.md

> A structured design specification of **https://www.northkingdom.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/northkingdom/` (gitignored)
> **Build target:** `showcase/html/northkingdom/index.html`, `showcase/css/northkingdom/style.css`, `showcase/js/northkingdom/script.js`

<!--
HOW TO READ THIS FILE (v2 conventions)

- Every value is either OBSERVED (taken from the dump or a screenshot of
  the original) or SPECIFIED (a decision this spec makes so the build is
  unambiguous). Mark SPECIFIED values with "(spec)" where the reader
  could mistake them for an observation. Unmarked values are observed.
- MUST, MUST NOT and SHOULD carry their RFC 2119 meaning in the Build
  Specification and Acceptance Criteria sections.
- A builder reads this file top to bottom once, then builds in the order
  given in "Build Specification → Build order".
-->

---

## Overview

North Kingdom is a Swedish creative agency that positions itself as a studio for the games industry, and its homepage is a dark, single-scroll portfolio. A full-viewport hero shows a deep violet glow on near-black `#050311` (a WebGL shield showreel on the original) with the studio name set very large in a condensed uppercase display face at the bottom-left and a white circular play button in the middle. Below it sit a two-column grid of eight case cards with a blurred color halo on hover, a full-width 16:9 showreel block, a statement text block, a white band with two rows of infinitely scrolling client logo plates, a light-theme two-column text block, and a sticky footer that is revealed from under the page with a giant wordmark. The palette is strictly monochrome (brand black, white and white at fixed opacities) so that the imagery and video carry all the color; motion is heavy but calm: smooth scrolling, per-character text reveals, staggered card reveals, a 30-second linear marquee.

**Category:** Marketing / Portfolio
**Primary surface observed:** Homepage (`/`); JSON data for `/work`, `/about`, `/careers`, `/contact`; mobile hero screenshot `nk-hero.png` (390×844)
**Tone:** Confident, understated, gaming-industry native, restrained typography
**Framework detected (if any):** Next.js (Pages Router) + React 18, CSS Modules (hashed class names such as `HomeHero_homeHero__RsbVk`), no Tailwind

### Signature traits (must survive any rebuild)

1. Near-black violet `--color-black: #050311` (not `#000000`) as the page background with pure `#FFFFFF` type; no accent hue anywhere in the UI chrome.
2. Studio name in the hero set in the condensed display face (`--font-display`, Oswald 500 in the build), UPPERCASE, flush **left** and anchored to the **bottom** of the hero (observed in `nk-hero.png`), never centered.
3. Hero background is a soft violet glow (`#160F3C` core) with a second blue glow (`#0D1545`) lower right, drifting slowly on a canvas (`hero-glow` behavior), fading to black at the bottom (`.hero__fade`, 30vh desktop / 5vh mobile).
4. A pure white circular play button (`.play-button`, 88px desktop / 56px mobile) with a black triangle, scale 1.1 on hover and 0.93 on press.
5. Two-column case grid (`.case-grid`, gap 20px) whose 16:9 thumbnails (radius 8px) shrink to `scale(0.98)` on hover while a `blur(90px)` copy of the thumbnail fades to opacity 0.6 behind it.
6. A white marquee band (`#clients`) with two rows (140px tall) of logo plates scrolling at a constant 30s linear cycle, overlapping adjacent sections by 40px top and bottom.
7. Fluid type that interpolates between 850px and 1980px viewports (`--fs-display` 44 → 180px, `--fs-body` 16 → 32px, `--fs-mono` 12 → 17px) with negative tracking (-0.02em, -0.05em from 90em up).
8. Sticky footer revealed from under the page (`main` z-index 1 over `footer` z-index 0, `position: sticky; bottom: 0`) with a full-width wordmark and a scroll-to-top text button whose arrow rotates with scroll progress.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (CSS gradients and a 2D canvas glow).
- **Is not:** a copy of the original's text, shield logo artwork, photos,
  videos (Mux HLS streams), WebGL shaders or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

---

## Visual Language

### Color

The dump defines a complete token set in `css/99da1399fd117c59__a3980ef7.css:1`. The site supports dark and light themes via `data-theme` on `<html>` and on individual sections (`[data-theme="light"]`). Token names below keep the original names (they are already descriptive).

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--color-black` | `#050311` | Brand "black": very deep blue-violet. Page, hero, cases, reel, statement, footer |
| Background (light section) | `--color-white` | `#FFFFFF` | `#clients` marquee band and `#about` light text block |
| Background (elevated, spec) | `--color-elevated` | `#0B0A1A` | (spec) thumbnail placeholder behind gradients while loading; reel frame base |
| Text (primary on dark) | `--color-white` | `#FFFFFF` | Titles, client names, nav |
| Text (secondary on dark) | `--color-white-80` | `rgba(255, 255, 255, 0.8)` | Body paragraphs on dark (effective `#CDCDCF` on `#050311`) |
| Text (muted on dark) | `--color-white-60` | `rgba(255, 255, 255, 0.6)` | Case project titles, footer text (effective `#9B9AA0`) |
| Text (subtle on dark) | `--color-white-50` | `rgba(255, 255, 255, 0.5)` | Scroll hint in the build (effective `#828188`) |
| Text (faintest) | `--color-white-30` | `rgba(255, 255, 255, 0.3)` | Observed on the hero scroll hint (`nk-hero.png` pixel ≈ `#4A4953`); decoration only in the build |
| Text (primary on light) | `--color-black` | `#050311` | `#about` heading and body |
| Text (muted on light) | `--color-black-60` | `rgba(5, 3, 17, 0.6)` | Link hover on light; footer text on light (effective `#696870`) |
| Black 80 | `--color-black-80` | `rgba(5, 3, 17, 0.8)` | Reel overlay gradient start |
| Black 50 | `--color-black-50` | `rgba(5, 3, 17, 0.5)` | Menu backdrop (observed `Menu_menu__overlay`) |
| Black 40 | `--color-black-40` | `rgba(5, 3, 17, 0.4)` | |
| Black 25 | `--color-black-25` | `rgba(5, 3, 17, 0.25)` | Cursor follower bg on `/work` (not in build) |
| Dark gray 70 | `--color-dark-gray-70` | `rgba(44, 43, 52, 0.7)` | Base hue `#2C2B34`; video control bar backdrop in build |
| Gray 60 | `--color-gray-60` | `hsla(247, 7%, 55%, 0.6)` | Base hue `#868494` |
| Gray 40 | `--color-gray-40` | `hsla(247, 7%, 55%, 0.4)` | Hairlines (`--border-hairline`) |
| Gray 20 | `--color-gray-20` | `hsla(247, 7%, 55%, 0.2)` | Progress track, plate border |
| Foreground (themed) | `--color-fg` | `var(--color-white)` dark / `var(--color-black)` light | |
| Background (themed) | `--color-bg` | `var(--color-black)` dark / `var(--color-white)` light | |
| Hero glow A (spec, sampled) | `--glow-violet` | `#160F3C` | Brightest pixel sampled at 50 %/36 % of `nk-hero.png` is `#130E36` |
| Hero glow B (spec, sampled) | `--glow-blue` | `#0D1545` | Sampled at 67 %/64 % of `nk-hero.png` as `#0C123E` |
| Video control hover | `--control-hover` | `rgba(255, 255, 255, 0.376)` | Original writes `#FFFFFF60` (8-digit hex, 0x60 = 37.6 %) |
| Plyr default (overridden) | — | `#00B2FF` | Plyr's default fill; the site overrides it to `transparent`. MUST NOT appear in the build |

- **Usage ratios** (typical 1440×900 viewport while scrolling): `--color-black` 80 %, white type 12 %, white marquee/light sections appear as full-width bands (0 % or 100 % of a viewport depending on scroll), case gradients 25–40 % of the viewport while the case grid is on screen. There is no accent color.
- **Pairings and WCAG contrast** (computed, alpha blended onto the background first):

| Text | Background | Effective text | Ratio | Use |
| --- | --- | --- | --- | --- |
| `#FFFFFF` | `#050311` | `#FFFFFF` | 20.44 | Titles, nav, client names |
| white-80 | `#050311` | `#CDCDCF` | 12.87 | Body on dark |
| white-60 | `#050311` | `#9B9AA0` | 7.32 | Project titles, footer row (v1 said ~10.5:1; recomputed) |
| white-50 | `#050311` | `#828188` | 5.30 | Scroll hint (build) |
| white-30 | `#050311` | `#504F58` | 2.53 | FAILS: decoration only, never text in the build |
| `#050311` | `#FFFFFF` | `#050311` | 20.44 | `#about` text, play-button triangle, plate names |
| black-60 | `#FFFFFF` | `#696870` | 5.50 | Link hover on light, footer on light |
| black-50 | `#FFFFFF` | `#828188` | 3.86 | Observed footer-on-light color; FAILS 4.5 — build uses black-60 |
| `#FFFFFF` | `#160F3C` | `#FFFFFF` | 18.36 | Hero title over glow core |
| white-60 | `#0B0A1A` | `#9B9AA0` | 7.01 | Muted text on elevated panel |
| `#FFFFFF` | `#2C2B34` | `#FFFFFF` | 13.98 | Video control icons on control bar |
| `#FFFFFF` | `#1B0B1E` | `#FFFFFF` | 18.86 | Worst case of white text near a case gradient's dark stop |

- **Theme switching:** sections carry `data-theme="dark"` (default) or `data-theme="light"`. In the build only `#about` (`data-theme="light"`) is light and only `#clients` has a white background. The themed tokens `--color-fg` / `--color-bg` are redefined on `[data-theme="light"]`. The footer stays dark in the build (spec; the original can switch its footer theme with a 300ms `background-color, color` transition).

### Typography

The original ships three self-hosted families with `font-display: swap` (`css/092e3be343fee967__23e9b07f.css:1`, `css/ff603c3baa80b4fa__4d9dde0f.css:1`): `FKDisplay` (one weight, narrow, `FKDisplaynarrowdotv1-RegularAlt`), `FKGroteskNeue` (Regular, Bold) and `FKGroteskMono` (Regular, Medium 600). The build uses the Google Fonts substitutes from the font sourcing table; the Family column below already names the build stacks.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero title (`.hero__title`) | `var(--font-display)` Oswald | 500 | `var(--fs-hero)` = `clamp(72px, calc(44px + 136 * ((100vw - 850px) / 1130)), 180px)`; `20vw` below 48em | 0.9 | `-0.02em`; `-0.05em` ≥ 90em |
| Display H2 (section titles, menu items) | `var(--font-display)` Oswald | 500 | `var(--fs-display)` = `clamp(44px, calc(44px + 136 * ((100vw - 850px) / 1130)), 180px)` | 0.95 | `-0.02em`; `-0.05em` ≥ 90em |
| H3 client name / project title | `var(--font-body)` Inter | 400 | `var(--fs-body)` = `clamp(16px, calc(16px + 16 * ((100vw - 850px) / 1130)), 32px)` | 1.15 | `0`; `-0.01em` ≥ 90em |
| Body / paragraph | `var(--font-body)` Inter | 400 | `var(--fs-body)` | 1.15 | `0`; `-0.01em` ≥ 90em |
| Nav link | `var(--font-body)` Inter | 400 | `var(--fs-nav)` = `24px` (observed computed at 1440) | 1.15 | `-0.01em` |
| Caption / mono label | `var(--font-mono)` DM Mono | 400 | `var(--fs-mono)` = `clamp(12px, calc(12px + 5 * ((100vw - 850px) / 1130)), 17px)` | 1.15 | `0.05em`, UPPERCASE |
| Scroll hint | `var(--font-mono)` DM Mono | 400 | `11px` (observed cap height 7–8px at 390w) | 1 | `0.08em`, UPPERCASE |
| Footer wordmark (spec stand-in for SVG) | `var(--font-display)` Oswald | 600 | `var(--fs-wordmark)` = `14.2vw` | 0.82 | `-0.03em`, UPPERCASE |
| Small UI / timecode | `var(--font-mono)` DM Mono | 400 | `13px` | 1.3 (16.9px observed tooltip) | `0` |
| Bold inline | `var(--font-body)` Inter | 700 | inherits | inherits | inherits |

Resolved sizes of the fluid tokens (the interpolation is flat below 850px and capped at 1980px):

| Token | 375px | 768px | 1440px | 1980px |
| --- | --- | --- | --- | --- |
| `--fs-display` | 44px | 44px | 115.0px (observed computed 115px, tracking -5.75px) | 180px |
| `--fs-hero` | 75px (20vw override) | 72px (min) | 115.0px | 180px |
| `--fs-body` | 16px | 16px | 24.35px | 32px |
| `--fs-mono` | 12px | 12px | 14.61px | 17px |
| `--fs-wordmark` | 53.3px | 109.1px | 204.5px | 281.2px |

Rules:
- `text-transform: uppercase` on `.hero__title`, every `.display` heading, `.menu__link`, `.mono` labels, the scroll hint and the footer wordmark (hero uppercase observed in `nk-hero.png`; extended to all display roles as spec). Body, client names and project titles stay sentence/title case.
- No `font-feature-settings`; `font-variant-numeric: tabular-nums` on the video timecode only (spec).
- `text-wrap: balance` on `.display` headings; `text-wrap: pretty` on paragraphs.
- No hyphenation (`hyphens: manual`).
- Split markup for the reveal (Splitting.js on the original, written by hand in the build): every `[data-split]` element becomes `span.split-word > span.split-char` with `--char-index` custom properties; each `.split-word` gets `display: inline-block; overflow: hidden; vertical-align: top` (line clip, as the original `TextReveal` wraps lines in `overflow: hidden`). The original text stays in an `aria-label` on the element.
- Mobile hero title (observed at 390w): two lines "NORTH" / "KINGDOM", cap height 63px, line pitch 70px (≈0.9 × 78px), left ink edge at x=25, last baseline at y=809.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| FKDisplay (narrow, self-hosted, licensed) | Oswald | 500, 600 | `"Oswald", "Arial Narrow", "Roboto Condensed", sans-serif` | Condensed grotesk with tall caps (cap height ≈ 0.81em, matching the 63/78 ratio measured in `nk-hero.png`) and flat terminals; 500 matches the visual weight of the single FKDisplay cut |
| FKGroteskNeue (Regular, Bold) | Inter | 400, 700 | `"Inter", "Helvetica Neue", Arial, sans-serif` | Neutral neo-grotesk, similar x-height (≈0.53) and open apertures; reads like FK Grotesk at 16–32px |
| FKGroteskMono (Regular, Medium) | DM Mono | 400, 500 | `"DM Mono", "SFMono-Regular", Menlo, Consolas, monospace` | Grotesque-shaped monospace (not a slab or typewriter mono), like FK Grotesk Mono |

Exact link (one request, MUST be in `<head>` before the stylesheet):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;700&family=Oswald:wght@500;600&display=swap" rel="stylesheet">
```

No other families may be used (the previous build used Georgia for a marquee wordmark; that is not allowed).

### Spacing & radius

- **Base unit:** 4px (observed values are multiples of 4 except 10, 42, 52 which are kept where observed).
- **Scale (tokens):** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12: 48px`, `--space-14: 56px`, `--space-20: 80px`, `--space-24: 96px`, `--space-40: 160px`.
- **Page gutter:** `--page-margin: 20px` at every breakpoint (observed on `Layout_content` and `ContentWrapper`).
- **Section padding:**

| Section | Mobile (< 48em) | Desktop (≥ 48em) | Source |
| --- | --- | --- | --- |
| `#hero` | 0 (full bleed); title at `left: 20px; bottom: 36px` | title at `left: 20px; bottom: 40px` (spec) | observed mobile, spec desktop |
| `#work` | `96px 20px 48px` (spec) | `160px 20px 112px` (spec; 160 matches the observed statement bottom padding) | spec |
| `#reel` | `0 0 96px` (spec) | `0 20px 160px` (spec) | spec |
| `#statement` | `0 20px 120px` (spec) | `0 20px 160px` | observed desktop |
| `#clients` | `20px 0 40px` inside the band | same | observed rows (`margin-top: 20px`) |
| `#about` (light) | `120px 20px 80px` (80 observed + 40 bleed) | `120px 20px 80px`; `200px 20px 160px` ≥ 90em (spec) | observed `80px 20px` |
| `footer` | `42px 20px 56px` | `52px 20px 24px` | observed |

- **Radii:** `--radius-card: 8px` (case thumbnail; controls container bottom corners `0 0 8px 8px`); `--radius-tooltip: 5px` (skip link); `--radius-range: 26px` (not used in build); `--radius-pill: 100px` (progress bar); `--radius-round: 50%` (play, close buttons).
- **Shadows:** `--shadow-tooltip: rgba(0, 0, 0, 0.15) 0px 1px 2px 0px` (the only shadow on the site; used on the skip link). MUST NOT add card shadows.
- **Borders / hairlines:** `--border-hairline: 1px solid hsla(247, 7%, 55%, 0.4)` (observed on the mobile grid close button); used in the build for the footer top rule only (spec). Plates use `1px solid hsla(247, 7%, 55%, 0.2)` (spec). No borders on cards.
- **Z-index layers:**

| Token | Value | Element |
| --- | --- | --- |
| `--z-footer` | 0 | `footer.site-footer` (observed `z-index: 0`) |
| `--z-main` | 1 | `main` (spec: covers the sticky footer) |
| `--z-hero-canvas` | 0 | `.hero__canvas` inside `#hero` |
| `--z-hero-content` | 2 | hero title, play button, scroll hint |
| `--z-marquee` | 2 | `#clients` (observed `z-index: 2`) |
| `--z-header` | 50 | `.site-header` |
| `--z-menu` | 100 | `.menu` overlay |
| `--z-loader` | 200 | `.loader` (original hero overlay uses 9 inside its stacking context) |
| `--z-skip` | 300 | `.skip-link` |

### Iconography

- **Style:** filled, geometric, custom inline SVG. No icon library (no Lucide, Phosphor, Heroicons).
- **Original inventory:** shield logo (viewBox `0 0 66 86`, two paths), stair-step menu arrow (viewBox `0 0 28 49`), play triangle (viewBox `0 0 24 24`), Plyr sprite (18×18 symbols), custom fullscreen icon (`svgs/fullscreen-icon-definition__fa9b210e.svg`).
- **Sizes:** logo 40×52 at 390w (observed in `nk-hero.png`, top-left at x=21, y=17), 48×62 at ≥ 48em (spec); menu arrow 28×49 desktop, 16×28 mobile (spec); play icon 24px in an 88px button, 18px in a 56px button (spec); video controls 18×18 (observed Plyr size).
- **Inventory for the build** (all `fill="currentColor"` unless noted; generic geometry, not traced):

| Icon | viewBox | Path / shapes | Used in |
| --- | --- | --- | --- |
| Generic shield | `0 0 66 86` | `<path d="M33 2 L64 12 V40 C64 60 50 76 33 84 C16 76 2 60 2 40 V12 Z"/>` solid, no interior mark | `.site-header__logo`, `.loader__mark` |
| Play | `0 0 24 24` | `<path d="M7 4.5 L20 12 L7 19.5 Z"/>` | `.play-button`, `.player__toggle` (paused) |
| Pause | `0 0 24 24` | `<rect x="6" y="4.5" width="4" height="15"/><rect x="14" y="4.5" width="4" height="15"/>` | `.player__toggle` (playing) |
| Volume on | `0 0 24 24` | `<path d="M3 9 H7 L12 5 V19 L7 15 H3 Z"/><path d="M15.5 8.5 C17.5 10.5 17.5 13.5 15.5 15.5" fill="none" stroke="currentColor" stroke-width="2"/>` | `.player__mute` |
| Volume off | `0 0 24 24` | `<path d="M3 9 H7 L12 5 V19 L7 15 H3 Z"/><path d="M15 9 L21 15 M21 9 L15 15" stroke="currentColor" stroke-width="2"/>` | `.player__mute[aria-pressed="true"]` |
| Fullscreen | `0 0 24 24` | `<path d="M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15" fill="none" stroke="currentColor" stroke-width="2"/>` | `.player__full` |
| Close (X) | `0 0 24 24` | `<path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>` | `.menu__close` |
| Stair arrow | `0 0 28 49` | `<path d="M0 0 H7 V7 H14 V14 H21 V21 H28 V28 H21 V35 H14 V42 H7 V49 H0 V42 H7 V35 H14 V28 H21 V21 H14 V14 H7 V7 H0 Z"/>` (pixel-step chevron pointing right) | `.menu__arrow` |
| Up arrow | `0 0 16 16` | `<path d="M8 2 L14 8 L12.6 9.4 L9 5.8 V14 H7 V5.8 L3.4 9.4 L2 8 Z"/>` | `.footer__top-icon` |
| Burger | `0 0 24 10` | `<rect y="0" width="24" height="2"/><rect y="8" width="24" height="2"/>` (observed: two 2px bars, 24px wide, 8px apart at x 336–359, y 39–48 in `nk-hero.png`) | `.site-header__burger` |

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --color-black: #050311;
  --color-white: #FFFFFF;
  --color-elevated: #0B0A1A;            /* (spec) */
  --color-white-80: rgba(255, 255, 255, 0.8);
  --color-white-60: rgba(255, 255, 255, 0.6);
  --color-white-50: rgba(255, 255, 255, 0.5);
  --color-white-30: rgba(255, 255, 255, 0.3);
  --color-black-80: rgba(5, 3, 17, 0.8);
  --color-black-60: rgba(5, 3, 17, 0.6);
  --color-black-50: rgba(5, 3, 17, 0.5);
  --color-black-40: rgba(5, 3, 17, 0.4);
  --color-black-25: rgba(5, 3, 17, 0.25);
  --color-dark-gray-70: rgba(44, 43, 52, 0.7);
  --color-gray-60: hsla(247, 7%, 55%, 0.6);
  --color-gray-40: hsla(247, 7%, 55%, 0.4);
  --color-gray-20: hsla(247, 7%, 55%, 0.2);
  --color-fg: var(--color-white);
  --color-bg: var(--color-black);
  --glow-violet: #160F3C;               /* sampled, see Color */
  --glow-blue: #0D1545;                 /* sampled, see Color */
  --control-hover: rgba(255, 255, 255, 0.376);

  /* case thumbnail recipes (spec, see Substitution plan) */
  --case-1: linear-gradient(160deg, #F2A65A 0%, #B23A48 45%, #1B0B1E 100%);
  --case-2: radial-gradient(120% 120% at 30% 20%, #7FD8E8 0%, #2A6FDB 40%, #0A1433 100%);
  --case-3: linear-gradient(135deg, #C8F169 0%, #3E8E41 50%, #0B1F12 100%);
  --case-4: conic-gradient(from 200deg at 60% 40%, #FFB347 0deg, #E8505B 126deg, #3B1C4A 252deg, #FFB347 360deg);
  --case-5: linear-gradient(200deg, #D9D4C7 0%, #7A6F5D 50%, #1E1A14 100%);
  --case-6: radial-gradient(130% 110% at 70% 80%, #FFC6E0 0%, #D9468F 45%, #2A0A1E 100%);
  --case-7: linear-gradient(150deg, #9AA5B1 0%, #3A4A5C 50%, #0B0F16 100%);
  --case-8: radial-gradient(120% 140% at 25% 30%, #B39DFF 0%, #5B3FD9 45%, #120A33 100%);
  --sheen: linear-gradient(115deg, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.12) 50%, rgba(255, 255, 255, 0) 60%);
  --reel-poster: radial-gradient(60% 80% at 30% 40%, #2A1F66 0%, rgba(42, 31, 102, 0) 70%), radial-gradient(50% 60% at 75% 65%, #12306B 0%, rgba(18, 48, 107, 0) 70%), linear-gradient(120deg, #050311 0%, #0B0A1A 50%, #050311 100%);

  /* ---------- type ---------- */
  --font-display: "Oswald", "Arial Narrow", "Roboto Condensed", sans-serif;
  --font-body: "Inter", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "DM Mono", "SFMono-Regular", Menlo, Consolas, monospace;
  --fs-display: clamp(44px, calc(44px + 136 * ((100vw - 850px) / 1130)), 180px);
  --fs-hero: clamp(72px, calc(44px + 136 * ((100vw - 850px) / 1130)), 180px);
  --fs-hero-mobile: 20vw;
  --fs-body: clamp(16px, calc(16px + 16 * ((100vw - 850px) / 1130)), 32px);
  --fs-mono: clamp(12px, calc(12px + 5 * ((100vw - 850px) / 1130)), 17px);
  --fs-nav: 24px;
  --fs-hint: 11px;
  --fs-small: 13px;
  --fs-wordmark: 14.2vw;
  --lh-display: 0.95;
  --lh-hero: 0.9;
  --lh-body: 1.15;
  --lh-wordmark: 0.82;
  --ls-display: -0.02em;
  --ls-display-wide: -0.05em;     /* >= 90em */
  --ls-body-wide: -0.01em;        /* >= 90em */
  --ls-mono: 0.05em;
  --ls-hint: 0.08em;
  --ls-wordmark: -0.03em;

  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-20: 80px;
  --space-24: 96px;
  --space-40: 160px;
  --page-margin: 20px;
  --header-height: 80px;        /* observed --nav-height on PageHero */
  --grid-gap: 20px;
  --marquee-row: 140px;
  --marquee-bleed: 40px;

  /* ---------- radius, shadow, border ---------- */
  --radius-card: 8px;
  --radius-tooltip: 5px;
  --radius-range: 26px;
  --radius-pill: 100px;
  --radius-round: 50%;
  --shadow-tooltip: rgba(0, 0, 0, 0.15) 0px 1px 2px 0px;
  --border-hairline: 1px solid hsla(247, 7%, 55%, 0.4);
  --border-plate: 1px solid hsla(247, 7%, 55%, 0.2);
  --focus-ring: 0 0 0 2px var(--color-black), 0 0 0 4px var(--color-white);

  /* ---------- motion ---------- */
  --ease-out-quad: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-in-cubic: cubic-bezier(0.55, 0.055, 0.675, 0.19);   /* (spec) standard value for the observed name */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);               /* (spec) Material-3 standard; v1 names the set */
  --ease-reveal: cubic-bezier(0.19, 0.39, 0, 0.99);           /* observed PageHero image */
  --dur-micro: 100ms;
  --dur-small: 200ms;
  --dur-medium: 300ms;
  --transition-duration-medium: 350ms;
  --dur-large: 600ms;
  --dur-enter: 800ms;            /* (spec) block/card reveal */
  --dur-char: 900ms;             /* (spec) char reveal */
  --dur-reveal: 1200ms;
  --dur-marquee: 30s;
  --stagger-char: 20ms;          /* (spec) */
  --stagger-card: 100ms;         /* (spec) */

  /* ---------- layers ---------- */
  --z-footer: 0;
  --z-main: 1;
  --z-hero-canvas: 0;
  --z-hero-content: 2;
  --z-marquee: 2;
  --z-header: 50;
  --z-menu: 100;
  --z-loader: 200;
  --z-skip: 300;
}

[data-theme="light"] {
  --color-fg: var(--color-black);
  --color-bg: var(--color-white);
}

/* Breakpoints (cannot be custom properties):
   mobile    @media (max-width: 47.99em)   (< 768px)
   tablet+   @media (min-width: 48em)      (>= 768px)
   fluid     interpolation starts at 850px (inside the clamp() tokens)
   wide      @media (min-width: 90em)      (>= 1440px)
   cap       1980px (inside the clamp() tokens)
   hover     @media (hover: hover) and (pointer: fine)
*/
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. Content spans `100vw - 2 × --page-margin` (observed: no max-width on `Layout_content`).
- **Page gutter:** `--page-margin: 20px` at all breakpoints.
- **Grid:** a 12-column grid for text blocks (spec; the original `/work` archive uses a 12-column `--grid-columns` grid): `.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap); }`. The case list uses its own observed grid: `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px` (`css/895d1cc0342c84f8__83a98480.css:1`).
- **Breakpoints:** the build is **mobile-first**: base styles are mobile; `@media (min-width: 48em)` adds tablet/desktop; `@media (min-width: 90em)` adds the wide tracking. The observed `@media (max-width: 47.99em)` is used only for the hero title size override.
- **Vertical rhythm:** 8px baseline; section spacing in multiples of 8 (48, 80, 96, 160).
- **Column math at 1440px:** content width 1400px, 12 columns of 98.33px with 20px gaps; 2-column case grid columns of 690px (thumbnail 690×388.1px at 16:9).

Page flow, top to bottom: `.skip-link` → `.loader` (fixed, removed after intro) → `header.site-header` (fixed) → `#menu` (fixed overlay, hidden) → `main#main` containing `#hero` → `#work` → `#reel` → `#statement` → `#clients` → `#about` → then `footer#site-footer` (sticky, revealed under `main`).

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass to `#main`.
- **Box:** `position: fixed; top: 12px; left: 12px; z-index: var(--z-skip); padding: 12px 16px; background: var(--color-white); color: var(--color-black); border-radius: var(--radius-tooltip); box-shadow: var(--shadow-tooltip)`; translated off-screen (`transform: translateY(-200%)`) until `:focus-visible`, then `translateY(0)`.
- **Contents:** `<a class="skip-link" href="#main">` text `skip.label`, `--font-body` 16px 400.
- **Motion:** `transform var(--dur-small) var(--ease-out-quad)`.

### 1. Loader (`.loader`)

- **Purpose:** covers the page until fonts are ready (original: `HomeHero_homeHero__overlay` with `opacity: 1` + a `Loader` SVG of max 108px, two fills `--_color-bg` / `--_color-fg`).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader); background: var(--color-black); display: grid; place-items: center; pointer-events: none; transition: opacity var(--dur-large) var(--ease-out-quad)`.
- **Contents:** `svg.loader__mark` (generic shield, `width: 72px` mobile / `108px` desktop, aspect 66:86). Two paths with the same `d`: `.loader__bg` filled `--color-white-30`, `.loader__fg` filled `--color-white` with `clip-path: inset(100% 0 0 0)` initially.
- **Motion:** `.loader.is-filling .loader__fg { animation: loader-fill 900ms var(--ease-standard) forwards }`; `.loader.is-done { opacity: 0 }`; removed (`hidden`) on `transitionend`.
- **Responsive:** only the mark size changes.

### 2. Header (`header.site-header`)

- **Purpose:** logo home link + primary nav (desktop) / burger (mobile).
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-header); display: flex; justify-content: space-between; align-items: flex-start; padding: 17px 20px 0` mobile (observed logo at x=21, y=17), `padding: 24px` ≥ 48em (observed). Background transparent; `pointer-events: none` on the header box, `pointer-events: auto` on its children (so it never blocks the hero).
- **Contents:**
  1. `a.site-header__logo[href="#main"]` — contains the generic shield `svg`, `width: 40px; height: 52px` mobile, `48px × 62px` ≥ 48em, `color: var(--color-white)`; `<span class="visually-hidden">` text `header.logoLabel`.
  2. `nav.site-nav[aria-label="Primary"] > ul.site-nav__list` — `display: flex; gap: 24px` (observed 24px item spacing), 4 `li > a.site-nav__link` (`nav.work`, `nav.about`, `nav.careers`, `nav.contact`), `--font-body` 400 `--fs-nav` (24px), `color: var(--color-white)`. `display: none` below 48em.
  3. `button.site-header__burger[aria-expanded="false"][aria-controls="menu"]` — 44×44 hit area, transparent, contains the burger SVG (24×10, `color: var(--color-white)`); `margin: 1px -10px 0 0` so the bars' right edge sits 20px from the viewport edge and their top at y≈39 (observed). `display: none` ≥ 48em.
- **Decoration:** none (no gradient, no blur, no border).
- **Motion:** intro fade (see `intro`); `header-hide` behavior: on scroll down past 120px the logo and nav fade (`opacity 0`, `--dur-medium`) and translate `-12px` (spec); scroll up reveals. Observed attribute: `data-is-visible="false"` → logo `opacity: 0`.
- **Responsive:** < 48em burger only; ≥ 48em inline nav, no burger.

### 3. Menu overlay (`#menu.menu`)

- **Purpose:** full-screen navigation on mobile (original `Menu_menu` with `data-is-menu-open`).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu)`; `[hidden]` when closed. Children: `.menu__backdrop` (`position: absolute; inset: 0; background: var(--color-black-50)`), `.menu__panel` (`position: relative; width: 100%; height: 100%; background: var(--color-black); padding: 40px 16px; display: flex; flex-direction: column; justify-content: flex-end` — observed padding; bottom alignment is spec, echoing the hero title).
- **Contents:**
  1. `button.menu__close` — 40px circle mobile / 48px ≥ 48em (observed), `background: var(--color-white)`, `color: var(--color-black)`, X icon 18px; `position: absolute; top: 17px; right: 20px`.
  2. `nav[aria-label="Menu"] > ul.menu__list` (`display: flex; flex-direction: column; gap: 8px`) `> li` × 4 → `a.menu__link` (`display: flex; align-items: center; gap: 16px`) containing `svg.menu__arrow` (16×28 mobile, 28×49 ≥ 48em) + `span` label (`nav.*` keys). Type: `--font-display` 500, `font-size: max(56px, var(--fs-display))` (spec floor; observed size equals the hero display size), UPPERCASE, `line-height: var(--lh-display)`, `color: var(--color-white)`.
  3. `p.menu__foot.mono` — `menu.foot`, `--fs-mono`, `--color-white-60`, `margin-top: 40px`.
- **Motion:** `menu-open` / `menu-close` timelines; arrow `transform: rotate(180deg)` on `.menu__link[aria-current="true"]` (observed active rotation).
- **Responsive:** ≥ 48em the burger is hidden so the menu is never opened, but the markup stays.

### 4. Hero (`#hero`)

- **Purpose:** full-viewport intro: glow, studio name, showreel play button.
- **Box:** `position: relative; height: 100vh; height: 100svh; min-height: 560px; background: var(--color-black); overflow: hidden`. Fallback background (also the no-JS and no-canvas look): `radial-gradient(45% 40% at 50% 36%, #160F3C 0%, rgba(22, 15, 60, 0) 100%), radial-gradient(28% 22% at 67% 64%, #0D1545 0%, rgba(13, 21, 69, 0) 100%), #050311`.
- **Grid placement:** absolute layers, no grid.
- **Contents (DOM order):**
  1. `canvas.hero__canvas[aria-hidden="true"]` — `position: absolute; inset: 0; width: 100%; height: 100%; z-index: var(--z-hero-canvas)`; drawn by `Hero glow`.
  2. `.hero__fade` — `position: absolute; left: 0; right: 0; bottom: 0; height: 5vh` mobile / `30vh` ≥ 48em; `background: linear-gradient(0deg, var(--color-black) 0%, rgba(5, 3, 17, 0) 100%)`; `pointer-events: none` (observed on `WebglScene_webglCanvas::after`).
  3. `button.play-button.hero__play[aria-label]` (`hero.play`) — `position: absolute; left: 50%; top: 42%` mobile (observed center 194.5, 353.5 at 390×844) / `top: 50%` ≥ 48em (spec); size 56px mobile / 88px ≥ 48em; `z-index: var(--z-hero-content)`. Click scrolls to `#reel` and starts the stand-in player.
  4. `h1.hero__title[data-split]` — `position: absolute; left: 20px; bottom: 36px` mobile (observed: last baseline 35px above the hero bottom) / `bottom: 40px` ≥ 48em; `z-index: var(--z-hero-content)`; `margin: 0`; `--font-display` 500; `font-size: var(--fs-hero-mobile)` (< 48em) / `var(--fs-hero)` (≥ 48em); `line-height: var(--lh-hero)`; `letter-spacing: var(--ls-display)` (`--ls-display-wide` ≥ 90em); UPPERCASE; `color: var(--color-white)`; `text-align: left`. Content: `<span class="hero__line">` `hero.title.line1` + a space + `<span class="hero__line">` `hero.title.line2`; `.hero__line { display: block }` below 48em (two lines), `display: inline` ≥ 48em (one line, ≈ 760px wide at 1440).
  5. `p.hero__hint[aria-hidden="true"]` — `hero.scroll`; `position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%)`; `--font-mono` 400 `--fs-hint` (11px), UPPERCASE, `letter-spacing: var(--ls-hint)`, `color: var(--color-white-50)` (observed is fainter, see Color); `z-index: var(--z-hero-content)`.
- **Decoration:** glow canvas + bottom fade. No grain, no lines, no text-shadow.
- **Motion:** `Hero glow` (continuous), char reveal on the title at intro (t = 1100ms), play button and hint fade in (t = 1400 / 1800ms), `hint-bob` on the hint (2.4s infinite, from t = 3000ms).
- **Responsive:** < 48em: 20vw title on two lines, 56px button at 42 %; ≥ 48em: `--fs-hero` on one line, 88px button at 50 %; ≥ 90em: tracking -0.05em. At 320px the title is 64px and "KINGDOM" ≈ 255px wide — fits inside 280px.

### 5. Featured cases (`#work`)

- **Purpose:** eight recent case studies.
- **Box:** `position: relative; background: var(--color-black); padding: 96px 20px 48px` mobile / `160px 20px 112px` ≥ 48em (spec).
- **Grid placement:** `h2.visually-hidden` (`work.heading`) then `ul.case-grid` (`list-style: none; margin: 0; padding: 0`) — mobile `display: flex; flex-direction: column` (observed), ≥ 48em `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 20px` (observed `gap: 20px`). There is NO visible section heading and NO eyebrow label on the original homepage; MUST NOT add one.
- **Contents:** 8 × `li.case-card.stagger` (component Case card), each `margin-bottom: 48px` (observed). Keys `cases[1..8].client`, `cases[1..8].project`. Thumbnail recipe `--case-1` … `--case-8` in order (set per card with `style="--case: var(--case-N)"`).
- **Motion:** `card-stagger-in` (IntersectionObserver, 100ms stagger within a batch); hover per component.
- **Responsive:** 1 column < 48em (thumbnail 335×188.4 at 375w), 2 columns ≥ 48em.

### 6. Featured showreel (`#reel`)

- **Purpose:** the anniversary showreel block (original: `FeaturedVideo` with a Plyr/Mux player).
- **Box:** `position: relative; background: var(--color-black); padding: 0 0 96px` mobile / `0 20px 160px` ≥ 48em (spec).
- **Contents:**
  1. `.reel__frame.reveal` — `position: relative; width: 100%; aspect-ratio: 16 / 9; overflow: hidden; background: var(--color-elevated)`; ≥ 48em `height: calc(100vh - 2 * var(--page-margin) - var(--header-height)); aspect-ratio: auto` (observed: `calc(100vh - 2*var(--page-margin) - var(--header-height))` = 780px at 900 tall). No radius on the frame (observed).
  2. `.reel__poster[aria-hidden="true"]` — `position: absolute; inset: 0`; `background: var(--reel-poster); background-size: 200% 200%`; `::after` badge (Substitution plan); animation `reel-pan` only while `.reel.is-playing`.
  3. `button.play-button.reel__play` — centered (`top: 50%; left: 50%`), 56px / 88px. Hidden (`opacity: 0; pointer-events: none`) while playing.
  4. `.reel__overlay` — ≥ 48em: `position: absolute; left: 0; right: 0; bottom: 0; padding: 0 20px 32px; display: flex; flex-direction: column; align-items: flex-start; background: linear-gradient(0deg, var(--color-black-80) 0%, rgba(5, 3, 17, 0) 100%)` (observed `padding-bottom: 32px`; gradient is spec for legibility); `transition: opacity var(--dur-medium) ease` (observed); `opacity: 0; pointer-events: none` while playing.
     - `p.reel__caption.mono` — `reel.caption`, `--fs-mono`, UPPERCASE, `--ls-mono`, `--color-white-60`, `margin: 0 0 16px`.
     - `h2.reel__title.display[data-split]` — `reel.title`, `--fs-display`, `--color-white`.
     - `p.reel__text` — `reel.body`, `--fs-body`, `--color-white-80`, `margin-top: 16px`, `width: 100%; padding-right: 0` mobile / `width: 50%; padding-right: 10%` ≥ 48em (observed).
  5. `.player` controls bar (component Video player stand-in) — `position: absolute; left: 0; right: 0; bottom: 0`; `hidden` until first play.
- **Motion:** `fade-up` on the frame (IO), char reveal on the title, `reel-pan` while playing.
- **Responsive:** < 48em the frame is full-bleed 16:9 (375×210.9) and `.reel__overlay` is moved **below** the frame: `position: static; background: none; padding: 20px 20px 0` (spec, so the text does not cover a 211px-tall frame). Because the overlay is a child of the frame, < 48em set `.reel__frame { overflow: visible; aspect-ratio: auto }` and give `.reel__poster` `position: relative; aspect-ratio: 16 / 9` and the play button `top: calc((100vw * 9 / 16) / 2)`.

### 7. Statement (`#statement`)

- **Purpose:** what the studio is, in one large line and one paragraph.
- **Box:** `background: var(--color-black); padding: 0 20px 120px` mobile / `0 20px 160px` ≥ 48em (observed desktop).
- **Grid placement:** `.grid` (12 columns). `h2.statement__title`: `grid-column: 1 / -1` mobile, `1 / span 10` ≥ 48em. `p.statement__text`: `1 / -1` mobile, `7 / -1` ≥ 48em (right half; observed TextBlock right column `width: 50%; padding-left: 10px`).
- **Contents:**
  1. `h2.statement__title.display[data-split]` — `statement.title`, `--fs-display`, UPPERCASE, `--color-white`, `margin: 0 0 20px` mobile / `0 0 40px` ≥ 48em (observed heading margins).
  2. `p.statement__text.reveal` — `statement.body`, `--fs-body`, `--color-white-80`, `max-width: 34em`, `margin: 0`.
- **Motion:** char reveal (title), `fade-up` (text, which starts at `opacity: 0` as observed on `TextBlock_right`).
- **Responsive:** stacked below 48em.

### 8. Clients marquee (`#clients`)

- **Purpose:** proof of clients, two endless rows of logo plates on white.
- **Box:** `position: relative; z-index: var(--z-marquee); background: var(--color-white); margin: -40px 0` (observed bleed); `padding: 20px 0 40px` (spec around the observed rows); `overflow: hidden`.
- **Contents:**
  1. `h2.visually-hidden` — `clients.heading`.
  2. `.marquee__sticky` — `position: sticky; top: 0` (observed; it has no extra height to pin against in the build, so it behaves as static — keep the rule anyway).
  3. Two `.marquee__row` (component Marquee row): `data-dir="forward"` and `data-dir="reverse"` (reverse is spec). Each row: `height: var(--marquee-row)` (140px), `margin-top: 20px` (first row `margin-top: 0`).
  4. Each row has `.marquee__track` containing two identical `ul.marquee__list` (the second `aria-hidden="true"`), each with 12 `li.marquee__item` (`clients.items[1..12]`; row B uses items in the order 7–12, 1–6).
- **Motion:** `marquee-scroll` 30s linear infinite; pauses on hover of the row (spec) and is static under reduced motion.
- **Responsive:** item margin `0 10px` < 48em, `0 16px` ≥ 48em (observed); row height stays 140px; plate width follows aspect 441:280 (220.5px).

### 9. About (`#about[data-theme="light"]`)

- **Purpose:** two-column studio description on a light surface (observed TextBlock #2 is light theme).
- **Box:** `position: relative; background: var(--color-white); color: var(--color-black); padding: 120px 20px 80px` (< 90em) / `200px 20px 160px` ≥ 90em (spec); `display: flex; flex-wrap: wrap` (observed); `flex-direction: column; gap: 32px` mobile.
- **Grid placement:** `.about__left` `width: 50%; padding-right: 10px` ≥ 48em, `width: 100%` mobile. `.about__right` `width: 50%; padding-left: 10px; display: flex; flex-direction: column; align-items: flex-start` ≥ 48em, `width: 100%` mobile (observed).
- **Contents:**
  1. `.about__left > h2.about__title.display[data-split]` — `about.title`, `--fs-display`, UPPERCASE, `color: var(--color-black)`, `margin: 0 0 20px` mobile / `0 0 40px` ≥ 48em.
  2. `.about__right.reveal > p.about__text` — `about.body`, `--fs-body`, `color: var(--color-black)`, `margin: 0`.
  3. `.about__right > a.text-link.about__link` — `about.link`, `margin-top: 40px` (observed), component Text link with `--link-color: var(--color-black)` and `--link-hover: var(--color-black-60)` (observed variable names `--color-text` / `--color-hover`).
- **Motion:** char reveal, `fade-up` on `.about__right`.
- **Responsive:** stacked below 48em.

### 10. Footer (`footer#site-footer.site-footer`)

- **Purpose:** wordmark sign-off, family line, back-to-top.
- **Box:** `position: sticky; bottom: 0; left: 0; right: 0; width: 100%; z-index: var(--z-footer); background: var(--color-black); color: var(--color-white); padding: 42px 20px 56px` mobile / `52px 20px 24px` ≥ 48em (observed); `pointer-events: none` on the footer, `pointer-events: auto` on `.footer__top` (observed footer has `pointer-events: none`); `border-top: var(--border-hairline)` (spec); `transition: background-color 300ms, color 300ms` (observed).
- **Contents:**
  1. `p.footer__wordmark[aria-hidden="true"]` — `footer.wordmark`; `--font-display` 600; `--fs-wordmark`; `line-height: var(--lh-wordmark)`; `letter-spacing: var(--ls-wordmark)`; UPPERCASE; `white-space: nowrap`; `color: var(--color-white)`; `margin: 0 0 64px` mobile / `0 0 72px` ≥ 48em (room for the absolute row).
  2. `.footer__row` — `position: absolute; left: 20px; right: 20px; bottom: 20px` mobile / `bottom: 24px` ≥ 48em; `display: flex; justify-content: space-between; align-items: center` (observed); `--font-body` `--fs-body`; `color: var(--color-white-60)`.
     - `p.footer__family` — `footer.family`, `margin: 0`.
     - `button.footer__top` — `display: inline-flex; align-items: center; gap: 8px`; `svg.footer__top-icon` (16px, `transform: rotate(var(--angle, 0deg))`, `transition: transform 100ms linear` observed) + text `footer.top`; `background: none; border: 0; padding: 8px 0; color: inherit; font: inherit; cursor: pointer`; hover `color: var(--color-white)`.
- **Motion:** revealed by scroll (sticky); arrow rotation by `Footer reveal and back-to-top`.
- **Responsive:** mobile row wraps (`flex-wrap: wrap; row-gap: 8px`), wordmark 14.2vw (53px at 375).

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <div class="loader" aria-hidden="true">
    <svg class="loader__mark" viewBox="0 0 66 86"><path class="loader__bg" d=""/><path class="loader__fg" d=""/></svg>
  </div>
  <header class="site-header" data-visible="true">
    <a class="site-header__logo" href="#main"><svg viewBox="0 0 66 86" aria-hidden="true"></svg><span class="visually-hidden"></span></a>
    <nav class="site-nav" aria-label="Primary">
      <ul class="site-nav__list">
        <li><a class="site-nav__link" href="#work"></a></li>
        <li><a class="site-nav__link" href="#about"></a></li>
        <li><a class="site-nav__link" href="#about"></a></li>
        <li><a class="site-nav__link" href="#site-footer"></a></li>
      </ul>
    </nav>
    <button class="site-header__burger" type="button" aria-expanded="false" aria-controls="menu" aria-label=""><svg viewBox="0 0 24 10" aria-hidden="true"></svg></button>
  </header>
  <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="" hidden>
    <div class="menu__backdrop" data-menu-close></div>
    <div class="menu__panel">
      <button class="menu__close" type="button" aria-label="" data-menu-close><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button>
      <nav aria-label="Menu">
        <ul class="menu__list">
          <li><a class="menu__link" href="#work"><svg class="menu__arrow" viewBox="0 0 28 49" aria-hidden="true"></svg><span></span></a></li>
          <!-- ×4: #work, #about, #about, #site-footer -->
        </ul>
      </nav>
      <p class="menu__foot mono"></p>
    </div>
  </div>
  <main id="main" tabindex="-1">
    <section id="hero" class="hero" data-theme="dark" aria-label="">
      <canvas class="hero__canvas" aria-hidden="true"></canvas>
      <div class="hero__fade" aria-hidden="true"></div>
      <button class="play-button hero__play" type="button" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button>
      <h1 class="hero__title" data-split><span class="hero__line"></span> <span class="hero__line"></span></h1>
      <p class="hero__hint" aria-hidden="true"></p>
    </section>
    <section id="work" class="work" data-theme="dark" aria-labelledby="work-heading">
      <h2 id="work-heading" class="visually-hidden"></h2>
      <ul class="case-grid">
        <li class="case-card stagger" style="--case: var(--case-1)">
          <a class="case-card__link" href="#work">
            <div class="case-card__media">
              <span class="case-card__glow" aria-hidden="true"></span>
              <span class="case-card__thumb" aria-hidden="true"></span>
            </div>
            <div class="case-card__content">
              <h3 class="case-card__client"></h3>
              <p class="case-card__project"></p>
            </div>
          </a>
        </li>
        <!-- ×8, --case-1 … --case-8 -->
      </ul>
    </section>
    <section id="reel" class="reel" data-theme="dark" aria-labelledby="reel-title">
      <div class="reel__frame reveal" tabindex="-1">
        <div class="reel__poster" aria-hidden="true"></div>
        <button class="play-button reel__play" type="button" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button>
        <div class="reel__overlay">
          <p class="reel__caption mono"></p>
          <h2 id="reel-title" class="reel__title display" data-split></h2>
          <p class="reel__text"></p>
        </div>
        <div class="player" hidden>
          <button class="player__toggle" type="button" aria-label=""></button>
          <div class="player__bar" role="slider" tabindex="0" aria-label="" aria-valuemin="0" aria-valuemax="131" aria-valuenow="0" aria-valuetext=""><span class="player__fill"></span></div>
          <span class="player__time mono"></span>
          <button class="player__mute" type="button" aria-pressed="true" aria-label=""></button>
          <button class="player__full" type="button" aria-label=""></button>
        </div>
      </div>
    </section>
    <section id="statement" class="statement" data-theme="dark" aria-labelledby="statement-title">
      <div class="grid">
        <h2 id="statement-title" class="statement__title display" data-split></h2>
        <p class="statement__text reveal"></p>
      </div>
    </section>
    <section id="clients" class="clients" aria-labelledby="clients-heading">
      <h2 id="clients-heading" class="visually-hidden"></h2>
      <div class="marquee__sticky">
        <div class="marquee__row" data-dir="forward">
          <div class="marquee__track">
            <ul class="marquee__list">
              <li class="marquee__item plate--a" style="--case: var(--case-1)"><span class="plate"><span class="plate__name"></span></span><span class="plate__hover" aria-hidden="true"></span></li>
              <!-- ×12, plate--a … plate--d cycling -->
            </ul>
            <ul class="marquee__list" aria-hidden="true"><!-- same 12 --></ul>
          </div>
        </div>
        <div class="marquee__row" data-dir="reverse"><!-- same structure, items 7–12, 1–6 --></div>
      </div>
    </section>
    <section id="about" class="about" data-theme="light" aria-labelledby="about-title">
      <div class="about__left"><h2 id="about-title" class="about__title display" data-split></h2></div>
      <div class="about__right reveal">
        <p class="about__text"></p>
        <a class="text-link about__link" href="#about"></a>
      </div>
    </section>
  </main>
  <footer id="site-footer" class="site-footer" data-theme="dark">
    <p class="footer__wordmark" aria-hidden="true"></p>
    <div class="footer__row">
      <p class="footer__family"></p>
      <button class="footer__top" type="button"><svg class="footer__top-icon" viewBox="0 0 16 16" aria-hidden="true"></svg><span></span></button>
    </div>
  </footer>
</body>
```

---

## Components

### Play button (`.play-button`)

- **Anatomy:** `button.play-button > svg` (play icon). Used in `#hero` and `#reel` (original `PlayButton`, `css/58a84c871f333cc7__102466da.css:1`).
- **Size:** 88×88 ≥ 48em, 56×56 below (observed); icon 24px / 18px, optically nudged right with `margin-left: 2px` (spec).
- **Tokens:** `--color-white` bg, `--color-black` icon, `--radius-round`, `--transition-duration-medium`, `--ease-standard`.
- **Base CSS:** `position: absolute; display: grid; place-items: center; border: 0; padding: 0; cursor: pointer; border-radius: var(--radius-round); background: var(--color-white); color: var(--color-black); transform: translate(-50%, -50%) scale(var(--btn-scale, 1)); transition: transform var(--transition-duration-medium) var(--ease-standard), opacity var(--dur-medium) var(--ease-out-quad);`

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#FFFFFF` | icon `#050311` | none | `--btn-scale: 1` | transform 350ms `--ease-standard` |
| Hover (`hover: hover` only) | `#FFFFFF` | `#050311` | none | `--btn-scale: 1.1` (observed) | same |
| Focus-visible | `#FFFFFF` | `#050311` | `box-shadow: var(--focus-ring)` (2px `#050311` + 2px `#FFFFFF` outer) | `--btn-scale: 1.1` | same |
| Active / pressed | `#FFFFFF` | `#050311` | none | `--btn-scale: 0.93` (observed) | 100ms |
| Hidden (reel playing) / pre-intro | `#FFFFFF` | `#050311` | none | `--btn-scale: 0.9` | `opacity: 0; pointer-events: none` over 300ms |

### Header nav link (`.site-nav__link`)

- **Anatomy:** `a.site-nav__link` text only; 24px Inter 400, white, `text-decoration: none`.
- **Hover:** the original has no captured hover color; the build (spec) uses an underline drawn with `background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat` growing to `100% 1px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | underline size `0 1px` | none | background-size 300ms `--ease-out-quad` |
| Hover | transparent | `#FFFFFF` | underline `100% 1px` | none | same |
| Focus-visible | transparent | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: 4px` | none | none |
| Active | transparent | white-80 | underline `100% 1px` | none | 100ms |
| Current (`aria-current="true"`) | transparent | `#FFFFFF` | underline `100% 1px` permanently | none | — |

### Burger and close buttons

- **Burger** `.site-header__burger`: 44×44, transparent, `color: var(--color-white)`; bars per Iconography. `aria-expanded` mirrors the menu state; `aria-label` = `nav.burger`.
- **Close** `.menu__close` (original `CloseButton`): 40px circle mobile / 48px ≥ 48em, white bg, black X, same hover/active scales as the play button (1.1 / 0.93) without the translate; hit area grown to 48px on mobile with `::before { content: ""; position: absolute; inset: -4px }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | burger transparent; close `#FFFFFF` | burger `#FFFFFF`; close `#050311` | none | none | transform 350ms `--ease-standard` |
| Hover | same | same | none | burger: top bar `translateY(-1px)`, bottom bar `translateY(1px)` (spec); close `scale(1.1)` | same |
| Focus-visible | same | same | burger `outline: 2px solid #FFFFFF; outline-offset: 2px`; close `box-shadow: var(--focus-ring)` | none | none |
| Active | same | same | none | close `scale(0.93)` | 100ms |
| Expanded | burger covered by the menu (`aria-expanded="true"`) | — | — | — | — |

### Case card (`.case-card`)

- **Anatomy:** `li.case-card.stagger > a.case-card__link > (.case-card__media > span.case-card__glow + span.case-card__thumb) + .case-card__content > (h3.case-card__client + p.case-card__project)`.
- **Sizes:** media `position: relative; aspect-ratio: 16 / 9; isolation: isolate` (observed `AspectRatio` padding-top 56.25 %); thumb `position: absolute; inset: 0; border-radius: 8px; overflow: hidden; background: var(--sheen), var(--case)`; glow `position: absolute; inset: 0; z-index: -1; filter: blur(90px); opacity: 0; background: var(--sheen), var(--case)`; content `margin-top: 16px` (observed).
- **Type:** client `h3` `--fs-body` 400 `--color-white` `margin: 0`; project `p` `--fs-body` 400 `--color-white-60` `margin: 0`.
- **Link:** the whole card is one link; `display: block; color: inherit; text-decoration: none; outline-offset: 6px`.
- **Spacing:** `margin-bottom: 48px` per card (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | thumb `var(--sheen), var(--case)`; glow opacity 0 | client `#FFFFFF`, project white-60 | none | thumb `scale(1)` | thumb transform 200ms `--ease-out-quad`; glow opacity 600ms `--ease-out-quad` (observed) |
| Hover (`hover: hover`) | glow opacity 0.6 (observed) | unchanged | none | thumb `scale(0.98)` (observed) | same |
| Focus-visible (link) | glow opacity 0.6 | unchanged | thumb `box-shadow: 0 0 0 2px #050311, 0 0 0 4px #FFFFFF` | thumb `scale(0.98)` | same |
| Active | glow 0.6 | client white-80 | none | thumb `scale(0.96)` (spec) | 100ms |
| Not yet revealed (`.stagger` without `.is-in`) | — | — | — | card `translateY(40px)`, `opacity: 0` | `fade-up` 800ms on `.is-in` |

```html
<li class="case-card stagger" style="--case: var(--case-3)">
  <a class="case-card__link" href="#work">
    <div class="case-card__media">
      <span class="case-card__glow" aria-hidden="true"></span>
      <span class="case-card__thumb" aria-hidden="true"></span>
    </div>
    <div class="case-card__content">
      <h3 class="case-card__client">Ironlake Interactive</h3>
      <p class="case-card__project">Highlight tool for ranked matches</p>
    </div>
  </a>
</li>
```

### Marquee row (`.marquee__row`) and plate (`.plate`)

- **Anatomy:** `.marquee__row > .marquee__track > ul.marquee__list × 2 > li.marquee__item > (span.plate > span.plate__name) + span.plate__hover`.
- **Row CSS:** `position: relative; height: var(--marquee-row); margin-top: 20px; overflow: hidden` (the original uses `left: 50%; transform: translateX(-50%)` on a wider flex row; the build uses a full-width row).
- **Track:** `display: flex; width: max-content; animation: marquee-scroll var(--dur-marquee) linear infinite; will-change: transform`.
- **List:** `display: flex; flex-shrink: 0; min-width: 100vw; height: 100%; margin: 0; padding: 0; list-style: none` (observed `flex-shrink: 0; min-width: 100%`).
- **Item:** `position: relative; flex: 0 0 auto; height: 100%; aspect-ratio: 441 / 280; margin: 0 10px` (< 48em) / `0 16px` (≥ 48em) (observed margins).
- **Plate:** `position: absolute; inset: 0; display: grid; place-items: center; background: var(--color-white); border: var(--border-plate); color: var(--color-black)`; name style by class `plate--a` … `plate--d` (Substitution plan).
- **Hover layer:** `.plate__hover { position: absolute; inset: 0; background: var(--sheen), var(--case); opacity: 0; transition: opacity 300ms var(--ease-in-cubic) }` (observed cross-fade); `--case` = `var(--case-N)` with N = (item index mod 8) + 1.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | plate `#FFFFFF` | name `#050311` | 1px gray-20 | track moving | opacity 300ms `--ease-in-cubic` |
| Hover (`hover: hover`, on item) | `.plate__hover` opacity 1 | name covered | none | row `animation-play-state: paused` (spec) | same |
| Focus-visible | n/a — items are not focusable (decorative; the list is named by a hidden heading) | — | — | — | — |
| Active / tapped (`.is-hover`, touch) | `.plate__hover` opacity 1 | covered | none | row keeps moving | same |
| Reduced motion | `#FFFFFF` | `#050311` | 1px gray-20 | `animation: none`; second list `display: none`; first list `flex-wrap: wrap; justify-content: center; row-gap: 20px; min-width: 0; width: 100vw`; row `height: auto` | none |

### Text link (`.text-link`)

- **Anatomy:** `a.text-link` with a trailing arrow `::after { content: "\2192"; display: inline-block; margin-left: 0.4em; transition: transform var(--dur-medium) var(--ease-out-quad) }`.
- **Type:** `--fs-body`, 400; `color: var(--link-color)`; `text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `var(--link-color)` (`#050311` on light, `#FFFFFF` on dark) | underline 1px | arrow `translateX(0)` | color 300ms |
| Hover | transparent | `var(--link-hover)` (black-60 / white-60) | underline 1px | arrow `translateX(4px)` | same |
| Focus-visible | transparent | `var(--link-color)` | `outline: 2px solid currentColor; outline-offset: 4px` | arrow `translateX(4px)` | none |
| Active | transparent | `var(--link-hover)` | underline 2px | arrow `translateX(6px)` | 100ms |
| Disabled | n/a | — | — | — | — |

### Video player stand-in (`.player`)

- **Anatomy:** `.player > button.player__toggle + .player__bar[role=slider] > span.player__fill` + `span.player__time` + `button.player__mute` + `button.player__full`.
- **Box:** `position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: var(--color-dark-gray-70); border-radius: 0 0 8px 8px` (observed bottom-only radius); `color: var(--color-white)`.
- **Buttons:** 36×36, transparent, `border: 0`, icon 18px (observed Plyr control size), `color: var(--color-white)`, hover `color: var(--control-hover)` (observed `#FFFFFF60`).
- **Bar:** `position: relative; flex: 1; height: 24px; cursor: pointer` with a 4px track drawn by `::before { content: ""; position: absolute; left: 0; right: 0; top: 10px; height: 4px; border-radius: var(--radius-pill); background: var(--color-gray-20) }`; `.player__fill { position: absolute; left: 0; top: 10px; height: 4px; width: calc(var(--progress, 0) * 100%); background: var(--color-white); border-radius: var(--radius-pill) }` (observed `--plyr-range-fill-background: #fff`).
- **Time:** `--font-mono` `--fs-small` (13px), `font-variant-numeric: tabular-nums`, `color: var(--color-white-80)`, format `m:ss / 2:11` (duration 131s; observed hero showreel 131.4s).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | bar `rgba(44, 43, 52, 0.7)` | icons `#FFFFFF` | none | none | color 200ms |
| Hover (buttons) | transparent | `rgba(255, 255, 255, 0.376)` | none | none | color 200ms |
| Focus-visible | transparent | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: 2px` | none | none |
| Active | transparent | `#FFFFFF` | none | `scale(0.93)` | 100ms |
| Pressed (`aria-pressed="true"` on mute) | transparent | `#FFFFFF` | none | icon swaps to volume-off | none |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js | Pages Router | `_next/static/chunks/_app-289f0f26c1e5ffc4__a1af7f46.js`, `framework-*.js`, `webpack-*.js` | SSG via `getStaticProps` |
| React | 18.x | `framework-2bb1844fb22814b3__20cc36eb.js` | |
| @react-three/fiber | not visible | `@react-three` import in `js/674.e3384b841e1cfe30__d9e1ca79.js` | R3F for the WebGL hero |
| @react-three/drei | likely | same chunk | R3F helpers |
| Three.js | r160+ (inferred) | 222 `THREE.*` references in `js/fb7d5399-8e69b852f2ee72d8__aea3776a.js` | Custom shaders; `WebGLRenderTarget` with `HalfFloatType` |
| Three.js postprocessing | not visible | `EffectComposer`, `RenderPass`, `ShaderPass` in `js/538.556403cace74ebb2__641bd877.js` | Two-pass effect chain |
| Lenis | not visible | `lenis` (11 hits), `Lenis` (6 hits) in `_app-*.js` | Site-wide smooth scroll |
| Plyr | not visible | `plyr__*` classes in HTML, sprite `plyr__6d18be0e.svg` | Video player UI |
| HLS.js / Mux | not visible | `stream.mux.com/*.m3u8`, HLS internals in `js/105-40c96ca3700337fa__73a6594f.js` | All video is Mux HLS |
| Splitting.js | not visible | `.splitting`, `--char-index`, `--word-total` in `css/6ba34ffb007ac211__4a9ae225.css` and `css/845cb53d6*.css` | Per-char/word reveal |
| js-cookie | 2.1.3 | banner string in `js/105-*.js` | Cookie consent |
| Mux Data | not visible | `muxId` in `js/105-*.js` | Video analytics |
| Framer Motion | not observed | — | v1 speculated; no evidence |

Native APIs also observed: `IntersectionObserver`, `ResizeObserver`, a `.vtt` metadata track (`video-color-cue__f54ed0cf.vtt`) that drives shader colors.

**Build allowances:**

- The sample MUST be vanilla JS with **no external libraries**. Every signature behavior is reproducible without them:
  - Three.js/R3F hero → 2D `<canvas>` glow (`Hero glow`) + CSS fallback gradient.
  - Lenis → `html { scroll-behavior: smooth }` (disabled under reduced motion). Lenis is not on cdnjs; do not load it from elsewhere.
  - Splitting.js → hand-written `splitText()` (Behavior: Split text).
  - Plyr/HLS → stand-in player (Behavior: Showreel player); no `<video>` element, no media files.
- If `canvas.getContext("2d")` returns null, the hero keeps its CSS fallback background; no error is thrown.
- No `console.error` outside a `catch` block (repository test).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `ImageMarquee_scroll__zVrlZ` → build `marquee-scroll` | `css/0f0d2cfdd56385ac__688027cf.css:1` | `var(--speed)` = 30s | `linear` | infinite, on load |
| `plyr-progress` | `css/979581a34f405309__679596c7.css:1` | 1s | `linear` | buffering (not in build) |
| `plyr-popup` | `css/979581a34f405309__679596c7.css:1` | 200ms | `ease-out` | tooltip (not in build) |
| `plyr-fade-in` | `css/979581a34f405309__679596c7.css:1` | 300ms | `ease` | captions (not in build) |
| `Media_load-shimmer-dark-theme__gdfjg` → build `shimmer` | `css/58a84c871f333cc7__102466da.css:1` | not extracted; build 1600ms (spec) | `linear` | media loading |
| `Media_load-shimmer-light-theme__sE4Iw` | `css/58a84c871f333cc7__102466da.css:1` | not extracted | `linear` | light theme (not in build) |
| `loader-fill` (spec) | build only | 900ms | `--ease-standard` | page load |
| `fade-up` (spec) | build only | 800ms | `--ease-reveal` | `.is-in` class |
| `char-up` (spec) | build only | 900ms | `--ease-reveal` | `.is-in` class |
| `hint-bob` (spec) | build only | 2400ms | `ease-in-out` | infinite after intro |
| `reel-pan` (spec) | build only | 24s | `linear` | `.reel.is-playing` |

```css
@keyframes marquee-scroll {            /* observed body, adapted */
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); } /* the track holds 2 lists; -50% = one list width.
                                           The original animates each list by -100%. */
}

@keyframes shimmer {                   /* (spec) */
  0%   { background-position: -150% 0; }
  100% { background-position: 250% 0; }
}

@keyframes loader-fill {               /* (spec) */
  0%   { clip-path: inset(100% 0 0 0); }
  100% { clip-path: inset(0 0 0 0); }
}

@keyframes fade-up {                   /* (spec) */
  0%   { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes char-up {                   /* (spec) */
  0%   { transform: translateY(105%); }
  100% { transform: translateY(0); }
}

@keyframes hint-bob {                  /* (spec) */
  0%, 100% { transform: translate(-50%, 0); opacity: 1; }
  50%      { transform: translate(-50%, 6px); opacity: 0.6; }
}

@keyframes reel-pan {                  /* (spec) */
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

Wiring (paste into the stylesheet):

```css
.marquee__track { animation: marquee-scroll var(--dur-marquee) linear infinite; }
.marquee__row[data-dir="reverse"] .marquee__track { animation-direction: reverse; }
@media (hover: hover) and (pointer: fine) {
  .marquee__row:hover .marquee__track { animation-play-state: paused; }
}
.case-card__thumb.is-loading { background: linear-gradient(90deg, #0B0A1A 0%, #1A1830 50%, #0B0A1A 100%); background-size: 200% 100%; animation: shimmer 1600ms linear infinite; }
.js .reveal, .js .stagger { opacity: 0; }
.js .reveal.is-in, .js .stagger.is-in { animation: fade-up var(--dur-enter) var(--ease-reveal) both; animation-delay: calc(var(--stagger-index, 0) * var(--stagger-card)); }
.split-word { display: inline-block; overflow: hidden; vertical-align: top; }
.split-char { display: inline-block; }
.js [data-split] .split-char { transform: translateY(105%); }
.js [data-split].is-in .split-char { animation: char-up var(--dur-char) var(--ease-reveal) both; animation-delay: calc(var(--char-index) * var(--stagger-char)); }
.hero__hint.is-bobbing { animation: hint-bob 2400ms ease-in-out infinite; }
.reel.is-playing .reel__poster { animation: reel-pan 24s linear infinite; }
```

### CSS transitions observed (kept for the build)

| Selector (build) | Original | Property | Duration | Easing |
| --- | --- | --- | --- | --- |
| `.case-card__thumb` | `CaseListItem_thumbnailBox` | `transform` | 200ms | `--ease-out-quad` |
| `.case-card__glow` | `CaseListItem_thumbnailBg` | `opacity` | 600ms | `--ease-out-quad` |
| `.plate__hover` | `ImageMarquee_image` | `opacity` (original `all`) | 300ms | `--ease-in-cubic` |
| `.play-button`, `.menu__close` | `PlayButton`, `CloseButton` | `transform` | 350ms | `--ease-standard` |
| `.reel__overlay` | `FeaturedVideo_overlay` | `opacity` | 300ms | ease |
| `.site-footer` | `Footer` | `background-color, color` | 300ms | ease |
| `.footer__top-icon` | `Footer_scrollToTopIcon` | `transform` | 100ms | `linear` |
| `.hero__play` (show) | `WebglScene_playButtonContainer` | `opacity` | 300ms | `ease-in-out` |
| `.site-header__logo`, `.site-nav` | `Header` logo | `opacity, transform` | 300ms | `--ease-out-quad` |
| (not in build) | `PageHero_image` | `transform` | 1200ms | `cubic-bezier(0.19, 0.39, 0, 0.99)` |
| (not in build) | `InfiniteGrid_wrapper` | all | 400ms | ease |
| (not in build) | `CaseArchive_cursor` | opacity | 100ms | ease-out |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| Lenis (original) | smooth scroll | load | Build: native smooth anchor scrolling only |
| R3F + postprocessing (original) | WebGL hero showreel with color cues | always | Build: `Hero glow` canvas |
| Splitting.js + TextReveal (original) | per-char line reveal | IntersectionObserver | Build: `char-up` via `.is-in` |
| CSS + IO (original `.stagger`) | case cards stagger | IntersectionObserver | Build: `card-stagger-in` |
| Loader (original `data-asset-loaded`) | overlay fade | asset ready | Build: `intro` timeline |
| Footer `--angle` (original) | arrow rotation | scroll | Build: footer behavior |
| (spec) | `menu-open` / `menu-close` | burger / close / Escape | Build only |

**Timeline `intro`** (t = 0 is when `document.fonts.ready` resolves or 1500ms after `DOMContentLoaded`, whichever first):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 900 | `.loader__fg` (via `.loader.is-filling`) | `clip-path: inset(100% 0 0 0)` → `inset(0 0 0 0)` | `--ease-standard` | — |
| 900 | 600 | `.loader` (`.is-done`) | `opacity 1 → 0` | `--ease-out-quad` | — |
| 1100 | 900 per char | `.hero__title .split-char` (`.hero__title.is-in`) | `translateY(105%) → 0` | `--ease-reveal` | 20ms per char (`--char-index`, max 30) |
| 1400 | 800 | `.hero__play` (`.is-in`) | `opacity 0 → 1`, `--btn-scale 0.9 → 1` | `--ease-reveal` | — |
| 1500 | — | `html` | remove `.is-loading` (enables scrolling) | — | — |
| 1600 | 600 | `.site-header__logo`, `.site-nav`, `.site-header__burger` (`.site-header.is-in`) | `opacity 0 → 1`, `translateY(-12px) → 0` | `--ease-out-quad` | 80ms between the three (`transition-delay`) |
| 1800 | 600 | `.hero__hint` (`.is-in`) | `opacity 0 → 1` | ease | — |
| 3000 | 2400 loop | `.hero__hint` (`.is-bobbing`) | `hint-bob` | ease-in-out | — |

**Timeline `card-stagger-in`**: each `.case-card.stagger` that becomes visible in the same IntersectionObserver callback gets `--stagger-index` 0, 1, 2 … in DOM order; `.is-in` runs `fade-up` 800ms `--ease-reveal` with delay `index × 100ms`.

**Timeline `split-reveal`** (any `[data-split]` except the hero, on entering the viewport): `.is-in` → chars `translateY(105%) → 0`, 900ms, `--ease-reveal`, stagger 20ms per char, `--char-index` capped at 30 so the total stagger never exceeds 600ms.

**Timeline `menu-open`**:

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `#menu` | `hidden` removed; next frame add `.is-open` | — | — |
| 0 | 300 | `.menu__backdrop` | `opacity 0 → 1` | `--ease-out-quad` | — |
| 0 | 600 | `.menu__panel` | `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` | `--ease-standard` | — |
| 200 | 700 | `.menu__link` | `opacity 0 → 1`, `translateY(40px) → 0` | `--ease-reveal` | 60ms (`transition-delay: calc(200ms + var(--i) * 60ms)`) |
| 500 | 300 | `.menu__close`, `.menu__foot` | `opacity 0 → 1` | ease | — |

**Timeline `menu-close`**: remove `.is-open`; `.menu__panel` `inset(0 0 0 0)` → `inset(100% 0 0 0)` 400ms `--ease-standard`; links and backdrop fade out 200ms, no stagger; after 400ms set `hidden`.

### Page transitions

N/A for the one-page sample. The original uses Next.js default navigation with no crossfade; the only transition is the initial overlay fade (`intro`).

---

## Behavior & State

### Intro and loader

- **Elements:** `html`, `.loader`, `.hero__title`, `.hero__play`, `.hero__hint`, `.site-header`.
- **State:** `html.no-js.is-loading` in markup; JS swaps `no-js` → `js` synchronously at the top of the script (the script is `defer`, so it runs before `DOMContentLoaded`); classes `.loader.is-filling`, `.loader.is-done`, `[hidden]` on loader, `.is-in` on hero parts.
- **Events:** script start → `Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(1500)])` → run `intro` by adding classes with `setTimeout` at the listed start times.
- **Pseudo-code:**
  1. `root.classList.replace('no-js', 'js')`.
  2. `splitAll()` (Split text) before anything animates.
  3. After the race: `loader.classList.add('is-filling')`.
  4. `+900`: `loader.classList.add('is-done')`; on `transitionend` (or a 700ms timeout fallback) `loader.hidden = true`.
  5. `+1100`: `heroTitle.classList.add('is-in')`; `+1400`: `heroPlay.classList.add('is-in')`; `+1500`: `root.classList.remove('is-loading')`; `+1600`: `header.classList.add('is-in')`; `+1800`: `hint.classList.add('is-in')`; `+3000`: `hint.classList.add('is-bobbing')`.
- **CSS contract:** `html.is-loading { overflow: hidden }`; `.js .hero__play:not(.is-in), .js .hero__hint:not(.is-in) { opacity: 0 }`; `.js .site-header:not(.is-in) > * { opacity: 0; transform: translateY(-12px) }`.
- **Edge cases:** reduced motion → hide loader immediately (`hidden = true`), add every `.is-in` at once, skip `is-bobbing`, remove `is-loading`. No JS → `.no-js .loader { display: none }` and every element is in its final state. Any exception inside the intro is caught (`try/catch`) and the catch removes the loader and `is-loading`.

### Split text

- **Elements:** every `[data-split]` (`.hero__title`, `.reel__title`, `.statement__title`, `.about__title`).
- **State:** `data-split-done="true"` after splitting.
- **Pseudo-code:**
  1. For each element: `el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' '))`.
  2. Targets = its `.hero__line` children if present, else the element itself.
  3. For each target: words = `textContent.trim().split(/\s+/)`; clear it; for each word append `<span class="split-word" aria-hidden="true">` holding one `<span class="split-char" style="--char-index:N">` per character, then a text node `' '` (except after the last word); `N` counts characters across the whole element and is capped at 30.
- **Edge cases:** skip elements with `data-split-done`; no re-split on resize (inline-block words wrap naturally).

### Reveal on scroll

- **Elements:** `.reveal`, `.stagger`, `[data-split]` except `.hero__title`.
- **State:** `.is-in` (never removed; reveals play once).
- **Events:** one `IntersectionObserver` with `{ threshold: 0.15, rootMargin: "0px 0px -10% 0px" }`.
- **Pseudo-code:** in the callback, `let n = 0`; for each intersecting entry in DOM order: if it is `.stagger`, `style.setProperty('--stagger-index', n++)`; add `.is-in`; `unobserve(target)`.
- **Edge cases:** no `IntersectionObserver` → add `.is-in` to all. Reduced motion → add `.is-in` to all immediately; CSS sets `animation: none; opacity: 1; transform: none`.

### Header hide on scroll

- **Elements:** `.site-header` (`data-visible`).
- **State:** `lastY = 0`, `ticking = false`.
- **Events:** `scroll` (passive) → `requestAnimationFrame(update)`; `focusin` on the header → `data-visible="true"`.
- **Pseudo-code:** `y = window.scrollY; if (menuOpen) return; if (y > 120 && y > lastY + 4) header.dataset.visible = 'false'; else if (y < lastY - 4 || y <= 120) header.dataset.visible = 'true'; lastY = y; ticking = false`.
- **CSS:** `.site-header[data-visible="false"] .site-header__logo, .site-header[data-visible="false"] .site-nav { opacity: 0; transform: translateY(-12px); pointer-events: none }`. The burger stays visible (spec, so the menu is always reachable on mobile).
- **Edge cases:** reduced motion → state still toggles, without transition.

### Menu open / close

- **Elements:** `.site-header__burger`, `#menu`, `[data-menu-close]`, `.menu__link`, `.menu__close`.
- **State:** `menuOpen = false`; `#menu[hidden]`; `#menu.is-open`; `body.menu-open { overflow: hidden }`; burger `aria-expanded`; `lastFocus`.
- **Events:**
  1. burger `click` → `open()`.
  2. `[data-menu-close]` `click` → `close()`.
  3. `.menu__link` `click` → `close()`; the anchor then scrolls to its target.
  4. `document` `keydown` `Escape` while open → `close()`.
  5. `keydown` `Tab` while open → trap focus between the first (`.menu__close`) and last (`.menu__link` 4) focusable elements in `.menu__panel`.
  6. `matchMedia('(min-width: 48em)')` `change` → if it matches while open, `close()` instantly.
- **Pseudo-code:** `open(){ lastFocus = document.activeElement; menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); burger.setAttribute('aria-expanded','true'); document.body.classList.add('menu-open'); menuOpen = true; closeBtn.focus(); }` — `close(){ menu.classList.remove('is-open'); burger.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open'); menuOpen = false; setTimeout(() => { menu.hidden = true; }, reduced ? 0 : 400); (lastFocus || burger).focus(); }`.
- **Edge cases:** reduced motion → no clip/translate, opacity only, 150ms. No JS → `.no-js .site-header__burger { display: none }` and `.no-js .site-nav { display: block }` at all widths (links 16px, `gap: 12px`, wrapping).

### Hero glow (canvas)

- **Elements:** `canvas.hero__canvas`, `#hero`.
- **State:** `w, h` (CSS px of the hero), `dpr = Math.min(window.devicePixelRatio || 1, 2)`, `target = {x: 0.5, y: 0.5}`, `p = {x: 0.5, y: 0.5}`, `running`, `rafId`.
- **Events:** `resize` (debounced 150ms) → resize canvas; `pointermove` on `#hero` when `matchMedia('(pointer: fine)').matches` → `target = {x: e.clientX / w, y: e.clientY / h}`; `IntersectionObserver` on `#hero` (threshold 0) → start/stop the loop; `visibilitychange` → stop while hidden.
- **Pseudo-code (per frame, time `t` in ms from `performance.now()`):**
  1. `ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#050311'; ctx.fillRect(0, 0, w, h)`.
  2. `p.x += (target.x - p.x) * 0.05; p.y += (target.y - p.y) * 0.05`.
  3. Glow A: `ax = w * (0.5 + 0.04 * Math.sin(t * 2 * Math.PI / 14000) + (p.x - 0.5) * 0.03)`; `ay = h * (0.36 + 0.03 * Math.cos(t * 2 * Math.PI / 11000) + (p.y - 0.5) * 0.02)`; `ra = 0.48 * Math.max(w, h)`; gradient stops `0 → '#160F3C'`, `0.45 → 'rgba(22, 15, 60, 0.55)'`, `1 → 'rgba(22, 15, 60, 0)'`; `ctx.globalCompositeOperation = 'lighter'`; `fillRect(0, 0, w, h)`.
  4. Glow B: `bx = w * (0.667 + 0.05 * Math.cos(t * 2 * Math.PI / 17000))`; `by = h * (0.64 + 0.04 * Math.sin(t * 2 * Math.PI / 13000))`; `rb = 0.28 * Math.max(w, h)`; stops `0 → '#0D1545'`, `0.5 → 'rgba(13, 21, 69, 0.5)'`, `1 → 'rgba(13, 21, 69, 0)'`; `fillRect`.
  5. Reset `globalCompositeOperation = 'source-over'`; schedule next frame if `running`.
- **Expected look:** at 390×844 the pixel at (195, 300) is ≈ `#130E36`–`#1A1240`, the corners stay ≈ `#050311`, the area near (260, 540) is bluish ≈ `#0C123E` (compare `nk-hero.png`).
- **Edge cases:** reduced motion → draw one frame with `t = 0` and stop. No 2D context → return early; the CSS fallback stays. Touch → no pointer parallax. Resize → `canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)`, redraw.

### Showreel player (stand-in)

- **Elements:** `#reel`, `.reel__frame`, `.reel__play`, `.player`, `.player__toggle`, `.player__bar`, `.player__fill`, `.player__time`, `.player__mute`, `.player__full`, `.hero__play`.
- **State:** `playing = false`, `time = 0` (s), `duration = 131`, `muted = true` (the original autoplays muted), `last = 0`, `rafId`.
- **Events:**
  1. `.reel__play` click → `play()`.
  2. `.hero__play` click → `reel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })`, then `setTimeout(play, reduced ? 0 : 600)`.
  3. `.player__toggle` click → `playing ? pause() : play()`.
  4. `.player__bar` `pointerdown` → `seek(e)`; then `pointermove` → `seek(e)` until `pointerup` (use `setPointerCapture`). `seek(e)`: `time = clamp((e.clientX - rect.left) / rect.width, 0, 1) * duration`.
  5. `.player__bar` `keydown`: ArrowLeft −5s, ArrowRight +5s, Home → 0, End → duration (then `render()`).
  6. `.player__mute` click → `muted = !muted`; `aria-pressed = String(muted)`; swap icon; label stays `player.mute`.
  7. `.player__full` click → `try { var p = frame.requestFullscreen && frame.requestFullscreen(); if (p && p.catch) p.catch(function () {}); } catch (e) {}`.
  8. `.reel__frame` `keydown` Space or `k` (when the frame itself is focused) → toggle.
  9. IntersectionObserver on `#reel` (threshold 0): leaving the viewport → `pause()`.
- **Pseudo-code:** `play(){ playing = true; player.hidden = false; reel.classList.add('is-playing'); toggle.setAttribute('aria-label', 'Pause'); last = performance.now(); rafId = requestAnimationFrame(tick); }` — `tick(now){ time += (now - last) / 1000; last = now; if (time >= duration) time = 0; render(); if (playing) rafId = requestAnimationFrame(tick); }` — `render(){ fill.style.setProperty('--progress', (time / duration).toFixed(4)); bar.setAttribute('aria-valuenow', Math.round(time)); bar.setAttribute('aria-valuetext', fmt(time) + ' of 2:11'); timeEl.textContent = fmt(time) + ' / 2:11'; }` — `pause(){ playing = false; cancelAnimationFrame(rafId); reel.classList.remove('is-playing'); toggle.setAttribute('aria-label', 'Play'); }` — `fmt(s){ return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }`.
- **CSS contract:** `.reel.is-playing .reel__overlay, .reel.is-playing .reel__play { opacity: 0; pointer-events: none }`.
- **Edge cases:** reduced motion → `reel-pan` disabled by CSS; progress still advances. The overlay text reappears on pause.

### Marquee

- **Elements:** `.marquee__row`, `.marquee__track`, `.marquee__item`.
- **State:** CSS-driven; both lists are in the markup (no cloning).
- **Events (spec):** `IntersectionObserver` on `#clients` → add `.is-offscreen` when not intersecting (`.is-offscreen .marquee__track { animation-play-state: paused }`); `pointerup` on an item with `e.pointerType !== 'mouse'` → toggle `.is-hover` on that item (shows `.plate__hover`), removing it from any other item.
- **Edge cases:** reduced motion → static wrapped list (component table). Resize → nothing to do (`min-width: 100vw` lists always exceed the viewport, so the -50% loop is seamless).

### Footer reveal and back-to-top

- **Elements:** `main`, `#site-footer`, `.footer__top`, `.footer__top-icon`.
- **State:** `--angle` on `.footer__top-icon`.
- **Events:** `scroll` (rAF-throttled, shared with the header handler) → `max = document.documentElement.scrollHeight - innerHeight; progress = max > 0 ? scrollY / max : 0; icon.style.setProperty('--angle', ((1 - progress) * 180).toFixed(1) + 'deg')` → the icon points down at the top of the page and up at the bottom (spec mapping for the observed scroll-driven `--angle`). `.footer__top` click → `window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })`, then `document.getElementById('main').focus({ preventScroll: true })`.
- **CSS for the reveal:** `main { position: relative; z-index: var(--z-main); background: var(--color-black) }`; `.site-footer { position: sticky; bottom: 0; z-index: var(--z-footer) }`. The last section `#about` is white, so the footer appears from under it as the page ends.
- **Edge cases:** the footer is ≈ 330px tall at 1440 and ≈ 220px at 375, always shorter than the viewport.

### Touch equivalents

- Case card hover effects live inside `@media (hover: hover) and (pointer: fine)`; on touch the glow stays off and the thumbnail never scales (tap navigates).
- Marquee plate gradient shows on tap (see Marquee).
- Hero pointer parallax is disabled for coarse pointers.
- Nav underline is hover-only; current link keeps its underline.

---

## Assets

### 3D models

N/A — no `.glb`, `.gltf`, `.obj`, `.fbx` or `.usdz` in the dump. The WebGL hero is a fullscreen shader chain over a Mux HLS video texture, masked by two PNG shield masks.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| FKGroteskNeue | 400, 700 | woff2, woff, ttf, otf | `tools/tmp/northkingdom/fonts/FKGroteskNeue/` | yes |
| FKDisplay (narrow, RegularAlt) | 400 | woff, otf | `tools/tmp/northkingdom/fonts/FKDisplay/` | yes |
| FKGroteskMono | 400, 600 | woff2, woff | `tools/tmp/northkingdom/fonts/FKGroteskMono/` | yes |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/og-img__bf15b941.png` | PNG | 1200×630 | 17 KB | `/images/og-img.png` | Open Graph |
| `images/shield__a2fe7ad6.ico` | ICO | 256×256 | 103 KB | `/images/shield.ico` | Favicon |
| `images/shield-mask-sharp__dc650b6e.png` | PNG | not extracted | 24 KB | Contentful | Hero WebGL sharp mask |
| `images/shield-feather-mask-01__a720bd87.png` | PNG | not extracted | 26 KB | Contentful | Hero WebGL feather mask |
| `playwright/images/NK_20_year_anniversary_logo__c5f4774a.png` | PNG | not extracted | 74 KB | Contentful | Reel poster |
| `playwright/images/*Casehero*__*.jpg`, `*Video_Poster*__*.jpg`, `image__1___*.jpg` (12 files) | JPG | not extracted | 1.6 KB – 1.8 MB | Contentful | Case thumbnails; each as full master + ~1–7 KB LQIP |
| `playwright/images/Client_logo_Image_Grid_-_*__*.webp` | WebP | 1920×1190 (master) | 7 – 123 KB | Contentful | Marquee hover images |
| `playwright/images/event-poster__*.png` | PNG | not extracted | 6 KB / 1.8 MB | Contentful | Event poster |

Thumbnails use Contentful's image API with `?q=20&fit=thumb&fm=webp&w=400`. Marquee logo plates are 441×280 white-background PNGs (the observed ratio used for `.marquee__item`).

### SVGs & icons

- Inline: shield logo (66×86), menu arrow (28×49), play (24×24), Plyr sprite (15+ 18×18 symbols: play, pause, muted, volume, airplay, captions, enter/exit fullscreen …).
- Standalone: `svgs/fullscreen-icon-definition__fa9b210e.svg` (734 B), `playwright/svgs/plyr__6d18be0e.svg` (5.8 KB).
- Footer wordmark: one large inline SVG (`Footer_footer__svg`, `width: 100%`).

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/other/rendition__*.m3u8` (12 files) | HLS playlists | 701 B – 12.6 KB variant manifests |
| `playwright/other/Cz9zAkzt5x4OSWu1Sv003PfOwDhJjCk3gQpp00yhhrl6A__743a4ebf.m3u8` | HLS | Hero showreel, 131.4s, 16:9, 30 fps |
| `playwright/other/*.m3u8` (6 more) | HLS | Case clips 4–6s; case-page reel 135.1s |
| `playwright/other/video-color-cue__f54ed0cf.vtt` | WebVTT | 2.5 KB metadata cues driving shader colors |
| `playwright/media/*.ts` (34 files) | H.264 TS | 57 KB – 3.4 MB segments |

All video plays `playsinline muted autoplay loop`. No audio files.

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Shield logo (header, loader, favicon) | Generic heraldic shield, no interior mark | Path `M33 2 L64 12 V40 C64 60 50 76 33 84 C16 76 2 60 2 40 V12 Z`, `fill: currentColor`; favicon = data-URI SVG of the same path filled `#FFFFFF` on a `#050311` 66×86 rect. MUST NOT reproduce the original's inner mark |
| WebGL hero showreel | 2D canvas glow | `Hero glow` behavior; CSS fallback `radial-gradient(45% 40% at 50% 36%, #160F3C 0%, rgba(22, 15, 60, 0) 100%), radial-gradient(28% 22% at 67% 64%, #0D1545 0%, rgba(13, 21, 69, 0) 100%), #050311` |
| Hero shield masks | none | omitted |
| Case thumbnails 1–8 (16:9 photos) | CSS gradients | `background: var(--sheen), var(--case-N)` with `--case-1` … `--case-8` exactly as in Design Tokens; `aspect-ratio: 16 / 9`; radius 8px |
| Case hover glow | blurred duplicate | `.case-card__glow` same background, `filter: blur(90px)`, opacity 0 → 0.6 |
| Reel poster (anniversary logo on black) | Gradient poster + numeral | `.reel__poster { background: var(--reel-poster); background-size: 200% 200% }`; `.reel__poster::after { content: "20"; position: absolute; inset: 0; display: grid; place-items: center; font: 600 28vw/1 var(--font-display); color: rgba(255, 255, 255, 0.06) }` (`18vw` ≥ 48em) |
| Mux HLS videos | Stand-in player | No `<video>`; `reel-pan` animation + progress timer |
| Client logo plates (441×280 PNG) | Typographic plates | 12 fictional names; style by class, cycling a, b, c, d: `plate--a` Oswald 600 30px UPPERCASE `-0.01em`; `plate--b` Inter 700 26px `-0.03em`; `plate--c` DM Mono 500 18px UPPERCASE `0.2em`; `plate--d` Inter 400 28px lowercase `-0.04em`. All `color: #050311`, centered |
| Marquee hover case image (WebP) | Case gradient | `.plate__hover { background: var(--sheen), var(--case) }`, `--case: var(--case-N)`, N = (index mod 8) + 1 |
| Footer SVG wordmark | Text wordmark | `p.footer__wordmark` set from `footer.wordmark`, UPPERCASE, Oswald 600, 14.2vw, line-height 0.82, `-0.03em`, `white-space: nowrap` |
| Plyr sprite icons | Inline SVG icons | Iconography inventory |
| OG image | none | not needed for the sample |

The build MUST NOT hotlink or copy any asset from the original site (no `northkingdom.com`, `ctfassets.net` or `mux.com` URLs anywhere).

---

## Motion & Interaction

### Principles

- Default UI easing `--ease-out-quad`; reveals `--ease-reveal`; round buttons and the menu panel `--ease-standard`; marquee and progress `linear`.
- Durations by token: `--dur-micro` 100ms (press, arrow rotation), `--dur-small` 200ms (thumb scale, color), `--dur-medium` 300ms (overlays, fades, header), `--transition-duration-medium` 350ms (round buttons), `--dur-large` 600ms (glow, loader fade), `--dur-enter` 800ms (blocks, cards), `--dur-char` 900ms (characters), `--dur-reveal` 1200ms (reserved), `--dur-marquee` 30s.
- Motion is slow and continuous in the background (glow, marquee) and short and precise on interaction (≤ 350ms).

### Specific behaviors

- **Nav link hover:** underline grows from the left, `background-size 0 1px → 100% 1px` over 300ms `--ease-out-quad`.
- **Round buttons:** hover scale 1.1, press 0.93, 350ms `--ease-standard`.
- **Case card:** thumb `scale(0.98)` 200ms + glow opacity 0 → 0.6 600ms, both `--ease-out-quad`, together.
- **Reveal distance:** 40px upward for blocks and cards; characters travel 105 % of their own line box.
- **Marquee:** 30s per list width, linear; row B reverse (spec); pause on hover.
- **Header:** hides after 120px when scrolling down (300ms, -12px), returns on any upward scroll of ≥ 4px.
- **Footer arrow:** `rotate(var(--angle))`, 100ms linear, 180° at the top → 0° at the bottom.
- **Anchor scrolling:** `html { scroll-behavior: smooth }`.
- **Cursor:** native cursor everywhere (the custom cursor follower only exists on `/work`; not in build).

### Reduced motion

Under `@media (prefers-reduced-motion: reduce)` and when `matchMedia('(prefers-reduced-motion: reduce)').matches` in JS:

- `html { scroll-behavior: auto }`.
- `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important }`.
- `.js .reveal, .js .stagger { opacity: 1; animation: none }`, `.js [data-split] .split-char { transform: none; animation: none }`.
- Loader hidden immediately; every `.is-in` applied at once.
- Hero canvas draws one static frame.
- Marquee becomes a static wrapped list (second list hidden).
- `hint-bob` and `reel-pan` do not run.
- Hover feedback still applies, without transition.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (base) | none (mobile-first base) | 20px | 1 (cases), text blocks full width | Burger + menu; hero title 20vw on 2 lines; play 56px at top 42 %; hero fade 5vh; reel text below frame; marquee item margin 10px; footer padding `42px 20px 56px` |
| Mobile (observed max query) | `@media (max-width: 47.99em)` | 20px | 1 | Only `.hero__title { font-size: var(--fs-hero-mobile) }` and `.hero__line { display: block }` |
| Tablet / desktop | `@media (min-width: 48em)` | 20px | 2 (cases), 12 (text) | Inline nav, burger hidden; hero `--fs-hero` one line; play 88px at 50 %; hero fade 30vh; reel frame `calc(100vh - 120px)` with overlay inside; statement text in columns 7–12; about two columns; marquee margin 16px; footer padding `52px 20px 24px`; logo 48×62 |
| Fluid range | (inside `clamp()`) 850px → 1980px | 20px | — | Display 44 → 180px, body 16 → 32px, mono 12 → 17px |
| Wide | `@media (min-width: 90em)` | 20px | — | Display/hero tracking `-0.05em`; body tracking `-0.01em`; `#about` padding `200px 20px 160px` |
| Hover-capable | `@media (hover: hover) and (pointer: fine)` | — | — | Enables card hover, plate hover, nav underline, marquee pause, pointer parallax |

Per section:

- **Header:** < 48em logo 40×52, burger; ≥ 48em logo 48×62, four 24px links with 24px gaps.
- **Hero:** height `100svh` everywhere; `min-height: 560px` keeps the title clear of the play button on short landscape phones.
- **Cases:** 1 column (thumb 16:9 full width) → 2 columns at 48em. Text stays left-aligned at every size.
- **Reel:** < 48em frame full-bleed, overlay static below; ≥ 48em frame inset 20px, overlay absolute at the frame bottom.
- **Statement / About:** stacked < 48em; split columns ≥ 48em.
- **Marquee:** constant 140px rows; more plates visible on wider screens.
- **Footer:** wordmark always fills the width (14.2vw); bottom row wraps on mobile.

**320px rule:** at 320×568 nothing may overflow horizontally (`document.documentElement.scrollWidth === 320`). Checks: hero title 64px, longest line "KINGDOM" ≈ 255px; marquee rows clip via `overflow: hidden` on `#clients` and `.marquee__row`; footer wordmark at 14.2vw ≈ 45px ("NORTH KINGDOM" ≈ 280px); case client names wrap. `body { overflow-x: clip }` is a guard (spec) but every section MUST fit without it.

**Touch:** hover-only effects (card glow/scale, plate cross-fade, nav underline) are inside the hover media query; tap targets are ≥ 44×44 (burger 44, play 56, close 40 + 4px pseudo-element = 48 hit area, player buttons 36 + 4px padding on the bar row = 44).

---

## Content & Voice

- **Tone:** confident, understated, industry-native ("players", "worlds", "launches"); no superlatives, no exclamation marks.
- **Sentence length:** short headlines (3–6 words), body sentences 12–25 words, active voice, first person plural.
- **Capitalization:** display headings and the hero in UPPERCASE via CSS (source text in sentence case); nav in Title Case; client names in Title Case; body in sentence case.
- **Punctuation:** no trailing period on headings; body sentences end with periods; the footer CTA pairs an arrow icon with a two-word phrase that puns on the studio's name.
- **CTA vocabulary:** single nouns for nav (Work, About, Careers, Contact); two-to-four word text links; the play control is an icon with an aria-label.
- **Original copy:** MUST NOT be pasted. The copy deck below is written for the build.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `skip.label` | `.skip-link` | Skip to content | 15 |
| `header.logoLabel` | `.site-header__logo .visually-hidden` | North Kingdom home | 18 |
| `nav.work` | nav + menu | Work | 4 |
| `nav.about` | nav + menu | About | 5 |
| `nav.careers` | nav + menu | Careers | 7 |
| `nav.contact` | nav + menu | Contact | 7 |
| `nav.burger` | burger `aria-label` | Open menu | 9 |
| `menu.label` | `#menu` `aria-label` | Site menu | 9 |
| `menu.close` | `.menu__close` `aria-label` | Close menu | 10 |
| `menu.foot` | `.menu__foot` | Studio · Remote | 15 |
| `hero.label` | `#hero` `aria-label` | Intro | 5 |
| `hero.title.line1` | `.hero__line` 1 | North | 5 |
| `hero.title.line2` | `.hero__line` 2 | Kingdom | 7 |
| `hero.play` | `.hero__play` `aria-label` | Play showreel | 13 |
| `hero.scroll` | `.hero__hint` | Scroll | 6 |
| `work.heading` | `#work-heading` (hidden) | Selected cases | 14 |
| `cases[1].client` | card 1 `h3` | Hollow Peak Studios | 19 |
| `cases[1].project` | card 1 `p` | Launch world for a co-op survival game | 38 |
| `cases[2].client` | card 2 | Brightwater Spirits | 19 |
| `cases[2].project` | card 2 | A festival stage you can play | 29 |
| `cases[3].client` | card 3 | Ironlake Interactive | 20 |
| `cases[3].project` | card 3 | Highlight tool for ranked matches | 33 |
| `cases[4].client` | card 4 | Ember Fox Games | 15 |
| `cases[4].project` | card 4 | Creator hub for a mobile strategy hit | 37 |
| `cases[5].client` | card 5 | Coldharbor Museum | 17 |
| `cases[5].project` | card 5 | An interactive hall of field stories | 36 |
| `cases[6].client` | card 6 | Lumen Care | 10 |
| `cases[6].project` | card 6 | A wellness store built for players | 34 |
| `cases[7].client` | card 7 | Nine Vaults | 11 |
| `cases[7].project` | card 7 | Reveal site for a heist shooter | 31 |
| `cases[8].client` | card 8 | Ember Fox Games | 15 |
| `cases[8].project` | card 8 | A ten-year anniversary film | 27 |
| `reel.caption` | `.reel__caption` | Showreel · Two decades | 22 |
| `reel.title` | `.reel__title` | Two decades of play | 19 |
| `reel.body` | `.reel__text` | A cut of the worlds, launches and tools we have shipped for studios and brands since our first project. | 103 |
| `reel.play` | `.reel__play` `aria-label` | Play showreel | 13 |
| `player.play` | toggle label (paused) | Play | 4 |
| `player.pause` | toggle label (playing) | Pause | 5 |
| `player.seek` | `.player__bar` `aria-label` | Seek | 4 |
| `player.mute` | `.player__mute` `aria-label` | Mute | 4 |
| `player.full` | `.player__full` `aria-label` | Fullscreen | 10 |
| `statement.title` | `.statement__title` | Built for the people who play | 29 |
| `statement.body` | `.statement__text` | We are a creative studio working inside the games industry. We help publishers and brands meet players through campaigns, platforms and worlds that stay with them long after launch. | 181 |
| `clients.heading` | `#clients-heading` (hidden) | Studios and brands we have played with | 38 |
| `clients.items[1..12]` | `.plate__name` | Hollow Peak · Ironlake · Ember Fox · Nine Vaults · Brightwater · Coldharbor · Lumen · Saltmarsh · Northgate Audio · Paper Comet · Vantage Arcade · Driftwood | 5–15 each |
| `about.title` | `.about__title` | Craft and play since day one | 28 |
| `about.body` | `.about__text` | For more than twenty years we have mixed story, design and engineering into experiences people choose to spend time in. One team takes every idea from first sketch to live service. | 180 |
| `about.link` | `.about__link` | More about the studio | 21 |
| `footer.wordmark` | `.footer__wordmark` | North Kingdom | 13 |
| `footer.family` | `.footer__family` | Part of a wider creative family | 31 |
| `footer.top` | `.footer__top span` | Head north | 10 |
| `meta.title` | `<title>` | North Kingdom — design study | 28 |
| `meta.description` | meta description | Sample build of a dark, monochrome games-agency homepage: glow hero, case grid, showreel, client marquee and a sticky footer. | 124 |

All client and project names are fictional. No emails, phone numbers or addresses appear on the sample page.

---

## Information Architecture

| Route | Purpose | Primary components | In the sample |
| --- | --- | --- | --- |
| `/` | Homepage: hero, cases, showreel, statement, marquee, about block, footer | `HomeHero`, `FeaturedCases`, `FeaturedVideo`, `TextBlock`, `ImageMarquee`, `Footer` | Built as the one page |
| `/work` | Case archive; draggable infinite grid with cursor follower | `CaseArchive`, `InfiniteGrid` | Nav "Work" → `#work` |
| `/case/[slug]` | Case study (video hero, rich content) | `PageHero` + blocks | Card links → `#work` |
| `/about` | Studio page (66vh title block, irregular video grid) | `PageHero`, `IrregularGrid` | Nav "About" → `#about` |
| `/careers` | Job list (`JobListItem`: title 50 %, location, apply link) | `JobList` | Nav "Careers" → `#about` (spec, no careers section) |
| `/contact` | Contact | not extracted | Nav "Contact" → `#site-footer` (spec) |

All in-page links resolve to existing ids (`#main`, `#work`, `#about`, `#site-footer`); no link points to an external URL.

---

## Accessibility

- **Color contrast:** see the pairing table under Color. Every text pairing used in the build is ≥ 4.5:1 (lowest: white-50 on black 5.30, black-60 on white 5.50). White-30 (2.53) is never used for text. The observed footer-on-light black-50 (3.86) is replaced by black-60.
- **Focus indicators:** global `:focus-visible { outline: 2px solid var(--color-white); outline-offset: 3px }`; inside `[data-theme="light"]` and `#clients`: `outline-color: var(--color-black)`. Round white buttons use `box-shadow: var(--focus-ring)` (2px `#050311` inner + 2px `#FFFFFF` outer) with `outline: none`, because a white outline on a white button is invisible. `:focus:not(:focus-visible) { outline: none }`. The original relies on browser defaults (no styled focus captured); the build styles it explicitly.
- **Keyboard:** tab order = skip link → logo → nav links (desktop) / burger (mobile) → hero play → 8 case links → reel play → player controls (when visible) → about link → footer back-to-top. Menu: focus moves to the close button on open; Tab/Shift+Tab cycle within the panel; Escape closes and returns focus to the burger. The player bar is a `role="slider"` operated with arrows/Home/End.
- **Landmarks:** `header` (banner) with `nav[aria-label="Primary"]`; `#menu` `role="dialog" aria-modal="true" aria-label="Site menu"` with its own `nav[aria-label="Menu"]`; `main#main` (`tabindex="-1"` for the skip link); each `section` labelled by its heading (`aria-labelledby`) or `aria-label`; `footer` (contentinfo).
- **Headings:** one `h1` (hero); one `h2` per section (some visually hidden); `h3` per case client. Project titles are `p` (the original uses `h4`; the build avoids heading noise).
- **Motion:** reduced motion per Motion & Interaction; the marquee also pauses on hover and when off-screen (moving content > 5s, WCAG 2.2.2).
- **Alt text:** all generated imagery is CSS/canvas and `aria-hidden="true"`; the logo link has visually hidden text; the footer wordmark is `aria-hidden` because the brand name is already in the `h1` and logo label.
- **Split text:** split elements carry `aria-label` with the full text and their word spans are `aria-hidden="true"`.
- **Language:** `<html lang="en">`.
- **Original shortfalls fixed:** no visible focus style, no reduced-motion handling (Lenis and the WebGL loop always run), low-contrast footer text on light, `h4` project titles. The build fixes each as described.

---

## Build Specification

### Files

- `showcase/html/northkingdom/index.html` — links `../../css/northkingdom/style.css`
  and `../../js/northkingdom/script.js` (two levels up, exactly).
- `showcase/css/northkingdom/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/northkingdom/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js is-loading">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>North Kingdom — design study</title>
  <meta name="description" content="Sample build of a dark, monochrome games-agency homepage: glow hero, case grid, showreel, client marquee and a sticky footer.">
  <meta name="theme-color" content="#050311">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 66 86'%3E%3Crect width='66' height='86' fill='%23050311'/%3E%3Cpath d='M33 2 L64 12 V40 C64 60 50 76 33 84 C16 76 2 60 2 40 V12 Z' fill='%23FFFFFF'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;700&family=Oswald:wght@500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/northkingdom/style.css">
  <script src="../../js/northkingdom/script.js" defer></script>
</head>
```

No CDN scripts (see Build allowances). `html.is-loading { overflow: hidden }` is removed by JS; `.no-js` styles guarantee a complete static page without JS.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; at least one
`@keyframes`; no `console.error` outside a `catch` block; the HTML must
contain `../../css/northkingdom/style.css` and `../../js/northkingdom/script.js`.

### Build order

1. Write `index.html` from the DOM skeleton, filling every string from the Copy deck by key (8 cases; 12 plates × 2 lists × 2 rows).
2. Paste the `:root` block and the `[data-theme="light"]` rule from Design Tokens at the top of `style.css`.
3. Base: reset (`*, *::before, *::after { box-sizing: border-box }`, margins 0, `ul { list-style: none; padding: 0 }`), `html { background: #050311; scroll-behavior: smooth }`, `body { margin: 0; font: 400 var(--fs-body)/var(--lh-body) var(--font-body); color: var(--color-fg); background: var(--color-bg); overflow-x: clip }`, `.visually-hidden`, `.mono`, `.display`, focus rules.
4. Skip link, loader, header, burger and menu overlay (closed state first).
5. Hero: fallback gradient, fade, play button, bottom-left title with `.hero__line` spans, hint. Compare with `nk-hero.png` at 390×844 before continuing.
6. Case grid and case card component with the 8 gradient tokens and hover states inside the hover media query.
7. Reel block: poster recipe, overlay, hidden player bar; mobile overlay-below rule.
8. Statement (12-col grid) and About (flex split, light theme).
9. Marquee band: rows, tracks, plates (`plate--a` … `plate--d`), hover layers, `marquee-scroll` wiring.
10. Footer: sticky reveal (`main` z-index 1 with background), wordmark, bottom row.
11. Media queries in order: `(max-width: 47.99em)`, `(min-width: 48em)`, `(min-width: 90em)`, hover query; then the reduced-motion block; then the `@keyframes` from the catalog.
12. `script.js`: IIFE with helpers (`qs`, `qsa`, `wait`, `reduced`), `splitAll`, intro, reveal observer, header hide + footer arrow (one rAF scroll handler), menu (focus trap, Escape), hero glow canvas, player, marquee touch toggle and off-screen pause. Wrap each feature init in `try { … } catch (e) { /* keep page usable */ }`.
13. Check every Acceptance Criterion at 1440×900, 768×1024, 390×844 and 320×568; run `node tests/run-tests.js` and fix failures.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site.
- Do not trace or approximate the original shield's interior mark; use the plain generic shield path given.
- Do not center the hero title. It sits bottom-left (`left: 20px; bottom: 36px` / `40px`), UPPERCASE; the previous build centered it over the canvas with a text-shadow — wrong.
- Do not add a text-shadow, gradient text or glow to any heading.
- Do not add visible section headings or eyebrow labels (for example "Selected work", "Recent cases", "The studio") to `#work`, `#statement` or `#about`; the case grid starts directly under the hero.
- Do not use real client or brand names (the previous build listed real game companies in cards and marquee); use the fictional Copy deck names.
- Do not load Georgia or any font outside Oswald, Inter and DM Mono; no serif or italic plate styles.
- Do not introduce an accent color; `#00B2FF` (Plyr default) and saturated UI colors are forbidden outside the case gradients.
- Do not use `#000000` for the background; it is `#050311`.
- Do not put box-shadows on cards or borders around thumbnails.
- Do not use `<video>`, external media, Three.js, Lenis or any CDN script.
- Do not make marquee items 40vw wide; rows are 140px tall with 441:280 plates.
- Do not invent a second tile row of category words (the previous build did); both rows hold client plates.
- Do not leave the menu focusable when closed (use the `hidden` attribute, not just opacity).
- Do not use white-30 for readable text.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` background computes to `rgb(5, 3, 17)` (`#050311`) and no element uses `#000000` as background.
- [ ] At 1440×900, `#hero .hero__title` computes to Oswald 500, 115px (±1px), letter-spacing -5.75px (-0.05em), `text-transform: uppercase`, `text-align: left`, left edge 20px from the viewport, bottom 40px above the hero bottom.
- [ ] At 390×844, the hero title renders on two lines ("NORTH" / "KINGDOM") at 78px (20vw) with the first line's cap top at y ≈ 670–685px (compare `nk-hero.png`).
- [ ] At 390×844, the hero pixel at (195, 300) is within ΔE 10 of `#130E36` and the pixel at (5, 5) is within ΔE 3 of `#050311` (canvas or fallback).
- [ ] `.hero__play` is a white 88×88 circle at 1440 (56×56 at 390) with a `#050311` triangle, centered horizontally; at 390×844 its center is at y ≈ 354px.
- [ ] Case thumbnails are 16:9 with 8px radius; at 1440 each is 690px wide (±2px) with a 20px column gap.
- [ ] The 8 case thumbnails use `--case-1` … `--case-8` in order and no image URL.
- [ ] Case client names compute to `rgb(255, 255, 255)` and project titles to `rgba(255, 255, 255, 0.6)`, both Inter 400 at 24.35px (±0.5) at 1440.
- [ ] `#clients` has a `#FFFFFF` background, `margin-top` and `margin-bottom` of -40px, and each `.marquee__row` is 140px tall.
- [ ] `#about` has a white background with `#050311` heading and body text.
- [ ] The footer wordmark spans ≥ 95 % of the content width at 1440 and is uppercase Oswald 600.
- [ ] Only Oswald, Inter and DM Mono are requested from Google Fonts (single `<link>` as specified).

### Structure

- [ ] The page has exactly one `h1` (`.hero__title`) and the sections appear in the order `#hero`, `#work`, `#reel`, `#statement`, `#clients`, `#about` inside `main#main`, followed by `footer#site-footer`.
- [ ] `ul.case-grid` contains exactly 8 `li.case-card`, each with one `a.case-card__link`, `h3.case-card__client` and `p.case-card__project`.
- [ ] Each `.marquee__row` contains two `ul.marquee__list` of 12 items each; the second list has `aria-hidden="true"`.
- [ ] No visible text appears between the hero and the first case card.
- [ ] The HTML links `../../css/northkingdom/style.css` and `../../js/northkingdom/script.js`; no URL other than `fonts.googleapis.com` / `fonts.gstatic.com` appears in any file.
- [ ] Every visible string appears in the Copy deck; no real client name appears.

### Behavior

- [ ] On load the loader shield fills bottom-to-top in ~900ms, the loader fades out, then the hero title characters rise in with a visible per-character stagger.
- [ ] Hovering a case card (mouse) scales the thumbnail to 0.98 within 200ms and fades in a blurred colored halo to opacity 0.6 within 600ms.
- [ ] The marquee rows move continuously, one list width per 30s, row 2 opposite to row 1, and pause while hovered.
- [ ] Scrolling down past 120px hides the logo and nav; scrolling up 4px or more shows them again.
- [ ] Clicking `.reel__play` hides the overlay, shows the player bar, and the time readout advances once per second toward `2:11`; the toggle's `aria-label` switches between Play and Pause.
- [ ] Clicking `.hero__play` scrolls to `#reel` and starts the stand-in player.
- [ ] Clicking the footer button scrolls to the top; the arrow icon is rotated 180° at the top of the page and 0° at the bottom.
- [ ] With JavaScript disabled, all content is visible, the loader is not shown, the inline nav is shown and the page scrolls.

### Responsive

- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320 (no horizontal overflow).
- [ ] Below 768px the case grid is one column, the inline nav is hidden and the burger (44×44 hit area) is visible top-right with its bars' right edge 20px from the viewport edge.
- [ ] At ≥ 768px the burger is hidden and four nav links (24px Inter, 24px apart) sit top-right.
- [ ] At 390px wide the reel text block sits below the 16:9 frame; at ≥ 768px it overlays the bottom of the frame.
- [ ] At ≥ 1440px display headings use -0.05em tracking; at 1024px they use -0.02em.
- [ ] On a touch device (`hover: none`) cards do not scale on tap and tapping a marquee plate toggles its gradient layer.

### Accessibility

- [ ] The first Tab focuses the skip link, which becomes visible top-left and moves focus to `#main`.
- [ ] Every interactive element shows a visible focus style: 2px white outline (black inside light sections) or the double ring on white round buttons.
- [ ] Opening the menu moves focus to the close button, Tab cycles inside the menu, Escape closes it and focus returns to the burger; `aria-expanded` toggles on the burger.
- [ ] With `prefers-reduced-motion: reduce`, the marquee is static, the hero canvas does not animate, no character/card reveal runs and content is visible immediately.
- [ ] All text/background pairings measure ≥ 4.5:1 (no white-30 or black-50 text).
- [ ] Split headings expose their full text via `aria-label` and their word spans are `aria-hidden="true"`.
- [ ] The player bar is operable with ArrowLeft/ArrowRight/Home/End and updates `aria-valuenow`.

---

## Sources

- Homepage — https://www.northkingdom.com/ (opened during the v1 scrape; not re-opened for v2: network blocked)
- Homepage rendered DOM — `tools/tmp/northkingdom/playwright/homepage.html`
- Page data — `tools/tmp/northkingdom/other/index__e32fd8c8.json`, `about__4dc7e916.json`, `work__fa9ce4db.json`, `contact__11c98b68.json`, `careers__5cc2512c.json`
- Screenshots — `tools/tmp/northkingdom/playwright/homepage.png`, `homepage-fullpage.png`
- Computed styles — `tools/tmp/northkingdom/playwright/computed-styles.json`
- CSS — `css/99da1399fd117c59__a3980ef7.css` (tokens, breakpoints), `css/092e3be343fee967__23e9b07f.css` and `css/ff603c3baa80b4fa__4d9dde0f.css` (fonts), `css/895d1cc0342c84f8__83a98480.css` (case grid), `css/0f0d2cfdd56385ac__688027cf.css` (marquee), `css/58a84c871f333cc7__102466da.css` (buttons, media shimmer), `css/979581a34f405309__679596c7.css` (Plyr), `css/6ba34ffb007ac211__4a9ae225.css` (TextReveal)
- JS — `_app-289f0f26c1e5ffc4__a1af7f46.js`, `framework-2bb1844fb22814b3__20cc36eb.js`, `js/674.e3384b841e1cfe30__d9e1ca79.js`, `js/fb7d5399-8e69b852f2ee72d8__aea3776a.js`, `js/538.556403cace74ebb2__641bd877.js`, `js/105-40c96ca3700337fa__73a6594f.js`
- Repository files — `websites/northkingdom/design.md` (v1), `nk-hero.png` (mobile hero, 390×844, pixel-sampled for v2), `showcase/html|css|js/northkingdom/*` (previous build, read for drift only), `template/design.md`, `tests/run-tests.js`

---

## Changelog

- 2026-06-19 — Initial draft by design.md_gen (v1).
- 2026-12-18 — v2 by design.md-gen v2: rewritten to the build-ready template. Added the tokens block with hero glow colors sampled from `nk-hero.png`, Google Fonts substitutes (Oswald / Inter / DM Mono), page blueprint, component state tables, timelines, behaviors, substitution plan, original copy deck and acceptance criteria. Resolved: (1) v1's "centered H1" is the hidden WebGL title; the visible title is bottom-left as in `nk-hero.png`, used at all breakpoints (spec for desktop). (2) v1's marquee item width (40vw desktop / 20vw mobile) conflicts with the observed 140px row and 441×280 plates; v2 uses height 140px with aspect 441:280. (3) v1's white-60 contrast (~10.5:1) recomputed as 7.32:1. Drift fixed from the previous build: centered hero title, invented section labels, real client names, Georgia plate style, category-word tile row.
