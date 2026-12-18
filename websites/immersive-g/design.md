# Immersive Garden — design.md

> A structured design specification of **https://immersive-g.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/immersive-g/` (gitignored)
> **Build target:** `showcase/html/immersive-g/index.html`, `showcase/css/immersive-g/style.css`, `showcase/js/immersive-g/script.js`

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

Immersive Garden is a Paris-based interactive and WebGL studio whose own homepage works like a slow, editorial showreel: a warm light-grey page, near-black serif type, and a 12-column mosaic of looping project reels that fade in as you scroll. It is made for luxury, culture and finance clients who want to see craft before they read a word, so copy is sparse and set large in a Times-style serif while every utility label is tiny Helvetica. Motion is the product: a dark preloader sweeps the wordmark in, text arrives letter by letter, tiles fade over almost two seconds, a two-dot cursor trails the pointer and a dot column on the right reports scroll speed. The page ends in a true-black footer that is half project directory, half contact sheet. The design's job is to make a studio feel calm, expensive and technically fearless at the same time.

**Category:** Portfolio (studio)
**Primary surface observed:** Homepage (`/`) plus the route list from the prerender manifest; case-study and studio pages were not opened.
**Tone:** Confident, restrained, premium, quiet.
**Framework detected (if any):** Nuxt 3.10.3 (Vue 3 + Vite), Three.js r151, GSAP 3.12.5, Lenis, Lottie 5.12.2.

### Signature traits (must survive any rebuild)

1. Two-color page: warm grey `--bg-base` `#E8E8E8` with near-black `--text-primary` `#030303`; the only other surface is the true-black footer `--bg-dark` `#030303`. No accent hue anywhere in the UI.
2. Serif-for-meaning, sans-for-utility split: every headline and statement in `--font-serif` (Tinos for the build) weight 400 at `vw`-based sizes; every button, label, address and cursor text in `--font-sans` (Arimo for the build) at 14px or 12px.
3. A strict 12-column grid with 16px gutters and 16px side padding, no max-width, where media tiles are placed by `.width__N` / `.position__N` classes and offset vertically so the mosaic never reads as a regular gallery.
4. A full-screen black preloader (`.introLoader`) whose wordmark is revealed by a moving gradient mask while a serif percentage counts and a 1px line fills; then the whole panel fades away.
5. Slow reveals: media tiles fade `opacity 0 → 1` over `--dur-tile` 1900ms `ease-in-out`; statement text appears per character.
6. A custom cursor made of two 5px dots (one snapping, one lerping) with a 12px sans label that changes with the hovered target; native cursor hidden on fine pointers only.
7. A fixed scroll indicator on the right edge: three 3px dots that travel with scroll progress and a fast-scroll dot column in `--accent-fast` `#A6A6A6` that appears only when scrolling fast.
8. A black footer of two full-height panels: a giant underlined serif "all projects" link with a superscript count, then a centered email line with address, socials and a newsletter button pinned to the panel's bottom edge.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (CSS gradient "reels", a 2D-canvas footer field).
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build". It is also not a WebGL
  build: Three.js, Lenis and Lottie are replaced by CSS and vanilla JS
  (see "JavaScript & Libraries → Build allowances").

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#E8E8E8` | `rgb(232, 232, 232)`; on `.app`; the page surface everywhere above the footer. |
| Background (elevated) | `--bg-elevated` | `#030303` | Same value as `--bg-dark`; used for the open menu panel (spec) and the newsletter form row on the footer. |
| Background (subtle) | `--bg-subtle` | `#D9D9D9` | (spec) Placeholder fill of a tile before its gradient paints; never visible once loaded. |
| Background (dark) | `--bg-dark` | `#030303` | `.introLoader__bg` and `.footer__webgl { background:#030303 }`. |
| Text (primary) | `--text-primary` | `#030303` | `rgb(3, 3, 3)`; headings, body, buttons, wordmark, cursor dots. |
| Text (secondary) | `--text-secondary` | `#1F1F1F` | (spec) Project spec lines in text-only cards; 13.45:1 on `--bg-base`. |
| Text (muted) | `--text-muted` | `#5C5C5C` | (spec) Replaces observed `opacity:.5` black (`#747474`, 3.81:1) so 14px text passes AA (5.46:1). |
| Text (inverse) | `--text-inverse` | `#E8E8E8` | `.footer.darkBg { color:#E8E8E8 }`; loader text. |
| Text (muted, inverse) | `--text-muted-inverse` | `#8C8C8C` | (spec) Footer address; observed as `opacity:.5` of `#E8E8E8` (`#767676`, 4.54:1); build uses `#8C8C8C` (6.13:1). |
| Accent | `--accent-fast` | `#A6A6A6` | `.scrollCursor .dots__fast .dots { background:#A6A6A6 }`; decorative only. |
| Accent (hover) | `--accent-hover` | `#030303` | There is no colored hover state; hover is `opacity: .6` (see Components). Token exists so states tables are explicit. |
| Border | `--border` | `#030303` | 1px underline of `.underlinedButton__line` on light. |
| Border (inverse) | `--border-inverse` | `#E8E8E8` | 1px underline on the footer, loader progress line fill. |
| Hairline track | `--line-track-inverse` | `rgba(232, 232, 232, 0.24)` | (spec) Unfilled part of the loader progress line. |
| Pure white | `--white` | `#FFFFFF` | Only as an SVG `stop-color` in the logo mask; never a page background. |
| Cursor color | `--cursor-color` | `#030303` / `#E8E8E8` | Custom property on `.cursor`; flips with `.cursor.isDark`. |
| Sound color | `--sound-color` | `#000000` / `#E8E8E8` | Custom property on `.sound`; flips with `.sound--dark-bg`. Build uses `#030303` for the light value (spec) to keep one black. |

Tile "reel" palette (spec — stand-ins for the looping project videos; see Substitution plan):

| Token | Stop A | Stop B | Stop C | Used by |
| --- | --- | --- | --- | --- |
| `--reel-1` | `#2B2A28` | `#6E6253` | `#C8B9A4` | Showreel tile |
| `--reel-2` | `#1E2526` | `#4F6461` | `#AFC2BC` | Project 1 landscape |
| `--reel-3` | `#3A3631` | `#8A7560` | `#E0CDB5` | Project 1 portrait |
| `--reel-4` | `#141414` | `#4A4A4A` | `#B5B5B5` | Project 2 landscape |
| `--reel-5` | `#2E2321` | `#7A4E43` | `#D9A894` | Project 2 portrait |
| `--reel-6` | `#1B1F2A` | `#44506B` | `#A9B4CC` | Project 3 landscape |
| `--reel-7` | `#262A1F` | `#5E6A4A` | `#C3CCAE` | Project 3 portrait |
| `--reel-8` | `#2A2426` | `#6B5A61` | `#CDBFC5` | Project 4 landscape |
| `--reel-9` | `#1A1A1A` | `#5A5148` | `#D2C7BB` | Project 4 portrait |

- **Usage ratios** (desktop, one viewport in the mosaic): `--bg-base` ≈ 62 %, reel tiles ≈ 33 %, `--text-primary` ≈ 4 %, `--accent-fast` < 0.3 % (only while scrolling fast). In the footer: `--bg-dark` ≈ 95 %, `--text-inverse` ≈ 5 %.
- **Pairings** (WCAG 2.1, computed):
  - `#030303` on `#E8E8E8` — **16.83:1** (v1 stated 18.4:1; recomputed). All body, headings, labels.
  - `#E8E8E8` on `#030303` — **16.83:1**. Loader, footer, menu.
  - `#5C5C5C` on `#E8E8E8` — **5.46:1**. Muted labels (year, index numbers).
  - `#1F1F1F` on `#E8E8E8` — **13.45:1**. Spec lines.
  - `#8C8C8C` on `#030303` — **6.13:1**. Footer address.
  - `#A6A6A6` on `#E8E8E8` — 1.99:1; `#A6A6A6` on `#030303` — 8.47:1. Decorative dots only, never text.
  - `#E8E8E8` on reel stop A colors (`#2B2A28` 11.70:1, `#3A3631` 9.78:1). The build places NO text on tiles, so this is informational.
- **Theme switching:** No global dark mode. The footer is a permanent dark section. When `#footer` occupies ≥ 50 % of the viewport (IntersectionObserver, threshold `0.5`), JS adds `.isDark` to `.cursor`, `.sound--dark-bg` to `.sound` and `.is-dark` to `.scrollCursor`, which flip `--cursor-color`, `--sound-color` and the dot color to `#E8E8E8`. Removing the classes flips back. Transition: `color`, `background` 500ms `ease`.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (hero H1) | `var(--font-serif)` | 400 | `var(--fs-display)` = `clamp(23.47px, 3.0555556vw, 58.52px)`; ≤768: `34px` | 1.1 | `normal` (0) |
| Footer CTA | `var(--font-serif)` | 400 | `var(--fs-display)` | 1.1 | `normal` |
| Statement (text block body) | `var(--font-serif)` | 400 | `var(--fs-display)` | 1.1 | `normal` |
| Section text (card title, email) | `var(--font-serif)` | 400 | `var(--fs-section)` = `clamp(14.93px, 1.9444444vw, 37.24px)`; ≤768: `23px` | 1.2 | `normal` |
| Section label (eyebrow) | `var(--font-serif)` | 400 | `var(--fs-label)` = `clamp(11.73px, 1.5277778vw, 29.26px)`; ≤768: `20px` | 1.4 | `normal` |
| Loader progress / baseline | `var(--font-serif)` | 400 | `var(--fs-section)`; ≤768: `28px` | 1.2 | `normal` |
| Count superscript | `var(--font-serif)` | 400 | `var(--fs-count)` = `clamp(14px, 1.1111111vw, 21.28px)` | 1 | `normal` |
| Body / button / utility | `var(--font-sans)` | 400 | `var(--fs-body)` = `clamp(14px, 0.9722222vw, 18.62px)` | 1.1 | `normal` |
| Footer address | `var(--font-sans)` | 400 | `var(--fs-body)` | 1.4 | `normal` |
| Cursor label / caption | `var(--font-sans)` | 400 | `var(--fs-caption)` = `clamp(12px, 0.8333333vw, 15.96px)` | 1.1 | `normal` |
| Wordmark (text stand-in) | `var(--font-serif)` | 400 | `20px` (spec) | 1 | `0.01em` (spec) |

Resolved sizes (px) at the three reference widths plus the xxl cap:

| Token | 375 | 768 | 1440 | ≥1915.2 |
| --- | --- | --- | --- | --- |
| `--fs-display` | 34 | 34 | 44 | 58.52 |
| `--fs-section` | 23 | 23 | 28 | 37.24 |
| `--fs-label` | 20 | 20 | 22 | 29.26 |
| loader progress | 28 | 28 | 28 | 37.24 |
| `--fs-count` | 14 | 14 | 16 | 21.28 |
| `--fs-body` | 14 | 14 | 14 | 18.62 |
| `--fs-caption` | 12 | 12 | 12 | 15.96 |

Notes:

- The original declares a `vw` value per rule and redeclares a fixed `px` value inside each breakpoint (1915.2 / 1440 / 768 / 432); it has no `clamp()`. The `clamp()` forms above reproduce the same curve: the `vw` value between 768 and 1915.2, the px cap above 1915.2, and a fixed px override at `max-width: 768px`. v1 wrote "58.52px ≥1440"; 58.52px is 3.0556 % of 1915.2px, so the cap applies at ≥1915.2px, not 1440. This spec uses 1915.2.
- Mobile sizes are LARGER relative to the viewport than desktop (34px display at 375 = 9.1vw). This is observed and intentional; the build MUST NOT scale them down.
- `text-transform`: none on every role. Sentence case everywhere.
- `font-feature-settings`: none observed. The build sets `font-variant-numeric: tabular-nums` on the loader percentage and tile index numbers (spec) so digits do not jitter.
- `text-wrap`: `balance` on `#hero h1` and `.textBlock__text--2` (spec); lines are also hard-broken with `<span class="line">` so balance is a safety net only.
- Hyphenation: `hyphens: none` everywhere.
- Split markup: the hero H1 and every `.textBlock__text--2` line are split by JS into per-character `<span class="char">` (`display:inline-block; position:relative`), with spaces kept as `<span class="char char--space">&nbsp;</span>`. Observed in the original as per-letter `<div style="position:relative;display:inline-block">`. The loader baseline is split per word (`<span class="word">`).
- Weight: only 400 is used. Helvetica Neue Light (300) is declared in the original's `@font-face` but never computed; the build MUST NOT load or use 300.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| PSTimes (self-hosted, licensed; a Times revival) | Tinos | 400 | `"Tinos", "Times New Roman", Times, serif` | Tinos is metric-compatible with Times New Roman, so line lengths and the 4-line hero break match a Times-cut serif; same moderate contrast and bracketed serifs, same small x-height. |
| HelveticaNeueRegular (self-hosted, licensed) | Arimo | 400 | `"Arimo", "Helvetica Neue", Helvetica, Arial, sans-serif` | Arimo is metric-compatible with Arial/Helvetica, so 14px utility labels keep the original widths and the tight 1.1 line-height; neutral grotesk with no geometric quirks. |
| HelveticaNeueLight (declared, unused) | — | — | — | Not used in computed styles; do not load. |

Exact `<link>` the build MUST use (in `<head>`, after two `preconnect` links):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Arimo:wght@400&family=Tinos:wght@400&display=swap" rel="stylesheet">
```

No italic is loaded (none observed). If the font request fails, the fallback stacks above render; layout MUST NOT break.

### Spacing & radius

- **Base unit:** 16px (page gutter and column gap). Vertical rhythm is `vw`-based.
- **Scale (fixed px):** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12: 48px`, `--space-16: 64px`.
- **Scale (fluid, observed):**
  - `--space-row`: `3.3333333vw` (48px at 1440) — row gap inside `.gridWrapper.rowGap`.
  - `--space-section`: `11.1111111vw` (160px at 1440; 212.8px at ≥1915.2; 48px at ≤432) — padding-block of text blocks and gap between project blocks. v1 wrote "~213px @ 1440"; 11.111vw × 1440 = 160px, so 213px belongs to 1915.2px. Corrected here.
  - `--space-hero-bottom`: `12.5vw` (180px at 1440; 239.4px at ≥1915.2; 54px at ≤768) — hero padding-bottom.
- **Section padding:**

| Section | Desktop (>768) | Mobile (≤768) | Small (≤432) |
| --- | --- | --- | --- |
| `.gridWrapper` sides | 16px | 16px | 16px |
| `#hero` bottom | `--space-hero-bottom` | 54px | 54px |
| `.textBlock` top/bottom | `--space-section` | 64px (spec) | 48px |
| `.projectBlock` margin-bottom | `--space-section` | 64px (spec) | 48px |
| `#footer` panels | 16px all sides | 16px | 16px |

- **Radii:** `--radius-none: 0px` on everything (tiles, buttons, inputs, menu). `--radius-round: 50%` only on the cursor dots, scroll-cursor dots and the sound dot. Observed `border-radius:100%`; the build uses `50%` (identical render on squares).
- **Shadows:** none (`--shadow-none: none`). Elevation is never expressed with shadow.
- **Borders / hairlines:** `--hairline: 1px solid var(--border)` under `.underlinedButton`; `--hairline-inverse: 1px solid var(--border-inverse)` on the footer; newsletter input bottom border `1px solid var(--border-inverse)` (spec). No boxed borders anywhere.
- **Z-index layers:**

