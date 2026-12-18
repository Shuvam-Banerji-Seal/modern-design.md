# K72 — design.md

> A structured design specification of **https://k72.ca**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/k72/` (gitignored)
> **Build target:** `showcase/html/k72/index.html`, `showcase/css/k72/style.css`, `showcase/js/k72/script.js`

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

K72 is a French-language creative agency in Montréal whose homepage is a single cinematic title card. A looping film fills the viewport behind a giant, centred, uppercase three-line punchline set in a light neo-grotesque; a live, stadium-shaped thumbnail of that same film sits inline between two words of the headline, and a fluorescent lime ellipse draws itself around the last word. Below it a short paragraph, two huge outlined pill buttons and a ticking Montréal clock complete the first screen; a black fixed header carries a small wordmark and a Menu button that opens a full-screen, column-wiping mega-menu with 3D-flipping links. The palette is black, white and one electric lime `#D3FD50`; every glyph is one typeface family; motion is class-driven (`is-loading → is-loaded → is-ready`) with lines dropping in through clipping masks on strong ease-out curves. The design aims to feel like an agency showreel: bold, editorial, confident, with technical flourishes (canvas compositing, path drawing) used sparingly.

**Category:** Marketing (creative agency portfolio)
**Primary surface observed:** Homepage (`/`) only; inner routes were blocked by a bot challenge and are inferred from CSS classes and JS modules
**Tone:** confident, editorial, French-Québécois, restrained palette with one bright accent
**Framework detected (if any):** none — hand-rolled ES-module bundle (`app.js`) with `modujs`, a custom SPA loader (`modularLoad`), Locomotive Scroll 4, GSAP 3.12.7 (CSSPlugin, DrawSVGPlugin, SplitText) and Swiper 11.2.8

### Signature traits (must survive any rebuild)

1. **Black, white, one lime:** `#000000` page, `#FFFFFF` type, `#D3FD50` used for hover fills, `::selection`, the drawn ellipse and the banner; nothing else is saturated.
2. **Giant uppercase light punchline:** H1 at `9.5vw` (136.8px at 1440) weight 300, line-height `0.8666`, centred, three explicit lines that drop in from `translateY(-120%)` through `overflow: hidden` masks, 900ms `cubic-bezier(0.23, 1, 0.32, 1)`, 135ms stagger.
3. **The inline monitor:** a `<canvas>` (`1.66em × 0.73em`) inside line 2 of the H1 that redraws the background film every frame, clipped to a stadium (`roundRect`, radius = height/2).
4. **The lime ellipse:** a 2px `#D3FD50` SVG ellipse that draws itself around the last word over 2s, holds, erases mirrored, redraws — forever.
5. **Outlined pill CTAs:** uppercase labels at `6.5vw` (93.6px at 1440), `3px solid currentColor` border, `border-radius: 999em`, `line-height: 0.7`; hover turns text and border lime in 150ms.
6. **Column wipes:** the loader and the menu are built from 5 vertical black columns that scale/drop with a right-to-left 75–255ms stagger.
7. **3D menu flip:** mega-menu links (`7.2rem`) flip in from `perspective(80vw) rotateX(90deg)`, and on hover a lime overlay with a looping marquee slides in from the side the pointer entered.
8. **Live Montréal clock:** `MONTRÉAL_HH:MM:SS` in uppercase, updated every 250ms in the `America/Toronto` time zone.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

The sample is the homepage first screen exactly as observed, followed by three short sections composed from components the original CSS defines for inner pages (a project list using the team-row wipe, the rotated lime banner, the black footer). Those three are marked (spec) in Page Blueprint.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#000000` | `html[data-theme=dark]`; the homepage always loads dark |
| Background (elevated) | `--bg-elevated` | `#1D1D1D` | loader veil (`opacity 0.8`), menu veil (`0.7`), video-modal backdrop (`0.95`) |
| Background (subtle) | `--bg-subtle` | `#0D0D0D` | (spec) base colour of the generated hero film |
| Background (light theme) | `--bg-light` | `#FFFFFF` | `html` default (light) theme, used by the `#projets` section in the build |
| Text (primary) | `--text-primary` | `#FFFFFF` | all type on dark |
| Text (secondary) | `--text-secondary` | `rgba(255, 255, 255, 0.6)` | (spec) replaces the observed 30 % white for readable secondary text |
| Text (muted) | `--text-muted` | `rgba(255, 255, 255, 0.3)` | observed `.c-menu_langswitcher`; decorative only (fails contrast) |
| Text (on light) | `--text-on-light` | `#000000` | light theme primary |
| Text (on light, dim) | `--text-on-light-dim` | `#666666` | (spec) replaces observed `rgba(0, 0, 0, 0.5)` on `.c-team_title` |
| Accent | `--accent` | `#D3FD50` | "lime"; hover fills, selection, ellipse, banner, scrollbar thumb |
| Accent (hover) | `--accent-hover` | `#D3FD50` | same value; the hover is a colour/fill change *to* lime, not a darker lime |
| Text on accent | `--on-accent` | `#000000` | every label sitting on lime |
| Border | `--border` | `rgba(255, 255, 255, 0.5)` | `.c-menu_main-nav_item` top/bottom hairline |
| Border (light) | `--border-light` | `rgba(0, 0, 0, 0.2)` | `.c-team_featured` bottom hairline; project rows in the build |
| Border (strong light) | `--border-strong-light` | `#000000` | blog list / details top rules (`1px solid #000000`) |

Contradictions resolved:

- v1 states lime on black is 15.4:1 and 30 % white on black ~5.5:1. Recomputed: `#D3FD50` on `#000000` is **17.94:1**; `rgba(255,255,255,0.3)` on black (= `#4D4D4D`) is **2.48:1**. The build therefore uses 30 % white only for decoration and `rgba(255,255,255,0.6)` (= `#999999`, 7.37:1) for readable secondary text.
- v1 lists form borders as named `lightgray`; forms are not on the homepage and are not built.

- **Usage ratios** (first screen, 1440×900): film (dark, generated) ≈ 70 %, black chrome ≈ 15 %, white type ≈ 13 %, lime ≈ 1–2 % (ellipse stroke; rises to 100 % of a row or the banner on hover).
- **Pairings** (WCAG contrast, computed):

| Text | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#FFFFFF` | `#000000` | 21.00 | all dark-theme text |
| `#FFFFFF` | `#1D1D1D` | 16.86 | modal close, menu over veil |
| `#FFFFFF` | `#0D0D0D` (film base) | 19.44 | H1 over the film (film is kept ≤ 30 % luminance, see Substitution plan) |
| `#D3FD50` | `#000000` | 17.94 | lime hover text/borders on black |
| `#000000` | `#D3FD50` | 17.94 | labels on lime fills |
| `rgba(255,255,255,0.6)` = `#999999` | `#000000` | 7.37 | (spec) secondary text |
| `rgba(255,255,255,0.3)` = `#4D4D4D` | `#000000` | 2.48 | decorative only (separator, inactive lang when not focusable text) |
| `#000000` | `#FFFFFF` | 21.00 | light-theme text |
| `#666666` | `#FFFFFF` | 5.74 | (spec) light-theme secondary |
| `#D3FD50` | `#FFFFFF` | 1.17 | FORBIDDEN — never lime text on white |

- **Theme switching:** `<html data-theme="dark">` is the observed initial state. Locomotive's `data-scroll-call="themeUpdate"` switches the theme per section, and `html` carries `transition: color 0.3s cubic-bezier(0.215, 0.61, 0.355, 1), background-color 0.6s cubic-bezier(0.215, 0.61, 0.355, 1)`. Build: an IntersectionObserver sets `data-theme="light"` while `#projets` covers the viewport's middle line, and `dark` otherwise (Behavior → Theme switch).
- **Selection:** `::selection { background: #D3FD50; color: #000000; }` in both themes.

### Typography

One family only (observed: Lausanne 300 + 500, self-hosted). The build substitutes Inter Tight (see Font sourcing).

Weight note (inferred from CSS font matching, not directly observed): the original loads only the 300 and 500 files, while most rules ask for weight 400. Browsers resolve a 400 request to the 500 file when 300 and 500 are the only faces, so every "400" role actually renders in the medium cut. The build loads 300 and 500 and uses **500 wherever the original CSS says 400**.

Root font size is fluid by breakpoint (observed): `14px` up to 999px, `15px` 1000–1199px, `16px` 1200–1599px, `17px` 1600–1999px, `18px` 2000–2399px, `20px` from 2400px.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (H1 punchline) | `var(--font-sans)` | 300 | `var(--fs-punchline)` = `9.5vw` (≥1000), `12vw` (700–999), `11vw` (≤699, spec) | 0.8666 | `0` (normal) |
| CTA pill | `var(--font-sans)` | 500 | `var(--fs-cta)` = `6.5vw` (≥1000), `10.5vw` (≤999) | 0.7 | `0` |
| Menu link | `var(--font-sans)` | 500 | `var(--fs-menu)` = `7.2rem` (≥1000), `14vw` (≤999, spec) | 0.75 | `0` |
| Banner | `var(--font-sans)` | 500 | `var(--fs-banner)` = `11vw` | 0.75 | `0` |
| Footer head | `var(--font-sans)` | 500 | `var(--fs-footer-head)` = `5vw` (landscape), `10vw` (portrait, spec) | 0.86 | `0` |
| Row name (H3) | `var(--font-sans)` | 500 | `var(--fs-row)` = `2.5rem` (≥700), `1.25rem` (≤699, spec; observed 16px) | 1 | `0` |
| Social pill | `var(--font-sans)` | 500 | `var(--fs-social)` = `2.1875rem` | 0.7 | `0` |
| Quicknav label | `var(--font-sans)` | 500 | `var(--fs-quicknav)` = `1.25rem` | 0.9 | `0` |
| Section label | `var(--font-sans)` | 500 | `var(--fs-label)` = `1.25rem` | 1 | `0` |
| Body | `var(--font-sans)` | 500 | `var(--fs-body)` = `1rem` | 1.5 | `0` |
| Body S (hero paragraph) | `var(--font-sans)` | 500 | `var(--fs-body-s)` = `0.875rem` (≥1000), `1rem` (≤999, spec) | 1.5 | `0` |
| Clock | `var(--font-sans)` | 500 | `var(--fs-clock)` = `1rem`, `1.25rem` (≥1400) | 1 | `0` |
| Micro (legal) | `var(--font-sans)` | 500 | `var(--fs-micro)` = `0.6875rem` | 1.3 | `0` |

Resolved px (root 14 at 375 and 768; 16 at 1440):

| Token | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| `--fs-punchline` | 41.25px (11vw) | 92.16px (12vw) | 136.8px (observed computed) |
| `--fs-cta` | 39.38px | 80.64px | 93.6px (observed computed) |
| `--fs-menu` | 52.5px (14vw) | 107.52px (14vw) | 115.2px (observed computed) |
| `--fs-banner` | 41.25px | 84.48px | 158.4px |
| `--fs-footer-head` | 37.5px (10vw) | 76.8px (10vw) | 72px (5vw) |
| `--fs-row` | 17.5px | 35px | 40px |
| `--fs-social` | 30.63px | 30.63px | 35px (observed computed) |
| `--fs-quicknav` | 17.5px | 17.5px | 20px (observed computed) |
| `--fs-body` | 14px | 14px | 16px |
| `--fs-body-s` | 14px (spec) | 14px (spec) | 14px (observed computed) |
| `--fs-micro` | 9.63px | 9.63px | 11px (observed computed) |

Notes:

- **text-transform:** `uppercase` on H1, CTAs, menu links, banner, footer head, row names, quicknav, menu button, socials, clock, legal links, section labels. Lowercase/sentence case only in the hero paragraph and row descriptions.
- **Optical baseline:** uppercase blocks carry `padding-top: 0.2em; margin-top: -0.2em` (text-lines items) or `::before { content: ""; display: block; height: 0; margin-top: 0.023em; }` (rows). The build uses the first on `.tl-item` / `.tl-inner` and the second on `.c-row_name`.
- **Font features:** none observed. Clock digits use `font-variant-numeric: tabular-nums` (spec) so the seconds do not jitter.
- **text-wrap:** none on display lines (lines are authored explicitly; MUST NOT wrap). `white-space: nowrap` on each `.tl-inner`.
- **Hyphenation:** none.
- **Split markup:** the original uses GSAP SplitText (`type: "lines"`, `linesClass: "c-text-lines_item"`) and wraps each line in `.c-text-lines_item > .c-text-lines_item_outer > .c-text-lines_item_inner`. The build authors the three lines by hand with the same three-level structure (class names shortened to `.tl-item > .tl-outer > .tl-inner`).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Lausanne 300 / 500 (self-hosted, licensed) | Inter Tight | 300, 500 | `"Inter Tight", -apple-system, BlinkMacSystemFont, "Avenir Next", Avenir, "Segoe UI", "Helvetica Neue", Helvetica, Cantarell, Ubuntu, Roboto, Noto, Arial, sans-serif` | neo-grotesque with tight default spacing for display sizes, a true light 300, flat terminals and a large x-height close to Lausanne; its narrow uppercase keeps the 9.5vw lines inside the viewport |

