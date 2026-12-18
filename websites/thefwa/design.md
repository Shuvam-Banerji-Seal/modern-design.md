# The FWA — design.md

> A structured design specification of **https://thefwa.com/**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/thefwa/` (gitignored)
> **Build target:** `showcase/html/thefwa/index.html`, `showcase/css/thefwa/style.css`, `showcase/js/thefwa/script.js`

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

The FWA is a long-running awards programme and curated index of web craft: one site is named each day, one each month and one each year, and the homepage is the running, newest-first archive of those picks. The page is an index, not a marketing site: a fixed 61px header, a large "award of the day" hero (a white details card on the left, a big case screenshot on the right) and then a two-up timeline of smaller case cells that keeps loading as you scroll. The design is deliberately quiet — a light-grey `#ECECEC` canvas, square white cells separated by 1px hairlines, no shadows, very light (300) gothic type — so the showcased screenshots carry all the colour. Its two signatures are the dotted "pixel-pattern" stamp behind the giant day number and the folded corner ribbons that mark award winners; motion is slow and smooth, almost all on one easeOutExpo curve.

**Category:** Gallery / curated awards index
**Primary surface observed:** Homepage (award-of-the-day hero + recent-case timeline). Menu, filter panel, search panel, video modal and cookie bar observed as components in the homepage bundle.
**Tone:** editorial, restrained, formal awards-programme register
**Framework detected (if any):** client-rendered React SPA (single `#root` with `data-reactroot`), React Router 2.x/3.x, Webpack bundle. No GSAP, Three.js or Lottie — all motion is CSS transitions plus 4 `@keyframes`.

### Signature traits (must survive any rebuild)

1. A single light-grey canvas `--bg-base` `#ECECEC` with every content cell in pure white `--bg-card` `#FFFFFF`, separated only by `1px solid #ECECEC` hairlines — no `box-shadow` anywhere, no rounded corners on cells (`--radius-0`).
2. The hero day stamp: a 150px/130px weight-700 day number sitting on a `#E4E4E4` tile overlaid with a 2×2px dot pattern (`.pixel-text`), followed by a smaller 26px month tile with the same texture.
3. Folded corner award ribbons (`.ribbon`) — a 118×118 diagonal band in the hero top-left corner and a 73×73 band on timeline cells — coloured by award: red `--accent-fotd-ribbon` for "of the day", yellow `--accent-fotm` for "of the month".
4. Very light type: body and UI copy at weight 300 in a gothic sans (`--font-sans`, Barlow in the build), with category/month/score labels in an uppercase condensed cut (`--font-cond`, Barlow Condensed); body size 15px/19px, not 16px.
5. A 14-column, gutterless grid inside fixed-width containers (1366 / 1128 / 960 / 708 / 540 / 316 px) — the hero splits 5 | 9 columns, the timeline splits 7 | 7.
6. One easing curve for almost everything: `--ease-fwa` `cubic-bezier(0.19, 1, 0.22, 1)` at 0.4–1s; the slide-down menu uses `--ease-menu` `cubic-bezier(0.86, 0, 0.07, 1)` over 1s.
7. Case hover = a dark veil `rgba(63, 63, 63, 0.9)` fading over the screenshot in 1s while a "view" label rises into place; nothing else on the cell moves.
8. A fixed 61px header whose white sub-cells (wordmark, search, rotating sponsor banner) sit in the grey frame like tiles.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Is not:** a working awards system. There is no API, no account, no payment, no real search. Load-more appends entries from a JS array; filters and search only toggle UI state.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#ECECEC` | `html, body`, header frame, gaps between cells |
| Background (elevated) | `--bg-card` | `#FFFFFF` | every content cell: header tiles, hero details, timeline cells, footer, buttons |
| Background (subtle) | `--bg-input-edge` | `#F7F7F7` | right border of the search input; hover row in the date list (spec) |
| Background (panel) | `--bg-panel` | `#343333` | slide-down menu body (`.globalnav`) |
| Background (panel bar) | `--bg-panel-bar` | `#282828` | top bar and dividers inside the menu |
| Background (dark tile) | `--bg-dark-tile` | `#404040` | cookie bar, toaster, `.button--go`, tooltip (spec) |
| Veil | `--bg-veil` | `rgba(63, 63, 63, 0.9)` | case hover overlay |
| Video backdrop | `--bg-video` | `rgba(33, 33, 33, 0.97)` | fullscreen video modal |
| Pixel tile base | `--pattern-base` | `#E4E4E4` | `.pixel-text::before` solid fill |
| Pixel tile dot | `--pattern-dot` | `#D2D2D2` | (spec) dot colour of the 2×2 pattern; original is a PNG tile |
| Text (primary) | `--text-primary` | `#404040` | titles, numbers, body, button labels |
| Text (secondary) | `--text-secondary` | `#6B6B6B` | (spec) dates, studio names, excerpts, labels; replaces observed `#9A9A9A` for contrast |
| Text (secondary, original) | `--text-secondary-orig` | `#9A9A9A` | observed secondary grey; build uses it only for non-text strokes and disabled borders |
| Text (muted) | `--text-muted` | `#8E8E8E` | observed checkbox label grey; build uses it only for disabled states |
| Text (day stamp) | `--text-day` | `#7A7A7A` | (spec) day number on the pixel tile; 3.38:1 on `#E4E4E4` |
| Text (inverted) | `--text-invert` | `#FFFFFF` | text on panel, cookie bar, dark buttons, ribbons |
| Text (inverted dim) | `--text-invert-dim` | `#B5B5B5` | (spec) secondary text inside the dark menu |
| Accent (day award) | `--accent-fotd` | `#DC4333` | observed FOTD red: "filters applied" dot, award dot in case meta |
| Accent (day ribbon) | `--accent-fotd-ribbon` | `#D43F30` | (spec) ribbon band fill; 4.61:1 with white label text |
| Accent (month award) | `--accent-fotm` | `#FEC917` | FOTM ribbon band; label text `--text-primary` |
| Accent (success) | `--accent-success` | `#44B75D` | success state: "filters applied" confirmation dot in the panel |
| Accent (success glow) | `--accent-success-glow` | `rgba(68, 183, 93, 0.85)` | 3px glow ring on the success dot |
| Accent (social hover) | `--accent-social` | `rgba(59, 89, 152, 0.45)` | social-icon hover tint (observed on the share button) |
| Border | `--border` | `#ECECEC` | every hairline divider |
| Border (scorecard) | `--border-scorecard` | `#E7E7E7` | left edge of the timeline scorecard |
| Border (checkbox) | `--border-checkbox` | `#D6D6D6` | 14×14 custom checkbox; scrolled header bottom edge (spec) |
| Border (panel) | `--border-panel` | `#282828` | dividers inside the dark menu |
| Focus ring | `--focus` | `#404040` | (spec) `:focus-visible` outline on light surfaces |
| Focus ring (inverted) | `--focus-invert` | `#FFFFFF` | (spec) `:focus-visible` outline on dark surfaces |

- **Usage ratios** (typical 1440×900 viewport at scroll 0): `--bg-base` ≈ 15 %, `--bg-card` ≈ 40 %, case artwork ≈ 40 %, `--text-primary` ≈ 3 %, ribbon accents < 1 %. The page chrome is almost colourless; artwork carries the colour.
- **Pairings** (WCAG 2.x contrast, computed):

| Text | Background | Ratio | Use | Verdict |
| --- | --- | --- | --- | --- |
| `#404040` | `#FFFFFF` | 10.37:1 | titles, body, numbers | AA/AAA |
| `#404040` | `#ECECEC` | 8.78:1 | text on canvas | AA/AAA |
| `#404040` | `#E4E4E4` | 8.15:1 | month tile text | AA/AAA |
| `#404040` | `#F7F7F7` | 9.68:1 | search input text | AA/AAA |
| `#6B6B6B` | `#FFFFFF` | 5.33:1 | secondary text (build) | AA |
| `#6B6B6B` | `#ECECEC` | 4.51:1 | secondary text on canvas (build) | AA |
| `#6B6B6B` | `#F7F7F7` | 4.97:1 | input placeholder (build) | AA |
| `#9A9A9A` | `#FFFFFF` | 2.81:1 | observed secondary text | fails AA — not used for text in build |
| `#9A9A9A` | `#ECECEC` | 2.38:1 | observed | fails — not used for text in build |
| `#9A9A9A` | `#E4E4E4` | 2.21:1 | observed day number | fails — replaced by `#7A7A7A` |
| `#7A7A7A` | `#E4E4E4` | 3.38:1 | day number, 50–150px bold | AA large text |
| `#8E8E8E` | `#FFFFFF` | 3.28:1 | observed checkbox label | fails AA small — disabled only |
| `#FFFFFF` | `#343333` | 12.59:1 | menu links | AA/AAA |
| `#FFFFFF` | `#282828` | 14.74:1 | menu bar | AA/AAA |
| `#B5B5B5` | `#343333` | 6.14:1 | menu secondary text | AA |
| `#FFFFFF` | `#404040` | 10.37:1 | cookie bar, dark button, tooltip | AA/AAA |
| `#FFFFFF` | veil over light art ≈ `#3F3F3F` | 10.53:1 | veil label | AA/AAA |
| `#FFFFFF` | `#DC4333` | 4.29:1 | observed red with white text | fails AA small — band uses `#D43F30` |
| `#FFFFFF` | `#D43F30` | 4.61:1 | ribbon label 11px | AA |
| `#404040` | `#FEC917` | 6.71:1 | month ribbon label | AA |

- **Theme switching:** none. Single light theme; no `prefers-color-scheme` rule. The only "inversions" are overlays: the menu (`--bg-panel`), the cookie bar, the toaster and the video modal.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Day stamp (hero) | `var(--font-sans)` | 700 | `var(--fs-day)` = 150px | `var(--lh-day)` = 130px | `0` |
| Month tile (hero) | `var(--font-sans)` | 400 | `var(--fs-tail)` = 26px | 1 | `0` |
| Display (H1, hero title) | `var(--font-sans)` | 300 | `var(--fs-hero-title)` = 35px | 1.15 (spec) | `-0.02em` |
| Score number | `var(--font-sans)` | 400 | `var(--fs-score)` = 48px | 1 (spec) | `0` |
| Panel heading (H2) | `var(--font-sans)` | 300 | `var(--fs-heading)` = 28px | 1.2 (spec) | `0` |
| H3 (case title) | `var(--font-sans)` | 400 | `var(--fs-case-title)` = 19px | 1.25 (spec) | `0` |
| Case date day | `var(--font-sans)` | 400 | `var(--fs-date-day)` = 20px | 1 (spec) | `0` |
| Body L (hero excerpt) | `var(--font-sans)` | 300 | `var(--fs-body)` = 15px | `var(--lh-body)` = 19px | `0` |
| Body | `var(--font-sans)` | 300 | `var(--fs-body)` = 15px | `var(--lh-body)` = 19px | `0` |
| Body S / caption | `var(--font-sans)` | 300 | `var(--fs-small)` = 13px | 17px (spec) | `0` |
| Micro (cookie, footer legal) | `var(--font-sans)` | 300 | `var(--fs-micro)` = 12px | 16px (spec) | `0` |
| Label (category, month, score label) | `var(--font-cond)` | 300 | `var(--fs-label)` = 15px | 1 | `0.04em` (spec) |
| Studio / profile line | `var(--font-cond)` | 400 | `var(--fs-label)` = 15px | 1 | `0` |
| Scorecard number (timeline) | `var(--font-cond)` | 400 | `var(--fs-score-sm)` = 18px | 1 | `0` |
| Label / button | `var(--font-sans)` | 300 | `var(--fs-button)` = 15px | 1 | `0` |
| Menu link (spec) | `var(--font-sans)` | 300 | `var(--fs-heading)` = 28px | 1.2 | `0` |
| Ribbon label (spec) | `var(--font-cond)` | 700 | `var(--fs-ribbon)` = 11px | 1 | `0.08em` |

Size per breakpoint (the day stamp values are observed; others (spec)). Sizes are stepped, not fluid: the original changes them only inside its media queries, and the build MUST do the same by redefining the tokens inside each `@media` block (see Design Tokens):

| Token | ≥ 1200 | 1000–1199 | 720–999 | 568–719 | ≤ 567 |
| --- | --- | --- | --- | --- | --- |
| `--fs-day` / `--lh-day` | 150px / 130px | 150px / 130px | 80px / 65px | 80px / 65px | 50px / 40px |
| `--fs-tail` | 26px | 26px | 20px (spec) | 20px (spec) | 16px (spec) |
| `--fs-hero-title` | 35px | 32px (spec) | 28px (spec) | 28px (spec) | 24px (spec) |
| `--fs-score` | 48px | 48px | 40px (spec) | 40px (spec) | 36px (spec) |
| `--fs-heading` | 28px | 28px | 24px (spec) | 24px (spec) | 22px (spec) |
| `--fs-case-title` | 19px | 19px | 19px | 17px (spec) | 17px (spec) |
| `--fs-body` / `--lh-body` | 15px / 19px | same | same | same | same |

Resolved: at 375 px the day stamp is 50px/40px, the hero title 24px; at 768 px 80px/65px and 28px; at 1440 px 150px/130px and 35px.

- **Text-transform:** uppercase on every `--font-cond` label (category, month name in timeline date columns, score labels, award name in timeline cells, ribbon labels, filter legends, footer social labels). Hero title, case titles, menu links, body: as written (sentence or title case).
- **Weight usage (observed distribution):** 300 × 91, 400 × 40, 700 × 25, 500 × 11. Weight 700 is reserved for the day stamp, the wordmark and ribbon labels; 500 is not needed by the build.
- **Size distribution (observed):** 15px × 148, 13px × 75, 14px × 38, 19px × 37, 28px × 35, 80px × 8, 140px × 5, 150px × 3. The build MUST NOT introduce a 16px body size.
- **Numerals:** `font-variant-numeric: tabular-nums` on score numbers, day stamps and timeline dates (spec) so columns don't jitter when load-more appends entries.
- **text-wrap:** `balance` on the hero title and case titles (spec); `pretty` on the excerpt (spec).
- **Hyphenation:** none (`hyphens: manual`).
- **Split markup:** none. No per-character or per-word animation on this site.
- **Font smoothing:** `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` on `body` (spec) — weight 300 looks too heavy without it on macOS.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Good Pro (self-hosted EOT/WOFF/TTF, licensed) | Barlow | 300, 400, 700 | `"Barlow", "Helvetica Neue", Arial, sans-serif` | low-contrast gothic-grotesque skeleton with a true 300, similar large x-height and slightly narrow proportions at 15px |
| Good Pro Book (self-hosted TTF) | Barlow | 400 | same as above | the Book cut maps to the regular weight |
| Good Pro Condensed (same family declaration) | Barlow Condensed | 300, 400, 700 | `"Barlow Condensed", "Arial Narrow", "Helvetica Neue", sans-serif` | same superfamily as the body substitute, so condensed labels share the body's letter skeleton — the original's regular and condensed cuts are one family too |
| emoji (`local()` stack) | system emoji | — | `"Apple Color Emoji", "Segoe UI Emoji", sans-serif` | not needed by the sample |

Exact link (MUST be used as-is, in `<head>` after two preconnects):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;700&family=Barlow+Condensed:wght@300;400;700&display=swap" rel="stylesheet">
```

### Spacing & radius

- **Base unit:** 5px. The original has no tokens; paddings repeat literally as 5, 10, 12, 15, 18, 19, 20, 25, 30, 40, 48, 60 px. The build names each step by its px value.
- **Scale:**

| Token | Value | Typical use |
| --- | --- | --- |
| `--sp-5` | 5px | icon gaps, checkbox-to-label gap, label-to-number gap |
| `--sp-10` | 10px | scorecard left padding, tooltip padding-y, list row padding |
| `--sp-12` | 12px | tooltip padding-x, cookie bar padding-y |
| `--sp-15` | 15px | scorecard right padding, small cell padding |
| `--sp-20` | 20px | header wordmark offset, cookie-bar padding-x, footer gaps |
| `--sp-25` | 25px | case details padding |
| `--sp-30` | 30px | hero details padding, panel padding-x |
| `--sp-40` | 40px | filter-panel column gap and padding-y |
| `--sp-60` | 60px | footer margin-top, menu foot row height |
| `--sp-120` | 120px | search panel head padding-top |

- **Section padding:** the page has no section padding in the usual sense: cells touch with 1px gaps. `<main>` starts `var(--header-h) + var(--sp-20)` from the top (the 20px is (spec)). Between hero and timeline sits the 61px chevron strip plus `var(--sp-20)` (spec). Footer is `var(--sp-60)` below the load-more tile (spec).
- **Radii:**

| Token | Value | Where |
| --- | --- | --- |
| `--radius-0` | 0 | every cell, button, input, panel, ribbon, tooltip |
| `--radius-1` | 1px | custom checkbox box (observed) |
| `--radius-4` | 4px 4px 0 0 | date list in the filter panel (observed `4px 4px 0 0` on the dropdown) |
| `--radius-round` | 50% | video play button circle |

- **Shadows:** none. `box-shadow` does not occur in the original bundle. `--shadow-none: none` exists only so the build can state it. The build MUST NOT add shadows.
- **Borders / hairlines:** `--hairline: 1px solid #ECECEC` (between cells, header left/right/bottom, footer top); `--hairline-score: 1px solid #E7E7E7` (timeline scorecard left edge); `--hairline-panel: 1px solid #282828` (menu dividers); checkbox `1px solid #D6D6D6`.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-base` | 1 | pixel-text number above its texture, cell content |
| `--z-ribbon` | 2 | ribbon above screenshot (observed `z-index: 2`) |
| `--z-veil` | 3 | case hover veil (spec) |
| `--z-footer` | 121 | footer (observed) |
| `--z-panel` | 200 | menu, filter panel, search panel (spec; below header) |
| `--z-toaster` | 205 | error toaster under header (spec) |
| `--z-header` | 210 | fixed header (observed) |
| `--z-tooltip` | 220 | scorecard tooltip (spec) |
| `--z-video` | 300 | video modal (spec) |
| `--z-cookie` | 9999 | cookie bar (observed) |
| `--z-skip` | 10000 | skip link when focused (spec) |

