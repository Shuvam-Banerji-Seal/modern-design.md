# fffuel — design.md

> A structured design specification of **https://fffuel.co**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/fffuel/` (gitignored)
> **Build target:** `showcase/html/fffuel/index.html`, `showcase/css/fffuel/style.css`, `showcase/js/fffuel/script.js`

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

fffuel is a free, single-page index of roughly sixty small in-browser SVG
generators and color utilities for designers and front-end developers. The
homepage is the product: a lavender page with a rounded title card, a
layered wavy-line divider, a two-column emoji-led intro, and then a dense
mosaic of square, edge-to-edge tool tiles, each painted with its own
gradient or pattern and labelled with a triple-letter tool name. The visual
system is one HSL token ramp on hue 265 (purple) with a teal accent on hue
175, a single variable grotesk (Space Grotesk), and a light/dark switch
persisted in `localStorage`. Motion is sparse and playful: a spring-tilted
title card, a slowly turning conic badge, and color washes on tile hover.

**Category:** Gallery / tool-collection index
**Primary surface observed:** Homepage only (every tool is a child route)
**Tone:** playful, immediate, designer-to-designer, slightly geeky; emoji-led
**Framework detected (if any):** none — static HTML + Tailwind CSS 2.2.19 utilities + Alpine.js 3.13.10

### Signature traits (must survive any rebuild)

1. One HSL purple ramp (`hsl(265, 40%, L)`) drives every surface and text
   color: page `--bg` `#F4F1F9`, card `--clr-97` `#F7F4FA`, body text
   `--clr-33` `#4F3276`, card title `--clr-50` `#774DB2`.
2. A mosaic of square `aspect-ratio: 1 / 1` tool tiles with **no gaps and
   no radius**, each with its own background (flat hex, gradient or
   pattern) and a centered two-line label: Space Grotesk 500 name
   (20 → 24 → 36 px) over a 400 sub-line (14 → 18 px).
3. Triple-letter tool names (`bbbeam`, `gggleam`) set in lowercase; the
   brand wordmark follows the same rule (`fffuel`).
4. The title card: `--clr-97` surface, `24px` radius, `--shadow-micro`,
   with a 7 rem conic-gradient (teal → transparent) badge on its
   top-right corner turning once every 24 s (`turn`), and a spring
   `section-rotate` entrance after 1 s.
5. A 300 px wide wavy divider of four stacked strokes at opacity
   `.1 / .2 / .6 / 1`, `stroke-width: 7`, round caps, `currentColor`.
6. A real checkbox theme switch, fixed top-right and scaled to 75 %, that
   toggles `body.dark-theme` and persists `localStorage.theme = "dark-theme"`.
7. A thin near-black purple top bar (`--clr-10` `#180F24`) with one
   centered link line set in Space Grotesk.
8. Teal gradient round pills (`linear-gradient(to top, accent, accent-bright)`)
   for the footer social links, footer links separated by `⟡`.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy, fictional tool
  names and CSS/SVG-generated tile artwork.
- **Is not:** a copy of the original's text, tool artwork, thumbnails,
  logo or code. It is also **not** a tool: it has no search box, no
  category filters, no live generator, no toast. Those features do not
  exist on the original homepage.

---

## Visual Language

### Color

All purple values are `hsl(265, 40%, L)` resolved to hex (the v1 file's hex
approximations were computed incorrectly; the values below are exact
conversions and match the computed styles v1 quotes, e.g.
`rgb(119,77,179)` for `--clr-50` and `rgb(79,50,118)` for `--clr-33`).

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg` | `#F4F1F9` | declared literally on `:root`; page background |
| Background (elevated) | `--clr-97` | `#F7F4FA` | `hsl(265,40%,97%)`; title card surface |
| Background (subtle) | `--clr-90` | `#E4DBF0` | `hsl(265,40%,90%)`; theme-switch track (spec use) |
| Text (primary) | `--clr-33` | `#4F3276` | `hsl(265,40%,33%)`; body and intro text |
| Text (secondary) | `--clr-50` | `#774DB2` | `hsl(265,40%,50%)`; title card H1, light-tile labels |
| Text (muted) | `--clr-70` | `#AD94D1` | `hsl(265,40%,70%)`; decoration only in light mode (fails AA as text) |
| Accent | `--accent` | `#4DB2AA` | `hsl(175,40%,50%)`; pill gradient bottom, badge, sun glyph |
| Accent (hover) | `--accent-bright` | `#28BDB1` | `hsl(175,65%,45%)`; pill gradient top |
| Accent (extra) | `--accent-bright2` | `#13ECDA` | `hsl(175,85%,50%)`; pill hover top stop |
| Accent (deep) | `--accent-deep` | `#2A7E77` | `hsl(175,50%,33%)` (spec); build-only darker pill bottom stop for icon contrast |
| Primary | `--primary` | `#774DB2` | same as `--clr-50`; body halo |
| Primary @10 % | `--primary-10` | `rgba(119, 77, 178, 0.10)` | body halo end stop |
| Top bar background | `--clr-10` | `#180F24` | `hsl(265,40%,10%)` |
| Top bar text | `--clr-95` | `#F1EDF7` | `hsl(265,40%,95%)` |
| Mid purple | `--clr-40` | `#5F3D8F` | `hsl(265,40%,40%)`; top bar in dark mode |
| Light purple | `--clr-80` | `#C9B8E0` | `hsl(265,40%,80%)`; body text in dark mode |
| Deep purple | `--clr-20` | `#301F47` | `hsl(265,40%,20%)`; shadow base color `rgba(48,31,71,…)` |
| Dark card | `--clr-11` | `#1A1127` | `hsl(265,40%,11%)`; title card in dark mode |
| Border | `--border` | none | the site is borderless; no hairlines anywhere |
| White | `--white` | `#FFFFFF` | dark-tile labels, social icons, wash hover |
| Success-like | `--t-mint-bright` | `#2EDA84` | observed on one tile only; not a semantic state |
| Warning-like | `--t-amber` | `#FEBE58` | observed on one tile only; not a semantic state |
| Error | — | Not observed | — |

**Dark theme values** (`body.dark-theme` overrides):

| Token | Light | Dark | Notes |
| --- | --- | --- | --- |
| `--bg` | `#F4F1F9` | `#180F24` | v1 lists `#18150F` in its table, but its own computed-style evidence reports `rgb(24,15,36)` = `#180F24`; this spec uses `#180F24` |
| `--clr-97` | `#F7F4FA` | `#1A1127` | card surface |
| `--clr-90` | `#E4DBF0` | `#1A1127` | |
| `--clr-70` | `#AD94D1` | `#301F47` | |
| `--clr-33` (text) | `#4F3276` | `#C9B8E0` | |
| `--clr-95` (top-bar text) | `#F1EDF7` | `#F1EDF7` (spec) | original `#C9B8E0`; build keeps `#F1EDF7` for contrast |
| `--accent` | `#4DB2AA` | `#82C9C4` | `hsl(175,40%,65%)` |
| top bar bg | `--clr-10` `#180F24` | `--clr-40` `#5F3D8F` | |
| title H1 | `--clr-50` `#774DB2` | `#AD94D1` (spec) | build change: `#774DB2` on `#1A1127` is only 3.02:1 |

**Tile palette** (per-tile backgrounds chosen by hand on the original, not
from the ramp). The build uses exactly these:

| Token | Hex | Character |
| --- | --- | --- |
| `--t-navy-deep` | `#06083D` | deep navy; most common dark tile |
| `--t-navy` | `#002148` | navy |
| `--t-midnight` | `#111A4C` | midnight blue |
| `--t-violet-black` | `#15063D` | violet-black |
| `--t-indigo` | `#53558A` | muted indigo |
| `--t-magenta` | `#610070` | dark magenta |
| `--t-mint` | `#CCF8CD` | mint cream |
| `--t-bubblegum` | `#D579BE` | bubblegum |
| `--t-lime` | `#E5FFC9` | pale lime |
| `--t-ice` | `#ECF6FF` | ice blue |
| `--t-grey` | `#F4F6F9` | cool grey |
| `--t-parchment` | `#F6F4EC` | parchment |
| `--t-peach` | `#F8DDCC` | peach |
| `--t-butter` | `#FFF0B7` | butter |
| `--t-blush` | `#FFE7E6` | blush |
| `--t-rose` | `#FFE9F0` | rose |
| `--t-cream` | `#FFF3D3` | cream |
| `--t-gold` / `--t-gold-deep` | `#EEC96B` / `#DBA519` | gold pair (decorative starburst) |
| `--t-green` / `--t-green-deep` | `#7DEE6B` / `#35DB19` | lime pair (decorative starburst) |
| `--t-plum` | `#7D59B8` | gradient tile start (`linear-gradient(45deg, #7D59B8 20%, …)`) |
| `--t-aqua` / `--t-fuchsia` / `--t-yellow` | `#00FFFF` / `#FF00FF` / `#FFFF00` | the CSS keywords `aqua, fuchsia, yellow` of the observed conic tile |

- **Usage ratios (light, 1440 × 900, scrolled to the tile grid):** tile
  artwork 70–80 %, `--bg` 15–20 %, purple text 3–5 %, teal accent < 1 %.
  Above the grid (first viewport): `--bg` ≈ 70 %, title card `--clr-97`
  ≈ 15 %, text ≈ 10 %, top bar ≈ 4 %, teal badge < 1 %.
- **Pairings (WCAG 2.x contrast, computed):**