| Layer | Token | Value |
| --- | --- | --- |
| Footer canvas (inside footer) | `--z-canvas` | 0 |
| Page content | `--z-content` | 1 |
| Fixed scroll cursor | `--z-scroll` | 40 |
| Fixed projects button / sound | `--z-fixed` | 50 |
| Header | `--z-header` | 100 |
| Menu panel | `--z-menu` | 200 |
| Custom cursor | `--z-cursor` | 1000 |
| Intro loader | `--z-loader` | 1010 (observed) |
| Skip link (focused) | `--z-skip` | 1100 |

### Iconography

- **Style:** The original ships no icon library. The only icon-like marks are the inline wordmark SVG (170×22), a Lottie arrow/"x" in the projects button (25×45 box) and round dots.
- **Library (if observable):** none; Lottie 5.12.2 renders the projects-button mark.
- **Sizes:** projects-button icon box `25px × 45px` (observed `.wrapper__icon`), aligned with `top: calc(-22.5px + .5em)`; dots 5px (cursor), 3px (scroll cursor), 30px (sound dot).
- **Inventory for the build:**

| Icon | Where | viewBox | Size | SVG (build) |
| --- | --- | --- | --- | --- |
| Down arrow (stand-in for Lottie mark) | `.projectsBttn .wrapper__icon` | `0 0 25 45` | 12×22px rendered | `<path d="M12.5 6V38M5 30.5L12.5 38L20 30.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>` |
| Close "x" (menu open state of the same box) | `.menuToggle[aria-expanded="true"] .wrapper__icon` | `0 0 25 45` | 12×22px | `<path d="M5 15L20 30M20 15L5 30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>` |
| External-link arrow (socials) | not used | — | — | Socials are plain words; no icon. |

Strokes are `currentColor`, 1.5px, square caps, no fills. Never draw or trace the studio logo; the wordmark is live text.

---

## Design Tokens

```css
:root {
  /* color — surfaces */
  --bg-base: #E8E8E8;
  --bg-elevated: #030303;
  --bg-subtle: #D9D9D9;
  --bg-dark: #030303;
  /* color — text */
  --text-primary: #030303;
  --text-secondary: #1F1F1F;
  --text-muted: #5C5C5C;
  --text-inverse: #E8E8E8;
  --text-muted-inverse: #8C8C8C;
  /* color — accent, lines */
  --accent-fast: #A6A6A6;
  --accent-hover: #030303;
  --border: #030303;
  --border-inverse: #E8E8E8;
  --line-track-inverse: rgba(232, 232, 232, 0.24);
  --white: #FFFFFF;
  --cursor-color: #030303;
  --sound-color: #030303;
  /* color — reel stand-ins (A, B, C stops) */
  --reel-1: linear-gradient(135deg, #2B2A28 0%, #6E6253 55%, #C8B9A4 100%);
  --reel-2: linear-gradient(160deg, #1E2526 0%, #4F6461 50%, #AFC2BC 100%);
  --reel-3: linear-gradient(200deg, #3A3631 0%, #8A7560 45%, #E0CDB5 100%);
  --reel-4: linear-gradient(120deg, #141414 0%, #4A4A4A 60%, #B5B5B5 100%);
  --reel-5: linear-gradient(180deg, #2E2321 0%, #7A4E43 50%, #D9A894 100%);
  --reel-6: linear-gradient(145deg, #1B1F2A 0%, #44506B 55%, #A9B4CC 100%);
  --reel-7: linear-gradient(210deg, #262A1F 0%, #5E6A4A 50%, #C3CCAE 100%);
  --reel-8: linear-gradient(130deg, #2A2426 0%, #6B5A61 55%, #CDBFC5 100%);
  --reel-9: linear-gradient(190deg, #1A1A1A 0%, #5A5148 50%, #D2C7BB 100%);
  /* type — families */
  --font-serif: "Tinos", "Times New Roman", Times, serif;
  --font-sans: "Arimo", "Helvetica Neue", Helvetica, Arial, sans-serif;
  /* type — sizes */
  --fs-display: clamp(23.47px, 3.0555556vw, 58.52px);
  --fs-section: clamp(14.93px, 1.9444444vw, 37.24px);
  --fs-label: clamp(11.73px, 1.5277778vw, 29.26px);
  --fs-count: clamp(14px, 1.1111111vw, 21.28px);
  --fs-body: clamp(14px, 0.9722222vw, 18.62px);
  --fs-caption: clamp(12px, 0.8333333vw, 15.96px);
  --fs-wordmark: 20px;
  --fs-loader: clamp(14.93px, 1.9444444vw, 37.24px);
  --lh-tight: 1.1;
  --lh-section: 1.2;
  --lh-label: 1.4;
  /* space — fixed */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  /* space — fluid */
  --space-row: 3.3333333vw;
  --space-section: 11.1111111vw;
  --space-hero-bottom: 12.5vw;
  --gutter: 16px;
  --col-gap: 16px;
  /* radius, shadow, border */
  --radius-none: 0px;
  --radius-round: 50%;
  --shadow-none: none;
  --hairline: 1px solid var(--border);
  --hairline-inverse: 1px solid var(--border-inverse);
  /* motion — easing */
  --ease-io: cubic-bezier(0.445, 0.05, 0.55, 0.95);
  --ease-menu: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-btn: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-quart-out: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-quart-inout: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-sine-inout: cubic-bezier(0.37, 0, 0.63, 1);
  --ease-power1-inout: cubic-bezier(0.45, 0, 0.55, 1);
  --ease-linear: linear;
  --ease-std: ease;
  --ease-tile: ease-in-out;
  /* motion — durations */
  --dur-dot: 250ms;
  --dur-btn: 300ms;
  --dur-menu: 400ms;
  --dur-color: 500ms;
  --dur-page: 700ms;
  --dur-char: 600ms;
  --dur-loader-fade: 1200ms;
  --dur-header: 1500ms;
  --dur-tile: 1900ms;
  --dur-mask: 2500ms;
  --dur-progress: 2400ms;
  --dur-reel: 14s;
  --delay-header: 1000ms;
  --stagger-char: 12ms;
  --stagger-word: 80ms;
  /* layers */
  --z-canvas: 0;
  --z-content: 1;
  --z-scroll: 40;
  --z-fixed: 50;
  --z-header: 100;
  --z-menu: 200;
  --z-cursor: 1000;
  --z-loader: 1010;
  --z-skip: 1100;
  /* breakpoints (use literally in @media; custom props do not work there)
     xxl:    (min-width: 1915.2px)  — px caps
     tablet: (max-width: 1170px)    — mosaic re-map
     mobile: (max-width: 768px)     — mobile type + stacked mosaic
     small:  (max-width: 432px)     — smallest spacing
     touch:  (hover: none), (pointer: coarse) — no custom cursor */
}
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. Content sits in a 12-column grid that spans the viewport minus 16px on each side.
- **Page gutter:** `padding: 0 var(--gutter)` (16px) at every width.
- **Grid:** `.gridWrapper { display:grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--col-gap); padding: 0 var(--gutter); }`. At 1440px each column is `(1440 − 32 − 11×16) / 12 = 102.67px`. At ≤768px the grid stays 12 columns with `--col-gap: 8px` (spec) and placements change per the mobile map.
- **Placement classes (observed naming, build MUST implement):**
  - `.width__N` → `grid-column-end: span N` for N = 2…12.
  - `.position__N` → `grid-column-start: N` for N = 1…12.
  - `.offsetY__negative` → `margin-top: calc(var(--space-section) * -0.5)`; `.offsetY__positive` → `margin-top: calc(var(--space-section) * 0.5)`; `.offsetY__center` → `align-self: center` (spec values; class names observed).
  - `.offsetX__left` / `.offsetX__right` → `margin-left: -16px` / `margin-right: -16px` (bleed one gutter; observed "extends 16px past column").
  - Within a `.projectBlock`, all children sit on `grid-row: 1` or `2` as listed in the Blueprint; `row-gap: var(--space-row)`.
- **Breakpoints:** desktop-first; the build MUST write base styles for desktop and override with `max-width` queries, matching the original.

| Name | Query | Purpose |
| --- | --- | --- |
| xxl | `@media (min-width: 1915.2px)` | px caps already handled by `clamp()`; nothing else changes |
| tablet | `@media (max-width: 1170px)` | mosaic re-map (portrait tiles widen) |
| mobile | `@media (max-width: 768px)` | type overrides, stacked mosaic, `--col-gap: 8px` |
| small | `@media (max-width: 432px)` | section spacing to 48px |
| touch | `@media (hover: none), (pointer: coarse)` | hide custom cursor and scroll cursor, show native cursor |

Other observed component breakpoints (1113, 891, 785, 648, 560px; portrait/landscape height queries) belong to case-study components not on the homepage; the build ignores them.

- **Vertical rhythm:** sections are separated by `--space-section`; the hero and each text block are at least one viewport tall (`min-height: 100svh`), so each statement owns a screen.

Page flow, top to bottom: `#intro` (fixed loader, removed after load) → `#header` (fixed) → `main#main` containing `#hero` → `#reel` → `#project-1` → `#project-2` → `#approach` → `#project-3` → `#project-4` → `#purpose` → `footer#footer` (`#footer-projects` panel, `#footer-contact` panel). Fixed overlays: `.projectsBttn`, `.sound`, `.scrollCursor`, `.cursor`, `#menu`.

---

## Page Blueprint

### 0. Skip link (`.skipLink`)

- **Purpose:** keyboard users jump past the header to `#main`.
- **Box:** `position: fixed; top: var(--space-4); left: var(--space-4); z-index: var(--z-skip)`; `transform: translateY(-200%)` until `:focus-visible`, then `translateY(0)`.
- **Contents:** `<a class="skipLink" href="#main">` — `--font-sans`, `--fs-body`, `--text-inverse` on `--bg-dark`, padding `var(--space-2) var(--space-3)`. Copy key `a11y.skip`.
- **Motion:** none (instant).
- **Responsive:** unchanged.

### 1. Intro loader (`#intro`, `.introLoader`)

- **Purpose:** covers the page while "assets load"; reveals the wordmark with a moving mask; counts to 100 %.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader); color: var(--text-inverse)`. Child `.introLoader__bg` `position:absolute; inset:0; background: var(--bg-dark)`. Child `.introLoader__wrapper.gridWrapper` `position:absolute; inset:0; align-content: end; padding-bottom: var(--space-4)`; it is a 12-col grid.
- **Grid placement (desktop):** all four children on the same grid row, aligned to the bottom (`align-items: end`):
  - `.introLoader__logo` → `grid-column: 1 / span 3`, left aligned.
  - `.introLoader__progressWrapper` → `grid-column: 5 / span 2`, left aligned.
  - `.introLoader__baseline` → `grid-column: 7 / span 4`, left aligned.
  - `.introLoader__scrollDown` → `grid-column: 11 / span 2`, right aligned (`justify-self: end`).
- **Grid placement (≤768):** stacked in one column `grid-column: 1 / -1`, order: logo, baseline, progress, scroll-down; `row-gap: var(--space-4)`; all left aligned.
- **Contents:**
  1. `.introLoader__logo` — `<span class="wordmark">` text, `--font-serif`, `--fs-wordmark` (20px), `--text-inverse`, `white-space: nowrap`; masked (see Behavior "Intro loader"). Copy `brand.wordmark`.
  2. `.introLoader__progressWrapper` — `<p class="introLoader__progress"><span class="introLoader__count">0</span>%</p>` in `--font-serif`, `--fs-loader` (28px at ≤768), `--lh-section`, tabular numbers; below it `<span class="introLoader__line">` 1px tall, width 100 % of its 2 columns, background `--line-track-inverse`, containing `<span class="introLoader__lineFill">` `background: var(--border-inverse); transform: scaleX(0); transform-origin: left center`.
  3. `.introLoader__baseline` — `<p>` split into `.word` spans; `--font-serif`, `--fs-loader`, `--lh-section`. Copy `loader.baseline`.
  4. `.introLoader__scrollDown` — `<p>` `--font-sans`, `--fs-body`, `opacity: 0` until load completes. Copy `loader.scroll`.
- **Decoration:** none besides the 1px line.
- **Motion:** `loader-timeline` (JS), then `.is-hidden`.
- **Responsive:** see placement. At 320px the baseline wraps to 2–3 lines; nothing overflows.
- **No-JS:** `html:not(.js) .introLoader { display: none; }`.

### 2. Header (`#header`, `.headerBlock`)

- **Purpose:** wordmark home link and the menu toggle.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-header)`; `height: 56px` (spec); `padding: 0 var(--gutter)`; transparent background; `display:flex; align-items:center; justify-content: space-between`; `color: var(--text-primary)`; `mix-blend-mode: difference` is NOT used (spec) — instead the header gets `.is-dark` (text `--text-inverse`) when over the footer.
- **Initial state:** `opacity: 0`; after the loader ends, `.headerBlock.is-visible` → `opacity: 1` with `transition: opacity var(--dur-header) var(--ease-linear) var(--delay-header)` (observed 1.5s linear, 1s delay).
- **Contents:**
  1. `<a class="headerBlock__logo" href="#hero" aria-label="Immersive Garden, back to top">` containing `<span class="wordmark">` — `--font-serif` 20px, left. Copy `brand.wordmark`.
  2. `<button class="basicButton menuToggle" aria-expanded="false" aria-controls="menu">` — label `<span class="menuToggle__label">` copy `nav.menu` / `nav.close`, followed by `.wrapper__icon` 12×22 SVG (arrow when closed is NOT shown; the icon box shows the "x" only when open; closed state shows the label only). Right aligned.
- **Motion:** header fade-in; label swap on toggle (opacity crossfade 300ms).
- **Responsive:** unchanged at all widths (the wordmark is 20px everywhere).

### 3. Menu panel (`#menu`, `.menu`)

- **Purpose:** the five top-level links (observed route tree) in large serif.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--bg-elevated); color: var(--text-inverse)`; closed: `clip-path: inset(0 0 100% 0); visibility: hidden`; open (`.menu.is-open`): `clip-path: inset(0 0 0 0); visibility: visible`; `transition: clip-path var(--dur-menu) var(--ease-menu), visibility 0s linear var(--dur-menu)` (closed) / `visibility 0s` (open). Observed: `.headerBlock__menu { transition: all .4s cubic-bezier(.77,0,.175,1) }`; the clip-path reveal is (spec).
- **Grid placement:** `.gridWrapper` with `align-content: end; padding-bottom: var(--space-16)`; `<ul class="menu__list">` at `grid-column: 1 / span 8`; `.menu__meta` at `grid-column: 10 / span 3`, `align-self: end`.
- **Contents:** `<nav aria-label="Primary"><ul class="menu__list">` with five `<li><a class="menu__link">` — `--font-serif`, `--fs-display`, `--lh-tight`, `--text-inverse`; copy `nav.projects`, `nav.studio`, `nav.approach`, `nav.awards`, `nav.contact`. `.menu__meta` `<p>` `--font-sans` `--fs-body` `--text-muted-inverse`, copy `menu.meta`.
- **Motion:** links fade `opacity 0 → 1`, `translateY(0.4em) → 0`, 600ms `--ease-quart-out`, stagger 60ms, starting 200ms after open (spec).
- **Responsive (≤768):** list `grid-column: 1 / -1`; meta below list `grid-column: 1 / -1`, margin-top `var(--space-8)`.
- **Toggle access:** while `body.menu-open`, `#header` gets `z-index: calc(var(--z-menu) + 1)` and `.is-dark`, so the same `.menuToggle` closes the panel (spec).

