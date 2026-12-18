# Awwwards (Web & Interactive category index) — design.md

> A structured design specification of **https://www.awwwards.com/websites/web-interactive/**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tmp/awwwards/` (gitignored; manifest `tmp/awwwards/manifest.json`)
> **Build target:** `showcase/html/awwwards/index.html`, `showcase/css/awwwards/style.css`, `showcase/js/awwwards/script.js`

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

Awwwards is a curated gallery of well-designed websites, and the observed page is one of its category indexes: a long, infinitely scrolling grid of site thumbnails for a single category, wrapped in the gallery's own chrome. This spec describes only that chrome — promo marquee, sticky header with a mega menu and search, a title row with a live count, a filter bar with five dropdown facets, the responsive 4:3 card grid with its hover vote overlay, the loader, back-to-top control, cookie notice and footer — not the featured sites themselves. The design is an editorial, near-monochrome system: `#F8F8F8` page, white panels, one dark neutral `#222222` for all type, a single warm orange `#FA5D29` for state and affordance, and a small rainbow of tag colors used only as tiny chips and dots. Everything is set in Inter Tight at light (300), medium (500) and semibold (600) weights, with 8px radii, pill buttons and almost no shadows. The thumbnails supply all the color; the chrome stays quiet and dense so the work can be compared at a glance.

**Category:** Gallery / curated index / design directory
**Primary surface observed:** Category index `/websites/web-interactive/` (one page in the dump)
**Tone:** confident, opinionated, lightly editorial, terse
**Framework detected (if any):** none — server-rendered HTML + Webpack chunks (`webpackChunkawwwards_new`) + Stimulus.js controllers (`data-controller` / `data-action`); GSAP bundled

### Signature traits (must survive any rebuild)

1. **Quiet grey canvas, white panels.** `#F8F8F8` page background (cards sit directly on it), `#FFFFFF` header, dropdown panels and footer, `#222222` for every piece of type.
2. **Inter Tight everywhere.** One family, weights 300 / 500 / 600; body 14px light, labels 13px medium, title 22px medium.
3. **Dense 4:3 thumbnail grid.** `repeat(auto-fill, minmax(350px, 1fr))`-style grid with `30px` row gap and `20px` column gap, thumbnails at `aspect-ratio: 4 / 3` with `8px` radius, inside a `min(100% - 104px, 1816px)` container.
4. **Hover vote overlay.** On hover a thumbnail lifts 2px and reveals a three-part overlay: a "website" eyebrow + title at bottom-left, a white rounded vote pill in the center, maker avatar + name at bottom-right.
5. **Orange accent for state only.** `#FA5D29` appears on hover underlines, the open facet, the counter beside the H1 and errors — never as body copy color.
6. **Title row with live count.** The H1 category name is followed by its entry count, which pulses in orange (`aniCountPulse`, 1s × 5) when a filter opens.
7. **Five facet filter bar.** Awards / Countries / Categories / Tags / Colors, each a chevron button opening a white 8px-radius panel with a `0 0 6px rgba(0, 0, 0, 0.2)` shadow; Colors shows round swatches.
8. **Promo marquee above the header.** A 50px strip scrolling a repeated promo line right-to-left, linear, infinite.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Scope (spec):** one category index page with 12 cards at load and a
  "load more" that appends up to 8 more generated cards. No voting
  backend, no login, no preview iframe, no analytics.

---

## Visual Language

### Color

All values observed in the inline `<style>` block of
`tmp/awwwards/playwright/homepage.html` and `computed-styles.json`,
unless marked (spec).

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-primary` | `#F8F8F8` | Body and grid background |
| Background (elevated) | `--bg-white` | `#FFFFFF` | Header, dropdown panels, mega menu, footer |
| Background (subtle) | `--bg-3rd` | `#EDEDED` | Search field (`--sf-bg`), header hairline, tag chips |
| Background (dark) | `--bg-secondary` | `#222222` | Cookie popup, filled buttons |
| Background (featured) | `--color-featured` | `#F8F0EE` | Warm cream behind featured items, hover ring around vote button |
| Background (marquee) | `--marquee-bg` | `#F8F8F8` | `.marquee-top--gray` variant (see note) |
| Text (primary) | `--color-primary` | `#222222` | All type: body, headings, nav, links |
| Text (secondary) | `--color-meta` | `#6B6B6B` | (spec) bylines and meta; v1 says `#222222` "used with alpha" — the build uses a solid AA grey |
| Text (inverse) | `--color-white` | `#FFFFFF` | On `#222222` and on the hover overlay |
| Accent | `--color-orange` | `#FA5D29` | Hover underlines/bars, open facet, focus accents, errors (`--color-red`, `--color-errors` share it) |
| Accent (text, AA) | `--color-orange-text` | `#C2410C` | (spec) used when orange must be small text (link hover, counter) |
| Accent (count pulse) | `--color-count` | `#FF9667` | `aniCountPulse` fill |
| Accent (hover) | `--accent-hover` | `#FA5D29` | Same value; hover raises opacity in the original |
| Border | `--border-gray` | `#DEDEDE` | Hairlines, outline buttons, card info divider |
| Border (light) | `--border-light` | `#EDEDED` | Header bottom hairline, footer top on mobile |
| Tag: dev | `--tag-dev` | `#CE6644` | Developer award chip border |
| Tag: small | `--tag-small` | `#8EABC6` | Honorable mention chip border |
| Tag: purple | `--tag-purple` | `#726996` | Additional badge border |
| Success | `--alert-green` | `#E0F4D9` | Success strip |
| Warning | `--alert-yellow` | `#FFF083` | = learn-1 |
| Info | `--info-blue` | `#49B3FC` | Featured link accent |

**Semantic tag palette** (always small color blocks, never text color):

| Family | `-1` | `-2` | `-3` | Use |
| --- | --- | --- | --- | --- |
| Inspire (green) | `#AAEEC4` | `#C8E4D3` | `#E2F4E9` | dots / chips |
| Awards (purple) | `#502BD8` | `#6749D1` | `#917EDA` | award markers, "of the day" dot |
| Read (mustard) | `#C0AB3C` | `#CDC38B` | `#DBD6C0` | dots |
| Learn (yellow) | `#FFF083` | `#FFF9D0` | `#FFFBE2` | dots, alert fill |
| Jobs (blue) | `#74BCFF` | `#99CCFC` | `#B4D7F8` | dots |
| Connect (orange) | `#FF602C` | `#FFAE94` | `#FFC5B1` | dots |

Token names: `--tag-inspire-1..3`, `--tag-awards-1..3`, `--tag-read-1..3`,
`--tag-learn-1..3`, `--tag-jobs-1..3`, `--tag-connect-1..3`.

**Resolved contradiction (marquee):** v1's page-sequence list calls the
promo strip a "#222 strip", while the component section records the
markup class `marquee-top--gray` with `--marquee-bg: #F8F8F8` and `#222`
text. The markup class is the stronger evidence: the build uses the
light variant (`#F8F8F8` background, `#222222` text) with a 1px
`#EDEDED` bottom hairline (spec) so it separates from the white header.

**Dark scope (observed, not used on this page):** a parent scope can set
`--color-primary: #EEEEEE; --bg-primary: #121212;` for dark blocks. The
observed page is light; the build does not implement a dark theme.

- **Usage ratios (spec estimate, 1440×900):** `#F8F8F8` ~40 %,
  thumbnails (generated color) ~45 %, `#FFFFFF` ~10 %, `#222222` text
  ~4 %, orange < 1 %.
