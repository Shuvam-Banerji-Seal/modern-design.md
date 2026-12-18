# Bureau Cool — design.md

> A structured design specification of **https://bureau.cool**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/bureau-cool/` (gitignored)
> **Build target:** `showcase/html/bureau-cool/index.html`, `showcase/css/bureau-cool/style.css`, `showcase/js/bureau-cool/script.js`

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

Bureau Cool is the one-page portfolio of a small design studio that
works for brands, artists and cultural institutions. The page is an
editorial poster on a flat light-grey field (`#DEDEDE`): a full-height
title card with a huge uppercase monospaced serif wordmark and a bold
monospaced sans subtitle, two small outlined pill buttons, then a long
vertical list of projects set in viewport-scaled type with very large
gaps, and finally an Information section (statement, contact, three
lists, internships, press dates). Its signature is the clash of two
monospaced faces — a heavy mono sans for chrome and a quirky mono serif
for display and metadata — plus a floating, draggable 16:9 media card
that hangs over the page and previews project covers. Motion is
restrained (150 ms scale nudges, a blinking dot, a wobbling update
line); the work and the type carry the design.

**Category:** Portfolio (design studio)
**Primary surface observed:** Homepage (`/`) + Shop (`/0000`, a
full-viewport Three.js product canvas; not rebuilt here)
**Tone:** editorial, art-directed, dry, confident; almost all caps
**Framework detected (if any):** SvelteKit 2 (Svelte 5) + Vite +
Tailwind CSS v4; Sanity CMS; Mux video; GSAP 3 (Flip); Three.js on
`/0000`

### Signature traits (must survive any rebuild)

1. One flat page colour: `--bg-base` `#DEDEDE` on `html` and `body`,
   black text `#000000`, no sections with other backgrounds, no
   gradients on the page itself.
2. Two monospaced faces only: display/metadata serif (`--font-serif`,
   Courier Prime in the build) and chrome/headline sans
   (`--font-sans`, Roboto Mono 700 in the build), every visible string
   UPPERCASE except the Information paragraph and the internship text.
3. Viewport-scaled display type with line-height 1: wordmark
   `.bigserif` 5vw, headlines `.bigsans` 4.8vw (69.12 px at 1440),
   project titles `.midserif` 3.5vw — all from 640 px up.
4. Pill buttons: 8 px radius, 1 px black border, `#DEDEDE` fill,
   12/14 px mono-bold label with line-height 1; hover scales the label
   to 0.95 over 150 ms.
5. A vertical project list with huge gaps (128 px → 240 px → 288 px)
   where every entry starts with a filled black circle (16/24/32 px)
   aligned to the first title line.
6. A floating, draggable 360 × 202.5 px (16:9) media card, `position:
   fixed` near the top-right (≈72 px from the right edge, ≈78 px from
   the top at 1440 × 900), resizable from its left and right edges,
   showing the hovered project's cover.
7. A tiny "recent update" line with a 1.5 s blinking dot and the
   left-right wobble `moveleftright`.
8. Page gutter 12 px (mobile) / 20 px (≥ 768 px); everything is
   left-aligned to that gutter.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the homepage: title card, pills, update line, project
  list, floating draggable preview card, Information section; with
  original placeholder copy and generated covers.
- **Is not:** a copy of the original's text, wordmark artwork, licensed
  fonts, Sanity images, Mux videos, the `/0000` shop and its 3D canvas,
  or code. Those are replaced as described in "Assets → Substitution
  plan for the build".

---

## Visual Language

### Color

Values come from `css/app.DIPekTPO__3e618f48.css` (Tailwind v4 theme
layer, colours declared in `oklch()`) and the rendered DOM. v1 converted
several `oklch()` values to wrong hex codes; this table uses the hex that
the observed `oklch()` values resolve to (Tailwind v4 palette) and notes
the v1 figure.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#DEDEDE` | `--color-greey`, set on `html` |
| Background (pill fill) | `--bg-pill` | `#DEDEDE` | `bg-greey` inside every pill |
| Background (pill, translucent) | `--bg-pill-50` | `rgba(222, 222, 222, 0.5)` | `bg-greey/50` |
| Background (elevated) | `--bg-elevated` | `#FFFFFF` | `--color-white`; card chrome |
| Background (inverted) | `--bg-inverted` | `#171717` | `--color-neutral-900` = oklch(20.5% 0 0) (v1 wrote `#343434`) |
| Background (shop) | `--bg-shop` | `#000000` | `.shop` on `/0000` only |
| Text (primary) | `--text-primary` | `#000000` | all body text, titles, pills |
| Text (secondary) | `--text-secondary` | `#525252` | (spec) Tailwind neutral-600; used where the build needs a quieter readable line |
| Text (on dark) | `--text-on-dark` | `#FFFFFF` | chip and badge labels |
| Neutral 200 | `--neutral-200` | `#E5E5E5` | oklch(92.2% 0 0) (v1 wrote `#EDEDED`); grab-dot hover fill |
| Neutral 400 | `--neutral-400` | `#A1A1A1` | oklch(70.8% 0 0) (v1 wrote `#B5B5B5`); decorative only |
| Neutral 500 | `--neutral-500` | `#737373` | oklch(55.6% 0 0) (v1 wrote `#8E8E8E`); count-badge fill |
| Neutral 500 / 60 | `--neutral-500-60` | `rgba(115, 115, 115, 0.6)` | grab-dot fill |
| Neutral 700 | `--neutral-700` | `#404040` | oklch(37.1% 0 0) (v1 wrote `#5E5E5E`); hover surface |
| Border (default) | `--border` | `#000000` | 1 px pill border |
| Border (subtle) | `--border-subtle` | `rgba(229, 229, 229, 0.2)` | `border-neutral-200/20` |
| Border (over imagery, hover) | `--border-on-media` | `rgba(255, 255, 255, 0.2)` | `border-white/20` |
| Accent | `--accent` | `#FFDF20` | `--color-yellow-300` = oklch(90.5% .182 98.111) (v1 wrote `#FDE047`, the v3 value); highlights only |
| Accent (warn) | `--warn` | `#E7000B` | `--color-red-600` = oklch(57.7% .245 27.325) (v1 wrote `#DC2626`); cart count on `/0000`; unused in the build |
| Scrim 20 | `--scrim-20` | `rgba(0, 0, 0, 0.2)` | `bg-black/20` chip fill (observed) |
| Scrim 50 | `--scrim-50` | `rgba(0, 0, 0, 0.5)` | `bg-black/50`; spinner overlay `#00000080` |
| Scrim 60 | `--scrim-60` | `rgba(0, 0, 0, 0.6)` | (spec) build chip fill (see Accessibility) |
| Scrim 80 | `--scrim-80` | `rgba(0, 0, 0, 0.8)` | `bg-black/80` |
| Scrim 90 | `--scrim-90` | `rgba(0, 0, 0, 0.9)` | `bg-black/90` |
| Progress track | `--cp-track` | `#555555` | `.cp circle.bg` stroke |
| Progress fill | `--cp-fill` | `#FFFFFF` | `.cp circle.fg` stroke |
| Spinner blade | `--spinner-blade` | `#69717D` | spinner keyframe start colour |

Generated-cover colours (build only, all (spec)): `--cover-a`
`#2B2B2B`, `--cover-b` `#8C8C8C`, `--cover-c` `#F2F2F2`, `--cover-d`
`#C9C2B8`, `--cover-e` `#1F2A2E`, `--cover-f` `#B8C4C9`.

- **Usage ratios (1440 × 900, first screen):** `#DEDEDE` ≈ 90 %;
  black type, pill borders and dots ≈ 7 %; preview card media ≈ 3 %;
  `#FFDF20` 0 % at rest (text selection and the update dot's "new"
  state only).