The fallback stack after the first family is the original's own system stack (observed). The build MUST use exactly:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500&display=swap" rel="stylesheet">
```

The build MUST NOT reference "Lausanne" or "Archivo" anywhere.

### Spacing & radius

- **Base unit:** `0.625rem` (10px at the 16px root, 8.75px at 14px).
- **Scale** (observed multiples of 10px):

| Token | Value | px @16 root | Typical use |
| --- | --- | --- | --- |
| `--space-1` | `0.625rem` | 10 | container gutter, CTA side margin |
| `--space-2` | `1.25rem` | 20 | row padding, label gaps |
| `--space-3` | `1.875rem` | 30 | footer gaps |
| `--space-4` | `2.5rem` | 40 | CTA top margin, text offset distance |
| `--space-5` | `3.125rem` | 50 | header height |
| `--space-8` | `5rem` | 80 | section margin (mobile) |
| `--space-12` | `7.5rem` | 120 | hero top padding (spec) |
| `--space-16` | `10rem` | 160 | section padding (desktop, spec) |
| `--space-24` | `15rem` | 240 | section margin (desktop, observed) |

- **Grid math (observed):** a fixed rail `--rail: 13.125rem` (210px @16) is reserved for fixed UI; everything else is measured in twentieths of `(100vw - var(--rail))`: `--col: calc((100vw - var(--rail)) / 20)`. A width of "n columns" is written `calc(var(--col) * n + k)` where `k` adds the gutters (v1 examples: hero paragraph `3/20 + 1.25rem`, block text `16/20 + 9.375rem`, text indent `5/20 + 3.125rem`).
- **Section padding:** dark sections `padding: var(--space-16) var(--space-1)` (spec); first screen see Page Blueprint.
- **Radii:**

| Token | Value | Use |
| --- | --- | --- |
| `--radius-0` | `0` | almost every block |
| `--radius-sm` | `1.25rem` | team/portrait media |
| `--radius-md` | `1.875rem` | mobile case visuals |
| `--radius-lg` | `2.5rem` | video thumb, elastic list hover |
| `--radius-xl` | `3.5rem` | large image blocks |
| `--radius-pill` | `999em` | CTAs, socials, quicknav-less pills, spinner, pill images, monitor (via canvas clip) |

- **Shadows:** none anywhere (observed). Depth comes from scale, overlay wipes and `mix-blend-mode: difference`. The build MUST NOT use `box-shadow` except as a focus ring fallback (it does not; focus uses `outline`).
- **Borders / hairlines:** `1px solid var(--border)` on menu items (top on each, bottom on the last); `2px solid currentColor` on `.c-button`; `3px` on `.c-button.-thicker`; `1px solid var(--border-light)` between light-theme rows (spec, from `.c-team_featured`).
- **Z-index layers (observed values):**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-film` | `10` | fixed hero figure |
| `--z-content` | `20` | hero content and later sections |
| `--z-menu` | `800` | full-screen menu |
| `--z-loader` | `850` | loader |
| `--z-header` | `900` | fixed header |
| `--z-modal` | `1000` | video modal |
| `--z-skip` | `1100` | (spec) skip link |

### Iconography

- **Style:** custom single-stroke line icons, `stroke="currentColor"`, stroke width 2–3, `stroke-linecap="square"`, no fills (except globe and heart, which are filled).
- **Library:** custom SVG sprite (`/assets/images/sprite.svg`, 10 symbols: `arrow`, `big-arrow`, `burger`, `close`, `globe`, `happy`, `heart`, `logo`, `quote`, `quote-fr`), used via `<use xlink:href>`.
- **Sizes:** burger `3.8125rem × 0.5rem` (viewBox 63×10); close `8.125rem` square (viewBox 139×139); globe `1.5em` (viewBox 24×24); heart `1em × 0.714em` (viewBox 70×83).
- **Inventory for the build** (all inline SVG, simple geometry, written for the build):

| Icon | viewBox | Markup | CSS |
| --- | --- | --- | --- |
| Burger | `0 0 63 10` | `<path d="M0 1.5H63M14 8.5H63" stroke="currentColor" stroke-width="3" stroke-linecap="square" fill="none"/>` (two lines, the lower one shorter from the left) | `width: 3.8125rem; height: 0.5rem` |
| Close | `0 0 139 139` | `<path d="M4 4L135 135M135 4L4 135" stroke="currentColor" stroke-width="3" stroke-linecap="square" fill="none"/>` | `width: 8.125rem; height: 8.125rem` (≥1000), `4rem` (≤999, spec) |
| Globe | `0 0 24 24` | `<circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M1 12H23M12 1C8 5 8 19 12 23M12 1C16 5 16 19 12 23" stroke="#000000" stroke-width="1.5" fill="none"/>` | `width: 1.5em; height: 1.5em; margin-right: 1em` |
| Heart | `0 0 70 83` | `<path d="M35 80L6 44C-2 33 2 12 18 10C27 9 33 15 35 22C37 15 43 9 52 10C68 12 72 33 64 44Z" fill="currentColor"/>` | `width: 1em; height: 0.714em` (inside the Contact overlay marquee) |
| Arrow (back to top) | `0 0 24 24` | `<path d="M12 22V3M4 11L12 3L20 11" stroke="currentColor" stroke-width="2" stroke-linecap="square" fill="none"/>` | `width: 1em; height: 1em` |
| Ellipse (circle) | `0 0 100 40` | `<ellipse cx="50" cy="20" rx="49" ry="19" pathLength="1"/>` | see Components → Circle |
| Logo | — | text wordmark `K72`, never a traced monogram | see Components → Logo |

---

## Design Tokens

```css
:root {
  /* color */
  --bg-base: #000000;
  --bg-elevated: #1D1D1D;
  --bg-subtle: #0D0D0D;
  --bg-light: #FFFFFF;
  --text-primary: #FFFFFF;
  --text-secondary: rgba(255, 255, 255, 0.6);
  --text-muted: rgba(255, 255, 255, 0.3);
  --text-on-light: #000000;
  --text-on-light-dim: #666666;
  --accent: #D3FD50;
  --accent-hover: #D3FD50;
  --on-accent: #000000;
  --border: rgba(255, 255, 255, 0.5);
  --border-light: rgba(0, 0, 0, 0.2);
  --border-strong-light: #000000;
  --veil-loader: rgba(29, 29, 29, 0.8);
  --veil-menu: rgba(29, 29, 29, 0.7);
  --veil-modal: rgba(29, 29, 29, 0.95);
  --film-1: #3A2E25;
  --film-2: #23313A;
  --film-3: #4A4A4A;
  --film-shade: rgba(0, 0, 0, 0.35);

  /* type */
  --font-sans: "Inter Tight", -apple-system, BlinkMacSystemFont, "Avenir Next", Avenir, "Segoe UI", "Helvetica Neue", Helvetica, Cantarell, Ubuntu, Roboto, Noto, Arial, sans-serif;
  --fw-light: 300;
  --fw-regular: 500;           /* original "400" renders with the 500 file */
  --fs-punchline: 9.5vw;
  --fs-cta: 6.5vw;
  --fs-menu: 7.2rem;
  --fs-banner: 11vw;
  --fs-footer-head: 5vw;
  --fs-row: 2.5rem;
  --fs-social: 2.1875rem;
  --fs-quicknav: 1.25rem;
  --fs-label: 1.25rem;
  --fs-body: 1rem;
  --fs-body-s: 0.875rem;
  --fs-clock: 1rem;
  --fs-micro: 0.6875rem;
  --lh-punchline: 0.8666;
  --lh-cta: 0.7;
  --lh-menu: 0.75;
  --lh-body: 1.5;

  /* space + grid */
  --space-1: 0.625rem;
  --space-2: 1.25rem;
  --space-3: 1.875rem;
  --space-4: 2.5rem;
  --space-5: 3.125rem;
  --space-8: 5rem;
  --space-12: 7.5rem;
  --space-16: 10rem;
  --space-24: 15rem;
  --rail: 13.125rem;
  --col: calc((100vw - var(--rail)) / 20);
  --header-h: 3.125rem;
  --gutter: var(--space-1);

  /* radius, border, focus */
  --radius-0: 0;
  --radius-sm: 1.25rem;
  --radius-md: 1.875rem;
  --radius-lg: 2.5rem;
  --radius-xl: 3.5rem;
  --radius-pill: 999em;
  --stroke-button: 2px;
  --stroke-button-thick: 3px;
  --hairline: 1px solid var(--border);
  --focus-ring: 3px solid #D3FD50;
  --focus-offset: 4px;

  /* motion */
  --ease-out-cubic: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-out-circ: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-power2-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-power2-inout: cubic-bezier(0.455, 0.03, 0.515, 0.955);
  --dur-micro: 150ms;
  --dur-wipe: 200ms;
  --dur-small: 300ms;
  --dur-medium: 600ms;
  --dur-large: 900ms;
  --dur-xl: 1500ms;
  --stagger-line: 135ms;

  /* layers */
  --z-film: 10;
  --z-content: 20;
  --z-menu: 800;
  --z-loader: 850;
  --z-header: 900;
  --z-modal: 1000;
  --z-skip: 1100;
}

/* Root font-size steps (observed, min-width) */
html { font-size: 14px; }
@media (min-width: 1000px) { html { font-size: 15px; } }
@media (min-width: 1200px) { html { font-size: 16px; } }
@media (min-width: 1600px) { html { font-size: 17px; } }
@media (min-width: 2000px) { html { font-size: 18px; } }
@media (min-width: 2400px) { html { font-size: 20px; } }

/* Component overrides (observed, max-width) */
@media (max-width: 999px) { :root { --fs-punchline: 12vw; --fs-cta: 10.5vw; --fs-menu: 14vw; --fs-body-s: 1rem; } }
@media (max-width: 699px) { :root { --fs-punchline: 11vw; --fs-row: 1.25rem; } }
@media (max-aspect-ratio: 1/1) { :root { --fs-footer-head: 10vw; } }

/* Light theme (observed html default; used by #projets in the build) */
html[data-theme="light"] {
  --bg-base: #FFFFFF;
  --text-primary: #000000;
  --text-secondary: #666666;
  --border: rgba(0, 0, 0, 0.2);
}

/* Breakpoints (observed):
   (max-width: 699px) mobile · (max-width: 999px) tablet-portrait and below
   (min-width: 1000px) · (min-width: 1200px) · (min-width: 1400px) clock size
   (min-width: 1600px) · (min-width: 2000px) · (min-width: 2400px)
   (max-aspect-ratio: 1/1) portrait · (min-aspect-ratio: 1/1) landscape
   (hover: hover) and (pointer: fine) → hover-only effects              */
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. All widths are fractions of the viewport.
- **Page gutter:** `var(--gutter)` = `0.625rem` on both sides at every breakpoint (observed `.o-container { padding: 0.625rem }`).
- **Grid:** implicit 20-column grid on `(100vw - 13.125rem)`. Explicit where needed: `display: grid; grid-template-columns: repeat(20, minmax(0, 1fr)); column-gap: var(--space-1);` (observed on blog/details; the build uses it in `#projets` head and the footer). Column width helper: `--col: calc((100vw - var(--rail)) / 20)`.
- **Breakpoints:** the original is mixed: root font-size steps are `min-width`; component overrides are `max-width: 999px` and `max-width: 699px`; orientation uses `max-aspect-ratio: 1/1` / `min-aspect-ratio: 1/1`. The build MUST follow the same split: write desktop component styles as the default, then `(max-width: 999px)` and `(max-width: 699px)` overrides; root font-size steps are `min-width`.

| Name | Query | Root font-size |
| --- | --- | --- |
| mobile | `(max-width: 699px)` | 14px |
| tablet | `(min-width: 700px) and (max-width: 999px)` (written as `max-width: 999px` override) | 14px |
| desktop S | `(min-width: 1000px)` | 15px |
| desktop | `(min-width: 1200px)` | 16px |
| wide | `(min-width: 1600px)` | 17px |
| ultrawide | `(min-width: 2000px)` | 18px |
| 4K | `(min-width: 2400px)` | 20px |

- **Vertical rhythm:** multiples of 10px; sections separated by `15rem` desktop / `5rem` mobile (observed section margins).

Page flow, top to bottom: `#loader` (fixed, covers everything until loaded) → `#header` (fixed) → `#menu` (fixed, closed) → `.c-home_background` (fixed film, behind content) → `#accueil` (100svh title card: H1, paragraph, CTAs, clock) → `#projets` (spec, light theme project rows) → `#banniere` (spec, rotated lime marquee) → `#contact` (spec, black footer) → `#video-modal` (fixed, closed).

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass (missing in the original).
- **Box:** `position: fixed; top: var(--space-1); left: var(--space-1); z-index: var(--z-skip); transform: translateY(-200%)`; on `:focus-visible` `transform: none`.
- **Contents:** `<a class="skip-link c-button" href="#contenu">` copy `skip.label`; `font-size: var(--fs-label); background: var(--bg-base); color: var(--text-primary)`.

### 1. Loader (`#loader.c-loader`)

- **Purpose:** cover the first paint, then reveal the page with a column wipe.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader); display: flex; pointer-events: all` while `html.is-loading`; `pointer-events: none` after `is-loaded`. `cursor: wait` on `html.is-loading`.
- **Contents:**
  1. `.c-loader_veil` — `position: absolute; inset: 0; background: var(--bg-elevated); opacity: 0.8`; fades to 0 over `--dur-medium` `--ease-out-cubic` on `is-loaded`.
  2. Five `.c-loader_col` — `background: var(--bg-base); height: 100%; margin-left: -1px` (removes seams); `flex-grow: 4, 4, 6, 3, 3` (observed proportions 4/20, 4/20, 6/20, 3/20, 3/20); `transform-origin: top center; transform: scaleY(1)`; on `is-loaded` → `scaleY(0)` over `--dur-small` `--ease-out-cubic` with delays col5 75ms, col4 120ms, col3 165ms, col2 210ms, col1 255ms (right-to-left, observed).
  3. `.c-loader_spinner` — `position: absolute; right: var(--space-2); bottom: var(--space-2); width: 2.5rem; height: 2.5rem; display: flex; align-items: flex-end; z-index: 1`; four `<i>` bars `flex-grow: 1; height: 100%; margin-left: -1px; background: var(--text-primary); transform-origin: bottom center; animation: loaderSpinnerCol 1s var(--ease-out-cubic) infinite` with delays `-0.1s, -0.2s, -0.3s, -0.4s`; spinner hides (`opacity: 0`, 300ms) on `is-loaded`.
- **Responsive:** `(max-width: 999px)` 3 columns of equal `flex-grow: 1` (cols 4–5 `display: none`); `(max-width: 699px)` 2 columns (col 3 also hidden). Delays of the visible columns stay 75ms/120ms/165ms right-to-left.
- **Motion:** Animations → `k72-load`.

### 2. Header (`#header.c-header`)