- **Pairings (computed WCAG contrast):**
  - `#222222` on `#F8F8F8` — 14.98; on `#FFFFFF` — 15.91; on `#EDEDED` — 13.59; on `#F8F0EE` — 14.16
  - `#FFFFFF` on `#222222` — 15.91 (cookie popup, filled buttons)
  - `#6B6B6B` on `#F8F8F8` — 5.02; on `#FFFFFF` — 5.33 (meta)
  - `#FA5D29` on `#F8F8F8` — 2.97; on `#FFFFFF` — 3.15 (FAILS for text — v1's "3.5:1" was wrong; orange is used for non-text accents only)
  - `#C2410C` on `#F8F8F8` — 4.88; on `#FFFFFF` — 5.18 (orange text in the build)
  - `#FF9667` on `#F8F8F8` — 2.02 (pulse flash only, ≤ 5s)
  - `#222222` on `#FA5D29` — 5.05; `#FFFFFF` on `#FA5D29` — 3.15 (FAILS: never white text on orange)
  - `#FFFFFF` on `#502BD8` — 7.84 (awards chip)
  - `#CE6644` on `#FFFFFF` — 3.74 (chip border only, text stays `#222222`)
  - `#8EABC6` on `#FFFFFF` — 2.39 (border only)
  - `#222222` on `#AAEEC4` 11.92 / `#FFF083` 13.67 / `#74BCFF` 7.86 / `#FFAE94` 8.89 / `#917EDA` 4.70 (text on tag fills)
  - `#FFFFFF` on overlay `rgba(34, 34, 34, 0.55)` over any thumbnail — ≥ 4.5 assumed only because the overlay gradient reaches `rgba(34, 34, 34, 0.85)` behind text (see Card).
- **Theme switching:** none.

### Typography

One family: Inter Tight (self-hosted variable TTF in the original;
113/113 captured elements report `font-family: "Inter Tight"`).

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (H1, page title) | `var(--font-sans)` | 500 | `var(--fs-title)` = `clamp(18px, 16.5915px + 0.2817vw, 22px)` | 1.3 | `0` |
| Counter (after H1) | `var(--font-sans)` | 700 | `var(--fs-title)` | 1.3 | `-0.15em` → build `-0.02em` (see note) |
| H2 (section, display scale) | `var(--font-sans)` | 600 | `var(--fs-display)` = `clamp(26px, 17.5493px + 1.6901vw, 50px)` | 1.1 | `-0.01em` (spec) |
| H3 (card title in overlay) | `var(--font-sans)` | 600 | `var(--fs-md)` = `18px` (`--text-size-medium`) | 1.2 | `0` |
| Card name (info row) | `var(--font-sans)` | 500 | `13.3px` | 1.2 | `0` |
| Body L (lead-in) | `var(--font-sans)` | 300 | `15px` | 1.6 | `0` |
| Body | `var(--font-sans)` | 300 | `var(--fs-primary)` = `14px` | 1.4 | `0` |
| Body S / caption | `var(--font-sans)` | 400 | `var(--fs-small)` = `11px` | 1.4 | `0` |
| Label / nav | `var(--font-sans)` | 500 | `13.3px` | 1 | `0` |
| Facet button | `var(--font-sans)` | 500 | `13px` | 1 | `0.04em`, uppercase (spec, after observed uppercase CTAs) |
| Button small | `var(--font-sans)` | 500 | `13px` | 1 (height fixed) | `0` |
| Button large | `var(--font-sans)` | 500 | `18px` | 1 | `0` |
| Eyebrow ("website" in overlay) | `var(--font-sans)` | 500 | `11px` | 1.4 | `0.06em`, uppercase |
| Dropdown item | `var(--font-sans)` | 400 | `15px` | 1.4 | `0` |
| Mono | — | — | — | — | — (none observed; none used) |

Resolved fluid sizes (px) at 375 / 768 / 1440:

| Token | 375 | 768 | 1440 |
| --- | --- | --- | --- |
| `--fs-title` | 18 | 18.75 | 20.65 |
| `--fs-display` | 26 | 30.53 | 41.89 |
| `--fs-huge` (`clamp(30px, 3.9437px + 5.2113vw, 104px)`, observed, unused in sample) | 30 | 43.97 | 78.98 |

`--fs-title` reaches 22px at 1920px wide.

**Notes:**

- **Title weight:** v1 gives the H1 as 500 in two places and 600 in one;
  the build uses 500.
- **Counter tracking:** observed `letter-spacing: -0.15em` on the counter
  makes digits collide in Inter Tight at 20px; the build uses `-0.02em`
  (spec) and keeps the weight 700. The counter is rendered from the H1's
  `data-count` attribute (see Page Blueprint §4).
- **Numbers:** thousands separated by a thin space in the counter
  (`10 336` style); the build formats with `toLocaleString("en-US")`
  and replaces commas with U+202F (spec). `font-variant-numeric: tabular-nums` on counts.
- **Case:** sentence case for titles and labels; uppercase only for
  facet buttons, the vote pill and the overlay eyebrow.
- No split-text markup; no `text-wrap` rules observed — build adds
  `text-wrap: pretty` to the lead-in (spec).
- `-webkit-font-smoothing: antialiased` on `html` (spec).

**Weight tokens (observed):** `--font-light: 300`, `--font-normal: 400`,
`--font-medium: 500`, `--font-bold: 600`, `--font-extrabold: 700`,
`--font-black: 800`.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Inter Tight (self-hosted variable TTF, 567 KB) | Inter Tight | 300, 400, 500, 600, 700 | `"Inter Tight", "Inter", "Helvetica Neue", Arial, sans-serif` | Same family is on Google Fonts; no substitution needed. |
| Roboto (reCAPTCHA iframe only) | — | — | — | Third-party; not used. |

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Spacing & radius

- **Base unit:** 4px; observed steps 4, 8, 12, 16, 20, 24, 30, 32, 40,
  48, 52, 60, 72, 96 px.
- **Tokens:** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`,
  `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`,
  `--space-7: 30px`, `--space-8: 32px`, `--space-10: 40px`,
  `--space-12: 48px`, `--space-13: 52px`, `--space-15: 60px`,
  `--space-18: 72px`, `--space-24: 96px`.
- **Layout variables (observed):** `--innerWidth: 1816px`,
  `--pad-inner: 52px`, `--gutter: 20px`, `--header-height: 71px`
  (54px at ≤1270), `--header-mt: 8px`, `--minthumb: 350px`,
  `--sf-height: 42px`.
- **Page inset (spec per breakpoint):** `--pad-inner` = 20px (<768),
  32px (768–1269), 52px (≥1270). Container:
  `.inner { width: min(100% - var(--pad-inner) * 2, var(--innerWidth)); margin-inline: auto; }`.
- **Section spacing:** title row `padding-top: clamp(20px, 3vw, 40px)`
  (spec); filter bar `margin-bottom: clamp(20px, 3vw, 40px)` (observed);
  grid `row-gap: 30px`; footer `padding-top: clamp(40px, 6vw, 80px)`
  (observed), `padding-bottom: 40px` (spec).
- **Radii:** `--rounded-small: 4px` (tag chips), `--rounded-normal: 8px`
  (thumbnails, inputs, dropdowns, cookie popup), `--rounded-large: 16px`
  (figure rollover container on large cards; build: Explore mega menu),
  `--button-rounded: 8px` (square buttons), `--button-rounded-full: 72px`
  (pill buttons), `--rounded-circle: 50%` (avatars, swatches, back-to-top).
- **Shadows:** `--shadow-dropdown: 0 0 6px 0 rgba(0, 0, 0, 0.2)` (facet
  panels, mega menu); `--shadow-cta: 10px 10px 20px -10px rgba(34, 34, 34, 0.4)`
  (observed on a hero CTA; build: vote pill hover). No other elevation.
- **Borders:** `1px solid #DEDEDE` (outline buttons, info dividers);
  `1px solid #EDEDED` (header bottom, marquee bottom); `1px solid #222222`
  (back-to-top circle); v1 notes some hairlines at `0.5px` — the build
  uses 1px everywhere (spec).
- **Button heights (observed set):** 32 / 42 / 48 / 60 / 72 px. Build:
  `--btn-h-xs: 32px` (chips/density toggles), `--btn-h-sm: 42px`
  (header buttons, vote pill, cookie accept), `--btn-h-md: 48px`
  (load more).
- **Z-index layers:**

| Layer | Token | Value |
| --- | --- | --- |
| Grid content | `--z-base` | 1 |
| Card overlay | `--z-overlay` | 2 |
| Facet dropdown | `--z-dropdown` | 3 (observed `z-index: 3`) |
| Back-to-top | `--z-bt` | 9 (observed) |
| Cookie popup | `--z-cookie` | 10 (observed) |
| Sticky header | `--z-header` | 20 (spec) |
| Mobile nav drawer | `--z-drawer` | 30 (spec) |
| Skip link | `--z-skip` | 100 (spec) |

### Iconography

- **Style:** flat single-color, stroke+fill hybrid, drawn on
  `viewBox="0 0 20 20"`, `currentColor`.
- **Library:** in-house SVG sprite, 83 symbols
  (`sprite-icons.svg?v=3`), referenced with `<use>`.
- **Sizes:** 14px inline (vote arrow, chevrons), 20px feature, 30×16 footer glyph.
- **Live glyphs on the page:** `arrow-dd`, `lupe`, `arrow`, `hamburger`,
  `close`.
- **Inventory for the build** (inline `<svg width="0" height="0">`
  sprite with `<symbol>`s, referenced by `<use href="#i-…">`; paths
  written for the build):

| Symbol id | Use | Path(s) (viewBox `0 0 20 20`) |
| --- | --- | --- |
| `i-arrow-dd` | facet + Explore chevrons | `<path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` |
| `i-lupe` | search | `<circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>` |
| `i-arrow` | vote pill, marquee, links | `<path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` |
| `i-hamburger` | mobile menu | `<path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>` |
| `i-close` | drawer, cookie | `<path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>` |
| `i-up` | back-to-top | `<path d="M10 16V4M5 9l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` |
| `i-grid-3` | density toggle (3 cols) | `<rect x="2" y="3" width="4" height="14" rx="1"/><rect x="8" y="3" width="4" height="14" rx="1"/><rect x="14" y="3" width="4" height="14" rx="1"/>` (fill currentColor) |
| `i-grid-4` | density toggle (4 cols) | `<rect x="1.5" y="3" width="3" height="14" rx="1"/><rect x="6.5" y="3" width="3" height="14" rx="1"/><rect x="11.5" y="3" width="3" height="14" rx="1"/><rect x="16.5" y="3" width="2.5" height="14" rx="1"/>` (fill currentColor) |
| `i-bookmark` | collect button | `<path d="M6 3h8v14l-4-3-4 3V3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>` |

The Awwwards logo (header SVG) and the 30×16 footer glyph are NOT
drawn; the build uses a text wordmark (Components → Wordmark). Social
icons in the footer are replaced by text links.

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --bg-primary: #F8F8F8;
  --bg-white: #FFFFFF;
  --bg-3rd: #EDEDED;
  --bg-secondary: #222222;
  --color-featured: #F8F0EE;
  --marquee-bg: #F8F8F8;
  --color-primary: #222222;
  --color-primary-rgb: 34, 34, 34;
  --color-meta: #6B6B6B;
  --color-white: #FFFFFF;
  --color-orange: #FA5D29;
  --color-orange-text: #C2410C;
  --color-count: #FF9667;
  --accent-hover: #FA5D29;
  --border-gray: #DEDEDE;
  --border-light: #EDEDED;
  --tag-dev: #CE6644;
  --tag-small: #8EABC6;
  --tag-purple: #726996;
  --alert-green: #E0F4D9;
  --alert-yellow: #FFF083;
  --info-blue: #49B3FC;
  --tag-inspire-1: #AAEEC4; --tag-inspire-2: #C8E4D3; --tag-inspire-3: #E2F4E9;
  --tag-awards-1: #502BD8;  --tag-awards-2: #6749D1;  --tag-awards-3: #917EDA;
  --tag-read-1: #C0AB3C;    --tag-read-2: #CDC38B;    --tag-read-3: #DBD6C0;
  --tag-learn-1: #FFF083;   --tag-learn-2: #FFF9D0;   --tag-learn-3: #FFFBE2;
  --tag-jobs-1: #74BCFF;    --tag-jobs-2: #99CCFC;    --tag-jobs-3: #B4D7F8;
  --tag-connect-1: #FF602C; --tag-connect-2: #FFAE94; --tag-connect-3: #FFC5B1;
  --overlay: linear-gradient(to top, rgba(34, 34, 34, 0.85) 0%, rgba(34, 34, 34, 0.35) 45%, rgba(34, 34, 34, 0.2) 100%);

  /* ---------- type ---------- */
  --font-sans: "Inter Tight", "Inter", "Helvetica Neue", Arial, sans-serif;
  --fs-small: 11px;
  --fs-label: 13.3px;
  --fs-button: 13px;
  --fs-primary: 14px;
  --fs-lead: 15px;
  --fs-md: 18px;
  --fs-large: 22px;
  --fs-title: clamp(18px, 16.5915492958px + 0.2816901408vw, 22px);
  --fs-display: clamp(26px, 17.5492957746px + 1.6901408451vw, 50px);
  --fs-huge: clamp(30px, 3.9436619718px + 5.2112676056vw, 104px);
  --font-light: 300;
  --font-normal: 400;
  --font-medium: 500;
  --font-bold: 600;
  --font-extrabold: 700;
  --lh-tight: 1;
  --lh-head: 1.2;
  --lh-title: 1.3;
  --lh-body: 1.4;
  --lh-lead: 1.6;
  --ls-caps: 0.04em;
  --ls-eyebrow: 0.06em;
  --ls-count: -0.02em;

  /* ---------- space & layout ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 30px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-13: 52px;
  --space-15: 60px;
  --space-18: 72px;
  --space-24: 96px;
  --innerWidth: 1816px;
  --pad-inner: 20px;           /* 32px ≥768, 52px ≥1270 */
  --gutter: 20px;
  --row-gap: 30px;
  --minthumb: 350px;
  --header-height: 54px;       /* 71px ≥1270 */
  --marquee-h: 50px;
  --sf-height: 42px;
  --btn-h-xs: 32px;
  --btn-h-sm: 42px;
  --btn-h-md: 48px;

  /* ---------- radius, border, shadow ---------- */
  --rounded-small: 4px;
  --rounded-normal: 8px;
  --rounded-large: 16px;
  --button-rounded: 8px;
  --button-rounded-full: 72px;
  --rounded-circle: 50%;
  --hairline: 1px solid #DEDEDE;
  --hairline-light: 1px solid #EDEDED;
  --shadow-dropdown: 0 0 6px 0 rgba(0, 0, 0, 0.2);
  --shadow-cta: 10px 10px 20px -10px rgba(34, 34, 34, 0.4);
  --focus-ring: 2px solid #C2410C;
  --focus-ring-inverse: 2px solid #FFFFFF;
  --focus-offset: 2px;

  /* ---------- motion ---------- */
  --ease-std: ease;
  --ease-linear: linear;
  --ease-io: ease-in-out;
  --ease-out: ease-out;
  --ease-reveal: cubic-bezier(0, 1, 0.5, 1);
  --dur-fast: 300ms;
  --dur-cookie: 400ms;
  --dur-reveal: 600ms;
  --dur-marquee: 4s;            /* observed per loop; see Behavior for width rule */
  --dur-shiny: 6s;
  --dur-pulse: 1s;
  --dur-spin: 600ms;

  /* ---------- layers ---------- */
  --z-base: 1;
  --z-overlay: 2;
  --z-dropdown: 3;
  --z-bt: 9;
  --z-cookie: 10;
  --z-header: 20;
  --z-drawer: 30;
  --z-skip: 100;
}

/* Breakpoints (mobile-first, min-width; cannot be custom properties):
   sm   @media (min-width: 576px)    grid 2 columns
   md   @media (min-width: 768px)    pad 32px, filter bar 2 columns, density toggles shown
   lg   @media (min-width: 1100px)   grid 3 columns
   xl   @media (min-width: 1270px)   header 71px, desktop nav, pad 52px
   xxl  @media (min-width: 1490px)   grid follows data-cols (4 default)
   xxxl @media (min-width: 1600px)   all 12 nav items + full search field */
```

---

## Layout & Grid

- **Max content width:** `1816px` (`--innerWidth`), via
  `.inner { width: min(100% - var(--pad-inner) * 2, var(--innerWidth)); margin-inline: auto; }`.
- **Page inset:** `--pad-inner` 20 / 32 / 52 px (spec at <768 and
  768–1269; 52px observed at desktop).
- **Card grid (observed):** `grid-template-columns: repeat(auto-fill, minmax(var(--minthumb), 1fr)); gap: 30px var(--gutter);`
  with `data-cols` = 2 / 3 / 4 overriding. Because `auto-fill` only
  reaches 4 columns at an inner width ≥ 1460px, the build uses explicit
  columns (spec) so every viewport is deterministic:

| Viewport | `grid-template-columns` |
| --- | --- |
| < 576 | `1fr` |
| 576–1099 | `repeat(2, minmax(0, 1fr))` |
| 1100–1489 | `repeat(3, minmax(0, 1fr))` |
| ≥ 1490, `data-cols="4"` (default) | `repeat(4, minmax(0, 1fr))` |
| ≥ 1490, `data-cols="3"` | `repeat(3, minmax(0, 1fr))` |
| ≥ 768 and < 1490, `data-cols="4"` chosen | unchanged from the row above for that width (toggle only matters ≥ 1490) |

  `gap: var(--row-gap) var(--gutter)` (30px 20px) at every width.
- **Filter bar grid:** `display: grid; grid-template-columns: auto 1fr;
  column-gap: var(--space-10); align-items: start;` (observed
  `grid-auto-columns: auto 1fr`) at ≥768; single column below.
- **Breakpoints observed in the stylesheet:** `max-width` 576, 768,
  1000, 1024, 1100, 1270, 1490, 1578; `min-width` 768, 1270, 1600.
  The original is mostly desktop-first. The build is **mobile-first**
  (spec) with these queries only:

| Name | Query |
| --- | --- |
| sm | `@media (min-width: 576px)` |
| md | `@media (min-width: 768px)` |
| lg | `@media (min-width: 1100px)` |
| xl | `@media (min-width: 1270px)` |
| xxl | `@media (min-width: 1490px)` |
| xxxl | `@media (min-width: 1600px)` |

- **Vertical rhythm:** loose; spacing from tokens only.

**Resolved contradictions:**

1. Grid column count: v1 says both "1 column below 768" and "2 columns
   at 768 / single column at 576". The build uses 1 column below 576
   and 2 columns from 576 (the explicit `max-width: 576px` rule is
   the mobile single-column rule).
2. Filter bar sides: v1's page-sequence puts the lead-in copy left and
   facets right, but the markup records the lead-in inside
   `.l-filters__right`. The build puts facets in the left (`auto`)
   column and the lead-in in the right (`1fr`) column, and moves the
   density toggles (`ul.breadcrumb-filters__grid`, part of the title
   row's markup) to the right end of the title row.
3. Back-to-top: class `bt-nav--left` but computed `bottom: 40px; right: 40px`.
   The build follows the computed position (right).

**Page flow, top to bottom:** `.skip-link` → `.marquee-top` →
`header#header` (sticky) → `#mobile-nav` drawer (hidden) →
`main#main`: `section.page-head` → `section.l-filters` →
`section.grid-section` (grid, loader, load more) → `footer#footer` →
fixed `.bt-nav` and `.cookies-popup`.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- `a.skip-link[href="#main"]`, `position: absolute; left: var(--pad-inner);
  top: -60px; z-index: var(--z-skip);` focus → `top: 8px`. Style:
  dark pill button (Components → Button `--dark`). Copy `a11y.skip`.

### 1. Promo marquee (`div.marquee-top.marquee-top--gray`)

- **Purpose:** rotating promo for a paid membership.
- **Box:** full-bleed; `height: var(--marquee-h)` (50px);
  `background: var(--marquee-bg); color: var(--color-primary);
  border-bottom: var(--hairline-light); overflow: hidden; position: relative;`
  Not sticky (scrolls away).
- **Contents:**
  1. `div.marquee-top__wrapper` — `display: flex; width: max-content;
     height: 100%; align-items: center;` holds two identical
     `div.marquee-top__set` (second `aria-hidden="true"`), each with 6
     `div.marquee-top__item` (`display: inline-flex; align-items: center;
     gap: var(--space-2); padding: 0 var(--space-6); white-space: nowrap;
     font: 300 14px/1 var(--font-sans);`): `strong` (600) copy
     `promo.name`, `svg.marquee-top__ico` (`#i-arrow`, 14px), `span`
     copy `promo.offer`. Between items a 4px dot `span.marquee-top__sep`
     (`#222222`, opacity 0.3, spec).
  2. `a.item-link` — `position: absolute; inset: 0;` overlay link
     (`href="#footer"`), `aria-label` copy `promo.aria` (the original's
     overlay link was empty; the build labels it).
- **Motion:** `aw-marquee` (Animations), run only while the strip
  intersects the viewport (Behavior → Marquee).
- **Responsive:** `display: none` below 576 (observed); shown ≥576.

### 2. Header (`header#header.site-header`)

- **Purpose:** brand, primary nav with Explore mega menu, search,
  account actions.
- **Box:** `position: sticky; top: 0; z-index: var(--z-header);
  height: var(--header-height);` (54px; 71px at ≥1270);
  `background: var(--bg-white); border-bottom: var(--hairline-light);`
- **Inner (`.inner.header-main`):** `height: 100%; display: flex;
  align-items: center; gap: var(--space-6);`