- **Pairings (WCAG 2.x contrast, computed):**
  - `#000000` on `#DEDEDE` → 15.61:1
  - `#000000` on `#FFFFFF` → 21.00:1
  - `#525252` on `#DEDEDE` → 5.81:1
  - `#737373` on `#DEDEDE` → 3.53:1 (fails AA; never used for text)
  - `#A1A1A1` on `#DEDEDE` → 1.92:1 (decorative only)
  - `#FFFFFF` on `#737373` → 4.74:1 (count badge)
  - `#FFFFFF` on `rgba(0, 0, 0, 0.6)` over `#FFFFFF` → 5.74:1 (worst
    case for the chip; over darker covers it is higher)
  - `#FFFFFF` on `rgba(0, 0, 0, 0.2)` over `#DEDEDE` → 2.12:1 (the
    original's chip fill; fails — the build uses 0.6)
  - `#000000` on `#FFDF20` → 15.83:1 (selection)
  - `#FFFFFF` on `#000000` → 21.00:1
- **Theme switching:** none. Light only; no `prefers-color-scheme`
  rule. The `/0000` route forces `#000000` (not in the build).

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display serif `.bigserif` (wordmark) | `var(--font-serif)` | 400 | `6.3vw`; ≥640 `5vw` | `5.9vw`; ≥640 `1` | `0` |
| Display sans `.bigsans` (subtitle, client names, info headline) | `var(--font-sans)` | 700 | `6.1vw`; ≥640 `4.8vw` | `5.8vw`; ≥640 `1` | `0` |
| Mid serif `.midserif` (project names) | `var(--font-serif)` | 400 | `5.4vw`; ≥640 `3.5vw` | `5.7vw`; ≥640 `3.7vw` | `0` |
| Small sans `.smallsans` (labels, pills, lists, paragraph) | `var(--font-sans)` | 700 | `12px`; ≥768 `14px` | 1.25 | `0` |
| Small serif `.smallserif` (meta, dates) | `var(--font-serif)` | 400 | `0.78rem` (12.48px); ≥768 `0.89rem` (14.24px) | 1.25 | `0` |
| Badge | `var(--font-sans)` | 700 | `8px` | 1 | `0` |
| Body default | `var(--font-sans)` | 700 | `16px` | 1.5 | `0` |

Resolved sizes (px; the original uses plain `vw`, no `clamp()`):

| Class | 320 | 375 | 768 | 1440 | 1920 |
| --- | --- | --- | --- | --- | --- |
| `.bigserif` size / lh | 20.16 / 18.88 | 23.63 / 22.13 | 38.40 / 38.40 | 72.00 / 72.00 | 96.00 / 96.00 |
| `.bigsans` size / lh | 19.52 / 18.56 | 22.88 / 21.75 | 36.86 / 36.86 | 69.12 / 69.12 | 92.16 / 92.16 |
| `.midserif` size / lh | 17.28 / 18.24 | 20.25 / 21.38 | 26.88 / 28.42 | 50.40 / 53.28 | 67.20 / 71.04 |
| `.smallsans` | 12 | 12 | 14 | 14 | 14 |
| `.smallserif` | 12.48 | 12.48 | 14.24 | 14.24 | 14.24 |

(The 69.12 px headline at 1440 is observed on `.info-b`; the other
values follow from the declared vw rules.)

Rules:

- `text-transform: uppercase` on every role except: `.info-s` (the
  studio paragraph) and the internship paragraph, which stay in
  sentence case (observed exception).
- `letter-spacing: 0` everywhere (observed: no tracking overrides).
- `font-feature-settings: normal`; dates use the mono figures as is.
- No `text-wrap: balance` (spec; the original lets lines break
  raggedly, which is part of the poster look).
- The original sets `user-select: none` on `html`; the build MUST NOT
  (spec, accessibility) — only the preview card gets
  `user-select: none`.
- No split-text markup; no per-letter animation.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| ArialMonospaced-Bold (self-hosted woff2, licensed; declared weight 500, intrinsically bold) | Roboto Mono | 700 | `"Roboto Mono", ui-monospace, Menlo, Consolas, monospace` | A neo-grotesque monospace like Arial Monospaced: plain Arial-like skeleton, fixed advance width, heavy stems at 700, large x-height |
| CentSchbookMonoBTWXX-Rg (self-hosted woff2, licensed; 400) | Courier Prime | 400 | `"Courier Prime", "Courier New", ui-monospace, monospace` | A monospaced serif with bracketed slab serifs and sturdier strokes than Courier New — closest Google match to Century Schoolbook Mono's even, bookish colour at display size |

Exact link (the only web-font request):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400&family=Roboto+Mono:wght@700&display=swap" rel="stylesheet">
```

The CSS MUST NOT name `ArialMonospaced-Bold`, `CentSchbookMonoBTWXX-Rg`,
`Space Mono` or `Cutive Mono`.

### Spacing & radius

- **Base unit:** 4 px (Tailwind v4 `--spacing: .25rem`), observed.
- **Scale (tokens, value = n × 4 px):**
  - `--space-0-5: 2px`
  - `--space-1: 4px`
  - `--space-1-5: 6px`
  - `--space-2: 8px`
  - `--space-2-5: 10px`
  - `--space-3: 12px`
  - `--space-4: 16px`
  - `--space-5: 20px`
  - `--space-8: 32px`
  - `--space-9: 36px`
  - `--space-12: 48px`
  - `--space-20: 80px`
  - `--space-32: 128px`
  - `--space-40: 160px`
  - `--space-60: 240px`
  - `--space-64: 256px`
  - `--space-72: 288px`
- **Page gutter:** `.padding` utility on the root wrapper: 12 px
  (`--space-3`) below 768 px, 20 px (`--space-5`) from 768 px. (v1 also
  mentions `inset-x-4` 16 px on the hero; the build uses the wrapper
  gutter only, so every left edge aligns.)
- **Section spacing (observed utilities):**
  - project list gap: `gap-y-32` 128 px mobile, `gap-y-60` 240 px at
    ≥ 768, `gap-y-72` 288 px at ≥ 1280. (v1 also lists `mb-28 md:mb-60`
    per entry; the build uses the gap values only, never both.)
  - work section bottom margin: `mb-40` 160 px / `md:mb-64` 256 px.
  - work label bottom margin: `mb-12` 48 px.
  - info headline bottom margin: `mb-9` 36 px.
  - info paragraph bottom margin: `mb-5` 20 px.
  - contact, lists grid, internships: `mb-20` 80 px / `md:mb-32` 128 px.
  - features list bottom margin: `mb-32` 128 px.
- **Containers:** `--container-lg` 512 px (`max-w-lg`, info paragraph),
  `--container-md` 448 px (`max-w-md`, address/blocks), hero title cap
  `max-w-[90vw]` / `sm:max-w-[80vw]`, info headline width `w-[95vw]` /
  `md:w-[88vw]`, list grid `md:w-3/4`, project list `md:max-w-360`
  (1440 px).
- **Radii:**
  - `--radius-md: 6px` — count badge, chip below 768 px
  - `--radius-lg: 8px` — pills, chip from 768 px
  - `--radius-full: 9999px` — dots, grab dot, update dot
  - preview card media: 0 (square corners)
- **Shadows:**
  - `--drop-shadow-xl: 0 9px 7px rgba(0, 0, 0, 0.1)`
  - `--drop-shadow-2xl: 0 25px 25px rgba(0, 0, 0, 0.15)` — build: the
    preview card while dragging (`filter: drop-shadow(...)`)
  - `--glow-white: 0 0 35px rgba(255, 255, 255, 0.2)` — dark surfaces
  - `--text-shadow-media: 0 0 5px rgba(0, 0, 0, 0.4)` — light text over
    imagery (chip label)
- **Borders:** pills `1px solid var(--border)`; nothing else has a
  border except the progress ring strokes.
- **Z-index layers (observed + build):** media overlay 10 · scrim 30 ·
  badge 40 · preview card 80 · bottom controls 110 (observed `z-[110]`;
  build: skip link uses 120).

### Iconography

- **Style:** almost none. No icon library (no Lucide/Phosphor/Heroicons,
  no sprite, empty `svgs/` folder). The recurring motif is the filled
  circle: list dots, the grab dot inside chips, the update dot.
- **Sizes:** list dot 16 px (`w-4`) / 24 px (`md:w-6`) / 32 px
  (`lg:w-8`); grab dot 16 / 24 / 32 px with a small chevron inside;
  update dot 8 px (spec); count badge text 8 px.
- **Inventory for the build:**

| Icon | viewBox | Build path / shapes |
| --- | --- | --- |
| List dot | none (CSS) | `span` with `border-radius: 9999px; background: #000000;` |
| Grab dot chevron | `0 0 10 10` | `<path d="M3 1.5L6.5 5L3 8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>`, 8 × 8 px inside a 16 px circle |
| Progress ring | `0 0 40 40` | two `<circle cx="20" cy="20" r="18.8">`, stroke-width 2.4 (= 40 × 15/250, scaled from the observed 250 px / 15 px ring) |
| Spinner | none (CSS) | 12 `span.spinner-blade`, see Components |
| External-link arrow | — | not used; links are plain text |

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --bg-base: #DEDEDE;
  --bg-pill: #DEDEDE;
  --bg-pill-50: rgba(222, 222, 222, 0.5);
  --bg-elevated: #FFFFFF;
  --bg-inverted: #171717;
  --bg-shop: #000000;                 /* not used in the build */
  --text-primary: #000000;
  --text-secondary: #525252;          /* spec */
  --text-on-dark: #FFFFFF;
  --neutral-200: #E5E5E5;
  --neutral-400: #A1A1A1;
  --neutral-500: #737373;
  --neutral-500-60: rgba(115, 115, 115, 0.6);
  --neutral-700: #404040;
  --border: #000000;
  --border-subtle: rgba(229, 229, 229, 0.2);
  --border-on-media: rgba(255, 255, 255, 0.2);
  --accent: #FFDF20;
  --warn: #E7000B;                    /* not used in the build */
  --scrim-20: rgba(0, 0, 0, 0.2);
  --scrim-50: rgba(0, 0, 0, 0.5);
  --scrim-60: rgba(0, 0, 0, 0.6);     /* spec */
  --scrim-80: rgba(0, 0, 0, 0.8);
  --scrim-90: rgba(0, 0, 0, 0.9);
  --cp-track: #555555;
  --cp-fill: #FFFFFF;
  --spinner-blade: #69717D;
  --cover-a: #2B2B2B;                 /* spec, generated covers */
  --cover-b: #8C8C8C;
  --cover-c: #F2F2F2;
  --cover-d: #C9C2B8;
  --cover-e: #1F2A2E;
  --cover-f: #B8C4C9;

  /* ---------- type ---------- */
  --font-sans: "Roboto Mono", ui-monospace, Menlo, Consolas, monospace;
  --font-serif: "Courier Prime", "Courier New", ui-monospace, monospace;
  --fw-sans: 700;
  --fw-serif: 400;
  --fs-bigserif: 6.3vw;               /* ≥640: 5vw   */
  --lh-bigserif: 5.9vw;               /* ≥640: 1     */
  --fs-bigsans: 6.1vw;                /* ≥640: 4.8vw */
  --lh-bigsans: 5.8vw;                /* ≥640: 1     */
  --fs-midserif: 5.4vw;               /* ≥640: 3.5vw */
  --lh-midserif: 5.7vw;               /* ≥640: 3.7vw */
  --fs-smallsans: 12px;               /* ≥768: 14px  */
  --fs-smallserif: 0.78rem;           /* ≥768: 0.89rem */
  --fs-badge: 8px;
  --lh-small: 1.25;

  /* ---------- space ---------- */
  --space-0-5: 2px;
  --space-1: 4px;
  --space-1-5: 6px;
  --space-2: 8px;
  --space-2-5: 10px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-8: 32px;
  --space-9: 36px;
  --space-12: 48px;
  --space-20: 80px;
  --space-32: 128px;
  --space-40: 160px;
  --space-60: 240px;
  --space-64: 256px;
  --space-72: 288px;
  --gutter: 12px;                     /* ≥768: 20px  */
  --dot: 16px;                        /* ≥768: 24px, ≥1024: 32px */
  --list-gap: 128px;                  /* ≥768: 240px, ≥1280: 288px */
  --container-md: 448px;
  --container-lg: 512px;
  --container-list: 1440px;
  --date-col: 96px;                   /* ≥768: 192px */
  --card-w: 360px;
  --card-ratio: 0.5625;               /* 202.5 / 360 = 9 / 16 */
  --card-min-w: 240px;                /* spec */
  --card-max-w: 640px;                /* spec */

  /* ---------- radius, shadow, border ---------- */
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-full: 9999px;
  --drop-shadow-xl: 0 9px 7px rgba(0, 0, 0, 0.1);
  --drop-shadow-2xl: 0 25px 25px rgba(0, 0, 0, 0.15);
  --glow-white: 0 0 35px rgba(255, 255, 255, 0.2);
  --text-shadow-media: 0 0 5px rgba(0, 0, 0, 0.4);
  --hairline: 1px solid var(--border);
  --focus-ring: 2px solid #000000;              /* spec */
  --focus-ring-on-dark: 2px solid #FFFFFF;      /* spec */

  /* ---------- motion ---------- */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
  --dur-default: 150ms;
  --dur-300: 300ms;
  --dur-cp: 300ms;
  --dur-blink: 1500ms;
  --dur-spinner: 1000ms;
  --dur-wobble: 8000ms;               /* spec; observed duration unset */
  --dur-loop: 9000ms;                 /* spec; observed cover video 9.07s */
  --delay-1: 100ms;

  /* ---------- layers ---------- */
  --z-media: 10;
  --z-scrim: 30;
  --z-badge: 40;
  --z-card: 80;
  --z-controls: 110;
  --z-skip: 120;

  /* breakpoints (mobile-first, Tailwind v4 defaults; use literally):
     sm  (min-width: 640px)
     md  (min-width: 768px)
     lg  (min-width: 1024px)
     xl  (min-width: 1280px)
     2xl (min-width: 1536px) */
}
```

---

## Layout & Grid

- **Max content width:** none for the page (full-bleed with a gutter).
  Caps per block: hero title `90vw` / `80vw` (≥ 640), project list
  `1440px` (≥ 768), info headline `95vw` / `88vw` (≥ 768), info
  paragraph `512px`, list grid `75%` (≥ 768).
- **Page gutter:** `div.page { padding: var(--gutter); }` = 12 px,
  20 px from 768 px. All content is left-aligned to it.
- **Grid:** single column flow. One grid: Information lists
  `display: grid; grid-template-columns: 1fr; row-gap: 32px;` below
  768 px; `grid-template-columns: repeat(3, minmax(0, 1fr));
  row-gap: 0; column-gap: 20px (spec); width: 75%;` from 768 px.
  Feature/contact rows use a fixed date/label column (`--date-col`
  96 px → 192 px) + `1fr`.
- **Breakpoints:** mobile-first (Tailwind). The build MUST use
  `min-width` queries only.

| Name | Media query | What changes |
| --- | --- | --- |
| base | none | mobile values |
| sm | `@media (min-width: 640px)` | display type switches to 5 / 4.8 / 3.5 vw with line-height 1 (midserif 3.7vw); hero cap 80vw |
| md | `@media (min-width: 768px)` | gutter 20 px; small type 14 px; dots 24 px; list gap 240 px; info grid 3 columns; preview card shown; inline covers hidden; date column 192 px |
| lg | `@media (min-width: 1024px)` | dots 32 px; dot top offset 16 px |
| xl | `@media (min-width: 1280px)` | list gap 288 px |
| 2xl | `@media (min-width: 1536px)` | no change (listed for completeness) |

- **Vertical rhythm:** 4 px base; editorial jumps of 36, 48, 80, 128,
  160, 240, 256, 288 px between blocks.

Page flow, top to bottom: skip link → `div.page` → `main#main` →
`section#start` (hero: wordmark, subtitle, two pills, update line;
exactly one viewport tall) → `section#work` (label + 6 project
entries) → `section#information` (headline, paragraph, contact, three
lists, internships, features). After `div.page`: `aside#preview`
(fixed floating card). There is no header bar and no footer.