- **Purpose:** wordmark, quick navigation, menu trigger.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; height: 0; z-index: var(--z-header); color: var(--text-primary)` (children are absolutely positioned; the header itself takes no space). Colour follows the theme (`#FFFFFF` dark, `#000000` light) and is forced white while `html.has-menu-opened` or `html.is-loading`.
- **Contents:**
  1. `<a class="c-header_logo" href="#accueil">` — `position: absolute; top: 0; left: var(--space-1); width: 7.3125rem; height: var(--header-h); display: flex; align-items: center`; text `brand.wordmark` in `--font-sans` 500, `font-size: 2.25rem; line-height: 1; letter-spacing: -0.02em` (spec wordmark sizing to fill the observed 117×50 box); `aria-label` copy `brand.label`.
  2. `<nav class="c-header_quicknav" aria-label>` — `position: absolute; top: 0; left: calc(var(--col) * 6 + 7.5rem)` (spec placement); `display: flex; gap: var(--space-1); align-items: flex-start`. Two `<a class="c-header_quicknav_link">`:
     - item 1: `width: calc(var(--col) * 4); height: 3.4375rem` (observed 55px), copy `quicknav.projects`;
     - item 2: `width: calc(var(--col) * 6); height: 5.625rem` (observed 90px), copy `quicknav.agency`.
     Each: `display: flex; align-items: flex-end; padding: 0 var(--space-1) var(--space-1); background: var(--bg-base)`-coloured `::before` that is always `#000000` (spec: black tab in both themes); label `font-size: var(--fs-quicknav); line-height: 0.9; text-transform: uppercase; color: #FFFFFF; position: relative; z-index: 2`. Lime `::after` wipe on hover (Components → Quicknav link). Hidden `(max-width: 999px)` (spec).
  3. `<button class="c-header_menu-btn" aria-expanded="false" aria-controls="menu">` — `position: absolute; top: 0; right: 0; width: calc(var(--col) * 3 + 2.5rem); min-width: 8rem; height: var(--header-h); background: #000000; color: #FFFFFF; display: flex; align-items: center; justify-content: space-between; padding: 0 1.5625rem 0 var(--space-1); border: 0`; label `<span>` copy `menu.button` uppercase `font-size: var(--fs-label)`; burger SVG right.
- **Motion:** quicknav items enter from `translateY(-100%)` → 0 over `--dur-medium` `--ease-out-cubic`, delays 300ms (item 1) and 150ms (item 2) after `is-ready` (observed); hide again (`translateY(-100%)`) when `html.hide-quicknav` (scrollY > 200).
- **Responsive:** `(max-width: 999px)` quicknav hidden; menu button `width: auto; min-width: 7rem`.

### 3. Menu (`#menu.c-menu`)

- **Purpose:** full-screen navigation.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu); visibility: hidden; pointer-events: none`; `html.has-menu-opened` → `visibility: visible; pointer-events: all`. Use `inert` on `#menu` while closed.
- **Contents:**
  1. `.c-menu_bg` — `position: absolute; inset: 0; display: flex`; `::before` veil `background: var(--veil-menu)`, `opacity 0 → 1` over 600ms; five `.c-menu_bg_col` (`flex-grow` 4,4,6,3,3; `background: #000000; margin-left: -1px`) dropping `translateY(-100%) → 0` over 300ms `--ease-out-cubic`, delays col5 75ms → col1 255ms (observed).
  2. `.c-menu_langswitcher` — `position: absolute; top: var(--space-1); left: var(--space-1); font-size: var(--fs-label); text-transform: uppercase`; `<span class="-active">FR</span>` (`--text-primary`), separator `/` (`--text-muted`, `aria-hidden`), `<a class="-link" href="#" lang="en">EN</a>` (`--text-secondary`, lime on hover/focus); fades in 300ms after 300ms.
  3. `<button class="c-menu_close" aria-label>` — `position: absolute; top: 0; right: 0; width: 8.125rem; height: 8.125rem; color: #FFFFFF; background: transparent; border: 0`; close SVG; enters `translateX(100%) → 0` 300ms; copy `menu.close`.
  4. `<nav class="c-menu_nav" aria-label>` — `position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%)`; `<ul class="c-menu_main-nav">` with four `<li class="c-menu_main-nav_item">` (`border-top: var(--hairline)`; last also `border-bottom`; `perspective` set on the li as `transform: perspective(80vw) rotateX(90deg)` → `rotateX(0)`), each holding a `.c-menu_main-nav_link` (Components → Menu link). Copy `menu.links[0..3]`.
  5. `.c-menu_footer` — `position: absolute; left: var(--space-1); right: var(--space-1); bottom: var(--space-1); display: grid; grid-template-columns: 1fr auto 1fr; gap: var(--space-1); align-items: center`; columns: legal links (`--fs-micro`, uppercase, `display: flex; gap: var(--space-2)`), clock (Components → Clock), socials (right-aligned `.c-socials`). `opacity 0 → 1` 600ms after 450ms. Hidden `(max-width: 999px)` (observed).
- **Responsive:** `(max-width: 999px)` 3 bg columns; `(max-width: 699px)` 2; close button `4rem` square; links `14vw`.

### 4. Background film (`.c-home_background`)

- **Purpose:** the looping film behind the title card.
- **Box:** `<figure class="c-home_background" aria-hidden="true">` `position: fixed; inset: 0; margin: 0; z-index: var(--z-film); background: var(--bg-subtle); overflow: hidden; transform: scale(1.5); transform-origin: center`; `html.is-loaded` → `transform: scale(1)` over `--dur-large` `--ease-out-quart` (observed 1.5 → 1).
- **Contents:** `<canvas id="film" class="c-home_film">` `width: 100%; height: 100%; display: block` drawn by Behavior → Hero film; `::after` overlay `background: var(--film-shade)` (spec, keeps white H1 ≥ 7:1).
- **Responsive:** none (always covers).
- **Note:** it stays fixed; later sections have opaque backgrounds and `position: relative; z-index: var(--z-content)` so they scroll over it.

### 5. Hero title card (`#accueil.c-home`)

- **Purpose:** the whole first impression: punchline, paragraph, two choices, clock.
- **Box:** `<section id="accueil" class="c-home">` `position: relative; z-index: var(--z-content); min-height: 100svh` (observed JS sets `min-height = innerHeight`; `svh` replaces it); `display: flex; flex-direction: column; justify-content: center; align-items: center; padding: var(--space-12) var(--gutter) var(--space-8)` (spec vertical distribution); background transparent (film shows through).
- **Contents:**
  1. `<h1 class="c-home_punchline">` — role Display, colour `--text-primary`, `text-align: center` (observed centred), `padding: 0 10vw` (observed `0 144px` at 1440 = 10vw; spec: 0 at ≤699px), `margin: 0`. Three `.tl-item` lines:
     - line 1: copy `hero.line1`.
     - line 2 (`.tl-item.-allow-overflow`): copy `hero.line2a`, then `<canvas class="c-home_monitor" aria-hidden="true">` (Components → Monitor), then copy `hero.line2b`.
     - line 3 (`.tl-item.-allow-overflow`): copy `hero.line3a`, then `<mark class="c-circle">` containing copy `hero.line3b` and the ellipse SVG (Components → Circle).
  2. `<p class="c-home_text">` — role Body S, colour `--text-primary`, `text-align: left`, `width: calc(var(--col) * 4 + 1.25rem)` at 1000–1599px (spec) and `calc(var(--col) * 3 + 1.25rem)` from 1600px (observed); `align-self: flex-end; margin: var(--space-4) 10vw 0 0` (spec: right edge aligned with the H1 padding); copy `hero.text`.
  3. `<ul class="c-home_ctas">` — `display: flex; flex-wrap: wrap; justify-content: center; list-style: none; padding: 0; margin: 0`; two `<li class="c-home_ctas_item">` each `margin: var(--space-4) var(--space-1) 0` (observed `2.5rem 0.625rem 0`), holding `<a class="c-button -thicker">` with `font-size: var(--fs-cta)`; copy `hero.cta1` (`href="#projets"`), `hero.cta2` (`href="#contact"`).
  4. `<p class="c-clock c-home_clock">` — `position: absolute; left: var(--gutter); bottom: var(--gutter)`; Components → Clock. Hidden `(max-width: 999px)` (observed).
- **Decoration:** none beyond the film, monitor and ellipse.
- **Motion:** Animations → `k72-load` (lines, text, CTAs, clock, monitor, circle).
- **Responsive:** `(max-width: 999px)`: H1 `12vw`, CTAs `10.5vw` and wrap to two rows centred, paragraph `width: 18.75rem; max-width: 100%; align-self: center; margin-right: 0` (observed 18.75rem on mobile), clock hidden. `(max-width: 699px)`: H1 `11vw` (spec), `padding: 0`. At 320px no line overflows (see Responsive Behavior).

### 6. Projects (`#projets.c-projects`, spec composition)

- **Purpose:** show selected work with the observed lime row wipe (`.c-team_row` pattern) and the theme switch to light.
- **Box:** `position: relative; z-index: var(--z-content); background: var(--bg-base); color: var(--text-primary); padding: var(--space-16) var(--gutter) var(--space-24)`; `data-theme-section="light"`.
- **Contents:**
  1. `.c-projects_head` — 20-col grid: `<h2 class="c-label">` copy `projects.title` on columns `1 / 11`; `<p class="c-label">` copy `projects.count` on `11 / 17`; `<button class="c-button c-projects_reel" data-video-open>` copy `projects.reel` on `17 / 21`, `justify-self: end; font-size: var(--fs-label)`. `margin-bottom: var(--space-8)`.
  2. `<ol class="c-rows">` — `list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border)`; five `<li>` each containing `<a class="c-row" href="#projets">` (Components → Project row): index, name, discipline, year with dot. Copy `projects.rows[0..4]`.
- **Motion:** rows `.u-anim-scroll` (opacity 0 → 1, `translateY(-2.5rem)` → 0, 600ms `--ease-out-cubic`, `-delay-n` = 100ms × n); theme switch 600ms background / 300ms colour.
- **Responsive:** `(max-width: 699px)` head stacks (label, count, button each full width, `gap: var(--space-2)`); row grid collapses (see component).

### 7. Banner (`#banniere.c-banner-section`, spec composition of observed `.c-banner`)

- **Purpose:** a loud, rotated lime marquee linking to contact.
- **Box:** `position: relative; z-index: var(--z-content); background: var(--bg-base); padding: var(--space-24) 0; overflow: hidden` (the rotated band must not cause horizontal scroll).
- **Contents:** `<a class="c-banner" href="#contact">` — Components → Banner; copy `banner.text` (repeated 4× per inner, two inners).
- **Motion:** `bannerInner` 5s linear infinite; rotation `-5deg` scrolling down, `5deg` scrolling up (observed `[data-scroll-direction]`), transition `transform var(--dur-medium) var(--ease-out-cubic)` (spec).
- **Responsive:** padding `var(--space-8) 0` at `(max-width: 699px)`.

### 8. Footer (`#contact.c-footer`, spec composition of observed `.c-footer`)

- **Purpose:** contact call, legal, clock, back to top, socials.
- **Box:** `<footer id="contact" class="c-footer">` `position: relative; z-index: var(--z-content); background: #000000; color: #FFFFFF; padding: var(--space-1); min-height: 62vh` on `(min-aspect-ratio: 1/1)` (observed); `display: flex; flex-direction: column; justify-content: space-between`.
- **Contents:**
  1. `.c-footer_head` — `display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-2); font-size: var(--fs-footer-head); line-height: 0.86; text-transform: uppercase; padding-top: var(--space-8)`; `<h2>` copy `footer.title`; `<a class="c-button -thicker" href="mailto:bonjour@agence.example">` copy `footer.email` at `font-size: calc(var(--fs-footer-head) * 0.5)` (spec).
  2. `.c-socials` row — `margin-top: var(--space-4)`; four social pills, copy `footer.socials`.
  3. `.c-footer_foot` — `display: grid; grid-template-columns: 1fr auto 1fr; gap: var(--space-1); align-items: center; margin-top: var(--space-8); padding-top: var(--space-1); border-top: var(--hairline)` (observed 3 columns `[legals] [clock] [back-to-top]`):
     - legals: `<ul>` of three links + a `<button>` (consent options), `--fs-micro`, uppercase, `display: flex; flex-wrap: wrap; gap: var(--space-2)`; lime on hover/focus (observed `c-footer_legals_link`); copy `footer.legal[0..3]`.
     - clock: Components → Clock.
     - back-to-top: `<a class="c-footer_top-btn" href="#accueil">` `justify-self: end; font-size: 1.25rem; text-transform: uppercase; display: inline-flex; gap: 0.4em; align-items: center` + arrow icon; copy `footer.top`.
- **Responsive:** `(max-width: 999px)` `.c-footer_foot` becomes `grid-template-columns: 1fr auto` and the clock is hidden (observed); `(max-aspect-ratio: 1/1)` `min-height: auto`, head font `10vw`.

### 9. Video modal (`#video-modal.c-video-modal`)

- **Purpose:** play the showreel (observed component; the build plays a generated film instead of an iframe).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-modal); display: flex; align-items: center; justify-content: center; visibility: hidden`; `.is-open` → `visible`. `role="dialog" aria-modal="true" aria-labelledby="video-modal-title"`.
- **Contents:**
  1. `.c-video-modal_bg` — `position: absolute; inset: 0; background: var(--veil-modal); transform: scaleY(0); transform-origin: top center`; open → `scaleY(1)` 600ms `--ease-out-cubic`.
  2. `.c-video-modal_content` — `position: relative; width: 80%` (90% at `(max-width: 1199px)`).
  3. `.c-video-modal_inner` — `position: relative; padding-bottom: 56%; background: #000000; opacity: 0`; open → `opacity: 1` over 1s after 600ms (observed). Holds `<canvas class="c-video-modal_film">` (`position: absolute; inset: 0; width: 100%; height: 100%`) drawn by the same film renderer.
  4. `<h2 id="video-modal-title" class="u-sr">` copy `modal.title`.
  5. `<button class="c-video-modal_close">` — `position: absolute; top: var(--space-1); right: var(--space-1); font-size: var(--fs-label); text-transform: uppercase; color: #FFFFFF; background: none; border: 0`; enters `translateY(-100%) → 0`; copy `modal.close`.

### DOM skeleton