- **Contents (left → right):**
  1. `button.header-main__hamburger` — 40×40, `#i-hamburger` 20px,
     visible <1270 only; `aria-controls="mobile-nav" aria-expanded="false"`,
     label `a11y.menuOpen`.
  2. `a.wordmark` (href `#top`) — Components → Wordmark.
  3. `nav.nav-header-main[aria-label="Primary"]` (visible ≥1270,
     `flex: 1`) → `ul.nav-header-main__list` (`display: flex;
     gap: var(--space-5); align-items: center;`) of 12 items
     (`nav.1` … `nav.12`); item 1 is `li.has-dropdown >
     button.nav-header-main__link` with `#i-arrow-dd` 14px and the
     Explore mega menu panel; items 2–12 are `a.nav-header-main__link`
     (`href="#"`); item 3 (`nav.3`, Websites) has `aria-current="page"`
     because this page belongs to that section. At 1270–1599 items 7–12
     are hidden (`.nav-header-main__item:nth-child(n+7) { display: none }`);
     ≥1600 all 12 show.
  4. `div.header-main__search` (≥1270) — `form.search-form[role="search"]`:
     `width: 240px` (≥1600) / collapsed 42px icon button that expands to
     240px on focus (1270–1599); `height: var(--sf-height);
     background: var(--bg-3rd); border-radius: var(--rounded-normal);`
     `svg` `#i-lupe` 16px at left 12px; `input[type=search]` with
     `padding-left: 36px`, 14px 300, placeholder copy `search.placeholder`
     (color `#6B6B6B`), label `a11y.search` (visually hidden).
  5. `div.header-main__right` — `margin-left: auto; display: flex;
     gap: var(--space-2);` `a.button.button--small--outline--rounded`
     copy `header.signin` and `a.button.button--small--rounded`
     copy `header.submit` (≥768; <768 only the submit button, label
     `header.submitShort`).
- **Motion:** none on scroll (observed: no `is-scrolled` class).
- **Responsive:** <1270 hamburger + wordmark + right buttons; search
  moves into the drawer.

### 3. Mobile nav drawer (`div#mobile-nav.mobile-nav`, <1270)

- **Box:** `position: fixed; top: var(--header-height); left: 0; right: 0;
  bottom: 0; z-index: var(--z-drawer); background: var(--bg-white);
  overflow-y: auto; padding: var(--space-6) var(--pad-inner) var(--space-12);`
  hidden (`hidden` attribute) until opened.
- **Contents:** search form (full width, same style as header), then
  `ul` of the 12 nav labels as `a` (18px 500, `padding: 14px 0;
  border-bottom: var(--hairline-light)`), then the two account buttons
  full width (`gap: var(--space-2)`).
- **Motion:** opacity 0 → 1 and translateY(-8px) → 0, 300ms ease.

### 4. Page head (`section.page-head`)

- **Purpose:** breadcrumb, H1 with entry count, grid density toggle.
- **Box:** `.inner`, `padding-top: clamp(20px, 3vw, 40px);
  padding-bottom: var(--space-5);` `display: flex; align-items: center;
  justify-content: space-between; gap: var(--space-4); flex-wrap: wrap;`
- **Contents:**
  1. `div.breadcrumb-filters` — `display: flex; flex-wrap: wrap;
     align-items: baseline; gap: var(--space-3); line-height: 1.3;`
     - `nav[aria-label="Breadcrumb"] > ol.breadcrumb-filters__list`
       — one `li > a` copy `crumb.1` (14px 300, `#222222`, underline on
       hover) followed by a `span` separator `/` (`#6B6B6B`).
     - `h1.breadcrumb-filters__title` (`data-count="10336"`, the
       observed count) — `--fs-title`, 500, `#222222`; copy `head.title`.
       Inside: `span.breadcrumb-filters__count` (aria-hidden) whose
       text is the formatted count, `margin-left: 6px; font-weight: 700;
       letter-spacing: var(--ls-count); color: var(--color-orange-text);
       font-variant-numeric: tabular-nums;` (inline, same size as the
       title), plus a
       `span.visually-hidden` copy `head.countSr` with the number.
  2. `ul.breadcrumb-filters__grid` (visible ≥768, `hidden-sm` below) —
     two `button.density` (32×32, radius 8px) with `#i-grid-3` and
     `#i-grid-4`, `aria-label` copy `a11y.cols3` / `a11y.cols4`,
     `aria-pressed` on the active one (4 by default).
- **Motion:** `aw-count-pulse` on the count when a facet opens.
- **Responsive:** <768 density toggle hidden; title row wraps.

### 5. Filter bar (`section.l-filters`)

- **Purpose:** five facet dropdowns plus a short category intro.
- **Box:** `.inner`, `margin-bottom: clamp(20px, 3vw, 40px);
  position: relative; z-index: var(--z-dropdown);`
  ≥768: `display: grid; grid-template-columns: auto 1fr;
  column-gap: var(--space-10); align-items: start;`
  <768: `display: flex; flex-direction: column; gap: var(--space-4);`
- **Left column `nav.nav-filters[aria-label="Filters"]`:**
  `ul.nav-filters__list` — `display: flex; flex-wrap: wrap;
  gap: var(--space-2);` five `li.nav-filters__item` each holding
  `button.nav-filters__button` (Components → Facet button) copy
  `filter.1..5` and a `div.nav-filters__dropdown` panel (Components →
  Facet dropdown). Facet 5 (Colors) panel shows a swatch grid.
  <768: the list scrolls horizontally (`flex-wrap: nowrap;
  overflow-x: auto; scrollbar-width: none;`) and panels open as a
  full-width sheet under the bar (spec).
- **Right column `div.l-filters__right`:** `max-width: 560px;
  justify-self: end;` `p.l-filters__lead` (15px 300, line-height 1.6,
  `#222222`) copy `lead.short` + `span.l-filters__more` (hidden
  extra text, copy `lead.more`) + `button.link-underlined` copy
  `lead.toggleMore` / `lead.toggleLess` (`aria-expanded`).
  <768: full width, `justify-self: stretch`.
- **Decoration:** `div.nav-filters__overlay` — `position: fixed;
  inset: 0; z-index: 2; background: transparent;` present only while a
  panel is open; click closes (observed `click->grid#closeFilters`).

### 6. Card grid (`section.grid-section`)

- **Purpose:** the gallery.
- **Box:** `.inner`, `padding-bottom: var(--space-15);`
- **Contents:**
  1. `h2.visually-hidden` copy `grid.heading`.
  2. `ul.grid-cards[data-cols="4"]` — grid per Layout table; twelve
     `li.grid-cards__item` each with `article.card-site` (Components →
     Card), card data from copy keys `card.1..12.*` and thumbnail recipes
     `thumb-1` … `thumb-12`.
  3. `div.loader-grid` — `height: 40px; margin-top: var(--space-10);
     display: flex; justify-content: center; align-items: center;`
     contains `div.loader-grid__spinner` (24×24, `border: 2px solid #DEDEDE;
     border-top-color: #222222; border-radius: 50%;`
     `animation: aw-spin 600ms linear infinite`), hidden (`hidden`) except
     while loading.
  4. `div.grid-more` (centered, margin-top `--space-8`) —
     `button.button.button--outline--rounded.button--md` copy
     `grid.more`; after two loads it is replaced by `p` copy `grid.end`
     (14px 300 `#6B6B6B`).
- **Motion:** new cards fade/rise in (`aw-card-in`), staggered 60ms.

### 7. Footer (`footer#footer.footer`)

- **Box:** `background: var(--bg-white); color: var(--color-primary);
  padding: clamp(40px, 6vw, 80px) 0 var(--space-10);
  border-top: var(--hairline-light);`
- **Top (`.inner.footer__top`):** ≥1100 `display: grid;
  grid-template-columns: 1fr 3fr; gap: var(--space-10);` <1100 stacked.
  - Left: `a.wordmark.wordmark--footer` (spec 18px) + `p` (14px 300,
    `#6B6B6B`, max 28ch) copy `footer.tagline`.
  - Right: `div.footer__grid` — `display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));` (≥768
    `repeat(4, …)`), `gap: var(--space-8) var(--space-5);` four
    `ul.footer__menu` each a list of 3 `a` (14px 500, `#222222`,
    line-height 2) — copy `footer.col.1..4`.
- **Bottom (`.inner.footer__bottom`):** `margin-top: var(--space-12);
  padding-top: var(--space-5); border-top: var(--hairline-light);
  display: flex; justify-content: space-between; flex-wrap: wrap;
  gap: var(--space-4); font-size: 13.3px;`
  - `ul.footer__left` — three legal `a` (`footer.legal.1..3`), gap 20px,
    `#6B6B6B`, hover `#C2410C`.
  - `div.footer__right` — `span` copy `footer.connect` (500) + `ul` of
    7 text links `footer.social.1..7` (300), gap 16px.
- **Responsive:** <768 bottom stacks.

### 8. Back-to-top (`button.bt-nav.js-gototop`)

- `position: fixed; right: 40px; bottom: 40px; z-index: var(--z-bt);`
  40×40, `border: 1px solid #222222; border-radius: 50%;
  background: var(--bg-white); color: #222222;` icon `#i-up` 16px;
  hidden (`opacity: 0; visibility: hidden; transform: translateY(8px)`)
  until `scrollY > innerHeight`; label `a11y.top`. <768:
  `right: 16px; bottom: 16px`.

### 9. Cookie popup (`div.cookies-popup[role="dialog"][aria-labelledby="cookie-title"]`)

- `position: fixed; right: 30px; bottom: 30px` (spec; v1 records the
  transition target as `bottom: 0` — the build keeps a 30px margin so
  the 8px radius reads); hidden state `bottom: -50%; opacity: 0`;
  `width: 400px; max-width: calc(100% - 60px);
  padding: clamp(20px, 5vw, 30px); background: var(--bg-secondary);
  color: #FFFFFF; border-radius: var(--rounded-normal);
  z-index: var(--z-cookie); transition: all 400ms ease;`
- Contents: `p#cookie-title` (14px 600) copy `cookie.title`;
  `p` (14px 300, line-height 1.5, `#D5D5D5`) copy `cookie.body`;
  `div` (flex, gap 8px, margin-top 16px) with
  `button.button.button--small--white--rounded.js-accept-cookies`
  copy `cookie.accept` and `button.button--small--ghost-inverse`
  copy `cookie.decline` (spec).
- <768: `left: 0; right: 0; bottom: 0; width: 100%; max-width: none;
  border-radius: 0;` (observed).
- While the popup is visible, `.bt-nav` stays hidden (spec) so the two
  fixed controls never overlap.

### DOM skeleton

```html
<body id="top">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><!-- symbols i-arrow-dd, i-lupe, i-arrow, i-hamburger, i-close, i-up, i-grid-3, i-grid-4, i-bookmark --></defs></svg>
  <a class="skip-link" href="#main"></a>
  <div class="marquee-top marquee-top--gray">
    <div class="marquee-top__wrapper">
      <div class="marquee-top__set"><div class="marquee-top__item"><strong></strong><svg class="marquee-top__ico"><use href="#i-arrow"/></svg><span></span></div><!-- ×6 --></div>
      <div class="marquee-top__set" aria-hidden="true"><!-- same ×6 --></div>
    </div>
    <a class="item-link" href="#footer" aria-label=""></a>
  </div>
  <header id="header" class="site-header">
    <div class="inner header-main">
      <button class="header-main__hamburger" type="button" aria-controls="mobile-nav" aria-expanded="false" aria-label=""><svg><use href="#i-hamburger"/></svg></button>
      <a class="wordmark" href="#top" aria-label=""></a>
      <nav class="nav-header-main" aria-label="Primary">
        <ul class="nav-header-main__list">
          <li class="nav-header-main__item has-dropdown">
            <button class="nav-header-main__link" type="button" aria-expanded="false" aria-controls="mega"><span></span><svg><use href="#i-arrow-dd"/></svg></button>
            <div class="mega" id="mega" hidden>
              <div class="mega__tabs" role="tablist"><button role="tab" aria-selected="true" aria-controls="mega-p1" id="mega-t1"></button><!-- ×4 --></div>
              <div class="mega__panel" role="tabpanel" id="mega-p1" aria-labelledby="mega-t1"><ul><li><a href="#"><span></span><small></small></a></li><!-- ×4 --></ul></div><!-- ×4 -->
            </div>
          </li>
          <li class="nav-header-main__item"><a class="nav-header-main__link" href="#"></a></li><!-- ×11, third has aria-current="page" -->
        </ul>
      </nav>
      <div class="header-main__search"><form class="search-form" role="search"><label class="visually-hidden" for="q"></label><svg><use href="#i-lupe"/></svg><input id="q" type="search"></form></div>
      <div class="header-main__right"><a class="button button--small--outline--rounded" href="#"></a><a class="button button--small--rounded" href="#"></a></div>
    </div>
  </header>
  <div class="mobile-nav" id="mobile-nav" hidden><!-- search form, ul of 12 links, two buttons --></div>
  <main id="main">
    <section class="page-head inner" aria-labelledby="page-title">
      <div class="breadcrumb-filters">
        <nav aria-label="Breadcrumb"><ol class="breadcrumb-filters__list"><li><a href="#"></a><span aria-hidden="true">/</span></li></ol></nav>
        <h1 class="breadcrumb-filters__title" id="page-title" data-count="10336"><span class="breadcrumb-filters__count" aria-hidden="true"></span><span class="visually-hidden"></span></h1>
      </div>
      <ul class="breadcrumb-filters__grid"><li><button class="density" data-cols="3" aria-pressed="false"><svg><use href="#i-grid-3"/></svg></button></li><li><button class="density" data-cols="4" aria-pressed="true"><svg><use href="#i-grid-4"/></svg></button></li></ul>
    </section>
    <section class="l-filters inner" aria-label="">
      <nav class="nav-filters" aria-label="Filters">
        <ul class="nav-filters__list">
          <li class="nav-filters__item">
            <button class="nav-filters__button" type="button" aria-expanded="false" aria-controls="f-awards"><span></span><svg><use href="#i-arrow-dd"/></svg></button>
            <div class="nav-filters__dropdown" id="f-awards" hidden>
              <label class="visually-hidden" for="f-awards-q"></label><input class="nav-filters__search" id="f-awards-q" type="search">
              <ul class="nav-filters__sublist"><li><a class="nav-filters__subitem" href="#"></a></li></ul>
              <p class="nav-filters__empty" hidden></p>
            </div>
          </li>
          <!-- countries, categories, tags, colors (colors: ul.nav-filters__swatches > li > a.nav-filters__color) -->
        </ul>
      </nav>
      <div class="l-filters__right"><p class="l-filters__lead"><span class="l-filters__more" hidden></span></p><button class="link-underlined" type="button" aria-expanded="false"></button></div>
      <div class="nav-filters__overlay" hidden></div>
    </section>
    <section class="grid-section inner" aria-labelledby="grid-title">
      <h2 class="visually-hidden" id="grid-title"></h2>
      <ul class="grid-cards" data-cols="4">
        <li class="grid-cards__item">
          <article class="card-site">
            <figure class="figure-rollover">
              <a class="figure-rollover__link" href="#" aria-label=""><div class="figure-rollover__file thumb-1" role="img" aria-label=""></div></a>
              <div class="figure-rollover__hover" aria-hidden="true">
                <div class="figure-rollover__left"><span class="figure-rollover__eyebrow"></span><strong class="figure-rollover__row"></strong></div>
                <div class="figure-rollover__right avatar-name"><span class="avatar-name__img"></span><span class="avatar-name__name"></span></div>
              </div>
              <div class="figure-rollover__center"><button class="button button--white--rounded vote" type="button" aria-pressed="false"><span></span><svg><use href="#i-arrow"/></svg></button></div>
            </figure>
            <div class="card-site__info">
              <div class="card-site__row"><h3 class="card-site__name"></h3><button class="collect" type="button" aria-pressed="false" aria-label=""><svg><use href="#i-bookmark"/></svg></button></div>
              <div class="card-site__awards"><span class="budget-tag budget-tag--small--solid--black anim-shiny"></span></div>
              <p class="card-site__byline"><span></span> <span class="card-site__country"></span></p>
            </div>
          </article>
        </li>
        <!-- ×12 -->
      </ul>
      <div class="loader-grid" hidden><div class="loader-grid__spinner"></div></div>
      <div class="grid-more"><button class="button button--outline--rounded button--md" type="button"></button></div>
    </section>
  </main>
  <footer id="footer" class="footer"><!-- footer__top, footer__bottom per §7 --></footer>
  <button class="bt-nav js-gototop" type="button" aria-label=""><svg><use href="#i-up"/></svg></button>
  <div class="cookies-popup" role="dialog" aria-labelledby="cookie-title" hidden><p id="cookie-title"></p><p></p><div><button class="button button--small--white--rounded js-accept-cookies" type="button"></button><button class="button button--small--ghost-inverse" type="button"></button></div></div>
  <script src="../../js/awwwards/script.js" defer></script>
</body>
```