| Text | Background | Ratio | Used for | Verdict |
| --- | --- | --- | --- | --- |
| `#4F3276` | `#F4F1F9` | 9.17 | body / intro / footer | AAA |
| `#774DB2` | `#F7F4FA` | 5.52 | title card H1 | AA |
| `#4F3276` | `#F7F4FA` | 9.40 | eyebrow on card | AAA |
| `#AD94D1` | `#F4F1F9` | 2.37 | — | FAIL: never use as text in light mode |
| `#F1EDF7` | `#180F24` | 16.07 | top bar | AAA |
| `#C9B8E0` | `#180F24` | 10.08 | body text, dark | AAA |
| `#774DB2` | `#1A1127` | 3.02 | title H1, dark (original) | large-text only; build replaces |
| `#AD94D1` | `#1A1127` | 6.88 | title H1, dark (build) | AA |
| `#C9B8E0` | `#1A1127` | 9.90 | eyebrow, dark | AAA |
| `#C9B8E0` | `#5F3D8F` | 4.48 | top bar text on `--clr-40`, dark (original) | AA large only; build uses `#F1EDF7` |
| `#F1EDF7` | `#5F3D8F` | 7.13 | top bar text, dark (build) | AAA |
| `#FFFFFF` | `#4DB2AA` | 2.54 | social icon on pill (original) | FAIL 3:1 non-text |
| `#FFFFFF` | `#2A7E77` | 4.83 | social icon on build pill bottom stop | passes 3:1 |
| `#FFFFFF` | `#06083D` | 18.92 | dark-tile label | AAA |
| `#FFFFFF` | `#002148` | 16.02 | dark-tile label | AAA |
| `#FFFFFF` | `#111A4C` | 16.46 | dark-tile label | AAA |
| `#FFFFFF` | `#15063D` | 18.66 | dark-tile label | AAA |
| `#FFFFFF` | `#53558A` | 6.92 | dark-tile label | AA |
| `#FFFFFF` | `#610070` | 12.05 | dark-tile label | AAA |
| `#FFFFFF` | `#7D59B8` | 5.26 | gradient-tile label | AA |
| `#FFFFFF` | `#D579BE` | 2.87 | — | FAIL: bubblegum tiles use `#180F24` label (6.45) |
| `#774DB2` | `#CCF8CD` | 5.12 | light-tile label | AA |
| `#774DB2` | `#FFF0B7` | 5.27 | light-tile label | AA |
| `#774DB2` | `#E5FFC9` | 5.58 | light-tile label | AA |
| `#774DB2` | `#ECF6FF` | 5.50 | light-tile label | AA |
| `#774DB2` | `#F4F6F9` | 5.56 | light-tile label | AA |
| `#774DB2` | `#F6F4EC` | 5.47 | light-tile label | AA |
| `#774DB2` | `#F8DDCC` | 4.65 | light-tile label | AA |
| `#774DB2` | `#FFE7E6` | 5.11 | light-tile label | AA |
| `#774DB2` | `#FFE9F0` | 5.21 | light-tile label | AA |
| `#774DB2` | `#FFF3D3` | 5.45 | light-tile label | AA |
| `#774DB2` | `#FFFFFF` | 6.02 | wash tile label at hover | AA |
| `#4F3276` | `#EEC96B` | 6.44 | gold tile label | AA |
| `#06083D` | `#7DEE6B` | 12.90 | lime tile label | AAA |

- **Theme switching:** class `dark-theme` on `<body>`. Trigger: the
  `change` event of `#themeSwitch` (checked = light, unchecked = dark).
  Persisted as `localStorage.theme = "dark-theme"`; light removes the key.
  No transition: the swap is instant on the original and in the build.
  Tile backgrounds and tile label colors do **not** change with the theme.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (H1, title card) | `var(--font-custom)` | 400 | `var(--fs-h1)` 20px → 24px at ≥640 | 1.33 | `normal` |
| Tile name (H3 line 1) | `var(--font-custom)` | 500 | `var(--fs-tile)` 20 → 24 (≥640) → 36px (≥1024) | 1.11 (spec; 40px at 36px) | `normal` |
| Tile name XL | `var(--font-custom)` | 500 | `var(--fs-tile-xl)` 24 → 30 (≥640) → 48px (≥1024) | 1.0 | `normal` |
| Tile sub-line (span) | `var(--font-custom)` | 400 | `var(--fs-tile-sub)` 14px → 18px at ≥640 | 1.5 | `normal` |
| Body / intro paragraph | `var(--font-body)` | 400 | `var(--fs-body)` 18px → 22px at ≥640 | 1.5 | `normal` |
| Intro columns (≥768) | `var(--font-body)` | 400 | `var(--fs-columns)` 24px | 1.375 (33px) | `normal` |
| Top bar link | `var(--font-custom)` | 400 | `var(--fs-topbar)` 18 → 20 (≥640) → 24px (≥1024) | 1.33 | `normal` |
| Eyebrow (`p`, hidden ≥1280) | `var(--font-custom)` | 500 | `var(--fs-eyebrow)` 16px | 1.5 | `normal` |
| Footer copyright | `var(--font-custom)` | 700 | inherits body (18 / 22px) | 1.5 | `normal` |
| Footer links | `var(--font-body)` | 400 | inherits body (18 / 22px) | 1.5 | `normal` |
| Label / pill text | `var(--font-custom)` | 700 | `var(--fs-pill)` 14px | 20px | `-0.05em`, uppercase |

- **No fluid type:** the original uses stepped Tailwind sizes at
  breakpoints, not fluid type. The build MUST use the stepped values above
  via media queries, not `clamp()` or `vw`. Resolved px per viewport:

| Token | 375 | 768 | 1440 |
| --- | --- | --- | --- |
| `--fs-h1` | 20 | 24 | 24 |
| `--fs-tile` | 20 | 24 | 36 |
| `--fs-tile-xl` | 24 | 30 | 48 |
| `--fs-tile-sub` | 14 | 18 | 18 |
| `--fs-body` | 18 | 22 | 22 |
| `--fs-columns` | 18 | 24 | 24 |
| `--fs-topbar` | 18 | 20 | 24 |

- **Text-transform:** none anywhere except `.pill` text (uppercase; no
  text pills on the homepage). Tool names are always lowercase in markup.
- **Numerals / features:** no `font-feature-settings`; default.
- **text-wrap:** `balance` on the title H1 (spec); `pretty` on intro
  paragraphs (spec). No hyphenation (`hyphens: manual`).
- **Split markup:** none; no per-character animation anywhere.
- v1 quoted the original's H3 line-height as 40px at 36px and the
  sub-line as 28.8px at 18px; this spec keeps 40px (1.11) for names and
  rounds the sub-line to 1.5 (27px) (spec) so the two lines never touch.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Space Grotesk (self-hosted variable, 300–700) | Space Grotesk | 300..700 (variable axis) | `"Space Grotesk", "Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif` | identical family; Google Fonts serves the same open-source variable font |
| System UI stack (body) | none (system) | — | `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif` | observed stack; nothing to load |

Exact `<link>` the build MUST use (in `<head>`, after two preconnects):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap">
```

The CSS MUST NOT also `@import` the same font (the cheap build loads it
twice).

### Spacing & radius

- **Base unit:** 4px (Tailwind v2 scale).
- **Scale:** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`,
  `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`,
  `--space-10: 40px`, `--space-12: 48px`, `--space-16: 64px`,
  `--space-24: 96px`, `--space-40: 160px`.
- **Section padding:**

| Block | < 640 | ≥ 640 | ≥ 1280 |
| --- | --- | --- | --- |
| `.topbar` | `8px 72px 8px 24px` | `8px 24px` (`12px 24px` ≥ 768) | `12px 24px` |
| `.content` gutter | `0 24px` | `0 24px` | `0 24px` |
| `.title` margin-top | `--space-24` 96px | 96px | 96px |
| `.title` inner padding | `32px 24px` | `32px 24px` | `32px 24px` |
| `.separator` margin | `40px auto` | `40px auto` | `40px auto` |
| `.columns` margin | `96px auto` | `96px auto` | `96px auto` |
| `.more-tools` margin-top | 0 | 0 | 0 |
| `footer` padding | `48px 24px 48px` | `160px 24px 64px` | `160px 24px 64px` |

- **Radii:**

| Token | Value | Where |
| --- | --- | --- |
| `--radius-none` | `0` | tool tiles, top bar, footer |
| `--radius-card` | `24px` | title card |
| `--radius-pill-sm` | `8px` | `.pill` (text pill; not on homepage), skip link |
| `--radius-switch` | `50px` | theme-switch label track |
| `--radius-halo` | `77px` | fixed body halo (`body::before`) |
| `--radius-round` | `50%` | round social pills, badge, switch knob |

  Also observed but unused by the homepage build: `64px` footer callout
  pills (tool pages), `9999px` swatch dots (tool pages), `12px 12px 0 0`
  header chip clip.

- **Shadows:**

| Token | Value | Where |
| --- | --- | --- |
| `--shadow-micro` | `0 9.25px 20px 0 rgba(48, 31, 71, 0.15)` | title card |
| `--shadow-medium` | `0 2px 4px rgba(48, 31, 71, 0.047), 0 4px 9px rgba(48, 31, 71, 0.07), 0 9px 20px rgba(48, 31, 71, 0.09), 0 18px 37px rgba(48, 31, 71, 0.11), 0 37px 80px rgba(48, 31, 71, 0.15)` | round pills (5 stops; first and last stop alphas and the `37px 80px` maximum observed, intermediate stops spec) |
| `--shadow-switch` | `inset -4px 4px 15px 0 rgba(0, 0, 0, 0.4)` | theme-switch track |

- **Borders / hairlines:** none. No element on the page has a border.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-halo` | `-1` | `body::before` halo |
| `--z-base` | `0` | content |
| `--z-tile-label` | `1` | tile label above wash layer and starbursts |
| `--z-badge` | `2` | title-card badge |
| `--z-header` | `50` | fixed theme switch |
| `--z-skip` | `100` | skip link on focus |

### Iconography

- **Style:** filled, monochrome white glyphs; 24 × 24 viewBox for UI
  icons. Decorative starbursts are filled polygons in a 199 × 199 viewBox.
- **Library:** none — every glyph is hand-authored inline SVG.
- **Sizes:** social icons 24 px inside 50 px round pills; starbursts 33 %
  of the tile edge, max 128 px (observed 128 px); divider 300 px wide.
- **Inventory for the build** (original geometry, written for this spec):

| Icon | viewBox | Markup |
| --- | --- | --- |
| Photo-social (rounded square + lens) | `0 0 24 24` | `<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#FFFFFF" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#FFFFFF" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="#FFFFFF"/>` |
| Microblog (speech bubble) | `0 0 24 24` | `<path d="M4 5h16v11H9l-5 4z" fill="#FFFFFF"/>` |
| Starburst (12 points) | `0 0 199 199` | `<polygon points="99.5,4.5 115.5,39.6 147,17.2 143.3,55.7 181.8,52 159.4,83.5 194.5,99.5 159.4,115.5 181.8,147 143.3,143.3 147,181.8 115.5,159.4 99.5,194.5 83.5,159.4 52,181.8 55.7,143.3 17.2,147 39.6,115.5 4.5,99.5 39.6,83.5 17.2,52 55.7,55.7 52,17.2 83.5,39.6"/>` |
| Wave divider | `0 0 687 155` | four `<path>`s, see Components → Wave separator |
| Sun / moon | text glyphs | `☼` (U+263C) and `☾` (U+263E) as CSS `content` |

Do not draw the original platform logos; the two icons above are generic.

---

## Design Tokens