```html
<html lang="fr" data-theme="dark" class="no-js is-loading">
<body>
  <a class="skip-link c-button" href="#contenu"></a>
  <div id="loader" class="c-loader" aria-hidden="true">
    <div class="c-loader_veil"></div>
    <div class="c-loader_col"></div><div class="c-loader_col"></div><div class="c-loader_col"></div><div class="c-loader_col"></div><div class="c-loader_col"></div>
    <div class="c-loader_spinner"><i></i><i></i><i></i><i></i></div>
  </div>
  <header id="header" class="c-header">
    <a class="c-header_logo" href="#accueil" aria-label=""></a>
    <nav class="c-header_quicknav" aria-label="">
      <a class="c-header_quicknav_link -first" href="#projets"><span></span></a>
      <a class="c-header_quicknav_link -second" href="#contact"><span></span></a>
    </nav>
    <button class="c-header_menu-btn" type="button" aria-expanded="false" aria-controls="menu">
      <span class="c-header_menu-btn_label"></span>
      <svg class="c-icon-burger" viewBox="0 0 63 10" aria-hidden="true" focusable="false"></svg>
    </button>
  </header>
  <div id="menu" class="c-menu" inert>
    <div class="c-menu_bg"><i class="c-menu_bg_col"></i><!-- ×5 --></div>
    <p class="c-menu_langswitcher"><span class="-active"></span><span aria-hidden="true">/</span><a class="-link" href="#" lang="en"></a></p>
    <button class="c-menu_close" type="button" aria-label=""><svg viewBox="0 0 139 139" aria-hidden="true" focusable="false"></svg></button>
    <nav class="c-menu_nav" aria-label="">
      <ul class="c-menu_main-nav">
        <li class="c-menu_main-nav_item">
          <a class="c-menu_main-nav_link" href="#projets">
            <span class="c-menu_main-nav_label"></span>
            <span class="c-menu_main-nav_overlay" aria-hidden="true">
              <span class="c-menu_main-nav_overlay_inner">
                <span class="c-menu_marquee">
                  <span class="c-menu_marquee_group"><i class="c-pill-image -p1"></i><span></span><i class="c-pill-image -p2"></i><span></span></span>
                  <span class="c-menu_marquee_group"><i class="c-pill-image -p1"></i><span></span><i class="c-pill-image -p2"></i><span></span></span>
                </span>
              </span>
            </span>
          </a>
        </li>
        <!-- ×4: projets, agence (#accueil), contact (#contact, heart icon instead of pill images), blogue (#banniere) -->
      </ul>
    </nav>
    <div class="c-menu_footer">
      <ul class="c-menu_legals"></ul>
      <p class="c-clock"></p>
      <ul class="c-socials"></ul>
    </div>
  </div>
  <figure class="c-home_background" aria-hidden="true"><canvas id="film" class="c-home_film"></canvas></figure>
  <main id="contenu" tabindex="-1">
    <section id="accueil" class="c-home" aria-labelledby="hero-title">
      <h1 id="hero-title" class="c-home_punchline">
        <span class="tl-item"><span class="tl-outer"><span class="tl-inner"></span></span></span>
        <span class="tl-item -allow-overflow"><span class="tl-outer"><span class="tl-inner"> <canvas class="c-home_monitor" aria-hidden="true"></canvas> </span></span></span>
        <span class="tl-item -allow-overflow"><span class="tl-outer"><span class="tl-inner"> <mark class="c-circle"><span class="c-circle_word"></span><svg class="c-circle_svg" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><ellipse cx="50" cy="20" rx="49" ry="19" pathLength="1"/></svg></mark></span></span></span>
      </h1>
      <p class="c-home_text"></p>
      <ul class="c-home_ctas">
        <li class="c-home_ctas_item"><a class="c-button -thicker" href="#projets"></a></li>
        <li class="c-home_ctas_item"><a class="c-button -thicker" href="#contact"></a></li>
      </ul>
      <p class="c-clock c-home_clock"><svg class="c-clock_globe" viewBox="0 0 24 24" aria-hidden="true" focusable="false"></svg><span class="c-clock_city"></span><time class="c-clock_time" data-clock></time></p>
    </section>
    <section id="projets" class="c-projects" data-theme-section="light" aria-labelledby="projects-title">
      <div class="c-projects_head">
        <h2 id="projects-title" class="c-label"></h2>
        <p class="c-label"></p>
        <button class="c-button c-projects_reel" type="button" data-video-open aria-haspopup="dialog"></button>
      </div>
      <ol class="c-rows">
        <li class="u-anim-scroll"><a class="c-row" href="#projets"><span class="c-row_index"></span><span class="c-row_name"></span><span class="c-row_tag"></span><span class="c-row_year"><i class="c-dot" aria-hidden="true"></i></span></a></li>
        <!-- ×5 -->
      </ol>
    </section>
    <section id="banniere" class="c-banner-section" aria-label="">
      <a class="c-banner" href="#contact">
        <span class="c-banner_track">
          <span class="c-banner_inner"><span></span><span></span><span></span><span></span></span>
          <span class="c-banner_inner" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
        </span>
      </a>
    </section>
  </main>
  <footer id="contact" class="c-footer">
    <div class="c-footer_head"><h2></h2><a class="c-button -thicker" href="mailto:bonjour@agence.example"></a></div>
    <ul class="c-socials"><li class="c-socials_item"><a class="c-button c-socials_link" href="#"><span class="u-sr"></span><span aria-hidden="true"></span></a></li><!-- ×4 --></ul>
    <div class="c-footer_foot">
      <ul class="c-footer_legals"></ul>
      <p class="c-clock"></p>
      <a class="c-footer_top-btn" href="#accueil"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"></svg><span></span></a>
    </div>
  </footer>
  <div id="video-modal" class="c-video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" hidden>
    <div class="c-video-modal_bg"></div>
    <div class="c-video-modal_content"><div class="c-video-modal_inner"><canvas class="c-video-modal_film"></canvas></div></div>
    <h2 id="video-modal-title" class="u-sr"></h2>
    <button class="c-video-modal_close" type="button"></button>
  </div>
</body>
</html>
```

---

## Components

### Logo wordmark (`.c-header_logo`)