---

## Page Blueprint

### 1. Skip link (`a.skip-link`)

- **Purpose:** jump past the hero to the project list.
- **Box:** `position: fixed; left: var(--gutter); top: var(--gutter);
  z-index: var(--z-skip); transform: translateY(-150%);` and
  `translateY(0)` on `:focus-visible`.
- **Contents:** `<a class="skip-link pill" href="#work">` styled as a
  Pill (Components), copy `a11y.skip`.
- **Responsive:** unchanged.

### 2. Page wrapper (`div.page`)

- **Box:** `padding: var(--gutter)`; `min-height: 100vh`; background
  inherits `--bg-base`; `overflow-x: clip`.

### 3. Hero / title card (`section#start.hero`)

- **Purpose:** studio name, one-line positioning, two jump pills.
- **Box:** `position: relative; height: calc(100svh - 2 *
  var(--gutter));` (fallback `100vh`), background none (page grey),
  no padding (the wrapper supplies the gutter).
- **Grid placement:** single column, everything left-aligned at the
  gutter at every breakpoint.
- **Contents (in order):**
  1. `div.hero__title` — `max-width: 90vw` (≥ 640: `80vw`).
     - `h1.hero__wordmark.bigserif` — role Display serif,
       `--text-primary`, uppercase, `margin: 0`; copy `hero.wordmark`.
     - `p.hero__subtitle.bigsans` — role Display sans,
       `--text-primary`, uppercase, `margin: 0` (sits directly under the
       wordmark, no gap — line-height 1 stacks them tightly); copy
       `hero.subtitle`.
  2. `nav.hero__nav` (`aria-label` = `a11y.heroNav`) — `display: flex;
     gap: var(--space-2); margin-top: var(--space-4);` (spec gap/margin)
     containing two `a.pill`: `href="#work"` copy `nav.projects`,
     `href="#information"` copy `nav.info`.
  3. `a.update` — `position: absolute; left: 0; bottom: 0;` the recent
     update line (Components → Update line), `href="#"` (stands in for
     the `/0000` shop route), copy `update.text`, badge `update.count`.
- **Decoration:** none. The floating preview card (§6) overlaps the
  hero's right side on desktop.
- **Motion:** pill hover scale; update dot `blink`; update text
  `moveleftright`.
- **Responsive:** below 640 px the title block may run to 4–5 lines;
  the hero stays one viewport tall; if the title block plus pills is
  taller than the viewport (very short screens), the hero's height
  becomes `auto` with `min-height: calc(100svh - 2 * var(--gutter))`
  (always use `min-height`, spec).

### 4. Projects (`section#work.work`)

- **Purpose:** the project index.
- **Box:** `margin-bottom: var(--space-40)` (≥ 768:
  `var(--space-64)`); `max-width: var(--container-list)` from 768 px;
  `overflow-x: clip`; `scroll-margin-top: var(--gutter)`.
- **Contents:**
  1. `h2.work__label.smallsans` — uppercase, `margin: 0 0 48px`;
     copy `work.label`.
  2. `ol.work__list` — `list-style: none; margin: 0; padding: 0;
     display: flex; flex-direction: column; gap: var(--list-gap);`
  3. Six `li.work__item`, each holding one `a.work__link`
     (Components → Project entry) with `data-cover="a…f"`:
     - `span.work__dot` (absolute, black circle `--dot`)
     - `span.work__client.bigsans` — client name, display block
     - `span.work__name.midserif` — project name, display block
     - `span.work__meta.smallserif` — categories · year,
       `margin-top: var(--space-3)`, display block
     - `span.work__media` — inline 16:9 cover, shown below 768 px only,
       `margin-top: var(--space-4)`
     Copy keys `work.1…6.client|name|meta`.
- **Decoration:** the black dots; nothing else (no dividers).
- **Motion:** link hover `opacity 1 → 0.5` (`.basic-hover`), 150 ms;
  hover/focus also swaps the preview card cover (Behavior).
- **Responsive:** dots 16 / 24 / 32 px; text indent = dot + gap
  (28 / 40 / 52 px); list gap 128 / 240 / 288 px; inline covers only
  below 768 px.

### 5. Information (`section#information.info`)

- **Purpose:** statement, contact, services/clients/press, internships,
  press dates.
- **Box:** no padding; `scroll-margin-top: var(--gutter)`.
- **Contents (in order):**
  1. `h2.info-b.bigsans` — `width: 95vw` (≥ 768: `88vw`),
     `max-width: 100%`, uppercase, `margin: 0 0 36px`; copy
     `info.headline` (≈ 70–90 chars → 3–4 lines at 1440).
  2. `p.info-s.smallsans` — **sentence case** (no uppercase),
     `max-width: var(--container-lg)`, `margin: 0 0 20px`; copy
     `info.paragraph`.
  3. `dl.contact.smallsans` — uppercase, `margin: 0 0 80px` (≥ 768:
     `128px`); two rows, each `div.contact__row { display: grid;
     grid-template-columns: var(--date-col) 1fr; }` with `dt` (copy
     `contact.mail.label` / `contact.ig.label`) and `dd` holding an
     `a.basic-hover` (copy `contact.mail.value` with
     `href="mailto:hello@studio.example"`, `contact.ig.value` with
     `href="#"`).
  4. `div.info-grid.smallsans` — uppercase, grid per Layout, `margin:
     0 0 80px` (≥ 768: `128px`). Three `div.info-col`: `h3.info-col__title`
     (same smallsans style, `margin: 0 0 16px`) + `ul.flat-list`
     (`list-style: none; margin: 0; padding: 0;` items line-height
     1.25). Copy `info.services.*`, `info.clients.*`, `info.press.*`.
  5. `div.blockt` — `max-width: var(--container-md)`, `margin: 0 0
     80px` (≥ 768: `128px`); `h3.blockt__title.smallsans` uppercase
     `margin: 0 0 12px`; `p.smallserif` sentence case, `margin: 0;
     padding-bottom: 12px` (`pb-3` observed between paragraphs); copy
     `info.intern.title`, `info.intern.body`.
  6. `div.features` — `margin-bottom: var(--space-32)`;
     `h3.features__title.smallsans` uppercase `margin: 0 0 16px`; `ul`
     of 6 `li.feature-row` (`display: flex; line-height: 1.25;`):
     `span.feature-row__date.smallserif` (`width: var(--date-col);
     flex: 0 0 auto;`) + `a.basic-hover.smallsans` uppercase
     `href="#"`. Copy `features.1…6.date|title`.
- **Decoration:** none.
- **Motion:** `.basic-hover` opacity on links only.
- **Responsive:** grid stacks below 768 px with 32 px row gap; date
  column 96 → 192 px at 768.

### 6. Floating preview card (`aside#preview.preview`)