---

## Components

Every component below lists anatomy, exact CSS for the default state,
and a states table. Transition default for all interactive components:
`transition: color 300ms ease, background-color 300ms ease, border-color 300ms ease, opacity 300ms ease, transform 300ms ease;`
(observed `all .3s`; the build names properties so layout is never
animated).

### Wordmark (`a.wordmark`)

- **Anatomy:** `a.wordmark > span.wordmark__text` (copy `brand.name`)
  + `span.wordmark__dot` (copy `brand.dot`, a period).
- **CSS:** `font: 700 22px/1 var(--font-sans); letter-spacing: -0.04em;
  color: var(--color-primary); text-decoration: none; display: inline-flex;
  align-items: baseline;` dot `color: var(--color-orange);` (decorative
  glyph, not text the user must read). Footer variant
  `.wordmark--footer` 18px.
- The original's SVG logo is NOT drawn or traced.

| State | Change |
| --- | --- |
| Default | as above |
| Hover | `opacity: 0.7` |
| Focus-visible | global focus ring (`outline: var(--focus-ring); outline-offset: var(--focus-offset); border-radius: 4px`) |

### Button family (`.button`)

Base: `display: inline-flex; align-items: center; justify-content: center;
gap: var(--space-2); font: 500 var(--fs-button)/1 var(--font-sans);
height: var(--btn-h-sm); padding: 0 var(--space-5); border: 1px solid transparent;
border-radius: var(--button-rounded-full); cursor: pointer; text-decoration: none;
white-space: nowrap;`

| Variant (class) | Background | Text | Border | Hover | Use |
| --- | --- | --- | --- | --- | --- |
| `.button--small--rounded` | `#222222` | `#FFFFFF` | `#222222` | bg `#FA5D29`, border `#FA5D29`, text `#222222` (5.05) | header submit |
| `.button--small--outline--rounded` | transparent | `#222222` | `#DEDEDE` | border `#222222` | header sign-in |
| `.button--white--rounded` (vote pill) | `#FFFFFF` | `#222222` | `#FFFFFF` | `box-shadow: var(--shadow-cta)`, icon `translateX(3px)` | card overlay |
| `.button--small--white--rounded` | `#FFFFFF` | `#222222` | `#FFFFFF` | bg `#EDEDED` | cookie accept |
| `.button--small--ghost-inverse` | transparent | `#FFFFFF` | `rgba(255, 255, 255, 0.4)` | border `#FFFFFF` | cookie decline |
| `.button--outline--rounded.button--md` | transparent | `#222222` | `#222222` | bg `#222222`, text `#FFFFFF` | load more (height 48px, 15px, padding 0 32px) |

| State | Change (all variants) |
| --- | --- |
| Active | `transform: translateY(1px)` (spec; original has no active style) |
| Focus-visible | focus ring; on dark backgrounds `outline: var(--focus-ring-inverse)` |
| Disabled / `aria-busy="true"` | `opacity: 0.5; pointer-events: none;` |
| Vote pill pressed (`aria-pressed="true"`) | bg `#222222`, text `#FFFFFF`, label copy `card.voted` |

Vote pill specifics: height 42px, padding `0 18px`, 13px 600 uppercase,
`letter-spacing: var(--ls-caps)`, 14px `#i-arrow` icon after the label.

### Marquee item (`.marquee-top__item`)

Specified in Page Blueprint §1. States: whole strip `a.item-link`
hover → `.marquee-top__wrapper { filter: brightness(95%) }` (observed
on the gray variant) and `animation-play-state: paused` (spec);
focus-visible → focus ring drawn inset (`outline-offset: -3px`) on the
overlay link.

### Nav link (`.nav-header-main__link`)

- **CSS:** `font: 500 13.3px/1 var(--font-sans); color: var(--color-primary);
  padding: 8px 0; position: relative; background: none; border: 0;
  display: inline-flex; align-items: center; gap: 4px;`
  `::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0;
  height: 2px; background: var(--color-orange); transform: scaleX(0);
  transform-origin: left; transition: transform 300ms ease; }`

| State | Change |
| --- | --- |
| Hover | `::after` `transform: scaleX(1)` |
| `aria-current="page"` | `::after` scaleX(1), weight 600 |
| `aria-expanded="true"` (Explore) | chevron `rotate(180deg)` 300ms; `::after` scaleX(1) |
| Focus-visible | focus ring, radius 4px |

### Explore mega menu (`.mega`)

- **Box:** `position: absolute; top: calc(100% + 10px); left: 0;
  width: min(720px, calc(100vw - 2 * var(--pad-inner)));
  background: #FFFFFF; border-radius: var(--rounded-large);
  box-shadow: var(--shadow-dropdown); padding: var(--space-6);
  display: grid; grid-template-columns: 180px 1fr; gap: var(--space-6);
  z-index: var(--z-dropdown);`
- **Tabs (`.mega__tabs`):** vertical list; each `button[role=tab]`
  `font: 500 15px/1.2; padding: 10px 12px; border-radius: 8px;
  text-align: left; width: 100%;` selected → `background: var(--bg-primary);`
  plus 2px left bar `#FA5D29` (`box-shadow: inset 2px 0 0 #FA5D29`).
- **Panels:** `ul` 2-column grid (`gap: 4px 24px`) of 4 links; each link
  `display: flex; justify-content: space-between; padding: 10px 12px;
  border-radius: 8px; font: 400 15px/1.4;` with `small` count
  (13px 500, `#6B6B6B`, tabular-nums). Hover: `background: #F8F8F8;
  color: #C2410C`.
- Copy: tabs `mega.tab.1..4`, links `mega.p1..p4.*`.

| State | Change |
| --- | --- |
| Closed | `hidden` |
| Open | visible, `aw-panel-in` 200ms ease-out |
| Tab selected | `aria-selected="true"`, `tabindex="0"`; others `-1` |

### Search field (`.search-form`)

Specified in Page Blueprint §2. States:

| State | Change |
| --- | --- |
| Default | bg `#EDEDED`, icon `#6B6B6B` |
| Hover | bg `#DEDEDE` |
| Focus-within | bg `#FFFFFF`, `box-shadow: inset 0 0 0 1px #222222`, icon `#222222`; at 1270–1599 width 42px → 240px (`transition: width 300ms ease`) |
| Submit (Enter) | `preventDefault()`; no navigation (spec) |

### Facet button (`.nav-filters__button`)

- **CSS:** `height: var(--btn-h-xs); padding: 0 12px 0 14px;
  border: 1px solid #DEDEDE; border-radius: var(--button-rounded-full);
  background: #FFFFFF; font: 500 13px/1 var(--font-sans);
  text-transform: uppercase; letter-spacing: var(--ls-caps);
  display: inline-flex; align-items: center; gap: 6px; color: #222222;`
  chevron 14px `#i-arrow-dd`.

| State | Change |
| --- | --- |
| Hover | border `#222222` |
| Open (`aria-expanded="true"`) | border `#FA5D29`, chevron rotate 180°, `box-shadow: 0 0 0 1px #FA5D29` |
| Has selection (`.has-value`) | 6px dot `#FA5D29` before label; label gets `: <value>` suffix in 400 weight, not uppercase |
| Focus-visible | focus ring |

### Facet dropdown (`.nav-filters__dropdown`)

- **Box (observed):** `position: absolute; top: 100%; left: 0;
  margin-top: 10px; min-width: 260px; max-height: 360px; overflow-y: auto;
  background: #FFFFFF; border-radius: var(--rounded-normal);
  box-shadow: var(--shadow-dropdown); padding: var(--space-3) 0;
  z-index: var(--z-dropdown);` opening is instant (observed 0s; the
  build may add `aw-panel-in` 200ms).
- **Search input (`.nav-filters__search`):** `margin: 0 12px 8px;
  width: calc(100% - 24px); height: 36px; padding: 0 12px;
  background: #F8F8F8; border: 1px solid #EDEDED; border-radius: 8px;
  font: 300 14px/1 var(--font-sans);` placeholder copy `filter.search`.
  Focus: border `#222222`.
- **Item (`.nav-filters__subitem`):** `display: block; padding: 8px 20px;
  font: 400 15px/1.4 var(--font-sans); color: #222222; position: relative;`
  hover → `color: #C2410C` and `::before` 2px × 100% bar `#FA5D29` at
  left 0 (observed: orange text + 2px left bar; text uses the AA orange).
- **Empty state (`.nav-filters__empty`):** `padding: 8px 20px;
  color: #6B6B6B; font-size: 14px;` copy `filter.empty`.

| State | Change |
| --- | --- |
| Item hover / focus-visible | as above; focus also draws inset ring |
| Item selected (`aria-current="true"`) | weight 600, bar visible, trailing check `✓` (CSS `::after`) |
| Filtered out by search | `hidden` |
| No matches | empty paragraph shown |

### Color swatch (`.nav-filters__color`)

Colors panel replaces the list with `ul.nav-filters__swatches`
(`display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
padding: 4px 12px;`). Each `a.nav-filters__color`: `display: flex;
align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px;
font: 400 14px/1.2;` with `span.swatch` 16×16, `border-radius: 50%;
box-shadow: inset 0 0 0 1px rgba(34, 34, 34, 0.15);` background from the
swatch table (Assets → Substitution plan). Hover: `background: #F8F8F8`.
Selected: swatch ring `box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3px #222222`.
Panel width 420px (spec).

### Density toggle (`.density`)

32×32, `border-radius: 8px; border: 0; background: transparent;
color: #6B6B6B;` icon 20px. Hover `color: #222222`.
`aria-pressed="true"` → `background: #EDEDED; color: #222222`.
Focus-visible ring.

### Card (`article.card-site`)

- **Container:** `display: flex; flex-direction: column; gap: 0;
  transition: transform 300ms ease;`
- **Figure (`.figure-rollover`):** `position: relative; margin: 0;
  border-radius: var(--rounded-normal); overflow: hidden;
  aspect-ratio: 4 / 3; background: #EDEDED; isolation: isolate;`
- **Thumbnail (`.figure-rollover__file`):** `position: absolute; inset: 0;`
  background from its `thumb-N` recipe; `transition: filter 300ms ease;`
- **Hover layer (`.figure-rollover__hover`):** `position: absolute; inset: 0;
  z-index: var(--z-overlay); background: var(--overlay); opacity: 0;
  transition: opacity 300ms ease; pointer-events: none; display: flex;
  align-items: flex-end; justify-content: space-between;
  padding: var(--space-4) var(--space-5); color: #FFFFFF; gap: 12px;`
  - Left: eyebrow (11px 500 uppercase, `letter-spacing: 0.06em`,
    `rgba(255, 255, 255, 0.8)`) copy `card.eyebrow`; title
    `.figure-rollover__row` 18px 600, max 2 lines (`-webkit-line-clamp: 2`).
  - Right `.avatar-name`: avatar 28×28 circle (recipe `avatar-N`) +
    name 13px 500, `white-space: nowrap`.
- **Center (`.figure-rollover__center`):** `position: absolute; inset: 0;
  z-index: 3; display: grid; place-items: center; opacity: 0;
  transition: opacity 300ms ease; pointer-events: none;` the vote pill
  inside has `pointer-events: auto`.
- **Info row (`.card-site__info`):** `background: transparent;
  padding: 12px 2px 0; display: grid; gap: 6px;`
  - `.card-site__row` flex space-between: `h3.card-site__name`
    (13.3px 500, `#222222`, ellipsis) + `button.collect` (28×28, icon 16px,
    `color: #6B6B6B`, hover `#222222`, pressed fill `currentColor` and
    `color: #222222`).
  - `.card-site__awards` flex gap 4px: 0–2 budget tags.
  - `p.card-site__byline` 13px 300 `#6B6B6B`: `by <maker>` + `·` + country.

| State | Change |
| --- | --- |
| Default | overlay and center hidden |
| Hover (`@media (hover: hover)`) on `.card-site` | card `translateY(-2px)`; hover layer and center `opacity: 1`; thumbnail `filter: brightness(0.92)` |
| Focus-within | same as hover (keyboard users see the overlay and can reach the vote pill) |
| Vote pressed | pill dark (see Button); it hides with the overlay like any other state, and the pressed state persists in `aria-pressed` |
| Collect pressed | bookmark filled, `aria-pressed="true"`, label copy `card.collected` |
| Filtered out | `li` gets `hidden` |
| New (appended) | `aw-card-in` 600ms `var(--ease-reveal)`, stagger 60ms |
| Touch (`@media (hover: none)`) | hover layer never shown; center pill moved to bottom-right (`place-items: end; padding: 10px;`) and always visible, height 32px, 11px text |