### Iconography

- **Style (observed):** tiny raster PNG sprites served from `/assets/` (`arrow-light.png`, `arrow-dark.png`, `arrow-sprite.png`, `close.png`, `icon-search.png`, `coda-play.png`, `next-prev-dots.png`, `handle.png`, `button-hover.png`). No icon font, no inline SVG icons in the React tree.
- **Library:** none (custom).
- **Build style (spec):** inline SVG, 1.5px stroke, `stroke-linecap: square`, `stroke-linejoin: miter`, `fill: none`, `stroke: currentColor` — matching the original's thin, square-ended pixel icons. Burger and button arrow are CSS, not SVG.
- **Sizes:** search 20×20 in a 60×60 header tile; filter 20×20; play 24×24 in a 64px circle; close 20×20 in a 60×60 button; button arrow is an 11×1px CSS bar; chevron is a 14×14 CSS corner.
- **Inventory for the build:**

| Icon | Class | viewBox | SVG children (build) |
| --- | --- | --- | --- |
| Search | `.icon-search` | `0 0 20 20` | `<circle cx="8.5" cy="8.5" r="6.5"/><path d="M13.5 13.5 L19 19"/>` |
| Filter | `.icon-filter` | `0 0 20 20` | `<path d="M2 5 H18 M5 10 H15 M8 15 H12"/>` |
| Close | `.icon-close` | `0 0 20 20` | `<path d="M3 3 L17 17 M17 3 L3 17"/>` |
| Play | `.icon-play` | `0 0 24 24` | `<path d="M8 5 L19 12 L8 19 Z" fill="currentColor" stroke="none"/>` |
| External | `.icon-external` | `0 0 12 12` | `<path d="M4 1 H11 V8 M11 1 L1 11"/>` |
| Social square (×3) | `.icon-social` | `0 0 16 16` | `<rect x="1" y="1" width="14" height="14"/>` — the network is named by the text label beside it; never draw a brand glyph |

- **Burger (CSS):** `.burger` 60×60 tile; three `<i>` bars, each 18×1px `background: var(--text-primary)`, `position: absolute; left: 21px;` at `top: 23px / 29px / 35px`. Open state (`.burger[aria-expanded="true"]`): bar 1 `transform: translateY(6px) rotate(45deg)`, bar 2 `opacity: 0`, bar 3 `transform: translateY(-6px) rotate(-45deg)`; transition `transform var(--dur-500) var(--ease-fwa) var(--delay-350), opacity var(--dur-200) linear` (timing observed on `.close-icon`).
- **Ribbon (CSS):** see Components → Award ribbon. The original's 28 ribbon PNGs (7 award types × 4 corners, plus 73×73 small variants) become one CSS component with two colour variants in the build.

---

## Design Tokens

```css
:root {
  /* ---------- color: surfaces ---------- */
  --bg-base: #ECECEC;
  --bg-card: #FFFFFF;
  --bg-input-edge: #F7F7F7;
  --bg-panel: #343333;
  --bg-panel-bar: #282828;
  --bg-dark-tile: #404040;
  --bg-veil: rgba(63, 63, 63, 0.9);
  --bg-video: rgba(33, 33, 33, 0.97);
  --pattern-base: #E4E4E4;
  --pattern-dot: #D2D2D2;             /* (spec) */

  /* ---------- color: text ---------- */
  --text-primary: #404040;
  --text-secondary: #6B6B6B;          /* (spec) a11y replacement for #9A9A9A */
  --text-secondary-orig: #9A9A9A;     /* observed; strokes and disabled borders only */
  --text-muted: #8E8E8E;              /* observed; disabled text only */
  --text-day: #7A7A7A;                /* (spec) day stamp on #E4E4E4 */
  --text-invert: #FFFFFF;
  --text-invert-dim: #B5B5B5;         /* (spec) */

  /* ---------- color: accents ---------- */
  --accent-fotd: #DC4333;
  --accent-fotd-ribbon: #D43F30;      /* (spec) ribbon band, 4.61:1 with white */
  --accent-fotm: #FEC917;
  --accent-success: #44B75D;
  --accent-success-glow: rgba(68, 183, 93, 0.85);
  --accent-social: rgba(59, 89, 152, 0.45);

  /* ---------- color: lines + focus ---------- */
  --border: #ECECEC;
  --border-scorecard: #E7E7E7;
  --border-checkbox: #D6D6D6;
  --border-panel: #282828;
  --focus: #404040;                   /* (spec) */
  --focus-invert: #FFFFFF;            /* (spec) */
  --hairline: 1px solid #ECECEC;
  --hairline-score: 1px solid #E7E7E7;
  --hairline-panel: 1px solid #282828;

  /* ---------- pattern (one dark pixel per 2×2 tile) ---------- */
  --pixel-pattern: conic-gradient(#D2D2D2 0 25%, #E4E4E4 0 100%) 0 0 / 2px 2px;

  /* ---------- type: families ---------- */
  --font-sans: "Barlow", "Helvetica Neue", Arial, sans-serif;
  --font-cond: "Barlow Condensed", "Arial Narrow", "Helvetica Neue", sans-serif;

  /* ---------- type: sizes (desktop values; redefined in @media) ---------- */
  --fs-day: 150px;
  --lh-day: 130px;
  --fs-tail: 26px;
  --fs-hero-title: 35px;
  --fs-score: 48px;
  --fs-heading: 28px;
  --fs-case-title: 19px;
  --fs-date-day: 20px;
  --fs-body: 15px;
  --lh-body: 19px;
  --fs-small: 13px;
  --fs-micro: 12px;
  --fs-label: 15px;
  --fs-score-sm: 18px;
  --fs-button: 15px;
  --fs-ribbon: 11px;
  --fs-wordmark: 20px;

  /* ---------- space ---------- */
  --sp-5: 5px;
  --sp-10: 10px;
  --sp-12: 12px;
  --sp-15: 15px;
  --sp-20: 20px;
  --sp-25: 25px;
  --sp-30: 30px;
  --sp-40: 40px;
  --sp-60: 60px;
  --sp-120: 120px;

  /* ---------- layout ---------- */
  --container: 1366px;
  --header-h: 61px;
  --footer-h: 60px;
  --hero-min-h: 700px;
  --hero-date-h: 201px;
  --hero-meta-h: 137px;
  --case-media-h: 311px;
  --case-score-w: 97px;
  --ribbon-lg: 118px;
  --ribbon-sm: 73px;
  --button-h: 40px;
  --button-min-w: 145px;
  --button-go-min-w: 130px;
  --tile: 60px;

  /* ---------- radius + shadow ---------- */
  --radius-0: 0;
  --radius-1: 1px;
  --radius-4: 4px 4px 0 0;
  --radius-round: 50%;
  --shadow-none: none;

  /* ---------- motion ---------- */
  --ease-fwa: cubic-bezier(0.19, 1, 0.22, 1);          /* ≈ easeOutExpo, 1064 hits */
  --ease-quint-out: cubic-bezier(0.23, 1, 0.32, 1);    /* ≈ easeOutQuint, 238 hits */
  --ease-menu: cubic-bezier(0.86, 0, 0.07, 1);         /* ≈ easeInOutQuint, menu */
  --ease-in-circ: cubic-bezier(0.6, 0.04, 0.98, 0.335);/* arrow keyframes, first half */
  --ease-sine: cubic-bezier(0.47, 0, 0.745, 0.715);
  --ease-plain-out: ease-out;
  --dur-200: 200ms;
  --dur-350: 350ms;
  --dur-400: 400ms;
  --dur-500: 500ms;
  --dur-600: 600ms;
  --dur-650: 650ms;
  --dur-700: 700ms;
  --dur-1000: 1000ms;
  --delay-100: 100ms;
  --delay-200: 200ms;
  --delay-350: 350ms;
  --delay-500: 500ms;
  --slider-interval: 4000ms;          /* JS reads this via getComputedStyle */

  /* ---------- layers ---------- */
  --z-base: 1;
  --z-ribbon: 2;
  --z-veil: 3;
  --z-footer: 121;
  --z-panel: 200;
  --z-toaster: 205;
  --z-header: 210;
  --z-tooltip: 220;
  --z-video: 300;
  --z-cookie: 9999;
  --z-skip: 10000;

  /* ---------- breakpoints (desktop-first; cannot be used inside @media) ----------
     xl  default (≥ 1440)        container 1366px
     lg  (max-width: 1439px)     container 1128px
     md  (max-width: 1199px)     container 960px
     sm  (max-width: 999px)      container 708px
     xs  (max-width: 719px)      container 540px
     xxs (max-width: 567px)      container 316px
  */
}
```

Token overrides per breakpoint (the build MUST paste these exactly, after the base styles and before the section-level media rules):

```css
@media (max-width: 1439px) { :root { --container: 1128px; } }
@media (max-width: 1199px) { :root { --container: 960px; --fs-hero-title: 32px; } }
@media (max-width: 999px)  { :root { --container: 708px; --fs-day: 80px; --lh-day: 65px; --fs-tail: 20px;
                                      --fs-hero-title: 28px; --fs-score: 40px; --fs-heading: 24px;
                                      --hero-min-h: 0px; --hero-date-h: auto; --hero-meta-h: auto; } }
@media (max-width: 719px)  { :root { --container: 540px; --fs-case-title: 17px; --case-score-w: 80px; } }
@media (max-width: 567px)  { :root { --container: 316px; --fs-day: 50px; --lh-day: 40px; --fs-tail: 16px;
                                      --fs-hero-title: 24px; --fs-score: 36px; --fs-heading: 22px;
                                      --case-score-w: 70px; --case-media-h: 220px; } }
```

---

## Layout & Grid

- **Max content width:** fixed containers, not fluid. `.app-container { width: var(--container); max-width: calc(100% - 4px); margin-left: auto; margin-right: auto; }` — the `max-width` guard is (spec) so a 320px viewport never scrolls sideways.
- **Page gutter:** whatever is left over: `(viewport − container) / 2`. At 1440 → 37px; 1280 → 76px; 1024 → 32px; 768 → 30px; 600 → 30px; 375 → 29.5px; 320 → 2px.
- **Grid (observed):** a float-based 14-column grid (`.span1`…`.span14`, `.push1`…`.push14`, with `-mobile/-tablet/-desktop` variants, `[class^=span]{float:left}`). `span1` ≈ container ÷ 14 (97px at 1366, 80px at 1128, 68px at 960, 50px at 708, 38px at 540, 22px at 316). Cells have no gutter; the gaps are 1px hairlines.
- **Grid (build, spec):** CSS grid, not floats. Every row that splits horizontally uses `display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: 1px; background: var(--border);` and its children use `grid-column: span N` with `background: var(--bg-card)`. The 1px `gap` over the `--border` background *is* the hairline.

| Breakpoint | Container | `span1` | Hero split | Timeline |
| --- | --- | --- | --- | --- |
| xl ≥ 1440 | 1366px | ≈ 97px | details 5 / art 9 | 2 cells × span 7 |
| lg 1200–1439 | 1128px | ≈ 80px | 5 / 9 | 2 × 7 |
| md 1000–1199 | 960px | ≈ 68px | 5 / 9 | 2 × 7 |
| sm 720–999 | 708px | ≈ 50px | stacked: details, then art | 2 × 7 |
| xs 568–719 | 540px | ≈ 38px | stacked | 1 × 14 |
| xxs ≤ 567 | 316px | ≈ 22px | stacked | 1 × 14 |

- **Breakpoints:** desktop-first. Media query strings, exactly: `(max-width: 1439px)`, `(max-width: 1199px)`, `(max-width: 999px)`, `(max-width: 719px)`, `(max-width: 567px)`. The build MUST be desktop-first (base styles = xl) and MUST NOT add other width breakpoints. One extra non-width query is allowed: `(hover: none)` for touch fallbacks.
- **Vertical rhythm:** no baseline grid. Fixed heights carry the rhythm: header 61px, hero ≥ 700px (201px date block + text + 137px meta block), chevron strip 61px, timeline media 311px, footer 60px.

Page flow, top to bottom: `#skip` link → fixed `#site-header` (61px) → hidden overlays `#globalnav`, `#filters`, `#search` (slide down from under the header) → `<main id="main">` containing `#hero` (award of the day) → `#hero-down` chevron strip → `#timeline` (two-up case cells) → `#load-more` trigger tile → `#site-footer` → fixed `#cookie` bar → hidden `#toaster` and `#video-modal`.

---

## Page Blueprint

### 1. Skip link (`#skip`)

- **Purpose:** keyboard bypass to `#main` (the original has none; the build adds it).
- **Box:** `position: absolute; left: var(--sp-10); top: -100px;` on `:focus` `top: var(--sp-10)`; `z-index: var(--z-skip)`; background `--bg-dark-tile`; text `--text-invert` 13px 400; padding `var(--sp-10) var(--sp-15)`; radius `--radius-0`.
- **Contents:** `<a id="skip" class="skip-link" href="#main">` text `skip.label`.
- **Motion:** none (instant).

### 2. Header (`#site-header`, `.header-main`)

- **Purpose:** permanent frame with menu, wordmark, filters, search and a rotating sponsor banner.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; height: var(--header-h)` (61px); `background: var(--bg-base)`; `z-index: var(--z-header)`; `transform: translateZ(0)` (observed compositing hack). The inner `.app-container.header-main__grid` has `border: var(--hairline); border-top: 0; height: var(--header-h);` and is the 14-column grid with `gap: 1px; background: var(--border)`; its tiles are 60px tall, so 60px + 1px bottom hairline = 61px.
- **Grid placement:**
  - xl–md: `.header-main__logo-area` span 2 · `.header-main__search-area` span 8 · `.header-main__promo-area` span 4 (observed 8/14 and 4/14 for search and promo).
  - sm (≤ 999): logo-area span 4 · search-area span 10 · promo-area `display: none` (spec).
  - xs/xxs (≤ 719): the grid becomes `grid-template-columns: 60px 1fr 60px 60px` — burger | wordmark | filter | search (spec); the logo-area and search-area use `display: contents` so their buttons become grid items; the filter label text is visually hidden, icon only.
- **Contents (DOM order):**
  1. `.header-main__logo-area` (white tile, `display: flex; align-items: stretch`):
     - `<button class="burger" aria-controls="globalnav" aria-expanded="false">` 60×60, `border-right: var(--hairline)`, three `<i>` bars (see Iconography). `aria-label` from `header.menu_open` / `header.menu_close`.
     - `<a class="wordmark" href="#main">` text `brand.wordmark`, `--font-sans` 700, `var(--fs-wordmark)` (20px), tracking `-0.01em`, `--text-primary`, `padding-left: var(--sp-20)`, `line-height: var(--tile)`. Observed logo: a 67×20 image at `background-position: 20px 50%` in an 87px link — the text wordmark sits at the same 20px inset.
  2. `.header-main__search-area` (white tile, `display: grid; grid-template-columns: auto 1fr; align-items: center`):
     - `<button class="filter-toggle" aria-controls="filters" aria-expanded="false">` height 60px, padding `0 var(--sp-20)`, `border-right: var(--hairline)`, `display: flex; gap: var(--sp-10); align-items: center`; `.icon-filter` + label `header.filters` in label role, `--text-primary`; when filters are applied a 6×6 `--accent-fotd` square `.filter-toggle__count` appears after the label.
     - `<button class="search-toggle" aria-controls="search" aria-expanded="false">` 60×60, `justify-self: center`, `.icon-search` 20×20 `--text-primary`; `aria-label` `header.search`.
  3. `.header-main__promo-area` (white tile, `position: relative; overflow: hidden`):
     - `<div class="slider" aria-roledescription="carousel" aria-label="…">` (label `promo.label`) holding 5 `.slider-slide` elements, each `position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: var(--sp-10); opacity: 0; transition: opacity var(--dur-400) var(--ease-plain-out)`; `.slider-slide.is-active { opacity: 1 }`. Each slide: a 10×10 `--text-primary` square + text `promo.1`…`promo.5` in `--font-cond` 400 15px uppercase, tracking `0.12em`. Observed banner aspect 778×120 (6.48:1) fits the 60px tile at ≈ 390px wide.
- **Decoration:** hairlines only. When `html.is-scrolled`, the bottom hairline changes colour to `--border-checkbox` (`#D6D6D6`, spec value; property and timing `border-color var(--dur-1000) var(--ease-quint-out)` observed).
- **Motion:** promo crossfade every 4000ms; burger morph. The observed logo-area `width` transition (`var(--dur-350) var(--ease-quint-out) var(--dur-650)`) is not reproduced: the build's logo area is grid-placed and MUST NOT change width.
- **Responsive:** see grid placement. Wordmark stays 20px at all widths.

### 3. Menu (`#globalnav`, `.globalnav`)

- **Purpose:** dark panel with primary links and a sidebar (featured case + jobs list).
- **Box:** `position: fixed; top: var(--header-h); left: 0; right: 0; max-height: calc(100vh - var(--header-h)); overflow-y: auto; background: var(--bg-panel); z-index: var(--z-panel); transform: translate3d(0, calc(-100% - var(--header-h)), 0); visibility: hidden; transition: transform var(--dur-1000) var(--ease-menu), visibility 0s linear var(--dur-1000);` Open (`.globalnav.is-open`): `transform: translate3d(0, 0, 0); visibility: visible; transition: transform var(--dur-1000) var(--ease-menu), visibility 0s;`
- **Grid placement (inside `.app-container.globalnav__grid`, 14 columns, `gap: 0`):**
  - xl–sm: `.globalnav__bar` span 14 (40px tall, `--bg-panel-bar`); `.mainmenu` span 9; `.globalnav-sidebar` span 5 with `border-left: var(--hairline-panel)`; `.globalnav__foot` span 14 (60px, `border-top: var(--hairline-panel)`).
  - xs/xxs: every child span 14, stacked: bar, links (one column), sidebar (`border-left: 0; border-top: var(--hairline-panel)`), foot.