- **Purpose:** the signature draggable media card showing the current
  project's cover.
- **Box:** `position: fixed; top: 0; left: 0; z-index: var(--z-card);
  width: var(--card-w); height: calc(var(--card-w) * 0.5625);
  transform: translate3d(X, Y, 0); pointer-events: none;
  user-select: none; backface-visibility: hidden;` Displayed only from
  768 px (`display: none` below). Initial X/Y: see Behavior (1008 /
  77.78 px at 1440 × 900, observed inline style).
- **Contents:**
  1. `div.preview__media` — `position: absolute; inset: 0;
     pointer-events: auto; cursor: grab; background: <cover recipe>;`
     (`cursor: grabbing` while dragging).
  2. `span.chip` at `top: 8px; left: 8px;` — Components → Chip; text =
     current project name (copy `work.N.name`), ending with a grab dot.
  3. `svg.cp` at `right: 8px; bottom: 8px;` 40 × 40 — Components →
     Progress ring.
  4. `div.preview__loading` — `position: absolute; inset: 0;
     background: var(--scrim-50); display: grid; place-items: center;
     opacity: 0;` containing `span.spinner` (font-size 40 px, spec;
     observed 55 px in a larger overlay).
  5. `span.preview__edge.preview__edge--w` and `--e` — `position:
     absolute; top: 0; bottom: 0; width: 12px; pointer-events: auto;`
     left `-6px` / right `-6px`; `cursor: w-resize` / `e-resize`
     (observed cursors; edge width spec).
- **Decoration:** while dragging, `filter: drop-shadow(0 25px 25px
  rgba(0, 0, 0, 0.15))` (`--drop-shadow-2xl`).
- **Motion:** cover swap shows the spinner for 300 ms then fades it
  (150 ms); progress ring loops every 9 s; no entrance animation.
- **Responsive:** hidden below 768 px (inline covers replace it).
  On resize the card is clamped back into the viewport.

### DOM skeleton

```html
<body>
  <a class="skip-link pill" href="#work"><span class="pill__chrome"></span><span class="pill__label smallsans"></span></a>
  <div class="page">
    <main id="main">
      <section id="start" class="hero" aria-labelledby="hero-title">
        <div class="hero__title">
          <h1 id="hero-title" class="hero__wordmark bigserif"></h1>
          <p class="hero__subtitle bigsans"></p>
        </div>
        <nav class="hero__nav" aria-label="">
          <a class="pill" href="#work"><span class="pill__chrome"></span><span class="pill__label smallsans"></span></a>
          <a class="pill" href="#information"><span class="pill__chrome"></span><span class="pill__label smallsans"></span></a>
        </nav>
        <a class="update smallsans" href="#">
          <span class="update__dot" aria-hidden="true"></span>
          <span class="update__window"><span class="update__text"></span></span>
          <span class="badge"></span>
        </a>
      </section>
      <section id="work" class="work" aria-labelledby="work-label">
        <h2 id="work-label" class="work__label smallsans"></h2>
        <ol class="work__list">
          <li class="work__item">
            <a class="work__link basic-hover" href="#" data-cover="a">
              <span class="work__dot" aria-hidden="true"></span>
              <span class="work__client bigsans"></span>
              <span class="work__name midserif"></span>
              <span class="work__meta smallserif"></span>
              <span class="work__media cover--a" aria-hidden="true"></span>
            </a>
          </li>
          <!-- ×6, data-cover a…f -->
        </ol>
      </section>
      <section id="information" class="info" aria-labelledby="info-title">
        <h2 id="info-title" class="info-b bigsans"></h2>
        <p class="info-s smallsans"></p>
        <dl class="contact smallsans">
          <div class="contact__row"><dt></dt><dd><a class="basic-hover" href="mailto:hello@studio.example"></a></dd></div>
          <div class="contact__row"><dt></dt><dd><a class="basic-hover" href="#"></a></dd></div>
        </dl>
        <div class="info-grid smallsans">
          <div class="info-col"><h3 class="info-col__title"></h3><ul class="flat-list"><li></li></ul></div>
          <!-- ×3 -->
        </div>
        <div class="blockt">
          <h3 class="blockt__title smallsans"></h3>
          <p class="smallserif"></p>
        </div>
        <div class="features">
          <h3 class="features__title smallsans"></h3>
          <ul class="features__list">
            <li class="feature-row"><span class="feature-row__date smallserif"></span><a class="basic-hover smallsans" href="#"></a></li>
            <!-- ×6 -->
          </ul>
        </div>
      </section>
    </main>
  </div>
  <aside id="preview" class="preview" aria-label="">
    <div class="preview__media cover--a"></div>
    <span class="chip smallsans"><span class="chip__text"></span><span class="grab-dot"><svg viewBox="0 0 10 10"><path/></svg></span></span>
    <svg class="cp" viewBox="0 0 40 40" aria-hidden="true"><circle class="cp__bg" cx="20" cy="20" r="18.8"/><circle class="cp__fg" cx="20" cy="20" r="18.8"/></svg>
    <div class="preview__loading" aria-hidden="true"><span class="spinner"><span class="spinner-blade"></span><!-- ×12 --></span></div>
    <span class="preview__edge preview__edge--w" aria-hidden="true"></span>
    <span class="preview__edge preview__edge--e" aria-hidden="true"></span>
  </aside>
  <p id="preview-status" class="sr-only" aria-live="polite"></p>
  <script src="../../js/bureau-cool/script.js" defer></script>
</body>
```

---

## Components

### Pill (`.pill`)

- **Purpose:** the only button style (nav jumps, skip link).
- **Anatomy (observed structure):** the element → absolutely
  positioned chrome `span.pill__chrome` (`position: absolute; inset: 0;
  z-index: 10; border-radius: var(--radius-lg); border: 1px solid
  var(--border); background: var(--bg-pill); overflow: hidden;
  pointer-events: none;`) + label `span.pill__label.smallsans`
  (`position: relative; z-index: 20; display: block; line-height: 1;
  text-align: center; text-transform: uppercase;`). The pill itself:
  `position: relative; display: inline-flex; align-items: center;
  padding: 4px 10px;` (≥ 768: `padding: 4px 12px 2px;`, observed
  `md:px-3 md:pt-1 md:pb-0.5`); `color: var(--text-primary);
  text-decoration: none; cursor: pointer;`.
- **Size:** 12 px label → 20 px tall below 768 px; 14 px label → 20 px
  tall from 768 px (4 + 14 + 2).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | chrome `#DEDEDE` | `#000000` | 1 px `#000000` | — | — |
| Hover (≥ 768, `@media (hover: hover)`) | chrome `#DEDEDE` | `#000000` | 1 px `#000000` | pill `scale(0.9999)`; label `scale(0.95)` | `transform 150ms var(--ease-out)` |
| Focus-visible | chrome `#DEDEDE` | `#000000` | `outline: var(--focus-ring); outline-offset: 2px` | label `scale(0.95)` | 150 ms |
| Active / pressed | chrome `#FFFFFF` (spec) | `#000000` | 1 px `#000000` | label `scale(0.92)` (spec) | 100 ms |
| Over imagery (variant `.pill--on-media`) | chrome `var(--scrim-60)` + `backdrop-filter: blur(8px)` | `#FFFFFF` | 1 px `rgba(255, 255, 255, 0.2)` on hover | as Hover | `border-color 150ms var(--ease-out)` |

- **Markup:**

```html
<a class="pill" href="#work">
  <span class="pill__chrome" aria-hidden="true"></span>
  <span class="pill__label smallsans">Projects</span>
</a>
```

### Count badge (`.badge`)

- **Anatomy:** `span.badge` — `position: absolute; top: -4px;
  right: -12px; z-index: var(--z-badge); font: 700 8px/1
  var(--font-sans); padding: 2px 4px; border-radius: var(--radius-md);
  background: var(--neutral-500); color: var(--text-on-dark);`
  (observed `-top-1 -right-3 text-[8px] px-1 py-0.5 rounded-md`).
- **States:** static; no hover.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#737373` | `#FFFFFF` 8 px | none | — | — |
| Hover | as Default | as Default | none | — | — |
| Focus-visible | n/a (not focusable) | — | — | — | — |
| Active / pressed | n/a | — | — | — | — |
| "New" (has items) | `#737373` | `#FFFFFF` | none | — | — |

### Update line (`a.update`)

- **Anatomy:** `a.update.smallsans` — `display: inline-flex;
  align-items: center; gap: 8px; position: absolute; left: 0;
  bottom: 0; color: var(--text-primary); text-decoration: none;
  text-transform: uppercase;` →
  - `span.update__dot` — 8 × 8 px, `border-radius: var(--radius-full);
    background: var(--text-primary);` runs `blink` 1.5 s linear
    infinite (observed timing).
  - `span.update__window` — `display: block; width: 240px;
    overflow: hidden;` (spec width) containing `span.update__text`
    (`display: inline-block; white-space: nowrap;` runs
    `moveleftright` 8 s linear infinite).
  - `span.badge` — positioned against the link (`position: relative`
    on the link is replaced by the absolute badge offsets; give the
    link `padding-right: 16px` so the badge does not overlap the text).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#000000` | none | text wobble | — |
| Hover | none | `opacity: 0.5` | none | wobble pauses (`animation-play-state: paused`) | `opacity 150ms var(--ease-default)` |
| Focus-visible | none | `#000000` | `outline: var(--focus-ring); outline-offset: 4px` | wobble pauses | — |
| Active / pressed | none | `opacity: 0.5` | none | — | — |
| New (spec) | dot `#FFDF20` with 1 px black ring for the first 3 s after load | `#000000` | — | — | — |

### Project entry (`a.work__link`)