### Budget tag (`.budget-tag`)

Base: `display: inline-flex; align-items: center; height: 22px;
padding: 0 8px; border-radius: var(--rounded-small);
font: 500 11px/1 var(--font-sans); letter-spacing: 0.02em;
border: 1px solid #222222; color: #222222; background: #FFFFFF;
white-space: nowrap;`

| Modifier | Change |
| --- | --- |
| `--small--solid--black` | `background: #222222; color: #FFFFFF;` |
| `.anim-shiny` | `background-image: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.35) 50%, transparent 70%); background-size: 250% 100%; animation: aw-shiny 6s ease-in-out infinite;` |
| `--dev` | `border-color: #CE6644;` text stays `#222222` |
| `--small` (mention) | `border-color: #8EABC6;` |
| `--nominee` | `border-color: #726996;` |
| `--awards` | `background: #502BD8; border-color: #502BD8; color: #FFFFFF;` (7.84) |

Tags are not interactive (no hover/focus).

### Link underlined (`.link-underlined`)

`background: none; border: 0; padding: 0; font: 500 14px/1.4 var(--font-sans);
color: #222222; text-decoration: underline; text-decoration-thickness: 1px;
text-underline-offset: 3px; text-decoration-color: rgba(34, 34, 34, 0.4);
transition: text-decoration-color 300ms ease, color 300ms ease;`
(observed `--color-underlined` swap). Hover: `text-decoration-color: #FA5D29;
color: #C2410C`. Focus-visible ring.

### Loader (`.loader-grid`)

Specified in Page Blueprint §6. Spinner has `role="status"` on the
wrapper with visually hidden copy `grid.loading`.

### Back-to-top (`.bt-nav`)

Specified in Page Blueprint §8.

| State | Change |
| --- | --- |
| Hidden (`.is-hidden`) | `opacity: 0; visibility: hidden; transform: translateY(8px);` |
| Shown | `opacity: 1; visibility: visible; transform: none;` 300ms |
| Hover | `background: #222222; color: #FFFFFF` |
| While scrolling to top | icon `animation: aw-bt-rotate 600ms linear infinite` until `scrollY === 0` (observed btRotate cue) |
| Focus-visible | focus ring |

### Cookie popup (`.cookies-popup`)

Specified in Page Blueprint §9.

| State | Change |
| --- | --- |
| Hidden (initial, `hidden` removed but no `.is-show`) | `bottom: -50%; opacity: 0;` |
| `.is-show` | `bottom: 30px; opacity: 1;` 400ms ease |
| Dismissed | remove `.is-show`, then `hidden` after `transitionend` |

### Footer link (`.footer a`)

`color: inherit; text-decoration: none; transition: color 300ms ease;`
Hover `color: #C2410C`. Focus-visible ring. Legal links `#6B6B6B`.

### Mobile drawer (`.mobile-nav`)

Specified in Page Blueprint §3. Hamburger icon swaps to `#i-close`
while open; `body.has-drawer { overflow: hidden; }`.

---

## JavaScript & Libraries

The original is server-rendered with Stimulus controllers on a Webpack
runtime, GSAP bundled, and a large analytics stack. The build uses
**vanilla JS only** (one file, one IIFE, no libraries, no analytics,
no reCAPTCHA).

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Webpack runtime | chunk `runtime.bf71a965` | `<script src=".../runtime.bf71a965.js" defer>`, `webpackChunkawwwards_new` | Not used in the build |
| Stimulus.js | unversioned (3.x API) | `data-controller` / `data-action="click->grid#toggleFilter"` markup | Build replaces each controller with a plain function (table below) |
| GSAP + ScrollTrigger | unversioned (license banner) | `js/5880.7efd7b75.js` (`gsap.registerPlugin`, `ScrollTrigger.create`) | Not used; reveals are CSS keyframes |
| IntersectionObserver (native) | n/a | `js/7384.aa4162b5.js`, `js/966.cbfdb87c.js` | Used in the build for the marquee start/stop only |
| Axios | unversioned | main bundle `7384.aa4162b5.js` | Not used; "load more" appends local data |
| Video.js + videojs-youtube | inferred | `.video-js` CSS, YouTube iframe API scripts | Not used (no media on this page) |
| Google reCAPTCHA v3 | n/a | `recaptcha/api.js?render=…` | Not used |
| Google Tag Manager / GA / Facebook Pixel / LinkedIn Insight / Amplitude / Metricool | n/a | script tags in head | Not used — the build ships no tracking |
| In-house SVG sprite | `sprite-icons.svg?v=3` | 83 `<symbol>`s via `<use>` | Build uses its own 9-symbol inline sprite |
| Inter Tight variable TTF | n/a | `<link rel="preload" … InterTight-VariableFont_wght.ttf>` | Build loads Inter Tight from Google Fonts |

Stimulus controller → build function map (observed controller names,
spec replacements):

| Observed controller | Build function | Notes |
| --- | --- | --- |
| `header-marquee` | `initMarquee()` | IO start/stop + duration from width |
| `search` (toggleDropdown, doToogleTab, toggleMobile, close) | `initMega()`, `initDrawer()`, `initSearch()` | |
| `grid` (switchGrid, toggleFilter, closeFilters) | `initDensity()`, `initFilters()` | |
| `searchable-filter` | inside `initFilters()` | keyup filtering |
| `toggle` | `initReadMore()` | |
| `infinite-scroll` + `lazyload-image` | `initLoadMore()` | button instead of auto-load (spec) |
| `collectable`, vote | `initCardButtons()` | local state only |
| `preview`, `visit-count`, `login`, `banner-click` | none | out of scope |
| cookie script | `initCookies()` | |
| back-to-top | `initBackToTop()` | |

---

## Animations (Catalog)

### CSS @keyframes

Observed keyframes (inline stylesheet of the original): `marquee_text`
4s linear infinite; `aniCountPulse` 1s ease ×5; `btRotate` .6s linear
infinite; `clippath` 2s linear infinite (cookie accept decoration);
`budgetShiny` 6s ease-in-out infinite; `animloader` .3s linear infinite
alternate (delays .3s / .45s, skeleton); `loadingSpinner` .6s linear
infinite; `progress` .6s ease-out forwards. Third-party reCAPTCHA
keyframes are ignored.