```css
:root {
  /* color — purple ramp hsl(265, 40%, L) */
  --bg: #F4F1F9;
  --clr-97: #F7F4FA;
  --clr-95: #F1EDF7;
  --clr-90: #E4DBF0;
  --clr-80: #C9B8E0;
  --clr-70: #AD94D1;
  --clr-50: #774DB2;
  --clr-40: #5F3D8F;
  --clr-33: #4F3276;
  --clr-20: #301F47;
  --clr-11: #1A1127;
  --clr-10: #180F24;
  --primary: #774DB2;
  --primary-10: rgba(119, 77, 178, 0.10);
  --white: #FFFFFF;
  /* color — teal accent hsl(175, …) */
  --accent: #4DB2AA;
  --accent-bright: #28BDB1;
  --accent-bright2: #13ECDA;
  --accent-deep: #2A7E77;
  /* semantic aliases */
  --text: var(--clr-33);
  --title: var(--clr-50);
  --card: var(--clr-97);
  --topbar-bg: var(--clr-10);
  --topbar-text: var(--clr-95);
  --switch-track: var(--clr-90);
  /* tile palette */
  --t-navy-deep: #06083D;
  --t-navy: #002148;
  --t-midnight: #111A4C;
  --t-violet-black: #15063D;
  --t-indigo: #53558A;
  --t-magenta: #610070;
  --t-mint: #CCF8CD;
  --t-bubblegum: #D579BE;
  --t-lime: #E5FFC9;
  --t-ice: #ECF6FF;
  --t-grey: #F4F6F9;
  --t-parchment: #F6F4EC;
  --t-peach: #F8DDCC;
  --t-butter: #FFF0B7;
  --t-blush: #FFE7E6;
  --t-rose: #FFE9F0;
  --t-cream: #FFF3D3;
  --t-gold: #EEC96B;
  --t-gold-deep: #DBA519;
  --t-green: #7DEE6B;
  --t-green-deep: #35DB19;
  --t-plum: #7D59B8;
  --t-aqua: #00FFFF;
  --t-fuchsia: #FF00FF;
  --t-yellow: #FFFF00;
  --t-mint-bright: #2EDA84;
  --t-amber: #FEBE58;
  /* type */
  --font-custom: "Space Grotesk", "Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif;
  --font-body: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --fs-h1: 20px;
  --fs-tile: 20px;
  --fs-tile-xl: 24px;
  --fs-tile-sub: 14px;
  --fs-body: 18px;
  --fs-columns: 18px;
  --fs-topbar: 18px;
  --fs-eyebrow: 16px;
  --fs-pill: 14px;
  --lh-tight: 1.11;
  --lh-title: 1.33;
  --lh-body: 1.5;
  --lh-columns: 1.375;
  /* space */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
  --space-40: 160px;
  --content-max: 1152px;
  --card-max: 576px;
  --columns-gap: 48px;
  /* radius */
  --radius-none: 0;
  --radius-pill-sm: 8px;
  --radius-card: 24px;
  --radius-switch: 50px;
  --radius-halo: 77px;
  --radius-round: 50%;
  /* shadow */
  --shadow-micro: 0 9.25px 20px 0 rgba(48, 31, 71, 0.15);
  --shadow-medium: 0 2px 4px rgba(48, 31, 71, 0.047), 0 4px 9px rgba(48, 31, 71, 0.07), 0 9px 20px rgba(48, 31, 71, 0.09), 0 18px 37px rgba(48, 31, 71, 0.11), 0 37px 80px rgba(48, 31, 71, 0.15);
  --shadow-switch: inset -4px 4px 15px 0 rgba(0, 0, 0, 0.4);
  --focus-ring: 0 0 0 3px #FFFFFF, 0 0 0 6px #4F3276;
  /* motion */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1.35);
  --ease-default: ease;
  --dur-press: 100ms;
  --dur-pill: 150ms;
  --dur-wash: 300ms;
  --dur-switch: 300ms;
  --dur-entrance: 750ms;
  --delay-entrance: 1000ms;
  --dur-badge: 24s;
  --dur-spin: 20s;
  /* layers */
  --z-halo: -1;
  --z-base: 0;
  --z-tile-label: 1;
  --z-badge: 2;
  --z-header: 50;
  --z-skip: 100;
  /* breakpoints (mobile-first, min-width):
     sm   640px  -> @media (min-width: 640px)
     md   768px  -> @media (min-width: 768px)
     cols 900px  -> @media (min-width: 900px)
     lg   1024px -> @media (min-width: 1024px)
     xl   1280px -> @media (min-width: 1280px) */
}

body.dark-theme {
  --bg: #180F24;
  --clr-97: #1A1127;
  --clr-90: #1A1127;
  --clr-70: #301F47;
  --clr-33: #C9B8E0;
  --accent: #82C9C4;
  --topbar-bg: var(--clr-40);
  --title: #AD94D1;
  --switch-track: #301F47;
  --focus-ring: 0 0 0 3px #180F24, 0 0 0 6px #C9B8E0;
}
```

Breakpoint overrides that MUST follow the block:

```css
@media (min-width: 640px) {
  :root { --fs-h1: 24px; --fs-tile: 24px; --fs-tile-xl: 30px; --fs-tile-sub: 18px; --fs-body: 22px; --fs-columns: 22px; --fs-topbar: 20px; }
}
@media (min-width: 768px) {
  :root { --fs-columns: 24px; }
}
@media (min-width: 1024px) {
  :root { --fs-tile: 36px; --fs-tile-xl: 48px; --fs-topbar: 24px; }
}
```

---

## Layout & Grid

- **Max content width:** `1152px` (72rem) for the intro and the mosaic,
  `margin-inline: auto`, `padding-inline: 24px` at every width.
- **Page gutter:** 24px at every breakpoint (observed `px-6`).
- **Grid (tool mosaic):** `display: grid; gap: 0;` (spec: tiles touch).
  - `< 640`: `grid-template-columns: repeat(2, minmax(0, 1fr))`
  - `≥ 640`: `repeat(3, minmax(0, 1fr))`
  - `≥ 1024`: `repeat(4, minmax(0, 1fr))`
  - `≥ 1280`: `repeat(6, minmax(0, 1fr))` (v1 describes the original
    mosaic as 6 × 11)
  - Resolved tile edge: 320 → 136px; 375 → 163.5px; 768 → 240px;
    1024 → 244px; 1280 / 1440 → 192px.
  - v1 also records `max-w-none xl:max-w-2xl 2xl:max-w-5xl` on
    `.more-tools`, which contradicts its own 6 × 11 description; this spec
    resolves to the 6-column, 1152px-wide mosaic (spec) because it is the
    observation the page's visual identity rests on.
- **Breakpoints:** mobile-first; the build MUST write base styles for
  < 640px and add `min-width` queries:

| Name | px | Media query |
| --- | --- | --- |
| sm | 640 | `@media (min-width: 640px)` |
| md | 768 | `@media (min-width: 768px)` |
| cols | 900 | `@media (min-width: 900px)` (intro becomes two columns) |
| lg | 1024 | `@media (min-width: 1024px)` |
| xl | 1280 | `@media (min-width: 1280px)` |

  Other px values seen in the original CSS (`600`, `700`, `1300`, `1536`,
  `1600`) belong to tool pages; the homepage build needs none of them.