- **Anatomy:** `a.work__link.basic-hover` — `position: relative;
  display: block; padding-left: calc(var(--dot) + 12px);` (≥ 768:
  `+ 16px`; ≥ 1024: `+ 20px`) (spec indents), `color: inherit;
  text-decoration: none;` containing:
  - `span.work__dot` — `position: absolute; left: 0; top: 6px;`
    (≥ 768: `top: 16px`; observed `top-1.5 md:top-4`) `width/height:
    var(--dot); border-radius: var(--radius-full); background:
    #000000;`
  - `span.work__client.bigsans` (block, uppercase)
  - `span.work__name.midserif` (block, uppercase)
  - `span.work__meta.smallserif` (block, uppercase, `margin-top: 12px`)
  - `span.work__media` (block, below 768 px only; `aspect-ratio:
    16 / 9; width: 100%; margin-top: 16px;` cover recipe)
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#000000` | none | — | — |
| Hover (hover-capable) | none | `opacity: 0.5` (whole link incl. dot) | none | — | `opacity 150ms var(--ease-default)` |
| Focus-visible | none | `opacity: 1` | `outline: var(--focus-ring); outline-offset: 6px` | — | — |
| Active / pressed | none | `opacity: 0.5` | none | — | — |
| Current (cover shown in preview) | none | `opacity: 1` | none | dot `scale(1.15)` (spec) | `transform 150ms var(--ease-out)` |

Rule (observed `.basic-hover:hover { opacity: .5 }` and
`.grey-hover:hover { opacity: 1 }`): the whole link fades; colour never
changes.

### Chip (`.chip`)

- **Anatomy:** `span.chip.smallsans` — `position: absolute;
  display: inline-flex; align-items: center; gap: 4px; padding: 12px
  4px 12px 12px;` (spec, from observed `px-4 py-0.5 pr-1` mobile and
  `md:p-3`; the card only exists ≥ 768, so the md values apply)
  `border-radius: var(--radius-lg); background: var(--scrim-60);
  color: #FFFFFF; text-transform: uppercase; text-shadow:
  var(--text-shadow-media); pointer-events: none;` → `span.chip__text`
  + `span.grab-dot`.
- **States:** not interactive (the media under it is the drag target).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `rgba(0, 0, 0, 0.6)` | `#FFFFFF` | none | — | — |
| Hover (card hovered) | `rgba(0, 0, 0, 0.8)` | `#FFFFFF` | none | — | `background-color 150ms var(--ease-out)` |
| Focus-visible | n/a | — | — | — | — |
| Active (dragging) | `rgba(0, 0, 0, 0.8)` | `#FFFFFF` | none | — | — |
| Updating (cover swap) | as Default | text replaced | none | — | — |

### Grab dot (`.grab-dot`)

- **Anatomy:** `span.grab-dot` — `display: inline-flex;
  align-items: center; justify-content: center; width: 16px;
  height: 16px;` (≥ 768: 24 px; ≥ 1024: 32 px — but inside the chip
  the build fixes it at 24 px, spec) `border-radius:
  var(--radius-full); background: var(--neutral-500-60); color:
  #FFFFFF;` with the chevron SVG 8 × 8.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `rgba(115, 115, 115, 0.6)` | chevron `#FFFFFF` | none | — | — |
| Hover (card hovered, group-hover) | `#E5E5E5` | chevron `#000000` | none | — | `background-color 300ms var(--ease-out)` |
| Focus-visible | n/a | — | — | — | — |
| Active (dragging) | `#E5E5E5` | `#000000` | none | `scale(0.9)` | 150 ms |
| Disabled | n/a | — | — | — | — |

### Progress ring (`svg.cp`)

- **Anatomy:** observed `.cp` (`--size: 250px; --stroke-width: 15px;
  --circumference: π × (size − stroke)`, track `#555`, fill `#fff`,
  `stroke-linecap: round`, `rotate(-90deg)`, `stroke-dasharray`
  transition `.3s linear`). Build: 40 × 40, `r = 18.8`, stroke 2.4,
  circumference `2π × 18.8 = 118.12`; `circle.cp__bg` stroke
  `--cp-track`, fill none; `circle.cp__fg` stroke `--cp-fill`, fill
  none, `stroke-linecap: round; transform: rotate(-90deg);
  transform-origin: 50% 50%; stroke-dasharray: <dash> 118.12;
  transition: stroke-dasharray 300ms linear;`.
- **States:** default (looping), paused (reduced motion: full ring
  `dash = 118.12`, no loop).

### Spinner (`.spinner`)

- **Anatomy (observed):** `span.spinner` (`position: relative;
  display: inline-block; width: 1em; height: 1em; font-size: 40px`)
  with 12 `span.spinner-blade`: `position: absolute; left: 0.4629em;
  bottom: 0; width: 0.074em; height: 0.2777em; border-radius:
  0.0555em; background-color: transparent; transform-origin: center
  -0.2222em; animation: spinner-fade 1s infinite linear;` blade n
  (0–11): `transform: rotate(n × 30deg); animation-delay: n × 83ms`
  (0, 83, 166, 249, 332, 415, 498, 581, 664, 747, 830, 913 ms).
  (left / radius / origin values (spec), derived to centre 12 blades
  of the observed size.)
- **States:** visible only inside `.preview__loading.is-on`.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| SvelteKit | 2.x (Svelte 5) | `_app/immutable/entry/start.Bo0fyGBo.js`, `app.DxYnwSIT.js`; `data-sveltekit-preload-data="hover"` on `<body>` | router, hydration, route nodes loaded on demand |
| Svelte | 5.x | `svelte` strings in several chunks; Svelte 5 hydration markers in the HTML | component runtime |
| Vite | build-time | `__vite__mapDeps` in entry scripts | bundler |
| Tailwind CSS | v4 | `@layer properties/theme/base/components/utilities`, `@property` in `css/app.DIPekTPO__3e618f48.css`; `@reference "tailwindcss"` in component styles | styling system |
| Three.js | r170-era (inferred) | Color, Matrix4, Mesh, Scene, cameras, WebGLRenderer in `D5182rkU__4a7b51d7.js` (527 KB) | `/0000` shop canvas only |
| GSAP | 3.x | `timeline`, `from(`, `to(` in `BbkiSnUN__87717c81.js`; `Flip` in `D5182rkU__4a7b51d7.js` | timelines; Flip layout morphs (names not extractable) |
| HLS.js | 1.x | `hls.js` string in `BbkiSnUN__87717c81.js` | HLS fallback |
| Mux Player | n/a | `mux`, `StreamType` strings; Mux asset data in the page payload | hosted cover videos (one observed: 721:540, 9.07 s) |
| Sanity client | n/a | `sanity.io` strings; `cdn.sanity.io/images/…` in meta and payload | headless CMS |
| meshoptimizer decoder | n/a | `meshopt_decode*` symbols in `D5182rkU__4a7b51d7.js` | compressed glTF for the shop |
| Plausible Analytics | self-hosted | `<script async src="https://tracking.bureau.cool/js/pa-….js">` | analytics |
| Internal APIs | — | `/_api/ip-info` (200, 133 B), `/_api/connection` (failed), `/_api/subscribe` (failed) | runtime endpoints |

**Build allowances:**

- No third-party scripts. Everything (drag, resize, cover swap, ring
  loop, smooth scroll fallback) is vanilla JS in one IIFE. GSAP, Flip,
  Three.js, HLS.js and Mux are NOT loaded: none of them carries a
  homepage signature that CSS + pointer events cannot reproduce.
- With JavaScript disabled the page MUST still render fully: the
  preview card shows cover A at its CSS default position
  (`translate3d(calc(100vw - 432px), 78px, 0)`, spec), links work as
  anchors, and nothing is hidden.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `moveleftright` | `css/app.DIPekTPO__3e618f48.css` (theme layer, after `@font-face`) | unset in source; build 8000ms (spec) | linear | always, on `.update__text` |
| `blink` | same file | 1500ms (`.animate-[blink_1.5s_linear_infinite]`) | linear | always, on `.update__dot` |
| `spinner-fade` (observed `svelte-1nd53yh-spinner-fade`) | `css/6.DRuW9XE0__d48853b3.css` (last block) | 1000ms | linear | while `.preview__loading.is-on` |

Observed bodies (keep exactly):

```css
@keyframes moveleftright {
  0%   { transform: translate(0); }
  25%  { opacity: 0.5; transform: translate(-30%); }
  50%  { transform: translate(0); }
  75%  { opacity: 0.5; transform: translate(30%); }
  100% { transform: translate(0); }
}
@keyframes blink {
  0%   { opacity: 1; }
  50%  { opacity: 1; }
  51%  { opacity: 0.3; }
  99%  { opacity: 0.3; }
  100% { opacity: 1; }
}
@keyframes spinner-fade {
  0%   { background-color: #69717D; }
  100% { background-color: transparent; }
}
```

Observed transitions:

| Selector | Properties | Duration | Easing |
| --- | --- | --- | --- |
| Tailwind `.transition` default | colour, opacity, transform, filter, … | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `.cp circle.fg` | `stroke-dasharray` | 300ms | linear |
| pill wrapper (md hover) | `transform: scale(0.9999)` | 150ms | ease-out |
| pill label (md hover) | `transform: scale(0.95)` | 150ms | ease-out |
| grab dot (group hover) | `background-color` → neutral-200 | 300ms | ease-out |
| pill border over imagery | `border-color` → white/20 | 150ms | ease-out |
| project card (md hover) | `transform: scale(1.02)` etc. | 150–300ms | ease-out (build: not used; opacity only) |
| `.delay-[0.1s]` | delay | 100ms | — |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP (observed) | timelines + Flip | load, route changes | names not extractable; build: none |
| pointer handler (observed) | preview card `translate3d(x, y, 0)` | pointermove while dragging | inline style per frame |
| pointer handler (observed) | preview card width | drag on `cursor-w-resize` / `cursor-e-resize` edges | inline `width` |
| Mux / HLS (observed) | cover video playback | cover in view | build: looping gradient + ring |
| Three.js (observed) | shop render loop | `/0000` | not built |

Build step lists (all (spec)):

**S1 · Cover swap** (trigger: `mouseenter` / `focus` on a different
`.work__link`)

| Start | Duration | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 150 | `.preview__loading` | opacity 0 → 1 (add `.is-on`) | `--ease-default` | — |
| 0 | — | `.chip__text` | text → new project name | — | — |
| 150 | 0 | `.preview__media` | class `cover--{old}` → `cover--{new}` | — | — |
| 300 | 150 | `.preview__loading` | opacity 1 → 0 | `--ease-default` | — |
| 300 | 9000 | `.cp__fg` | dash 0 → 118.12 (loop restarts) | linear, updated every 300 ms | — |

**S2 · Ring loop** (always while the card is visible)