Build keyframes (names prefixed `aw-`; bodies are spec where the
original's body was not captured):

```css
/* marquee_text: track holds two identical sets, so -50% loops seamlessly */
@keyframes aw-marquee {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}
.marquee-top__wrapper { animation: aw-marquee var(--marquee-dur, 40s) linear infinite; animation-play-state: paused; }
.marquee-top.is-running .marquee-top__wrapper { animation-play-state: running; }

/* aniCountPulse: 1s × 5 on the H1 count when a facet opens */
@keyframes aw-count-pulse {
  0%   { color: var(--color-orange-text); transform: scale(1); }
  50%  { color: var(--color-count); transform: scale(1.12); }
  100% { color: var(--color-orange-text); transform: scale(1); }
}
.breadcrumb-filters__count { display: inline-block; transform-origin: left bottom; }
.breadcrumb-filters__count.is-pulsing { animation: aw-count-pulse var(--dur-pulse) ease 5; }

/* budgetShiny: highlight sweeps across the black award chip */
@keyframes aw-shiny {
  0%, 60% { background-position: 150% 0; }
  100%    { background-position: -50% 0; }
}

/* loadingSpinner */
@keyframes aw-spin {
  to { transform: rotate(360deg); }
}

/* btRotate: back-to-top glyph while the page scrolls up */
@keyframes aw-bt-rotate {
  to { transform: rotate(360deg); }
}

/* new cards after "load more" (spec, replaces the GSAP reveal) */
@keyframes aw-card-in {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: none; }
}
.grid-cards__item.is-new { animation: aw-card-in var(--dur-reveal) var(--ease-reveal) both; animation-delay: calc(var(--i, 0) * 60ms); }

/* panels (mega menu, facet dropdown, drawer) (spec) */
@keyframes aw-panel-in {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: none; }
}
.mega:not([hidden]), .nav-filters__dropdown:not([hidden]) { animation: aw-panel-in 200ms var(--ease-out); }
.mobile-nav:not([hidden]) { animation: aw-panel-in 300ms var(--ease-std); }

/* animloader: skeleton shimmer on placeholder cards while loading */
@keyframes aw-skeleton {
  from { opacity: 0.55; }
  to   { opacity: 1; }
}
.grid-cards__item.is-skeleton .figure-rollover { background: #EDEDED; animation: aw-skeleton 300ms linear infinite alternate; }
.grid-cards__item.is-skeleton:nth-child(even) .figure-rollover { animation-delay: 150ms; }
```

`clippath` and `progress` are NOT rebuilt (decorative loop on the
cookie button; top progress bar not present on this page).

### JS-driven animations

| # | Trigger | Start (ms) | Duration | Target | Property from → to | Easing | Stagger | Observed / spec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | marquee intersects viewport | 0 | `setWidth / 60` s (min 20s) | `.marquee-top` | add `.is-running` (animation-play-state paused → running) | linear | — | observed IO start/stop; speed spec (observed 4s per loop is too fast for a 6-item set) |
| 2 | marquee leaves viewport | 0 | — | `.marquee-top` | remove `.is-running` | — | — | observed |
| 3 | facet button opens a panel | 0 | 1000ms × 5 | `.breadcrumb-filters__count` | add `.is-pulsing`; removed on `animationend` | ease | — | observed |
| 4 | "load more" click | 0 | 600ms | `.loader-grid` | `hidden` removed; button `aria-busy="true"`; 4 skeleton items appended | — | — | spec |
| 5 | same, at 600ms | 600 | 600ms | 4 new `li` | skeletons replaced by cards with `.is-new`, `--i` 0..3 | cubic-bezier(0, 1, 0.5, 1) | 60ms | spec |
| 6 | scroll past `innerHeight` | 0 | 300ms | `.bt-nav` | remove `.is-hidden` | ease | — | observed |
| 7 | back-to-top click | 0 | until `scrollY === 0` | `.bt-nav svg` | add `.is-spinning` (aw-bt-rotate) | linear | — | observed cue |
| 8 | 800ms after load, no stored choice | 800 | 400ms | `.cookies-popup` | add `.is-show` (bottom -50% → 30px, opacity 0 → 1) | ease | — | observed transition; delay spec |
| 9 | cookie accept/decline | 0 | 400ms | `.cookies-popup` | remove `.is-show`, then `hidden` | ease | — | observed |
| 10 | Explore click / drawer toggle / facet click | 0 | 200–300ms | panel | `hidden` removed (CSS `aw-panel-in`) | ease-out | — | spec |

### Page transitions

None (hard navigation in the original; the build has a single page).

---

## Behavior & State

All functions live in one IIFE in `script.js`; each init is wrapped in
`try { … } catch (e) { console.warn(e); }`. Boot:

```js
(function () {
  const doc = document.documentElement;
  doc.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const hoverCapable = matchMedia("(hover: hover)");
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const inits = [initMarquee, initMega, initDrawer, initSearch, initCount,
                 initDensity, initFilters, initReadMore, initCardButtons,
                 initLoadMore, initBackToTop, initCookies];
  inits.forEach(fn => { try { fn(); } catch (e) { console.warn(fn.name, e); } });
  // functions below …
})();
```

### Marquee

- **Elements:** `.marquee-top`, `.marquee-top__wrapper`, first `.marquee-top__set`.
- **State:** `.is-running`.
- **Pseudo-code:**
  ```js
  function initMarquee() {
    const strip = document.querySelector(".marquee-top");
    if (!strip) return;
    const set = strip.querySelector(".marquee-top__set");
    const setDur = () => strip.style.setProperty("--marquee-dur",
      Math.max(20, set.scrollWidth / 60) + "s");
    setDur(); addEventListener("resize", debounce(setDur, 200));
    if (reduce.matches || !("IntersectionObserver" in window)) return; // stays paused
    new IntersectionObserver(([e]) => strip.classList.toggle("is-running", e.isIntersecting))
      .observe(strip);
    strip.addEventListener("mouseenter", () => strip.classList.remove("is-running"));
    strip.addEventListener("mouseleave", () => strip.classList.add("is-running"));
  }
  ```
- **Edge cases:** reduced motion → never runs, items wrap (see Reduced
  motion); <576 hidden by CSS; keyboard focus on the overlay link also
  pauses (`focusin`/`focusout`).

### Explore mega menu

- **Elements:** Explore trigger button, `#mega`, tabs, panels.
- **State:** trigger `aria-expanded`, panel `hidden`, tab `aria-selected`.
- **Pseudo-code:**
  ```
  click trigger → toggle(open)
  open: mega.hidden = false; trigger.aria-expanded = "true"; close any open facet
  close: mega.hidden = true; aria-expanded = "false"
  keydown Escape (document, while open) → close(); trigger.focus()
  click outside (pointerdown not inside trigger or mega) → close()
  tabs: click → select(tab); ArrowDown/ArrowUp move between tabs (wrap), Home/End,
        select = set aria-selected, tabindex 0/-1, show matching panel, hide others
  focusout of the whole .has-dropdown li to outside → close()
  ```
- **Edge cases:** resizing below 1270 closes it; only one of {mega,
  facet panel, drawer} open at a time.

### Mobile drawer

- **Elements:** `.header-main__hamburger`, `#mobile-nav`.
- **Pseudo-code:**
  ```
  click hamburger → drawer.hidden ? open() : close()
  open: drawer.hidden = false; aria-expanded = "true"; aria-label = a11y.menuClose;
        icon → #i-close; body.has-drawer; focus first link; trap Tab inside drawer + hamburger
  close: reverse; focus hamburger
  Escape → close()
  matchMedia("(min-width: 1270px)") change to true → close()
  click a link inside → close()
  ```

### Search field

- 1270–1599: collapsed (`.is-collapsed`, width 42px, input
  `tabindex="-1"` hidden visually); clicking the field or the icon
  expands (`.is-open`) and focuses the input; `blur` with empty value
  collapses. ≥1600 always open. Submit → `preventDefault()`.

### Count and pulse

- `initCount()`: read `h1[data-count]`, format
  (`Number(n).toLocaleString("en-US").replace(/,/g, "\u202F")`), write
  to `.breadcrumb-filters__count` and to the visually hidden span via
  copy `head.countSr` with `{n}` replaced.
- `pulseCount()`: if reduce → return; remove `.is-pulsing`, force reflow
  (`void el.offsetWidth`), add `.is-pulsing`; on `animationend` remove.

### Facet filters

- **Elements:** 5 `.nav-filters__button`, their panels, overlay,
  search inputs, items, cards (`li.grid-cards__item` with
  `data-award`, `data-country`, `data-category`, `data-tags` (space
  list), `data-color`).
- **State:** `openFacet` (index or null); `selected` map
  `{award, country, category, tag, color}` each null or a value.
- **Pseudo-code:**
  ```
  click facet button i →
    if openFacet === i: closeFacet()
    else: closeFacet(); closeMega(); open panel i; button.aria-expanded = "true";
          overlay.hidden = false; openFacet = i; pulseCount();
          focus the panel's search input (or first item for Colors)
  closeFacet(): hide panel; aria-expanded "false"; overlay.hidden = true; openFacet = null
  overlay click, Escape, click outside → closeFacet() (Escape returns focus to the button)
  keyup / input on search → q = value.trim().toLowerCase();
    items.forEach(li => li.hidden = q && !li.textContent.toLowerCase().includes(q));
    empty.hidden = items.some(visible)
  ArrowDown/ArrowUp inside panel → move focus among visible items
  click item (preventDefault) →
    key = facet key; value = item.dataset.value
    selected[key] = (selected[key] === value) ? null : value
    update item aria-current; button.classList.toggle("has-value"); button label suffix
    applyFilters(); closeFacet()
  applyFilters():
    cards.forEach(li => li.hidden = !matches(li, selected))
    count = all null ? data-count : number of visible cards
    write count; announce via live region copy grid.resultsSr
    if no visible cards → show p.grid-empty (copy grid.none) with a reset button (copy grid.reset)
  ```
- **Edge cases:** cards appended by "load more" respect the current
  filter; resize does not close panels except below 768 when the panel
  would overflow (CSS turns it into a full-width sheet:
  `position: fixed; left: 0; right: 0; top: auto; bottom: 0;
  max-height: 70vh; border-radius: 16px 16px 0 0;`).
- **No-JS:** facet buttons are hidden (`html:not(.js) .nav-filters { display: none; }`);
  grid shows all cards.

### Read more

- Button toggles `span.l-filters__more` `hidden` and its own
  `aria-expanded`, label `lead.toggleMore` ↔ `lead.toggleLess`.
  No-JS: the extra text is visible (`hidden` attribute is added by JS on
  boot, not in markup) and the button is hidden.

### Grid density

- Two buttons; click sets `ul.grid-cards[data-cols]` to 3 or 4,
  `aria-pressed`, stores `aw-cols`. Boot restores a stored value. The
  CSS only applies `data-cols` at ≥1490px.

### Card buttons

- Vote pill: toggle `aria-pressed`; label `card.vote` ↔ `card.voted`.
  Collect: toggle `aria-pressed`; `aria-label` `card.collect` ↔
  `card.collected`. Local state only, not persisted. Clicks on these
  buttons `stopPropagation()` so the card link is not triggered.
- Card link `href="#"`: `preventDefault()` (no preview in scope).

### Load more

- **State:** `loads` (0..2), `busy`.
- **Pseudo-code:**
  ```
  click → if busy return; busy = true; button.aria-busy = "true"; loader.hidden = false
    append 4 skeleton li (is-skeleton, aria-hidden)
    setTimeout(600 or 0 if reduce) →
      remove skeletons; build 4 cards from DATA[12 + loads*4 .. +4] via template();
      each li.is-new, style --i = index; append; applyFilters()
      loads++; loader.hidden = true; busy = false; button.aria-busy = "false"
      status live region: copy grid.loadedSr with {n}=4
      if loads === 2 → replace .grid-more contents with p (grid.end)
  ```
- `DATA` holds 20 card objects (12 in markup + 8 appended) with the
  fields of copy keys `card.N.*` and `thumb`/`avatar` recipe numbers
  (cards 13–20 reuse recipes 1–8 with `filter: hue-rotate(40deg)` on the
  thumbnail, spec).

### Back-to-top

```
onScroll (rAF-throttled): show = scrollY > innerHeight && !cookieVisible
  bt.classList.toggle("is-hidden", !show)
click → if !reduce: icon.classList.add("is-spinning")
  scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  when scrollY === 0 (scroll listener) → remove is-spinning; focus #main heading (h1, tabindex -1)
```

### Cookies

```
if store.get("aw-cookies") → leave hidden
else setTimeout(800) → popup.hidden = false; requestAnimationFrame → add is-show; cookieVisible = true
accept → store.set("aw-cookies", "accepted"); dismiss()
decline → store.set("aw-cookies", "declined"); dismiss()
dismiss: remove is-show; on transitionend (or 450ms fallback) popup.hidden = true; cookieVisible = false
Escape does NOT dismiss (a choice is required; the popup is non-modal and does not trap focus)
```

### Resize, touch, no-JS summary

- Resize: debounce 200ms; recompute marquee duration; close mega/drawer
  when crossing 1270; close facet panel when crossing 768.
- Touch: everything is click-driven; hover overlay replaced per Card
  states table.
- No-JS: page fully readable; marquee static (first set only visible,
  overflow hidden); dropdowns, facet bar, density toggle, load more and
  cookie popup hidden; nav links visible at ≥1270; drawer unreachable
  below 1270 (hamburger hidden under `html:not(.js)`), so below 1270 the
  footer lists remain the navigation.

---

## Assets

Observed inventory (condensed from v1; dump in `tmp/awwwards/playwright/`).

### 3D models

N/A — no `<canvas>`, model-viewer or 3D files on the page.

### Fonts

| Family | Weights | Format | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Inter Tight | variable `wght` 100–900 (used 300–800) | TTF 567 KB | `fonts/InterTight-VariableFont_wght__a0184e5a.ttf` | yes (preloaded) |
| Roboto | 400 | woff2 | reCAPTCHA iframe | no (third-party) |

### Images

| Kind | Count | Size / dims | Notes |
| --- | --- | --- | --- |
| Grid thumbnails | 30+ in markup, 4 dumped | 440×330 (1×), 880×660 (2×) | lazy, `data-srcset` swapped by IO; 1×1 transparent PNG placeholder |
| Large submission image | 1 | 1600×1200 PNG, 370 KB | not shown on this index above the fold |
| Maker avatars | ~28 | 70×70 PNG/JPG | circular crop in overlay |
| Touch icon / favicon | 2 | 48×48, apple-touch | |
| Tracking pixels | several | 1×1 | ignored |

### SVGs & icons

- Sprite `svgs/sprite-icons__2575b8db.svg` (48 KB, 83 symbols).
- Inline: header logo, footer 30×16 glyph, 7 social glyphs, search,
  arrow, chevrons ×5, hamburger.

### Audio & video

N/A — Video.js styles are loaded but no media renders on this page.

### Substitution plan for the build

No original asset is copied, traced or hotlinked. Every replacement:

| Original | Build replacement | Recipe |
| --- | --- | --- |
| Header logo SVG | Text wordmark | `brand.name` + orange `brand.dot`, Inter Tight 700 22px, `letter-spacing: -0.04em` (Components → Wordmark) |
| Footer 30×16 glyph | Text wordmark | `.wordmark--footer` 18px |
| Grid thumbnails (screenshots of featured sites) | CSS "faux site" compositions | `.thumb-1` … `.thumb-12` below; each layers a mini nav bar, a headline block and a hero shape |
| Maker avatars | CSS gradient circles | `.avatar-1` … `.avatar-6` below, assigned `((N - 1) % 6) + 1` |
| Social glyphs | Text links | copy `footer.social.1..7` |
| Icon sprite | 9 own symbols | Iconography table |
| Favicon | Inline SVG data URI | orange circle on `#222222` (Build Specification → Head) |
| Color-filter swatches | CSS circles | swatch table below |

Thumbnail recipes (each is the full `background` of
`.figure-rollover__file.thumb-N`; layer order top → bottom; `no-repeat`
applies to every sized layer):

```css
.thumb-1 { background:
  linear-gradient(#FFFFFF, #FFFFFF) 6% 7% / 14% 3% no-repeat,
  linear-gradient(#FFFFFF, #FFFFFF) 94% 7% / 20% 3% no-repeat,
  linear-gradient(#F8F0EE, #F8F0EE) 8% 58% / 46% 10% no-repeat,
  linear-gradient(#F8F0EE, #F8F0EE) 8% 72% / 30% 10% no-repeat,
  radial-gradient(circle at 74% 52%, #FF602C 0 21%, transparent 21.5%),
  linear-gradient(160deg, #14213D 0%, #1F3A68 100%); }
.thumb-2 { background:
  linear-gradient(#222222, #222222) 50% 8% / 88% 2px no-repeat,
  linear-gradient(#222222, #222222) 50% 50% / 76% 22% no-repeat,
  linear-gradient(#222222, #222222) 50% 78% / 40% 4% no-repeat,
  linear-gradient(180deg, #F4EFE6 0%, #E9E1D3 100%); }
.thumb-3 { background:
  linear-gradient(#0B0B0B, #0B0B0B) 0 0 / 100% 10% no-repeat,
  conic-gradient(from 210deg at 60% 55%, #AAEEC4, #74BCFF, #917EDA, #FFAE94, #AAEEC4),
  #0B0B0B; }
.thumb-4 { background:
  linear-gradient(#FFF083, #FFF083) 10% 30% / 34% 34% no-repeat,
  linear-gradient(#222222, #222222) 10% 74% / 50% 6% no-repeat,
  linear-gradient(#222222, #222222) 10% 84% / 34% 4% no-repeat,
  radial-gradient(circle at 78% 40%, #502BD8 0 18%, transparent 18.5%),
  linear-gradient(135deg, #FBFAF7 0%, #EFEDE6 100%); }
.thumb-5 { background:
  repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0 1px, transparent 1px 12.5%),
  linear-gradient(#FFFFFF, #FFFFFF) 50% 46% / 60% 12% no-repeat,
  linear-gradient(200deg, #0F3D3E 0%, #1E6F5C 60%, #29BB89 100%); }
.thumb-6 { background:
  radial-gradient(ellipse at 30% 70%, #FFC5B1 0 30%, transparent 31%),
  radial-gradient(ellipse at 72% 34%, #FF602C 0 24%, transparent 25%),
  linear-gradient(#222222, #222222) 8% 8% / 22% 3% no-repeat,
  #FFF9D0; }
.thumb-7 { background:
  linear-gradient(90deg, #222222 0 50%, #F8F8F8 50% 100%) 0 0 / 100% 100%,
  #222222; }
.thumb-7::after { content: ""; position: absolute; left: 50%; top: 50%; width: 34%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; background: #FA5D29; }
.thumb-8 { background:
  linear-gradient(#FFFFFF, #FFFFFF) 50% 86% / 30% 7% no-repeat,
  radial-gradient(circle at 50% 40%, #B4D7F8 0 12%, #74BCFF 12% 24%, #49B3FC 24% 36%, transparent 36.5%),
  linear-gradient(180deg, #0D1B2A 0%, #1B263B 100%); }
.thumb-9 { background:
  linear-gradient(#222222, #222222) 6% 10% / 30% 6% no-repeat,
  linear-gradient(#C0AB3C, #C0AB3C) 6% 90% / 40% 52% no-repeat,
  linear-gradient(#DBD6C0, #DBD6C0) 94% 90% / 46% 70% no-repeat,
  #F4F1E8; }
.thumb-10 { background:
  repeating-radial-gradient(circle at 70% 60%, #6749D1 0 6px, #917EDA 6px 12px),
  #6749D1; }
.thumb-10::after { content: ""; position: absolute; inset: 16% 50% 16% 8%; background: #FFFFFF; border-radius: 8px; }
.thumb-11 { background:
  linear-gradient(#FFFFFF, #FFFFFF) 8% 12% / 84% 2px no-repeat,
  linear-gradient(#E2F4E9, #E2F4E9) 8% 80% / 26% 50% no-repeat,
  linear-gradient(#C8E4D3, #C8E4D3) 50% 80% / 26% 50% no-repeat,
  linear-gradient(#AAEEC4, #AAEEC4) 92% 80% / 26% 50% no-repeat,
  #1D3B2A; }
.thumb-12 { background:
  linear-gradient(115deg, transparent 0 48%, #FFFFFF 48% 49%, transparent 49% 100%),
  linear-gradient(115deg, #CE6644 0%, #FF9667 50%, #FFFBE2 100%); }
```

Recipes 7 and 10 need `.figure-rollover__file { position: absolute; }`
(already set) so their `::after` layers sit inside the thumbnail.
Every thumbnail carries `role="img"` and an `aria-label` copy
`card.N.alt`.

Avatar recipes (`.avatar-name__img.avatar-N`, 28×28, `border-radius: 50%`):

| Class | Background |
| --- | --- |
| `.avatar-1` | `linear-gradient(135deg, #FF602C, #FFC5B1)` |
| `.avatar-2` | `linear-gradient(135deg, #502BD8, #917EDA)` |
| `.avatar-3` | `linear-gradient(135deg, #74BCFF, #E2F4E9)` |
| `.avatar-4` | `linear-gradient(135deg, #222222, #6B6B6B)` |
| `.avatar-5` | `linear-gradient(135deg, #C0AB3C, #FFF083)` |
| `.avatar-6` | `linear-gradient(135deg, #AAEEC4, #49B3FC)` |

Each avatar shows the maker's initial (`::before` content from
`data-initial`, 12px 600 `#FFFFFF`, centered) — spec.

Color-filter swatches (16, `data-value` = label lower-case):

| Label | Hex | Label | Hex |
| --- | --- | --- | --- |
| White | `#FFFFFF` | Black | `#222222` |
| Gray | `#BDBDBD` | Cream | `#F8F0EE` |
| Navy | `#14213D` | Red | `#E23B2E` |
| Orange | `#FA5D29` | Yellow | `#FFF083` |
| Lime | `#C6EA5A` | Green | `#29BB89` |
| Cyan | `#49B3FC` | Blue | `#2F5BEA` |
| Indigo | `#502BD8` | Violet | `#917EDA` |
| Magenta | `#C93C9B` | Pink | `#FFAE94` |

---

## Motion & Interaction

### Principles

- Motion is functional: state feedback (300ms), reveals (200–600ms),
  and two ambient loops (marquee, chip shine).
- Easing: `ease` for state, `linear` for loops, `ease-out` for panels,
  `cubic-bezier(0, 1, 0.5, 1)` (observed) for card reveals.
- Durations: 300ms hover/focus, 400ms cookie, 600ms reveal, 1s × 5
  count pulse, 6s shine, marquee from width (≥20s).
- Nothing animates layout properties (width only on the 1270–1599
  search field, 300ms).

### Specific behaviors

- **Link hover:** underline bars grow (`scaleX` 0 → 1) for nav; text
  turns `#C2410C` for text links and footer links.