- **Contents:**
  1. `.globalnav__bar` — label role 13px, `--text-invert-dim`, padding `0 var(--sp-30)`, `line-height: 40px`, text `nav.bar`.
  2. `<nav class="mainmenu" aria-label="Primary">` → `<ul class="mainmenu__list">` with 6 `<li><a class="mainmenu__link" href="#">` items `nav.1`…`nav.6` in menu-link role, `--text-invert`, `display: block; padding: var(--sp-15) var(--sp-30); border-bottom: var(--hairline-panel)`. Two columns via `columns: 2; column-gap: 0` (xl–sm); one column ≤ 719. Each `<li>` has `break-inside: avoid`.
  3. `<aside class="globalnav-sidebar" aria-label="…">` (label `nav.sidebar_label`), padding `var(--sp-30)`:
     - `<h2 class="sidebar__heading">` `nav.featured_heading`, label role, `--text-invert-dim`, margin-bottom `var(--sp-15)`.
     - `<a class="sidebar__feature" href="#">`: art block `aspect-ratio: 16 / 10` (recipe `art.sidebar`), then title `nav.featured_title` (19px 400 `--text-invert`, margin-top `var(--sp-10)`), studio `nav.featured_studio` (label role `--text-invert-dim`).
     - `<h2 class="sidebar__heading">` `nav.jobs_heading`, margin-top `var(--sp-30)`.
     - `<ul class="sidebar__jobs">` 3 rows `nav.job.1..3`, each `<a>`: role (15px 300 `--text-invert`) on line 1, company · city (13px 300 `--text-invert-dim`) on line 2; row padding `var(--sp-10) 0`; `border-bottom: var(--hairline-panel)`.
  4. `.globalnav__foot` (60px, `display: flex; justify-content: space-between; align-items: center; padding: 0 var(--sp-30)`): left `<a class="button button--invert">` `nav.submit`; right `<a class="globalnav__signin">` `nav.signin` (15px 300 `--text-invert`, underline on hover).
- **Motion:** panel slide 1000ms `--ease-menu`; `menu-links-in` stagger (see JS-driven animations); burger morph.
- **Responsive:** stacks at ≤ 719; the panel scrolls internally.

### 4. Filter panel (`#filters`, `.multiselect`)

- **Purpose:** award / editorial / project-type / date filters (UI only in the sample).
- **Box:** `position: fixed; top: var(--header-h); left: 0; right: 0; max-height: calc(100vh - var(--header-h)); overflow-y: auto; background: var(--bg-card); border-bottom: var(--hairline); z-index: var(--z-panel); transform: translate3d(0, -100%, 0); visibility: hidden; transition: transform var(--dur-350) var(--ease-quint-out), visibility 0s linear var(--dur-350);` Open (`.is-open`): `transform: none; visibility: visible; transition-delay: 0s`.
- **Grid placement:** `form.app-container.multiselect__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--sp-40); padding: var(--sp-40) var(--sp-30); }` → `repeat(2, …)` at ≤ 999 → `1fr` at ≤ 567.
- **Contents:** four `<fieldset class="multiselect__group">` (no border, no padding), each with a `<legend>` (label role, `--text-secondary`, margin-bottom `var(--sp-15)`) and options stacked with `gap: var(--sp-10)`:
  - Group 1 legend `filters.awards` — 5 checkboxes `filters.awards.1..5`.
  - Group 2 legend `filters.editorial` — 4 checkboxes `filters.editorial.1..4`.
  - Group 3 legend `filters.types` — 4 checkboxes `filters.types.1..4`.
  - Group 4 legend `filters.date` — `<ul class="multiselect__dates">`: `max-height: 220px; overflow-y: auto; border: var(--hairline); border-radius: var(--radius-4); list-style: none; padding: 0;` 24 month rows (spec; the original lists ≈ 305 months from January 2001) generated by JS from `filters.date_format`, newest first, each a checkbox row with `padding: var(--sp-5) var(--sp-10)` and `background: var(--bg-input-edge)` on hover.
  - `.multiselect__actions` spanning all columns (`grid-column: 1 / -1; display: flex; justify-content: flex-end; gap: var(--sp-10); border-top: var(--hairline); padding-top: var(--sp-20)`): `<button type="reset" class="button">` `filters.clear` and `<button type="submit" class="button button--go">` `filters.apply`; after apply, a status line `.multiselect__status` (13px `--text-secondary`, a 6px `--accent-success` dot with `box-shadow: 0 0 0 3px var(--accent-success-glow)` — the only allowed box-shadow, used as a ring, spec) reads `filters.applied`.
- **Checkbox:** see Components → Custom checkbox.
- **Motion:** slide 350ms `--ease-quint-out` (observed).
- **Responsive:** 4 → 2 → 1 columns as above.

### 5. Search panel (`#search`, `.search-page`)

- **Purpose:** full-width search field (UI only).
- **Box:** `position: fixed; top: var(--header-h); left: 0; right: 0; background: var(--bg-card); border-bottom: var(--hairline); z-index: var(--z-panel); transform: translate3d(0, -100%, 0); visibility: hidden; transition: transform var(--dur-1000) var(--ease-quint-out) var(--delay-100), visibility 0s linear 1100ms;` Open (`.is-open`): `transform: none; visibility: visible; transition: transform var(--dur-1000) var(--ease-quint-out) var(--delay-100), visibility 0s;` (timing observed).
- **Contents (inside `.app-container`):**
  1. `.search-page__head` (`display: flex; justify-content: space-between; align-items: flex-end; padding: var(--sp-120) var(--sp-30) var(--sp-30);` — 120px observed; (spec) `var(--sp-60)` at ≤ 719): `<h2>` `search.heading` in panel-heading role `--text-primary`; `<button class="close-x" aria-label="…">` 60×60 with `.icon-close` (`search.close`).
  2. `<form class="search-page__form" role="search">` → `<label class="visually-hidden" for="search-input">` (`search.label`) + `<input id="search-input" type="search" class="search-page__input" autocomplete="off">`: `width: 100%; height: 80px` (observed); `border: 0; border-top: var(--hairline); border-right: 1px solid var(--bg-input-edge); border-radius: var(--radius-0); padding: 0 var(--sp-30); background: var(--bg-card);` font panel-heading role `--text-primary`; placeholder `search.placeholder` in `--text-secondary`.
  3. `<p class="search-page__result-head" aria-live="polite">` label role `--text-secondary`, padding `var(--sp-20) var(--sp-30)`, `border-top: var(--hairline)`; default text `search.hint`; while typing it shows `search.result_count` with the number of matching case titles from the JS data.
- **Motion:** slide 1000ms `--ease-quint-out` after 100ms.

### 6. Hero — award of the day (`#hero`, `.timeline-hero`)

- **Purpose:** the day's winning case, the visual anchor of the page.
- **Box:** inside `.app-container`; `margin-top: calc(var(--header-h) + var(--sp-20))`; `display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: 1px; background: var(--border); border: var(--hairline); min-height: var(--hero-min-h); position: relative;`.
- **Grid placement:**
  - xl–md (≥ 1000): `.timeline-hero__details` `grid-column: 1 / span 5`; `.timeline-hero__art` `grid-column: 6 / span 9`. Both stretch to the hero's full height (≥ 700px).
  - sm, xs, xxs (≤ 999): both `grid-column: 1 / -1`; details in row 1, art in row 2 with `aspect-ratio: 1169 / 747` (observed slide size).
- **Contents — `.timeline-hero__details`** (`background: var(--bg-card); display: grid; grid-template-rows: var(--hero-date-h) 1fr var(--hero-meta-h);`):
  1. `.timeline-hero__date` (row 1; observed height 201px at ≥ 1000; padding `var(--sp-30) var(--sp-30) 0`; `display: flex; align-items: flex-end; gap: var(--sp-5)`):
     - `<span class="pixel-text pixel-text--day" aria-hidden="true">` → `<span class="pixel-text__text">` `hero.day` (2 digits) — day-stamp role, `--text-day`, tile padding `var(--sp-10) var(--sp-12) 0`.
     - `<span class="pixel-text pixel-text--tail" aria-hidden="true">` → `<span class="pixel-text__text">` `hero.month` — month-tile role, `--text-primary`, tile padding `var(--sp-5) var(--sp-10)`, bottom-aligned with the day tile.
     - `<span class="visually-hidden">` `hero.date_sr` (full date for screen readers).
     - Resolved contradiction: v1 lists both a 26px "day tail" (`.pixel-text:last-child`) and a 15px condensed uppercase "month" (`.timeline-hero__details-award--month`). The build puts the month name in the 26px tail tile (as written, not uppercase) and uses the 15px condensed uppercase style for the category line below.
  2. `.timeline-hero__text` (row 2; padding `var(--sp-25) var(--sp-30) var(--sp-30)`):
     - `<p class="timeline-hero__category">` `hero.category`, label role, `--text-secondary`, margin `0 0 var(--sp-10)`.
     - `<h1 class="timeline-hero__title" id="hero-title">` `hero.title`, display role, `--text-primary`, margin `0 0 var(--sp-15)`, `max-width: 14em`, left-aligned.
     - `<p class="timeline-hero__excerpt">` `hero.excerpt`, body role, `--text-secondary`, `max-height: 152px` (observed) with `overflow: hidden`, `max-width: 34em`.
  3. `.timeline-hero__meta` (row 3; observed height 137px at ≥ 1000; `border-top: var(--hairline); display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr var(--button-h);`):
     - `.scorecard` (`grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr;`) → two `<div class="scorecard__cell" tabindex="0" aria-describedby="tip-…">`, the first with `border-right: var(--hairline)`. Each: label (`hero.score_label` / `hero.days_label`; label role, `--text-secondary`, margin-bottom `var(--sp-5)`), number (`hero.score` / `hero.days`; score-number role, `--text-primary`, tabular). Padding `var(--sp-15) var(--sp-30)`; `position: relative`. Each holds a `.tooltip` (`hero.tip_score`, `hero.tip_days`).
     - `.timeline-hero__credit` (row 2, col 1; `border-top: var(--hairline); display: flex; align-items: center; justify-content: space-between; padding: 0 var(--sp-15) 0 var(--sp-30); height: var(--button-h)`): studio `hero.studio` (studio role, `--text-secondary`, ellipsis on overflow) + `<button class="button button--text" aria-expanded="false" aria-controls="hero-credits">` `hero.credits`. Pressing it reveals `<p id="hero-credits" hidden>` (`hero.credits_list`, 13px `--text-secondary`) as an absolutely positioned white strip below the meta row (`top: 100%; left: 0; right: 0; padding: var(--sp-10) var(--sp-30); border: var(--hairline); z-index: var(--z-ribbon)`).
     - `.timeline-hero__more` (row 2, col 2; `border-top: var(--hairline); border-left: var(--hairline)`): `<a class="button button--go">` `hero.go`, `width: 100%; height: var(--button-h)`.
     - The scorecard MUST contain exactly two stat cells.
- **Contents — `.timeline-hero__art`** (`position: relative; overflow: hidden; background: var(--bg-dark-tile)`):
  - `.case-art.case-art--hero` fills the cell (`position: absolute; inset: 0`) with recipe `art.hero` (see Substitution plan); `role="img"`, `aria-label` `hero.art_alt`.
  - `.pixel-overlay` over the art: `position: absolute; inset: 0; background: radial-gradient(rgba(0, 0, 0, 0.18) 0.6px, transparent 0.8px) 0 0 / 3px 3px; mix-blend-mode: multiply; pointer-events: none;` (stand-in for the observed `pixel-pattern--dark` overlay).
  - `.ribbon.ribbon--lg.ribbon--fotd` at top-left (`top: 0; left: 0`), `z-index: var(--z-ribbon); pointer-events: none;` label `ribbon.fotd`.
  - `<button class="play" aria-label="…">` (label `hero.play`) centred (`position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%)`), 64×64, `border-radius: var(--radius-round)`, `background: rgba(255, 255, 255, 0.92)`, `border: 0`, `.icon-play` 24px `--text-primary`. Opens `#video-modal`.
- **Decoration:** hairline frame; dotted overlay on the art; ribbon.
- **Motion:** `page-enter` on `<main>` at load (see JS-driven animations). `.play` scales 1 → 1.06 on hover over `var(--dur-400) var(--ease-fwa)` (spec). No other hover motion in the hero.
- **Responsive:** ≤ 999: details first, art second (DOM order); `--hero-date-h` and `--hero-meta-h` become `auto`; date block `padding-top: var(--sp-25)`. ≤ 567: ribbon switches to `.ribbon--sm` size (73px); scorecard cells padding `var(--sp-15)`; credit and Go cells stack (`.timeline-hero__meta { grid-template-columns: 1fr; }`, `.timeline-hero__more { border-left: 0; }`); title `max-width: none`.

### 7. Chevron strip (`#hero-down`, `.hero-down`)

- **Purpose:** cue to scroll from hero to timeline.
- **Box:** inside `.app-container`; height 61px; `background: var(--bg-card); border: var(--hairline); border-top: 0; display: grid; place-items: center; overflow: hidden; position: relative;`.
- **Contents:** `<a class="hero-down__link" href="#timeline" aria-label="…">` (label `hero.down`), 61×61, `display: grid; place-items: center;` → `<span class="hero-down__arrow" aria-hidden="true">`: 14×14, `border-right: 2px solid var(--text-secondary); border-bottom: 2px solid var(--text-secondary); transform: rotate(45deg); margin-top: -6px;`. The observed element is a 30×30 rotated square with a `2px solid #ECECEC` stroke; that stroke is invisible on white, so the build uses `--text-secondary` (spec).
- **Motion:** `arrow-to-bottom-to-center` runs once (1000ms) the first time `scrollY > 10` (see Behavior); on hover the arrow wrapper moves `translateY(3px)` over `var(--dur-400) var(--ease-fwa)` (spec).
- **Responsive:** unchanged.

### 8. Timeline (`#timeline`, `.timeline`)

- **Purpose:** newest-first archive of recent cases.
- **Box:** inside `.app-container`; `margin-top: var(--sp-20)` (spec); `<h2 class="visually-hidden">` `timeline.heading`; `<ol class="timeline__list">` with `display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: 1px; background: var(--border); border: var(--hairline); list-style: none; margin: 0; padding: 0;`.
- **Grid placement:** each `<li class="timeline__item">` is `grid-column: span 7` at ≥ 720 and `span 14` at ≤ 719. Visual order: left-to-right, top-to-bottom, newest first (spec — the original floats cells right; the build does not reproduce float order).
- **Contents:** 8 `.case` cells on load (`case.1`…`case.8` in the copy deck), each built as Components → Timeline case. Cases 1 and 5 carry a small FOTD ribbon; case 3 carries a small FOTM ribbon; the rest have none.
- **Decoration:** hairlines only.
- **Motion:** `case-in` reveal as each cell enters the viewport; case hover veil.
- **Responsive:** one column ≤ 719; scorecard column width follows `--case-score-w` (97 → 80 → 70 px).

### 9. Load-more tile (`#load-more`, `.infinitescroll-trigger`)

- **Purpose:** appends older cases; observed as a pixel-pattern tile that triggers infinite scroll.
- **Box:** inside `.app-container`; height 120px (spec); `background: var(--pixel-pattern); border: var(--hairline); border-top: 0; display: grid; place-items: center; align-content: center; gap: var(--sp-10);`.
- **Contents:** `<button class="button load-more__button" type="button">` `timeline.load_more` (white button on the pattern); `<svg class="spinner" viewBox="0 0 50 50" width="40" height="40" hidden>` (circle `r="20"`, `fill: none; stroke: var(--text-primary); stroke-width: 2`) shown instead of the button during a 600ms fake load; `<p class="load-more__status" role="status" aria-live="polite">` (13px `--text-secondary`, `background: var(--bg-card); padding: 2px var(--sp-5)`, empty by default) shows `timeline.loading` while loading and `timeline.end` when the data array is exhausted (then the button is removed).
- **Motion:** `spinnerRotate` + `pathDash`; appended cells use `case-in`.
- **Responsive:** height 100px at ≤ 567 (spec).

### 10. Footer (`#site-footer`, `.footer-container`)

- **Purpose:** wordmark, social links and legal links.
- **Box:** `background: var(--bg-card); border-top: var(--hairline); min-height: var(--footer-h); position: relative; z-index: var(--z-footer); margin-top: var(--sp-60);` inner `.app-container.footer__grid` is a 14-column grid with `align-items: center; min-height: var(--footer-h); gap: 0`.
- **Grid placement:** xl–sm: `.footer__brand` span 4 · `.footer__social` span 4 · `.footer__nav` span 6 (`justify-self: end`). xs/xxs: all `grid-column: 1 / -1`, stacked, left-aligned, each with `padding: var(--sp-15) var(--sp-20)` and `border-top: var(--hairline)` (except the first).
- **Contents:**
  1. `.footer__brand` (`padding-left: var(--sp-20); display: flex; align-items: baseline; gap: var(--sp-10)`): wordmark `brand.wordmark` (16px 700 `--text-primary`) + `<small class="footer__copy">` `footer.copyright` (micro role, `--text-secondary`).
  2. `<ul class="footer__social">` (`display: flex; gap: var(--sp-20)`): 3 links `footer.social.1..3`, each `.icon-social` 16px (`--text-secondary` stroke) + text label (label role 13px, `--text-secondary`). Hover: the square gets `fill: var(--accent-social)` and the label `--text-primary`.
  3. `<nav class="footer__nav" aria-label="…">` (label `footer.nav_label`) → `<ul>` (`display: flex; gap: var(--sp-20); padding-right: var(--sp-20)`) with 4 links `footer.nav.1..4`, 13px 300 `--text-secondary`.
- **Motion:** link `color` transitions `var(--dur-700) var(--ease-fwa)` to `--text-primary` on hover (observed nav-link timing reused).
- **Responsive:** stacked ≤ 719; social and nav lists wrap (`flex-wrap: wrap; row-gap: var(--sp-10)`).

### 11. Cookie bar (`#cookie`, `.cookie-notice`)