- **Vertical rhythm:** 4px base. Major gaps: 96px above the title card,
  40px around the divider, 96px above and below the intro columns (the
  intro's bottom margin is the only space above the mosaic), 160px
  (≥ 640) above the footer content.

Page flow, top to bottom: `#topbar` (link band) → `#site-header` (fixed
theme switch, overlays) → `main#main` containing `#title` (title card) →
`.separator` (wave divider) → `#intro` (two-column emoji prose) →
`#tools` (tile mosaic) → `footer#site-footer`.

---

## Page Blueprint

### 1. Top bar (`#topbar`)

- **Purpose:** one-line promotional link band above everything.
- **Box:** `div#topbar.topbar`, `display: block; width: 100%;` background
  `var(--topbar-bg)`; padding `8px 72px 8px 24px` (< 640),
  `8px 24px` (640–767), `12px 24px` (≥ 768); `position: relative`
  (not sticky); `text-align: center`.
- **Grid placement:** full width at all breakpoints; text centered.
- **Contents:**
  1. `a.topbar__link` (`href="#"`), color `var(--topbar-text)`,
     `font-family: var(--font-custom)`, size `var(--fs-topbar)`,
     line-height 1.33, weight 400; `text-decoration: underline;
     text-decoration-color: rgba(255, 255, 255, 0.25);
     text-underline-offset: 4px` (offset spec).
  2. Inside the link: `span.topbar__emoji` (`aria-hidden="true"`, copy
     `topbar.emoji`), `display: none` < 640, `inline` ≥ 640,
     `margin-right: 8px`; then the text `topbar.text`.
- **Decoration:** none.
- **Motion:** underline alpha `0.25 → 0.75` on hover, 300ms ease.
- **Responsive:** emoji hidden < 640; text wraps to two lines at 320px
  (allowed); never truncate.

### 2. Header with theme switch (`#site-header`)

- **Purpose:** hold the only control on the page.
- **Box:** `header#site-header.main-header`, `position: fixed; top: 0;
  right: 0; z-index: var(--z-header); display: flex;
  justify-content: flex-end; align-items: center; padding: 0 8px;`
  no background.
- **Contents:**
  1. `div.main-header__inner` (`display: flex; align-items: center;
     gap: 12px; margin-top: 8px`).
  2. `div.main-header__scale` with `transform: scale(0.75);
     transform-origin: top right; padding: 7px` (padding spec, tap area).
  3. `input#themeSwitch.theme-switch__input[type=checkbox][checked]`.
  4. `label.theme-switch__label[for=themeSwitch]` with `aria-label`
     (copy `header.switchLabel`). Component spec: Components → Theme switch.
- **Responsive:** identical at every width; the top bar's 72px right
  padding (< 640) keeps text clear of the switch.

### 3. Title card (`#title`)

- **Purpose:** state what the site is in one sentence.
- **Box:** `section#title.section.title` — `max-width: var(--card-max)`
  (576px), `margin: 96px auto 0`; below 624px viewport width it uses
  `margin-inline: 24px` (card width = viewport − 48px);
  `padding: 32px 24px`; background `var(--card)`; color `var(--title)`;
  `border-radius: var(--radius-card)`; `box-shadow: var(--shadow-micro)`;
  `position: relative`; `overflow: visible`;
  `transform: rotate(-1deg)` (spec, see Animations).
- **Grid placement:** horizontally centered block at all widths.
- **Contents:**
  1. `p.title__eyebrow` (visible < 1280, `display: none` ≥ 1280),
     `var(--fs-eyebrow)` Space Grotesk 500, color `var(--text)`,
     `margin: 0 0 8px`, copy `title.eyebrow`. (v1 records a decorative
     `h2` with `text-base xl:hidden`; the build uses a `p`, see
     Accessibility.)
  2. `h1#page-title`, `var(--font-custom)` 400, `var(--fs-h1)`,
     line-height 1.33, color `var(--title)`, `text-align: left`,
     `text-wrap: balance`, `margin: 0`, copy `title.h1`. The brand word
     `fffuel` is wrapped in `<strong>` with weight 700 (spec).
- **Decoration:** `.title::after` badge — `content: ""; position: absolute;
  top: -40px; right: -40px; width: 112px; height: 112px;`
  `border-radius: 50%; background: conic-gradient(from 45deg, var(--accent), transparent);`
  `mix-blend-mode: color; z-index: var(--z-badge); pointer-events: none;`
  `animation: turn var(--dur-badge) linear infinite`. Offsets (spec); size
  (7rem), gradient, blend and timing observed.
- **Motion:** `section-rotate` entrance (750ms, spring, 1s delay,
  fill `backwards`) on the section; `turn` on the badge.
- **Responsive:** < 640 the badge is 80 × 80px with `top: -24px;
  right: -12px` (spec) so it never reaches the viewport edge.

### 4. Wave separator (`.separator`)

- **Purpose:** decorative pause between title and prose.
- **Box:** inline `<svg class="separator" width="300" height="68"
  viewBox="0 0 687 155" aria-hidden="true" focusable="false">`,
  `display: block; margin: 40px auto;` color `var(--text)`.
- **Contents:** four `<path>` elements, same shape offset by 20 units
  (exact markup in Components → Wave separator).
- **Motion:** none.
- **Responsive:** `width: 220px; height: auto` at < 640 (spec).

### 5. Intro columns (`#intro`)

- **Purpose:** explain the collection in six emoji-led paragraphs.
- **Box:** `div#intro.columns` — `max-width: var(--content-max)`;
  `margin: 96px auto; padding-inline: 24px;` color `var(--text)`;
  `font-family: var(--font-body)`; size `var(--fs-columns)`;
  line-height `var(--lh-body)` (< 768), `var(--lh-columns)` (≥ 768).
- **Grid placement:** `column-count: 1` below 900px;
  `column-count: 2; column-gap: var(--columns-gap)` (gap spec) at ≥ 900px.
- **Contents:** six `<p>` in order (`intro.p1` … `intro.p6`), each
  beginning with its emoji wrapped in `<span aria-hidden="true">` and one
  space. Paragraph `margin: 0 0 24px`; `break-inside: avoid`;
  `text-wrap: pretty`. Inline links (`a.inline-link`) inside `intro.p3`
  and `intro.p6`: color `var(--text)`, `text-decoration: underline`,
  `text-decoration-thickness: 2px`, `text-underline-offset: 3px`.
- **Decoration:** none.
- **Motion:** none (no scroll reveal on the original homepage).
- **Responsive:** font 18 → 22 (≥ 640) → 24px (≥ 768); 2 columns ≥ 900.

### 6. Tool mosaic (`#tools`)

- **Purpose:** the index; every tile links to a tool.
- **Box:** `section#tools.more-tools[aria-labelledby="tools-heading"]`;
  contains `h2#tools-heading.visually-hidden` (copy `tools.heading`) and
  `ul.more-tools__grid[role="list"]` with `list-style: none;
  max-width: var(--content-max); margin: 0 auto; padding: 0 24px`.
- **Grid placement:** see Layout & Grid (2 / 3 / 4 / 6 columns, gap 0).
  Each `li` has `margin: 0; padding: 0; min-width: 0`.
- **Contents:** exactly 30 `li > a.tile` items (spec count: 5 full rows
  of 6 at ≥ 1280, 10 rows of 3, 15 rows of 2) **written in the HTML**,
  in the order `tile.01` … `tile.30` of the Copy deck. Each:
  - `a.tile.tile--tNN` (NN = 01…30) with `href="#<name>"`, `title`
    (copy), `aspect-ratio: 1 / 1; display: grid; place-items: center;
    position: relative; overflow: hidden; text-decoration: none;
    background: <recipe>`.
  - `h3.tile__label`: `position: relative; z-index: var(--z-tile-label);
    margin: 0; padding: 0 8px; text-align: center;
    overflow-wrap: anywhere;` color per recipe.
  - `span.tile__name`: `display: block; font: 500 var(--fs-tile)/var(--lh-tight) var(--font-custom)`.
  - `span.tile__sub`: `display: block; margin-top: 4px;
    font: 400 var(--fs-tile-sub)/var(--lh-body) var(--font-custom)`.
  - Optional `mix-blend-mode` on `.tile__label` via `data-blend`.
  - Wash tiles (`.tile--wash`): `::before { content: ""; position: absolute;
    inset: 0; background-color: rgba(255, 255, 255, 0.25);
    transition: background-color var(--dur-wash) var(--ease-default); }`.
  - Tile 01 holds two `svg.spin.starburst` (gold top-left, lime
    bottom-right) with `aria-hidden="true"`.
  - Tile 11 holds one inline grain `svg.grain` filling the tile.
- **Decoration:** each tile's recipe (Assets → Substitution plan).
- **Motion:** wash crossfade 300ms; starburst `spin` 20s (spec).
- **Responsive:** columns 2/3/4/6; label sizes from tokens.

### 7. Footer (`#site-footer`)

- **Purpose:** copyright, two social pills, legal links.
- **Box:** `footer#site-footer.footer-wrapper` — `display: flex;
  flex-direction: column; align-items: center; text-align: center;
  padding: 48px 24px` (< 640) and `160px 24px 64px` (≥ 640);
  background transparent; color `var(--text)`.
- **Contents (in order):**
  1. `p.footer-copy`, Space Grotesk 700, `margin: 0 0 12px`, copy `footer.copy`.
  2. `div.footer-social` (`display: flex; gap: 12px; margin-bottom: 16px`)
     with two `a.pill.pill--round` holding the two icons, `aria-label`
     from `footer.social1` / `footer.social2`, `href="#"`.
  3. `nav.footer-links[aria-label="Legal"]` — three links (`footer.l1`,
     `footer.l2`, `footer.l3`) separated by `span[aria-hidden="true"]`
     containing `⟡`, `margin: 0 8px`.
- **Responsive:** identical stacking at all widths.

### 8. Body halo (`body::before`)

- **Purpose:** soft purple glow behind the top of the page.
- **Box:** `content: ""; position: fixed; z-index: var(--z-halo);
  width: 70vmax; height: 70vmax; top: -45vmax; left: 50%;
  transform: translateX(-50%) rotate(45deg);
  border-radius: var(--radius-halo);
  background: linear-gradient(135deg, var(--primary-10), transparent 70%);
  pointer-events: none`. Observed: fixed, rotated, 77px radius, primary →
  primary-10 gradient; geometry (spec).
- **Requirement:** `body` MUST have `isolation: isolate` so the −1 layer
  paints above the canvas and below content. Being `position: fixed`
  with `left: 50%` + translate, it never widens the page.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <div id="topbar" class="topbar">
    <a class="topbar__link" href="#"><span class="topbar__emoji" aria-hidden="true"></span></a>
  </div>
  <header id="site-header" class="main-header">
    <div class="main-header__inner">
      <div class="main-header__scale">
        <input type="checkbox" id="themeSwitch" class="theme-switch__input" checked>
        <label for="themeSwitch" class="theme-switch__label" aria-label=""></label>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <section id="title" class="section title" aria-labelledby="page-title">
      <p class="title__eyebrow"></p>
      <h1 id="page-title"><strong></strong></h1>
    </section>
    <svg class="separator" viewBox="0 0 687 155" aria-hidden="true" focusable="false">
      <path/><path/><path/><path/>
    </svg>
    <div id="intro" class="columns">
      <p><span aria-hidden="true"></span></p>                 <!-- ×6 -->
    </div>
    <section id="tools" class="more-tools" aria-labelledby="tools-heading">
      <h2 id="tools-heading" class="visually-hidden"></h2>
      <ul class="more-tools__grid" role="list">
        <li><a class="tile tile--t01" href="#" title="">
          <svg class="spin starburst starburst--gold" viewBox="0 0 199 199" aria-hidden="true" focusable="false"></svg>
          <svg class="spin starburst starburst--lime" viewBox="0 0 199 199" aria-hidden="true" focusable="false"></svg>
          <h3 class="tile__label"><span class="tile__name"></span><span class="tile__sub"></span></h3>
        </a></li>
        <li><a class="tile tile--t02" href="#" title="">
          <h3 class="tile__label"><span class="tile__name"></span><span class="tile__sub"></span></h3>
        </a></li>
        <!-- … t03 … t30 (30 total) -->
      </ul>
    </section>
  </main>
  <footer id="site-footer" class="footer-wrapper">
    <p class="footer-copy"></p>
    <div class="footer-social">
      <a class="pill pill--round" href="#" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"></svg></a>
      <a class="pill pill--round" href="#" aria-label=""><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"></svg></a>
    </div>
    <nav class="footer-links" aria-label="Legal">
      <a href="#"></a><span aria-hidden="true">⟡</span><a href="#"></a><span aria-hidden="true">⟡</span><a href="#"></a>
    </nav>
  </footer>
  <script src="../../js/fffuel/script.js" defer></script>
</body>
```

---

## Components

### Tool tile (`a.tile`)

- **Anatomy:** `li > a.tile.tile--tNN[href][title] > (svg.starburst ×0–2 | svg.grain) + h3.tile__label > span.tile__name + span.tile__sub`.
- **Sizes:** square; edge per Layout & Grid; label padding `0 8px`.
- **Tokens:** background from the tile palette; label color `--white`,
  `--clr-50`, `--clr-33`, `--clr-10` or `--t-navy-deep` per recipe.
- **Variants:** `.tile--xl` (name uses `--fs-tile-xl`; tiles 13, 19, 24),
  `.tile--wash` (white veil; tiles 05–10), blend via `data-blend`
  (`screen`, `exclusion`, `hard-light`, `color-dodge`, `lighten`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | recipe | recipe color | none | none | — |
| Hover (wash tiles) | veil `rgba(255,255,255,0.25)` → `#FFFFFF` | `--clr-50` | none | none | `background-color 300ms ease` on `::before` |
| Hover (other tiles) | unchanged | unchanged | none | none | none (the original has no lift; MUST NOT scale or translate) |
| Focus-visible | as hover | as hover | `outline: 3px solid #4F3276; outline-offset: -6px` plus `box-shadow: inset 0 0 0 9px #FFFFFF` | none | none |
| Active / pressed | as hover | as hover | as focus | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

```html
<li>
  <a class="tile tile--wash tile--t05" href="#fffrost" title="pastel blend maker">
    <h3 class="tile__label">
      <span class="tile__name">fffrost</span>
      <span class="tile__sub">pastel blends</span>
    </h3>
  </a>
</li>
```

Starburst placement inside tile 01:

```css
.starburst { position: absolute; width: 33%; max-width: 128px; height: auto; z-index: 0; }
.starburst--gold { top: -12%; left: -12%; fill: var(--t-gold); stroke: var(--t-gold-deep); stroke-width: 4; }
.starburst--lime { bottom: -12%; right: -12%; fill: var(--t-green); stroke: var(--t-green-deep); stroke-width: 4; animation-direction: reverse; }
```

### Title card (`section.title`)

- **Anatomy:** section + eyebrow `p` + H1 + `::after` badge.
- **Sizes:** max-width 576px; padding 32 / 24px; radius 24px; badge 112px
  (80px < 640).
- **Tokens:** `--card`, `--title`, `--text`, `--shadow-micro`, `--accent`,
  `--radius-card`, `--dur-badge`, `--ease-spring`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--card` | `--title` | none | `rotate(-1deg)` (spec) | — |
| Entering (1000–1750ms) | `--card` | `--title` | none | `rotate(0)` → `rotate(-1deg)` with overshoot | `section-rotate` |
| Hover | unchanged | unchanged | none | unchanged | none |
| Focus-visible | n/a (not focusable) | | | | |
| Dark theme | `#1A1127` | `#AD94D1` | none | same | instant |

### Theme switch (`.theme-switch__input` + `.theme-switch__label`)

- **Anatomy:** visually hidden checkbox (`position: absolute; opacity: 0;
  width: 1px; height: 1px; margin: 0`) + sibling label drawn as a track
  with a knob.
- **Sizes (before the 0.75 scale):** label `display: block;
  position: relative; width: 80px; height: 40px;
  border-radius: var(--radius-switch); background: var(--switch-track);
  box-shadow: var(--shadow-switch); cursor: pointer` (dimensions spec).
  Rendered size 60 × 30px.
- **Knob:** `label::after { content: "☼"; position: absolute; top: 50%;
  left: 4px; width: 32px; height: 32px; border-radius: 50%;
  background: var(--card); color: var(--accent);
  font: 700 22px/32px var(--font-custom); text-align: center;
  transform: translate3d(0, -50%, 0);
  transition: transform var(--dur-switch) var(--ease-spring); }`
  (knob size and transition spec; glyph, centering transform, accent
  color observed).
- **Dark (unchecked):** `.theme-switch__input:not(:checked) + .theme-switch__label::after
  { content: "☾"; color: var(--clr-80); transform: translate3d(40px, -50%, 0); }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (checked, light) | track `#E4DBF0`, knob `#F7F4FA` | `☼` `#4DB2AA` | inset shadow | knob x 0 | — |
| Hover | unchanged | unchanged | none | knob x +2px (spec) | 300ms spring |
| Focus-visible (input) | unchanged | unchanged | label `box-shadow: var(--shadow-switch), var(--focus-ring)` | unchanged | none |
| Active | unchanged | unchanged | ring stays | knob `scale(0.92)` added (spec) | 100ms |
| Unchecked (dark) | track `#301F47`, knob `#1A1127` | `☾` `#C9B8E0` | inset shadow | knob x 40px | 300ms spring |

### Wave separator (`svg.separator`)

Four paths, identical shape, y offsets 0 / 20 / 40 / 60 units, opacity
`.1 / .2 / .6 / 1` top to bottom, `stroke-width: 7`, round caps,
`stroke="currentColor"`; colored by `color: var(--text)` so it flips
with the theme. No states. Path data is (spec); stroke, caps, offsets and
opacities observed.

```html
<svg class="separator" width="300" height="68" viewBox="0 0 687 155" fill="none" aria-hidden="true" focusable="false">
  <path d="M4 58 C 90 18, 172 98, 258 58 S 430 18, 516 58 S 646 98, 683 58" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity="0.1"/>
  <path d="M4 78 C 90 38, 172 118, 258 78 S 430 38, 516 78 S 646 118, 683 78" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity="0.2"/>
  <path d="M4 98 C 90 58, 172 138, 258 98 S 430 58, 516 98 S 646 138, 683 98" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity="0.6"/>
  <path d="M4 118 C 90 78, 172 151, 258 118 S 430 78, 516 118 S 646 151, 683 118" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity="1"/>
</svg>
```

### Round pill (`a.pill.pill--round`)

- **Anatomy:** anchor with one 24px SVG child; `display: inline-flex;
  align-items: center; justify-content: center; width: 50px;
  height: 50px; border-radius: var(--radius-round);
  background: linear-gradient(to top, var(--accent-deep), var(--accent-bright));
  box-shadow: var(--shadow-medium); transform: rotate(1deg);`
  (original gradient is `to top, --accent → --accent-bright`; the build
  swaps the bottom stop to `--accent-deep` for icon contrast).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `to top, #2A7E77 → #28BDB1` | icon `#FFFFFF` | none | `rotate(1deg)` | — |
| Hover | `to top, #2A7E77 → #13ECDA` | icon `#FFFFFF` | none | `rotate(1deg) translateY(-2px)` (spec) | `transform 150ms ease, box-shadow 150ms ease` |
| Focus-visible | as hover | `#FFFFFF` | `box-shadow: var(--shadow-medium), var(--focus-ring)` | as hover | none |
| Active | as default | `#FFFFFF` | none | `rotate(1deg) scale(0.96)` | 100ms |
| Disabled / current | n/a | | | | |

### Top bar link (`a.topbar__link`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--topbar-bg` | `--topbar-text` | underline `rgba(255,255,255,0.25)` | none | — |
| Hover | same | same | underline `rgba(255,255,255,0.75)` | none | `text-decoration-color 300ms ease` |
| Focus-visible | same | same | `outline: 3px solid #FFFFFF; outline-offset: 4px` | none | none |
| Active | same | same | underline `#FFFFFF` | none | — |
| Disabled | n/a | | | | |

### Inline and footer text link

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text` | underline 2px `currentColor` | none | — |
| Hover | none | `--text` | underline `--accent` | none | `text-decoration-color 300ms ease` |
| Focus-visible | none | `--text` | `outline: 3px solid var(--text); outline-offset: 3px; border-radius: 2px` | none | none |
| Active | none | `--title` | underline `--title` | none | — |
| Disabled | n/a | | | | |

### Skip link (`a.skip-link`)

`position: absolute; left: 16px; top: -60px;` → `top: 16px` on
`:focus-visible`; background `var(--clr-10)`, text `#FFFFFF` (18.54:1),
Space Grotesk 500 16px, padding `8px 16px`, radius `var(--radius-pill-sm)`,
`z-index: var(--z-skip)`. Copy `a11y.skip`.

### Visually hidden utility

```css
.visually-hidden { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
```

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Alpine.js | 3.13.10 | `version:"3.13.10"` literal in `playwright/js/scripts.c0b29bd8055899a__a3d6b866.js` (47,433 B) | self-hosted bundle; reactive engine |
| Alpine `intersect` plugin | bundled | `oe.plugin(Vn)`; directive `x-intersect` | registered, no visible use on the homepage |
| Alpine `collapse` plugin | bundled | `oe.plugin(Yn)`; directive `x-collapse` | used by tool pages |
| Theme-switch handler | — | plain JS at the end of the same bundle | toggles `body.dark-theme`, `localStorage.theme` |
| Plausible Analytics | script v34 | `plausible.io/js/script.js` tag; shim `script__b916539e.js` (2,855 B) | analytics only |
| Cloudflare Web Analytics | 2024.11.0 | `beacon.min.js` (33,228 B cached) | analytics only |
| Tailwind CSS | 2.2.19 | utility classes; `styles.cac97b355f98ff6__6022e618.css` | CSS only |
| GSAP / Three / Lottie / Barba / AOS | — | searched, absent | none |

Observed theme logic (from the bundle, de-minified):

```js
var sw = document.getElementById("themeSwitch"), saved = localStorage.getItem("theme");
if (sw) {
  if (saved) { document.body.classList.add("dark-theme"); sw.checked = false; }
  sw.addEventListener("change", function (e) {
    document.body.classList.toggle("dark-theme");
    e.target.checked ? localStorage.removeItem("theme") : localStorage.setItem("theme", "dark-theme");
  });
}
```

**Build allowances:** none. The build MUST NOT load Alpine, Tailwind,
analytics or any CDN script. Everything is vanilla JS in one IIFE. If
`script.js` fails, the page still renders completely in light mode
(tiles are static HTML; the switch is a working checkbox with no effect).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `turn` | `playwright/css/home__399e4410.css:2` | 24s | `linear` | infinite; `.title::after` badge |
| `section-rotate` | `playwright/css/home__399e4410.css:7` | 750ms | `cubic-bezier(.34,1.56,.64,1.35)` | once, delay 1s, fill `backwards`; `.section.title` |
| `wiggle` | `playwright/css/home__399e4410.css:12` | 1s | `linear` | tool-page submit buttons; NOT used in the build |
| `bounce`, `bounce2`, `bounce3` | `styles.cac97b355f98ff6__6022e618.css` | not observed | not observed | tool pages; NOT used |
| `alien-nod`, `alien-rotate`, `alien-rotate-hue` | same file | 1s (`alien-nod`) | spring | tool pages; NOT used |
| `spin` (class) | not observed (class on two starburst SVGs, no rule captured) | 20s (spec) | `linear` (spec) | infinite; `.starburst.spin` |

Bodies the build needs:

```css
@keyframes turn {
  to { transform: rotate(1turn); }
}

/* observed body; it animates FROM rotate(0) TO the element's own
   transform, which the build sets to rotate(-1deg) (spec) */
@keyframes section-rotate {
  0% { transform: rotate(0); }
}

/* (spec) — the original class has no captured rule */
@keyframes spin {
  to { transform: rotate(1turn); }
}
```

Rules:

```css
.section.title { transform: rotate(-1deg); animation: section-rotate var(--dur-entrance) var(--ease-spring) var(--delay-entrance) 1 backwards; }
.section.title::after { animation: turn var(--dur-badge) linear infinite; }
.starburst.spin { animation: spin var(--dur-spin) linear infinite; transform-origin: 50% 50%; }
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla | theme class swap | `change` on `#themeSwitch` | instant, no tween |
| vanilla (spec) | pause `spin` / `turn` offscreen | IntersectionObserver | toggles `.is-offscreen` → `animation-play-state: paused` |

No JS timelines. Step list for the only sequenced motion (CSS):

1. t = 0ms: page paints; the card shows its 0 % frame `rotate(0)`
   (fill `backwards` holds it during the delay).
2. t = 1000ms: `section-rotate` runs 750ms on `#title`,
   `transform: rotate(0) → rotate(-1deg)`, spring easing overshoots to
   about −1.5° then settles.
3. t = 1750ms: card rests at `rotate(-1deg)`.
4. `#title::after` `turn` runs from t = 0 continuously, 24s per turn.
5. `.starburst` `spin` runs from t = 0, 20s per turn; lime one reversed.

### Page transitions

N/A — one-page sample. The original uses plain browser navigation between
tool routes; no transition library.

---

## Behavior & State

### Theme switch

- **Elements:** `#themeSwitch`, `.theme-switch__label`, `document.body`,
  `meta[name="theme-color"]`.
- **State:** `saved` (`null` or `"dark-theme"`); class `dark-theme` on
  `<body>`; checkbox `checked` = light.
- **Events:**
  1. Script start → read `saved`; if `"dark-theme"`, apply dark.
  2. `change` on the checkbox → apply the new theme; write or remove the
     key; update `theme-color`.
- **Pseudo-code:**
  1. `var sw = document.getElementById("themeSwitch"); if (!sw) return;`
  2. `var saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}`
  3. `function apply(dark) { document.body.classList.toggle("dark-theme", dark); sw.checked = !dark; meta.setAttribute("content", dark ? "#180F24" : "#F4F1F9"); }`
  4. `apply(saved === "dark-theme");`
  5. `sw.addEventListener("change", function () { var dark = !sw.checked; apply(dark); try { if (dark) localStorage.setItem("theme", "dark-theme"); else localStorage.removeItem("theme"); } catch (e) {} });`
- **Edge cases:** storage blocked → try/catch, no console error; no-JS →
  the checkbox toggles visually but the theme stays light (accepted); a
  light flash before dark applies is accepted (the original has it).

### Motion preference sync

- **Elements:** `document.documentElement`.
- **State:** `html.reduce-motion` when
  `matchMedia("(prefers-reduced-motion: reduce)").matches`.
- **Events:** `change` on that media query list (use `addEventListener`
  if present, else `addListener`) → toggle the class.
- **Effect:** CSS under `.reduce-motion` repeats the reduced-motion block.

### Offscreen animation pause (spec)

- **Elements:** `#title`, `.tile--t01`.
- **State:** `.is-offscreen` per element.
- **Events:** `IntersectionObserver` with `threshold: 0`,
  `rootMargin: "100px"`.
- **Pseudo-code:** `entries.forEach(function (e) { e.target.classList.toggle("is-offscreen", !e.isIntersecting); });`
  CSS: `.is-offscreen, .is-offscreen::after, .is-offscreen .starburst { animation-play-state: paused; }`.
- **Edge cases:** no `IntersectionObserver` → skip silently.

### Touch hover equivalent

- **Elements:** `.tile--wash`.
- **Behavior:** `@media (hover: none) { .tile--wash:active::before { background-color: #FFFFFF; } }`;
  no JS. The build MUST NOT add tap-to-preview logic.

### No-JS

- `<html class="no-js">`; the first statement of the script replaces it
  with `js`. No content depends on JS: tiles, intro and footer are static
  markup. (The cheap build rendered the tile grid from JS; v2 MUST NOT.)

---

## Assets

### 3D models

N/A — none in the dump (`tools/tmp/fffuel/models/` empty).

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Space Grotesk | variable 300–700 | `woff2-variations` | `playwright/fonts/SpaceGrotesk[wght]__257f8051.woff2` (49,256 B) from `/fonts/SpaceGrotesk[wght].woff2` | yes |
| Space Grotesk Regular (fallback) | 400 | `woff2` | referenced `/fonts/SpaceGrotesk-Regular.woff2`, not captured | yes |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/hhhue-3__60b81577.webp` | WebP | square tile | 14,232 B | `/images/hhhue/hhhue-3.webp` | tile thumb |
| `images/hhholographic__d24c057e.webp` | WebP | square tile | 20,270 B | `/images/hhholographic/hhholographic.webp` | tile thumb |
| `images/pppsychedelic5__fb913d6f.webp` | WebP | square tile | 14,430 B | `/images/pppsychedelic/pppsychedelic5.webp` | tile thumb |
| `images/dddoodle-3__9d515faa.webp` | WebP | square tile | 33,296 B | `/images/dddoodle-3.webp` | tile thumb |
| `images/aaabstract-2__4a97505d.webp` | WebP | square tile | 16,254 B | `/images/aaabstract/aaabstract-2.webp` | tile thumb |
| `images/wwwatercolor__6f3a2111.webp` | WebP | square tile | 19,840 B | `/images/wwwatercolor/wwwatercolor.webp` | tile thumb |
| `images/dddepth-315__ee9db33c.jpg` | JPEG | square tile | 13,415 B | `/images/dddepth-preview/dddepth-315.jpg` | tile thumb |
| `images/thumb-083__9e46cb4d.jpg` | JPEG | square tile | 65,918 B | `/images/tttexture/thumb-083.jpg` | tile thumb |

### SVGs & icons

- Inline in HTML: 2 starbursts (199 × 199 viewBox, class `spin`) on one
  tile, 1 four-stroke wave divider (687 × 155), 2 white 24 × 24 social
  glyphs in the footer.
- Standalone: 57 files in `playwright/svgs/`, one per tool-tile
  background (226 B `spinner2` to 45,393 B `bbburst`), named
  `{tool}[-n].svg`; `nnnoise-bg` uses an SVG `<filter>` (turbulence)
  for grain; `grid.svg` is an 800 × 800 line grid used as a tile backdrop.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| — | — | none (`media/` empty) |

### Substitution plan for the build

Every tile background is a CSS recipe; no image files, no hotlinks. Label
codes: **W** = `#FFFFFF`, **P** = `--clr-50` `#774DB2`, **D** = `--clr-10`
`#180F24`, **N** = `--t-navy-deep` `#06083D`, **C** = `--clr-33` `#4F3276`.

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Tile with spinning starbursts | `.tile--t01` + 2 inline starbursts | `background: linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 24px 24px, linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 24px 24px, #06083D`; stars per Components; label W |
| Grid backdrop (`grid.svg`) | CSS line grid | used inside t01 and t16 (see rows) |
| Noise tile (`nnnoise` SVG filter) | `.tile--t11` + inline grain SVG | `background: #D579BE`; child `<svg class="grain" width="100%" height="100%" aria-hidden="true" focusable="false"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#grain)" opacity="0.35"/></svg>` positioned `absolute; inset: 0`; label D |
| 8 raster tile thumbnails | wash tiles t05–t10 and gradient tiles | recipes below |
| 57 tile SVG backgrounds | CSS gradients / patterns | recipes below |
| Social icons | generic inline SVG | Iconography table |
| Logo / brand | text wordmark `fffuel` | Space Grotesk 700 inside the H1 `<strong>`; never an image |
| Favicon | inline SVG data URI | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23774DB2'/%3E%3Ccircle cx='16' cy='16' r='8' fill='%234DB2AA'/%3E%3C/svg%3E` |

Per-tile recipes (`background:` value exactly as written):

| Tile | Background | Label | Blend | Variant |
| --- | --- | --- | --- | --- |
| t02 | `conic-gradient(#00FFFF, #FF00FF, #FFFF00, #00FFFF)` | N | — | — |
| t03 | `linear-gradient(45deg, #7D59B8 20%, #D579BE 60%, #FFF0B7 100%)` | W | — | — |
| t04 | `radial-gradient(circle at 50% 50%, hsl(270, 45%, 10%) 50%, #610070 100%)` | W | — | — |
| t05 | `linear-gradient(135deg, #CCF8CD, #ECF6FF)` | P | — | wash |
| t06 | `radial-gradient(circle at 30% 30%, #FFF0B7, #F8DDCC 70%)` | P | — | wash |
| t07 | `repeating-linear-gradient(45deg, #E5FFC9 0 12px, #CCF8CD 12px 24px)` | P | — | wash |
| t08 | `conic-gradient(from 90deg, #FFE9F0, #ECF6FF, #FFF3D3, #FFE9F0)` | P | — | wash |
| t09 | `radial-gradient(#F8DDCC 2px, transparent 2.5px) 0 0 / 16px 16px, #F6F4EC` | P | — | wash |
| t10 | `linear-gradient(180deg, #ECF6FF 0%, #FFE9F0 100%)` | P | — | wash |
| t12 | `repeating-radial-gradient(circle at 0 100%, transparent 0 18px, rgba(255,255,255,0.12) 18px 20px), #002148` | W | `screen` | — |
| t13 | `radial-gradient(circle at 30% 40%, #FFFFFF 0 22%, transparent 23%), radial-gradient(circle at 60% 55%, #FFFFFF 0 28%, transparent 29%), #F4F6F9` | P | — | xl |
| t14 | `repeating-linear-gradient(90deg, transparent 0 22px, rgba(213,121,190,0.5) 22px 26px), #15063D` | W | — | — |
| t15 | `linear-gradient(90deg, transparent 49%, #2EDA84 49% 51%, transparent 51%) 0 0 / 32px 100%, #CCF8CD` | P | — | — |
| t16 | `linear-gradient(#53558A 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, #53558A 1px, transparent 1px) 0 0 / 20px 20px, #111A4C` | W | — | — |
| t17 | `radial-gradient(circle at 50% 50%, #EEC96B 0 30%, transparent 31%), #FFF0B7` | C | — | — |
| t18 | `conic-gradient(#53558A 25%, #111A4C 0 50%, #53558A 0 75%, #111A4C 0) 0 0 / 32px 32px` | W | `exclusion` | — |
| t19 | `radial-gradient(circle at 50% 60%, #D579BE 0 18%, transparent 19%), #FFE9F0` | P | — | xl |
| t20 | `linear-gradient(180deg, transparent 50%, #D579BE 50% 58%, transparent 58%), #610070` | W | `hard-light` | — |
| t21 | `linear-gradient(135deg, transparent 45%, #7DEE6B 45% 55%, transparent 55%) 0 0 / 28px 28px, #E5FFC9` | P | — | — |
| t22 | `linear-gradient(0deg, #06083D 0%, #610070 60%, #FEBE58 100%)` | W | — | — |
| t23 | `repeating-radial-gradient(circle at 50% 110%, #ECF6FF 0 10px, #CCF8CD 10px 12px)` | P | — | — |
| t24 | `radial-gradient(circle, #EEC96B 0 10%, transparent 11%) 0 0 / 40px 40px, #FFF3D3` | P | — | xl |
| t25 | `radial-gradient(circle at 50% 50%, rgba(125,238,107,0.6) 0 12%, transparent 40%), #06083D` | W | `color-dodge` | — |
| t26 | `linear-gradient(45deg, #F8DDCC 25%, transparent 25% 75%, #F8DDCC 75%) 0 0 / 30px 30px, #FFE7E6` | P | — | — |
| t27 | `linear-gradient(transparent 0 70%, #28BDB1 70% 72%, transparent 72%), #002148` | W | — | — |
| t28 | `radial-gradient(circle at 70% 30%, #FFE9F0 0 25%, transparent 26%), radial-gradient(circle at 30% 70%, #E5FFC9 0 25%, transparent 26%), #F6F4EC` | P | — | — |
| t29 | `repeating-conic-gradient(from 0deg, #111A4C 0 10deg, #53558A 10deg 20deg)` | W | `lighten` | — |
| t30 | `linear-gradient(90deg, #FEBE58, #D579BE, #7D59B8)` | W + `text-shadow: 0 1px 6px rgba(24, 15, 36, 0.45)` | — | — |

Rules: every recipe is exactly the CSS shown, applied through the class
`.tile--tNN` in the stylesheet (not inline `style`). Labels on dark tiles
are W; light tiles are P unless noted. Where a blend mode is listed the
unblended label color still passes the pairing table. The build MUST NOT
hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Motion is decorative, slow or springy, and never blocks reading.
- Durations: `--dur-press` 100ms, `--dur-pill` 150ms, `--dur-wash`
  300ms, `--dur-switch` 300ms, `--dur-entrance` 750ms after
  `--delay-entrance` 1000ms, `--dur-badge` 24s, `--dur-spin` 20s (spec).
- Easings: `--ease-spring` for entrance and switch knob; `--ease-default`
  (`ease`) for color washes and pill lift; `linear` for rotations.

### Specific behaviors

- **Wash tile hover:** `::before` background-color
  `rgba(255,255,255,0.25) → #FFFFFF`, 300ms ease; label unchanged.
- **Other tile hover:** nothing moves. No lift, scale, shadow or zoom.
- **Title card entrance:** see Animations step list.
- **Badge:** `turn`, 24s linear infinite, `mix-blend-mode: color`.
- **Starbursts:** `spin` 20s linear infinite; lime one reversed.
- **Theme switch:** knob slides 40px (pre-scale) with spring in 300ms;
  page colors swap instantly.
- **Top-bar underline:** alpha 0.25 → 0.75 in 300ms.
- **Pill hover:** −2px lift, top stop to `--accent-bright2`, 150ms.
- **Cursor:** system default; `pointer` on links and the switch label.
- **Scroll effects:** none. No parallax, no reveal-on-scroll, no
  `scroll-behavior: smooth` requirement.

### Reduced motion

The original has no reduced-motion handling; the build adds:

```css
@media (prefers-reduced-motion: reduce) {
  .section.title { animation: none; transform: rotate(-1deg); }
  .section.title::after, .starburst.spin { animation: none; }
  .tile--wash::before, .theme-switch__label::after, .pill, .topbar__link { transition: none; }
}
```

JS mirrors the query into `html.reduce-motion`, and the same rules are
repeated under `.reduce-motion` so the state is testable.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (base) | none | 24px | 2 tiles, intro 1 | body 18px, tile 20/14px, H1 20px, top-bar emoji hidden, divider 220px, badge 80px |
| sm | `(min-width: 640px)` | 24px | 3 tiles, intro 1 | body 22px, tile 24/18px, H1 24px, emoji shown, divider 300px, badge 112px, footer top 160px |
| md | `(min-width: 768px)` | 24px | 3 tiles, intro 1 | intro 24px / 1.375, top bar padding 12px |
| cols | `(min-width: 900px)` | 24px | 3 tiles, intro 2 | intro `column-count: 2` |
| lg | `(min-width: 1024px)` | 24px | 4 tiles, intro 2 | tile 36/18px, XL 48px, top bar 24px |
| xl | `(min-width: 1280px)` | 24px | 6 tiles, intro 2 | eyebrow hidden; content capped at 1152px |

Per section:

- **Top bar:** wraps freely; < 640 right padding 72px clears the switch.
- **Title card:** width `min(576px, 100vw − 48px)`; badge 80px < 640.
- **Intro:** one column < 900px, two columns ≥ 900px.
- **Mosaic:** 2 → 3 → 4 → 6 columns; tiles always square, gap 0.
- **Footer:** layout unchanged; top padding 48 → 160px.
- **320px:** tile edge 136px; name 20px; every name ≤ 8 characters
  (8 × 0.58 × 20 ≈ 93px) fits in one line. `document.documentElement.scrollWidth`
  MUST equal 320. `body { overflow-x: clip }` is a backstop only.
- **Touch:** wash effect on `:active`; the switch's tap area is
  74 × 44px via the 7px padding on `.main-header__scale`.

---

## Content & Voice

- **Tone:** direct, maker-to-maker, a little goofy. First person singular
  appears in the intro. Casual contractions ("you'll", "there's").
- **Sentence length:** 15–30 words per intro paragraph, one or two
  sentences each, always led by one emoji and a space.
- **Capitalization:** sentence case; tool names and footer links all
  lowercase; the brand `fffuel` is always lowercase, even sentence-initial.
- **Punctuation:** `&` allowed in lists; `⟡` as footer separator; no
  exclamation marks in body copy.
- **CTA vocabulary:** none; the tiles are the calls to action.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `a11y.skip` | `.skip-link` | Skip to the tools | 17 |
| `topbar.emoji` | `.topbar__emoji` | 🔥 | 1 |
| `topbar.text` | `.topbar__link` | New episode of The Render Loop, a weekly show for web builders | 62 |
| `header.switchLabel` | label `aria-label` | Switch light or dark theme | 26 |
| `title.eyebrow` | `.title__eyebrow` | free tools, no sign-up | 22 |
| `title.h1` | `#page-title` | **fffuel** gathers small, free SVG makers and color helpers for building backgrounds, patterns, textures and shapes right in your browser. | 136 |
| `intro.p1` | `#intro p:nth-child(1)` | 🚀 Here you'll find a stack of little SVG makers for quick backgrounds, patterns and shapes you can drop straight into a design. | 127 |
| `intro.p2` | p2 | 🤹 Each maker has a few knobs to turn, so what you export ends up looking like yours and not like everyone else's stock art. | 122 |
| `intro.p3` | p3 | ✨ SVG is a vector format written as plain markup, so it stays sharp at any size and usually weighs less than a photo. More in the [SVG reference]. | 146 |
| `intro.p4` | p4 | 🔧 Need a PNG instead? Export the SVG and run it through any rasterizer; the shapes survive the trip. | 99 |
| `intro.p5` | p5 | 🖼️ Most results work well as CSS backgrounds: inline them as a data URI or point your stylesheet at the file. | 108 |
| `intro.p6` | p6 | 🎨 I've also added a few [color converters] for when you need to hop between HEX, RGB and HSL. | 92 |
| `tools.heading` | `#tools-heading` (hidden) | All generators | 15 |
| `tile.01` | t01 | name `sssketch` · sub `SVG playground` · title `inline SVG sketchpad` | 8 / 14 |
| `tile.02` | t02 | `ppprism` · `conic gradients` · `conic gradient maker` | 7 / 15 |
| `tile.03` | t03 | `gggleam` · `glow gradients` · `soft glow maker` | 7 / 14 |
| `tile.04` | t04 | `hhhalo` · `radial rings` · `ring gradient maker` | 6 / 12 |
| `tile.05` | t05 | `fffrost` · `pastel blends` · `pastel blend maker` | 7 / 13 |
| `tile.06` | t06 | `bbbeam` · `light spots` · `spotlight maker` | 6 / 11 |
| `tile.07` | t07 | `ssstripe` · `stripe patterns` · `stripe pattern maker` | 8 / 15 |
| `tile.08` | t08 | `ssswirl` · `color swirls` · `swirl maker` | 7 / 12 |
| `tile.09` | t09 | `dddots` · `dot grids` · `dot grid maker` | 6 / 9 |
| `tile.10` | t10 | `vvveil` · `fade overlays` · `fade overlay maker` | 6 / 13 |
| `tile.11` | t11 | `gggrit` · `grainy textures` · `grain texture maker` | 6 / 15 |
| `tile.12` | t12 | `rrripple` · `ring ripples` · `ripple pattern maker` | 8 / 12 |
| `tile.13` | t13 (xl) | `pppuff` · `cloud puffs` · `cloud shape maker` | 6 / 11 |
| `tile.14` | t14 | `bbbars` · `bar patterns` · `bar pattern maker` | 6 / 12 |
| `tile.15` | t15 | `ssseam` · `split panels` · `divider maker` | 6 / 12 |
| `tile.16` | t16 | `gggrid` · `line grids` · `grid pattern maker` | 6 / 10 |
| `tile.17` | t17 | `sssun` · `sun discs` · `sun shape maker` | 5 / 9 |
| `tile.18` | t18 | `ccchecks` · `checkerboards` · `checker maker` | 8 / 13 |
| `tile.19` | t19 (xl) | `pppetal` · `petal shapes` · `petal maker` | 7 / 12 |
| `tile.20` | t20 | `mmmelt` · `paint drips` · `drip maker` | 6 / 11 |
| `tile.21` | t21 | `zzzigzag` · `zigzag lines` · `zigzag maker` | 8 / 12 |
| `tile.22` | t22 | `sssunset` · `horizon fades` · `sunset gradient maker` | 8 / 13 |
| `tile.23` | t23 | `wwwaves` · `wave rings` · `wave pattern maker` | 7 / 10 |
| `tile.24` | t24 (xl) | `dddisc` · `polka fields` · `polka maker` | 6 / 12 |
| `tile.25` | t25 | `ooorb` · `glow orbs` · `orb maker` | 5 / 9 |
| `tile.26` | t26 | `tttile` · `tile mosaics` · `mosaic maker` | 6 / 12 |
| `tile.27` | t27 | `lllevel` · `horizon lines` · `line maker` | 7 / 13 |
| `tile.28` | t28 | `bbbubble` · `bubble pairs` · `bubble maker` | 8 / 12 |
| `tile.29` | t29 | `ssspoke` · `ray bursts` · `ray burst maker` | 7 / 10 |
| `tile.30` | t30 | `hhhues` · `hue sweeps` · `hue sweep maker` | 6 / 10 |
| `footer.copy` | `.footer-copy` | ©2026 fffuel sample · a study build | 34 |
| `footer.social1` | pill 1 `aria-label` | Photo profile (placeholder) | 27 |
| `footer.social2` | pill 2 `aria-label` | Microblog profile (placeholder) | 31 |
| `footer.l1` | legal link 1 | privacy | 7 |
| `footer.l2` | legal link 2 | terms | 5 |
| `footer.l3` | legal link 3 | license | 7 |
| `meta.title` | `<title>` | fffuel — free SVG makers & color helpers (sample) | 49 |
| `meta.description` | meta description | A study rebuild of a playful index of free in-browser SVG generators and color tools. | 86 |

`[SVG reference]` and `[color converters]` are inline links
(`a.inline-link`, `href="#"`). All 30 tool names are fictional and follow
the original's tripled-first-letter pattern; none is a real tool name.

---

## Information Architecture

- Observed routes: `/` (the index), about 64 tool routes named after
  their tool (`/<tool>/`), utilities (`/rrrasterize/`, `/eeencode/`,
  `/rrready/`), bonus pages (`/css-selectors/`, `/svg-spinner/`),
  `/license/`, plus external podcast, privacy and terms pages.
- The sample represents `/` only. Every tile `href` is `#<name>`
  (placeholder, no target element). Top-bar, inline, social and legal
  links use `href="#"`. No link may point to the original domain.

---

## Accessibility

- **Color contrast:** see the pairing table under Color. Build changes
  versus the original: dark-mode title H1 `#AD94D1` (6.88:1 on `#1A1127`,
  original 3.02:1); dark-mode top-bar text `#F1EDF7` (7.13:1 on `#5F3D8F`,
  original 4.48:1); pill bottom stop `#2A7E77` (4.83:1 for the white icon,
  original 2.54:1); bubblegum tile t11 uses the dark label `#180F24`
  (6.45:1, white would be 2.87:1).
- **Focus indicators:** global
  `:focus-visible { outline: 3px solid var(--clr-33); outline-offset: 3px; }`;
  tiles use the inset variant (`outline-offset: -6px` + inset white 9px
  box-shadow) so the ring reads on dark and light tiles; the switch shows
  `var(--focus-ring)` on the label via
  `.theme-switch__input:focus-visible + .theme-switch__label`.
  Never `outline: none` without a replacement.
- **Keyboard:** tab order = skip link → top-bar link → theme switch →
  2 inline links → 30 tiles in reading order → 2 social pills → 3 legal
  links. Space toggles the switch (native checkbox). There is no menu,
  so no focus trap and no Escape handler are needed.
- **Skip link:** `a.skip-link[href="#main"]`, first focusable element;
  `main` has `tabindex="-1"` so focus lands there.
- **Landmarks:** `header#site-header` (banner; holds only the switch),
  `main#main`, `section#tools[aria-labelledby]`,
  `nav.footer-links[aria-label="Legal"]`, `footer#site-footer`
  (contentinfo). The top bar is a plain `div` outside the header.
- **Headings:** one `h1`; hidden `h2` for the tools; one `h3` per tile.
  The original's decorative `h2` before the `h1` becomes `p.title__eyebrow`
  (same look) to keep the outline valid.
- **Motion:** see Reduced motion; the original ignores the preference.
- **Alt text:** no `<img>`. Decorative SVGs carry `aria-hidden="true"
  focusable="false"`; emoji sit in `aria-hidden` spans; social pills use
  `aria-label`; tiles keep `title` but their accessible name is the `h3`.
- **Original gaps fixed:** invisible tile focus, no reduced motion, emoji
  read aloud, low-contrast dark title and pill icons.

---

## Build Specification

### Files

- `showcase/html/fffuel/index.html` — links `../../css/fffuel/style.css`
  and `../../js/fffuel/script.js` (two levels up, exactly).
- `showcase/css/fffuel/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/fffuel/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

- `<!doctype html>`, `<html lang="en" class="no-js">`,
  `<meta charset="utf-8">`,
  `<meta name="viewport" content="width=device-width, initial-scale=1">`,
  `<title>` = `meta.title`, `<meta name="description">` = `meta.description`,
  `<meta name="theme-color" content="#F4F1F9">`, the favicon data URI,
  the two preconnects and the Google Fonts `<link>` (Typography), then
  `<link rel="stylesheet" href="../../css/fffuel/style.css">`.
- No CDN scripts. `<script src="../../js/fffuel/script.js" defer></script>`
  is the last element of `<body>`.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

The JS line count is met by the four behaviors above written plainly with
comments (theme ≈ 40 lines, motion sync ≈ 20, offscreen pause ≈ 25,
no-js swap and helpers ≈ 15). The build MUST NOT add features to reach it.

### Build order

1. Write `:root` and `body.dark-theme` exactly as in Design Tokens, then
   the three breakpoint token overrides.
2. Base: box-sizing, `body` (`--font-body`, `--fs-body`, line-height 1.5,
   `--text`, `--bg`, `margin: 0`, `isolation: isolate`,
   `overflow-x: clip`), `body::before` halo, `.visually-hidden`,
   `.skip-link`, global `:focus-visible`.
3. HTML from the DOM skeleton with every string from the Copy deck;
   write all 30 tiles by hand in the HTML.
4. Top bar, then the fixed header and theme switch (CSS states).
5. Title card with eyebrow, H1, badge, `-1deg` rest rotation and both
   keyframes.
6. Wave separator SVG (four paths, opacities).
7. Intro columns (one column, two at 900px).
8. Tile component, then the mosaic grid (2/3/4/6 columns, gap 0).
9. The 30 tile recipes, label colors, blends, XL and wash variants, the
   starbursts and the grain SVG.
10. Footer: copyright, round pills, legal links with `⟡`.
11. Media queries in ascending order (640, 768, 900, 1024, 1280).
12. Reduced-motion block, `.reduce-motion` mirror, `(hover: none)` rule.
13. `script.js`: no-js swap, theme switch with storage and theme-color,
    motion sync, offscreen pause.
14. Check every Acceptance Criterion at 320, 375, 768, 1024, 1280, 1440.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site; do not hotlink any `fffuel.co` asset.
- Do not add a search box, category filter pills, a live blob
  generator or playground, a toast, a result counter or a `/` keyboard
  shortcut — the cheap build invented all of these; none exist here.
- Do not render the tile grid from JavaScript; all 30 tiles are static HTML.
- Do not add gaps, radius, shadows or hover lift/scale to tiles; the
  mosaic is gapless and flat.
- Do not use `clamp()` or `vw` for type sizes; sizes step at 640 and 1024.
- Do not use `repeat(auto-fill, minmax(…))` for the grid; use the fixed
  2/3/4/6 column counts.
- Do not center the H1 text; it is left-aligned inside the centered card.
- Do not set body copy in Space Grotesk; body uses the system UI stack.
- Do not load Space Grotesk twice (`@import` plus `<link>`).
- Do not reuse v1's approximate hex values (`#5F3D8F` as body text,
  `#7646B9` as title, `#46B9AF` as accent, `#18150F` as dark bg).