| Start | Duration | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 9000 | `.cp__fg` | `stroke-dasharray` 0 → 118.12 | linear (CSS 300ms linear transition between 300ms ticks) | — |
| 9000 | 0 | `.cp__fg` | dash → 0 (transition disabled for this one write) | — | — |

**S3 · Drag** — per pointer frame, no tween; on release no inertia
(spec; none observed).

### Page transitions

N/A (one-page sample). In-page jumps use smooth scrolling
(`scroll-behavior: smooth` only when motion is allowed). The original's
client-side routes (SvelteKit, possible GSAP Flip) are not rebuilt.

---

## Behavior & State

### Preview card: position and drag

- **Elements:** `#preview`, `.preview__media`.
- **State:** `card = { x, y, w, dragging: false, startX, startY,
  originX, originY, pointerId: null }`; `MQ = matchMedia("(min-width:
  768px)")`.
- **Initial position (spec, reproduces the observed 1008 / 77.78 at
  1440 × 900):** `w = 360`; `x = innerWidth - w - 0.05 * innerWidth`;
  `y = 0.0864 * innerHeight`. Write `transform: translate3d(x px, y px,
  0)`, `width: w px`, `height: w * 0.5625 px` inline.
- **Events:**
  - `pointerdown` on `.preview__media` (only when `MQ.matches` and
    `e.button === 0`) → `dragging = true`, record start and origin,
    `setPointerCapture(e.pointerId)`, add `.is-dragging` to `#preview`
    (cursor `grabbing`, drop shadow), `e.preventDefault()`.
  - `pointermove` (captured) → `x = originX + (e.clientX - startX)`,
    `y = originY + (e.clientY - startY)`, clamp, write transform inside
    one `requestAnimationFrame`.
  - `pointerup` / `pointercancel` → `dragging = false`, release
    capture, remove `.is-dragging`.
  - `keydown` on `.preview__media` (it has `tabindex="0"`, role
    `group`, `aria-roledescription="draggable card"`): arrows move the
    card 16 px (Shift: 64 px), clamp, announce nothing.
  - `resize` (debounced 150 ms) → clamp; if `!MQ.matches` do nothing
    (card hidden).
- **Clamp (spec):** keep at least 40 px of the card inside the
  viewport on each axis: `x ∈ [40 - w, innerWidth - 40]`,
  `y ∈ [0, innerHeight - 40]`.
- **Edge cases:** touch below 768 px — card hidden, nothing bound
  (inline covers instead). Touch at ≥ 768 px (tablets) — dragging works
  with `touch-action: none` on `.preview__media`. Reduced motion — no
  change (dragging is user-driven). No-JS — CSS default transform.

### Preview card: resize from the edges

- **Elements:** `.preview__edge--w`, `.preview__edge--e`.
- **State:** `resizing: "w" | "e" | null`, `startW`, `startX`,
  `originX`.
- **Events:** `pointerdown` on an edge → capture; `pointermove`:
  - east: `w = clamp(startW + dx, 240, 640)`.
  - west: `w = clamp(startW - dx, 240, 640)`; `x = originX + (startW -
    w)` so the right edge stays put.
  - height always `w * 0.5625`; then clamp position.
  `pointerup` → release.
- **Edge cases:** hidden below 768 px; keyboard: `+` / `-` on the
  focused media grow/shrink by 40 px (spec).

### Cover swap (hover / focus on a project)

- **Elements:** `.work__link[data-cover]`, `.preview__media`,
  `.chip__text`, `.preview__loading`, `#preview-status`.
- **State:** `current = "a"`; `swapTimer`.
- **Events:** `mouseenter` and `focus` on each `.work__link` →
  `show(link.dataset.cover, nameText)`.
- **Pseudo-code `show(key, name)`:**
  1. If `key === current` return.
  2. `clearTimeout(swapTimer)`; add `.is-on` to `.preview__loading`.
  3. After 150 ms: replace the `cover--*` class on `.preview__media`
     with `cover--{key}`; set `.chip__text` to `name`; mark the link
     `.is-current` (remove from others); `#preview-status` text =
     `preview.status` with the name.
  4. After 300 ms: remove `.is-on`; reset the ring loop (S2).
  5. `current = key`.
- **Edge cases:** reduced motion → no spinner, instant swap. Below
  768 px → nothing (card hidden). Fast hover across entries → the
  timer is cleared so only the last one applies.

### Ring loop

- **Elements:** `.cp__fg`.
- **State:** `t0 = performance.now()`, `intervalId`.
- **Pseudo-code:** every 300 ms: `p = ((now - t0) % 9000) / 9000`;
  if `p < previous p` (wrapped) set `style.transition = "none"`, write
  dash 0, force reflow, restore transition; else write
  `strokeDasharray = (p * 118.12) + " 118.12"`.
- **Edge cases:** pause when `document.hidden`; reduced motion → write
  the full ring once and stop; below 768 px → stop.

### In-page jumps (pills, skip link)

- **Elements:** `a.pill[href^="#"]`, `.skip-link`.
- **Events:** native anchor navigation. CSS:
  `@media (prefers-reduced-motion: no-preference) { html
  { scroll-behavior: smooth; } }`. After the jump JS moves focus to the
  target section's heading (`tabindex="-1"` on `h2#work-label` and
  `h2#info-title`) on the `click` event with `preventDefault()` +
  `target.scrollIntoView()` + `heading.focus({ preventScroll: true })`
  + `history.replaceState(null, "", hash)`.
- **Edge cases:** no-JS → native jump without focus move.

### Update line

- CSS-only (`blink`, `moveleftright`); JS adds `.is-new` to the dot on
  load and removes it after 3000 ms (spec). Hover / focus pause the
  wobble via CSS.

### Not built (observed on the original, out of scope)