- **Purpose:** one-time storage notice.
- **Box:** `position: fixed; left: 0; right: 0; bottom: 0; background: var(--bg-dark-tile); color: var(--text-invert); z-index: var(--z-cookie); display: flex; align-items: center; justify-content: center; gap: var(--sp-20); padding: var(--sp-12) var(--sp-20); min-height: 50px; transform: translateY(100%); transition: transform var(--dur-200) var(--ease-plain-out);` Visible (`.is-visible`): `transform: translateY(0)` (observed 200ms ease-out).
- **Contents:** `<p>` `cookie.text` (13px 300) + `<button class="button button--outline-invert">` `cookie.accept`.
- **Rules:** the element starts with the `hidden` attribute. JS shows it only if `localStorage.getItem('fwa-sample-notice') !== '1'`. While visible, `document.body.style.paddingBottom` equals the bar's `offsetHeight` so the footer is never covered; it is reset to `0` on dismiss.
- **Responsive:** ≤ 567: `flex-direction: column; text-align: center;` button `width: 100%`.

### 12. Error toaster (`#toaster`, `.error-toaster`)

- **Purpose:** transient error line under the header. In the sample it is only shown if the load-more data step throws (never in normal use).
- **Box:** `position: fixed; top: var(--header-h); left: 0; right: 0; height: 50px; background: var(--bg-dark-tile); color: var(--text-invert); z-index: var(--z-toaster); display: grid; place-items: center; transform: translate3d(0, -100%, 0); visibility: hidden; transition: transform var(--dur-500) var(--ease-fwa) var(--delay-200), visibility 0s linear 700ms;` Shown (`.is-visible`): `transform: none; visibility: visible; transition-delay: var(--delay-200), 0s;` (timing observed).
- **Contents:** `<p role="alert">` `toaster.text` (15px 300), auto-hides after 4000ms.
- **Rule:** MUST be hidden at load and during normal use (the cheap build showed it on load, covering the top of the hero).

### 13. Video modal (`#video-modal`, `.youtube-overlay`)

- **Purpose:** plays the case walkthrough (sample: placeholder panel only, no iframe).
- **Box:** `position: fixed; inset: 0; background: var(--bg-video); z-index: var(--z-video); display: grid; place-items: center; opacity: 0; visibility: hidden; transition: opacity var(--dur-1000) var(--ease-fwa), visibility 0s linear var(--dur-1000);` Open (`.is-open`): `opacity: 1; visibility: visible; transition: opacity var(--dur-1000) var(--ease-fwa), visibility 0s;` (observed 1s).
- **Contents:** `<div class="video-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="video-title">` → `<h2 id="video-title" class="visually-hidden">` `video.title`; `.video-modal__frame` (`width: min(90vw, 1024px); aspect-ratio: 16 / 9;` recipe `art.video`; `display: grid; place-items: center`) with `<p class="video-modal__label">` `video.placeholder` (15px 300 `--text-invert`). `<button class="close-x close-x--invert">` fixed at `top: 0; right: 0`, 60×60, white icon, `aria-label` `video.close`.

### DOM skeleton

```html
<body class="is-preload">
  <a id="skip" class="skip-link" href="#main"></a>
  <header id="site-header" class="header-main">
    <div class="app-container header-main__grid">
      <div class="header-main__logo-area">
        <button class="burger" type="button" aria-controls="globalnav" aria-expanded="false"><i></i><i></i><i></i></button>
        <a class="wordmark" href="#main"></a>
      </div>
      <div class="header-main__search-area">
        <button class="filter-toggle" type="button" aria-controls="filters" aria-expanded="false">
          <svg class="icon icon-filter"></svg><span class="filter-toggle__label"></span><span class="filter-toggle__count" hidden></span>
        </button>
        <button class="search-toggle" type="button" aria-controls="search" aria-expanded="false"><svg class="icon icon-search"></svg></button>
      </div>
      <div class="header-main__promo-area">
        <div class="slider" aria-roledescription="carousel">
          <div class="slider-slide is-active"><span class="slider-slide__mark"></span><span class="slider-slide__name"></span></div> <!-- ×5 -->
        </div>
      </div>
    </div>
  </header>

  <div id="globalnav" class="globalnav" aria-hidden="true">
    <div class="app-container globalnav__grid">
      <p class="globalnav__bar"></p>
      <nav class="mainmenu" aria-label="Primary"><ul class="mainmenu__list"><li><a class="mainmenu__link" href="#"></a></li><!-- ×6 --></ul></nav>
      <aside class="globalnav-sidebar">
        <h2 class="sidebar__heading"></h2>
        <a class="sidebar__feature" href="#"><span class="case-art case-art--sidebar"></span><span class="sidebar__title"></span><span class="sidebar__studio"></span></a>
        <h2 class="sidebar__heading"></h2>
        <ul class="sidebar__jobs"><li><a href="#"><span class="job__role"></span><span class="job__meta"></span></a></li><!-- ×3 --></ul>
      </aside>
      <div class="globalnav__foot"><a class="button button--invert" href="#"></a><a class="globalnav__signin" href="#"></a></div>
    </div>
  </div>

  <div id="filters" class="multiselect" aria-hidden="true">
    <form class="app-container multiselect__grid">
      <fieldset class="multiselect__group"><legend></legend><label class="checkbox"><input type="checkbox"><span class="checkbox__box"></span><span class="checkbox__label"></span></label><!-- ×n --></fieldset><!-- ×3 -->
      <fieldset class="multiselect__group multiselect__group--date"><legend></legend><ul class="multiselect__dates"></ul></fieldset>
      <div class="multiselect__actions"><p class="multiselect__status" aria-live="polite"></p><button class="button" type="reset"></button><button class="button button--go" type="submit"><span class="arrow"></span></button></div>
    </form>
  </div>

  <div id="search" class="search-page" aria-hidden="true">
    <div class="app-container">
      <div class="search-page__head"><h2></h2><button class="close-x" type="button"><svg class="icon icon-close"></svg></button></div>
      <form class="search-page__form" role="search"><label class="visually-hidden" for="search-input"></label><input id="search-input" class="search-page__input" type="search"></form>
      <p class="search-page__result-head" aria-live="polite"></p>
    </div>
  </div>

  <main id="main" class="main-container" tabindex="-1">
    <div class="app-container">
      <section id="hero" class="timeline-hero" aria-labelledby="hero-title">
        <div class="timeline-hero__details">
          <div class="timeline-hero__date">
            <span class="pixel-text pixel-text--day" aria-hidden="true"><span class="pixel-text__text"></span></span>
            <span class="pixel-text pixel-text--tail" aria-hidden="true"><span class="pixel-text__text"></span></span>
            <span class="visually-hidden"></span>
          </div>
          <div class="timeline-hero__text">
            <p class="timeline-hero__category"></p>
            <h1 id="hero-title" class="timeline-hero__title"></h1>
            <p class="timeline-hero__excerpt"></p>
          </div>
          <div class="timeline-hero__meta">
            <div class="scorecard">
              <div class="scorecard__cell" tabindex="0" aria-describedby="tip-score"><span class="scorecard__label"></span><span class="scorecard__number"></span><span id="tip-score" class="tooltip" role="tooltip"></span></div>
              <div class="scorecard__cell" tabindex="0" aria-describedby="tip-days"><span class="scorecard__label"></span><span class="scorecard__number"></span><span id="tip-days" class="tooltip" role="tooltip"></span></div>
            </div>
            <div class="timeline-hero__credit"><span class="timeline-hero__studio"></span><button class="button button--text" type="button" aria-expanded="false" aria-controls="hero-credits"></button><p id="hero-credits" class="timeline-hero__credits" hidden></p></div>
            <div class="timeline-hero__more"><a class="button button--go" href="#"><span class="button__label"></span><span class="arrow"></span></a></div>
          </div>
        </div>
        <div class="timeline-hero__art">
          <div class="case-art case-art--hero" role="img"></div>
          <span class="pixel-overlay" aria-hidden="true"></span>
          <span class="ribbon ribbon--lg ribbon--fotd" aria-hidden="true"><span class="ribbon__band"></span></span>
          <button class="play" type="button"><svg class="icon icon-play"></svg></button>
        </div>
      </section>
      <div id="hero-down" class="hero-down"><a class="hero-down__link" href="#timeline"><span class="hero-down__arrow"></span></a></div>
      <section id="timeline" class="timeline" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" class="visually-hidden"></h2>
        <ol class="timeline__list">
          <li class="timeline__item"><article class="case"><!-- see Components → Timeline case --></article></li><!-- ×8 -->
        </ol>
      </section>
      <div id="load-more" class="infinitescroll-trigger">
        <button class="button load-more__button" type="button"></button>
        <svg class="spinner" viewBox="0 0 50 50" hidden><circle class="spinner__path" cx="25" cy="25" r="20"></circle></svg>
        <p class="load-more__status" role="status" aria-live="polite"></p>
      </div>
    </div>
  </main>

  <footer id="site-footer" class="footer-container">
    <div class="app-container footer__grid">
      <div class="footer__brand"><span class="wordmark wordmark--small"></span><small class="footer__copy"></small></div>
      <ul class="footer__social"><li><a href="#"><svg class="icon icon-social"></svg><span></span></a></li><!-- ×3 --></ul>
      <nav class="footer__nav"><ul><li><a href="#"></a></li><!-- ×4 --></ul></nav>
    </div>
  </footer>

  <div id="cookie" class="cookie-notice" hidden><p></p><button class="button button--outline-invert" type="button"></button></div>
  <div id="toaster" class="error-toaster"><p role="alert"></p></div>
  <div id="video-modal" class="youtube-overlay" aria-hidden="true">
    <div class="video-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="video-title">
      <h2 id="video-title" class="visually-hidden"></h2>
      <div class="video-modal__frame"><p class="video-modal__label"></p></div>
    </div>
    <button class="close-x close-x--invert" type="button"><svg class="icon icon-close"></svg></button>
  </div>
</body>
```

---

## Components

### Pixel text tile (`.pixel-text`)

- **Purpose:** the "etched" halftone tile behind the hero day number and month name. Observed as `.pixel-text::before` (solid `#E4E4E4`) + `.pixel-text::after` (2×2 dotted PNG tile) with the number on top at `z-index: 1`.
- **Anatomy:** `.pixel-text` (inline-block, `position: relative; isolation: isolate`) → `::before` (solid fill) → `::after` (dot pattern) → `.pixel-text__text` (`position: relative; z-index: var(--z-base)`).
- **CSS (build):**

```css
.pixel-text { position: relative; display: inline-block; isolation: isolate; }
.pixel-text::before { content: ""; position: absolute; inset: 0; background: var(--pattern-base); z-index: -2; }
.pixel-text::after  { content: ""; position: absolute; inset: 0; background: var(--pixel-pattern); z-index: -1; }
.pixel-text__text   { position: relative; z-index: var(--z-base); display: block; }
.pixel-text--day  .pixel-text__text { font: 700 var(--fs-day)/var(--lh-day) var(--font-sans); color: var(--text-day);
                                     padding: var(--sp-10) var(--sp-12) 0; font-variant-numeric: tabular-nums; }
.pixel-text--tail .pixel-text__text { font: 400 var(--fs-tail)/1 var(--font-sans); color: var(--text-primary);
                                     padding: var(--sp-5) var(--sp-10); }
```

- **Sizes:** day tile ≈ 178×(130 + 10)px at 150px; ≈ 100×75px at 80px; ≈ 66×50px at 50px. Tail tile ≈ 36px tall at 26px.
- **States:** static; no hover or focus (it is `aria-hidden`).

### Award ribbon (`.ribbon`)

- **Purpose:** folded diagonal corner band marking an award. Observed as 118×118 PNGs (`fotd-tl.png` etc.) and 73×73 small variants, `position: absolute; top: 0; left: 0; pointer-events: none; z-index: 2`.
- **Anatomy:** `.ribbon` (square box, `overflow: hidden`) → `.ribbon__band` (a rotated strip carrying the label).
- **Sizes:** `.ribbon--lg` 118×118 (band 160×26, label 11px); `.ribbon--sm` 73×73 (band 104×18, label 9px).
- **CSS (build):**

```css
.ribbon { position: absolute; top: 0; left: 0; overflow: hidden; pointer-events: none; z-index: var(--z-ribbon); }
.ribbon--lg { width: var(--ribbon-lg); height: var(--ribbon-lg); }
.ribbon--sm { width: var(--ribbon-sm); height: var(--ribbon-sm); }
.ribbon__band { position: absolute; display: block; text-align: center; transform: rotate(-45deg);
                font: 700 var(--fs-ribbon)/26px var(--font-cond); letter-spacing: 0.08em; text-transform: uppercase; }
.ribbon--lg .ribbon__band { width: 160px; height: 26px; left: -38px; top: 26px; }
.ribbon--sm .ribbon__band { width: 104px; height: 18px; left: -26px; top: 15px; font-size: 9px; line-height: 18px; }
.ribbon--fotd .ribbon__band { background: var(--accent-fotd-ribbon); color: var(--text-invert); }
.ribbon--fotm .ribbon__band { background: var(--accent-fotm); color: var(--text-primary); }
```

- **Rule:** the label MUST be fully visible inside the band (no clipping at the corner — the cheap build clipped its label). Labels are `ribbon.fotd` and `ribbon.fotm` (4 characters each).
- **States:** static; `aria-hidden="true"`; the award is announced by the case's visible award line instead.

### Button (`.button`)

- **Purpose:** every action. Observed variants: default `.button` (`min-width: 145px`), `.button--go` (`min-width: 130px`, slim "go" with a trailing 1×11px `.arrow`), `.button--dark`, `.button--credit`. No rounded corners.
- **Anatomy:** `<a|button class="button [modifier]">` → `<span class="button__label">` + optional `<span class="arrow" aria-hidden="true">`.
- **Sizes:** height `var(--button-h)` (40px), `min-width: var(--button-min-w)` (145px), `.button--go` `min-width: var(--button-go-min-w)` (130px), padding `0 var(--sp-20)`, `display: inline-flex; align-items: center; justify-content: center; gap: var(--sp-10);` font label/button role, `border-radius: var(--radius-0)`, `cursor: pointer`.
- **Arrow:** `.arrow { width: 11px; height: 1px; background: transparent; transition: background var(--dur-1000) var(--ease-fwa), transform var(--dur-1000) var(--ease-fwa); transform: translateX(-4px); }` — on hover it becomes visible and slides to `translateX(0)` (observed: `background 1s cubic-bezier(.19,1,.22,1)`).
- **States — default `.button` (light):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-card` | `--text-primary` | `1px solid var(--border)` | none | `background-color, border-color var(--dur-400) var(--ease-fwa)` |
| Hover | `--bg-card` | `--text-primary` | `1px solid var(--text-primary)` (spec) | none | as above |
| Focus-visible | `--bg-card` | `--text-primary` | `outline: 2px solid var(--focus); outline-offset: 2px` | none | none |
| Active / pressed | `--bg-input-edge` | `--text-primary` | `1px solid var(--text-primary)` | `translateY(1px)` (spec) | 0ms |
| Disabled | `--bg-card` | `--text-muted` | `1px solid var(--border)` | none | `cursor: not-allowed` |

- **States — `.button--go` (dark, spec colours; observed min-width and arrow):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-dark-tile` | `--text-invert` | `1px solid var(--bg-dark-tile)` | arrow `translateX(-4px)`, transparent | `background-color var(--dur-400) var(--ease-fwa)` |
| Hover | `--bg-dark-tile` | `--text-invert` | same | arrow `translateX(0)`, `background: var(--text-invert)` | `var(--dur-1000) var(--ease-fwa)` |
| Focus-visible | `--bg-dark-tile` | `--text-invert` | `outline: 2px solid var(--focus); outline-offset: 2px` | arrow visible | none |
| Active / pressed | `--text-primary` | `--text-invert` | same | `translateY(1px)` | 0ms |
| Disabled | `--text-muted` | `--text-invert` | `1px solid var(--text-muted)` | arrow hidden | none |

- **Other variants (spec):** `.button--text` (no border, no min-width, padding `0 var(--sp-10)`, label role uppercase, underline on hover); `.button--invert` (white border, white text, transparent bg; hover bg `--text-invert`, text `--bg-panel`); `.button--outline-invert` (height 36px, `1px solid var(--text-invert)`, transparent; hover bg `--text-invert`, text `--bg-dark-tile`). On dark surfaces the focus outline uses `--focus-invert`.

### Header tile buttons (`.burger`, `.filter-toggle`, `.search-toggle`, `.close-x`)

- **Sizes:** 60×60 (filter toggle is auto-width × 60), `background: var(--bg-card); border: 0; color: var(--text-primary); cursor: pointer;`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-card` | `--text-primary` | none | none | `background-color var(--dur-400) var(--ease-fwa)` |
| Hover | `--bg-input-edge` | `--text-primary` | none | none | as above |
| Focus-visible | `--bg-card` | `--text-primary` | `outline: 2px solid var(--focus); outline-offset: -4px` | none | none |
| Active / pressed | `--bg-base` | `--text-primary` | none | none | 0ms |
| Current (`aria-expanded="true"`) | `--bg-input-edge` | `--text-primary` | inset bottom bar `box-shadow: inset 0 -2px 0 var(--text-primary)` (spec; a line, not elevation) | burger bars → X | burger `var(--dur-500) var(--ease-fwa) var(--delay-350)` |

### Custom checkbox (`.checkbox`)

- **Purpose:** filter options. Observed `.custom-checkbox__pseudo`: 14×14 white box, `1px solid #D6D6D6`, `border-radius: 1px`, label in `#8E8E8E`.
- **Anatomy:**

```html
<label class="checkbox">
  <input type="checkbox" class="checkbox__input" name="award" value="day">
  <span class="checkbox__box" aria-hidden="true"></span>
  <span class="checkbox__label">…</span>
</label>
```