- Do not animate the theme swap or add a fade between themes.
- Do not set tile backgrounds with inline `style` attributes; use the
  `.tile--tNN` classes.
- Do not make the eyebrow a heading element; it is a `p`.
- Do not let the fixed switch cover top-bar text at < 640px.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 in light mode `body` computes `background-color: rgb(244, 241, 249)`.
- [ ] `#page-title` computes Space Grotesk 400, 24px, line-height ≈ 31.9px, color `rgb(119, 77, 178)`, `text-align: left` at 1440 wide.
- [ ] `#title` computes `border-radius: 24px`, background `rgb(247, 244, 250)`, width 576px at 1440, equal left and right margins (± 1px).
- [ ] `#title::after` computes 112×112px, `border-radius: 50%`, `mix-blend-mode: color`, `animation-name: turn`, `animation-duration: 24s`.
- [ ] `.separator` renders four paths with opacities 0.1 / 0.2 / 0.6 / 1 and `stroke-width` 7; width 300px at 1440, 220px at 375.
- [ ] At 1440 every `.tile` is 192×192px (± 1px), `border-radius: 0`, and the x-distance between neighbouring tiles equals the tile width (gap 0).
- [ ] At 1440 `.tile__name` computes 36px weight 500, `.tile__sub` 18px weight 400; `.tile--xl .tile__name` 48px.
- [ ] `#topbar` background computes `rgb(24, 15, 36)`, its link color `rgb(241, 237, 247)`, Space Grotesk 24px at 1440.
- [ ] `.pill--round` computes 50×50px, `border-radius: 50%`, a bottom-to-top teal gradient and `rotate(1deg)`.
- [ ] After switching to dark: `body` background `rgb(24, 15, 36)`, body text `rgb(201, 184, 224)`, `#page-title` `rgb(173, 148, 209)`; `.tile--t05` background unchanged.