- `/0000` shop canvas, cart, Shopify products, newsletter subscribe,
  IP lookup, Mux/HLS video, GSAP Flip route transitions.

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| N/A | — | — | — | `models/` empty; the shop loads compressed glTF at runtime (meshopt/Draco/KTX2 decoders bundled) |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| ArialMonospaced-Bold | declared 500 (intrinsically bold) | woff2 (28,324 B) | `/fonts/ArialMonospaced-Bold/font.woff2`; local `fonts/font__a5604620.woff2` | yes, `font-display: swap` |
| CentSchbookMonoBTWXX-Rg | 400 | woff2 (28,252 B) | `/fonts/CentSchbookMonoBTWXX-Rg/font.woff2`; local `fonts/font__edc16f1d.woff2` | yes, `font-display: swap` |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/favicon-16x16__c65946b8.png` | PNG | 16×16 | 978 B | `/favicon-16x16.png` | favicon |
| `images/favicon-32x32__c91d0c1e.png` | PNG | 32×32 | 1,830 B | `/favicon-32x32.png` | favicon |
| `images/apple-touch-icon__62d2ecb2.png` | PNG | 180×180 | 15,103 B | `/apple-touch-icon.png` | touch icon |
| (remote) OG image | PNG | 2162×1514 → 1200×630 crop | — | Sanity CDN | share card |
| (remote) project cover 1 | JPG | 2250×2813 (portrait) | — | Sanity CDN | project cover |
| (remote) project cover 2 | PNG | 2536×1428 (landscape) | — | Sanity CDN | project cover |
| (remote) shop product | PNG | 3024×2841 | — | Sanity CDN | shop feature |

### SVGs & icons

- Inline SVGs in the rendered DOM: none counted as an icon set; small
  chevrons live inside Svelte components. `svgs/` is empty. No sprite.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `media/` (empty) | — | no local media |
| `css/video-hls.BuurpJTG__c6a38750.css` | CSS | `div.hasSize { aspect-ratio: var(--aspect-ratio) }` helper with an `@supports not (aspect-ratio)` fallback |
| (remote) Mux cover video | HLS | one observed: aspect 721:540, 9.07 s |

### Content model (Sanity, observed shape)

| Document | Fields used by the homepage |
| --- | --- |
| `main.intro` | `title`, `subtitle`, `recentupdates[] { title, url }` |
| `main.work.archive[]` | `title`, `client`, `slug`, `categories[]`, `cover`, `coverVideo`, `images`, `blocks[]` (`mediaContainer`, `textContainer`, `spacer`, `list`) |
| `shop` | `description`, `featured[] { available, cover, product }` (Shopify bridge) |
| `metadata` | `title`, `description`, `ogimage`, `tags` |

The build hard-codes six entries from the copy deck in the same shape
(client, name, categories, year, cover key).

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Two licensed woff2 fonts | Google Fonts | Roboto Mono 700 + Courier Prime 400 (link above) |
| Cover A (dark portrait photo) | `.cover--a` | `background: radial-gradient(70% 60% at 30% 35%, #8C8C8C 0%, #2B2B2B 60%, #000000 100%);` |
| Cover B (landscape, mid-grey) | `.cover--b` | `background: linear-gradient(180deg, #B8C4C9 0%, #8C8C8C 55%, #404040 100%);` + `::after` black disc `width: 28%; aspect-ratio: 1; border-radius: 9999px; background: #000000; position: absolute; left: 58%; top: 22%;` |
| Cover C (bright product shot) | `.cover--c` | `background: radial-gradient(45% 45% at 50% 55%, #FFFFFF 0%, #F2F2F2 55%, #DEDEDE 100%);` + `::after` centred square 30 % wide, `background: #FFDF20; transform: rotate(12deg); box-shadow: 0 25px 25px rgba(0, 0, 0, 0.15);` |
| Cover D (warm editorial) | `.cover--d` | `background: linear-gradient(135deg, #C9C2B8 0%, #E5E5E5 45%, #A1A1A1 100%);` + `repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.06) 0 1px, transparent 1px 6px)` layered on top |
| Cover E (night scene) | `.cover--e` | `background: radial-gradient(30% 30% at 70% 30%, rgba(255, 223, 32, 0.55) 0%, rgba(255, 223, 32, 0) 100%), linear-gradient(200deg, #1F2A2E 0%, #000000 100%);` |
| Cover F (pale grid) | `.cover--f` | `background: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.12) 0 1px, transparent 1px 24px), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.12) 0 1px, transparent 1px 24px), #B8C4C9;` |
| Mux cover videos | Gradient + looping ring | the `.cp` loop (S2) signals "playing"; `.cover--*` get `background-size: 110% 110%` and no motion (spec; keeps it calm) |
| Wordmark | Plain text | `h1.bigserif` "Bureau Cool" in Courier Prime 400, uppercase; never a drawn logo |
| Favicon PNGs | Inline SVG data URI | `<svg viewBox='0 0 32 32'><rect width='32' height='32' fill='%23DEDEDE'/><circle cx='16' cy='16' r='8' fill='%23000000'/></svg>` (a list dot on grey) |
| Shop 3D canvas | Not built | the update link points to `#` |

The build MUST NOT hotlink or copy any asset from the original site
(no `cdn.sanity.io`, no `bureau.cool/fonts`, no Mux URLs).

---

## Motion & Interaction

### Principles

- Default: `--dur-default` 150 ms on `--ease-default`
  (`cubic-bezier(0.4, 0, 0.2, 1)`, Tailwind default); hover nudges use
  `--ease-out` (`cubic-bezier(0, 0, 0.2, 1)`).
- Feedback is scale and opacity, never colour: pill label 0.95, link
  opacity 0.5.
- Only two perpetual motions on the page: the blink (1.5 s) and the
  wobble (8 s). The ring loop is the third, inside the card.
- No scroll-triggered reveals (none observed; the build MUST NOT add
  fade-ins).

### Specific behaviors

- **Link hover:** `opacity: 0.5`, 150 ms.
- **Pill hover:** label `scale(0.95)`, pill `scale(0.9999)` (keeps a
  compositor layer), 150 ms ease-out.
- **Grab dot (card hover):** fill `#E5E5E5`, 300 ms ease-out.
- **Drag:** cursor `grab` → `grabbing`; drop shadow on while dragging.
- **Resize edges:** cursors `w-resize` / `e-resize`.
- **Cover swap:** spinner 300 ms (S1).
- **Cursor:** native everywhere else.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .update__text { animation: none; transform: none; }
  .update__dot  { animation: none; opacity: 1; }
  .spinner-blade { animation: none; }
  * { transition-duration: 1ms !important; }
}
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
```

JS: no spinner on swap; ring drawn full and static; jumps are
instant. The original has no reduced-motion handling (observed gap).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (base) | none | 12px | 1 | display type 6.3 / 6.1 / 5.4 vw; small type 12 px; dots 16 px at top 6 px; list gap 128 px; inline covers; preview card hidden; date column 96 px |
| sm | `@media (min-width: 640px)` | 12px | 1 | display type 5 / 4.8 / 3.5 vw, line-heights 1 / 1 / 3.7vw; hero title cap 80vw |
| md | `@media (min-width: 768px)` | 20px | 1 + info grid 3 | small type 14 px / 0.89rem; dots 24 px at top 16 px; list gap 240 px; preview card shown; inline covers hidden; info grid 3 columns at 75 %; date column 192 px; pill padding `4px 12px 2px` |
| lg | `@media (min-width: 1024px)` | 20px | same | dots 32 px |
| xl | `@media (min-width: 1280px)` | 20px | same | list gap 288 px |

Per section:

- **Hero:** always ≥ one viewport tall; title wraps freely; pills
  never wrap onto two lines (two short labels).
- **Projects:** text indent follows the dot size; the client line may
  wrap to two lines on phones.
- **Information:** headline at 95vw / 88vw; grid stacks below 768.
- **Preview card:** hidden below 768; at 768–1023 its default width is
  `min(360px, 40vw)` (spec) so it does not cover half the screen.
- **320 px rule:** at 320 × 568, `document.documentElement.scrollWidth
  === 320`; long words in `.bigsans` / `.bigserif` must not overflow —
  use `overflow-wrap: anywhere` on `.hero__title`, `.work__client`,
  `.info-b`.
- **Touch:** hover-only effects (pill label scale, link fade) live in
  `@media (hover: hover)`; on touch, links show the `:active` state;
  cover previews are inline below 768; tablets can drag the card.

---

## Content & Voice

- **Tone:** declarative and dry; describes the studio in one breath,
  lists instead of sentences, no exclamation marks, no sales verbs.
- **Sentence length:** headline ≈ 12–16 words; paragraph 2–3 sentences
  (30–45 words); everything else 1–4 words.
- **Capitalization:** UPPERCASE everywhere via `text-transform`, except
  the Information paragraph and the internship text (sentence case).
  Source strings in the HTML are written in sentence/title case so
  screen readers do not spell them out.
- **Punctuation:** slashes and middle dots for categories
  (`WEB / 3D`), ISO dates `YYYY-MM-DD` in the features list.
- **CTA vocabulary:** nouns as buttons — Projects, Information, Mail.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Bureau Cool — studio index (sample) | 35 |
| `meta.description` | meta description | One-page study of an editorial studio index: grey field, two monospaced faces, pills and a draggable preview card. | 115 |
| `a11y.skip` | skip link | Skip to projects | 16 |
| `a11y.heroNav` | `nav.hero__nav` aria-label | Jump to | 7 |
| `a11y.preview` | `aside#preview` aria-label | Project preview, draggable | 26 |
| `hero.wordmark` | `h1` | Bureau Cool | 11 |
| `hero.subtitle` | `.hero__subtitle` | A design studio and digital workshop for culture | 48 |
| `nav.projects` | pill 1 | Projects | 8 |
| `nav.info` | pill 2 | Information | 11 |
| `update.text` | `.update__text` | /0000 — fresh objects in the store | 34 |
| `update.count` | `.badge` | 3 | 1 |
| `work.label` | `h2.work__label` | Selected projects 2023–2026 | 27 |
| `work.1.client` / `.name` / `.meta` | entry 1 | Northfield Athletic / Run City 2026 / Animation · Installation · 2026 | — |
| `work.2.*` | entry 2 | Marlow Tapes / No Signal / Web · Interactive · 3D · 2025 | — |
| `work.3.*` | entry 3 | Orchard Hall / Open Stacks / Identity · Web · 2025 | — |
| `work.4.*` | entry 4 | Satellite Records / Side B 004 / Animation · Physical · 2024 | — |
| `work.5.*` | entry 5 | Kiln and Co / Object Index / Store · 3D · 2024 | — |
| `work.6.*` | entry 6 | Pale Fire Festival / Night Program / Web · Motion · 2023 | — |
| `preview.status` | `#preview-status` | Preview: {name} | — |
| `info.headline` | `h2.info-b` | A small studio making identities, websites and odd objects for brands, artists and institutions | 95 |
| `info.paragraph` | `p.info-s` | We stay with a project from first sketch to the last line of code. Most of our work lives on screens, some of it ends up on shelves, and all of it starts with a conversation. | 172 |
| `contact.mail.label` / `.value` | contact row 1 | Mail / hello@studio.example | — |
| `contact.ig.label` / `.value` | contact row 2 | IG / @studio.example | — |
| `info.services.title` | column 1 heading | Services | 8 |
| `info.services.items` | column 1 list | Art direction · Identity · Web design · Development · 3D and motion · Objects | — |
| `info.clients.title` | column 2 heading | Clients | 7 |
| `info.clients.items` | column 2 list | Northfield Athletic · Marlow Tapes · Orchard Hall · Satellite Records · Kiln and Co · Pale Fire Festival | — |
| `info.press.title` | column 3 heading | Recognition | 11 |
| `info.press.items` | column 3 list | Index Weekly · Screen Craft · Grid Review · Type Notes | — |
| `info.intern.title` | `.blockt__title` | Internships | 11 |
| `info.intern.body` | `.blockt p` | Two desks open each year for patient, curious learners. Send a few things you made and a line about why. | 102 |
| `features.title` | `.features__title` | Features | 8 |
| `features.1` | row 1 date / title | 2026-05-14 / Index Weekly — site of the week | — |
| `features.2` | row 2 | 2025-11-02 / Type Notes — two monos, one page | — |
| `features.3` | row 3 | 2025-06-20 / Screen Craft — studio visit | — |
| `features.4` | row 4 | 2024-12-09 / Grid Review — notes on one-pagers | — |
| `features.5` | row 5 | 2024-03-18 / Index Weekly — object store launch | — |
| `features.6` | row 6 | 2023-09-30 / Screen Craft — honourable mention | — |

All client, publication and project names are fictional. The studio's
name appears only as a plain-text wordmark. Contact data uses the
reserved `example` domain.

---

## Information Architecture

Observed routes: `/` (homepage: title, projects, information), `/0000`
(shop: full-viewport Three.js canvas, cart indicator, featured
products), `/#information` (anchor), `/work/{slug}` (project pages,
referenced from entries; not crawled).

Sample mapping:

| Original | Sample | Link behavior |
| --- | --- | --- |
| `/` sections | `#start`, `#work`, `#information` | in-page anchors (pills, skip link) |
| `/work/{slug}` | `.work__link[href="#"]` | `preventDefault()`; hover/focus previews the cover; click does nothing else (spec) |
| `/0000` | `a.update[href="#"]` | `preventDefault()` |
| press links | `href="#"` | `preventDefault()` |
| Mail | `mailto:hello@studio.example` | native |

---

## Accessibility

- **Color contrast:** see pairings. Readable text is only `#000000` on
  `#DEDEDE` (15.61:1), `#FFFFFF` on the 60 % scrim (≥ 5.74:1) and
  `#FFFFFF` on `#737373` (4.74:1, badge). The original's chip fill
  `rgba(0, 0, 0, 0.2)` (2.12:1 over the grey) is replaced by 0.6.
- **Focus indicators:** the original has no focus rule (Tailwind
  preflight resets outlines). Build:

```css
:focus { outline: none; }
:focus-visible { outline: 2px solid #000000; outline-offset: 2px; }
.preview :focus-visible { outline: 2px solid #FFFFFF; outline-offset: -4px; }
```

- **Keyboard:** order = skip link → Projects pill → Information pill →
  update link → six project links → contact links → features links →
  preview media (last, `tabindex="0"`). Arrow keys move the focused
  card; `+` / `-` resize it. No traps; Escape has no role.
- **Landmarks:** `main#main` with three labelled `section`s; `nav`
  for the pills; `aside#preview` labelled. The original has no `main`,
  `nav` or `header` (only divs).
- **Headings:** `h1` wordmark → `h2` work label → `h2` info headline →
  `h3` column titles, internships, features.