- **CSS:** `.checkbox { display: flex; align-items: center; gap: var(--sp-10); font: 300 var(--fs-body)/var(--lh-body) var(--font-sans); color: var(--text-secondary); cursor: pointer; }` `.checkbox__input { position: absolute; opacity: 0; width: 14px; height: 14px; margin: 0; }` `.checkbox__box { width: 14px; height: 14px; flex: none; background: var(--bg-card); border: 1px solid var(--border-checkbox); border-radius: var(--radius-1); }` Checked: `.checkbox__input:checked + .checkbox__box { background: var(--text-primary); border-color: var(--text-primary); position: relative; }` with the tick drawn by `.checkbox__input:checked + .checkbox__box::after` (spec): `content: ""; width: 4px; height: 8px; border: solid var(--text-invert); border-width: 0 1.5px 1.5px 0; transform: rotate(45deg);` centred. (Do not use a data-URI; draw the tick with the pseudo-element.)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-card` | `--text-secondary` | `1px solid var(--border-checkbox)` | none | `background-color, border-color var(--dur-200) var(--ease-fwa)` |
| Hover | `--bg-card` | `--text-primary` | `1px solid var(--text-secondary)` | none | as above |
| Focus-visible | `--bg-card` | `--text-primary` | box gets `outline: 2px solid var(--focus); outline-offset: 2px` (via `.checkbox__input:focus-visible + .checkbox__box`) | none | none |
| Checked | `--text-primary` + white tick | `--text-primary` | `1px solid var(--text-primary)` | tick `rotate(45deg)` | as above |
| Disabled | `--bg-input-edge` | `--text-muted` | `1px solid var(--border)` | none | none |

### Scorecard cell + tooltip (`.scorecard__cell`, `.tooltip`)

- **Purpose:** hero stats with an explanation on hover/focus. Observed tooltip transition `opacity .4s cubic-bezier(.23,1,.32,1) .2s, visibility .4s … .2s` with a deferred `z-index` reset.
- **Tooltip box (spec visuals):** `position: absolute; left: var(--sp-30); bottom: calc(100% + 8px); width: max-content; max-width: 220px; padding: var(--sp-10) var(--sp-12); background: var(--bg-dark-tile); color: var(--text-invert); font: 300 var(--fs-small)/17px var(--font-sans); text-transform: none; border-radius: var(--radius-0); z-index: var(--z-tooltip); opacity: 0; visibility: hidden; transform: translateY(4px); transition: opacity var(--dur-400) var(--ease-quint-out) var(--delay-200), visibility var(--dur-400) var(--ease-quint-out) var(--delay-200), transform var(--dur-400) var(--ease-quint-out) var(--delay-200);` A 6px CSS triangle `::after` at `left: 16px; top: 100%` in `--bg-dark-tile`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | cell `--bg-card` | label `--text-secondary`, number `--text-primary` | none; tooltip hidden | tooltip `translateY(4px)` | — |
| Hover | cell `--bg-card` | same | tooltip `opacity: 1; visibility: visible` | tooltip `translateY(0)` | 400ms `--ease-quint-out` after 200ms |
| Focus-visible | cell `--bg-card` | same | `outline: 2px solid var(--focus); outline-offset: -4px`; tooltip shown | `translateY(0)` | same |
| Active / pressed (touch tap) | same | same | tooltip shown (`.is-tip-open`) | `translateY(0)` | same |
| Disabled | n/a | n/a | n/a | n/a | n/a |

- **Rule:** Escape hides an open tooltip (`.is-tip-open` removed, focus stays). Tooltip MUST stay within the viewport at 320px: at ≤ 567 set `left: var(--sp-15); max-width: calc(100vw - 60px)`.

### Timeline case (`.case`)

- **Purpose:** one archived case: screenshot, score column, date column, title, studio, award.
- **Anatomy and sizes (observed values: media 311px tall, scorecard `border-left: 1px solid #E7E7E7`, scorecard padding `19px 15px 20px 10px`, 18px condensed numbers, date day 20px / month 15px condensed caps, title 19px, ribbon 73×73; grid split (spec)):**

```html
<article class="case">
  <a class="case__media" href="#">                       <!-- grid: 1fr var(--case-score-w); height var(--case-media-h) -->
    <span class="case__shot case-art" role="img" aria-label="…"></span>
    <span class="case__veil" aria-hidden="true"><span class="case__view">…</span></span>
    <span class="ribbon ribbon--sm ribbon--fotd" aria-hidden="true"><span class="ribbon__band"></span></span>
    <span class="case__score">                            <!-- right column -->
      <span class="case__score-label"></span><span class="case__score-num"></span>
      <span class="case__score-label"></span><span class="case__score-num"></span>
    </span>
  </a>
  <div class="case__info">                               <!-- grid: var(--case-score-w) 1fr -->
    <p class="case__date"><span class="case__date-day"></span><span class="case__date-month"></span></p>
    <div class="case__details">
      <h3 class="case__title"></h3>
      <p class="case__meta"><span class="case__studio"></span><span class="case__award"></span></p>
    </div>
  </div>
</article>
```

- **`.case`:** `background: var(--bg-card); display: grid; grid-template-rows: var(--case-media-h) auto; height: 100%;`
- **`.case__media`:** `position: relative; display: grid; grid-template-columns: minmax(0, 1fr) var(--case-score-w); color: inherit; text-decoration: none; overflow: hidden;`
- **`.case__shot`:** `grid-column: 1; position: relative;` filled by one of the `art.case.N` recipes; inner `.pixel-overlay` like the hero's.
- **`.case__veil`:** `position: absolute; top: 0; bottom: 0; left: 0; right: var(--case-score-w); background: var(--bg-veil); opacity: 0; z-index: var(--z-veil); display: grid; place-items: center; transition: opacity var(--dur-1000) var(--ease-fwa);` (observed `all 1s cubic-bezier(.19,1,.22,1)`).
- **`.case__view`:** label role, `--text-invert`, `border: 1px solid var(--text-invert); padding: var(--sp-10) var(--sp-20); transform: translateY(20px); opacity: 0; transition: transform var(--dur-1000) var(--ease-fwa), opacity var(--dur-1000) var(--ease-fwa);` text `case.view`.
- **`.case__score`:** `grid-column: 2; border-left: var(--hairline-score); padding: 19px var(--sp-15) 20px var(--sp-10); display: flex; flex-direction: column; justify-content: flex-end; gap: var(--sp-5); background: var(--bg-card);` labels (`case.score_label`, `case.days_label`) 13px `--font-cond` 300 uppercase `--text-secondary`; numbers scorecard-number role `--text-primary`, tabular; margin-bottom `var(--sp-10)` after each number.
- **`.case__info`:** `display: grid; grid-template-columns: var(--case-score-w) minmax(0, 1fr); border-top: var(--hairline); min-height: 100px;`
- **`.case__date`:** `padding: var(--sp-20) var(--sp-10); border-right: var(--hairline); text-align: center; display: flex; flex-direction: column; gap: var(--sp-5); margin: 0;` day 20px 400 `--text-primary` tabular; month label role `--text-secondary` (3-letter, uppercase).
- **`.case__details`:** `padding: var(--sp-20) var(--sp-25); display: flex; flex-direction: column; justify-content: flex-end; gap: var(--sp-10);` title H3 role `--text-primary`, `margin: 0`, max 2 lines (`display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden`); meta row `display: flex; justify-content: space-between; gap: var(--sp-10); align-items: baseline;` studio (studio role `--text-secondary`), award (label role `--text-secondary`, `text-align: right`, preceded by a 6×6 square in `--accent-fotd` or `--accent-fotm` when the case won that award).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-card` | title `--text-primary` | hairlines | veil `opacity: 0`; view label `translateY(20px)`, `opacity: 0` | — |
| Hover (`.case__media:hover`) | veil `--bg-veil` over shot | title unchanged | none | veil `opacity: 1`; view label `translateY(0)`, `opacity: 1` | 1000ms `--ease-fwa` |
| Focus-visible (`.case__media:focus-visible`) | veil shown as hover | same | `outline: 2px solid var(--focus); outline-offset: -2px` | as hover | as hover |
| Active / pressed | veil shown | same | same | view label `scale(0.98)` | 0ms |
| Current | n/a | n/a | n/a | n/a | n/a |

- **Rule:** the case title colour does not change on hover (observed). The score column is never covered by the veil.

### Promo slider (`.slider`)

- **Purpose:** rotating sponsor banner in the header (observed 10 banners, 778×120, `opacity .4s ease-out`, ≈ 4s interval; the build uses 5 text banners).
- **States:** `.slider-slide` default `opacity: 0`; `.is-active` `opacity: 1`. No hover state; rotation pauses while the pointer is over the promo tile or focus is inside it (spec), and never runs under reduced motion (first slide stays).

### Menu link (`.mainmenu__link`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-invert` | bottom `var(--hairline-panel)` | none | `color, opacity var(--dur-700) var(--ease-fwa)` (observed) |
| Hover | `--bg-panel-bar` | `--text-invert` | same | `padding-left` stays; text `translateX(6px)` via inner span (spec) | `transform var(--dur-700) var(--ease-fwa)` |
| Focus-visible | `--bg-panel-bar` | `--text-invert` | `outline: 2px solid var(--focus-invert); outline-offset: -4px` | same as hover | none |
| Active / pressed | `--border-panel` | `--text-invert` | same | none | 0ms |
| Current (`aria-current="page"`, item 1) | transparent | `--text-invert` | left `3px solid var(--accent-fotd)` (spec) | none | — |

### Search input (`.search-page__input`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-card` | `--text-primary`, placeholder `--text-secondary` | top `var(--hairline)`, right `1px solid var(--bg-input-edge)` | none | `background-color var(--dur-400) var(--ease-fwa)` |
| Hover | `--bg-card` | same | same | none | — |
| Focus-visible | `--bg-input-edge` | `--text-primary` | `outline: 2px solid var(--focus); outline-offset: -2px` | none | as above |
| Active (typing) | `--bg-input-edge` | `--text-primary` | same | none | — |
| Disabled | n/a | n/a | n/a | n/a | n/a |

### Play button (`.play`) and close button (`.close-x`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (play) | `rgba(255, 255, 255, 0.92)` | icon `--text-primary` | none | `translate(-50%, -50%) scale(1)` | `transform var(--dur-400) var(--ease-fwa)` |
| Hover (play) | `--bg-card` | same | none | `translate(-50%, -50%) scale(1.06)` | same |
| Focus-visible | `--bg-card` | same | `outline: 2px solid var(--focus-invert); outline-offset: 3px` | as hover | none |
| Active / pressed | `--bg-base` | same | none | `translate(-50%, -50%) scale(0.98)` | 0ms |
| Default (close-x--invert) | transparent | icon `--text-invert` | none | none | `opacity var(--dur-400)` |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| React | not visible (likely 15.x/16.x) | `<div id="root" data-reactroot>`, `React` symbol × 90 in bundle | server-rendered shell, hydrated SPA |
| React Router | 2.x / 3.x (API surface) | `createMemoryHistory`, `hashHistory`, `browserHistory`, `Route`, `IndexRoute`, `withRouter` in bundle | client-side routing |
| Webpack | runtime visible | `webpackJsonp`-style header in `main_patched.min.js`, public path `/assets/` | single main chunk |
| Stripe.js | v3 | `https://js.stripe.com/v3/`, `Stripe(...)`, `elements`, `injectStripe` in bundle | paid membership + job posting checkout; key omitted here |
| Google Tag Manager | container id visible | `googletagmanager.com/gtm.js` in `<head>` | analytics; ids omitted here |
| Google Analytics | Universal + GA4 | `analytics.js`, `gtag/js` | analytics |
| Facebook SDK | `sdk.js` (en_GB) | `connect.facebook.net/en_GB/sdk.js` | share buttons, injected CSS |
| DomAnimator (custom, inline) | inline | function in `homepage.html:81` | comment-inserting text rotator, 500ms swap, pre-release banner |
| jQuery | 1 stray match | `jQuery` × 1 in bundle | not actively used |
| `requestAnimationFrame` | native | 2 hits | slider rotation |
| `MutationObserver` | native | 4 hits | likely scorecard/progress updates |
| IntersectionObserver | not used | absent from bundle | infinite scroll uses a scroll check |

No GSAP, Three.js, Lottie, Framer Motion, Barba or Locomotive Scroll. All motion is CSS-driven.

Observed REST surface (for context only — the sample MUST NOT call any of it): `GET /api/categories`, `GET /api/timeline/?limit=20&offset=0` (20 cases per page), `GET /api/editorials/?offset=0&limit=3`, `GET /api/jobs?offset=0&limit=3`, `GET /api/account/current`, `GET /api/popup/open`, plus auth-gated jury and account endpoints.

**Build allowances:**

- No external libraries. The sample is vanilla JS in one IIFE (`showcase/js/thefwa/script.js`). Nothing is loaded from a CDN except the Google Fonts stylesheet.
- Native APIs used: `IntersectionObserver` (reveals + load-more), `matchMedia` (reduced motion, hover capability), `localStorage` (cookie notice), `setInterval`/`setTimeout` (slider, fake loading).
- Failure behaviour: every block is guarded (`if (!el) return;`). If `IntersectionObserver` is missing, all `.case` cells get `.is-in` immediately and load-more works by button only. If `localStorage` throws (private mode), the cookie bar shows and hides for the session only. The page MUST render fully with JS disabled (see Behavior → no-JS).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `arrow-to-bottom-to-center` | `css/main-0b910a23e507c5c0e897.css` (minified, mid-file; used by `.timeline-hero__down__arrow` media rules) | 1000ms (v1 inferred) | `--ease-in-circ` to 49 %, `--ease-fwa` from 52 % | first scroll past the hero top |
| `arrow-to-top-to-center` | same file | 1000ms | same, reversed direction | scroll back to top (build: not used) |
| `spinnerRotate` | same file | ≈ 1000ms (v1 inferred), build 1400ms (spec) | `linear` | loading spinner |
| `pathDash` | same file | ≈ 1000ms (v1 inferred), build 1400ms (spec) | `ease-in-out` (spec) | spinner stroke |
| `case-in` (spec) | build only | 1000ms | `--ease-fwa` | `.case` enters viewport |
| `page-enter` (spec) | build only; reuses observed `.page__transition` values | 700ms | `--ease-fwa` | `html.is-loaded` |

All four observed keyframes are also declared with `@-webkit-keyframes`; the build does not need the prefixed copies.

```css
/* observed structure (stops, opacities, timing functions). The original moves the arrow by translateY(±100%) of its 30px box;
   the build's chevron is a 14px rotated corner, so it moves by ±24px instead and keeps its rotate(45deg) (spec). */
@keyframes arrow-to-bottom-to-center {
  0%   { transform: translateY(0) rotate(45deg); opacity: 1; animation-timing-function: cubic-bezier(0.6, 0.04, 0.98, 0.335); }
  49%  { transform: translateY(24px) rotate(45deg); opacity: 1; }
  50%  { transform: translateY(24px) rotate(45deg); opacity: 0; }
  51%  { transform: translateY(-24px) rotate(45deg); opacity: 0; }
  52%  { transform: translateY(-24px) rotate(45deg); opacity: 1; animation-timing-function: cubic-bezier(0.19, 1, 0.22, 1); }
  100% { transform: translateY(0) rotate(45deg); opacity: 1; }
}

@keyframes spinnerRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

@keyframes pathDash {
  0%   { stroke-dasharray: 1, 150;  stroke-dashoffset: 0; }
  50%  { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
  100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
}  /* (spec) body; only the name and role are observed */

@keyframes case-in {            /* (spec) */
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes page-enter {         /* (spec) values from observed .page__transition: 70px, 0.7s */
  from { opacity: 0; transform: translateY(70px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

Usage (build):

```css
.hero-down__arrow.is-bouncing { animation: arrow-to-bottom-to-center var(--dur-1000) both; }
.spinner { animation: spinnerRotate 1400ms linear infinite; }
.spinner__path { stroke-linecap: square; animation: pathDash 1400ms ease-in-out infinite; }
.case { opacity: 0; }
.case.is-in { animation: case-in var(--dur-1000) var(--ease-fwa) both; }
html.is-loaded .main-container { animation: page-enter var(--dur-700) var(--ease-fwa) both; }
```

#### CSS transitions (observed, by component)

| Component | Property | Duration | Easing | Delay | Trigger |
| --- | --- | --- | --- | --- | --- |
| `.header-main` | `border-color` | 1000ms | `--ease-quint-out` | 0 | scroll |
| `.header-main__logo-area` | `width` | 350ms | `--ease-quint-out` | 650ms | menu (not reproduced) |
| `.close-icon` (burger) | `transform` | 500ms | `--ease-fwa` | 350ms | menu open/close |
| `.globalnav` | `transform` | 1000ms | `--ease-menu` | 0 | burger |
| `.contextual-menu__inner-list__items` | `transform` | 1000ms | `--ease-fwa` | 1000ms | menu open |
| `.contextual-menu__inner-list__right h2, span` | `opacity, transform` | 1000ms | `--ease-fwa` | 500ms | menu open (stagger) |
| `.mainmenu__nav__menu-link-list a` | `color, opacity` | 700ms / 500ms | `--ease-fwa` | 400ms | menu open (stagger) |
| `.timeline-case__glitter-img__buttons-container` | `all` | 1000ms | `--ease-fwa` | 0 | case hover |
| `.slider-slide` | `opacity` | 400ms | `ease-out` | 0 | auto-rotate ≈ 4s |
| `.tooltip` | `opacity, visibility` (+ `z-index` 1ms) | 400ms | `--ease-quint-out` | 200ms | hover |
| `.dropdown` | `transform, opacity` | 200ms | `--ease-fwa` | 0 | click |
| `.page__transition` (enter) | `opacity, transform` | 700ms | `--ease-fwa` | 0 | route enter |
| `.page__transition--transitioning` | `opacity, transform` | 500ms | `--ease-fwa` | 0 | route leave |
| `.error-toaster` | `transform` | 500ms | `--ease-fwa` | 200ms | error |
| `.search-page` | `transform` | 1000ms | `--ease-quint-out` | 100ms | search toggle |
| `.multiselect` | `transform` | 350ms | `--ease-quint-out` | 0 | filter toggle |
| `.cookie-notice` | `transform` | 200ms | `ease-out` | 0 | first visit |
| `.arrow` | `background` | 1000ms | `--ease-fwa` | 0 | button hover |
| `.youtube-overlay` | `opacity, visibility` | 1000ms | `--ease-fwa` | 0 | play |

#### Easing curves (observed frequency)

| Curve | Hits | Token |
| --- | --- | --- |
| `cubic-bezier(.19,1,.22,1)` | 1064 | `--ease-fwa` (signature) |
| `cubic-bezier(.6,.04,.98,.335)` | 608 | `--ease-in-circ` |
| `cubic-bezier(.23,1,.32,1)` | 238 | `--ease-quint-out` |
| `cubic-bezier(.47,0,.745,.715)` | 20 | `--ease-sine` |
| `cubic-bezier(.86,0,.07,1)` | 16 | `--ease-menu` |
| `cubic-bezier(.455,.03,.515,.955)` | 10 | not needed |
| `cubic-bezier(.5,.5,.5,.5)` | 10 | linear, not needed |
| `cubic-bezier(.785,.135,.15,.86)` | 6 | not needed |
| `cubic-bezier(.39,.575,.565,1)` | 5 | not needed |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| none (vanilla) | `promo-rotate` | `DOMContentLoaded` + interval | observed: slider rotation ≈ 4s, 400ms crossfade |
| none (vanilla) | `menu-links-in` | menu opens | observed stagger of nav links (`color, opacity` 700/500ms, 400ms base delay); per-item step (spec) |
| none (vanilla) | `page-enter` | `DOMContentLoaded` | (spec) uses observed `.page__transition` enter values |
| none (vanilla) | `case-reveal` | IntersectionObserver | (spec) |
| none (vanilla) | `load-more` | IntersectionObserver / click | (spec) fake 600ms fetch |

Step lists (times relative to the trigger):

**`page-enter`** (on `DOMContentLoaded`):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `html` | class `is-preload` → `is-loaded` | — | — |
| 0 | 700 | `.main-container` | `opacity 0 → 1`, `translateY(70px → 0)` | `--ease-fwa` | — |
| 400 | 400 | `#cookie` | `translateY(100%) → 0` (only if not dismissed) | `ease-out` | — |