- **Anatomy:** text `K72` only (the original's monogram is an inline SVG; the build MUST NOT draw or trace it).
- **Size:** box `7.3125rem × 3.125rem`; text 500, `2.25rem`, `line-height: 1`, `letter-spacing: -0.02em`, colour `currentColor`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `currentColor` (theme) | none | none | `color var(--dur-small) var(--ease-out-cubic)` |
| Hover | none | `--accent` (dark theme) / `--text-on-light-dim` (light, spec) | none | none | `color var(--dur-micro)` |
| Focus-visible | none | as hover | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | none | — |
| Active / pressed | none | `currentColor` | none | `scale(0.97)` | `var(--dur-micro)` |
| Menu open | none | `#FFFFFF` | none | none | — |

### Button / pill (`.c-button`)

- **Anatomy:** `<a>` or `<button>`; uppercase label only. `display: inline-block; font-family: var(--font-sans); font-weight: 500; line-height: var(--lh-cta); padding: 0.22em 0.3em 0 0.3em; border: var(--stroke-button) solid currentColor; border-radius: var(--radius-pill); color: var(--text-primary); background: transparent; text-decoration: none; text-transform: uppercase; cursor: pointer` (observed values). The `0.22em` top padding is the optical-baseline correction for caps.
- **Variants:** `-thicker` (`border-width: var(--stroke-button-thick)`, observed on hero CTAs); `-dark-hover` (hover fills black with white text, 300ms; used for the reel button on the light section).
- **Font size:** set per instance (CTA `--fs-cta`, socials `--fs-social`, labels `--fs-label`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `currentColor` | `2px` (`3px` thicker) `currentColor` | none | `color var(--dur-micro) var(--ease-out-cubic)` |
| Hover (`(hover: hover)`) | transparent | `--accent` (border follows, it is `currentColor`) | lime | none | `color var(--dur-micro) var(--ease-out-cubic)` |
| Focus-visible | transparent | `--accent` | border lime + `outline: var(--focus-ring); outline-offset: var(--focus-offset)` (spec; original relies on colour only) | none | — |
| Active / pressed | `--accent` | `--on-accent` | lime | `scale(0.98)` (spec) | `var(--dur-micro)` |
| Disabled | transparent | `--text-muted` | `--text-muted` | none | `cursor: not-allowed` |

On the light theme section, lime text on white is forbidden: `html[data-theme="light"] .c-button:hover` uses the `-dark-hover` treatment (background `#000000`, text and border `#FFFFFF`, 21:1), 300ms.

### Quicknav link (`.c-header_quicknav_link`)

- **Anatomy:** black tab (`::before`, `position: absolute; inset: 0; background: #000000; z-index: 0`), lime wipe (`::after`, `position: absolute; inset: 0; background: var(--accent); transform: translateY(-102%); z-index: 1`), label `<span>` (`position: relative; z-index: 2`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | black tab | `#FFFFFF` | none | `::after` `translateY(-102%)` | `transform var(--dur-micro) var(--ease-out-cubic)` |
| Hover | lime fills from the top | `--on-accent` | none | `::after` `translateY(0)` | 150ms (observed) |
| Focus-visible | as hover | `--on-accent` | `outline: 3px solid #FFFFFF; outline-offset: -6px` (inset, spec) | `::after` `translateY(0)` | — |
| Active / pressed | lime | `--on-accent` | none | label `translateY(1px)` | — |
| Hidden (`html.hide-quicknav`) | — | — | — | whole link `translateY(-100%)` | `var(--dur-medium) var(--ease-out-cubic)` |

### Menu button (`.c-header_menu-btn`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#000000` | `#FFFFFF` (label + burger) | none | none | `color var(--dur-micro)` |
| Hover | `#000000` | `--accent` | none | burger lower line `translateX(-0.5rem)` (spec) | `var(--dur-micro) var(--ease-out-cubic)` |
| Focus-visible | `#000000` | `--accent` | `outline: var(--focus-ring); outline-offset: -4px` | none | — |
| Active / pressed | `--accent` | `--on-accent` | none | none | — |
| Open (`aria-expanded="true"`) | `#000000` | `#FFFFFF`; label text swaps to copy `menu.buttonOpen` | none | none | — |

### Menu link (`.c-menu_main-nav_link`)

- **Anatomy:** `display: block; position: relative; overflow: hidden; font-size: var(--fs-menu); line-height: var(--lh-menu); padding: 0.2em var(--gutter) 0; text-transform: uppercase; text-align: center; color: #FFFFFF; text-decoration: none`. Children: `.c-menu_main-nav_label` (the visible label), `.c-menu_main-nav_overlay` (`position: absolute; inset: 0; overflow: hidden; transform: translateY(101%)`) → `.c-menu_main-nav_overlay_inner` (`position: absolute; inset: 0; background: var(--accent); color: var(--on-accent); padding-top: 0.2em; transform: translateY(-101%)`) → `.c-menu_marquee` (`display: flex; width: max-content; animation: mainNavLoop 10s linear infinite`) with two identical `.c-menu_marquee_group` (`display: flex; align-items: center; gap: 0.3em; padding-right: 0.3em`). Each group: pill image, label, pill image, label. Per item `animation-delay: -2s, -4s, -6s, -8s` (observed).
- **Pill image (`.c-pill-image`):** `display: inline-block; width: 2em; height: 0.714em; border-radius: var(--radius-pill); background: <recipe pill.n>` (Substitution plan). On the Contact link the two pills are replaced by heart SVGs (`width: 1em; height: 0.714em`).
- **Direction-aware hover (pointer: fine only):** see Behavior → Menu link hover. Overlay and inner slide with opposite signs so the lime band appears to wipe across a static marquee.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | item hairline `--border` | overlay `translateY(±101%)`, inner `translateY(∓101%)` | `transform var(--dur-small) var(--ease-power2-out)` |
| Hover | lime band fills the row | `--on-accent` (marquee) | hairline | overlay `0`, inner `0` | 300ms (observed `HOVER_DURATION`) |
| Focus-visible | as hover (enter from top) | `--on-accent` | `outline: 3px solid #FFFFFF; outline-offset: -3px` | overlay `0`, inner `0` | — |
| Active / pressed | lime | `--on-accent` | hairline | marquee pauses (`animation-play-state: paused`) | — |
| Entering (menu opening) | — | — | — | li `perspective(80vw) rotateX(90deg)` → `rotateX(0)` | 600ms `--ease-out-cubic`, delays 300/360/420/480ms (observed) |

### Menu close (`.c-menu_close`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | stroke `#FFFFFF` | none | `translateX(0)` after open | `transform var(--dur-small) var(--ease-out-cubic)` |
| Hover | transparent | stroke `--accent` (observed) | none | `rotate(90deg)` (spec) | `var(--dur-small)` |
| Focus-visible | transparent | stroke `--accent` | `outline: var(--focus-ring); outline-offset: -8px` | none | — |
| Active / pressed | transparent | stroke `--accent` | none | `scale(0.95)` | — |
| Closed menu | — | — | — | `translateX(100%)` | — |

### Social pill (`.c-socials_link`)

- **Anatomy:** `.c-button` at `font-size: var(--fs-social)`, `margin: 0 0.1875rem` (observed 3px); label is a two-letter abbreviation in an `aria-hidden` span plus the full network name in a `.u-sr` span. States as `.c-button`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | `2px solid currentColor` | none | `color var(--dur-micro)` |
| Hover | transparent | `--accent` | lime | none | 150ms |
| Focus-visible | transparent | `--accent` | lime + `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | none | — |
| Active / pressed | `--accent` | `--on-accent` | lime | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Monitor (`.c-home_monitor`)

- **Anatomy:** inline `<canvas>` inside H1 line 2.
- **Size:** `display: inline-block; width: 1.66em; height: 0.73em; vertical-align: 0.04em; margin: 0 0.12em` (size observed; vertical-align and margin spec); at 1440 ≈ 227 × 99px. Canvas backing size = CSS size × `devicePixelRatio` (capped at 2).
- **Appearance:** film frame cropped "object-fit: cover", clipped to a stadium (corner radius = height / 2). No border.
- **Motion:** `monitorAppear` 900ms `--ease-out-quart` 500ms delay on `html.is-loaded` (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Before load | — | — | — | `translateY(-50%)`, `opacity: 0` | — |
| Default (loaded) | live film | — | none | `translateY(0)`, `opacity: 1` | keyframes `monitorAppear` |
| Hover / Focus / Active | not interactive | — | — | — | — |
| Menu open | film paused (last frame kept) | — | — | — | — |
| Reduced motion | static single frame | — | — | no appear motion | — |

### Circle (`.c-circle`)

- **Anatomy:** `<mark class="c-circle">` `position: relative; display: inline-block; background: none; color: inherit` → `.c-circle_word` (the word) + `<svg class="c-circle_svg">` `position: absolute; left: -0.12em; right: -0.12em; top: -0.02em; bottom: -0.16em; width: calc(100% + 0.24em); height: calc(100% + 0.18em); overflow: visible; pointer-events: none` (offsets spec).
- **Stroke:** `ellipse { fill: none; stroke: var(--accent); stroke-width: 2px; vector-effect: non-scaling-stroke; stroke-dasharray: 1; stroke-dashoffset: 1; }` (observed colour/width; `pathLength="1"` dash technique is the build's stand-in for DrawSVGPlugin).
- **Motion:** `html.is-ready .c-circle_svg ellipse { animation: circleLoop 8s linear 750ms infinite; }` and `html.is-ready .c-circle_svg { animation: circleFlip 16s step-end 750ms infinite; }` (observed 2s draw, 2s holds, mirrored redraw, 750ms start offset).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Before ready | none | word white | ellipse hidden (`dashoffset: 1`) | — | — |
| Drawing | none | white | ellipse draws 0 → 100 % over 2s | `scaleX(1)` | `--ease-power2-inout` inside keyframes |
| Holding | none | white | full ellipse | — | 2s |
| Mirrored cycle | none | white | erases and redraws | svg `scaleX(-1)` | step at cycle boundary |
| Reduced motion | none | white | full ellipse drawn, static (`dashoffset: 0`, no animation) | none | — |

### Clock (`.c-clock`)

- **Anatomy:** `display: inline-flex; align-items: center; font-size: var(--fs-clock); line-height: 1; text-transform: uppercase; font-variant-numeric: tabular-nums; margin: 0` → globe SVG (`1.5em`, `margin-right: 1em`) + `.c-clock_city` (copy `clock.city`, followed by `_`) + `<time class="c-clock_time" data-clock>` (`HH:MM:SS`, 24h).
- **Size:** `--fs-clock` 1rem, 1.25rem at `(min-width: 1400px)` (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | none | — |
| Updating | none | digits change every 250ms tick (only when the string changes) | none | none | none (no animation on digits) |
| Hover / Focus / Active | not interactive | — | — | — | — |
| Hidden | `(max-width: 999px)` home + footer instances `display: none` | — | — | — | — |
| Light theme | none | `#000000` | none | none | `color 0.3s` |

### Project row (`.c-row`, from observed `.c-team_row`)

- **Anatomy:** `<a class="c-row">` `position: relative; display: grid; grid-template-columns: calc(var(--col) * 2 + 1.25rem) 1fr calc(var(--col) * 4 + 2.5rem) calc(var(--col) * 2 + 1.25rem); align-items: baseline; gap: var(--space-1); padding: var(--space-1) var(--gutter); border-bottom: 1px solid var(--border); color: inherit; text-decoration: none; text-transform: uppercase; overflow: hidden`.
  - `::before` lime wipe: `content: ""; position: absolute; inset: 0; background: var(--accent); transform: scaleY(0); transform-origin: top center; z-index: 0` (observed).
  - Children `position: relative; z-index: 1`: `.c-row_index` (`--fs-label`, `--text-secondary`), `.c-row_name` (`--fs-row`, line-height 1, optical `::before` 0.023em), `.c-row_tag` (`--fs-label`), `.c-row_year` (`--fs-label`, `justify-self: end`, with `.c-dot` = `display: inline-block; width: 0.65em; height: 0.65em; border-radius: 50%; background: currentColor; margin-right: 0.3em; vertical-align: 0.05em`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-base` (white in light theme) | `--text-primary` | bottom `--border` | `::before scaleY(0)` | `transform var(--dur-small) var(--ease-out-cubic)` |
| Hover | lime wipes down from the top | `--on-accent` (all children, including index) | bottom `--border` | `::before scaleY(1)` | 300ms (observed) |
| Focus-visible | as hover | `--on-accent` | `outline: 3px solid #000000; outline-offset: -3px` | `scaleY(1)` | — |
| Active / pressed | lime | `--on-accent` | — | name `translateX(0.2em)` (spec) | `var(--dur-micro)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Banner (`.c-banner`)

- **Anatomy:** `<a class="c-banner">` `display: block; position: relative; width: 120vw; margin-left: -10vw; background: var(--accent); color: var(--on-accent); font-size: var(--fs-banner); line-height: 0.75; text-transform: uppercase; text-decoration: none; padding: 0.2em 0 0.05em; transform: rotate(-5deg); overflow: hidden` (observed width, margin, rotation). `::before` white wipe: `position: absolute; inset: 0; background: #FFFFFF; transform: scaleY(0); transform-origin: bottom center`. `.c-banner_track` `display: flex; width: max-content; position: relative; z-index: 1; animation: bannerInner 5s linear infinite` holding two identical `.c-banner_inner` (`display: flex; flex-shrink: 0; gap: 0.3em; padding-right: 0.3em`).
- **Note:** the observed CSS animates each `.c-banner_inner` by `-100%`; the build animates the track by `-50%` (one inner width), which is the same visual loop with less markup.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (scrolling down) | `--accent` | `--on-accent` | none | `rotate(-5deg)` | `transform var(--dur-medium) var(--ease-out-cubic)` |
| Scrolling up (`html[data-scroll-direction="up"]`) | `--accent` | `--on-accent` | none | `rotate(5deg)` | same |
| Hover | white wipes up from the bottom | `--on-accent` | none | `::before scaleY(1)` | 200ms (observed) |
| Focus-visible | as hover | `--on-accent` | `outline: var(--focus-ring); outline-offset: 6px` | — | — |
| Active / pressed | `#FFFFFF` | `--on-accent` | none | track `animation-play-state: paused` | — |

### Footer back-to-top (`.c-footer_top-btn`) and legal links

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#FFFFFF` | none | arrow `translateY(0)` | `color var(--dur-micro)` |
| Hover | none | `--accent` | none | arrow `translateY(-0.2em)` (spec) | 150ms |
| Focus-visible | none | `--accent` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | — | — |
| Active / pressed | none | `--accent` | none | arrow `translateY(-0.4em)` | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Video modal (`.c-video-modal`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Closed (`hidden`) | — | — | — | bg `scaleY(0)`, inner `opacity 0`, close `translateY(-100%)` | — |
| Opening / open (`.is-open`) | `--veil-modal` | `#FFFFFF` | none | bg `scaleY(1)` 600ms; inner `opacity 1` 1000ms after 600ms; close `translateY(0)` 300ms after 600ms | `--ease-out-cubic` |
| Close button hover | none | `--accent` | none | none | 150ms |
| Close button focus-visible | none | `--accent` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | — | — |
| Closing | — | — | — | reverse; `hidden` set after 250ms (observed `emptyTimeout`) + 600ms | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| modujs | unknown (ESM) | `js/app.js:48` (`node_modules/modujs/dist/main.esm.js`) | DOM module controller for `[data-module-*]` |
| modularLoad (custom) | — | `js/app.js:538` | SPA page loader; `enterDelay: 1000`, `transitions: { blog: {} }` |
| locomotive-scroll | 4.x (ESM) | `js/app.js:864` | `{ smooth: true, getDirection: true }`; `is-inview`, `data-scroll-direction`, `data-scroll-call` |
| smoothscroll-polyfill | unknown | `js/app.js:1408` | legacy browsers |
| GSAP core | 3.12.7 | `js/app.js:3573`, version string at `:6712` | timelines |
| GSAP CSSPlugin | 3.12.7 | `js/app.js:6734` | CSS tweens |
| GSAP DrawSVGPlugin | 3.12.7 | `js/app.js:7848` | ellipse draw (`Circle`) |
| GSAP SplitText | 3.12.7 | `js/app.js:8077`, used in `TextLines` (`:13882`) | line splitting |
| Swiper | 11.2.8 | `js/app.js:8955`; CSS header in `main.css:792–800` | inner-page galleries (`EffectCreative`) |
| Didomi | — | inline config in `homepage.html:48–138` | consent, themed with `#D3FD50`, French only |
| 6sense | — | `playwright/js/6si.min.js` (69 KB) | marketing tag |
| Google Tag Manager / GA4 | `GTM-MWC9BML6`, `G-89J4PRWZFW` | inline in HTML | analytics |
| privacy-center.org SDK | — | `<script src=".../loader.js?target_type=notice">` | consent notice |
| Vimeo player (iframe) | — | `VideoModal.openVideo()` host switch | modal video |
| polyfill.io bundle | — | `nomodule` script from cdnjs | legacy polyfills |
| Cloudflare challenge | — | static scrape blocked | bot protection |

Original JS modules (24, from `assets/scripts/modules.js`): AboutHero, Accordion, AccordionDetails, AudioGallery, CaptionGallery, Circle, ElasticList, GridHelper, Header, Home, ImageGallery, Load, MainNav, Monitor, PreviewBar, PreviewList, Scroll, Stack, TagSlider, Team, TextLines, Time, VideoModal, VideoThumb, VideoToggler. The homepage instantiates Load (m1), Header (m2), MainNav (m3), Time (m4), Home (m5), Monitor (m6), Time (m7), VideoModal (m8).

**Build allowances:** none. The sample MUST be vanilla JS in one IIFE:

- Smooth scrolling (Locomotive) is NOT reproduced; native scroll + IntersectionObserver provide `is-inview` and scroll direction.
- GSAP is NOT loaded; the ellipse draw uses SVG `pathLength` + CSS keyframes, the menu hover uses CSS transitions driven by inline transforms, text lines are authored by hand.
- No consent, analytics or tag scripts.
- If JS fails, the page renders fully (see Behavior → No-JS baseline).

---

## Animations (Catalog)

### CSS @keyframes

Observed keyframes in `tools/tmp/k72/css/main__691b85c4.css`:

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `loaderSpinnerCol` | `main__691b85c4.css:1771` | 1s | `cubic-bezier(0.215, 0.61, 0.355, 1)` infinite | `html:not(.is-loaded) .c-loader_spinner` |
| `mainNavLoop` | `main__691b85c4.css:2581` | not observed → 10s (spec) | linear infinite | menu link overlay marquee, delays -2/-4/-6/-8s |
| `monitorAppear` | `main__691b85c4.css:2791` | 900ms | `cubic-bezier(0.165, 0.84, 0.44, 1)`, delay 500ms | `html.is-loaded .c-home_monitor` |
| `showTeamListImageWrapper` | `main__691b85c4.css:3226` | 300ms | `--ease-out-cubic` | team row current (not built) |
| `showTeamListImage` | `main__691b85c4.css:3234` | 300ms | `--ease-out-cubic` | team row current (not built) |
| `teamFeaturedMemberLineInner` | `main__691b85c4.css:3468` | 8s | linear infinite | team name marquee (not built) |
| `teamFeaturedMemberLineInnerReversed` | `main__691b85c4.css:3476` | 8s | linear infinite | reverse marquee (not built) |
| `elasticListShow` | `main__691b85c4.css:3922` | ~600ms | cubic-bezier | elastic list item (not built) |
| `audioSamplePulse` | `main__691b85c4.css:5086` | 600ms | `--ease-out-cubic` infinite | audio sample (not built) |
| `bannerInner` | `main__691b85c4.css:5305` | 5s | linear infinite | `.c-banner_inner` |
| `previewBarUpdateField` | `main__691b85c4.css:5430` | 300ms | `--ease-out-cubic` | preview bar (not built) |
| `slide` | `main__691b85c4.css:5594` | 2s | linear infinite | blog tag slider (not built) |
| `circleLoop` | build (spec) | 8s | per-segment `--ease-power2-inout` | `html.is-ready .c-circle_svg ellipse` |
| `circleFlip` | build (spec) | 16s | `step-end` | `html.is-ready .c-circle_svg` |

Bodies the build needs:

```css
@keyframes loaderSpinnerCol {
  0%, 100% { transform: scale3d(1, 0.25, 1); }
  50%      { transform: scale3d(1, 1, 1); }
}

@keyframes mainNavLoop {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }   /* track holds two identical groups */
}

@keyframes monitorAppear {
  from { opacity: 0; transform: translate3d(0, -50%, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes bannerInner {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }   /* track holds two identical inners */
}

/* (spec) DrawSVG stand-in: draw 2s, hold 2s, erase 2s, hold 2s */
@keyframes circleLoop {
  0%   { stroke-dashoffset: 1;  animation-timing-function: cubic-bezier(0.455, 0.03, 0.515, 0.955); }
  25%  { stroke-dashoffset: 0; }
  50%  { stroke-dashoffset: 0;  animation-timing-function: cubic-bezier(0.455, 0.03, 0.515, 0.955); }
  75%  { stroke-dashoffset: -1; }
  100% { stroke-dashoffset: -1; }
}

/* (spec) mirror every other cycle, like the original scaleX(-1) ping-pong */
@keyframes circleFlip {
  0%   { transform: scaleX(1); }
  50%  { transform: scaleX(-1); }
  100% { transform: scaleX(1); }
}
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP (observed) | `Circle.play()` | `Home.init` + 750ms | `drawSVG "200% 200%" → "100%"`, 2s `power2.inOut`; loop `repeat: -1, repeatDelay: 2, delay: 2` with `scaleX: -1` mirror → build: CSS `circleLoop` / `circleFlip` |
| GSAP (observed) | `MainNav` hover | `mouseenter`/`mouseleave` (pointer: fine) | overlay `y: ±100% → 0`, inner opposite, 300ms `power2.out` → build: CSS transitions + inline transforms |
| rAF (observed) | `Monitor.update()` | continuous | canvas draw + `destination-in` stadium clip → build: same, from the generated film canvas |
| CSS classes (observed) | load lifecycle | `is-loading → is-loaded → is-ready` (+300ms) | timeline below |
| Locomotive (observed) | `is-inview`, `hide-quicknav` (>200px), `data-scroll-direction` | scroll | build: IntersectionObserver + scroll listener |
| Web Animations (observed) | `AccordionDetails` | click | not on homepage; not built |

**Timeline `k72-load`** (t = 0 at `is-loaded`; `is-loaded` is set at `max(window load, 600ms after DOMContentLoaded)` with a 3000ms safety cap — spec):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 300 | `.c-loader_col` | scaleY 1 → 0 (origin top) | `--ease-out-cubic` | 75, 120, 165, 210, 255 ms (col5 → col1) |
| 0 | 600 | `.c-loader_veil` | opacity 0.8 → 0 | `--ease-out-cubic` | — |
| 0 | 300 | `.c-loader_spinner` | opacity 1 → 0 | `--ease-out-cubic` | — |
| 0 | 900 | `.c-home_background` | scale 1.5 → 1 | `--ease-out-quart` | — |
| 500 | 900 | `.c-home_monitor` | translateY(-50%) → 0, opacity 0 → 1 | `--ease-out-quart` | — |
| 300 (`is-ready`) | 900 | `.tl-item:nth-child(n) .tl-inner` | translateY(-120%) → 0 | `--ease-out-quint` | 0, 135, 270 ms |
| 700 | 600 | `.c-home_text` | opacity 0 → 1, translateY(-2.5rem) → 0 | `--ease-out-cubic` | — (spec start) |
| 800 | 600 | `.c-home_ctas_item` | opacity 0 → 1, translateY(2.5rem) → 0 | `--ease-out-cubic` | +100 ms for item 2 (observed) |
| 1000 | 600 | `.c-home_clock` | opacity 0 → 1 | `--ease-out-cubic` | — (spec) |
| 450 / 600 | 600 | `.c-header_quicknav_link` | translateY(-100%) → 0 | `--ease-out-cubic` | item 2 at 450, item 1 at 600 (observed 150/300ms after `is-ready`) |
| 1050 (`is-ready` + 750) | 8000 loop | `.c-circle_svg ellipse` | dashoffset 1 → 0 → 0 → -1 | `--ease-power2-inout` | — |

CSS for the line reveal (observed structure):

```css
.tl-item { display: block; padding-top: 0.2em; margin-top: -0.2em; }
.tl-outer { display: block; overflow: hidden; padding-top: 0.2em; margin-top: -0.2em; }
.tl-item.-allow-overflow .tl-outer { overflow: visible; }
.tl-inner { display: block; white-space: nowrap; transform: translate3d(0, -120%, 0);
            transition: transform var(--dur-large) var(--ease-out-quint); }
html.is-ready .tl-inner { transform: translate3d(0, 0, 0); }
html.is-ready .tl-item:nth-child(2) .tl-inner { transition-delay: 135ms; }
html.is-ready .tl-item:nth-child(3) .tl-inner { transition-delay: 270ms; }
```

Lines with `-allow-overflow` still slide, but they are not clipped while sliding (observed trade-off that keeps the monitor and ellipse unclipped); the build adds `opacity: 0 → 1` over 300ms to those two lines so the unclipped slide does not show text above the H1 (spec).

**Timeline `menu-open`** (t = 0 at click; `html.has-menu-opened` added):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 600 | `.c-menu_bg::before` | opacity 0 → 1 | `--ease-out-cubic` | — |
| 75 | 300 | `.c-menu_bg_col` | translateY(-100%) → 0 | `--ease-out-cubic` | 75, 120, 165, 210, 255 (col5 → col1) |
| 0 | 300 | `.c-menu_close` | translateX(100%) → 0 | `--ease-out-cubic` | — |
| 300 | 300 | `.c-menu_langswitcher` | opacity 0 → 1 | `--ease-out-cubic` | — |
| 300 | 600 | `.c-menu_main-nav_item` | `perspective(80vw) rotateX(90deg)` → `rotateX(0)`; background `#000000 → transparent` | `--ease-out-cubic` | 300, 360, 420, 480 |
| 450 | 600 | `.c-menu_footer` | opacity 0 → 1 | `--ease-out-cubic` | — |

Close is the reverse with no stagger: everything returns in 300ms, then `inert` is restored.

### Page transitions

The original's `modularLoad` swaps `data-load-container` between routes (fetch + DOMParser, `enterDelay` 1000ms, `is-ready` re-added 300ms after `loaded`, blog route scrolls to top in 600ms). N/A for the one-page sample: all links are in-page anchors.

---

## Behavior & State

### No-JS baseline

- **Elements:** `html`, `#loader`, `.tl-inner`, `.u-anim-scroll`, `#menu`.
- **State:** markup ships `class="no-js is-loading"`; the first line of the script swaps `no-js` for `js`.
- **Rules:** under `.no-js`: `#loader { display: none }`, `.tl-inner, .c-home_text, .c-home_ctas_item, .u-anim-scroll, .c-home_monitor { transform: none; opacity: 1 }`, `.c-home_background { transform: none }`, ellipse fully drawn (`stroke-dashoffset: 0`), menu button hidden, footer contains the same anchors so navigation still works. All `is-*` driven hiding is scoped to `.js`.

### Load lifecycle

- **Elements:** `html`.
- **State:** `is-loading` (initial) → `is-loaded` → `is-ready`.
- **Events:** `DOMContentLoaded` → record `t0`; `window.load` → `ready = true`. Whichever is later of `ready` and `t0 + 600ms` (spec minimum so the column wipe is seen), with a 3000ms cap, triggers `loaded()`.
- **Pseudo-code:**
  1. `loaded()`: `html.classList.remove("is-loading"); html.classList.add("is-loaded")`.
  2. `setTimeout(() => html.classList.add("is-ready"), 300)` (observed).
  3. After 900ms set `#loader` `hidden` (all transitions done).
- **Edge cases:** reduced motion → call `loaded()` immediately and add `is-ready` in the same frame; columns hidden without transition.

### Hero film (generated stand-in for the video)

- **Elements:** `#film` (fixed background canvas); also drawn into `.c-video-modal_film` when the modal is open.
- **State:** `t` (seconds), `running` (bool), `w`, `h`, `dpr = Math.min(devicePixelRatio, 2)`.
- **Events:** `resize` (debounced 150ms) → set `canvas.width = innerWidth * dpr`, `canvas.height = innerHeight * dpr`; `requestAnimationFrame` loop while `running`; menu open → `running = false` (observed: video pauses on menu open); menu close → `running = true`; `visibilitychange` hidden → pause.
- **Pseudo-code (one frame):**
  1. `ctx.fillStyle = "#0D0D0D"; ctx.fillRect(0, 0, w, h)`.
  2. For three blobs `b` with colours `#3A2E25`, `#23313A`, `#4A4A4A`, radii `0.55w`, `0.45w`, `0.35w`, and phases `0`, `2.1`, `4.2`: centre `x = w * (0.5 + 0.32 * sin(t * 0.13 + phase))`, `y = h * (0.5 + 0.28 * cos(t * 0.11 + phase * 1.3))`; draw a radial gradient from the colour at alpha 0.9 to transparent; `globalCompositeOperation = "lighter"`.
  3. A moving light streak: `globalCompositeOperation = "source-over"`; linear gradient band 18 % of `h` tall, `rgba(255,255,255,0.06)` centre to transparent, `y = (t * 40) % (h * 1.4) - h * 0.2`.
  4. Grain: every 3rd frame, draw a pre-rendered 128×128 noise tile (`ImageData` with random grey 0–255 at alpha 10) as a pattern over the canvas.
  5. `t += dt` (seconds, from rAF timestamp).
- **Edge cases:** reduced motion → draw one frame at `t = 12` and stop; canvas unsupported → the figure's `--bg-subtle` + CSS fallback gradient `radial-gradient(60% 50% at 35% 40%, #3A2E25 0%, rgba(58, 46, 37, 0) 70%), radial-gradient(50% 50% at 70% 60%, #23313A 0%, rgba(35, 49, 58, 0) 70%), #0D0D0D` shows.

### Monitor

- **Elements:** `.c-home_monitor`, source `#film`.
- **State:** `cw`, `ch` (backing size), `src` canvas.
- **Events:** rAF (same loop as the film, after the film frame is drawn); `resize` → re-measure `getBoundingClientRect()` and set backing size × dpr.
- **Pseudo-code:**
  1. `ctx.clearRect(0, 0, cw, ch)`.
  2. Cover-fit: `srcRatio = src.width / src.height; dstRatio = cw / ch`. If `dstRatio > srcRatio`: `dw = cw; dh = cw / srcRatio; dx = 0; dy = -(dh - ch) / 2`; else `dh = ch; dw = ch * srcRatio; dy = 0; dx = -(dw - cw) / 2`. `ctx.drawImage(src, dx, dy, dw, dh)`.
  3. `ctx.globalCompositeOperation = "destination-in"`; `ctx.beginPath(); roundRect(ctx, 0, 0, cw, ch, ch / 2); ctx.fill()`; `ctx.globalCompositeOperation = "source-over"` (observed technique).
  4. `roundRect` polyfill: if `ctx.roundRect` is missing, build the path with `moveTo`/`arcTo` on four corners.
- **Edge cases:** reduced motion → draw once; menu open → skip frames (keep last).

### Theme switch

- **Elements:** `html`, `[data-theme-section="light"]` (`#projets`).
- **State:** `html[data-theme]` ∈ `dark | light`.
- **Events:** `IntersectionObserver` on `#projets` with `rootMargin: "-50% 0px -50% 0px"` (fires when the section crosses the viewport's horizontal centre line), `threshold: 0`.
- **Pseudo-code:** on entry `isIntersecting` → `html.dataset.theme = "light"`; else `"dark"`.
- **CSS:** `html { background: var(--bg-base); color: var(--text-primary); transition: color 0.3s var(--ease-out-cubic), background-color 0.6s var(--ease-out-cubic); }` (observed); sections use `background: var(--bg-base)` so they follow.
- **Edge cases:** menu open forces dark visuals for the header (`has-menu-opened`); reduced motion → no transition.

### Header scroll state

- **Elements:** `html`.
- **State:** `lastY`, `html.hide-quicknav` (scrollY > 200, observed), `html[data-scroll-direction]` ∈ `down | up`.
- **Events:** `scroll` (passive, rAF-throttled): direction = `scrollY > lastY ? "down" : "up"` (ignore deltas < 4px); toggle `hide-quicknav`; `lastY = scrollY`.
- **Edge cases:** run once on load; under `has-menu-opened` ignore scroll.

### Menu open / close

- **Elements:** `.c-header_menu-btn`, `#menu`, `.c-menu_close`, `.c-menu_main-nav_link`.
- **State:** `open = false`; `html.has-menu-opened`; `#menu[inert]`.
- **Events:**
  1. `click` menu button → `setOpen(!open)`.
  2. `click` close → `setOpen(false)`.
  3. `click` any menu link → `setOpen(false)` (observed: menu closes 500ms after navigation starts; the build closes immediately and lets the anchor jump).
  4. `keydown Escape` while open → `setOpen(false)`.
  5. `keydown Tab` while open → trap focus inside `#menu` (+ the menu button).
- **Pseudo-code `setOpen(v)`:** set `open`; toggle `html.has-menu-opened`; `menu.inert = !v`; button `aria-expanded = v` and label `menu.buttonOpen` / `menu.button`; `document.body.style.overflow = v ? "hidden" : ""`; film `running = !v`; if `v` focus the close button after 300ms, else focus the menu button.
- **Edge cases:** reduced motion → no flips or column drops (instant); resize while open → no change.

### Menu link hover (direction-aware)

- **Elements:** each `.c-menu_main-nav_link` → `.c-menu_main-nav_overlay`, `.c-menu_main-nav_overlay_inner`.
- **State:** per link `inside = false`.
- **Events (only if `matchMedia("(hover: hover) and (pointer: fine)").matches`, observed):**
  1. `mouseenter` → `fromTop = e.clientY < rect.top + rect.height / 2`; set overlay transform instantly (no transition) to `translateY(fromTop ? -101% : 101%)` and inner to the opposite; force reflow; re-enable transition (300ms `--ease-power2-out`); set both to `translateY(0)`.
  2. `mouseleave` → `toTop = e.clientY < rect.top + rect.height / 2`; overlay to `translateY(toTop ? -101% : 101%)`, inner opposite.
  3. `focus` → enter from the top; `blur` → leave to the bottom.
- **Edge cases:** touch / coarse pointer → no overlay (plain links); reduced motion → overlay appears/disappears without slide (opacity only).

### Clock

- **Elements:** every `[data-clock]`.
- **State:** `formatter = new Intl.DateTimeFormat("fr-CA", { timeZone: "America/Toronto", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })`; `last = ""`.
- **Events:** `setInterval(tick, 250)` (observed).
- **Pseudo-code:** `s = formatter.format(new Date()).replace(/\s/g, "")`; if `s !== last` → set `textContent` and `dateTime` on each `<time>`; `last = s`.
- **Edge cases:** `Intl` time zone unsupported → fall back to local time; output always `HH:MM:SS` with `:` separators (replace `h`/` ` if the locale inserts them).

### Scroll reveals (`.u-anim-scroll`)

- **Elements:** `.u-anim-scroll` (project rows, projects head, footer head).
- **State:** `.is-inview`.
- **Events:** `IntersectionObserver` `threshold: 0.2`, `rootMargin: "0px 0px -10% 0px"`; add `.is-inview` once and unobserve.
- **CSS:** `.js .u-anim-scroll { opacity: 0; transform: translate3d(0, -2.5rem, 0); transition: opacity var(--dur-medium) var(--ease-out-cubic), transform var(--dur-medium) var(--ease-out-cubic); }` `.u-anim-scroll.is-inview { opacity: 1; transform: none; }`; rows get `transition-delay: calc(var(--i) * 100ms)` with `--i` set inline 0–4 (observed `-delay-n` = 100ms steps).
- **Edge cases:** no IO / reduced motion → add `.is-inview` to all at once.

### Video modal

- **Elements:** `[data-video-open]`, `#video-modal`, `.c-video-modal_close`, `.c-video-modal_film`.
- **State:** `modalOpen = false`; `#video-modal[hidden]`, `.is-open`.
- **Events:** click opener → remove `hidden`, next frame add `.is-open`, start drawing the film into the modal canvas (after 500ms, observed `appendDelay`), focus the close button, trap focus; click close / `Escape` (observed) / click on `.c-video-modal_bg` → remove `.is-open`, stop modal drawing after 250ms (observed `emptyTimeout`), set `hidden` after 600ms, return focus to the opener.
- **Edge cases:** reduced motion → no scale/opacity transitions; single static frame in the modal.

---

## Assets

### 3D models

N/A — none in the dump. The "monitor" is a 2D canvas, not WebGL.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Lausanne | 300 | woff2 (24,088 B) + woff (36,804 B) | `https://k72.ca/assets/fonts/Lausanne-300.woff2` → `tmp/k72/fonts/Lausanne-300__01b7fa49.woff2` | yes (preloaded) |
| Lausanne | 500 | woff2 (19,208 B) + woff (29,648 B) | `https://k72.ca/assets/fonts/Lausanne-500.woff2` → `tmp/k72/fonts/Lausanne-500__39921038.woff2` | yes (preloaded) |
| swiper-icons | 400 | embedded in `main.css` | Swiper 11.2.8 | yes |

All `font-display: swap`.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tmp/k72/images/Capture_d’ecran_le_2025-09-17_a_18.11.25__4075979e.png` | PNG (served as JPG) | 1920 wide | 335,197 B | `https://k72.ca/images/caseStudies/Capture_d%E2%80%99ecran_le_2025-09-17_a_18.11.25.png?w=1920&fm=jpg&s=…` | hero poster |
| `tmp/k72/images/Thumbnail__7487ba43.png` | PNG | 640×290 | 237,926 B | `https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=…` | menu pill image (Projets) |
| `tmp/k72/images/50ff59cc…__59041124.png` | PNG | 640×290 | 208,912 B | `https://k72.ca/images/blog/blogImg/50ff59cc….png?w=640&h=290&s=…` | blog image |
| `tmp/k72/images/K72_article_ChatGPT_blogue__5c55aff7.jpg` | JPG | 640×290 | 42,148 B | `https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=…` | blog image |
| `tmp/k72/images/MEGGIE_640X290_2__d8106ee6.jpg` | JPG | 640×290 | 30,951 B | `https://k72.ca/images/teamMembers/MEGGIE_640X290_2.jpg?w=640&h=290&s=…` | menu pill image (Agence) |
| `tmp/k72/images/blank_copie_2__7ec3bd49.jpg` | JPG | 640×290 | 18,670 B | `https://k72.ca/images/teamMembers/blank_copie_2.jpg?…` | default portrait |
| `tmp/k72/images/PJC_SiteK72_Thumbnail_640x290__3275a303.jpg` | JPG | 640×290 | 41,420 B | `https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?…` | case thumbnail |
| `tmp/k72/images/opengraph_k72_large__903369d8.jpg` | JPG | not recorded | 36,709 B | `https://k72.ca/uploads/metadata/images/opengraph_k72_large.jpg` | OG image |
| `tmp/k72/images/favicon-16x16__f2264d29.png`, `favicon-32x32__25f01072.png`, `apple-touch-icon__fa01063c.png` | PNG | 16 / 32 / 180 | 576 / 833 / 1,589 B | `…/favicons/…` | favicons |
| `playwright/images/img__*.gif` × 8 | GIF | 1×1 | 43 B each | case-study URLs | lazy-load spacers |

### SVGs & icons

- Inline: header monogram (103×44 viewBox) and the H1 ellipse placeholder (replaced at runtime by the `Circle` module; server-side dash values `stroke-dasharray: 1120.67px, 435.449px; stroke-dashoffset: -870.397` for a 758×118.5 box).
- Files: `tmp/k72/svgs/sprite__f6be93e9.svg` (5,846 B, 10 symbols), `tmp/k72/svgs/safari-pinned-tab__f8d1aa0c.svg` (7,394 B).
- Icon system: custom sprite, stroke 2–3, square caps.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/media/69496b2d__c5022f5c` (7,070,986 B) | MP4 H.264 1080p | hero film from Vimeo progressive CDN; `muted playsinline loop`; also the Monitor's source |
| (none) | audio | `.c-audio-sample` exists in CSS; no audio file on the homepage |

Other: `tmp/k72/other/site__773f43dc.webmanifest` (492 B), `tmp/k72/js/app__33e5f4aa.js` (544,410 B), `tmp/k72/css/main__691b85c4.css` (176,450 B).

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Hero MP4 film + poster | procedural canvas film | Behavior → Hero film: base `#0D0D0D`, blobs `#3A2E25` / `#23313A` / `#4A4A4A` (radial, `lighter`), white streak at 6 %, grain tile alpha 10; overlay `rgba(0, 0, 0, 0.35)` |
| No-canvas fallback | CSS gradient | `radial-gradient(60% 50% at 35% 40%, #3A2E25 0%, rgba(58, 46, 37, 0) 70%), radial-gradient(50% 50% at 70% 60%, #23313A 0%, rgba(35, 49, 58, 0) 70%), #0D0D0D` on `.c-home_background` |
| Monitor source (same video) | the film canvas | drawn with cover-fit + stadium clip |
| Menu pill images (case / team thumbnails, 640×290) | CSS gradient pills | `.-p1 { background: linear-gradient(120deg, #3A2E25 0%, #8C6A4F 100%); }` `.-p2 { background: linear-gradient(120deg, #23313A 0%, #6F8A99 100%); }` `.-p3 { background: radial-gradient(circle at 30% 40%, #FFFFFF 0 12%, #4A4A4A 13% 100%); }` `.-p4 { background: repeating-linear-gradient(90deg, #000000 0 6px, #333333 6px 12px); }` |
| Contact link pills | heart SVG | Iconography → Heart, `fill: currentColor` (black on lime) |
| Monogram logo | text wordmark | `K72`, Inter Tight 500, `2.25rem`, `letter-spacing: -0.02em` |
| Sprite icons | inline SVGs written for the build | Iconography table |
| Showreel iframe | canvas film in the modal | same renderer, 16:9 box |
| Lausanne | Inter Tight 300 / 500 | Google Fonts link above |
| Favicon | SVG data URI | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23000000'/%3E%3Ccircle cx='8' cy='8' r='5' fill='none' stroke='%23D3FD50' stroke-width='2'/%3E%3C/svg%3E` |
| OG image | omitted | — |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Easings (observed): `--ease-out-cubic` for almost everything; `--ease-out-quart` for page-scale moments (film scale, monitor); `--ease-out-quint` for the first-paint line reveal; `--ease-out-circ` for accordions (not built); `--ease-power2-out` / `--ease-power2-inout` for the menu hover and ellipse.
- Durations: `--dur-micro` 150ms (hover colour, quicknav wipe), `--dur-wipe` 200ms (banner wipe), `--dur-small` 300ms (rows, menu hover, close), `--dur-medium` 600ms (entries, menu flips, theme bg), `--dur-large` 900ms (line reveal, film scale, monitor).
- Motion is class-driven: nothing animates before `is-loaded`; reveals after `is-ready` or `is-inview`.
- Only `transform` and `opacity` animate (plus `color` / `background-color` for hover and theme).

### Specific behaviors

- **Button hover:** colour (and therefore border) → `#D3FD50`, 150ms `--ease-out-cubic`.
- **Quicknav hover:** lime `::after` `translateY(-102%) → 0`, 150ms; label black.
- **Row hover:** lime `::before` `scaleY(0 → 1)` from the top, 300ms; text black.
- **Banner hover:** white `::before` `scaleY(0 → 1)` from the bottom, 200ms; scroll-up flips rotation `-5deg → 5deg`, 600ms.
- **Menu link hover:** lime overlay slides in from the entry side, 300ms `--ease-power2-out`; marquee loops 10s linear.
- **Menu open:** veil, columns, close, flips, footer — see `menu-open` timeline.
- **Hero entry:** see `k72-load` timeline (~1.6s total).
- **Cursor:** `cursor: wait` on `html.is-loading` (observed); `cursor: pointer` on links/buttons; no custom cursor on the homepage.
- **Selection:** lime background, black text.
- **Scroll:** native (`scroll-behavior: smooth` on `html`, spec, off under reduced motion); `scroll-padding-top: var(--header-h)`.

### Reduced motion

The original only honours `prefers-reduced-motion` in `AccordionDetails` (sets duration 0); loader spinner, ellipse loop, marquees, flips and line reveals keep running — an accessibility gap. The build does better:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; transition: none; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  .c-circle_svg ellipse { animation: none !important; stroke-dashoffset: 0; }
  .c-circle_svg { animation: none !important; }
  .c-menu_marquee, .c-banner_track { animation: none !important; transform: none; }
  .tl-inner, .c-home_text, .c-home_ctas_item, .u-anim-scroll { transform: none !important; opacity: 1 !important; }
  .c-home_background { transform: none !important; }
}
```

JS: `const reduce = matchMedia("(prefers-reduced-motion: reduce)")`. When it matches: skip the 600ms loader minimum, draw the film and monitor once, no direction-aware slide (opacity swap), clock still ticks (content change, not motion).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop (default styles) | none (≥ 1000px) | 0.625rem | 20 on `100vw - 13.125rem` | H1 9.5vw; CTAs 6.5vw; quicknav visible; clock visible; menu footer visible; 5 loader/menu columns |
| Root steps | `(min-width: 1200px)` / `(1600px)` / `(2000px)` / `(2400px)` | — | — | root 16 / 17 / 18 / 20px |
| Clock size | `(min-width: 1400px)` | — | — | clock 1.25rem |
| Tablet and below | `(max-width: 999px)` | 0.625rem | 20 | root 14px; H1 12vw; CTAs 10.5vw, wrap; paragraph 18.75rem centred; quicknav hidden; clocks hidden; menu footer hidden; menu links 14vw; 3 columns |
| Video modal | `(max-width: 1199px)` | — | — | modal content 90 % wide |
| Mobile | `(max-width: 699px)` | 0.625rem | 20 → rows collapse | H1 11vw, padding 0; row grid → 2 lines; 2 loader/menu columns; projects head stacks |
| Portrait | `(max-aspect-ratio: 1/1)` | — | — | footer head 10vw, footer `min-height: auto` |
| Landscape | `(min-aspect-ratio: 1/1)` | — | — | footer `min-height: 62vh` |

Per section:

- **Header:** logo and menu button at all sizes; quicknav only ≥ 1000px.
- **Hero:** H1 lines never wrap (`nowrap`); at 320px line 2 ≈ 8em × 35.2px = 282px ≤ 300px available. CTAs wrap to two centred rows below ~600px. Paragraph `max-width: 100%`.
- **Projects:** `(max-width: 699px)` `.c-row { grid-template-columns: 2.5rem 1fr auto; row-gap: 0.25rem }`, `.c-row_tag` moves to row 2 under the name (`grid-column: 2 / 3`), year stays right.
- **Banner:** the section clips the 120vw rotated band with `overflow: hidden`; nothing else changes.
- **Footer:** foot grid 3 → 2 columns ≤ 999px; head stacks on narrow widths (`flex-wrap`).
- **320px:** no horizontal overflow: `html, body { overflow-x: clip }` is allowed ONLY on `#banniere` (the rotated band); every other element must fit by its own sizing. The email pill uses `overflow-wrap: anywhere` and `max-width: 100%`.
- **Touch (`hover: none`):** no menu overlay slide (links stay white on black); row lime wipe shows on `:active` (tap) and `:focus-visible`; banner wipe on `:active`; buttons go lime on `:active`.

---

## Content & Voice

- **Language:** French (Québec). `lang="fr"` on `<html>`. A language switcher shows `FR / EN`; EN links to `#` in the sample.
- **Tone:** confident, slightly philosophical, short. Active voice, no exclamation marks, no superlatives, no rhetorical questions.
- **Sentence length:** H1 is one noun phrase over three lines (≈ 25–36 characters); the paragraph is 40–50 words in 2–3 sentences with one colon or em dash.
- **Capitalization:** UPPERCASE for every display, button, label, menu item, clock and legal link; sentence case only in paragraphs and row descriptions.
- **Punctuation:** French typography: non-breaking space before `:` `;` `?` `!` (`&nbsp;`), guillemets « » for quotes, em dash with spaces.
- **CTA vocabulary:** single nouns — Projets, Agence, Contact, Blogue, Menu, Fermer.
- **Typographic tics:** underscore joiners (`MONTRÉAL_14:02:40`), counts in parentheses after nav labels (`PROJETS (05)`).
- **Names:** all project and client names in the sample are fictional.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | K72 — Étude de design (échantillon) | 35 |
| `meta.description` | meta description | Étude d'une page d'agence : film plein écran, titre géant, ellipse lime et menu en colonnes. | 92 |
| `skip.label` | `.skip-link` | Aller au contenu | 16 |
| `brand.wordmark` | `.c-header_logo` | K72 | 3 |
| `brand.label` | logo `aria-label` | K72, retour à l'accueil | 23 |
| `quicknav.label` | quicknav `aria-label` | Navigation rapide | 17 |
| `quicknav.projects` | quicknav 1 | Projets (05) | 12 |
| `quicknav.agency` | quicknav 2 | Agence | 6 |
| `menu.button` | menu button label | Menu | 4 |
| `menu.buttonOpen` | menu button label (open) | Fermer | 6 |
| `menu.close` | `.c-menu_close` `aria-label` | Fermer le menu | 14 |
| `menu.navLabel` | menu nav `aria-label` | Navigation principale | 21 |
| `menu.lang` | langswitcher | FR / EN | 7 |
| `menu.links[0]` | menu link 1 (`#projets`) | Projets | 7 |
| `menu.links[1]` | menu link 2 (`#accueil`) | Agence | 6 |
| `menu.links[2]` | menu link 3 (`#contact`) | Contact | 7 |
| `menu.links[3]` | menu link 4 (`#banniere`) | Blogue | 6 |
| `hero.line1` | H1 line 1 | L'audace | 8 |
| `hero.line2a` | H1 line 2, before monitor | qui | 3 |
| `hero.line2b` | H1 line 2, after monitor | allume | 6 |
| `hero.line3a` | H1 line 3, before circle | la | 2 |
| `hero.line3b` | H1 line 3, circled word | fougue | 6 |
| `hero.text` | `.c-home_text` | Nous bâtissons des marques qui tiennent la distance. On écoute d'abord, on gratte l'idée jusqu'à l'os, puis on la pousse là où personne ne l'attendait. Pas de détour ni de jargon&nbsp;: une conversation franche, du premier croquis à la dernière image. | 247 |
| `hero.cta1` | CTA 1 (`#projets`) | Projets | 7 |
| `hero.cta2` | CTA 2 (`#contact`) | Agence | 6 |
| `clock.city` | `.c-clock_city` | Montréal | 8 |
| `projects.title` | `#projects-title` | Projets choisis | 15 |
| `projects.count` | count label | (05) | 4 |
| `projects.reel` | reel button | Voir la bobine | 14 |
| `projects.rows[0]` | row 1 (index · name · discipline · year) | 01 · Brume Nordique · Identité · 2026 | — |
| `projects.rows[1]` | row 2 | 02 · Atelier Saule · Campagne · 2025 | — |
| `projects.rows[2]` | row 3 | 03 · Coop Rivière · Plateforme web · 2025 | — |
| `projects.rows[3]` | row 4 | 04 · Maison Ferro · Motion · 2024 | — |
| `projects.rows[4]` | row 5 | 05 · Studio Pivot · Stratégie · 2023 | — |
| `banner.label` | `#banniere` `aria-label` | Démarrer un projet | 18 |
| `banner.text` | banner unit (×4 per inner) | Démarrons quelque chose — | 25 |
| `footer.title` | footer H2 | Parlons-en | 10 |
| `footer.email` | footer email pill | bonjour@agence.example | 22 |
| `footer.socials` | social pills (visible / sr) | FB / Facebook · IG / Instagram · IN / LinkedIn · BE / Behance (all `href="#"`) | — |
| `footer.legal[0]` | legal link | Confidentialité | 15 |
| `footer.legal[1]` | legal link | Avis | 4 |
| `footer.legal[2]` | legal link | Éthique | 7 |
| `footer.legal[3]` | legal button | Options de consentement | 23 |
| `footer.top` | back-to-top | Haut de page | 12 |
| `modal.title` | modal heading (sr only) | Bobine de l'agence | 18 |
| `modal.close` | modal close | Fermer | 6 |

H1 full reading order: "L'audace qui allume la fougue" (29 characters). The monitor canvas and the ellipse SVG are `aria-hidden`. The hero CTA 2 reads "Agence" but links to `#contact` because the sample has no agency section (spec).

---

## Information Architecture

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | title card homepage (observed) | `#accueil` |
| `/travail` (`/en/work`) | case-study index, 17 projects | `#projets` |
| `/agence` | about / team (about hero, team rows, featured member marquees) | CTA 2 / menu link 2 → `#accueil` and `#contact` |
| `/contact` | contact punchline, info columns, socials, lime banner | `#contact` |
| `/blogue` | blog list (20-col header, filter pills, cards with 50px radius) | menu link 4 → `#banniere` |
| `/politique-de-confidentialite`, `/avis-de-confidentialite` | legal | `href="#"` |
| external ethics, social profiles | external | `href="#"` |

`data-template` values observed: `home`, `case-study-list`, `case-study-details` (the last two turn the custom scrollbar thumb lime). The sample uses `data-template="home"` on `<html>`. All links are in-page anchors; no request leaves the page.

---

## Accessibility

- **Color contrast:** see Color → Pairings (white/black 21:1; lime/black 17.94:1; secondary `#999999` 7.37:1; light-theme dim `#666666` 5.74:1). The 30 % white (2.48:1) is never used for text that conveys information.
- **Original shortfalls and build fixes:**
  - No visible focus ring (colour change only) → build adds `outline: 3px solid #D3FD50; outline-offset: 4px` on dark, `3px solid #000000` on light/lime surfaces.
  - No skip link, no `<main>` → build adds both.
  - Only one heading on the page → build adds `h2` for projects, footer and the modal (sr-only).
  - Reduced motion mostly ignored → build honours it everywhere.
  - v1 contrast numbers were wrong (see Color); corrected.
- **Focus indicators:** `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }`; `html[data-theme="light"] :focus-visible, .c-row:focus-visible, .c-banner:focus-visible { outline-color: #000000; }`; `:focus:not(:focus-visible) { outline: none; }`.
- **Keyboard:** order = skip link → logo → quicknav (desktop) → menu button → H1 region (non-focusable) → CTA 1 → CTA 2 → reel button → 5 rows → banner → footer email → socials → legal → back-to-top. Menu: focus moves to close button on open; Tab cycles within the menu and the menu button; `Escape` closes; focus returns to the menu button. Modal: same pattern, `Escape` closes (observed).
- **Landmarks:** `<header>` banner; `<nav aria-label="Navigation rapide">`; `<nav aria-label="Navigation principale">` in the menu; `<main id="contenu" tabindex="-1">`; `<footer>` contentinfo; modal `role="dialog" aria-modal="true"`.
- **Language:** `lang="fr"`; the EN switcher link has `lang="en"` and `hreflang="en"`.
- **Motion:** see Reduced motion. The clock is not a live region (it would spam screen readers); its `<time>` is readable on demand.
- **Alt text:** no `<img>`; canvases and decorative SVGs carry `aria-hidden="true"`; social pills have full network names in `.u-sr`; the burger/close buttons have text labels.
- **Target size:** buttons ≥ 44×44px except legal links (≥ 24px tall via `padding: 0.4em 0`).
- **`inert`:** closed menu and modal are `inert`/`hidden` so their links are not tabbable.

---

## Build Specification

### Files

- `showcase/html/k72/index.html` — links `../../css/k72/style.css`
  and `../../js/k72/script.js` (two levels up, exactly).
- `showcase/css/k72/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/k72/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="fr" data-theme="dark" data-template="home" class="no-js is-loading">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>K72 — Étude de design (échantillon)</title>
  <meta name="description" content="Étude d'une page d'agence : film plein écran, titre géant, ellipse lime et menu en colonnes.">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23000000'/%3E%3Ccircle cx='8' cy='8' r='5' fill='none' stroke='%23D3FD50' stroke-width='2'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/k72/style.css">
  <script src="../../js/k72/script.js" defer></script>
</head>
```

No CDN scripts.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the Head block and the DOM skeleton; fill every string from the Copy deck (French, with `&nbsp;` before `:`).
2. Paste the Design Tokens block (root steps, max-width overrides, light theme) at the top of `style.css`.
3. Base: box-sizing, `html { background; color; font: var(--fw-regular) var(--fs-body)/var(--lh-body) var(--font-sans); transition }`, `body { margin: 0 }`, `::selection`, `.u-sr`, `:focus-visible`, `.c-button` and variants.
4. Loader (veil, five columns, spinner) and the `is-loading / is-loaded / is-ready` rules.
5. Header (logo, quicknav with wipes, menu button) and the full-screen menu (bg columns, langswitcher, close, four flipping links with marquee overlays, footer).
6. Background figure and film canvas; hero title card (text-lines structure, monitor, circle, paragraph, CTAs, clock).
7. Projects (light theme rows), banner, footer, video modal.
8. `@keyframes` (spinner, nav loop, monitor, banner, circle loop, circle flip) and the line-reveal / `u-anim-scroll` rules.
9. Media queries: `(max-width: 999px)`, `(max-width: 699px)`, aspect-ratio, `(min-width: 1400px)`, `(hover: hover) and (pointer: fine)`, `(hover: none)`; reduced motion last.
10. `script.js`: one IIFE — no-js swap, reduced-motion flag, load lifecycle, film renderer, monitor, clock, header scroll state, theme switch, menu (open/close/trap/Escape), direction-aware menu hover, reveals, modal, back-to-top.
11. Verify all Acceptance Criteria at 375, 768, 1440px and overflow at 320px.
12. Run `node tests/run-tests.js --slug k72` and fix failures.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site.
- Do not reuse the original punchline or a close paraphrase of it (the previous build reproduced the original H1 word for word); use `hero.line1`–`hero.line3b` exactly.
- Do not paraphrase the original paragraph's ideas sentence by sentence; use `hero.text`.
- Do not load Archivo or reference Lausanne; the only web font is Inter Tight 300/500.
- Do not render "400"-weight roles at 400; they are 500 (see Typography weight note). Only the H1 is 300.
- Do not left-align the H1; it is centred. Do not center the hero paragraph text; it is left-aligned in a narrow column pushed to the right edge.
- Do not let H1 lines wrap; each `.tl-inner` is `white-space: nowrap`.
- Do not draw the K72 monogram as SVG; the logo is the text `K72`.
- Do not use lime as text on white or anywhere in the light theme except as a row/banner fill under black text.
- Do not add a second accent colour, gradients on UI chrome, box-shadows or rounded corners on rows/sections.
- Do not use an `<iframe>`, `<video>` or external media URL; the film and the showreel are canvases.
- Do not load GSAP, Locomotive Scroll, Swiper or any CDN script.
- Do not let the rotated banner create horizontal scroll (clip it in `#banniere`).
- Do not leave the closed menu or modal focusable (`inert` / `hidden`).
- Do not use `rgba(255, 255, 255, 0.3)` for informative text; secondary text is `rgba(255, 255, 255, 0.6)`.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `.c-home_punchline` computes to 136.8px Inter Tight 300, line-height ≈ 118.55px, uppercase, `text-align: center`, colour `rgb(255, 255, 255)`.
- [ ] At 768×1024, the H1 computes to 92.16px (12vw); at 375×812 to 41.25px (11vw).
- [ ] At 1440×900, each hero CTA computes to 93.6px, weight 500, `border: 3px solid`, `border-radius` ≥ 999em equivalent (fully rounded ends), line-height 65.52px.
- [ ] Hovering a CTA turns its text and border `rgb(211, 253, 80)` within 150ms; no background fill appears.
- [ ] The monitor canvas inside H1 line 2 measures ≈ 227×100px at 1440×900, shows the moving film, and has fully rounded (stadium) ends.
- [ ] The ellipse around `hero.line3b` is stroked `rgb(211, 253, 80)` at 2px with no fill, draws itself in ~2s starting ~750ms after `is-ready`, and keeps cycling.
- [ ] `html` computes `font-size` 14px at 768 wide and 16px at 1440 wide.
- [ ] `::selection` is lime background with black text.
- [ ] No element has a `box-shadow`; no colour other than black, white, lime, the 1D1D1D veil and the film/pill gradient stops appears in the CSS.

### Structure

- [ ] DOM order: skip link, `#loader`, `header#header`, `#menu`, `.c-home_background`, `main#contenu` containing `#accueil`, `#projets`, `#banniere`; then `footer#contact`; then `#video-modal`.
- [ ] The H1 contains exactly three `.tl-item` lines with `.tl-outer > .tl-inner`, one `canvas.c-home_monitor` in line 2 and one `mark.c-circle` with an `ellipse[pathLength="1"]` in line 3.
- [ ] `#menu` contains five `.c-menu_bg_col` and four `.c-menu_main-nav_item`, each link holding a two-group marquee overlay.
- [ ] `#projets` contains five `.c-row` links with index, name, discipline and year; all names are from the copy deck.
- [ ] No text from the original site appears (spot-check the H1, paragraph and labels against the Copy deck).
- [ ] HTML links `../../css/k72/style.css` and `../../js/k72/script.js`; `node tests/run-tests.js --slug k72` passes.

### Behavior

- [ ] On load, `html` goes `is-loading → is-loaded → is-ready` (300ms apart); the loader columns collapse right-to-left (rightmost first, ~75ms steps) and the film scales from 1.5 to 1 over 900ms.
- [ ] H1 lines drop in from above with 0 / 135 / 270ms delays over 900ms.
- [ ] Clicking Menu adds `html.has-menu-opened`, columns drop, links flip in from `rotateX(90deg)` with 60ms stagger, focus lands on the close button; Escape closes and focus returns to the Menu button.
- [ ] With a mouse, entering a menu link from its lower half makes the lime overlay slide up from the bottom; entering from the upper half slides it down from the top.
- [ ] The clock shows `MONTRÉAL_HH:MM:SS` in Montréal time and updates at least once per second.
- [ ] Scrolling `#projets` across the viewport centre switches `html[data-theme]` to `light` (white background, black text) and back to `dark` after it.
- [ ] After scrolling past 200px, `html.hide-quicknav` is present and the quicknav tabs slide up out of view.
- [ ] Scrolling up flips the banner rotation from -5deg to 5deg.
- [ ] "Voir la bobine" opens the modal with the film canvas in a 16:9 box; Escape or Fermer closes it and returns focus to the button.
- [ ] With JS disabled, the H1, paragraph, CTAs, rows, banner and footer are visible and the loader is absent.

### Responsive

- [ ] At 320×640 `document.documentElement.scrollWidth` is 320 (no horizontal overflow), and no H1 line wraps.
- [ ] At ≤ 999px the quicknav and both clocks are hidden and the CTAs wrap to two centred rows.
- [ ] At ≤ 699px the loader and menu show 2 columns; at 700–999px 3 columns; at ≥ 1000px 5 columns.
- [ ] At ≤ 699px each `.c-row` shows the discipline under the name and the year at the right.
- [ ] On a touch device the menu links do not run the direction-aware overlay and rows show the lime fill only while pressed or focused.

### Accessibility

- [ ] Tab from the top shows the skip link first; activating it focuses `main#contenu`.
- [ ] Every focusable element shows a 3px outline on `:focus-visible` (lime on dark, black on light/lime).
- [ ] While the menu is closed none of its links can be reached with Tab (`inert`).
- [ ] With `prefers-reduced-motion: reduce`, the ellipse is fully drawn and static, marquees are still, the film is a still frame and all text is visible without transitions.
- [ ] Secondary text on black computes to `rgba(255, 255, 255, 0.6)` or brighter; no informative text uses 30 % white.
- [ ] `html[lang="fr"]` is set and the EN link carries `lang="en"`.

---

## Sources

- Homepage — https://k72.ca/ (via dump; not re-opened for v2)
- English mirror — https://k72.ca/en (linked; not captured)
- Main stylesheet — https://k72.ca/assets/styles/main.css?v=20240527152606 → `tools/tmp/k72/css/main__691b85c4.css` (176,450 B)
- App bundle — https://k72.ca/assets/scripts/app.js?v=20240527152606 → `tools/tmp/k72/js/app__33e5f4aa.js` (544,410 B)
- Sprite — https://k72.ca/assets/images/sprite.svg → `tools/tmp/k72/svgs/sprite__f6be93e9.svg`
- Fonts — https://k72.ca/assets/fonts/Lausanne-300.woff2, https://k72.ca/assets/fonts/Lausanne-500.woff2
- Web manifest — https://k72.ca/site.webmanifest
- Hero video — Vimeo progressive MP4 (1080p), see v1 for the signed URL; local `tools/tmp/k72/playwright/media/69496b2d__c5022f5c`
- Rendered DOM — `tools/tmp/k72/playwright/homepage.html` (38,179 B)
- Computed styles — `tools/tmp/k72/playwright/computed-styles.json` (19,705 B, 36 records at 1440×900)
- Screenshots in dump — `tools/tmp/k72/playwright/homepage.png`, `homepage-fullpage.png` (not in the repository; no repo-root screenshot exists for this site)
- Repository files — `websites/k72/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/k72/index.html`, `showcase/css/k72/style.css`, `showcase/js/k72/script.js` (previous build, used only to find drift)

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; full token block with root-size steps and theme overrides; contrast values recomputed (lime/black 17.94, 30 % white 2.48); weight-matching note (400 renders as 500); Lausanne → Inter Tight; video → procedural canvas film feeding the monitor; DrawSVG → `pathLength` keyframes; fictional French copy deck; three composed sections marked (spec); behaviors, timelines and acceptance criteria added.
- 2026-06-20 — Initial draft by design.md_gen agent (homepage dump; inner routes blocked by bot challenge).