- **Live region:** `#preview-status` (`aria-live="polite"`) announces
  the previewed project.
- **Selection:** the original disables text selection on `html`
  (`user-select: none`); the build keeps text selectable and styles it
  `::selection { background: #FFDF20; color: #000000; }`.
- **Motion:** reduced-motion rules above; the original has none.
- **Alt text:** covers are CSS backgrounds marked `aria-hidden`; the
  project link text already names the project. No `<img>`.
- **Viewport:** `width=device-width, initial-scale=1` (the original
  omits `initial-scale`).

---

## Build Specification

### Files

- `showcase/html/bureau-cool/index.html` — links
  `../../css/bureau-cool/style.css` and `../../js/bureau-cool/script.js`
  (two levels up, exactly).
- `showcase/css/bureau-cool/style.css` — tokens, base, type utilities
  (`.bigserif`, `.bigsans`, `.midserif`, `.smallsans`, `.smallserif`,
  `.basic-hover`), page wrapper, hero, pill, badge, update line, work
  list, information, preview card, chip, grab dot, ring, spinner,
  covers, keyframes, media queries (min-width, ascending), reduced
  motion.
- `showcase/js/bureau-cool/script.js` — one IIFE, no libraries.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bureau Cool — studio index (sample)</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#DEDEDE">
  <link rel="icon" href="data:image/svg+xml,…grey square + black dot…">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400&family=Roboto+Mono:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/bureau-cool/style.css">
  <script src="../../js/bureau-cool/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every copy-deck
   string; keep source text in sentence/title case (CSS uppercases it).
2. Paste the `:root` block; base: `html, body { margin: 0; background:
   var(--bg-base); color: var(--text-primary); font-family:
   var(--font-sans); font-weight: 700; }`, `*, *::before, *::after
   { box-sizing: border-box; }`.
3. Write the five type utility classes with their base values and the
   `sm` / `md` overrides; check the resolved px table at 375 / 768 /
   1440.
4. Page wrapper gutter (12 → 20 px) and the hero (one viewport tall,
   title, pills, update line at bottom-left).
5. Pill component with the chrome/label structure and states; badge;
   update line with `blink` and `moveleftright`.
6. Project list: dot, indents, client/name/meta lines, gaps 128 / 240
   / 288, inline covers below 768.
7. Information section: headline, paragraph, contact rows, 3-column
   grid, internships, features with the date column.
8. Preview card (fixed, 360 × 202.5, default position), chip, grab
   dot, ring, spinner, edges; six `.cover--*` recipes.
9. Media queries (sm, md, lg, xl) and reduced-motion block.
10. JS: initial card position, drag with pointer capture and clamp,
    keyboard move/resize.
11. JS: edge resize, cover swap (S1), ring loop (S2), live region.
12. JS: anchor jumps with focus management; update-dot "new" state.
13. Verify every Acceptance Criterion at 320, 375, 768, 1024, 1440 and
    1920 px wide, with reduced motion on, and with JS disabled.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not use Space Mono or Cutive Mono (the cheap build did); use
  Roboto Mono 700 and Courier Prime 400 exactly.
- Do not add a sticky header, a nav bar, a "card" toggle, a footer, a
  clock, a "top" button or a shop section to the homepage (the cheap
  build added all of these); the page is hero → projects → information.
- Do not turn the project list into a horizontal rail or a card grid;
  it is a vertical list with 128 / 240 / 288 px gaps.
- Do not centre anything; every block is left-aligned to the gutter.
- Do not give sections different background colours; the page is one
  `#DEDEDE` field.
- Do not use `clamp()` or rem for display type; use the exact vw values
  and line-heights.
- Do not add scroll-reveal fade-ins; none were observed.
- Do not set `user-select: none` on `html` or `body`.
- Do not show the preview card below 768 px.
- Do not change text colour on hover; fade opacity to 0.5 instead.
- Do not use rounded corners on covers or the card (0 radius); only
  pills (8 px), badge (6 px), chip (8 px) and dots are rounded.
- Do not load GSAP, Three.js or any other library.
- Do not use real client names, real press outlets, real emails or
  addresses.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `html` and `body` background compute to
      `rgb(222, 222, 222)` and no element in `main` has another
      background colour (except covers inside `.work__media`, hidden at
      this width).
- [ ] At 1440×900, `h1.hero__wordmark` computes to Courier Prime 400,
      72px, line-height 72px, uppercase, left edge at x = 20px.
- [ ] At 1440×900, `.hero__subtitle` and `h2.info-b` compute to
      Roboto Mono 700, 69.12px, line-height 69.12px.
- [ ] At 1440×900, `.work__name` computes to Courier Prime 400, 50.4px,
      line-height 53.28px.
- [ ] At 375×812, `h1.hero__wordmark` computes to 23.625px with
      line-height 22.125px, and `.smallsans` text to 12px.
- [ ] Pills have `border-radius: 8px`, a 1px `rgb(0, 0, 0)` border on
      the chrome, `#DEDEDE` fill and a 14px label at ≥ 768px.
- [ ] Each project entry starts with a black circle of 16px (375),
      24px (768) and 32px (1440).
- [ ] At 1440×900 with JS on, `#preview` is 360×202.5px with its left
      edge at 1008px and top at ≈ 77.8px.
- [ ] Only two font families are rendered on the page: Roboto Mono and
      Courier Prime.

### Structure

- [ ] DOM order: skip link, `div.page > main#main > section#start,
      section#work, section#information`, then `aside#preview`,
      `#preview-status`, script.
- [ ] There is no `header`, `footer` or fixed nav element; the only
      fixed elements are `#preview` and the skip link.
- [ ] `ol.work__list` holds exactly 6 `li`, each with dot, client,
      name, meta and inline media spans.
- [ ] `section#information` contains, in order: `h2.info-b`, `p.info-s`,
      `dl.contact`, `div.info-grid` (3 columns), `div.blockt`,
      `div.features` (6 rows).
- [ ] No URL containing `bureau.cool`, `sanity.io` or `mux.com` appears
      in the three files.

### Behavior

- [ ] Hovering a pill scales its label to 0.95 within 150ms; text
      colour does not change.
- [ ] Hovering a project link sets its opacity to 0.5 and swaps the
      preview card to that project's cover and name within 300ms.
- [ ] Dragging the preview card media moves the card with the pointer;
      releasing leaves it in place; it cannot be dragged fully off-screen
      (≥ 40px stays visible).
- [ ] Dragging the right edge widens the card to at most 640px and the
      height stays width × 0.5625; dragging the left edge keeps the
      right edge fixed.
- [ ] The progress ring fills once every 9s and restarts.
- [ ] The update dot blinks with a 1.5s period and the update text
      wobbles left and right; hovering the link pauses the wobble.
- [ ] Clicking "Projects" scrolls to `#work` and focuses its heading.

### Responsive

- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320.
- [ ] At 767px wide, `#preview` is `display: none` and every
      `.work__media` is visible at 16:9; at 768px the reverse.
- [ ] At 768px the gutter is 20px, the list gap is 240px and
      `.info-grid` shows 3 columns at 75 % width; at 1280px the list gap
      is 288px.
- [ ] At 639px `.hero__subtitle` font-size is 6.1vw (38.98px); at 640px
      it is 4.8vw (30.72px).

### Accessibility

- [ ] Every focusable element shows a visible 2px outline (black on
      grey, white inside the preview card) on keyboard focus.
- [ ] The skip link becomes visible on focus and moves focus to the
      projects heading.
- [ ] With the preview media focused, arrow keys move the card by 16px.
- [ ] Text can be selected anywhere outside the preview card and the
      selection colour is `#FFDF20` with black text.
- [ ] With `prefers-reduced-motion: reduce`, the dot does not blink,
      the update text does not move, no spinner appears on cover swap
      and anchor jumps are instant.
- [ ] Every text/background pair used has contrast ≥ 4.5:1.

---

## Sources

Dump and repository files used:

- `tools/tmp/bureau-cool/` (dump, 2026-06-20): `manifest.json`,
  `playwright/homepage.html` (168 KB rendered DOM),
  `playwright/computed-styles.json`, `css/app.DIPekTPO__3e618f48.css`,
  `css/6.DRuW9XE0__d48853b3.css`,
  `css/tracking-plausible.FPtqOaCN__74c72b3b.css`,
  `css/video-hls.BuurpJTG__c6a38750.css`, `js/*.js`, `fonts/`, `images/`.
- `websites/bureau-cool/design.md` v1 (2026-06-20) — primary source.
- `showcase/html/bureau-cool/index.html`,
  `showcase/css/bureau-cool/style.css`,
  `showcase/js/bureau-cool/script.js` — cheap build, checked for drift
  only.
- `template/design.md`, `tests/run-tests.js`.
- No repo-root screenshot exists for this site.

URLs recorded in the v1 dump (not re-opened for v2; network blocked):

- https://bureau.cool/
- https://bureau.cool/0000
- https://bureau.cool/fonts/ArialMonospaced-Bold/font.woff2
- https://bureau.cool/fonts/CentSchbookMonoBTWXX-Rg/font.woff2
- https://bureau.cool/_app/immutable/
- https://bureau.cool/_api/ip-info
- https://tracking.bureau.cool/js/ (Plausible)
- https://cdn.sanity.io/images/ (project covers, OG image)

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure;
  token block; Roboto Mono / Courier Prime substitution; Page Blueprint
  with DOM skeleton; component state tables; preview-card drag/resize
  and cover-swap behaviors; copy deck; computed contrast. Resolved v1
  contradictions: Tailwind v4 neutral/yellow/red hex values recomputed
  from the observed `oklch()` (v1 hex values were wrong); project list
  is a vertical list (v1 also mentioned a horizontal rail at `lg`);
  list spacing uses the `gap-y-32/60/72` values (v1 also listed
  per-entry `mb-28/60`); hero uses the 12/20 px wrapper gutter (v1 also
  mentioned `inset-x-4`); black-on-grey contrast corrected to 15.61:1
  (v1 said ≈14.5:1). The preview card's cover-on-hover role, the update
  line position and the 8 s wobble duration are (spec).
- 2026-06-20 — Initial draft by opencode from the
  `tools/tmp/bureau-cool/` dump; Content Schema, Implementation Notes
  and Anti-patterns added the same day.