### 4. Hero (`#hero`, `.hero`)

- **Purpose:** the single statement of what the studio does.
- **Box:** `min-height: 100svh` (fallback `100vh`); `display: grid` (it is a `.gridWrapper`); `align-content: end`; `padding-bottom: var(--space-hero-bottom)`; background transparent over `--bg-base`.
- **Grid placement:** `h1.hero__text1` `grid-column: 3 / span 8` at desktop, `text-align: center` (decision: v1 lists `left` as the component default but states that the homepage hero is a centered H1; this spec follows the homepage observation). `.hero__scroll` `grid-column: 1 / -1`, `text-align: center`, `margin-top: var(--space-10)`. Tablet (≤1170): H1 `grid-column: 2 / span 10`. Mobile (≤768): H1 `grid-column: 1 / -1`.
- **Contents:**
  1. `<h1 class="hero__text1" id="hero-title">` with four `<span class="line">` children (block), `--font-serif`, `--fs-display`, `--lh-tight`, `--text-primary`, centered. Copy `hero.l1`…`hero.l4` (12–14 words total; 4 lines at desktop).
  2. `<p class="hero__scroll">` — `--font-sans`, `--fs-body`, `--text-primary`; copy `hero.scroll`. Observed default `opacity:0` in the original until the loader's scroll-down hands over; the build shows it at `opacity: 1` after the hero reveal (spec).
- **Decoration:** none.
- **Motion:** `char-reveal` on the H1 starting when the loader hides; `.hero__scroll` fades in 600ms after the last char.
- **Responsive:** ≤768: H1 34px, 4 lines become 5–7 lines (natural wrap inside `.line` spans; spans stay `display:block`); padding-bottom 54px. 320px: H1 34px still, no overflow (`overflow-wrap: anywhere` is NOT used; longest word ≤ 11 characters guaranteed by copy deck).

### 5. Showreel (`#reel`, `.mediaBlock.mediaBlock--reel`)

- **Purpose:** the studio reel, the first moving image.
- **Box:** a `.gridWrapper` row; `padding-bottom: var(--space-section)`.
- **Grid placement:** `figure.mediaBlock.width__10.position__2` (desktop), `.width__12.position__1` (≤768).
- **Contents:** `<figure class="mediaBlock" data-cursor-label="cursor.play">` → `<div class="mediaBlock__media reel reel--1" style="aspect-ratio:16/9" role="img" aria-label="(copy a11y.reel)">` → `<span class="reel__grain">` (noise overlay). `<figcaption class="mediaBlock__caption">` below: left `--font-sans` `--fs-caption` `--text-primary` copy `reel.caption`, right `.mediaBlock__index` `--text-muted` copy `reel.index`; `display:flex; justify-content: space-between; margin-top: var(--space-2)`.
- **Decoration:** reel gradient `--reel-1` animated by `reel-drift`; grain overlay (see Substitution plan).
- **Motion:** `tile-fade` on enter; `reel-drift` runs only while intersecting.
- **Responsive:** see placement; caption unchanged.

### 6–7. Project blocks (`#project-1`, `#project-2`, `.projectBlock`)

- **Purpose:** each case study is three pieces: a landscape reel (16:9), a text-only card, and a portrait reel (3:4).
- **Box:** `section.projectBlock.gridWrapper`; `row-gap: var(--space-row)`; `margin-bottom: var(--space-section)`; attributes `data-name`, `data-category` (observed naming).
- **Grid placement (desktop; row 1 then row 2):**

| Block | Landscape tile | Text card | Portrait tile |
| --- | --- | --- | --- |
| `#project-1` | row 1, `.width__7.position__1` | row 1, `.width__3.position__10`, `.offsetY__center` | row 2, `.width__3.position__3`, `.offsetY__negative` |
| `#project-2` | row 1, `.width__6.position__6` | row 2, `.width__3.position__2`, `.offsetY__center` | row 1, `.width__4.position__1`, `.offsetY__positive` |
| `#project-3` | row 1, `.width__8.position__3` | row 2, `.width__3.position__9` | row 2, `.width__4.position__3`, `.offsetY__negative` |
| `#project-4` | row 1, `.width__6.position__1` | row 1, `.width__3.position__8`, `.offsetY__center` | row 2, `.width__3.position__10` |

  (Spans and starts are (spec) choices inside the observed class system; v1 records real placements `width__3 position__3` and `width__4 position__3` for portrait tiles, which this table reuses.)
- **Grid placement (tablet ≤1170):** portrait tiles `+1` span (e.g. `.width__3` → span 4); others unchanged.
- **Grid placement (mobile ≤768):** every child `grid-row: auto`; landscape `grid-column: 1 / -1`; text card `grid-column: 1 / -1`; portrait `grid-column: 4 / -1` in odd projects and `1 / span 9` in even projects; DOM order = visual order: landscape, text card, portrait. All `.offsetY__*` margins become `0`.
- **Contents (each block):**
  1. `figure.mediaBlock.mediaBlock--landscape` → `.mediaBlock__media.reel.reel--N` `aspect-ratio: 16 / 9`, `role="img"` + `aria-label` from copy `pN.alt1`; `figcaption.mediaBlock__caption` with `.mediaBlock__name` (copy `pN.name`) left and `.mediaBlock__index` (copy `pN.index`, e.g. "01") right; caption `--font-sans` `--fs-caption`; name `--text-primary`, index `--text-muted`.
  2. `article.mediaBlock.textOnly` → `<p class="textOnly__type">` `--font-sans` `--fs-body` `--text-muted` (copy `pN.type`); `<h2 class="textOnly__title">` `--font-serif` `--fs-section` `--lh-section` `--text-primary`, margin-top `var(--space-3)` (copy `pN.title`); `<p class="textOnly__specs">` `--font-sans` `--fs-body` `--text-secondary`, margin-top `var(--space-4)` (copy `pN.specs`, comma separated); `<a class="basicButton textOnly__link" href="#">` copy `pN.cta`, margin-top `var(--space-4)`. Left aligned.
  3. `figure.mediaBlock.mediaBlock--portrait` → `.mediaBlock__media.reel.reel--M` `aspect-ratio: 3 / 4`, `role="img"`, `aria-label` copy `pN.alt2`; no caption.
- **Whole-tile link:** each `figure` wraps its media in `<a class="mediaBlock__link" href="#" aria-label="(pN.name), case study">`; on hover the custom cursor label shows `cursor.view`. Observed as `.text__mobileLink` (full-bleed link on touch); the build uses one link for all input types.
- **Decoration:** grain overlay on every reel; nothing else.
- **Motion:** `tile-fade` on each figure and card independently; `reel-drift` on each reel while intersecting.
- **Responsive:** see placements. At 320px, landscape tile height = (320 − 32) × 9 / 16 = 162px.

### 8. Text block — approach (`#approach`, `.textBlock.align--center`)

- **Purpose:** one centered statement about method.
- **Box:** `min-height: 100svh`; `display: grid; place-content: center`; `padding-block: var(--space-section)`; it is a `.gridWrapper`.
- **Grid placement:** `.textBlock__inner` `grid-column: 3 / span 8` (desktop), `2 / span 10` (≤1170), `1 / -1` (≤768); `text-align: center`.
- **Contents:**
  1. `<p class="textBlock__text textBlock__text--1">` — eyebrow, `--font-serif`, `--fs-label`, `--lh-label`, `--text-primary`; copy `approach.label`.
  2. `<h2 class="textBlock__text textBlock__text--2">` — 3 or 4 `<span class="line">` (block), `--font-serif`, `--fs-display`, `--lh-tight`, `--text-primary`, margin-top `var(--space-6)`; copy `approach.l1`…`approach.l4`.
- **Decoration:** none.
- **Motion:** eyebrow `fade-up` (opacity 0→1, 16px→0, 800ms `--ease-io`) at IO threshold 0.4; statement `char-reveal` at threshold 0.4.
- **Responsive:** ≤768 statement 34px, eyebrow 20px; padding-block 64px; ≤432 48px.

### 9–10. Project blocks (`#project-3`, `#project-4`)

Same structure as 6–7 with the placements in the table above and reels `--reel-6`…`--reel-9`.

### 11. Text block — purpose (`#purpose`, `.textBlock.align--center`)

Identical to #approach; copy keys `purpose.label`, `purpose.l1`…`purpose.l3`.

### 12. Footer (`#footer`, `footer.footer.darkBg`)

- **Purpose:** project directory CTA + contact.
- **Box:** `position: relative; background: var(--bg-dark); color: var(--text-inverse)`; two child panels each `min-height: 100dvh` (fallback `100vh`). Child `canvas.footer__webgl` `position:absolute; inset:0; width:100%; height:100%; z-index: var(--z-canvas); pointer-events:none` (2D canvas stand-in; see Behavior "Footer field"). Panels have `position: relative; z-index: var(--z-content)`.
- **Panel A — `#footer-projects` (`.footer__projects`):** `display: grid; place-items: center`; contains `<a class="underlinedButton underlinedButton--largeFooterBg" href="#" data-after="(36)">` with `.underlinedButton__text` (copy `footer.cta`) and `.underlinedButton__line`. Type `--font-serif` `--fs-display` `--lh-tight` `--text-inverse`. The count comes from `data-after` via `::after` (`--fs-count`, `position:absolute; top:10%; left:107%`, observed). Centered horizontally and vertically.
- **Panel B — `#footer-contact` (`.footer__contacts`):** a `.gridWrapper` with `grid-template-rows: 1fr auto auto`; `min-height: 100dvh`; `padding-block: var(--space-4)`; `row-gap: var(--space-4)`.
  - Row 1: `<a class="footer__email" href="mailto:hello@studio.example">` `grid-column: 1 / -1; align-self: center; justify-self: center`; `--font-serif` `--fs-display` `--lh-tight` `--text-inverse`; copy `footer.email`. Above it `<p class="footer__kicker">` `--font-sans` `--fs-body` `--text-muted-inverse`, centered, margin-bottom `var(--space-4)`; copy `footer.kicker`.
  - Row 2 (bottom edge), three areas:
    - `.footer__newsletterWrap` `grid-column: 1 / span 3`, left, containing `.footer__newsletterOpen` `<button class="basicButton basicButton--inverse">`; copy `footer.newsletter`. Opens `.footer__newsletter` form in place (Behavior "Newsletter").
    - `<address class="footer__address">` `grid-column: 5 / span 4`, `text-align: center`, `--font-sans` `--fs-body` `--lh-label` `--text-muted-inverse`, `font-style: normal`; copy `footer.address1`, `footer.address2` on two lines.
    - `<ul class="footer__networks">` `grid-column: 10 / span 3`, `display:flex; justify-content:flex-end; gap: var(--space-6)`; three `.basicButton.basicButton--inverse` links copy `social.x`, `social.ig`, `social.li`.
  - Row 3, `grid-column: 1 / -1`, `<p class="footer__legal">` `--fs-caption` `--text-muted-inverse`, left: copy `footer.legal`, margin-top `var(--space-4)`.
- **Decoration:** footer field canvas (dots), nothing else.
- **Motion:** panel A text `fade-up` at threshold 0.4; underline hover; footer field animation; dark-mode handoff for cursor/sound/scroll cursor.
- **Responsive (≤768):** panel B row 2 stacks: newsletter, address (left aligned), networks (left aligned, `justify-content: flex-start`), each `grid-column: 1 / -1`, gap `var(--space-6)`. Email size 34px; at 320px the email `hello@studio.example` at 34px Tinos is ≈ 300px wide — the build MUST set `font-size: min(34px, 9.4vw)` on `.footer__email` at ≤432 so it fits 288px.

### 13. Fixed projects button (`.projectsBttn`)

- **Purpose:** always-available jump to the project list.
- **Box:** `position: fixed; left: 50%; bottom: var(--space-4); transform: translateX(-50%); z-index: var(--z-fixed)` (spec position); `display:flex; align-items:center; gap: var(--space-2)`.
- **Contents:** `<a class="projectsBttn" href="#project-1">` → `<span class="projectsBttn__label">` `--font-sans` `--fs-body` `--text-primary` copy `fixed.projects` + `<span class="wrapper__icon">` 25×45 box (rendered 12×22) with the down-arrow SVG.
- **States:** `.is-hidden` → `opacity: 0; visibility: hidden; transition: opacity var(--dur-header) linear, visibility 0s linear 500ms` (observed 1.5s linear, `visibility` after 0.5s). Hidden while the loader runs and while `#footer` intersects ≥ 10 %.
- **Responsive:** unchanged; on ≤768 `bottom: var(--space-3)`.

### 14. Sound toggle (`.sound`)

- **Purpose:** opt-in ambient sound (visual only in the build; no audio file).
- **Box:** `position: fixed; right: var(--space-4); bottom: var(--space-4); z-index: var(--z-fixed)`; `width: 60px; height: 60px` (observed canvas size); `display:grid; place-items:center`.
- **Contents:** `<button class="sound sound--muted" aria-pressed="false" aria-label="(copy sound.aria)">` → `<canvas class="sound__circles" width="120" height="120">` (CSS 60×60, DPR 2) + `<span class="sound__dot">` (8px dot, spec; observed `.dot__child` within a 30px box) + `<span class="sound__labels">` with `.sound__label--off` / `.sound__label--on` stacked, `--fs-caption`, absolutely positioned left of the button (`right: 68px; top: 50%; transform: translateY(-50%)`).
- **Responsive:** on ≤768 `width/height: 44px`, canvas CSS 44×44.

### 15. Scroll cursor (`.scrollCursor`)

- **Purpose:** scroll progress + scroll speed indicator.
- **Box:** `position: fixed; right: var(--space-4); top: 50%; transform: translateY(-50%); width: 30px; height: 120px; z-index: var(--z-scroll); pointer-events: none` (position spec; 30px container observed).
- **Contents:** `.dots__default` with three `.dot` (3×3px, `--radius-round`, `background: var(--cursor-color)`, stacked 6px apart, centered horizontally); `.dots__fast` with 40 `.dot` (spec count; observed 120) at `--accent-fast`, laid out in a 2-column × 20-row lattice inside the 120px track (`top = row × 6px`, `left = 11px or 16px`), `opacity: 0`.
- **Hidden:** under the touch query and under reduced motion (shows the 3 default dots only, static at their progress position).

### 16. Custom cursor (`.cursor`)

- **Purpose:** two-dot trailing pointer with contextual label.
- **Box:** `position: fixed; top: 0; left: 0; z-index: var(--z-cursor); pointer-events: none`; children `.cursor__follow` and `.cursor__ease` each `5px × 5px`, `--radius-round`, `background: var(--cursor-color)`, `position: absolute; top: 0; left: 0; margin: -2.5px 0 0 -2.5px`; `.cursor__text` `position:absolute; left: 35px; top: 15px` (observed offsets from the follow dot), `--font-sans` `--fs-caption`, `color: var(--cursor-color)`, `white-space: nowrap`.
- **States:** `.cursor.is-hidden` → `opacity: 0`; `.cursor.isLowOpacity` → `opacity: 0.3`; `.cursor.isDark` → `--cursor-color: #E8E8E8`; transition `opacity var(--dur-color) var(--ease-io)` (observed 0.5s).
- **Enabled only** when `matchMedia('(hover: hover) and (pointer: fine)').matches`; then `html.has-cursor * { cursor: none; }` except form inputs (keep `cursor: text` on `input`).