### Structure

- [ ] With JS disabled, the HTML contains exactly 30 `a.tile` elements.
- [ ] Exactly one `h1`; `#tools-heading` exists and is visually hidden; every `.tile__label` is an `h3`; `.title__eyebrow` is a `p`.
- [ ] Landmarks present: `header#site-header`, `main#main`, `footer#site-footer`, `nav[aria-label="Legal"]`.
- [ ] `#themeSwitch` is `input[type=checkbox]` paired with `label[for=themeSwitch]` that has a non-empty `aria-label`.
- [ ] The page has no `input[type=search]`, no filter buttons, no `textarea`, no `input[type=range]`, no toast element.
- [ ] Stylesheet and script paths are `../../css/fffuel/style.css` and `../../js/fffuel/script.js`.
- [ ] No URL in HTML, CSS or JS contains `fffuel.co`, `plausible.io` or `cloudflareinsights.com`.
- [ ] Space Grotesk loads only through one `<link>` to `fonts.googleapis.com`; the CSS contains no `@import`.

### Behavior

- [ ] Unchecking `#themeSwitch` adds `dark-theme` to `<body>` and sets `localStorage.theme === "dark-theme"`; checking removes both.
- [ ] Reloading after choosing dark restores dark mode with the switch unchecked.
- [ ] `meta[name=theme-color]` is `#180F24` in dark mode and `#F4F1F9` in light mode.
- [ ] Hovering `.tile--t05` turns its `::before` from `rgba(255, 255, 255, 0.25)` to `rgb(255, 255, 255)` within 300ms; hovering `.tile--t02` changes no computed `transform`.
- [ ] `#title` starts its spring ≈ 1000ms after load and computes `rotate(-1deg)` (matrix ≈ `0.99985, -0.01745`) by 1800ms.
- [ ] With `localStorage` access throwing, toggling the switch logs no error.
- [ ] With JS disabled, all sections render in light mode with no blank areas.