**`menu-links-in`** (on `.globalnav` gaining `.is-open`):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 1000 | `.globalnav` | `translateY(-100% − 61px) → 0` | `--ease-menu` | — |
| 350 | 500 | `.burger i` | bars → X | `--ease-fwa` | — |
| 400 | 700 | `.mainmenu__link` | `opacity 0 → 1`, `translateY(12px → 0)` (spec distance) | `--ease-fwa` | 60ms per link, DOM order |
| 500 | 1000 | `.globalnav-sidebar > *` | `opacity 0 → 1`, `translateY(20px → 0)` | `--ease-fwa` | 80ms per child |

Implement the stagger by setting `style.transitionDelay = (400 + i * 60) + 'ms'` on each link when opening and `0ms` when closing; closing runs all items out at once (`opacity → 0` over 200ms) and the panel slides up over 1000ms `--ease-menu`.

**`promo-rotate`:** every 4000ms: current slide loses `.is-active` (opacity 1 → 0, 400ms ease-out) while the next gains it (0 → 1, 400ms ease-out), both starting at the same time; wraps from 5 to 1.

**`case-reveal`:** each `.case` gets `.is-in` when ≥ 15 % visible (`threshold: 0.15, rootMargin: '0px 0px -40px 0px'`); within one batch of simultaneously intersecting entries, stagger `animation-delay` by 100ms in DOM order (max 300ms). Observe once, then `unobserve`.

**`load-more`:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `.load-more__button` | `hidden = true`; spinner `hidden = false`; status `timeline.loading` | — | — |
| 600 | 0 | `.timeline__list` | append next 4 cases (`case.9`…`case.16`) | — | — |
| 600 | 1000 | new `.case` | `case-in` | `--ease-fwa` | 100ms |
| 600 | 0 | spinner / button | spinner hidden, button shown (or removed + status `timeline.end` after the last batch) | — | — |

### Page transitions

N/A for the one-page sample. Observed SPA route change: leaving page `opacity 1 → 0` + `translateY(0 → 70px)` over 500ms `--ease-fwa`; entering page reverse over 700ms. The build reuses only the entering half as the load animation `page-enter`.

---

## Behavior & State

### Boot

- **Elements:** `html`, `body`, `.main-container`.
- **State:** `html.is-preload` in markup (set as `<html class="is-preload no-js">`); script replaces `no-js` with `js` immediately.
- **Events:** `DOMContentLoaded` → remove `is-preload`, add `is-loaded` (triggers `page-enter`).
- **Pseudo-code:**
  1. `document.documentElement.classList.replace('no-js', 'js')`.
  2. `const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches`.
  3. On DOMContentLoaded: `requestAnimationFrame(() => html.classList.replace('is-preload', 'is-loaded'))`.
- **Edge cases:** CSS `.is-preload *` disables transitions (`transition: none !important`) so panels don't animate shut on load. With `reduce`, `page-enter` is skipped (`.main-container { animation: none }` via the reduced-motion block). No-JS: `.no-js .case { opacity: 1 }` so content is visible.

### Header scroll state

- **Elements:** `html`, `.header-main__grid`.
- **State:** `html.is-scrolled` when `scrollY > 10`.
- **Events:** `scroll` (passive, rAF-throttled) → toggle class.
- **Pseudo-code:** `let ticking = false; onScroll → if (!ticking) { ticking = true; rAF(() => { html.classList.toggle('is-scrolled', scrollY > 10); ticking = false; }); }`
- **Edge cases:** run once on load (page may restore mid-scroll).

### Chevron cue

- **Elements:** `.hero-down__arrow`, `.hero-down__link`.
- **State:** `arrowPlayed = false`.
- **Events:** first time `scrollY > 10` → add `.is-bouncing`; `animationend` → remove it; set `arrowPlayed = true`. Click on the link → smooth scroll to `#timeline` (`scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })`) and move focus to `#timeline-heading` (give it `tabindex="-1"`). Account for the fixed header: `#timeline { scroll-margin-top: calc(var(--header-h) + var(--sp-20)); }`.
- **Edge cases:** never plays under reduced motion.

### Menu open / close

- **Elements:** `.burger`, `#globalnav`, `.mainmenu__link`, `.globalnav-sidebar > *`, `#main`, `#site-footer`.
- **State:** `menuOpen = false`; classes `.globalnav.is-open`, `html.menu-open`; `aria-expanded` on `.burger`; `aria-hidden` and `inert` on `#globalnav` when closed.
- **Events:**
  1. `.burger` click → `toggleMenu()`.
  2. `keydown Escape` while open → `closeMenu()` and focus `.burger`.
  3. Click on a `.mainmenu__link` → `closeMenu()` (links are `#` placeholders).
  4. Opening the menu closes `#filters` and `#search` first.
- **Pseudo-code:**
  1. `openMenu()`: close other panels; `nav.removeAttribute('inert'); nav.setAttribute('aria-hidden','false'); nav.classList.add('is-open'); burger.setAttribute('aria-expanded','true'); burger.setAttribute('aria-label', copy.menu_close); html.classList.add('menu-open');` apply link delays; after 50ms focus the first `.mainmenu__link`.
  2. `closeMenu()`: reverse; set `inert` after the 1000ms slide (`setTimeout`), or immediately under reduced motion.
  3. Focus trap: on `Tab` from the last focusable element in the panel go to `.burger`; on `Shift+Tab` from `.burger` while open go to the last focusable in the panel. Elements outside header + panel get `inert` while open (`#main`, `#site-footer`).
  4. `html.menu-open { overflow: hidden; }` (scroll lock).
- **Edge cases:** resize across 719px keeps state; reduced motion: panel appears without transform transition (`transition: none`), links appear without stagger. No-JS: burger hidden (`.no-js .burger { display: none }`), panel stays hidden; footer links remain the fallback navigation.

### Filter panel

- **Elements:** `.filter-toggle`, `#filters`, checkboxes, `.multiselect__dates`, `.filter-toggle__count`, `.multiselect__status`.
- **State:** `filtersOpen = false`; `selected = new Set()`.
- **Events:** toggle click → open/close (same pattern as menu, transition 350ms); `change` on any checkbox → update `selected`; form `submit` → `preventDefault()`, close panel, show `.filter-toggle__count` if `selected.size > 0`, status `filters.applied` with the count; `reset` → clear set, hide count dot; Escape → close, focus toggle.
- **Pseudo-code (date list):** build 24 rows starting from the hero date's month, going back one month per row; label format `filters.date_format` (month name + 4-digit year); each row a `.checkbox`.
- **Edge cases:** filtering does NOT change the timeline (sample); the status text says so (`filters.applied`). Panel scrolls internally on short viewports.

### Search panel

- **Elements:** `.search-toggle`, `#search`, `#search-input`, `.search-page__result-head`, `.close-x`.
- **State:** `searchOpen = false`.
- **Events:** toggle click → open; after the 1100ms slide (or immediately under reduced motion) focus `#search-input`; `input` → count case titles (from the JS data array) containing the lowercased term; render `search.result_count` (term + count) or `search.hint` when empty; form submit → `preventDefault()`; Escape or close → close and return focus to `.search-toggle`.
- **Edge cases:** opening search closes menu and filters.

### Promo slider

- **Elements:** `.slider`, `.slider-slide`.
- **State:** `index = 0`, `timer = null`, `paused = false`.
- **Events:** `setInterval(next, 4000)`; `mouseenter`/`focusin` on promo area → `paused = true`; `mouseleave`/`focusout` → `paused = false`; `visibilitychange` hidden → clear interval.
- **Pseudo-code:** `next(): if (paused) return; slides[index].classList.remove('is-active'); index = (index + 1) % slides.length; slides[index].classList.add('is-active');`
- **Edge cases:** reduced motion → no interval. Hidden at ≤ 999 → don't start the interval when `matchMedia('(max-width: 999px)').matches` (re-check on change).

### Scorecard tooltips

- **Elements:** `.scorecard__cell`, `.tooltip`.
- **State:** CSS handles hover and `:focus-visible`/`:focus-within`; JS adds `.is-tip-open` on tap for `(hover: none)` devices.
- **Events:** `click` on a cell under `(hover: none)` → toggle `.is-tip-open`, close others; `keydown Escape` → remove `.is-tip-open` from all and add `.tip-dismissed` to the focused cell until blur.
- **Edge cases:** at ≤ 567 the tooltip anchors left inside the cell.

### Hero credits toggle

- **Elements:** `.timeline-hero__credit .button--text`, `#hero-credits`.
- **Events:** click → toggle `hidden` on `#hero-credits` and `aria-expanded`. Escape while open → close, keep focus on the button.

### Case reveal

- **Elements:** `.case`.
- **State:** IntersectionObserver `io` with `threshold: 0.15`, `rootMargin: '0px 0px -40px 0px'`.
- **Pseudo-code:** `entries.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.animationDelay = Math.min(i * 100, 300) + 'ms'; e.target.classList.add('is-in'); io.unobserve(e.target); });`
- **Edge cases:** reduced motion or no IO → add `.is-in` to all and set `.case { opacity: 1; animation: none; }`. Cells in the first viewport reveal on load.

### Load more

- **Elements:** `#load-more`, `.load-more__button`, `.spinner`, `.load-more__status`, `.timeline__list`.
- **State:** `cases` array (16 entries: the 8 in markup + 8 more), `rendered = 8`, `loading = false`, `pageSize = 4`.
- **Events:** IntersectionObserver on `#load-more` (`rootMargin: '0px 0px 200px 0px'`) → `loadMore()`; button click → `loadMore()`.
- **Pseudo-code:**
  1. `if (loading || rendered >= cases.length) return; loading = true;`
  2. Show spinner, hide button, status `timeline.loading`.
  3. `setTimeout(600)`: `try { for next 4 entries: list.appendChild(renderCase(entry)); io.observe(newCase); } catch (err) { showToaster(); } finally { loading = false; }`
  4. `rendered += 4`; if `rendered >= cases.length`: remove button, stop observing, status `timeline.end`; else hide spinner, show button, status `''`.
  5. Move focus only when the click came from the keyboard (`event.detail === 0`): focus the first new `.case__media`.
- **Edge cases:** auto-load stops after the array is exhausted (16 cases total). Reduced motion: no spinner animation (static ring), new cells appear without `case-in`.

### Video modal

- **Elements:** `.play`, `#video-modal`, `.close-x--invert`.
- **State:** `videoOpen = false`, `lastFocus = null`.
- **Events:** `.play` click → `lastFocus = document.activeElement`; add `.is-open`, `aria-hidden="false"`, `html.video-open { overflow: hidden }`; focus the close button. Close click, Escape, or click on the backdrop (`event.target === modal`) → close and focus `lastFocus`. Tab is trapped between the close button and itself (single focusable).
- **Edge cases:** no iframe is ever inserted.

### Cookie bar

- **Elements:** `#cookie`, its button, `body`.
- **State:** `localStorage['fwa-sample-notice']`.
- **Pseudo-code:** `let seen = false; try { seen = localStorage.getItem('fwa-sample-notice') === '1'; } catch (e) {}` → if `!seen`: `cookie.hidden = false; requestAnimationFrame(() => cookie.classList.add('is-visible')); body.style.paddingBottom = cookie.offsetHeight + 'px';` Accept → `try { localStorage.setItem('fwa-sample-notice', '1'); } catch (e) {}` remove `.is-visible`, after 200ms `cookie.hidden = true; body.style.paddingBottom = '';`.
- **Edge cases:** recompute padding on `resize`. The bar never receives focus automatically.

### Error toaster

- **Elements:** `#toaster`.
- **Pseudo-code:** `showToaster()`: set text `toaster.text`, add `.is-visible`, `setTimeout(4000)` remove it. Only called from the `catch` in Load more. Inside that `catch` the build MAY call `console.error(err)` (the test allows `console.error` only inside `catch`).

### No-JS fallback

- All 8 initial cases are in the HTML and visible (`.no-js .case { opacity: 1 }`).
- Overlays stay hidden; burger, filter and search toggles are hidden with `.no-js` rules; `.hero-down__link` still jumps to `#timeline`; the load-more button is hidden (`.no-js .infinitescroll-trigger button { display: none }`) and the tile shows nothing.

---

## Assets

Inventory from `tools/tmp/thefwa/manifest.json` (414 files, ≈ 46 MB), condensed to what informs the build.

### 3D models

N/A — no 3D assets in the dump. The site is a 2D gallery.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Good Pro | 300, 400, 500, 700 (+ `lighter`) | EOT, WOFF, TTF | `tmp/thefwa/fonts/df5df918c2c0a6958127139cf9648343.{eot,woff,ttf}` | yes |
| Good Pro Book | 400 | TTF | `tmp/thefwa/fonts/4aed7e41266439507e87cc56d22ebfc6.ttf` | yes |
| Good Pro Condensed | 300 (`lighter`) | no separate file observed | same family declaration in CSS | yes |
| emoji | system | `local()` stack | `local("Apple Color Emoji")`, `local("Android Emoji")`, `local("Segoe UI")`, `local(EmojiSymbols)`, `local(Symbola)`; `unicode-range: U+1F300-1F5FF, U+1F600-1F64F, U+1F680-1F6FF, U+2600-26FF` | n/a |

Build: Barlow + Barlow Condensed from Google Fonts (see Typography → Font sourcing).

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tmp/thefwa/images/6a30ce1f6369bfwa-slide-1__b92c4a7b.png` | PNG | 1169×747 | 399 KB | `https://thefwa.com/dyn/resources/Case_Model_Case/slide1/…/1364_span9/…-slide-1.png` | hero slide 1 (path names the 1364 container) |
| `tmp/thefwa/images/6a30ce229111efwa-slide-2__97e68585.png` | PNG | 1169×747 | 455 KB | `/dyn/…-slide-2.png` | hero slide 2 |
| `tmp/thefwa/images/6a30ce2abb9affwa-slide-3__14106100.png` | PNG | 1169×747 | 440 KB | `/dyn/…-slide-3.png` | hero slide 3 |
| `tmp/thefwa/images/6a30ce1c4d7befwa-thumb__0db1caf0.png` | PNG | thumb | 40 KB | `/dyn/…-thumb.png` | hero case thumbnail |
| `tmp/thefwa/images/6a2b262218b60dreamweaverinteract__fe7538b6.png` | PNG | thumb | 247 KB | `/dyn/…` | timeline case |
| `tmp/thefwa/images/6a27cf73807dbfwa1169x747c__83dbb4dc.png` | PNG | 1169×747 | 256 KB | `/dyn/…` | case slide |
| `tmp/thefwa/images/6a21b8d507f7504-footer__930ca43f.png` | PNG | banner | 94 KB | `/dyn/…` | footer sponsor |
| `tmp/thefwa/images/fotd-bl__1ffdca72.png` | PNG | ≈ 73×73 | 3.5 KB | `https://thefwa.com/assets/fotd-bl.png` | day ribbon, bottom-left |
| `tmp/thefwa/images/fotm-tr__3360784c.png` | PNG | ≈ 73×73 | 3.5 KB | `https://thefwa.com/assets/fotm-tr.png` | month ribbon, top-right |
| `tmp/thefwa/images/fs_logo_778x120px__cb349e6e.png` | PNG | 778×120 | 3.2 KB | `/dyn/…` | sponsor banner (type foundry) |
| `tmp/thefwa/images/blackonwhite778x120__395855cc.png` | PNG | 778×120 | 15 KB | `/dyn/…` | sponsor banner (agency) |
| `tmp/thefwa/images/monks-logo_large_black-copy__b830d1cd.jpg` | JPG | logo | 17 KB | `/dyn/…` | sponsor banner (agency) |
| `tmp/thefwa/images/coda-play__ca477255.png` | PNG | 16×16 | 128 B | `https://thefwa.com/assets/coda-play.png` | play icon |
| `tmp/thefwa/images/hqdefault__7f07dab2.jpg` | JPG | 480×360 | 14 KB | video poster | modal poster |