#### DOM skeleton

```html
<body class="lockScroll">
  <a class="skipLink" href="#main"></a>
  <div class="introLoader" id="intro" aria-hidden="true">
    <div class="introLoader__bg"></div>
    <div class="introLoader__wrapper gridWrapper">
      <div class="introLoader__logo"><span class="wordmark"></span></div>
      <div class="introLoader__progressWrapper">
        <p class="introLoader__progress"><span class="introLoader__count"></span>%</p>
        <span class="introLoader__line"><span class="introLoader__lineFill"></span></span>
      </div>
      <p class="introLoader__baseline"></p>
      <p class="introLoader__scrollDown"></p>
    </div>
  </div>
  <header class="headerBlock" id="header">
    <a class="headerBlock__logo" href="#hero"><span class="wordmark"></span></a>
    <button class="basicButton menuToggle" aria-expanded="false" aria-controls="menu">
      <span class="menuToggle__label"></span>
      <span class="wrapper__icon" aria-hidden="true"><svg viewBox="0 0 25 45"></svg></span>
    </button>
  </header>
  <div class="menu" id="menu" inert>
    <div class="gridWrapper">
      <nav aria-label="Primary"><ul class="menu__list"><li><a class="menu__link" href="#"></a></li>×5</ul></nav>
      <p class="menu__meta"></p>
    </div>
  </div>
  <main id="main" tabindex="-1">
    <section class="hero gridWrapper" id="hero" aria-labelledby="hero-title">
      <h1 class="hero__text1" id="hero-title"><span class="line"></span>×4</h1>
      <p class="hero__scroll"></p>
    </section>
    <section class="gridWrapper reelSection" id="reel" aria-label="">
      <figure class="mediaBlock mediaBlock--reel width__10 position__2">
        <a class="mediaBlock__link" href="#"><div class="mediaBlock__media reel reel--1" role="img"><span class="reel__grain"></span></div></a>
        <figcaption class="mediaBlock__caption"><span class="mediaBlock__name"></span><span class="mediaBlock__index"></span></figcaption>
      </figure>
    </section>
    <section class="projectBlock gridWrapper" id="project-1" aria-labelledby="p1-title" data-name="" data-category="">
      <figure class="mediaBlock mediaBlock--landscape width__7 position__1">…</figure>
      <article class="mediaBlock textOnly width__3 position__10 offsetY__center">
        <p class="textOnly__type"></p><h2 class="textOnly__title" id="p1-title"></h2>
        <p class="textOnly__specs"></p><a class="basicButton textOnly__link" href="#"></a>
      </article>
      <figure class="mediaBlock mediaBlock--portrait width__3 position__3 offsetY__negative">…</figure>
    </section>
    <section class="projectBlock gridWrapper" id="project-2">…</section>
    <section class="textBlock align--center gridWrapper" id="approach" aria-labelledby="approach-title">
      <div class="textBlock__inner">
        <p class="textBlock__text textBlock__text--1"></p>
        <h2 class="textBlock__text textBlock__text--2" id="approach-title"><span class="line"></span>×4</h2>
      </div>
    </section>
    <section class="projectBlock gridWrapper" id="project-3">…</section>
    <section class="projectBlock gridWrapper" id="project-4">…</section>
    <section class="textBlock align--center gridWrapper" id="purpose">…</section>
  </main>
  <footer class="footer darkBg" id="footer">
    <canvas class="footer__webgl" aria-hidden="true"></canvas>
    <div class="footer__projects" id="footer-projects">
      <a class="underlinedButton underlinedButton--largeFooterBg" href="#" data-after="(36)">
        <span class="underlinedButton__text"></span><span class="underlinedButton__line" aria-hidden="true"></span>
      </a>
    </div>
    <div class="footer__contacts gridWrapper" id="footer-contact">
      <div class="footer__emailWrap"><p class="footer__kicker"></p><a class="footer__email" href="mailto:hello@studio.example"></a></div>
      <div class="footer__newsletterWrap">
        <button class="basicButton basicButton--inverse footer__newsletterOpen" aria-expanded="false" aria-controls="newsletter"></button>
        <form class="footer__newsletter" id="newsletter" hidden>
          <label class="visually-hidden" for="nl-email"></label>
          <input id="nl-email" type="email" name="email" autocomplete="email" required>
          <button class="basicButton basicButton--inverse" type="submit"></button>
          <p class="footer__newsletterStatus" role="status" aria-live="polite"></p>
        </form>
      </div>
      <address class="footer__address"></address>
      <ul class="footer__networks"><li><a class="basicButton basicButton--inverse" href="#"></a></li>×3</ul>
      <p class="footer__legal"></p>
    </div>
  </footer>
  <a class="projectsBttn" href="#project-1"><span class="projectsBttn__label"></span><span class="wrapper__icon" aria-hidden="true"><svg></svg></span></a>
  <button class="sound sound--muted" aria-pressed="false"><canvas class="sound__circles"></canvas><span class="sound__dot"></span><span class="sound__labels" aria-hidden="true"><span class="sound__label sound__label--off"></span><span class="sound__label sound__label--on"></span></span></button>
  <div class="scrollCursor" aria-hidden="true"><div class="dots__default"></div><div class="dots__fast"></div></div>
  <div class="cursor is-hidden" aria-hidden="true"><span class="cursor__ease"></span><span class="cursor__follow"></span><span class="cursor__text"></span></div>
</body>
```

---

## Components

### Wordmark (`.wordmark`)

- **Purpose:** studio name as live text; stand-in for the 170×22 SVG wordmark.
- **Anatomy:** `<span class="wordmark">Immersive Garden</span>`.
- **Sizes:** `--fs-wordmark` 20px, `line-height: 1`, `letter-spacing: 0.01em`, `white-space: nowrap`; rendered width ≈ 160px in Tinos (close to the observed 170px SVG).
- **Tokens:** `--font-serif`, color inherits (`--text-primary` in header, `--text-inverse` in loader).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | none | — |
| Hover (as header link) | none | inherit, `opacity: .6` | none | none | `opacity var(--dur-btn) var(--ease-btn)` |
| Focus-visible | none | inherit | `outline: 1px solid currentColor; outline-offset: 4px` | none | none |
| Active / pressed | none | `opacity: .6` | none | none | same |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Basic button (`.basicButton`)

- **Purpose:** every small utility control: menu toggle, card CTA, socials, newsletter.
- **Anatomy:** `<a>` or `<button class="basicButton">` with text only (optionally `.wrapper__icon`). Observed: 14px Helvetica, `padding: 20px` with `margin: -20px` so the hit area grows without moving the text; no background, no border.
- **Sizes:** `font: 400 var(--fs-body)/var(--lh-tight) var(--font-sans)`; `padding: var(--space-5)`; `margin: calc(var(--space-5) * -1)`; minimum hit area therefore ≥ 54×54px at 14px.
- **Variants:** `.basicButton--inverse` (color `--text-inverse`); `.is-selected` (current).
- **Reset:** `background: none; border: 0; border-radius: var(--radius-none); color: inherit; cursor: pointer; text-decoration: none`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-primary` (or `--text-inverse`) at `opacity: 1` | none | none | `opacity var(--dur-btn) var(--ease-btn), color var(--dur-btn) var(--ease-btn)` |
| Hover | transparent | same color, `opacity: 0.6` | none | none | same |
| Focus-visible | transparent | `opacity: 1` | `outline: 1px solid currentColor; outline-offset: -12px` (sits 8px outside the text because of the 20px padding) | none | none |
| Active / pressed | transparent | `opacity: 0.6` | none | none | same |
| Disabled / current | transparent | `opacity: 0.6` (`.is-selected`, `aria-current="page"`); disabled `opacity: 0.3; pointer-events: none` | none | none | none |

### Underlined button (`.underlinedButton`)

- **Purpose:** the large footer CTA with a hairline underline and a superscript count.
- **Anatomy:**

```html
<a class="underlinedButton underlinedButton--largeFooterBg" href="#" data-after="(36)">
  <span class="underlinedButton__text">View all work</span>
  <span class="underlinedButton__line" aria-hidden="true"></span>
</a>
```

- **Sizes:** `position: relative; display: inline-block; padding-bottom: 0.12em`; text `--fs-display` serif; `.underlinedButton__line` `position:absolute; left:0; right:0; bottom:0; height:1px; background: currentColor; transform-origin: right center; transform: scaleX(1)`.
- **Count:** `.underlinedButton::after { content: attr(data-after); position:absolute; top:10%; left:107%; font-size: var(--fs-count); line-height:1; }` (observed `top:10%; left:107%`, 1.111vw).
- **Line behavior:** observed `transition: transform 0s` (snap). Build: on hover the line goes to `scaleX(0)` from `right center` with `transition: transform 600ms var(--ease-quart-out)`; on mouse leave it returns with `transform-origin: left center` (spec, so it "draws back in" left→right). Under reduced motion: 0s.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-inverse` | line 1px `currentColor` | line `scaleX(1)` | — |
| Hover | transparent | `--text-inverse` | line | line `scaleX(0)`, origin `right center` | `transform 600ms var(--ease-quart-out)` |
| Focus-visible | transparent | `--text-inverse` | `outline: 1px solid var(--border-inverse); outline-offset: 8px` | line `scaleX(0)` (same as hover) | same |
| Active / pressed | transparent | `opacity: 0.6` | line | line `scaleX(0)` | `opacity var(--dur-btn) var(--ease-btn)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Media block (`.mediaBlock`)

- **Purpose:** one tile of the mosaic: a reel (stand-in video) with optional caption, or a text-only card.
- **Anatomy:** `figure.mediaBlock` → `a.mediaBlock__link` → `div.mediaBlock__media.reel.reel--N[role=img]` → `span.reel__grain`; `figcaption.mediaBlock__caption` → `span.mediaBlock__name` + `span.mediaBlock__index`.
- **Sizes:** width from `.width__N`; height from `aspect-ratio` (`16 / 9` landscape/reel, `3 / 4` portrait); `overflow: hidden`; radius `--radius-none`; background starts at `--bg-subtle` then the reel gradient.
- **Reveal:** `.mediaBlock { opacity: 0; transition: opacity var(--dur-tile) var(--ease-tile); }` → `.mediaBlock.is-visible { opacity: 1; }` (observed 1.9s ease-in-out). No transform on reveal.
- **Hover (fine pointer):** media inner `transform: scale(1.03)` over 1200ms `--ease-quart-out` (spec, subtle; the original's WebGL hover is not documented); caption unchanged; cursor label = `cursor.view`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | reel gradient | caption `--text-primary` / `--text-muted` | none | `.reel` `scale(1)` | `transform 1200ms var(--ease-quart-out)` |
| Hover | reel gradient | same | none | `.reel` `scale(1.03)` | same |
| Focus-visible | reel gradient | same | `outline: 1px solid var(--text-primary); outline-offset: 4px` on `.mediaBlock__link` | `scale(1.03)` | same |
| Active / pressed | reel gradient | same | none | `scale(1.01)` | 150ms |
| Disabled / current | `--bg-subtle` (before reveal) | — | none | none | `opacity var(--dur-tile) var(--ease-tile)` |

### Text-only card (`.mediaBlock.textOnly`)

- **Purpose:** the project's name, category, disciplines and a link; observed "noMedia" card in every project block.
- **Anatomy:** `article.mediaBlock.textOnly` → `p.textOnly__type`, `h2.textOnly__title`, `p.textOnly__specs`, `a.basicButton.textOnly__link`.
- **Sizes:** no background, no padding; type per Blueprint; max line length bound by its column span (3 columns ≈ 340px at 1440).
- **States:** inherits `.mediaBlock` reveal; link follows `.basicButton`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | title `--text-primary`, specs `--text-secondary`, type `--text-muted` | none | none | reveal only |
| Hover | transparent | link `opacity: .6` | none | none | `--dur-btn` |
| Focus-visible | transparent | link per `.basicButton` | per `.basicButton` | none | none |
| Active / pressed | transparent | link `opacity: .6` | none | none | `--dur-btn` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Text block (`.textBlock`)

- **Purpose:** full-viewport centered statement with an eyebrow.
- **Anatomy:** `section.textBlock.align--center.gridWrapper` → `div.textBlock__inner` → `p.textBlock__text--1` + `h2.textBlock__text--2` → `span.line` × 3–4 → (JS) `span.char` × n.
- **Sizes:** see Blueprint 8.
- **States:** pre-reveal chars `opacity: 0; transform: translateY(0.4em)`; revealed `opacity: 1; transform: none`. No hover.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (pre-reveal) | transparent | chars `opacity: 0` | none | `translateY(0.4em)` | — |
| Revealed | transparent | `--text-primary`, `opacity: 1` | none | none | `opacity var(--dur-char) var(--ease-io), transform var(--dur-char) var(--ease-quart-out)`, delay `i × var(--stagger-char)` |
| Focus-visible | n/a | n/a | n/a | n/a | n/a |
| Active / pressed | n/a | n/a | n/a | n/a | n/a |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

Markup after JS split:

```html
<span class="line" aria-hidden="true"><span class="char" style="--i:0">S</span><span class="char" style="--i:1">t</span>…</span>
<span class="visually-hidden">Full sentence for screen readers.</span>
```

The h2 keeps its accessible text in a `.visually-hidden` span; the split lines get `aria-hidden="true"`.

### Projects button (`.projectsBttn`)

- **Purpose:** fixed "all projects" shortcut with an icon box.
- **Anatomy:** `a.projectsBttn` → `span.projectsBttn__label` + `span.wrapper__icon > svg` (observed 25×45 box with `top: calc(-22.5px + .5em)`; build renders the SVG at 12×22 inside a 25×45 box `position: relative; top: calc(-22.5px + 0.5em)` — keep this exact offset).
- **Sizes:** label `--fs-body`; total height 45px; gap `var(--space-2)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-primary` | none | icon `translateY(0)` | `opacity var(--dur-btn) var(--ease-btn)` |
| Hover | transparent | `opacity: 0.6` | none | icon `translateY(4px)` | `transform var(--dur-btn) var(--ease-btn)` |
| Focus-visible | transparent | `--text-primary` | `outline: 1px solid var(--text-primary); outline-offset: 6px` | none | none |
| Active / pressed | transparent | `opacity: 0.6` | none | icon `translateY(6px)` | same |
| Disabled / current | `.is-hidden`: `opacity: 0; visibility: hidden` | — | — | — | `opacity var(--dur-header) linear, visibility 0s linear 500ms` |

### Sound toggle (`.sound`)

- **Purpose:** on/off control drawn as pulsing concentric circles.
- **Anatomy:** see Blueprint 14. Labels: observed both labels sit in the same spot with the inactive one at `opacity: 0`.
- **Sizes:** 60×60 (≤768: 44×44); dot 8px; canvas DPR-scaled.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (`.sound--muted`, `aria-pressed="false"`) | transparent | label "Off" `opacity: 1`, "On" `opacity: 0` | canvas: 1 static ring, radius 14px, 1px `--sound-color` at alpha .5 | none | `opacity var(--dur-color) var(--ease-std)` |
| Hover | transparent | labels unchanged; cursor label `cursor.sound` | ring alpha 1 | none | same |
| Focus-visible | transparent | — | `outline: 1px solid var(--sound-color); outline-offset: 2px` | none | none |
| Active / pressed (`aria-pressed="true"`) | transparent | "On" `opacity: 1`, "Off" `opacity: 0` | canvas: 3 expanding rings (see Behavior) | none | same |
| Disabled / current | `.sound--dark-bg` flips `--sound-color` to `#E8E8E8` | — | — | — | `background var(--dur-color) ease` (observed 0.5s on `.dot__child`) |