### Responsive

- [ ] The mosaic has 2 columns at 375, 3 at 768, 4 at 1024, 6 at 1280 and 1440.
- [ ] At 320×640 `document.documentElement.scrollWidth === 320` and no `.tile__name` wraps.
- [ ] `#intro` is one column at 18px at 375, two columns at 24px at 1024.
- [ ] At 375 `.topbar__emoji` computes `display: none` and no top-bar text sits under `#site-header`'s switch.
- [ ] `.title__eyebrow` is visible at 1024 and `display: none` at 1280.

### Accessibility

- [ ] The first Tab focuses a visible skip link; activating it moves focus to `#main`.
- [ ] Every focusable element shows a visible ring on `:focus-visible`, including tiles (inset ring) and the switch label.
- [ ] With `prefers-reduced-motion: reduce`, `#title`, `#title::after` and `.starburst` compute `animation-name: none`.
- [ ] Every SVG is `aria-hidden="true"` and every emoji sits in an `aria-hidden="true"` span.
- [ ] Each AA/AAA pairing in the Color table measures ≥ 4.5:1 in the built page; the pill icon measures ≥ 3:1 against `#2A7E77`.

---

## Sources

- Dump (as recorded by v1): `tools/tmp/fffuel/playwright/homepage.html`
  (rendered DOM), `playwright/css/styles.cac97b355f98ff6__6022e618.css`
  (53,776 B), `playwright/css/home__399e4410.css` (3,100 B),
  `playwright/js/scripts.c0b29bd8055899a__a3d6b866.js` (47,433 B),
  `playwright/js/script__b916539e.js`,
  `playwright/fonts/SpaceGrotesk[wght]__257f8051.woff2`, `manifest.json`,
  `playwright/computed-styles.json` (92 elements),
  `playwright/homepage.png`, `playwright/homepage-fullpage.png`,
  `playwright/svgs/` (57 files), `playwright/images/` (8 files).
- Repository: `websites/fffuel/design.md` (v1, 2026-06-20),
  `template/design.md` (v2), `tests/run-tests.js`,
  `showcase/html/fffuel/index.html`, `showcase/css/fffuel/style.css`,
  `showcase/js/fffuel/script.js` (cheap build, read only for drift).
- No URL was opened for v2 (network to the original is blocked); no
  repo-root screenshot exists for this site.

---

## Changelog

- 2026-06-20 — Initial draft (v1) by opencode from the `tools/tmp/fffuel/` dump.
- 2026-12-18 — v2 rewrite by design.md-gen v2: exact HSL→hex values,
  dark `--bg` resolved to `#180F24`, fixed 2/3/4/6 gapless mosaic,
  30 fictional tiles with CSS recipes, contrast fixes, Do-not list
  targeting the cheap build's invented search, filters and playground.