- **Card hover:** lift 2px, overlay fade, thumbnail dim to 0.92, vote
  pill appears; vote icon nudges 3px right on pill hover.
- **Facet open:** instant/200ms panel, chevron flips, count pulses.
- **Load more:** skeleton shimmer then staggered card rise.
- **Back-to-top:** fades in after one viewport; glyph spins during the
  smooth scroll.
- **Header:** static; no hide-on-scroll, no shadow change.

### Reduced motion

The original ships no `prefers-reduced-motion` handling. The build adds:

```css
@media (prefers-reduced-motion: reduce) {
  .marquee-top__wrapper { animation: none; width: auto; }
  .marquee-top__set[aria-hidden="true"] { display: none; }
  .marquee-top__set { flex-wrap: nowrap; }
  .anim-shiny { animation: none; background-image: none; }
  .breadcrumb-filters__count.is-pulsing { animation: none; }
  .grid-cards__item.is-new, .grid-cards__item.is-skeleton .figure-rollover { animation: none; }
  .mega:not([hidden]), .nav-filters__dropdown:not([hidden]), .mobile-nav:not([hidden]) { animation: none; }
  .bt-nav svg { animation: none !important; }
  .card-site, .figure-rollover__file { transition: none; }
  .card-site:hover { transform: none; }
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition-duration: 1ms !important; }
}
```

JS also checks `reduce.matches` before starting the marquee, pulsing,
smooth scrolling and the 600ms load delay.

---

## Responsive Behavior

| Breakpoint | Media query | Page inset | Grid columns | Changes |
| --- | --- | --- | --- | --- |
| Base | default | 20px | 1 | Marquee hidden; header 54px: hamburger, wordmark, submit (short label); facet list scrolls horizontally; lead-in below facets; density toggle hidden; cookie popup full-width bottom sheet, radius 0; back-to-top 16px from edges |
| sm | `@media (min-width: 576px)` | 20px | 2 | Marquee shown (50px) |
| md | `@media (min-width: 768px)` | 32px | 2 | Filter bar `auto 1fr` grid; density toggle shown; header shows sign-in + full submit label; cookie popup floating 400px at right/bottom 30px; back-to-top 40px; footer 4 columns |
| lg | `@media (min-width: 1100px)` | 32px | 3 | Footer top `1fr 3fr` |
| xl | `@media (min-width: 1270px)` | 52px | 3 | Header 71px; desktop nav items 1–6 + Explore mega menu; search collapsed to 42px icon; hamburger hidden; drawer closed |
| xxl | `@media (min-width: 1490px)` | 52px | `data-cols` (4 default, 3 optional) | Density toggle takes effect |
| xxxl | `@media (min-width: 1600px)` | 52px | `data-cols` | All 12 nav items; search field open at 240px |

Per section:

- **Marquee:** hidden <576; otherwise unchanged.
- **Header:** <1270 grid of hamburger | wordmark | actions
  (`grid-template-columns: auto 1fr auto; gap: 12px`), nav and search
  hidden; submit label `header.submitShort` below 768.
- **Page head:** wraps; H1 size via `--fs-title` clamp.
- **Filter bar:** stacked <768 (facets first, then lead-in); facet panels
  become bottom sheets <768 (see Behavior).
- **Grid:** 1 / 2 / 3 / data-cols; gap 30px 20px always.
- **Footer:** columns 2 (<768) / 4; bottom row stacks <768.
- **320px rule:** at 320×640 `document.documentElement.scrollWidth`
  MUST equal 320. Requirements: header row = 40px hamburger + wordmark
  (~110px) + submit with `header.submitShort` (≤ 96px) + gaps 24px ≤
  280px; facet strip scrolls inside itself (`overflow-x: auto`); card
  titles use `text-overflow: ellipsis`; marquee is hidden; cookie sheet
  is `width: 100%` with `box-sizing: border-box`; mega menu does not
  render below 1270; footer social row wraps.
- **Touch:** all panels open on click/tap; card overlay replaced by an
  always-visible compact vote pill under `@media (hover: none)`;
  marquee hover-pause does not apply; tap targets ≥ 32px (facets,
  density, collect 28px icon inside a 32px hit area via
  `padding: 2px`).

---

## Content & Voice

- **Tone:** editorial, confident, compact; the chrome describes and
  sorts, it does not sell (except the promo strip).
- **Sentence length:** lead-in one sentence of 14–20 words plus an
  optional second; labels 1–3 words.
- **Capitalization:** sentence case for titles, nav, links; uppercase
  only for facet buttons, vote pill, overlay eyebrow.
- **Punctuation:** no exclamation marks; middle dot `·` separates byline
  parts; thin space as thousands separator in counts.
- **CTA vocabulary:** short verbs — vote, load, submit, sign in,
  accept.
- **Numbers:** full count beside the H1; mega menu counts abbreviated
  with `K` above 9 999 (e.g. `24K`).
- **Brand name:** the studio's own name appears only as the plain-text
  wordmark.

### Copy deck for the build

All strings are original to this spec. Names of sites, makers and
studios are fictional. Length class: S ≤ 3 words, M ≤ 12, L ≤ 30.

| Key | Where | Text | Class |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Interactive sites — gallery sample | M |
| `meta.description` | meta | A sample category index: a dense grid of interactive sites with filters and a live count. | L |
| `brand.name` | wordmark | awwwards | S |
| `brand.dot` | wordmark | . | S |
| `a11y.skip` | skip link | Skip to the gallery | S |
| `a11y.menuOpen` | hamburger | Open menu | S |
| `a11y.menuClose` | hamburger | Close menu | S |
| `a11y.search` | search label | Search the gallery | S |
| `a11y.cols3` | density | Show three columns | S |
| `a11y.cols4` | density | Show four columns | S |
| `a11y.top` | back-to-top | Back to top | S |
| `a11y.home` | wordmark label | Gallery home | S |
| `promo.name` | marquee | Studio Pass | S |
| `promo.offer` | marquee | Every masterclass, one flat plan, cancel any time | M |
| `promo.aria` | marquee link | About the Studio Pass membership | M |
| `nav.1` | nav (Explore) | Explore | S |
| `nav.2` | nav | Awards | S |
| `nav.3` | nav (current) | Websites | S |
| `nav.4` | nav | Collections | S |
| `nav.5` | nav | Elements | S |
| `nav.6` | nav | Academy | S |
| `nav.7` | nav | Jobs | S |
| `nav.8` | nav | Market | S |
| `nav.9` | nav | Directory | S |
| `nav.10` | nav | Events | S |
| `nav.11` | nav | Community | S |
| `nav.12` | nav | Journal | S |
| `mega.tab.1` | mega tab | Awards | S |
| `mega.tab.2` | mega tab | Websites | S |
| `mega.tab.3` | mega tab | Inspiration | S |
| `mega.tab.4` | mega tab | Courses | S |
| `mega.p1` | panel 1 links / counts | Day award 6 204 · Mention 24K · Dev award 3 980 · Nominee 47K | M |
| `mega.p2` | panel 2 | All categories 61K · Portfolio 9 412 · E-commerce 5 107 · Agencies 7 733 | M |
| `mega.p3` | panel 3 | Collections 18K · Elements 32K · Palettes 1 260 · Type pairs 940 | M |
| `mega.p4` | panel 4 | Motion 42 · Three-dimensional 18 · Interface 37 · Careers 11 | M |
| `search.placeholder` | search | Search sites, studios, tags | S |
| `header.signin` | button | Sign in | S |
| `header.submit` | button | Submit a site | S |
| `header.submitShort` | button <768 | Submit | S |
| `crumb.1` | breadcrumb | Websites | S |
| `head.title` | H1 | Web & Interactive | S |
| `head.countSr` | H1 hidden | {n} sites in this category | S |
| `filter.1` | facet | Awards | S |
| `filter.2` | facet | Countries | S |
| `filter.3` | facet | Categories | S |
| `filter.4` | facet | Tags | S |
| `filter.5` | facet | Colors | S |
| `filter.1.items` | awards panel | Day award · Month award · Year award · Dev award · Mention · Nominee | M |
| `filter.2.items` | countries panel | Argentina · Canada · France · Germany · Japan · Netherlands · Norway · Spain · United Kingdom · United States | M |
| `filter.3.items` | categories panel | Architecture · Culture · E-commerce · Fashion · Food & drink · Games · Music · Portfolio · Technology · Travel | M |
| `filter.4.items` | tags panel | Animation · Colorful · Grid · Minimal · Scrolling · Three-dimensional · Transitions · Typography | M |
| `filter.5.items` | colors panel | the 16 swatch labels in the swatch table | M |
| `filter.search` | panel input | Type to narrow | S |
| `filter.empty` | panel | Nothing matches that | S |
| `lead.short` | lead-in | A running index of interactive sites the jury picked for craft, motion and ideas worth borrowing. | L |
| `lead.more` | lead-in extra | Narrow it by award, country, category, tag or dominant color, and the count beside the title follows along. | L |
| `lead.toggleMore` | toggle | Read more | S |
| `lead.toggleLess` | toggle | Show less | S |
| `grid.heading` | hidden H2 | Sites in this category | S |
| `grid.more` | button | Load more sites | S |
| `grid.loading` | loader SR | Loading more sites | S |
| `grid.loadedSr` | live region | {n} more sites loaded | S |
| `grid.resultsSr` | live region | {n} sites match | S |
| `grid.none` | empty grid | No sites match these filters. | M |
| `grid.reset` | empty grid button | Clear filters | S |
| `grid.end` | after 2 loads | That's the end of this sample. | M |
| `card.eyebrow` | overlay | Website | S |
| `card.vote` | vote pill | Vote | S |
| `card.voted` | vote pill pressed | Voted | S |
| `card.collect` | collect label | Save to a collection | M |
| `card.collected` | collect pressed | Saved to a collection | M |
| `card.by` | byline prefix | by | S |
| `footer.tagline` | footer | Recognising the people who make the web feel crafted. | M |
| `footer.col.1` | footer col | Gallery — Websites · Collections · Elements | S |
| `footer.col.2` | footer col | Learn — Academy · Courses · Events | S |
| `footer.col.3` | footer col | Work — Jobs · Directory · Market | S |
| `footer.col.4` | footer col | About — FAQ · About us · Contact | S |
| `footer.legal.1..3` | legal | Cookies · Terms · Privacy | S |
| `footer.connect` | social lead | Follow: | S |
| `footer.social.1..7` | social text links | Instagram · LinkedIn · X · Facebook · YouTube · TikTok · Pinterest | S |
| `footer.contact` | footer col 4 extra | hello@gallery.example | S |
| `cookie.title` | popup | Cookies, briefly | S |
| `cookie.body` | popup | This sample stores one choice so the notice stays closed. Nothing else is kept. | L |
| `cookie.accept` | popup | Accept | S |
| `cookie.decline` | popup | Decline | S |

Footer column heads (`Gallery`, `Learn`, `Work`, `About`) render as
`p.footer__head` 13px 600 `#6B6B6B` uppercase `0.04em` above each list.

Card data (cards 1–12 in markup, 13–20 appended by "load more"; `award`
→ budget-tag modifier; `alt` = `card.N.alt`):

| N | Name | Maker | Country | Award | Category | Tags | Color | Thumb / avatar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Northlight Atelier | Studio Halden | Norway | day (`--small--solid--black.anim-shiny`) | Architecture | Scrolling Minimal | Navy | 1 / 1 |
| 2 | Paper Tigers Press | Okapi Works | United Kingdom | mention (`--small`) | Culture | Typography Minimal | Cream | 2 / 2 |
| 3 | Prism Signal | Mira & Vos | Netherlands | dev (`--dev`) | Technology | Three-dimensional Animation | Violet | 3 / 3 |
| 4 | Lemon Grid Bakery | Casa Ondo | Spain | nominee (`--nominee`) | Food & drink | Colorful Grid | Yellow | 4 / 4 |
| 5 | Fjordline Ferries | Tidewater Lab | Canada | day + dev | Travel | Scrolling Transitions | Green | 5 / 5 |
| 6 | Saltmarsh Records | Hollow Pine | United States | mention | Music | Colorful Animation | Orange | 6 / 6 |
| 7 | Quiet Arcade | Pixel Orchard | Japan | awards (`--awards`) | Games | Minimal Transitions | Black | 7 / 1 |
| 8 | Vela Optics | Brightside Co | Germany | nominee | E-commerce | Three-dimensional Grid | Blue | 8 / 2 |
| 9 | Kiln & Kettle | Studio Marrow | France | mention | E-commerce | Typography Grid | Yellow | 9 / 3 |
| 10 | Orbit Dairy | Loop Theory | Argentina | dev | Food & drink | Animation Colorful | Indigo | 10 / 4 |
| 11 | Moss Lab | Fernwork | Netherlands | nominee | Culture | Grid Minimal | Green | 11 / 5 |
| 12 | Tandem Type Foundry | Okapi Works | United Kingdom | day | Portfolio | Typography Transitions | Orange | 12 / 6 |
| 13 | Harbor Cinema Club | Reelhouse | Spain | mention | Culture | Scrolling | Navy | 1 / 1 |
| 14 | Granite Running | Studio Halden | Norway | nominee | Fashion | Minimal | Gray | 2 / 2 |
| 15 | Cloudberry Kids | Mira & Vos | Canada | dev | Technology | Colorful | Pink | 3 / 3 |
| 16 | Atlas of Small Things | Pixel Orchard | Japan | month | Portfolio | Animation | White | 4 / 4 |
| 17 | Ember Coffee Roasters | Casa Ondo | United States | mention | Food & drink | Typography | Red | 5 / 5 |
| 18 | Lumen Dance Company | Fernwork | France | nominee | Music | Transitions | Magenta | 6 / 6 |
| 19 | Driftwood Hotels | Tidewater Lab | Germany | dev | Architecture | Grid | Cyan | 7 / 1 |
| 20 | Sora Bikes | Loop Theory | Japan | awards | E-commerce | Three-dimensional | Lime | 8 / 2 |

Award chip labels and modifiers: day `Day award`
(`--small--solid--black.anim-shiny`), month `Month award`
(`--small--solid--black`, no shine), awards `Year award` (`--awards`),
dev `Dev award` (`--dev`), mention `Mention` (`--small`), nominee
`Nominee` (`--nominee`). `data-award` holds the space-separated keys
(card 5: `day dev`). `card.N.alt` = "Preview of
{Name}, a {Category lower-case} site by {Maker}". Every country,
category, tag and color in this table appears in its facet list, so
each facet item matches at least one of the 20 cards.

---

## Information Architecture

Observed routes (from markup and v1); the build links them all to `#`:

- `/websites/web-interactive/` — this category index (grid + facets).
- `/websites/` — all-websites landing (breadcrumb target).
- `/websites/sites_of_the_day/`, `/websites/sites_of_the_month/`,
  `/websites/sites_of_the_year/`, `/websites/developer/`,
  `/websites/honorable/`, `/websites/nominees/` — award filters
  (Awards facet).
- `/collections/search/`, `/elements/`, `/academy/`, `/jobs/search/`,
  `/market/`, `/directory/search/` — sections in nav and footer.
- `/faqs/`, `/about-us/`, `/contact-us/` — utility (footer).
- `/cookies-policy/`, `/terms/`, `/privacy-policy/` — legal (footer).
- `/sites/{slug}/` — entry detail; `/sites/{slug}/content` — preview
  fragment opened from a thumbnail click.

Page landmarks in the build: `header` (banner), `nav[aria-label=Primary]`,
`main#main` containing `nav[aria-label=Breadcrumb]`,
`nav[aria-label=Filters]`, `section` grid; `footer` (contentinfo).

---

## Accessibility

- **Contrast (computed, WCAG 2.x):**

| Text | Background | Ratio | Use | Result |
| --- | --- | --- | --- | --- |
| `#222222` | `#F8F8F8` | 14.98 | body, title, facets | AAA |
| `#222222` | `#FFFFFF` | 15.91 | panels, footer, buttons | AAA |
| `#222222` | `#EDEDED` | 13.59 | search field, pressed density | AAA |
| `#222222` | `#F8F0EE` | 14.16 | featured fill | AAA |
| `#FFFFFF` | `#222222` | 15.91 | cookie popup, dark buttons, black chips | AAA |
| `#D5D5D5` | `#222222` | 10.84 | cookie body | AAA |
| `#6B6B6B` | `#F8F8F8` | 5.02 | bylines, placeholders | AA |
| `#6B6B6B` | `#FFFFFF` | 5.33 | footer heads, legal | AA |
| `#C2410C` | `#F8F8F8` | 4.88 | count, link hover | AA |
| `#C2410C` | `#FFFFFF` | 5.18 | dropdown item hover, footer hover | AA |
| `#222222` | `#FA5D29` | 5.05 | submit button hover | AA |
| `#FFFFFF` | `#502BD8` | 7.84 | awards chip | AAA |
| `#FA5D29` | `#F8F8F8` | 2.97 | NOT used for text | fail → decorative only |
| `#FF9667` | `#F8F8F8` | 2.02 | pulse peak only (transient) | decorative |
| `#FFFFFF` | `#FA5D29` | 3.15 | never used | — |

  v1 reported 3.5:1 for orange on grey; the computed value is 2.97, so
  every orange text in the build uses `#C2410C`. The observed counter
  color `#FF9667` (2.02) is used only as the pulse peak.
  Overlay text: `#FFFFFF` sits on the bottom of `--overlay`, where the
  gradient is ≥ `rgba(34, 34, 34, 0.85)` over any thumbnail; against
  the lightest thumbnail color (`#FFFFFF`) the composite is `#434343`,
  giving 9.89:1 for white text.
- **Focus:** the original sets `outline: none` on buttons and inputs.
  The build uses
  `:focus-visible { outline: 2px solid #C2410C; outline-offset: 2px; }`
  and on dark surfaces (`.cookies-popup`, `.button--small--rounded`)
  `outline-color: #FFFFFF`. Never `outline: none` without this rule.
- **Skip link:** first focusable element, targets `#main`.
- **Landmarks:** see Information Architecture; every `nav` labelled.
- **Controls are buttons:** the original's facet and dropdown triggers
  are `span`s; the build uses `<button type="button">` with
  `aria-expanded` and `aria-controls` for Explore, facets, hamburger,
  read more; `aria-pressed` for density, vote, collect.
- **Menus:** Escape closes mega menu, facet panel and drawer and
  returns focus to the trigger; outside click closes; tabs use roving
  tabindex with arrow keys; the drawer traps focus while open.
- **Live regions:** one `div.visually-hidden[aria-live="polite"]` in
  `main` announces filter results and loaded cards.
- **Images:** thumbnails `role="img"` with `aria-label`; avatars and
  icons `aria-hidden="true"`; sprite `<svg>`s `focusable="false"`.
- **Marquee:** second set `aria-hidden`; overlay link labelled; pauses
  on hover/focus; never runs under reduced motion.
- **Reduced motion:** see Motion & Interaction.
- **Language:** `<html lang="en">`.
- **Target size:** every control ≥ 32×32 hit area.

---

## Build Specification

### Files

- `showcase/html/awwwards/index.html` — links `../../css/awwwards/style.css`
  and `../../js/awwwards/script.js` (two levels up, exactly).
- `showcase/css/awwwards/style.css` — tokens, base, layout, components,
  sections, thumbnail/avatar recipes, keyframes, media queries,
  reduced motion.
- `showcase/js/awwwards/script.js` — one IIFE, no libraries, no modules.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Interactive sites — gallery sample</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#F8F8F8">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23222222'/%3E%3Ccircle cx='22' cy='22' r='4' fill='%23FA5D29'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/awwwards/style.css">
  <script src="../../js/awwwards/script.js" defer></script>
</head>
```

(The DOM skeleton shows the script at the end of `body`; use the `defer`
tag in the head instead and omit the body one.)

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton: sprite, skip link,
   marquee (2 × 6 items), header with 12 nav items and the mega menu,
   drawer, page head, filter bar with five panels, 12 cards from the
   card data table, loader, load-more, footer, back-to-top, cookie
   popup, live region; every string from the Copy deck.
2. Paste the `:root` block verbatim; add base styles:
   `html { font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }`,
   `body { margin: 0; background: var(--bg-primary); color: var(--color-primary); font: 300 var(--fs-primary)/var(--lh-body) var(--font-sans); }`,
   `.inner`, `.visually-hidden`, `.skip-link`, `:focus-visible`,
   `[hidden] { display: none !important; }`.
3. Breakpoint variables: `--pad-inner` 32px at md, 52px at xl;
   `--header-height` 71px at xl.
4. Components: wordmark, button family, nav link, facet button, budget
   tag, link-underlined, density toggle.
5. Marquee strip and sticky header (mobile grid first, desktop nav at
   xl, nav truncation 1270–1599, search behaviour), mega menu, drawer.
6. Page head with count and density toggle; filter bar grid; facet
   dropdowns, search inputs, swatch panel, overlay, mobile bottom sheet.
7. Card grid (column table), card component with overlay, center pill,
   info row, touch variant.
8. Thumbnail, avatar and swatch recipes exactly as listed.
9. Loader, load-more, end text, footer, back-to-top, cookie popup.
10. Keyframes, panel animations and the reduced-motion block; all media
    queries (576 / 768 / 1100 / 1270 / 1490 / 1600).
11. `script.js`: boot + store helper, then each init in the order of
    the Behavior section; `DATA` array of 20 cards; every init in
    `try/catch` with `console.warn`.
12. Verify at 320, 375, 768, 1024, 1280, 1440, 1600 and 1920 widths;
    keyboard-walk every control; run the tests.

### Do not

- Do not copy text, logos, thumbnails, avatars, icons or code from the
  original; do not hotlink anything from its CDN.
- Do not draw or trace the logo; the wordmark is text.
- Do not put a dark (`#222222`) marquee strip above the header; it is
  the light gray variant with dark text.
- Do not show the hamburger at ≥1270px or hide the desktop nav there
  (the v1 build showed a hamburger on desktop).
- Do not use `auto-fill` alone for the grid; follow the explicit column
  table so desktop shows 4 columns at ≥1490.
- Do not round thumbnails beyond 8px, add card shadows, borders or
  white card frames; the info row sits on the page background.
- Do not use orange `#FA5D29` for text, and never put white text on
  orange.
- Do not add a hero, banner image, gradient page background or big
  marketing headline; the page starts with the title row.
- Do not put the lead-in prose in the left column; facets left, prose
  right.
- Do not mention prices or a monthly fee in the promo strip.
- Do not make the facet triggers `span`s or drop `aria-expanded`.
- Do not load Inter Tight weights beyond 300–700 or substitute another
  family.
- Do not put the back-to-top control on the left.
- Do not add tracking, reCAPTCHA, a login modal or a preview iframe.
- Do not use real site, studio or person names in cards.

---

## Acceptance Criteria

### Visual

- [ ] Page background computes to `rgb(248, 248, 248)` (`#F8F8F8`) and body text to `rgb(34, 34, 34)`.
- [ ] Every text element uses the Inter Tight family (computed `font-family` starts with `"Inter Tight"`).
- [ ] Body copy is 14px weight 300; H1 uses `--fs-title` at weight 500.
- [ ] The count beside the H1 is weight 700 and colored `#C2410C` at rest.
- [ ] The marquee strip is 50px tall with a `#F8F8F8` background and `#222222` text.
- [ ] Header is 71px tall at 1440px wide and 54px at 375px, white, with a 1px `#EDEDED` bottom border.
- [ ] Thumbnails have `aspect-ratio: 4 / 3` and `border-radius: 8px`.
- [ ] Grid gap computes to `30px 20px`.
- [ ] Facet dropdown panels are white with radius 8px and `box-shadow: 0 0 6px 0 rgba(0, 0, 0, 0.2)`.
- [ ] Twelve distinct thumbnail recipes render (no two cards share a thumbnail among cards 1–12).
- [ ] No orange text with contrast below 4.5:1 exists on the page.

### Structure

- [ ] DOM order: skip link, marquee, header, drawer, main (page head, filter bar, grid), footer, back-to-top, cookie popup.
- [ ] Exactly one `h1`, with `data-count="10336"` and the formatted count rendered beside it.
- [ ] The header nav contains 12 items; the third has `aria-current="page"`.
- [ ] Five facet buttons in the order Awards, Countries, Categories, Tags, Colors; the Colors panel shows 16 swatches.
- [ ] The grid contains 12 cards at load, each with overlay, vote pill, name, award chip(s) and byline.
- [ ] All strings match the Copy deck; no original copy beyond the allowed category title.
- [ ] HTML links `../../css/awwwards/style.css` and `../../js/awwwards/script.js`.

### Behavior

- [ ] Clicking a facet opens its panel, sets `aria-expanded="true"`, closes any other panel, and the count pulses (unless reduced motion).
- [ ] Escape, an outside click and the overlay click each close an open panel; Escape returns focus to its button.
- [ ] Typing in a panel's search input hides non-matching items and shows the empty message when none match.
- [ ] Selecting a facet item hides non-matching cards and updates the count; selecting it again restores all cards and `10 336`.
- [ ] The density toggle switches between 3 and 4 columns at ≥1490px and the choice survives reload (`aw-cols`).
- [ ] "Load more" shows the spinner for 600ms, appends 4 cards with a staggered rise, and after two loads is replaced by the end text.
- [ ] The vote pill and collect button toggle `aria-pressed` and their labels.
- [ ] The Explore button opens the mega menu; arrow keys move between its 4 tabs.
- [ ] Below 1270px the hamburger opens the drawer, traps focus, and Escape closes it.
- [ ] Back-to-top appears after one viewport of scrolling, scrolls to the top, and stays hidden while the cookie popup is visible.
- [ ] The cookie popup appears after ~800ms on first visit and never again after accept or decline.
- [ ] The marquee runs only while visible and pauses on hover.

### Responsive

- [ ] At 320×640 `document.documentElement.scrollWidth === 320`.
- [ ] Grid shows 1 / 2 / 3 / 4 columns at 375 / 768 / 1280 / 1600 widths (density 4).
- [ ] The marquee is hidden below 576px; the density toggle is hidden below 768px.
- [ ] At 1270–1599px only nav items 1–6 show and the search collapses to a 42px button; at ≥1600 all 12 items and a 240px field show.
- [ ] Below 768px the cookie popup is a full-width bottom sheet with no radius.
- [ ] Under `(hover: none)` the vote pill is visible on every card without hovering.

### Accessibility

- [ ] Every interactive element shows a visible `:focus-visible` outline (2px, `#C2410C` or white on dark).
- [ ] The skip link is the first focusable element and moves focus to `#main`.
- [ ] Facet, Explore, hamburger and read-more triggers are `<button>` elements with `aria-expanded` and `aria-controls`.
- [ ] Under `prefers-reduced-motion: reduce` the marquee, chip shine, count pulse and card reveals do not animate.
- [ ] Filter results and loaded cards are announced through a polite live region.
- [ ] All nav landmarks have distinct labels; the page has `lang="en"`.

---

## Sources

- Category index (observed page) —
  https://www.awwwards.com/websites/web-interactive/ (not re-opened for v2;
  network access to the original is blocked).
- Rendered DOM (Playwright) — `tmp/awwwards/playwright/homepage.html`
  (inline stylesheet: tokens, keyframes, component CSS).
- Computed styles — `tmp/awwwards/playwright/computed-styles.json`
  (113 elements).
- SVG sprite — `tmp/awwwards/playwright/svgs/sprite-icons__2575b8db.svg`.
- Full-page screenshot — `tmp/awwwards/playwright/homepage-fullpage.png`.
- JS chunks — `tmp/awwwards/playwright/js/5880.7efd7b75.js` (GSAP),
  `tmp/awwwards/playwright/js/7384.aa4162b5.js` (Stimulus + Axios),
  `tmp/awwwards/playwright/js/redesign_grid.56c0c948.js` (count pulse).
- Manifest — `tmp/awwwards/manifest.json` (75 entries).
- v1 spec of this file (2026-06-20) — facts carried over; contradictions
  resolved as listed in Visual Language and Layout & Grid.
- v1 sample build `showcase/{html,css,js}/awwwards/` — read only to find
  drift (desktop hamburger, dark marquee, price in promo); no facts taken.
- No screenshot of the original Awwwards page exists in the repository
  root; nothing visual was taken from screenshots.
- Contrast ratios computed with the WCAG 2.x relative-luminance formula.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: full token block,
  explicit grid column table, page blueprint and DOM skeleton, component
  state tables, keyframe bodies, JS timelines and behavior pseudo-code,
  thumbnail/avatar/swatch recipes, original copy deck with fictional
  sites and makers, computed contrast (orange text replaced by
  `#C2410C`), responsive table with 320px rule, build order, do-not
  list and acceptance criteria. Resolved v1 contradictions: marquee
  color, H1 weight, grid columns at 576–768, filter-bar column sides,
  back-to-top side, cookie popup final offset, counter color.
- 2026-06-20 — Initial draft by opencode, from the Phase 1 dump at
  `tmp/awwwards/` (Playwright render of the Web & Interactive category
  index, scraped 2026-06-19).