### Menu toggle (`.menuToggle`)

- **Purpose:** opens/closes `#menu`.
- **Anatomy:** `.basicButton.menuToggle` → `.menuToggle__label` (text swaps `nav.menu` ↔ `nav.close`) + `.wrapper__icon` (x SVG, `opacity: 0` when closed, `1` when open).
- **States:** as `.basicButton`, plus `[aria-expanded="true"]` → label `nav.close`, icon visible, color `--text-inverse`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-primary` | none | none | `opacity var(--dur-btn) var(--ease-btn)` |
| Hover | transparent | `opacity: .6` | none | none | same |
| Focus-visible | transparent | full opacity | `outline: 1px solid currentColor; outline-offset: -12px` | none | none |
| Active / pressed | transparent | `opacity: .6` | none | none | same |
| Disabled / current (`aria-expanded="true"`) | transparent | `--text-inverse`, label `nav.close` | none | icon `rotate(0)` from `rotate(-45deg)` | `transform var(--dur-menu) var(--ease-menu)` |

### Newsletter form (`.footer__newsletter`)

- **Purpose:** single email field; observed as the only input on the homepage.
- **Anatomy:** `form` → visually hidden `label` → `input[type=email]` → submit `.basicButton--inverse` → `p.footer__newsletterStatus[role=status]`.
- **Sizes:** `display:flex; align-items: baseline; gap: var(--space-4)`; input `width: min(280px, 100%)`, `background: transparent; border: 0; border-bottom: var(--hairline-inverse); border-radius: var(--radius-none); color: var(--text-inverse); font: 400 var(--fs-body)/1.4 var(--font-sans); padding: var(--space-2) 0`; placeholder color `--text-muted-inverse`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-inverse` | bottom 1px `--border-inverse` at full opacity | none | `border-color var(--dur-color) var(--ease-std)` |
| Hover | transparent | same | bottom 1px `--border-inverse` | none | same |
| Focus-visible | transparent | same | `outline: 1px solid var(--border-inverse); outline-offset: 4px` | none | none |
| Active / pressed (submitting) | transparent | submit `opacity: .6` | — | none | `--dur-btn` |
| Disabled / current (invalid) | transparent | status text `--text-inverse` with message `footer.nlInvalid` | bottom border dashed (`1px dashed var(--border-inverse)`) | none | none |

### Custom cursor (`.cursor`) and scroll cursor (`.scrollCursor`)

Described in Blueprint 15–16 and Behavior. States tables:

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | dots `--cursor-color` | label empty | none | follow at pointer, ease lerped | `opacity var(--dur-color) var(--ease-io)` |
| Hover (over `[data-cursor-label]`) | same | label = target's copy | none | same | label `opacity 0→1` 200ms |
| Focus-visible | n/a (pointer only) | — | — | — | — |
| Active / pressed (mousedown) | same | same | none | `.cursor__ease` `scale(2)` (spec) | 200ms `--ease-btn` |
| Disabled / current (`.is-hidden` / `.isLowOpacity` / `.isDark`) | opacity 0 / 0.3 / color `#E8E8E8` | — | — | — | `opacity var(--dur-color) var(--ease-io)` |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Nuxt | 3.10.3 | `globalName:"nuxt",versions:{nuxt:"3.10.3"}` in `entry.nmlBdY4S.js`; `<div id="__nuxt">`; `data-v-XXXX` attributes | App router, SSR/SSG, page transitions. |
| Vue | 3.x | `vueApp.version` exposed via Nuxt | Composition API. |
| Vite | bundled | Chunk naming `entry.XXXX.js`, `default.XXXX.js` | Content-hashed filenames. |
| Three.js | r151 | `<canvas data-engine="three.js r151">`; `REVISION="151"` | Home canvas (renders tiles/title), footer canvas, loader texture. |
| THREE.GLTFLoader | r151 | 17 refs in `Preloader.CCgyJU7b.js` | Loads two `.glb` case assets. |
| THREE.KTX2Loader | r151 | 7 refs in `Preloader.CCgyJU7b.js` | Basis textures. |
| THREE.DRACOLoader | r151 | 3 refs in `Preloader.CCgyJU7b.js` | Mesh compression. |
| THREE.EXRLoader | r151 | 2 refs in `Preloader.CCgyJU7b.js` | HDR env maps. |
| GSAP | 3.12.5 | `gsap$1.version="3.12.5"` in `entry.nmlBdY4S.js` | All timelines (intro, transitions, per-letter text, scroll cursor). No ScrollTrigger. |
| Lottie Web | 5.12.2 | `lottie.version="5.12.2"` | Projects-button arrow/"x" mark. |
| Lenis | 1.x | `Lenis` class in `entry.nmlBdY4S.js` | Smooth scroll `lerp: .05` desktop, `1` mobile, `syncTouch: true`; emits `scrollSmooth`. Adds `lenis-*` classes. |
| Tweakpane | 3.1.10 | banner in `entry.nmlBdY4S.js` | Dev-only. |
| Firebase (compat) | 10.8.0 | `@firebase/…`, `version$2="10.8.0"` | Newsletter backend. |
| `cremap`, `mergeDeep`, `proto.mddEFhu4.js`, `asyncData` | local | imports in `HomePage`, `HeroBlock`, `Preloader` | Small helpers. |

Not present: Tailwind, Bootstrap, jQuery, GSAP ScrollTrigger. Scroll work is Lenis events + IntersectionObserver + ResizeObserver.

**Build allowances**

- The sample MUST be written in vanilla JS (one IIFE, ES2017, no modules). No library is required, and the build SHOULD load none.
- The build MUST NOT load Three.js, Lenis, Lottie, GSAP ScrollTrigger, Firebase or Tweakpane. The cheap v1 build loaded Three.js from jsdelivr plus GSAP ScrollTrigger and Lenis; v2 drops all of them.
- Optional: GSAP core only, from `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` with `defer`, used ONLY if the builder prefers it for the loader timeline. If `window.gsap` is undefined, the script MUST fall back to the Web Animations API (`element.animate`) implementation given in Behavior; the page MUST render fully and log nothing to the console.
- Smooth scroll: native. Set `html { scroll-behavior: smooth; }` only when reduced motion is not requested. Do not emulate Lenis.
- Web APIs used: `IntersectionObserver`, `requestAnimationFrame`, `matchMedia`, `ResizeObserver` (optional), `CanvasRenderingContext2D`. Guard each with a feature check.

---

## Animations (Catalog)

### CSS @keyframes

The original has **zero** `@keyframes` rules (all motion is GSAP/Three/Lenis/Lottie). Observed CSS transitions are listed first; the keyframes after them are written for the build and marked (spec).

Observed transitions (keep values):

| Selector | Property | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `.introLoader__wrapper` | `opacity` | 300ms (hidden) / 600ms (default) | `--ease-io` | `.introLoader.hidden` |
| `.cursor` | `opacity` | 500ms | `--ease-io` | `.is-hidden` / `.isLowOpacity` |
| `.sound__dot` | `background` | 500ms | `ease` | `--sound-color` flip |
| `.footer__projects` | `opacity` | 500ms | `ease` | `.hidden` |
| `.footer__email > *` | `opacity, color` | 500ms | `ease` | hover |
| `.basicButton` | `opacity, color` | 300ms | `--ease-btn` | hover/active |
| `.headerBlock` | `opacity` | 1500ms, delay 1000ms | `linear` | after loader |
| `.headerBlock__menu` (build `.menu`) | `all` → `clip-path` | 400ms | `--ease-menu` | open/close |
| `.projectsBttnWrapper` | `opacity` | 1500ms | `linear` | `.is-hidden` |
| `.mediaBlock` | `opacity` | 1900ms | `ease-in-out` | enter |
| `.scrollCursor .dot` | `opacity` | 250ms | `ease` | `--active` |
| `.scrollCursor .dot--active` | `opacity` | 1000ms | `ease` | velocity |
| `.underlinedButton__line` | `transform` | 0s observed → 600ms (spec) | `--ease-quart-out` | hover |
| Page (Nuxt) | `opacity` | 700ms | `--ease-io` | route change (N/A in sample) |

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `ig-reel-drift` | `style.css` (spec) | `--dur-reel` 14s, infinite alternate | `linear` | `.reel.is-playing` (in view) |
| `ig-grain` | `style.css` (spec) | 800ms, infinite | `steps(4)` | always on `.reel__grain` while parent `.is-playing` |
| `ig-fade-up` | `style.css` (spec) | 800ms | `--ease-io` | `.is-visible` on eyebrows and footer CTA |
| `ig-scroll-hint` | `style.css` (spec) | 2400ms, infinite | `--ease-io` | `.hero__scroll::after` line after hero reveal |

```css
/* (spec) reel stand-in: the gradient drifts like a slow camera move */
@keyframes ig-reel-drift {
  0%   { background-position: 0% 30%;   transform: scale(1.06) translate3d(-1.5%, 0, 0); }
  50%  { background-position: 60% 60%;  transform: scale(1.10) translate3d(0, -1%, 0); }
  100% { background-position: 100% 40%; transform: scale(1.06) translate3d(1.5%, 0.5%, 0); }
}

/* (spec) film grain: a noise tile jumps between four offsets */
@keyframes ig-grain {
  0%   { transform: translate3d(0, 0, 0); }
  25%  { transform: translate3d(-8%, 4%, 0); }
  50%  { transform: translate3d(6%, -6%, 0); }
  75%  { transform: translate3d(-4%, 8%, 0); }
  100% { transform: translate3d(0, 0, 0); }
}

/* (spec) eyebrow / CTA reveal */
@keyframes ig-fade-up {
  from { opacity: 0; transform: translate3d(0, 16px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

/* (spec) 1px vertical line under "scroll" label */
@keyframes ig-scroll-hint {
  0%   { transform: scaleY(0); transform-origin: top center; }
  45%  { transform: scaleY(1); transform-origin: top center; }
  55%  { transform: scaleY(1); transform-origin: bottom center; }
  100% { transform: scaleY(0); transform-origin: bottom center; }
}
```

Reel element CSS that uses `ig-reel-drift`:

```css
.reel { position: relative; overflow: hidden; background: var(--bg-subtle); }
.reel::before {               /* the moving "footage" */
  content: ""; position: absolute; inset: -6%;
  background-image: var(--reel); background-size: 180% 180%;
  animation: ig-reel-drift var(--dur-reel) linear infinite alternate;
  animation-play-state: paused;
}
.reel.is-playing::before { animation-play-state: running; }
.reel--1 { --reel: var(--reel-1); } /* … through .reel--9 */
.reel__grain {
  position: absolute; inset: -20%; opacity: 0.12; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  animation: ig-grain 800ms steps(4) infinite; animation-play-state: paused;
}
.reel.is-playing .reel__grain { animation-play-state: running; }
```

Each `.reel--N` also gets a different `animation-delay` (`-N × 1.7s`, spec) so tiles do not move in sync.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP (observed) → WAAPI/rAF (build) | `loader-timeline` | `DOMContentLoaded` | Observed: progress line 3.5s `quart.inOut`; logo mask `x:-66% → 0` 2.5s `quart.out`; wrapper fade 1.2s `sine.inOut`. Build shortens the count to 2400ms (spec). |
| GSAP → CSS transitions | `char-reveal` | hero: loader end; text blocks: IO 0.4 | Observed per-letter opacity stagger; build adds 0.4em rise (spec). |
| GSAP → rAF | `scroll-cursor` | `scroll` + rAF | 3 dots ride `scrollPct × 50px`; fast field fades in on high velocity (mix 0→1 over 1s `power1.inOut`). |
| rAF | `cursor-follow` | `pointermove` | follow dot snaps; ease dot lerps (factor 0.15, spec). |
| Three.js (observed) → Canvas 2D (build) | `footer-field` | footer in view | Stand-in drifting dot field. |
| Canvas 2D | `sound-rings` | sound on | 3 expanding rings, 1800ms period. |
| IntersectionObserver | `tile-fade` | tile ≥ 15 % visible | Adds `.is-visible` (1.9s opacity). |

**`loader-timeline` step list** (t = 0 at `DOMContentLoaded`; build values; observed values in brackets):

| Start (ms) | Duration (ms) | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 2500 | `.introLoader__logo .wordmark` | `-webkit-mask-position` / `mask-position` `100% 0` → `0% 0` [mask rect `x:-66% → 0`, 2.5s] | `--ease-quart-out` | — |
| 0 | 2400 | `.introLoader__count` | text `0` → `100` (integer, rounded) [progress tied to asset load] | quartInOut (JS fn) | — |
| 0 | 2400 | `.introLoader__lineFill` | `transform: scaleX(0)` → `scaleX(1)` [3.5s `quart.inOut`] | `--ease-quart-inout` | — |
| 400 | 800 each | `.introLoader__baseline .word` | `opacity 0 → 1`, `translateY(12px) → 0` | `--ease-sine-inout` | 80ms |
| 2400 | 400 | `.introLoader__scrollDown` | `opacity 0 → 1` | `--ease-io` | — |
| 2900 | 500 | `.introLoader__logo` | `opacity 1 → 0` [0.5s] | `--ease-io` | — |
| 3000 | 1200 | `.introLoader__wrapper`, `.introLoader__bg` | `opacity 1 → 0` [1.2s `sine.inOut`] | `--ease-sine-inout` | — |
| 4200 | 0 | `#intro` | add `.is-hidden` (`visibility:hidden; pointer-events:none`); remove `body.lockScroll` | — | — |
| 4200 | 1500 (+1000 delay) | `#header` | add `.is-visible` → `opacity 0 → 1` | `linear` | — |
| 3400 | 600 per char | `#hero-title .char` | `opacity 0 → 1`, `translateY(0.4em) → 0` | `--ease-quart-out` | 12ms |
| hero end + 600 | 800 | `.hero__scroll` | `ig-fade-up` | `--ease-io` | — |
| 4200 | — | `.projectsBttn` | remove `.is-hidden` (fades 1500ms linear) | `linear` | — |