Ribbon PNGs: 28 in total (7 award types — day, month, year, mobile-of-the-day (retired 2016), people's choice, and two retired 2013–2016 categories — × 4 corners) plus `--small` 73×73 variants. UI sprites: `arrow-light.png`, `arrow-dark.png`, `arrow-sprite.png`, `close.png`, `icon-search.png`, `next-prev-dots.png`, `handle.png`, `button-hover.png`, `pixel-pattern-overlay.png` (the 2×2 dot tile).

### SVGs & icons

- Inline SVGs in the React tree: none (only Facebook-SDK-injected CSS).
- Standalone: `tmp/thefwa/svgs/safari-pinned-tab__1aa9f379.svg` (pinned-tab icon) plus the favicon set under `/favicons/` (16 ICO/PNG, 1 SVG, `manifest.json`, `browserconfig.xml`).
- Icon system: custom PNG sprites. Build: 6 inline SVG icons (see Iconography) + CSS burger, arrow and chevron.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| — | YouTube embed | loaded on click inside `.youtube-overlay`; not in dump |
| `tmp/thefwa/images/hqdefault__*.jpg` | JPG 480×360 | poster placeholders, 9–14 KB each |

No audio.

### Substitution plan for the build

Every image becomes CSS. Each `art.*` recipe is applied to an element with `position: relative; overflow: hidden;` and its children are pseudo-elements only.

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Hero case slide 1169×747 (`art.hero`) | layered gradient "screenshot" of a dark editorial site | `.case-art--hero { background: radial-gradient(60% 70% at 78% 28%, #C2412F 0%, rgba(194,65,47,0) 70%), radial-gradient(50% 60% at 18% 88%, #6B5A1E 0%, rgba(107,90,30,0) 70%), linear-gradient(160deg, #1F2024 0%, #131316 100%); }` plus `::before` = a 46 %-wide, 62 %-tall `#D9D9D9` plate at `left: 30%; top: 22%; transform: rotate(-3deg);` and `::after` = a 1px grid `background: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px) 0 0 / 48px 48px, linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px) 0 0 / 48px 48px; inset: 0;` |
| Timeline thumbnails (`art.case.1`–`art.case.8`, reused by 9–16 in the same order) | one gradient per case | 1: `linear-gradient(135deg, #0E3B43 0%, #1D7A74 55%, #E3D7B8 100%)` · 2: `linear-gradient(200deg, #F2E8DA 0%, #E0B9A0 60%, #8C4B3A 100%)` · 3: `radial-gradient(70% 70% at 30% 40%, #FFD25A 0%, #F08A24 45%, #2B1A10 100%)` · 4: `linear-gradient(90deg, #111111 0 50%, #F4F4F0 50% 100%)` · 5: `linear-gradient(160deg, #2A2F6B 0%, #5B4BC4 50%, #C7B8FF 100%)` · 6: `repeating-linear-gradient(45deg, #EDEDE8 0 14px, #DCDCD5 14px 28px)` · 7: `radial-gradient(circle at 70% 60%, #9FD6C1 0%, #3E7F6A 50%, #12261F 100%)` · 8: `linear-gradient(180deg, #F7F3EE 0%, #F7F3EE 62%, #1B1B1B 62%, #1B1B1B 100%)`. Each also gets `::after` = a white "browser bar" `top: 0; left: 0; right: 0; height: 14px; background: rgba(255,255,255,0.85);` with three 5px dots in `#9A9A9A` drawn as `radial-gradient` at 8/16/24 px. |
| Sidebar featured case (`art.sidebar`) | gradient | `linear-gradient(120deg, #3A3A3A 0%, #5E5E5E 100%)` with `::before` plate `#D9D9D9` 40 % × 50 % centred |
| Video poster / modal (`art.video`) | gradient | `linear-gradient(135deg, #2A2A2A 0%, #151515 100%)` + centred `.icon-play` 48px `rgba(255,255,255,0.5)` |
| `pixel-pattern-overlay.png` (2×2 dots) | CSS pattern | `--pixel-pattern: conic-gradient(#D2D2D2 0 25%, #E4E4E4 0 100%) 0 0 / 2px 2px` |
| `pixel-pattern--dark` overlay on screenshots | CSS pattern | `radial-gradient(rgba(0,0,0,0.18) 0.6px, transparent 0.8px) 0 0 / 3px 3px` with `mix-blend-mode: multiply` |
| Award ribbons (28 PNGs + small variants) | CSS `.ribbon` component | rotated band, colours `--accent-fotd-ribbon` / `--accent-fotm` (see Components) |
| Sponsor banners 778×120 | text slides | `--font-cond` 400 15px uppercase, tracking `0.12em`, preceded by 10×10 square; names `promo.1`–`promo.5` (fictional) |
| FWA logo 67×20 PNG | text wordmark | `brand.wordmark`, `--font-sans` 700 20px, tracking `-0.01em`, `--text-primary` |
| UI sprites (arrow, close, search, play) | inline SVG / CSS | see Iconography inventory |
| Favicon set | none or inline SVG data favicon | optional: `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23404040'/%3E%3C/svg%3E">` |
| YouTube video | none | placeholder frame `art.video`; no iframe |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Slow, smooth, never bouncy: default `var(--ease-fwa)` with `var(--dur-1000)` for reveals and veils, `var(--dur-400)`–`var(--dur-700)` for colour changes.
- No overshoot, spring or elastic easing anywhere.
- Fast timings only for micro-feedback: cookie bar `var(--dur-200)` ease-out, checkbox `var(--dur-200)`, pressed states 0ms.
- The menu is the one exception in curve: `var(--ease-menu)` over `var(--dur-1000)`.
- Transforms and opacity only (plus colour/border-colour). Never animate `width`, `height`, `top` or `left` in the build.

### Specific behaviors

- **Link hover (text links in panels/footer):** `color` to `--text-primary` (light) or underline (dark) over `var(--dur-700) var(--ease-fwa)`.
- **Button hover:** `.button--go` arrow slides from `translateX(-4px)` transparent to `translateX(0)` white over `var(--dur-1000) var(--ease-fwa)`; the button background does not change (observed). Light `.button`: border darkens to `--text-primary` over `var(--dur-400)` (spec).
- **Case hover:** veil `opacity 0 → 1` over 1000ms `--ease-fwa`; view label `translateY(20px) → 0` and `opacity 0 → 1` over the same; title unchanged.
- **Burger:** bars → X over 500ms `--ease-fwa` after 350ms.
- **Menu:** panel `translateY` over 1000ms `--ease-menu`; links fade/rise 700ms `--ease-fwa` staggered 60ms from 400ms.
- **Filter panel:** `translateY(-100%) → 0` over 350ms `--ease-quint-out`.
- **Search panel:** `translateY(-100%) → 0` over 1000ms `--ease-quint-out` after 100ms.
- **Tooltip:** opacity + `translateY(4px → 0)` over 400ms `--ease-quint-out` after 200ms.
- **Promo:** crossfade 400ms ease-out every 4000ms.
- **Reveals:** `.case` `case-in` (`translateY(40px) → 0`, opacity) over 1000ms `--ease-fwa`, 100ms stagger.
- **Load:** `.main-container` `page-enter` (`translateY(70px) → 0`, opacity) over 700ms `--ease-fwa`.
- **Chevron:** one `arrow-to-bottom-to-center` cycle on first scroll.
- **Cursor:** native. No custom cursor.
- **Scroll effects:** none beyond the header border, chevron cue, reveals and load-more. No parallax, no smooth-scroll library.

### Reduced motion

`@media (prefers-reduced-motion: reduce)` (the original has no such rule; the build adds it):

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
                           transition-duration: 0.01ms !important; transition-delay: 0ms !important; scroll-behavior: auto !important; }
  .case, html.is-loaded .main-container { opacity: 1 !important; animation: none !important; transform: none !important; }
  .spinner, .spinner__path { animation: none !important; }
  .spinner__path { stroke-dasharray: 90, 150; }
}
```

JS: `const reduce = matchMedia('(prefers-reduced-motion: reduce)')`; when `reduce.matches`: no promo interval, no chevron animation, no link stagger delays, reveal everything immediately, `scrollIntoView({ behavior: 'auto' })`. Listen to `reduce.addEventListener('change', …)` and stop/start the promo interval accordingly.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| xl (desktop) | default (≥ 1440) | `(100vw − 1366px) / 2` | 14 in 1366px | everything as specified |
| lg | `(max-width: 1439px)` | `(100vw − 1128px) / 2` | 14 in 1128px | container only |
| md | `(max-width: 1199px)` | `(100vw − 960px) / 2` | 14 in 960px | hero title 32px |
| sm (tablet) | `(max-width: 999px)` | `(100vw − 708px) / 2` | 14 in 708px | hero stacks; day stamp 80/65px; promo hidden; filters 2 cols |
| xs (large phone) | `(max-width: 719px)` | `(100vw − 540px) / 2` | 14 in 540px | header 4-tile layout; timeline 1 col; menu stacked; footer stacked |
| xxs (phone) | `(max-width: 567px)` | `(100vw − 316px) / 2` | 14 in 316px | day stamp 50/40px; small hero ribbon; meta row stacks; filters 1 col; cookie bar column |
| touch | `(hover: none)` | — | — | hover-only effects get static or tap equivalents (see Touch below) |

Per section:

- **Header:** xl–md 2 | 8 | 4 tiles; sm 4 | 10 (promo hidden); ≤ 719 `60px 1fr 60px 60px` with icon-only filter button.
- **Menu:** ≤ 719 single column; sidebar below links; foot row wraps (`flex-wrap: wrap; gap: var(--sp-10); padding-block: var(--sp-10)`).
- **Filters:** 4 → 2 (≤ 999) → 1 (≤ 567) columns.
- **Search:** head padding-top 120px → 60px at ≤ 719; input height 80px at all sizes; heading 28 → 24 → 22px.
- **Hero:** ≥ 1000 side-by-side 5 | 9, min-height 700px; ≤ 999 stacked (details, then art at `aspect-ratio: 1169 / 747`); ≤ 567 ribbon 73px, meta row single column.
- **Chevron strip:** unchanged.
- **Timeline:** 2 columns ≥ 720, 1 column ≤ 719; media height stays 311px at ≥ 568 and becomes 220px at ≤ 567 (spec, via `--case-media-h: 220px` in the xxs block); score column 97 → 80 → 70px.
- **Load-more tile:** 120px → 100px at ≤ 567.
- **Footer:** 3 zones in one row ≥ 720; stacked ≤ 719.
- **Cookie bar:** row ≥ 568; column with full-width button ≤ 567.

**320px rule:** at 320×568 nothing may overflow horizontally: `html, body { overflow-x: clip; }` is NOT allowed as a fix; instead `.app-container { max-width: calc(100% - 4px); }`, long words in titles use `overflow-wrap: anywhere`, the date list and panels are `max-width: 100%`, and the day stamp (50px) fits in 316px. Check `document.documentElement.scrollWidth === 320`.

**Touch (`(hover: none)`):**

- Case cells: no veil on tap-and-hold; instead the view label is not shown and the cell is a plain link (veil stays `opacity: 0`). A visible 1px `--text-primary` bottom border is added to `.case__title` on `:active` (spec).
- Tooltips open on tap (`.is-tip-open`), close on a second tap or Escape.
- Button arrows are visible by default on `.button--go` (static `translateX(0)`, white).
- Promo slider keeps rotating (it is not hover-driven), but pauses while a finger is down on it (`touchstart`/`touchend`).

---

## Content & Voice

- **Tone:** formal awards-programme register; factual, never salesy. No exclamation marks, no superlatives in UI labels.
- **Sentence length:** labels are 1–3 words; excerpts are one or two sentences, 120–170 characters; the hero title is a project name, often "Name — subtitle" with a spaced em-dash.
- **Capitalization:** title case for award and section names, sentence case for menu links and buttons, uppercase via CSS (not in the source text) for condensed labels.
- **Punctuation:** spaced em-dash in titles; no Oxford comma; average scores are out of 100 with one decimal (e.g. 87.4); day counts are two digits (06).
- **CTA vocabulary:** short verbs — go, view, submit, sign in, load more, apply, clear. Most actions are presented as links.
- **Names:** all project, studio, sponsor and person names in the build are fictional.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | The FWA — sample awards index | 29 |
| `meta.description` | meta description | A static study of an awards index: day stamp, ribbons, hairline grid and a two-up case timeline. | 96 |
| `skip.label` | `#skip` | Skip to content | 15 |
| `brand.wordmark` | `.wordmark` | FWA | 3 |
| `header.menu_open` | `.burger` aria-label (closed) | Open menu | 9 |
| `header.menu_close` | `.burger` aria-label (open) | Close menu | 10 |
| `header.filters` | `.filter-toggle__label` | Filters | 7 |
| `header.search` | `.search-toggle` aria-label | Open search | 11 |
| `promo.label` | `.slider` aria-label | Partners | 8 |
| `promo.1` | slide 1 | Northfold Type | 14 |
| `promo.2` | slide 2 | Studio Kestrel | 14 |
| `promo.3` | slide 3 | Parallel Works | 14 |
| `promo.4` | slide 4 | Lumen & Lathe | 13 |
| `promo.5` | slide 5 | Orbit Assembly | 14 |
| `nav.bar` | `.globalnav__bar` | Index of web craft since the early days | 39 |
| `nav.1` | menu link 1 (current) | Awards | 6 |
| `nav.2` | menu link 2 | Live judging | 12 |
| `nav.3` | menu link 3 | Profiles | 8 |
| `nav.4` | menu link 4 | Editorial | 9 |
| `nav.5` | menu link 5 | Jobs | 4 |
| `nav.6` | menu link 6 | About | 5 |
| `nav.sidebar_label` | sidebar aria-label | Highlights | 10 |
| `nav.featured_heading` | sidebar heading 1 | Featured case | 13 |
| `nav.featured_title` | sidebar title | Tidewater — A Coastal Atlas | 27 |
| `nav.featured_studio` | sidebar studio | Harbourline Studio | 18 |
| `nav.jobs_heading` | sidebar heading 2 | Latest jobs | 11 |
| `nav.job.1` | job row 1 | Creative developer · Parallel Works · Remote | 44 |
| `nav.job.2` | job row 2 | Interaction designer · Studio Kestrel · Lisbon | 46 |
| `nav.job.3` | job row 3 | Motion lead · Orbit Assembly · Montréal | 39 |
| `nav.submit` | menu foot button | Submit a project | 16 |
| `nav.signin` | menu foot link | Sign in | 7 |
| `filters.awards` | legend 1 | Awards | 6 |
| `filters.awards.1` | option | Of the day | 10 |
| `filters.awards.2` | option | Of the month | 12 |
| `filters.awards.3` | option | Of the year | 11 |
| `filters.awards.4` | option | Public vote | 11 |
| `filters.awards.5` | option | Hall of honour | 14 |
| `filters.editorial` | legend 2 | Editorial | 9 |
| `filters.editorial.1` | option | Studio portraits | 16 |
| `filters.editorial.2` | option | Essays | 6 |
| `filters.editorial.3` | option | Early pioneers | 14 |
| `filters.editorial.4` | option | Conversations | 13 |
| `filters.types` | legend 3 | Project type | 12 |
| `filters.types.1` | option | Website | 7 |
| `filters.types.2` | option | Installation | 12 |
| `filters.types.3` | option | Generative | 10 |
| `filters.types.4` | option | Other | 5 |
| `filters.date` | legend 4 | Date | 4 |
| `filters.date_format` | date rows | `{Month} {YYYY}` e.g. March 2027 | 10 |
| `filters.clear` | reset button | Clear | 5 |
| `filters.apply` | submit button | Apply | 5 |
| `filters.applied` | status | {n} filters set — this sample does not filter the list | 52 |
| `search.heading` | `#search h2` | Search | 6 |
| `search.label` | input label | Search the index | 16 |
| `search.placeholder` | input placeholder | Project, studio or year | 23 |
| `search.hint` | result head | Type to search titles | 21 |
| `search.result_count` | result head | {n} titles match “{term}” | 25 |
| `search.close` | close aria-label | Close search | 12 |
| `hero.day` | day tile | 14 | 2 |
| `hero.month` | tail tile | March | 5 |
| `hero.date_sr` | visually hidden | Award of the day, 14 March | 26 |
| `hero.category` | category line | Website — Portfolio | 19 |
| `hero.title` | `#hero-title` | Halcyon — A Field Journal | 25 |
| `hero.excerpt` | excerpt | A naturalist's notebook rebuilt for the screen: pressed-paper textures, slow page turns and margin notes that bloom as you read. | 131 |
| `hero.score_label` | scorecard 1 label | Average | 7 |
| `hero.score` | scorecard 1 number | 87.4 | 4 |
| `hero.days_label` | scorecard 2 label | Days in vote | 12 |
| `hero.days` | scorecard 2 number | 06 | 2 |
| `hero.tip_score` | tooltip 1 | The jury's mean mark out of 100 across design, build, idea and content. | 70 |
| `hero.tip_days` | tooltip 2 | How long the project has been open for jury and public voting. | 62 |
| `hero.studio` | credit line | Field Office Collective | 23 |
| `hero.credits` | credits button | Credits | 7 |
| `hero.credits_list` | credits strip | Design and build: Field Office Collective · Illustration: Ines Varga · Sound: Pell Audio | 87 |
| `hero.go` | go button | Visit | 5 |
| `hero.play` | play aria-label | Play the walkthrough | 20 |
| `hero.art_alt` | art aria-label | Preview of Halcyon: a pale journal page floating over a dark, warm-lit field | 76 |
| `hero.down` | chevron aria-label | Jump to recent projects | 23 |
| `ribbon.fotd` | day ribbon band | FOTD | 4 |
| `ribbon.fotm` | month ribbon band | FOTM | 4 |
| `timeline.heading` | `#timeline-heading` | Recent projects | 15 |
| `timeline.load_more` | load button | Load more | 9 |
| `timeline.loading` | status | Loading older projects | 22 |
| `timeline.end` | status | That's the whole sample archive | 31 |
| `case.view` | veil label | View | 4 |
| `case.score_label` | case score label 1 | Score | 5 |
| `case.days_label` | case score label 2 | Days | 4 |
| `case.1` | case 1 | 13 · MAR · Saltmarsh Radio · Driftline · Of the day · 86.9 · 08 · art 1 · ribbon FOTD | — |
| `case.2` | case 2 | 12 · MAR · Quarry Notes · Studio Kestrel · Honourable · 82.1 · 09 · art 2 | — |
| `case.3` | case 3 | 11 · MAR · Ember Index — Volume Two · Parallel Works · Of the month · 91.0 · 10 · art 3 · ribbon FOTM | — |
| `case.4` | case 4 | 10 · MAR · Halfway House Records · Monoform · Honourable · 79.6 · 10 · art 4 | — |
| `case.5` | case 5 | 09 · MAR · Orchard Light · Lumen & Lathe · Of the day · 88.3 · 10 · art 5 · ribbon FOTD | — |
| `case.6` | case 6 | 08 · MAR · Paper Weather · Northfold Type · Honourable · 80.4 · 10 · art 6 | — |
| `case.7` | case 7 | 07 · MAR · Greenhouse Protocol · Orbit Assembly · Honourable · 81.7 · 10 · art 7 | — |
| `case.8` | case 8 | 06 · MAR · Tall Grass Atelier · Harbourline Studio · Honourable · 78.8 · 10 · art 8 | — |
| `case.9`–`case.16` | load-more data (JS) | 05–02 MAR, then 28–25 FEB: Copperline, Signal Garden, Low Tide Lab, Northern Index, Vellum & Vine, Static Bloom, Common Room, Night Ferry; studios reuse the fictional list above; scores 77.0–85.5; art 1–8 in order | — |
| `footer.copyright` | footer | © 2027 sample study | 19 |
| `footer.social.1` | social 1 label | Feed | 4 |
| `footer.social.2` | social 2 label | Network | 7 |
| `footer.social.3` | social 3 label | Photos | 6 |
| `footer.nav_label` | footer nav aria-label | Legal | 5 |
| `footer.nav.1` | footer link | Contact | 7 |
| `footer.nav.2` | footer link | Cookies | 7 |
| `footer.nav.3` | footer link | Privacy | 7 |
| `footer.nav.4` | footer link | Terms | 5 |
| `cookie.text` | cookie bar | This sample remembers one setting in your browser so this note stays closed. | 76 |
| `cookie.accept` | cookie button | Accept | 6 |
| `toaster.text` | toaster | Something went wrong — please try again. | 40 |
| `video.title` | modal heading | Project walkthrough | 19 |
| `video.placeholder` | modal frame | Video placeholder — no media in this sample | 43 |
| `video.close` | close aria-label | Close video | 11 |