The hero reveal starts at 3400ms so the first characters appear while the black panel is still fading (overlap observed in the original's transition from loader to page).

**`char-reveal`** (text blocks): when `.textBlock__text--2` crosses IO threshold 0.4 → add `.is-visible` to the h2; CSS gives each `.char` `transition-delay: calc(var(--i) * var(--stagger-char))`. A 60-character line finishes in `600 + 59 × 12 = 1308ms`. Lines do not get extra delay; `--i` counts across the whole h2.

**`scroll-cursor`** per frame: see Behavior. Fast mode: when `|velocity| > 1.2 px/ms` (spec) set `mix` target 1, else 0; `mix` eases toward target with `mix += (target − mix) × 0.06` per frame (≈1s, matching observed 1s `power1.inOut`); fast dots `opacity = mix`, default dots `opacity = 1 − mix` (observed default dots hide in fast mode over 250ms).

### Page transitions

N/A for the one-page sample. (Observed: Nuxt `<NuxtPage>` 700ms opacity crossfade with `--ease-io`; leave phase 0s.) All links to other routes are `href="#"` placeholders and do not animate.

---

## Behavior & State

### Bootstrapping

- **Elements:** `html`, `body`.
- **State:** `html.js` added by an inline `<script>` in `<head>` (`document.documentElement.classList.add('js')`); `body.lockScroll` present in markup; `prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches`; `finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches`.
- **Events:** `DOMContentLoaded` → `splitText()`, `initLoader()`, `initReveals()`, `initMenu()`, `initCursor()` (if finePointer), `initScrollCursor()` (if finePointer and not reduced), `initSound()`, `initFooter()`, `initNewsletter()`.
- **Pseudo-code:** wrap every `init*` call in `try { … } catch (e) { /* keep page usable */ }` so one failure never blocks the rest.
- **Edge cases:** no-JS → CSS shows everything: `html:not(.js) .mediaBlock, html:not(.js) .char { opacity: 1; transform: none; }`, loader `display:none`, `body.lockScroll` has no effect without `.js` (rule is `html.js body.lockScroll { overflow: hidden; }`).

### Text splitting

- **Elements:** `#hero-title .line`, `.textBlock__text--2 .line`, `.introLoader__baseline`.
- **State:** none after run.
- **Pseudo-code:**
  1. For each h1/h2 target: read `textContent` of each `.line`, store the full sentence; append `<span class="visually-hidden">sentence</span>` to the heading; set `aria-hidden="true"` on each `.line`.
  2. Replace each line's text with one `<span class="char" style="--i:N">c</span>` per character (`N` continues across lines); a space becomes `<span class="char char--space">&nbsp;</span>` with `width: 0.25em` so words can still wrap (wrap opportunities come from inserting a zero-width `<wbr>` after each space span).
  3. For the baseline: split by spaces into `<span class="word">w</span>` + a text space.
- **Edge cases:** reduced motion → still split (keeps markup identical) but CSS sets `.char { opacity:1; transform:none; transition:none }`.

### Intro loader

- **Elements:** `#intro`, `.introLoader__count`, `.introLoader__lineFill`, `.introLoader__logo .wordmark`, `.introLoader__baseline .word`, `.introLoader__scrollDown`, `#header`, `.projectsBttn`, `#hero-title`.
- **State:** `progress = 0`; classes `#intro.is-done`, `#intro.is-hidden`, `body.lockScroll`, `#header.is-visible`, `#hero.is-visible`.
- **Events:** `DOMContentLoaded` → start; `keydown` Escape or click on `#intro` after 1200ms → skip to end (spec, so users are never trapped).
- **Pseudo-code:**
  1. `const t0 = performance.now()`; in a rAF loop compute `p = min(1, (now − t0) / 2400)`, `e = quartInOut(p)`; set count text `Math.round(e * 100)` and `lineFill.style.transform = 'scaleX(' + e + ')'`.
  2. At t0 animate the wordmark mask via `wordmark.animate([{maskPosition:'100% 0', webkitMaskPosition:'100% 0'},{maskPosition:'0% 0', webkitMaskPosition:'0% 0'}], {duration:2500, easing:'cubic-bezier(0.25,1,0.5,1)', fill:'forwards'})`.
  3. Each baseline word: `animate([{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'none'}], {duration:800, delay:400 + i*80, easing:'cubic-bezier(0.37,0,0.63,1)', fill:'both'})`.
  4. When `p === 1`: fade scroll-down in (400ms); at +500ms fade logo out (500ms); at +600ms fade wrapper and bg out (1200ms, sine in-out); at +1000ms add `#hero.is-visible` (starts char reveal); on finish add `#intro.is-hidden`, remove `body.lockScroll`, add `#header.is-visible`, remove `.projectsBttn.is-hidden`, move focus nowhere (focus stays at document start).
- **Mask CSS:** `.introLoader__logo .wordmark { -webkit-mask-image: linear-gradient(90deg, #000000 0%, #000000 33%, rgba(0,0,0,0) 66%, rgba(0,0,0,0) 100%); mask-image: same; -webkit-mask-size: 300% 100%; mask-size: 300% 100%; -webkit-mask-position: 100% 0; mask-position: 100% 0; }` (4-stop gradient as observed; values spec).
- **Edge cases:** reduced motion → skip steps 1–4: set count to 100, line full, then hide the loader with a 300ms opacity fade at 600ms; no char reveal (chars already visible). Resize during load → nothing to recompute. If `element.animate` is unsupported → set end states directly and hide after 600ms. The loader MUST be gone within 5000ms in every case (safety `setTimeout`).

### Reveal on scroll

- **Elements:** `.mediaBlock`, `.textBlock__text--1`, `.textBlock__text--2`, `.underlinedButton`, `.footer__email`.
- **State:** `.is-visible` added once, never removed.
- **Events:** IntersectionObserver A (`.mediaBlock`): `threshold: 0.15`, `rootMargin: '0px 0px -5% 0px'`. Observer B (text): `threshold: 0.4`, `rootMargin: '0px'`.
- **Pseudo-code:** on `isIntersecting` → `el.classList.add('is-visible'); observer.unobserve(el)`.
- **Edge cases:** no IntersectionObserver → add `.is-visible` to all immediately. Elements already in view at load are revealed by the first callback. Reduced motion → CSS removes transitions so state changes are instant.

### Reel playback

- **Elements:** `.reel`.
- **State:** `.is-playing` while ≥ 1 % visible.
- **Events:** IntersectionObserver C, `threshold: 0.01`; toggles `.is-playing` on enter/leave (both directions). `visibilitychange` → when `document.hidden`, remove `.is-playing` from all; restore on visible.
- **Edge cases:** reduced motion → never add `.is-playing` (static gradients).

### Menu

- **Elements:** `.menuToggle`, `#menu`, `.menu__link`, `#header`, `body`.
- **State:** `open = false`; `body.menu-open`, `#menu.is-open`, `.menuToggle[aria-expanded]`, `#menu[inert]` when closed.
- **Events:**
  1. click toggle → `open ? close() : openMenu()`.
  2. `keydown` Escape while open → `close()` and focus the toggle.
  3. click on a `.menu__link` → `close()`; follow the `#` link (no scroll).
  4. `keydown` Tab while open → focus trap among `[toggle, ...menuLinks]`: Tab on the last link goes to the toggle; Shift+Tab on the toggle goes to the last link.
- **Pseudo-code `openMenu()`:** remove `inert`; add `.is-open`, `body.menu-open` (`overflow:hidden`), `#header.is-dark`; set `aria-expanded="true"`; swap label to `nav.close`; after 50ms focus the first `.menu__link`.
- **`close()`:** reverse; set `inert` after the 400ms transition.
- **Edge cases:** resize while open → stays open; reduced motion → no clip-path transition (instant). Header z-index raised to `calc(var(--z-menu) + 1)` while `body.menu-open` so the toggle stays clickable above the panel.

### Custom cursor

- **Elements:** `.cursor`, `.cursor__follow`, `.cursor__ease`, `.cursor__text`, every `[data-cursor-label]`.
- **State:** `x, y` (pointer), `ex, ey` (ease dot), `visible = false`, `label = ''`; classes `html.has-cursor`, `.cursor.is-hidden`, `.cursor.isDark`.
- **Events:**
  1. Only if `finePointer` → add `html.has-cursor`.
  2. `pointermove` → `x,y = clientX, clientY`; first move removes `.is-hidden`.
  3. `pointerleave` on `document.documentElement` → add `.is-hidden`.
  4. `mouseover` delegated → `closest('[data-cursor-label]')` → set `.cursor__text` text to its label (from copy deck) and opacity 1; on `mouseout` to a non-label element → clear.
  5. `mousedown`/`mouseup` → toggle `.is-pressed` (ease dot `scale(2)`).
- **Pseudo-code (rAF):** `follow.style.transform = translate3d(x, y, 0)`; `ex += (x − ex) * 0.15; ey += (y − ey) * 0.15`; `ease.style.transform = translate3d(ex, ey, 0)`; text positioned relative to follow (`left: 35px; top: 15px` inside `.cursor` which sits at `x,y`).
- **Labels used:** `cursor.view` on project figures and text-card links, `cursor.play` on `#reel`, `cursor.sound` on `.sound`, `cursor.all` on `.underlinedButton` and `.projectsBttn`, `cursor.write` on `.footer__email`.
- **Edge cases:** touch/coarse → not initialized; native cursor stays. Reduced motion → lerp factor 1 (no trailing). Over `input`/`textarea` → add `.isLowOpacity`.

### Scroll cursor

- **Elements:** `.scrollCursor`, `.dots__default .dot` ×3, `.dots__fast .dot` ×40.
- **State:** `lastY = scrollY`, `lastT = now`, `velocity = 0`, `mix = 0`.
- **Events:** rAF loop (shared with cursor).
- **Pseudo-code:** `maxScroll = documentElement.scrollHeight − innerHeight`; `pct = maxScroll > 0 ? scrollY / maxScroll : 0`; default dots container `translateY(pct × 90px)` (track 120px − 30px of dots; observed multiplier `scrollPct × 50` scaled to this track, spec); `v = (scrollY − lastY) / (now − lastT)`; `velocity += (v − velocity) × 0.2`; `target = |velocity| > 1.2 ? 1 : 0`; `mix += (target − mix) × 0.06`; fast dots container `translateY(−(pct × 50 × 40) mod 120 px)` (observed `scrollPct × 50 × 40`) with the lattice duplicated once so wrap is seamless; fast container `opacity = mix`; default dots `opacity = 1 − mix`.
- **Edge cases:** page shorter than viewport → hide `.scrollCursor`. Touch/coarse → hidden. Reduced motion → no rAF; default dots positioned on `scroll` events only, fast dots never shown. Footer in view → `.scrollCursor.is-dark` dots `#E8E8E8`.

### Sound toggle

- **Elements:** `.sound`, `.sound__circles`, `.sound__label--on`, `.sound__label--off`.
- **State:** `on = false`; `aria-pressed`; `.sound--muted` when off.
- **Events:** click → toggle `on`; update `aria-pressed`, `.sound--muted`, label opacities; start/stop ring loop. No audio is played (the sample has no audio asset; the `aria-label` copy says "ambient sound (visual demo)").
- **Pseudo-code (canvas, 120×120 backing, scale 2):** off → draw one ring `r = 14`, `lineWidth = 1`, `strokeStyle = soundColor`, `globalAlpha = 0.5`. On → each frame, for k in 0..2: `phase = ((now / 1800) + k/3) % 1`; `r = 8 + phase × 20`; `alpha = 1 − phase`; stroke ring. Center dot is the DOM `.sound__dot`.
- **Edge cases:** reduced motion → on state draws 3 static rings at r 12/18/24 with alpha 1/.6/.3. `soundColor` read from `getComputedStyle(sound).getPropertyValue('--sound-color')` each time the dark class changes.

### Dark handoff (footer)

- **Elements:** `#footer`, `.cursor`, `.sound`, `.scrollCursor`, `#header`, `.projectsBttn`.
- **State:** `inFooter = false`.
- **Events:** IntersectionObserver D on `#footer`, thresholds `[0.1, 0.5]`: ratio ≥ 0.5 → add `.isDark`, `.sound--dark-bg`, `.is-dark` (scroll cursor and header); ratio < 0.5 → remove. Ratio ≥ 0.1 → `.projectsBttn.is-hidden`; < 0.1 → remove.
- **Edge cases:** header color flips with `transition: color var(--dur-color) ease`.

### Footer field

- **Elements:** `canvas.footer__webgl`.
- **State:** `particles[]` (count `min(220, floor(width × height / 9000))`), `running` while footer intersects.
- **Pseudo-code:** size canvas to footer box × `min(devicePixelRatio, 2)`; each particle `{x, y, r: 0.6–1.6px, vx: ±0.05, vy: −0.02…−0.12, a: 0.15–0.6}`; each frame clear to transparent (footer bg shows through), move, wrap at edges, draw `fillStyle = rgba(232,232,232,a)`; pointer within 160px pushes particles away by `(1 − d/160) × 0.6px` per frame (spec).
- **Edge cases:** reduced motion → draw one static frame. Resize (debounced 150ms) → rebuild. If `getContext('2d')` is null → leave the black background. Tab hidden → pause.

### Newsletter

- **Elements:** `.footer__newsletterOpen`, `#newsletter`, `#nl-email`, `.footer__newsletterStatus`.
- **State:** `open = false`.
- **Events:** click open → remove `hidden` from form, `aria-expanded="true"`, hide the open button, focus input. Submit → `preventDefault()`; if `input.checkValidity()` → status `footer.nlThanks`, reset input; else status `footer.nlInvalid`, `aria-invalid="true"` on input. Escape inside form → close, focus the open button.
- **Edge cases:** no network call is made. No-JS → form is visible (`html:not(.js) #newsletter[hidden] { display: flex; }`) and submit does nothing harmful (`action="#"`).

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| (not captured) | glTF binary | — | studio media CDN, `CARTIER_EOY_v3_….glb` | Referenced by a portrait `.mediaBlock` (`width__3 position__3`). Draco + KTX2 compressed. |
| (not captured) | glTF binary | — | studio media CDN, `CARTIER_WW_24_v3_….glb` | Referenced by a portrait `.mediaBlock` (`width__4 position__3`). |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| PSTimes | 400 | woff2, woff | `/assets/PSTimes-Regular.*` (dump: `fonts/PSTimes-Regular.{BKbmUxeR.woff,hY69LrJ0.woff2}`) | yes |
| HelveticaNeueRegular | 400 | woff2, woff | `/assets/HelveticaNeue-Regular.*` | yes |
| HelveticaNeueLight | 300 | woff2, woff | `/assets/HelveticaNeue-Light.*` | yes (declared, unused) |

`font-display: swap`. No web-font service.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/immersive-g/images/immersive-garden__9cfe92a8.jpg` | JPEG | 1440×810 | 27,528 B | `/images/share/immersive-garden.jpg` | OpenGraph image. |
| `tools/tmp/immersive-g/images/apple-touch-icon__dc21a428.png` | PNG | 180×180 | 4,257 B | `/images/favicon/apple-touch-icon.png` | iOS icon. |
| `tools/tmp/immersive-g/images/favicon-32x32__4c26815c.png` | PNG | 32×32 | 581 B | `/images/favicon/favicon-32x32.png` | Tab icon. |
| `tools/tmp/immersive-g/images/favicon-16x16__706d185b.png` | PNG | 16×16 | 367 B | `/images/favicon/favicon-16x16.png` | Tab icon. |
| `tools/tmp/immersive-g/other/site__4356a0f7.webmanifest` | Manifest | — | 365 B | `/images/favicon/site.webmanifest` | PWA manifest. |
| (remote) poster JPGs, `medium_` prefix | JPEG | 1920×1080 / 1080×1440 | — | studio media CDN | Poster fallbacks for reels. |

### SVGs & icons

- One inline SVG: the 170×22 wordmark, rendered twice (main and secondary loader), with `<defs><linearGradient>` (4 stops, `#FFFFFF` stop-color) and a `<mask>` rect that sweeps the wordmark in from the left.
- No standalone SVG files; no icon library. Lottie renders the projects-button mark (25×45 box).

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (remote) 21 project reels | MP4, 1920×1080 (16:9) and 1080×1440 (3:4) | Lazy `data-src` on `<img class="mediaBlock__image">`; one studio showreel; each project has a landscape slot 1 and a portrait slot 3. Two slots are JPG stills. |
| — | audio | No audio asset observed; the sound toggle's source was not captured. |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Wordmark SVG (170×22) | Live text `.wordmark` | `Immersive Garden`, `--font-serif` 400, 20px, tracking 0.01em; never trace or redraw the logo. |
| Loader wordmark mask sweep | CSS mask on the text | `mask-image: linear-gradient(90deg, #000000 0%, #000000 33%, rgba(0,0,0,0) 66%, rgba(0,0,0,0) 100%)`, `mask-size: 300% 100%`, position animated `100% 0 → 0% 0` over 2500ms. |
| Showreel MP4 (16:9) | `.reel.reel--1` animated gradient | `--reel-1` = `linear-gradient(135deg, #2B2A28 0%, #6E6253 55%, #C8B9A4 100%)`, `background-size: 180% 180%`, `ig-reel-drift` 14s, grain overlay at 0.12 opacity. |
| Project landscape reels (16:9) ×4 | `.reel--2`, `.reel--4`, `.reel--6`, `.reel--8` | gradients from the Color table; same animation; `animation-delay: -3.4s / -6.8s / -10.2s / -13.6s`. |
| Project portrait reels (3:4) ×4 | `.reel--3`, `.reel--5`, `.reel--7`, `.reel--9` | gradients from the Color table; plus a centered soft highlight: `::after { content:""; position:absolute; inset:0; background: radial-gradient(60% 45% at 50% 40%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%); }`. |
| Video grain / texture | SVG turbulence tile | Inline data-URI `feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"`, 160×160 tile, `mix-blend-mode: overlay`, opacity 0.12, `ig-grain` 800ms `steps(4)`. |
| GLB 3D case assets | Not reproduced | Portrait slots use gradients like the others. |
| Home WebGL canvas (Three.js) | Removed | The DOM tiles carry the look; no fixed full-page canvas in the build. |
| Footer WebGL canvas | 2D canvas dot field | See Behavior "Footer field": up to 220 particles, `rgba(232,232,232,0.15–0.6)`, upward drift. |
| Lottie arrow / "x" | Inline SVG | Paths in Iconography; stroke `currentColor` 1.5px, square caps. |
| Sound canvas rings | Canvas 2D | Behavior "Sound toggle". |
| Favicon | Inline SVG data URI | `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23E8E8E8'/%3E%3Ccircle cx='16' cy='16' r='4' fill='%23030303'/%3E%3C/svg%3E">` (a dot, not a logo). |
| OpenGraph image | Omitted | No `og:image` in the sample. |

The build MUST NOT hotlink or copy any asset from the original site (no `immersive-g.com`, no studio media CDN URLs anywhere in the build files).

---

## Motion & Interaction

### Principles

- Opacity/color micro-transitions: `--dur-color` 500ms `--ease-io` (`cubic-bezier(0.445, 0.05, 0.55, 0.95)`).
- Buttons: `--dur-btn` 300ms `--ease-btn` (`cubic-bezier(0.165, 0.84, 0.44, 1)`), opacity only.
- Menu: `--dur-menu` 400ms `--ease-menu` (`cubic-bezier(0.77, 0, 0.175, 1)`).
- Big reveals are slow: tiles `--dur-tile` 1900ms `ease-in-out`; header `--dur-header` 1500ms linear after `--delay-header` 1000ms.
- Character reveals: `--dur-char` 600ms, `--stagger-char` 12ms, `--ease-quart-out`.
- Nothing bounces, nothing overshoots, nothing slides more than 16px. Motion is fade-led.
- GSAP easings observed in source (`quart.out`, `quart.inOut`, `sine.inOut`, `power1.in`, `power1.inOut`) map to the `--ease-quart-*`, `--ease-sine-inout`, `--ease-power1-inout` tokens.

### Specific behaviors

| Interaction | Property | From → to | Duration | Easing |
| --- | --- | --- | --- | --- |
| `.basicButton` hover / active | `opacity` | 1 → 0.6 | 300ms | `--ease-btn` |
| `.underlinedButton` hover | line `transform` | `scaleX(1)` → `scaleX(0)` (origin right) | 600ms (spec; observed 0s snap) | `--ease-quart-out` |
| `.mediaBlock` enter | `opacity` | 0 → 1 | 1900ms | `ease-in-out` |
| `.reel` hover | `transform` | `scale(1)` → `scale(1.03)` | 1200ms | `--ease-quart-out` |
| `.char` reveal | `opacity`, `transform` | 0 → 1, `translateY(0.4em)` → 0 | 600ms, stagger 12ms | `--ease-io` / `--ease-quart-out` |
| eyebrow / footer CTA / email | `ig-fade-up` | 0, 16px → 1, 0 | 800ms | `--ease-io` |
| Header appear | `opacity` | 0 → 1 | 1500ms, delay 1000ms | linear |
| Projects button hide | `opacity` | 1 → 0, then `visibility` after 500ms | 1500ms | linear |
| Menu open | `clip-path` | `inset(0 0 100% 0)` → `inset(0)` | 400ms | `--ease-menu` |
| Menu links | `opacity`, `transform` | 0, 0.4em → 1, 0 | 600ms, stagger 60ms, delay 200ms | `--ease-quart-out` |
| Cursor ease dot | position | lerp factor 0.15/frame | continuous | — |
| Cursor label | `opacity` | 0 → 1 | 200ms | `--ease-io` |
| Dark handoff | `color`, `background` | `#030303` ↔ `#E8E8E8` | 500ms | `ease` |
| Scroll-cursor fast mode | `opacity` | default 1 ↔ 0, fast 0 ↔ 1 | ≈1000ms (lerp 0.06) | — |

### Reduced motion

`@media (prefers-reduced-motion: reduce)` (and JS `prefersReduced === true`):

- Loader: count jumps to 100, mask at end state, loader fades out in 300ms at 600ms after load.
- `.char`, `.word`, `.mediaBlock`, `.menu__link`, eyebrows: `opacity: 1; transform: none; transition: none; animation: none`.
- `.reel::before`, `.reel__grain`, `.hero__scroll::after`: `animation: none`.
- Menu: `transition: none` (instant open/close).
- Underline: `transition: none` (instant).
- Cursor: lerp factor 1 (no trail). Scroll cursor: static default dots only; no fast field. Footer field and sound rings: single static frame.
- `html { scroll-behavior: auto; }`.
- The original does **not** honor reduced motion (no media query, Lenis and GSAP run regardless); the build does better.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| xxl | `(min-width: 1915.2px)` | 16px | 12, gap 16px | type and fluid space hit px caps via `clamp()` |
| Desktop | default (1171–1915px) | 16px | 12, gap 16px | base layout |
| Tablet | `(max-width: 1170px)` | 16px | 12, gap 16px | hero and text blocks `2 / span 10`; portrait tiles span +1 |
| Mobile | `(max-width: 768px)` | 16px | 12, gap 8px | mobile type sizes; mosaic stacks; footer bottom row stacks; sound 44px |
| Small | `(max-width: 432px)` | 16px | 12, gap 8px | section padding 48px; footer email `min(34px, 9.4vw)` |
| Touch | `(hover: none), (pointer: coarse)` | — | — | no custom cursor, no scroll cursor, native cursor |

Per section:

- **Loader:** desktop one bottom row; ≤768 stacked (logo, baseline, progress, scroll-down), bottom-anchored, `padding-bottom: var(--space-6)`.
- **Header:** unchanged; height 56px everywhere.
- **Menu:** list 1 / -1 at ≤768; link size 34px.
- **Hero:** H1 `3 / span 8` → `2 / span 10` (≤1170) → `1 / -1` (≤768); size 44px at 1440 → 34px at ≤768; padding-bottom 180px at 1440 → 54px at ≤768.
- **Reel:** `2 / span 10` → `1 / -1` at ≤768.
- **Project blocks:** desktop two-row placements; ≤1170 portrait +1 span; ≤768 single column order landscape → card → portrait (`4 / -1` odd, `1 / span 9` even), `row-gap: var(--space-6)`, `.offsetY__*` reset to 0.
- **Text blocks:** `3 / span 8` → `2 / span 10` → `1 / -1`; `min-height: 100svh` kept at all sizes; padding 160px@1440 → 64px (≤768) → 48px (≤432).
- **Footer:** panel A unchanged (34px CTA, count 14px); panel B bottom row becomes a vertical list, left aligned.
- **Fixed UI:** projects button `bottom: 12px`; sound 44×44 at `right: 12px; bottom: 12px` (≤768).

**320px rule:** at 320×640 nothing may overflow horizontally: `document.documentElement.scrollWidth === 320`. Guarantees: no fixed widths above 288px anywhere; `.underlinedButton::after` count is positioned `left:107%` — at ≤432 it moves to `position: static; display: inline-block; margin-left: 0.2em; vertical-align: super` so it cannot overflow; the hero H1 longest word is ≤ 11 characters; `body { overflow-x: hidden; }` is NOT allowed as a fix (it hides bugs) — use `overflow-x: clip` only on `.reel` wrappers.

**Touch:** hover-only effects have equivalents: tile scale is not applied (`@media (hover: none)` removes it); underline shrink happens on `:active` and `:focus-visible`; cursor labels are not shown; every tile is a link with a visible caption, so no information lives only in the cursor.

---

## Content & Voice

- **Tone:** confident, calm, premium; short declarative sentences; never playful, never salesy.
- **Sentence length:** hero 12–14 words across 4 lines; statements 2–4 lines of 4–8 words; utility labels 1–3 words.
- **Capitalization:** sentence case everywhere ("View all work", not "View All Work"); the studio name in Title Case.
- **Punctuation:** periods end statements; no exclamation marks; no Oxford comma; specs separated by commas.
- **CTA vocabulary:** see, view, discover, write; never "click here", "learn more".
- The original's taglines and statements are NOT reused. Every string below is written for the build.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `brand.wordmark` | `.wordmark` (header, loader) | Immersive Garden | 16 |
| `a11y.skip` | `.skipLink` | Skip to content | 15 |
| `loader.baseline` | `.introLoader__baseline` | A studio for digital craft and living worlds | 44 |
| `loader.scroll` | `.introLoader__scrollDown` | Scroll to enter | 15 |
| `nav.menu` | `.menuToggle__label` (closed) | Menu | 4 |
| `nav.close` | `.menuToggle__label` (open) | Close | 5 |
| `nav.projects` | `.menu__link` 1 | Projects | 8 |
| `nav.studio` | `.menu__link` 2 | The studio | 10 |
| `nav.approach` | `.menu__link` 3 | Approach | 8 |
| `nav.awards` | `.menu__link` 4 | Recognition | 11 |
| `nav.contact` | `.menu__link` 5 | Contact | 7 |
| `menu.meta` | `.menu__meta` | Paris studio, working worldwide since 2013 | 42 |
| `hero.l1` | `#hero-title .line` 1 | We build digital worlds | 23 |
| `hero.l2` | `#hero-title .line` 2 | where craft, story | 18 |
| `hero.l3` | `#hero-title .line` 3 | and code become | 15 |
| `hero.l4` | `#hero-title .line` 4 | one living place. | 17 |
| `hero.scroll` | `.hero__scroll` | Scroll down | 11 |
| `reel.caption` | `#reel .mediaBlock__name` | Studio reel, 2026 | 17 |
| `reel.index` | `#reel .mediaBlock__index` | 00 | 2 |
| `a11y.reel` | `#reel .reel[aria-label]` | Abstract moving gradient standing in for the studio reel | 56 |
| `p1.name` | `#project-1` caption, `data-name` | Halden & Vey | 12 |
| `p1.index` | `#project-1 .mediaBlock__index` | 01 | 2 |
| `p1.type` | `#project-1 .textOnly__type` | Web experience | 14 |
| `p1.title` | `#project-1 .textOnly__title` | A winter atlas you can walk through. | 36 |
| `p1.specs` | `#project-1 .textOnly__specs` | Design, Tech, 3D | 16 |
| `p1.cta` | `#project-1 .textOnly__link` | View the project | 16 |
| `p1.alt1` | `#project-1` landscape `aria-label` | Slow grey-green gradient, landscape | 35 |
| `p1.alt2` | `#project-1` portrait `aria-label` | Warm sand gradient, portrait | 28 |
| `p2.name` | `#project-2` | Orée Horlogerie | 15 |
| `p2.index` | | 02 | 2 |
| `p2.type` | | E-shop | 6 |
| `p2.title` | | Hours in motion, sold one by one. | 33 |
| `p2.specs` | | Design, Tech, E-shop | 20 |
| `p2.cta` | | View the project | 16 |
| `p2.alt1` | landscape | Graphite gradient, landscape | 28 |
| `p2.alt2` | portrait | Terracotta gradient, portrait | 29 |
| `approach.label` | `#approach .textBlock__text--1` | The method | 10 |
| `approach.l1` | `#approach .line` 1 | Strategy, design and engineering | 32 |
| `approach.l2` | `#approach .line` 2 | sit at one table from day one, | 30 |
| `approach.l3` | `#approach .line` 3 | so every frame we ship | 22 |
| `approach.l4` | `#approach .line` 4 | is built as it was drawn. | 25 |
| `p3.name` | `#project-3` | Studio Marrow | 13 |
| `p3.index` | | 03 | 2 |
| `p3.type` | | Immersive installation | 22 |
| `p3.title` | | A night garden that answers back. | 33 |
| `p3.specs` | | Design, Tech, Sound, 3D | 23 |
| `p3.cta` | | View the project | 16 |
| `p3.alt1` | landscape | Blue dusk gradient, landscape | 29 |
| `p3.alt2` | portrait | Moss gradient, portrait | 23 |
| `p4.name` | `#project-4` | Vantal Capital | 14 |
| `p4.index` | | 04 | 2 |
| `p4.type` | | Corporate platform | 18 |
| `p4.title` | | A quieter way to read a portfolio. | 34 |
| `p4.specs` | | Strategy, Design, Tech | 22 |
| `p4.cta` | | View the project | 16 |
| `p4.alt1` | landscape | Mauve gradient, landscape | 25 |
| `p4.alt2` | portrait | Stone gradient, portrait | 24 |
| `purpose.label` | `#purpose .textBlock__text--1` | The purpose | 11 |
| `purpose.l1` | `#purpose .line` 1 | To make the screen feel | 23 |
| `purpose.l2` | `#purpose .line` 2 | less like a window | 18 |
| `purpose.l3` | `#purpose .line` 3 | and more like a room. | 21 |
| `footer.cta` | `.underlinedButton__text` | View all work | 13 |
| `footer.count` | `.underlinedButton[data-after]` | (36) | 4 |
| `footer.kicker` | `.footer__kicker` | New project, open role or simple hello | 38 |
| `footer.email` | `.footer__email` | hello@studio.example | 20 |
| `footer.newsletter` | `.footer__newsletterOpen` | Newsletter | 10 |
| `footer.nlLabel` | `label[for=nl-email]` | Email address | 13 |
| `footer.nlPlaceholder` | `#nl-email[placeholder]` | Your email | 10 |
| `footer.nlSubmit` | form submit | Subscribe | 9 |
| `footer.nlThanks` | status | Thank you. Talk soon. | 21 |
| `footer.nlInvalid` | status | Please enter a valid email. | 27 |
| `footer.address1` | `.footer__address` line 1 | Atelier 4, Cour des Jardins | 27 |
| `footer.address2` | `.footer__address` line 2 | 75000 Paris, France | 19 |
| `social.x` | network 1 | X | 1 |
| `social.ig` | network 2 | Instagram | 9 |
| `social.li` | network 3 | Linkedin | 8 |
| `footer.legal` | `.footer__legal` | Sample build for study. Not affiliated. | 39 |
| `fixed.projects` | `.projectsBttn__label` | All projects | 12 |
| `sound.off` | `.sound__label--off` | Off | 3 |
| `sound.on` | `.sound__label--on` | On | 2 |
| `sound.aria` | `.sound[aria-label]` | Ambient sound (visual demo) | 27 |
| `cursor.view` | cursor label | View project | 12 |
| `cursor.play` | cursor label | Watch reel | 10 |
| `cursor.sound` | cursor label | Toggle sound | 12 |
| `cursor.all` | cursor label | All work | 8 |
| `cursor.write` | cursor label | Write to us | 11 |
| `meta.title` | `<title>` | Immersive Garden — design study | 31 |
| `meta.description` | `<meta name="description">` | A one-page study of a monochrome studio reel: serif statements, slow tiles and a black footer. | 94 |

Brand-as-spelled note: the original spells the third network "Linkedin" (lowercase n); the build keeps that spelling as a design detail. Project and client names above are fictional.

---

## Information Architecture

Routes observed (from the prerender manifest; deduplicated):

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | Homepage reel | The sample page |
| `/projects` | Index of all case studies (51 observed) | `href="#"` (footer CTA, projects button scrolls to `#project-1`) |
| `/projects/<slug>` (+ `/backstage`) | Case study and making-of | `href="#"` on every tile and card link |
| `/the-studio` | About | `href="#"` (`nav.studio`) |
| `/the-studio/our-approach` | Method | menu link → `#approach` (in-page) |
| `/the-studio/services`, `/clients`, `/the-studio` | Services, clients, team | not linked |
| `/the-studio/awards` | Recognition | `href="#"` (`nav.awards`) |
| `/the-studio/contact-us` | Contact form | menu link → `#footer-contact` |
| `/404` | Not found | — |
| `/preview`, `/old`, `/one-year`, `/about-us`, `/cases/*` | Legacy/dev; redirect | — |

Placeholder links MUST be `href="#"` and MUST NOT jump the page: JS calls `preventDefault()` on `a[href="#"]`. In-page anchors (`#approach`, `#footer-contact`, `#project-1`, `#hero`, `#main`) scroll natively.

---

## Accessibility

- **Color contrast** (computed, WCAG 2.1):

| Text | Background | Ratio | Use | Passes |
| --- | --- | --- | --- | --- |
| `#030303` | `#E8E8E8` | 16.83:1 | all text on page | AAA |
| `#5C5C5C` | `#E8E8E8` | 5.46:1 | type labels, index numbers | AA |
| `#1F1F1F` | `#E8E8E8` | 13.45:1 | spec lines | AAA |
| `#E8E8E8` | `#030303` | 16.83:1 | loader, menu, footer | AAA |
| `#8C8C8C` | `#030303` | 6.13:1 | footer address, legal, menu meta, placeholder | AA |
| `#A6A6A6` | `#E8E8E8` | 1.99:1 | scroll dots (decorative, never text) | n/a |

- **Focus indicators:** global rule `:focus-visible { outline: 1px solid currentColor; outline-offset: 4px; }` and `:focus:not(:focus-visible) { outline: none; }`. Component offsets listed in Components (`-12px` on padded `.basicButton`, `8px` on the footer CTA). The original relies on UA defaults; the build declares its own.
- **Keyboard:** tab order = skip link → header logo → menu toggle → (main) reel link → project 1 tile link → p1 card link → p1 portrait link → … → footer CTA → email → newsletter button → socials → projects button → sound toggle. The fixed `.projectsBttn` and `.sound` come last in DOM order (they are after `footer` in the skeleton). Menu: focus moves to the first link on open, Tab is trapped inside `[toggle + links]`, Escape closes and returns focus to the toggle. Loader: `aria-hidden="true"`, contains no focusable element; Escape or click skips it.
- **Landmarks:** `<header id="header">` (banner), `<nav aria-label="Primary">` inside `#menu`, `<main id="main" tabindex="-1">`, each `<section>` with `aria-labelledby` or `aria-label`, `<footer id="footer">` (contentinfo). The original uses `<div class="main">`; the build uses `<main>`.
- **Headings:** one `h1` (`#hero-title`), `h2` for each project card title and each text-block statement. No skipped levels.
- **Motion:** see Reduced motion. Loader can be skipped with Escape or click.
- **Alt text:** reels are `div[role="img"]` with `aria-label` from the copy deck (abstract description; never pretend to be the client's footage). Decorative SVGs, canvases, the cursor and the scroll cursor are `aria-hidden="true"`. The original sets no `alt` on any media and no `<title>` on SVGs; the build labels every tile.
- **Sound:** `aria-pressed` reflects state; visible labels are `aria-hidden` (the button's `aria-label` carries the name).
- **Hit targets:** every control ≥ 44×44px (`.basicButton` padding 20px; sound 60/44px; projects button 45px tall).
- **Language:** `<html lang="en">`.

---

## Build Specification

### Files

- `showcase/html/immersive-g/index.html` — links `../../css/immersive-g/style.css`
  and `../../js/immersive-g/script.js` (two levels up, exactly).
- `showcase/css/immersive-g/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/immersive-g/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Immersive Garden — design study</title>
  <meta name="description" content="A one-page study of a monochrome studio reel: serif statements, slow tiles and a black footer.">
  <meta name="theme-color" content="#E8E8E8">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23E8E8E8'/%3E%3Ccircle cx='16' cy='16' r='4' fill='%23030303'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Arimo:wght@400&family=Tinos:wght@400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/immersive-g/style.css">
  <script>document.documentElement.classList.add('js');</script>
  <script src="../../js/immersive-g/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Create the three files with the exact paths and the `<head>` above.
2. Paste the `:root` token block verbatim at the top of `style.css`; add a minimal reset (`*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0 }`, `body { background: var(--bg-base); color: var(--text-primary); font: 400 var(--fs-body)/var(--lh-tight) var(--font-sans); -webkit-font-smoothing: antialiased; }`, `img, svg, canvas { display: block; }`, `.visually-hidden` utility).
3. Write the `.gridWrapper`, `.width__2`…`.width__12`, `.position__1`…`.position__12` and `.offsetY__*` / `.offsetX__*` utilities.
4. Write the full DOM from the skeleton with every copy-deck string in place (no JS needed to see content).
5. Style the header, hero and text blocks (typography tokens, centered alignment, `min-height: 100svh`, line spans).
6. Style the reel tiles (`.reel`, `.reel--1`…`.reel--9`, grain, `@keyframes`), captions and text-only cards; place every block per the placement table.
7. Style the footer (two 100dvh panels, underlined CTA with `::after` count, email, bottom row, newsletter form).
8. Style fixed UI: loader, menu panel, projects button, sound toggle, scroll cursor, custom cursor, skip link.
9. Add the `@media` blocks in this order: `(max-width: 1170px)`, `(max-width: 768px)`, `(max-width: 432px)`, `(hover: none), (pointer: coarse)`, then `(prefers-reduced-motion: reduce)` last.
10. JS: bootstrapping, text splitting, reveal observers, reel playback observer.
11. JS: loader timeline (WAAPI + rAF), then header/projects-button handoff.
12. JS: menu (open/close, focus trap, Escape), newsletter, placeholder-link guard.
13. JS: custom cursor and scroll cursor in one shared rAF loop (fine pointer only).
14. JS: sound canvas, footer field canvas, dark handoff observer.
15. Verify every Acceptance Criteria item at 1440×900, 768×1024, 375×812 and 320×640, with and without reduced motion.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site.
- Do not use the original's address, email or social URLs (the v1 cheap build printed the real street address and email); use the copy deck.
- Do not load Three.js, Lenis, Lottie or GSAP ScrollTrigger, and do not load any script from jsdelivr or unpkg; cdnjs GSAP core is the only optional library.
- Do not use Inter, Helvetica Neue Light or any weight other than 400; the families are Tinos and Arimo.
- Do not left-align the hero H1 or the text-block statements; they are centered on columns 3–10. Do not center the text-only cards; they are left aligned.
- Do not add an accent color, gradients on UI, shadows or rounded corners; only dots are round.
- Do not put text on top of reel tiles; captions sit below.
- Do not invent a horizontal nav bar in the header; the header holds the wordmark and one "Menu" toggle only.
- Do not lay the mosaic out as an even gallery (equal sizes in a row); use the placement table with its offsets.
- Do not shrink the mobile type below the specified px values (34 / 23 / 20 / 14).
- Do not leave the loader blocking the page: it MUST be gone by 5000ms and skippable with Escape.
- Do not hide the native cursor on touch devices or when reduced motion is set and the custom cursor is not initialized.
- Do not use `overflow-x: hidden` on `body` to mask overflow.
- Do not call `console.error` outside a `catch` block; do not log anything on success paths.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` background computes to `rgb(232, 232, 232)` (`#E8E8E8`) and text color to `rgb(3, 3, 3)` (`#030303`).
- [ ] At 1440×900, `#hero-title` computes to Tinos (or fallback serif) 400, `font-size: 44px`, `line-height: 48.4px`, `text-align: center`, spanning grid columns 3–10.
- [ ] At 1920×1080, `#hero-title` font-size is `58.52px`; at 768×1024 and 375×812 it is `34px`.
- [ ] `.basicButton` computes to Arimo (or fallback sans) 400 at `14px` at 1440 wide, with no background and no border.
- [ ] `.textBlock__text--2` uses `--fs-display` and is centered; `.textBlock__text--1` is `22px` at 1440.
- [ ] Every `.reel` shows a gradient (not a flat color) and no element in the page uses `border-radius` other than `0` except `.cursor__*`, `.scrollCursor .dot` and `.sound__dot` (50%).
- [ ] No `box-shadow` other than `none` is computed on any element.
- [ ] `#footer` background is `rgb(3, 3, 3)`; `.underlinedButton` text is `#E8E8E8` at `--fs-display` with a visible 1px underline and a `(36)` count at the top-right.
- [ ] `.footer__address` color is `#8C8C8C` on the black footer.
- [ ] Only the fonts Tinos and Arimo are requested from Google Fonts, weight 400 only.

### Structure

- [ ] The page has exactly one `h1` (`#hero-title`) and one `main#main`.
- [ ] Sections appear in this DOM order: `#hero`, `#reel`, `#project-1`, `#project-2`, `#approach`, `#project-3`, `#project-4`, `#purpose`, then `footer#footer`.
- [ ] Each `.projectBlock` contains exactly one landscape figure (`aspect-ratio: 16 / 9`), one `.textOnly` article and one portrait figure (`aspect-ratio: 3 / 4`).
- [ ] `#project-1` landscape figure starts at column 1 and spans 7 columns at 1440; its `.textOnly` card starts at column 10.
- [ ] The HTML contains no URL containing `immersive-g.com`, `digitaloceanspaces`, `jsdelivr` or `unpkg`.
- [ ] All copy matches the copy deck keys; `hello@studio.example` is the only email address in the page.
- [ ] CSS and JS paths are `../../css/immersive-g/style.css` and `../../js/immersive-g/script.js`.

### Behavior

- [ ] On load, `#intro` shows a counter that reaches `100%` and a 1px line that fills left to right; `#intro` has `visibility: hidden` by 5000ms after `DOMContentLoaded`.
- [ ] Pressing Escape while the loader is visible hides it within 400ms.
- [ ] Hero characters animate in after the loader (each `.char` ends at `opacity: 1`), and `#header` reaches `opacity: 1` about 2.5s after the loader ends.
- [ ] Scrolling a `.mediaBlock` into view adds `.is-visible` and its opacity transitions over 1.9s.
- [ ] Clicking `.menuToggle` opens `#menu` (`aria-expanded="true"`, first link focused); Escape closes it and focus returns to the toggle.
- [ ] Hovering a project tile with a mouse shows the cursor label "View project" 35px right and 15px below the pointer dot.
- [ ] Scrolling fast (e.g. a single 1200px wheel jump) makes the grey `#A6A6A6` fast-dot column visible and the three default dots fade; at rest the reverse.
- [ ] When the footer fills more than half the viewport, `.cursor` has `.isDark` and `.sound` has `.sound--dark-bg`.
- [ ] Clicking `.sound` toggles `aria-pressed` and swaps "Off"/"On"; the canvas shows animated rings when on.
- [ ] Submitting the newsletter with `abc` shows "Please enter a valid email."; with `a@b.co` shows "Thank you. Talk soon." and makes no network request.
- [ ] The console shows no errors at any point, including when Google Fonts is blocked.

### Responsive

- [ ] At 320×640, `document.documentElement.scrollWidth` equals `320` with the menu closed and open.
- [ ] At 375×812, every project block is a single column in the order landscape, card, portrait, and no `.offsetY__*` margin is applied.
- [ ] At 768×1024, `.textBlock__text--2` is `34px` and `.textBlock__text--1` is `20px`.
- [ ] At 1100×800 (tablet query), `#hero-title` spans columns 2–11.
- [ ] On a touch device (or emulated `pointer: coarse`), `.cursor` and `.scrollCursor` are not displayed and the native cursor is visible.

### Accessibility

- [ ] Tab from page start: the first focusable element is the skip link and it becomes visible on focus; activating it moves focus to `#main`.
- [ ] Every focusable element shows a 1px `currentColor` outline on `:focus-visible`.
- [ ] With `prefers-reduced-motion: reduce`, the loader is gone within 1000ms, no `.reel` animates, chars and tiles are visible without transition.
- [ ] Every `.reel` has `role="img"` and a non-empty `aria-label`; canvases and cursor elements are `aria-hidden="true"`.
- [ ] All text/background pairs listed in Accessibility meet at least 4.5:1 (body) as computed; no text uses `#A6A6A6`.

---

## Sources

- https://immersive-g.com/ (homepage, captured in the v1 dump; not re-opened for v2 — network blocked)
- `/_payload.json` and `/assets/builds/meta/a64c9336-….json` (route list, redirects) — via v1
- `/images/share/immersive-garden.jpg` (OG image, 1440×810) — via v1
- Bundles `entry.nmlBdY4S.js`, `default.BZYNaK9D.js`, `Preloader.CCgyJU7b.js`, `IntroLoader.D9qttrK0.js`, `IntroLoader.jKs7xZ3q.css`, `entry.CEhA1U0S.css` — via v1
- Repository files used for v2: `websites/immersive-g/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/immersive-g/index.html`, `showcase/css/immersive-g/style.css`, `showcase/js/immersive-g/script.js` (cheap build, read only to find drift)
- No repo-root screenshot belongs to this site; no value in this file is taken from a screenshot.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; full token block; Tinos/Arimo substitution; page blueprint with placement table; behaviors as pseudo-code; copy deck rewritten originally; corrected contrast (16.83:1, v1 said 18.4:1), section padding at 1440 (160px, v1 said ~213px) and the display-size cap breakpoint (1915.2px); resolved hero alignment to centered; resolved loader background to `#030303`.
- 2026-06-19 — Initial draft by design.md-gen batch.