Case row format: `day · month (3-letter, uppercase via CSS) · title · studio · award line · score · days · art recipe · ribbon (if any)`. Award line text for non-winners is "Honourable" (spec). Contact address, if ever needed: `hello@studio.example`.

---

## Information Architecture

Observed routes (from homepage links and the bundle's config):

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | homepage: award hero + timeline | this page |
| `/awards` | same timeline with awards filter preset | `nav.1` → `#` |
| `/search/` | search page | `#search` overlay |
| `/cases/<slug>` | single case | case links → `#` |
| `/about/…` (about, advertise, membership, hall of fame, jury, sponsors, editorial brand, book) | programme info | `nav.6` → `#` |
| `/account/login/`, `/account/register/`, `/account/recover/` | auth | `nav.signin` → `#` |
| `/agency-spotlight/<slug>`, `/article/<slug>`, `/classic-fwa/<slug>` | editorial | `nav.4` → `#` |
| `/contact`, `/cookie-policy`, `/privacy-statement`, `/terms-conditions` | legal | footer links → `#` |

Filter selections are virtual (no URL change); they re-fetch the timeline in the original. In the sample, every non-anchor link is `href="#"` and calls `preventDefault()` in JS; in-page anchors are `#main`, `#timeline`.

---

## Accessibility

- **Color contrast:** see Color → Pairings. Every text pairing in the build is ≥ 4.5:1 except the day stamp (`#7A7A7A` on `#E4E4E4`, 3.38:1), which is ≥ 50px bold and therefore large text (≥ 3:1). The original's `#9A9A9A` secondary text (2.81:1 on white) and red ribbon with white text (4.29:1) fail; the build replaces them with `--text-secondary` `#6B6B6B` and `--accent-fotd-ribbon` `#D43F30`.
- **Non-text contrast:** focus rings `#404040` on `#FFFFFF` (10.37:1) / `#ECECEC` (8.78:1); checkbox border `#D6D6D6` is decorative — the checked state is conveyed by the filled box (`#404040`, 10.37:1); chevron stroke `#6B6B6B` on white 5.33:1.
- **Focus indicators:** the original sets `outline: 0` on the header and logo and declares no focus style. The build:

```css
:focus { outline: none; }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.globalnav :focus-visible, .cookie-notice :focus-visible, .youtube-overlay :focus-visible, .button--go:focus-visible { outline-color: var(--focus-invert); }
.header-main :focus-visible, .scorecard__cell:focus-visible, .case__media:focus-visible { outline-offset: -4px; }
```

- **Keyboard:** tab order = skip link → burger → wordmark → filters → search → promo (not focusable; slides are text) → hero scorecard cells → credits → visit → play → chevron link → each case link (8) → load more → footer links. Skip link jumps to `<main tabindex="-1">`. Menu, filters, search and video trap focus while open; Escape closes the topmost open layer and returns focus to its trigger. Space/Enter activate all buttons (native `<button>`).
- **Landmarks:** `<header>` (banner), `<nav aria-label="Primary">` inside the menu, `<main id="main">`, `<footer>` (contentinfo) with `<nav aria-label="Legal">`, `<aside>` in the menu, `role="search"` on the search form, `role="dialog" aria-modal="true"` on the video modal. The original has no `<main>`; the build adds it.
- **Headings:** one `<h1>` (hero title); `<h2>`s: timeline (visually hidden), search heading, menu sidebar headings, video title (hidden); `<h3>` per case title.
- **ARIA:** toggles carry `aria-expanded` + `aria-controls`; closed overlays carry `aria-hidden="true"` and `inert`; tooltips `role="tooltip"` referenced by `aria-describedby`; live regions on load-more status, search result head and filter status.
- **Motion:** see Motion & Interaction → Reduced motion. The original does not honour reduced motion; the build does.
- **Alt text:** case art `role="img"` with `aria-label` "Preview of {title}"; ribbons `aria-hidden` (award stated in text); icons `aria-hidden="true" focusable="false"`; decorative overlays `aria-hidden`.
- **Target size:** all icon buttons are 60×60; checkboxes have the full label as hit area; footer links have ≥ 24px line boxes.

---

## Build Specification

### Files

- `showcase/html/thefwa/index.html` — links `../../css/thefwa/style.css`
  and `../../js/thefwa/script.js` (two levels up, exactly).
- `showcase/css/thefwa/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/thefwa/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js is-preload">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The FWA — sample awards index</title>
  <meta name="description" content="A static study of an awards index: day stamp, ribbons, hairline grid and a two-up case timeline.">
  <meta name="theme-color" content="#ECECEC">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;700&family=Barlow+Condensed:wght@300;400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/thefwa/style.css">
  <script src="../../js/thefwa/script.js" defer></script>
</head>
```

No other `<script>` tags. No CDN libraries.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton, filling every string from the copy deck (8 case `<li>`s written out in full, not generated).
2. Paste the `:root` token block and the five token-override media blocks into `style.css`.
3. Base: `box-sizing: border-box`; `html, body { margin: 0; background: var(--bg-base); color: var(--text-primary); font: 300 var(--fs-body)/var(--lh-body) var(--font-sans); }`; font smoothing; `.visually-hidden`; `.skip-link`; `:focus-visible` rules; `img, svg { display: block; }`; `button { font: inherit; }`.
4. Layout: `.app-container`, the 14-column grid helper; the space under the fixed header comes only from `#hero { margin-top: calc(var(--header-h) + var(--sp-20)); }` — do not also pad `<main>`.
5. Header: tiles, burger bars, wordmark, filter/search buttons, promo slides.
6. Hero: details column (pixel-text tiles, category, H1, excerpt, two-cell scorecard, credit row, Visit button) and art column (`art.hero`, overlay, large ribbon, play button).
7. Chevron strip, then the timeline grid and the `.case` component with all 8 art recipes and small ribbons on cases 1, 3, 5.
8. Load-more tile with pattern background, spinner and status line; footer.
9. Overlays: menu, filter panel (with checkbox component), search panel, video modal, cookie bar, toaster — all hidden by default.
10. Components' states: buttons, tiles, checkboxes, tooltips, menu links, case hover veil.
11. Keyframes + transitions from the catalog; reduced-motion block.
12. Responsive rules per breakpoint (sections list in Responsive Behavior), `(hover: none)` rules, 320px check.
13. JS: boot, header scroll, chevron, menu, filters (date list), search, slider, tooltips, credits, reveals, load-more (data array for cases 9–16), video modal, cookie bar, toaster — each in its own guarded function inside one IIFE.
14. Verify every Acceptance Criteria item at 1440×900, 768×1024, 375×812 and 320×568.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not show the error toaster on load or in normal use; it starts hidden (`visibility: hidden`, translated up).
- Do not add more than two stat cells to the hero scorecard (the cheap build's four cells overflowed the 5-column details card).
- Do not clip the ribbon label: the band must contain the whole 4-character label at both ribbon sizes.
- Do not let the cookie bar cover the footer or the hero meta row permanently — pad `body` while it is visible and hide it after Accept.
- Do not add homepage sections that the original does not have (no "Editorial" or "Jobs" sections in `<main>`; those live in the menu sidebar).
- Do not use Source Sans, Roboto, Inter or system UI fonts; use Barlow and Barlow Condensed only.
- Do not use 16px body text or weights 500/600; body is 15px/19px at 300.
- Do not add `box-shadow`, rounded corners on cells/buttons, gradients on UI chrome, or a dark theme. (The only shadows allowed are the 3px success ring and the inset 2px "current" bar on header tiles.)
- Do not center the hero title or excerpt; all hero text is left-aligned inside 30px padding.
- Do not use `#9A9A9A` for text; use `--text-secondary` `#6B6B6B`.
- Do not use floats for layout; use the 14-column CSS grid with 1px gaps.
- Do not hotlink YouTube or insert an iframe in the video modal.
- Do not use any JS library or CDN script.
- Do not animate layout properties (`width`, `height`, `top`, `left`, `margin`).

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` background computes to `rgb(236, 236, 236)` (`#ECECEC`) and `.timeline-hero__details` background to `rgb(255, 255, 255)`.
- [ ] At 1440×900, `.app-container` is 1366px wide and horizontally centred (left edge at x = 37px).
- [ ] `#hero-title` computes to Barlow, weight 300, 35px, letter-spacing −0.7px (−0.02em), colour `rgb(64, 64, 64)`, left-aligned.
- [ ] The hero day number computes to Barlow 700, 150px font-size, 130px line-height, colour `rgb(122, 122, 122)` (`#7A7A7A`), and its tile shows the 2×2 dot pattern (`::after` background is a `conic-gradient` 2px × 2px).
- [ ] The month tile shows the month name in Barlow 400 26px with the same pixel pattern, bottom-aligned with the day tile.
- [ ] `.timeline-hero__category` and every timeline award line render in Barlow Condensed, uppercase.
- [ ] The hero ribbon is 118×118 at the art cell's top-left, band fill `rgb(212, 63, 48)` (`#D43F30`), label fully visible and white.
- [ ] Timeline cases 1 and 5 show a 73×73 red ribbon, case 3 a 73×73 yellow (`#FEC917`) ribbon with `#404040` label; other cases have none.
- [ ] No element on the page has a computed `box-shadow` other than `none`, except `.multiselect__status` dot and `[aria-expanded="true"]` header tiles.
- [ ] Every cell border/gap between hero, chevron strip and timeline cells is 1px `#ECECEC`; no `border-radius` on cells or buttons.
- [ ] Body text (e.g. `.timeline-hero__excerpt`) computes to 15px / 19px Barlow 300, colour `#6B6B6B`.

### Structure

- [ ] The page contains exactly one `<h1>`, one `<main id="main">`, one `<header>`, one `<footer>`, and `<nav aria-label="Primary">` inside `#globalnav`.
- [ ] `.scorecard` contains exactly 2 `.scorecard__cell` elements.
- [ ] `.timeline__list` contains exactly 8 `<li>` elements in the HTML source.
- [ ] At 1440×900, `.timeline-hero__details` spans grid columns 1–5 and `.timeline-hero__art` columns 6–14 of the 14-column hero grid (details ≈ 487px wide, art ≈ 877px).
- [ ] `<main>` contains no section other than `#hero`, `#hero-down`, `#timeline` and `#load-more`.
- [ ] The HTML links `../../css/thefwa/style.css` and `../../js/thefwa/script.js`, and the Barlow + Barlow Condensed Google Fonts URL exactly as specified.
- [ ] `node tests/run-tests.js --slug thefwa` passes.

### Behavior

- [ ] On load, `#toaster` is not visible (computed `visibility: hidden`) and `#globalnav`, `#filters`, `#search`, `#video-modal` are hidden.
- [ ] Clicking `.burger` slides `#globalnav` down over 1000ms with `cubic-bezier(0.86, 0, 0.07, 1)`, sets `aria-expanded="true"`, morphs the bars into an X and focuses the first menu link; Escape closes it and returns focus to `.burger`.
- [ ] Hovering a `.case__media` fades the `rgba(63, 63, 63, 0.9)` veil to opacity 1 over 1000ms and raises the "View" label; the score column stays uncovered and the title colour is unchanged.
- [ ] The promo tile shows one slide at a time and advances every 4000ms with a 400ms crossfade (not at ≤ 999px, not under reduced motion).
- [ ] Scrolling `#load-more` into view (or clicking its button) shows the spinner for ≈ 600ms, then appends 4 cases; after two loads (16 cases) the button is gone and the status reads `timeline.end`.
- [ ] Focusing a `.scorecard__cell` with the keyboard shows its tooltip after 200ms; Escape hides it.
- [ ] Clicking `.play` opens the video modal with a placeholder frame and no iframe; Escape, the close button and a backdrop click close it and return focus to `.play`.
- [ ] The cookie bar slides up on first visit; after Accept it never reappears on reload (`localStorage['fwa-sample-notice'] === '1'`), and while visible the footer is not covered.
- [ ] Opening filters, typing in search, or applying filters never throws and never changes the timeline content.

### Responsive

- [ ] At 768×1024, the container is 708px, the hero stacks (details above art, art aspect 1169:747), the day stamp is 80px/65px and the timeline is still 2 columns.
- [ ] At 600×900, the timeline is 1 column (540px container) and the header shows exactly four tiles: burger, wordmark, filter icon, search icon.
- [ ] At 375×812, the container is 316px, the day stamp is 50px/40px, the hero ribbon is 73×73, and the hero meta row stacks credit above Visit.
- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320 (no horizontal overflow) with the menu, filters and search each opened in turn.
- [ ] Under `(hover: none)` the `.button--go` arrow is visible by default and tapping a scorecard cell toggles its tooltip.

### Accessibility

- [ ] The first Tab from page load focuses `#skip`, which becomes visible at top-left and moves focus to `#main` when activated.
- [ ] Every interactive element shows a visible 2px `:focus-visible` outline (`#404040` on light, `#FFFFFF` on dark surfaces); no `outline: 0` without a replacement.
- [ ] While the menu is open, Tab never leaves the header + menu; `#main` and `#site-footer` are `inert`.
- [ ] With `prefers-reduced-motion: reduce`, no transition or animation lasts longer than 0.01ms, all cases are visible immediately and the promo does not rotate.
- [ ] No text in the build uses `#9A9A9A` or `#8E8E8E` on white or `#ECECEC`; every text pairing meets the ratios in Color → Pairings.
- [ ] Every icon-only button (`.burger`, `.search-toggle`, `.play`, `.close-x`, filter icon at ≤ 719) has an accessible name from the copy deck.

---

## Sources

URLs opened by the v1 author (no network access was used for v2):

- https://thefwa.com/ — homepage (DOM captured in `tools/tmp/thefwa/playwright/homepage.html`)
- `https://thefwa.com/assets/main-0b910a23e507c5c0e897.css` — main CSS bundle (1.6 MB, 1108 at-rules, 4 unique keyframes)
- `https://thefwa.com/assets/main_patched.min.js` — main JS bundle (1.8 MB)
- `https://js.stripe.com/v3/`, `https://connect.facebook.net/en_GB/sdk.js`, Google Tag Manager and Analytics loaders
- `https://thefwa.com/api/timeline/?limit=20&offset=0`, `/api/categories`, `/api/editorials/?offset=0&limit=3`, `/api/jobs?offset=0&limit=3`, `/api/account/current`
- Case pages linked from the timeline (`https://thefwa.com/cases/<slug>`, 20 slugs at capture time)

Dump paths and repository files used for v2:

- `tools/tmp/thefwa/manifest.json` (414 files, 46 MB), `tools/tmp/thefwa/playwright/computed-styles.json` — as cited by v1
- `websites/thefwa/design.md` (v1, 2026-06-20) — primary source of observed values
- `template/design.md` (v2 template), `tests/run-tests.js`
- `showcase/html/thefwa/index.html`, `showcase/css/thefwa/style.css`, `showcase/js/thefwa/script.js` — earlier build, read only to find drift
- `fwa-hero.png` (repo root) — a screenshot of the earlier sample build, not of the original; used only to identify drift (toaster visible on load, four-cell scorecard overflowing, clipped ribbon label, cookie bar over content)

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready tokens, Barlow substitutes, page blueprint with DOM skeleton, component state tables, step-listed timelines, behaviors, copy deck, accessibility upgrades and acceptance criteria. Resolved: day-tail vs month label (month goes in the 26px tile); secondary grey darkened to `#6B6B6B`; chevron stroke made visible.
- 2026-06-20 — Initial draft by opencode.
