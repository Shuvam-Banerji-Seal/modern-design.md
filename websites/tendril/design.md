# Tendril — design.md

> A structured design specification of **https://tendril.ca** (served at
> `https://tendril.studio`), written so a human or agent can reconstruct
> its look-and-feel without seeing the original site, and so a small
> coding model can build a faithful sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/tendril/` (gitignored)
> **Build target:** `showcase/html/tendril/index.html`, `showcase/css/tendril/style.css`, `showcase/js/tendril/script.js`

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

Tendril is the portfolio site of a motion-design and CGI studio with offices in Toronto and São Paulo. The homepage is one long, austere scroll: a full-viewport showreel video sits fixed behind the page, a single oversized manifesto paragraph scrolls up over it about one and a quarter screens down, then a "flowing blocks" reel of square and widescreen media tiles steps across a four-column grid, and the page ends on a black footer slab with a rotating multilingual greeting, live office clocks and a newsletter field. The design is monochrome and typographic — white surface, black text, one grotesque family at two weights, no radii, no shadows, no borders — so the moving work is the only colour. Motion is slow and even, built on one ease-in-out curve: media tiles wipe open from the top, text fades in, the footer rises with a parallax lag.

**Category:** Studio portfolio (motion design / CGI reel)
**Primary surface observed:** Homepage only (other routes referenced in CSS/JS but not fetched)
**Tone:** confident, editorial, restrained, motion-forward
**Framework detected (if any):** WordPress (custom theme `tendril v1.36`) + jQuery 3.7.1 + smoothState + a bespoke `SmoothScroll` class; Vimeo Player API for the reel

### Signature traits (must survive any rebuild)

1. Monochrome surfaces: content on `--white` `#FFFFFF` in `--black` `#000000` text, footer as a solid `--black` slab with white text; the only chromatic colour is the lilac `--purple` `#C3BBD7`, used only for `::selection`.
2. One grotesque family (`--font-sans`, Hanken Grotesk in the build) at weights 400 and 600 only; the manifesto `.h1` is huge and tight — 68px/80px at ≥ 1440, `-0.02em`.
3. A fixed full-viewport showreel (`#homepage-splash`) behind the page that drifts up and scales slightly as you scroll; the manifesto starts `calc(var(--vh100) * 1.2 + var(--padding-top))` from the top, so the first screen is pure reel.
4. The "flowing blocks" reel: a 4-column grid (`--columns: 4`, gutter 20/32px, margin 20/40px) where media tiles of 1, 2 or 3 columns are offset across rows, with captions either below or to the right, and 200px between rows.
5. Media reveal: every tile wipes open with `clip-path: inset(0 0 100% 0) → inset(0 0 0 0)` plus opacity over 1s `--ease` with a 0.3s delay; text uses a 0.6s fade.
6. One easing curve for everything: `--ease` `cubic-bezier(0.65, 0, 0.35, 1)`; the only exception is the springy clock hands `--ease-spring` `cubic-bezier(0.1, 2.7, 0.58, 1)`.
7. The footer: a black slab that rises with a 0.8 parallax factor and fades in, a greeting that cycles through languages with a vertical slide, two live analogue clocks (30px white rings) and an underlined email field.
8. Links underline by drawing a 1px line left-to-right over 0.4s ease-out; no buttons with fills, no rounded corners, no shadows anywhere.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Is not:** a scroll-hijacking build. The original replaces native scrolling with a transform-driven engine; the sample keeps native scrolling and reproduces the eased feel only on the scroll-linked effects (splash, footer) — see Behavior & State.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--white` | `#FFFFFF` | `body`, hero (below the first viewport), reel |
| Background (elevated) | `--black` | `#000000` | footer slab, splash letterbox, mobile menu overlay, newsletter input |
| Background (subtle) | `--select-active` | `#D4D4D4` | observed only on the career-form select (`.search-choice-focus`); not used by the sample |
| Text (primary) | `--black` | `#000000` | all text on white |
| Text (on dark) | `--white` | `#FFFFFF` | footer, header over splash, mobile menu |
| Text (secondary) | `--grey-text` | `#707070` | (spec) captions' credit line on white; 4.95:1 — replaces `--grey` for text on white |
| Text (muted, observed) | `--grey` | `#808080` | `:root` token; build uses it for placeholder and secondary text on black (5.32:1) and the focused input underline |
| Hairline (observed) | `--lightgrey` | `#D0D0D0` | `:root` token (careers-list dividers on another route); the sample uses it only as the resting underline colour of footer links on black (spec) |
| Accent | `--purple` | `#C3BBD7` | `::selection` background only |
| Accent (selection text) | `--black` | `#000000` | (spec) selection text; observed is white, which is 1.84:1 on lilac |
| Error | `--red` | `#FF0000` | invalid field underline (observed) |
| Error text on black | `--red-text` | `#FF5A5A` | (spec) error message text in the footer form, 6.86:1 on black |
| Border (form underline, rest) | `--line-dark` | `rgba(255, 255, 255, 0.2)` | newsletter underline at rest |
| Border (form underline, focus) | `--grey` | `#808080` | focused underline (observed transition 0.2s) |
| Link underline (light) | `--black` | `#000000` | `a::after { border-bottom: 1px solid #000 }` |
| Link underline (dark) | `--white` | `#FFFFFF` | footer links |
| Focus ring | `--focus` | `#000000` / `#FFFFFF` | (spec) outline colour follows the surface: black on white, white on black |
| Splash reel blobs | `--reel-1` / `--reel-2` / `--reel-3` | `#4B5BFF` / `#FF7A3D` / `#C3BBD7` | (spec) colours of the generated showreel stand-in |

- **Usage ratios:** first viewport: splash reel ≈ 95 %, header text < 2 %. Typical mid-page viewport: `--white` ≈ 55 %, media tiles ≈ 40 %, `--black` text ≈ 5 %. Footer viewport: `--black` ≈ 90 %, `--white` text ≈ 10 %. `--purple` appears only while text is selected.
- **Pairings** (computed WCAG 2.x):

| Text | Background | Ratio | Use | Verdict |
| --- | --- | --- | --- | --- |
| `#000000` | `#FFFFFF` | 21.00:1 | all body copy, h1, captions | AAA |
| `#FFFFFF` | `#000000` | 21.00:1 | footer, menu, header over splash (splash base is black) | AAA |
| `#707070` | `#FFFFFF` | 4.95:1 | caption credit line (build) | AA |
| `#808080` | `#FFFFFF` | 3.95:1 | observed muted text on white | fails AA small — not used for text on white in the build |
| `#808080` | `#000000` | 5.32:1 | placeholder, footer secondary text | AA |
| `#D0D0D0` | `#000000` | 13.62:1 | footer link underline at rest | non-text, OK |
| `#000000` | `#C3BBD7` | 11.41:1 | selection (build) | AAA |
| `#FFFFFF` | `#C3BBD7` | 1.84:1 | selection (observed) | fails — replaced |
| `#FF5A5A` | `#000000` | 6.86:1 | form error text (build) | AA |
| `#FF0000` | `#000000` | 5.25:1 | observed error underline | non-text, OK |
| `rgba(255,255,255,0.2)` ≈ `#333333` | `#000000` | 1.66:1 | resting input underline | decorative; the field also has a visible label and a focus ring |

- **Theme switching:** none. There is no dark mode. The page switches surface by section: black splash (fixed) → white content → black footer. The header switches between "on dark" (white text, transparent) and "on light" (black text, white background) states by scroll position — see Behavior & State → Header states.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (`.h1`, manifesto, footer greeting + statement) | `var(--font-sans)` | 400 | `var(--fs-h1)` = `clamp(32px, 8.53vw, 42px)` → 48px → 68px | `var(--lh-h1)` = 42px → 64px → 80px | `-0.02em` |
| H2 (`.h2`, observed; not on the sample homepage) | `var(--font-sans)` | 600 | `var(--fs-h2)` = 24px → 28px → 32px | 30px → 38px → 48px | `normal` |
| Body L (`.para`: captions, nav, footer, form) | `var(--font-sans)` | 400 | `var(--fs-para)` = 20px → 25px | `var(--lh-para)` = 30px → 40px | `-0.02em` (computed `-0.5px` at 25px) |
| Body L strong (project title) | `var(--font-sans)` | 600 | `var(--fs-para)` | `var(--lh-para)` | `-0.02em` |
| Body (base) | `var(--font-sans)` | 400 | 16px | 1 | `normal` |
| Body S / caption credit (spec) | `var(--font-sans)` | 400 | `var(--fs-small)` = 16px | 24px | `0` |
| Label / button (`.para` submit) | `var(--font-sans)` | 400 | `var(--fs-para)` | `var(--lh-para)` | `-0.02em` |
| Menu link (mobile overlay) | `var(--font-sans)` | 400 | `var(--fs-menu)` = `clamp(32px, 8.53vw, 42px)` | 1.31 (observed 131 %) | `-0.02em` |
| Error message | `var(--font-sans)` | 400 | `var(--fs-error)` = 14px | 18px | `normal` |
| Wordmark (spec) | `var(--font-sans)` | 600 | `var(--fs-para)` | 1 | `-0.02em` |
| Clock time (spec) | `var(--font-sans)` | 400 | `var(--fs-para)` | `var(--lh-para)` | `-0.02em`, `tabular-nums` |

Resolved sizes (observed breakpoints: mobile ≤ 767, tablet/laptop 768–1439, desktop ≥ 1440; the `.para` step happens at 768):

| Token | 375px | 768px | 1024px | 1440px |
| --- | --- | --- | --- | --- |
| `--fs-h1` / `--lh-h1` | 32px / 42px (8.53vw = 31.99px, clamped to 32) | 48px / 64px | 48px / 64px | 68px / 80px |
| `--fs-h2` / line-height | 24px / 30px | 28px / 38px | 28px / 38px | 32px / 48px |
| `--fs-para` / `--lh-para` | 20px / 30px | 25px / 40px | 25px / 40px | 25px / 40px |
| `--fs-menu` | 32px | hidden (desktop nav) | hidden | hidden |

At 420px the mobile clamp reaches 35.8px; it hits its 42px cap at 492px and stays there to 767px.

- **Min-height rule (observed):** `.h1 { min-height: var(--lh-h1); }` — each display block is at least one line tall, which keeps the greeting rotator from collapsing.
- **Text-transform:** none anywhere. Project titles are title case as written; body is sentence case.
- **Numerals:** `font-variant-numeric: tabular-nums` on the clock time (spec).
- **text-wrap:** `pretty` on `.h1` and caption descriptions (spec); `balance` is NOT used (the manifesto must keep its ragged left-aligned paragraph shape).
- **Hyphenation:** none.
- **Split markup:** none on the homepage; the greeting rotator is one `<span>` per word.
- **Base:** `body { font-size: 16px; line-height: 1; font-weight: 400; color: var(--black); }` (observed reset).
- **Font smoothing:** `-webkit-font-smoothing: antialiased` on `body` (spec).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| HK Grotesque (self-hosted `HKGrotesk-*.woff2/woff/eot`, 300–700 + italics registered; 400 and 600 fetched) | Hanken Grotesk | 400, 600 | `"Hanken Grotesk", "Helvetica Neue", Arial, sans-serif` | it is the open-source continuation of the same grotesque by the same foundry lineage: identical proportions, x-height and apertures, so line lengths and the 68/80 rhythm match |

Exact link (MUST be used as-is):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&display=swap" rel="stylesheet">
```

Only weights 400 and 600 are used. Do not load italics or 300/500/700.

### Spacing & radius

- **Base unit:** none named; the system is built from four layout tokens (`--gutter`, `--margin`, `--padding-top`, `--padding-bottom`) plus a 4-column grid. Smaller gaps in the build use a 10px step scale (spec).
- **Scale:**

| Token | < 768 | 768–1439 | ≥ 1440 | Use |
| --- | --- | --- | --- | --- |
| `--margin` | 20px | 20px | 40px | page side padding (observed `20px / 40px`) |
| `--gutter` | 20px | 20px | 32px | column gap (observed `20px / 32px`) |
| `--padding-top` | 110px | 170px | 190px | hero offset add-on, footer top padding (observed) |
| `--padding-bottom` | 100px | 100px | 200px | hero bottom, page bottom (observed) |
| `--row-gap` | 80px (spec) | 120px (spec) | 200px | space between `.blocks` rows (observed `margin-bottom: 200px`) |
| `--header-pad` | 20px (spec) | 40px | 40px | header padding-top/bottom at the top of the page (observed 40 → 20 when sticky) |
| `--header-pad-sticky` | 20px | 20px | 20px | sticky header padding |
| `--sp-10` | 10px | 10px | 10px | (spec) small gaps: clock-to-time, error offset |
| `--sp-20` | 20px | 20px | 20px | (spec) caption top margin, form row gap |
| `--sp-40` | 40px | 40px | 40px | (spec) footer block gaps |
| `--sp-60` | 60px | 60px | 60px | (spec) footer section gaps |

- **Section padding:** hero `padding: calc(var(--vh100) * 1.2 + var(--padding-top)) var(--margin) var(--padding-bottom)`; reel `padding: 0 var(--margin) var(--padding-bottom)`; footer `padding: var(--padding-top) var(--margin) var(--margin)`.
- **Radii:** `--radius-0: 0` everywhere. `--radius-round: 50%` only on the clock face and the footer greeting mark. (Observed `border-radius: 0 0 4px 4px` exists on a careers-page file input; not used.)
- **Shadows:** none (`box-shadow: none` on every computed element). `--shadow-none: none`. The build MUST NOT add any.
- **Borders / hairlines:** no section borders. Only: link underline `1px solid currentColor` (drawn via `::after`), form underline `2px solid` (`--line-dark` → `--grey` on focus → `--red` on error), clock ring `2px solid var(--white)`, menu-button bars `2px solid currentColor`.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-splash` | -1 | fixed showreel (observed) |
| `--z-content` | 1 | main content and footer (spec) |
| `--z-header` | 10 | header (observed) |
| `--z-nav` | 11 | mobile nav overlay (observed `#nav-container`) |
| `--z-logo` | 12 | wordmark above overlay (observed `#logo`) |
| `--z-skip` | 100 | skip link (spec) |

### Iconography

- **Style (observed):** inline SVG only, no icon font, no library. Two SVGs on the homepage: the 192×192 header logo and a 42×42 line-drawn greeting mark in the footer. The menu button is CSS (two bars).
- **Library:** none.
- **Sizes:** logo 40×40 (< 768) / 50×50 (≥ 768); greeting mark 39×39 (< 768) / 42×42 (≥ 768); menu button 39×39; clock 30×30.
- **Build rules (spec):** the logo is replaced by a text wordmark (no logo artwork). The greeting mark is replaced by a generic geometric mark: one circle and a centred dot.
- **Inventory for the build:**

| Icon | Class | viewBox | SVG children (build) |
| --- | --- | --- | --- |
| Greeting mark | `.hello-mark` | `0 0 42 42` | `<circle cx="21" cy="21" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="21" cy="21" r="4" fill="currentColor"/>` |
| Arrow (submit, spec) | `.icon-arrow` | `0 0 24 24` | `<path d="M3 12 H20 M14 6 L20 12 L14 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>` — used only inside the visually hidden-state "submitting" label; optional |

- **Menu button (CSS):** `button.menu-button` 39×39, transparent, no border; `::before` and `::after` are `position: absolute; left: 6px; right: 6px; height: 0; border-top: 2px solid currentColor;` at `top: 14px` and `top: 23px`. Open: both at `top: 18px`, `::before` `rotate(45deg)`, `::after` `rotate(-45deg)`; transition `top var(--dur-600) var(--ease), transform var(--dur-600) var(--ease), border-color var(--dur-600) var(--ease)` (observed 0.6s).
- **Clock (CSS):** see Components → Office clock.

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --white: #FFFFFF;
  --black: #000000;
  --grey: #808080;                    /* observed token */
  --grey-text: #707070;               /* (spec) secondary text on white */
  --lightgrey: #D0D0D0;               /* observed token */
  --purple: #C3BBD7;                  /* selection only */
  --red: #FF0000;                     /* observed error underline */
  --red-text: #FF5A5A;                /* (spec) error text on black */
  --select-active: #D4D4D4;           /* observed, unused in sample */
  --line-dark: rgba(255, 255, 255, 0.2);
  --reel-1: #4B5BFF;                  /* (spec) splash stand-in */
  --reel-2: #FF7A3D;                  /* (spec) */
  --reel-3: #C3BBD7;                  /* (spec) same value as --purple */
  --reel-base: #000000;               /* splash letterbox */

  /* ---------- type ---------- */
  --font-sans: "Hanken Grotesk", "Helvetica Neue", Arial, sans-serif;
  --fs-h1: clamp(32px, 8.53vw, 42px);
  --lh-h1: 42px;
  --fs-h2: 24px;
  --lh-h2: 30px;
  --fs-para: 20px;
  --lh-para: 30px;
  --fs-menu: clamp(32px, 8.53vw, 42px);
  --fs-small: 16px;
  --lh-small: 24px;
  --fs-error: 14px;
  --lh-error: 18px;
  --tracking-tight: -0.02em;

  /* ---------- layout + space ---------- */
  --columns: 4;
  --margin: 20px;
  --gutter: 20px;
  --padding-top: 110px;
  --padding-bottom: 100px;
  --row-gap: 80px;
  --header-pad: 20px;
  --header-pad-sticky: 20px;
  --logo-size: 40px;
  --mark-size: 39px;
  --vh100: 100vh;                     /* JS overwrites with window.innerHeight px (observed --vh100) */
  --sp-10: 10px;
  --sp-20: 20px;
  --sp-40: 40px;
  --sp-60: 60px;

  /* ---------- scroll-driven (written by JS every frame) ---------- */
  --transform: 0px;                   /* splash translateY */
  --scale: 1;                         /* splash scale */

  /* ---------- radius + shadow ---------- */
  --radius-0: 0;
  --radius-round: 50%;
  --shadow-none: none;

  /* ---------- motion ---------- */
  --ease: cubic-bezier(0.65, 0, 0.35, 1);          /* signature */
  --ease-spring: cubic-bezier(0.1, 2.7, 0.58, 1);  /* clock hands only */
  --ease-out: ease-out;
  --dur-200: 200ms;
  --dur-400: 400ms;
  --dur-600: 600ms;
  --dur-1000: 1000ms;
  --delay-300: 300ms;
  --delay-600: 600ms;
  --stagger-menu: 30ms;
  --hello-interval: 3000ms;           /* JS reads via getComputedStyle */

  /* ---------- layers ---------- */
  --z-splash: -1;
  --z-content: 1;
  --z-header: 10;
  --z-nav: 11;
  --z-logo: 12;
  --z-skip: 100;

  /* ---------- breakpoints (mobile-first; cannot be used inside @media) ----------
     mobile   default (< 768)
     tablet   (min-width: 768px)
     laptop   (min-width: 1023px)
     desktop  (min-width: 1440px)
     mobile-only rules may use (max-width: 767px)
  */
}

@media (min-width: 768px) {
  :root { --fs-h1: 48px; --lh-h1: 64px; --fs-h2: 28px; --lh-h2: 38px; --fs-para: 25px; --lh-para: 40px;
          --padding-top: 170px; --row-gap: 120px; --header-pad: 40px; --logo-size: 50px; --mark-size: 42px; }
}
@media (min-width: 1023px) {
  :root { --row-gap: 200px; }
}
@media (min-width: 1440px) {
  :root { --fs-h1: 68px; --lh-h1: 80px; --fs-h2: 32px; --lh-h2: 48px; --margin: 40px; --gutter: 32px;
          --padding-top: 190px; --padding-bottom: 200px; }
}
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. Content spans the viewport minus `--margin` on each side.
- **Page gutter:** `--margin` = 20px below 1440px, 40px at ≥ 1440px.
- **Grid:** `.container { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); column-gap: var(--gutter); padding-left: var(--margin); padding-right: var(--margin); }`. Observed formula: `--grid: calc(100vw − 2 × --margin)`, `--col: calc((--grid + --gutter) / 4)`, a block of n columns is `n × --col − --gutter` wide. At 1440: grid 1360px, col 348px, 1c = 316px, 2c = 664px, 3c = 1012px. At 1024: grid 984px, col 251px, 1c 231px, 2c 482px, 3c 733px.
- **Column count per breakpoint (spec, from the observed "mobile single column / tablet 2-up / laptop 4-up" notes):**

| Breakpoint | Columns used by blocks | 1c block | 2c block | 3c block | `layout_right` caption |
| --- | --- | --- | --- | --- | --- |
| mobile < 768 | 1 | full width | full width | full width | moves below |
| tablet 768–1022 | 2 | 1 of 2 | 2 of 2 | 2 of 2 | moves below |
| laptop ≥ 1023 | 4 | 1 | 2 | 3 | next column to the right |
| desktop ≥ 1440 | 4 | 1 | 2 | 3 | next column to the right |

  At tablet, `.container` keeps 4 tracks but blocks use `grid-column: span 2` (1c) or `1 / -1` (2c, 3c); at mobile every block is `1 / -1`.
- **Breakpoints:** mobile-first. Media query strings, exactly: `(min-width: 768px)`, `(min-width: 1023px)`, `(min-width: 1440px)`; mobile-only rules may use `(max-width: 767px)`. These match the observed boundaries (767 / 1023 / 1440). No other width queries.
- **Vertical rhythm:** no baseline grid. Rhythm comes from the line-heights (42/64/80 and 30/40), `--row-gap` between reel rows, and the `--padding-top` / `--padding-bottom` section offsets.

Page flow: `#skip` → fixed `#site-header` → `#nav-container` (mobile overlay, closed) → `<main id="main">`: fixed `#homepage-splash` (behind everything) → `#homepage-hero` (manifesto, starts ≈ 1.2 viewports down) → `#homepage-blocks` (7 rows, 10 blocks) → `<footer id="site-footer">` (black slab: greeting + statement, locations with clocks, newsletter, copyright row).

---

## Page Blueprint

### 1. Skip link (`#skip`)

- **Purpose:** keyboard bypass to the manifesto (not in the original; the build adds it).
- **Box:** `position: fixed; left: var(--margin); top: -80px; z-index: var(--z-skip);` on `:focus` `top: var(--sp-10)`; background `--white`, text `--black`, `font: 400 16px/1 var(--font-sans)`, padding `var(--sp-10) var(--sp-20)`, `outline: 2px solid var(--black)`.
- **Contents:** `<a id="skip" class="skip-link" href="#homepage-hero">` text `skip.label`.

### 2. Header (`#site-header`)

- **Purpose:** wordmark, primary nav, mobile menu button.
- **Box:** `position: fixed; top: 0; left: 0; width: 100%; z-index: var(--z-header); color: var(--white); background: transparent;` inner `.header__bar` is a flex row (`display: flex; align-items: center; justify-content: space-between;`) with `padding: var(--header-pad) var(--margin);`. States (see Behavior & State → Header states):
  - `.is-on-dark` (default, over the splash): `color: var(--white); background: transparent`.
  - `.is-on-light` (splash scrolled away): `color: var(--black); background: var(--white)`.
  - `.is-sticky` (scrollY > 10): padding becomes `var(--header-pad-sticky)` with `transition: padding-top var(--dur-400) var(--ease-out), padding-bottom var(--dur-400) var(--ease-out)` (observed).
  - `.is-hidden` (≥ 1023 only, scrolling down past the first viewport): `transform: translateY(-100%)` with `transition: transform var(--dur-1000) var(--ease)` (observed).
  - Colour/background changes transition over `var(--dur-400) var(--ease)` (spec).
- **Contents:**
  1. `<a id="logo" class="wordmark" href="#top" aria-label="…">` (label `header.home`): text `brand.wordmark`, wordmark role, `color: currentColor`, `height: var(--logo-size); display: inline-flex; align-items: center; position: relative; z-index: var(--z-logo);`. (Observed: a 40/50px square SVG mark with a looping video over it on hover — replaced by text; no video.)
  2. `<nav id="desktop-nav" class="para" aria-label="Primary">` — hidden below 768 (`display: none`), `display: flex; gap: var(--gutter);` at ≥ 768. Four `<a class="nav-link" href="…">` with `--index` 0–3: `nav.1` → `#homepage-blocks`, `nav.2` → `#`, `nav.3` → `#`, `nav.4` → `#site-footer`. Body L role, `color: currentColor`. Each link has the draw-underline (Components → Draw-underline link).
  3. `<button class="menu-button" type="button" aria-controls="nav-container" aria-expanded="false" aria-label="…">` (label `header.menu_open` / `header.menu_close`) — shown only below 768, 39×39, `color: currentColor`, `position: relative; z-index: var(--z-logo);`.
- **Responsive:** < 768: wordmark + menu button. ≥ 768: wordmark + 4 nav links on the right, no button. Padding 20px < 768, 40px ≥ 768 (20px when sticky).

### 3. Mobile menu overlay (`#nav-container`)

- **Purpose:** full-screen nav below 768px.
- **Box:** `position: fixed; top: 0; left: 0; width: 100%; height: 0; overflow: hidden; background: var(--black); color: var(--white); z-index: var(--z-nav); transition: height var(--dur-600) var(--ease);` (observed `height 0 → 100vh` over 0.6s). Open (`html.menu-open #nav-container`): `height: var(--vh100)`. Hidden entirely at ≥ 768 (`display: none`).
- **Contents:** `<nav class="mobile-nav" aria-label="Mobile">` with `position: absolute; left: var(--margin); right: var(--margin); bottom: 0; padding-bottom: var(--margin); display: flex; flex-direction: column; justify-content: flex-end;` → 4 links `nav.1`…`nav.4` in menu-link role, `color: var(--white); opacity: 0; transition: opacity var(--dur-600) var(--ease) calc(0.2s + (var(--index) * var(--stagger-menu)));` (observed formula). Open: `opacity: 1`. Below the links, a 1-line `para` `nav.footer` in `--grey` (spec).
- **Behavior:** while open, the header is forced to the on-dark look (white wordmark and button over black), body scroll is locked, focus is trapped, Escape closes.

### 4. Splash (`#homepage-splash`)

- **Purpose:** the fixed showreel behind the first viewport.
- **Box:** `position: fixed; top: 0; left: 0; width: 100%; height: var(--vh100); z-index: var(--z-splash); overflow: hidden; background: var(--reel-base); pointer-events: none;` inner `.splash__reel` `position: absolute; inset: 0; transform: translate3d(0, var(--transform), 0) scale(var(--scale)); transform-origin: 50% 0; will-change: transform;`.
- **Contents:** `aria-hidden="true"`. The video is replaced by the generated reel (Substitution plan → `art.splash`): three blurred colour fields `.splash__blob--1/2/3`, a rotating chrome ring `.splash__ring`, and a grain layer `.splash__grain`.
- **Motion:** blob drift keyframes (18s / 22s / 26s, alternate, infinite), ring spin (14s linear infinite), scroll-linked `--transform` and `--scale` (see Behavior & State → Splash parallax).
- **Responsive:** full viewport at every size; the ring is `min(56vw, 56vh)` wide.

### 5. Hero manifesto (`#homepage-hero`)

- **Purpose:** the studio's one-paragraph statement.
- **Box:** `position: relative; z-index: var(--z-content); padding: calc(var(--vh100) * 1.2 + var(--padding-top)) 0 var(--padding-bottom); background: linear-gradient(to bottom, transparent 0, transparent var(--vh100), var(--white) var(--vh100));` — the first viewport of the section is transparent (the reel shows through), the rest is white. The inner `.container` is the 4-column grid.
- **Grid placement:** `h1` `grid-column: 1 / -1` < 1023; `grid-column: 1 / span 3` at ≥ 1023 (spec — keeps lines near 60–70 characters at 68px).
- **Contents:** `<h1 class="h1 fade-in" data-reveal>` text `hero.manifesto` (≈ 55 words), display role, `--black`, `text-align: left`, `margin: 0`.
- **Motion:** `fade-in` reveal (opacity 0 → 1, 0.6s `--ease`, 0.3s delay) when it enters the viewport.
- **Responsive:** sizes from tokens (32/48/68px). At 375 the hero text starts at `1.2 × 812 + 110 = 1084px` from the page top.

### 6. Work reel (`#homepage-blocks`, `.flowing-blocks`)

- **Purpose:** the selected-work reel.
- **Box:** `position: relative; z-index: var(--z-content); background: var(--white); padding: 0 0 var(--padding-bottom);` `<h2 class="visually-hidden">` `reel.heading`. Each row is `<div class="blocks container">` (4-column grid, `row-gap: var(--sp-20)`, `margin-bottom: var(--row-gap)`, `align-items: end`). Each block is `<a class="block size_Nc position_P layout_L" href="#">` (Components → Work block).
- **Rows (exact, laptop/desktop; columns are 1-based, "cap" = caption):**

| Row | Block | Class | Columns (media) | Aspect | Caption | Copy key | Art |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | `size_3c position_1 layout_below` | 1–3 | 16:9 | below | `work.1` | `art.1` |
| 2 | 2 | `size_2c position_2 layout_right` | 2–3 | 1:1 | right, col 4 | `work.2` | `art.2` |
| 3 | 3 | `size_1c position_1 layout_below` | 1 | 4:5 | below | `work.3` | `art.3` |
| 3 | 4 | `size_2c position_3 layout_below` | 3–4 | 16:9 | below | `work.4` | `art.4` |
| 4 | 5 | `size_3c position_2 layout_below` | 2–4 | 16:9 | below | `work.5` | `art.5` |
| 5 | 6 | `size_1c position_1 layout_right` | 1 | 1:1 | right, col 2 | `work.6` | `art.6` |
| 5 | 7 | `size_1c position_4 layout_below` | 4 | 1:1 | below | `work.7` | `art.7` |
| 6 | 8 | `size_2c position_1 layout_below` | 1–2 | 1:1 | below | `work.8` | `art.8` |
| 6 | 9 | `size_1c position_4 layout_below` | 4 | 4:5 | below | `work.9` | `art.9` |
| 7 | 10 | `size_3c position_1 layout_right` | 1–3 | 16:9 | right, col 4 | `work.10` | `art.10` |

  The row/size/position pattern is (spec): v1 observes the class system (`size_1c/2c/3c`, `position_1..16`, `layout_below/right`, spacers) but not the exact sequence. The sample uses 10 blocks in 7 rows.
- **Motion:** per block: media `reveal` wipe, caption `fade-in`; media "plays" (stand-in animation runs) only while in view.
- **Responsive:** see Layout & Grid column table; at < 1023 all captions go below their media; at < 768 every block is full width and rows collapse to single-block stacks with `--row-gap` (80px) between rows and `var(--sp-40)` between blocks of the same row.

### 7. Footer (`#site-footer`)

- **Purpose:** greeting, statement, offices, newsletter, legal line.
- **Box:** `<footer id="site-footer">` `position: relative; z-index: var(--z-content); background: var(--black); color: var(--white); overflow: hidden;` inner `.footer__inner[data-scroll="footer"]` receives the scroll-linked `transform: translate3d(0, Ypx, 0); opacity: O;` (Behavior → Footer rise). Inner `.container` (4-column grid, `row-gap: var(--sp-60)`), `padding: var(--padding-top) var(--margin) var(--margin)`.
- **Grid placement:**

| Child | < 768 | 768–1022 | ≥ 1023 |
| --- | --- | --- | --- |
| `#footer-intro` | 1 / -1 | 1 / -1 | 1 / span 3 |
| `#footer-locations` | 1 / -1 | 1 / -1 | 1 / span 2 |
| `#newsletter` | 1 / -1 | 1 / -1 | 3 / span 2 |
| `#footer-copyright` | 1 / -1 | 1 / -1 | 1 / -1 |

- **Contents:**
  1. `#footer-intro`:
     - `.hello-line` (`display: flex; align-items: center; gap: var(--sp-20);`): `<svg class="hello-mark" width="var(--mark-size)">` (white stroke) + `<h2 id="footer-hello" class="h1 hello">` containing `<span class="visually-hidden">` `footer.hello_sr` and `<span class="hello__words" aria-hidden="true">` with 6 `<span class="hello__word">` (`footer.hello.1..6`), first one `.active`.
     - `<p class="h1 footer__statement">` `footer.statement`, display role, white, `margin: var(--sp-20) 0 0`.
  2. `<ul id="footer-locations">` (`display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--gutter); list-style: none; padding: 0; margin: 0;` → `1fr` below 768): two `<li>`, each:
     - `<h3 class="para">` `footer.office.N.city` (600 weight, white).
     - `<p class="time">` (`display: flex; align-items: center; gap: var(--sp-10);`): `<span class="clock" data-tz="…" aria-hidden="true">` + `<time class="time__text">` (HH:MM, para role) + `<span class="visually-hidden">` `footer.time_sr`.
     - `<address class="para">` `footer.office.N.address` (3 short lines, `--grey`, `font-style: normal`).
  3. `<form id="newsletter" class="newsletter" novalidate data-complete="…">` (`data-complete` = `footer.form.done`):
     - `<label class="para" for="newsletter-email">` `footer.form.label` (white).
     - `<fieldset class="field">` (no border, padding 0, `position: relative; margin: 0;`) → `<div class="field__row">` (`display: flex; align-items: flex-end;`) with `<input id="newsletter-email" class="form-input para" type="email" autocomplete="email" placeholder="…">` (`footer.form.placeholder`) and `<button class="form-submit para" type="submit">` `footer.form.submit` (`margin-left: var(--gutter)`); `<span class="error" role="alert"></span>` below.
  4. `#footer-copyright` (`display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--sp-20); padding-top: var(--sp-40);`): `<small class="para">` `footer.copyright`; `<span class="cert">` `footer.cert` (text badge, Components → Certification badge); `<ul class="social">` 4 links `footer.social.1..4` (`display: flex; gap: var(--gutter)`), draw-underline in white.
- **Motion:** footer rise (parallax 0.8 + opacity), greeting rotator every 3000ms, clock hands spring each minute, link underline draw.
- **Responsive:** single column < 1023 (see table); locations two-up ≥ 768, stacked < 768.

### DOM skeleton

```html
<html lang="en" class="no-js">
<body>
  <a id="skip" class="skip-link" href="#homepage-hero"></a>
  <header id="site-header" class="header is-on-dark">
    <div class="header__bar">
      <a id="logo" class="wordmark" href="#top"></a>
      <nav id="desktop-nav" class="para" aria-label="Primary">
        <a class="nav-link" href="#homepage-blocks" style="--index:0"></a>
        <a class="nav-link" href="#" style="--index:1"></a>
        <a class="nav-link" href="#" style="--index:2"></a>
        <a class="nav-link" href="#site-footer" style="--index:3"></a>
      </nav>
      <button class="menu-button" type="button" aria-controls="nav-container" aria-expanded="false"></button>
    </div>
  </header>
  <div id="nav-container" aria-hidden="true">
    <nav class="mobile-nav" aria-label="Mobile">
      <a class="nav-link" href="#homepage-blocks" style="--index:0"></a><!-- ×4 -->
      <p class="para mobile-nav__foot"></p>
    </nav>
  </div>
  <main id="main">
    <div id="top" class="page">
      <section id="homepage-splash" aria-hidden="true">
        <div class="splash__reel">
          <span class="splash__blob splash__blob--1"></span>
          <span class="splash__blob splash__blob--2"></span>
          <span class="splash__blob splash__blob--3"></span>
          <span class="splash__ring"></span>
          <span class="splash__grain"></span>
        </div>
      </section>
      <section id="homepage-hero" tabindex="-1">
        <div class="container"><h1 class="h1 fade-in" data-reveal></h1></div>
      </section>
      <section id="homepage-blocks" class="flowing-blocks" aria-labelledby="reel-heading">
        <h2 id="reel-heading" class="visually-hidden"></h2>
        <div class="blocks container">
          <a class="block size_3c position_1 layout_below" href="#">
            <figure class="block__media" data-reveal style="--ratio: 16 / 9">
              <span class="art art--1" role="img" aria-label=""></span>
            </figure>
            <div class="block__caption para fade-in" data-reveal>
              <strong class="block__title"></strong>
              <p class="block__desc"><span></span></p>
              <small class="block__credit"></small>
            </div>
          </a>
        </div>
        <!-- 6 more .blocks rows as listed in the Rows table -->
      </section>
    </div>
  </main>
  <footer id="site-footer">
    <div class="footer__inner" data-scroll="footer">
      <div class="container">
        <div id="footer-intro">
          <div class="hello-line">
            <svg class="hello-mark" viewBox="0 0 42 42" aria-hidden="true" focusable="false"></svg>
            <h2 id="footer-hello" class="h1 hello"><span class="visually-hidden"></span><span class="hello__words" aria-hidden="true"><span class="hello__word active"></span><!-- ×6 --></span></h2>
          </div>
          <p class="h1 footer__statement"></p>
        </div>
        <ul id="footer-locations">
          <li><h3 class="para"></h3><p class="time"><span class="clock" data-tz="America/Toronto" aria-hidden="true"></span><time class="time__text"></time><span class="visually-hidden"></span></p><address class="para"></address></li>
          <li><!-- same, data-tz="America/Sao_Paulo" --></li>
        </ul>
        <form id="newsletter" class="newsletter" novalidate>
          <label class="para" for="newsletter-email"></label>
          <fieldset class="field"><div class="field__row"><input id="newsletter-email" class="form-input para" type="email"><button class="form-submit para" type="submit"></button></div><span class="error" role="alert"></span></fieldset>
        </form>
        <div id="footer-copyright"><small class="para"></small><span class="cert"></span><ul class="social"><li><a href="#"></a></li><!-- ×4 --></ul></div>
      </div>
    </div>
  </footer>
</body>
</html>
```

---

## Components

### Draw-underline link (`.nav-link`, footer `.social a`)

- **Purpose:** every text link. Observed: `a::after { border-bottom: 1px solid #000 }` with `transition: width .4s ease-out` (nav) and `border-color .4s ease-out, width .4s ease-out` (footer).
- **Anatomy:** `<a class="nav-link">label</a>`; `a { position: relative; color: inherit; text-decoration: none; }` `a::after { content: ""; position: absolute; left: 0; bottom: 4px; width: 0; border-bottom: 1px solid currentColor; transition: width var(--dur-400) var(--ease-out); }` (bottom offset 4px is (spec) for the 40px line box).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `currentColor` | `::after` width 0 (footer: width 100%, colour `--lightgrey` on black (spec)) | none | `width var(--dur-400) var(--ease-out)` |
| Hover | none | `currentColor` | `::after` width 100%, `currentColor` | none | same; draws left → right |
| Focus-visible | none | `currentColor` | `outline: 2px solid currentColor; outline-offset: 4px`; `::after` width 100% | none | none |
| Active / pressed | none | `currentColor` | `::after` width 100% | none | 0ms |
| Current (`aria-current="page"`) | none | `currentColor` | `::after` width 100% permanently (spec) | none | — |

### Menu button (`.menu-button`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | bars `currentColor` | bars at `top: 14px` / `23px` | none | `top, transform, border-color var(--dur-600) var(--ease)` |
| Hover | transparent | same | same | bars `scaleX(0.8)` from the right (spec) | `var(--dur-400) var(--ease)` |
| Focus-visible | transparent | same | `outline: 2px solid currentColor; outline-offset: 2px` | none | none |
| Active / pressed | transparent | same | same | `scale(0.95)` | 0ms |
| Open (`aria-expanded="true"`) | transparent | bars `--white` | both bars `top: 18px` | `rotate(45deg)` / `rotate(-45deg)` | 600ms `--ease` |

### Work block (`.block`)

- **Purpose:** one project in the reel: media tile + caption.
- **Anatomy:**

```html
<a class="block size_2c position_2 layout_right" href="#" aria-label="…">   <!-- aria-label = work.N.title -->
  <figure class="block__media" data-reveal style="--ratio: 1 / 1">
    <span class="art art--2" role="img" aria-label="…"></span>              <!-- work.N.alt -->
  </figure>
  <div class="block__caption para fade-in" data-reveal>
    <strong class="block__title">…</strong>
    <p class="block__desc"><span>…</span></p>
    <small class="block__credit">…</small>
  </div>
</a>
```

- **Grid placement (≥ 1023):** `.block` is itself a sub-grid holder: `display: grid; grid-template-columns: subgrid;` is NOT required — instead set `grid-column` on the block to cover media + caption columns and give it an inner grid:
  - `layout_below`: block `grid-column: P / span N`; inner `display: grid; grid-template-rows: auto auto; row-gap: var(--sp-20);`.
  - `layout_right`: block `grid-column: P / span (N + 1)`; inner `display: grid; grid-template-columns: repeat(N + 1, minmax(0, 1fr)); column-gap: var(--gutter); align-items: end;` media `grid-column: 1 / span N`, caption `grid-column: N + 1`.
  - Concretely: `.size_1c.layout_right { grid-template-columns: 1fr 1fr; }`, `.size_2c.layout_right { grid-template-columns: repeat(3, 1fr); }`, `.size_3c.layout_right { grid-template-columns: repeat(4, 1fr); }`, with `.layout_right .block__media { grid-column: 1 / -2; }` and `.layout_right .block__caption { grid-column: -2 / -1; }`.
  - Position classes set the start column: `.position_1 { grid-column-start: 1 }` … `.position_4 { grid-column-start: 4 }`; size classes set the span (`span 1/2/3`, plus 1 for `layout_right`).
- **Media box:** `figure.block__media { margin: 0; position: relative; aspect-ratio: var(--ratio); overflow: hidden; background: var(--black); clip-path: inset(0 0 100% 0); opacity: 0; transition: clip-path var(--dur-1000) var(--ease) var(--delay-300), opacity var(--dur-1000) var(--ease) var(--delay-300); }` revealed: `.block__media.reveal { clip-path: inset(0 0 0 0); opacity: 1; }` (observed values). Inside, `.art` fills it (`position: absolute; inset: 0;`) and carries the art recipe; its drift animation runs only when the block has `.is-playing`.
- **Caption:** Body L role; `.block__title` weight 600 `display: block`; `.block__desc` `margin: 0` weight 400; `.block__credit` Body S role `--grey-text` `display: block; margin-top: var(--sp-10)`. `max-width: 28em` for `layout_below` (spec). Fade: `.fade-in { opacity: 0; transition: opacity var(--dur-600) var(--ease) var(--delay-300); } .fade-in.reveal { opacity: 1; }` (observed).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (revealed) | media art | title `--black` | none | art `scale(1)` | — |
| Hover | media art | title gets draw-underline under `.block__title` (spec) | none | art `scale(1.03)` (spec) | `transform var(--dur-1000) var(--ease)` |
| Focus-visible | media art | same as hover | `outline: 2px solid var(--black); outline-offset: 6px` on the `<a>` | art `scale(1.03)` | none |
| Active / pressed | media art | same | same | art `scale(1.01)` | 0ms |
| Not yet revealed | `--black` hidden by clip-path | caption opacity 0 | none | `clip-path: inset(0 0 100% 0)` | 1000ms `--ease` after 300ms |

- **Rules:** the whole block is one link; the media has no visible play controls; captions are never overlaid on the media (the original overlays captions on the media at < 768; the sample keeps them below at every size for legibility — (spec)).

### Greeting rotator (`.hello`)

- **Purpose:** the footer's cycling greeting. Observed: one span per language; classes `.active` (visible, `translateY(0)`, 0.3s delay), `.was-active` (leaving, `translateY(-20%)`), `.next` (entering from `translateY(20%)`); others `opacity: 0`; transition `opacity .6s cubic-bezier(.65,0,.35,1), transform .6s cubic-bezier(.65,0,.35,1)`.
- **CSS (build):**

```css
.hello__words { display: inline-grid; vertical-align: top; }
.hello__word  { grid-area: 1 / 1; opacity: 0; transform: translateY(20%);
                transition: opacity var(--dur-600) var(--ease), transform var(--dur-600) var(--ease); white-space: nowrap; }
.hello__word.active     { opacity: 1; transform: translateY(0); transition-delay: var(--delay-300); }
.hello__word.was-active { opacity: 0; transform: translateY(-20%); }
.hello__word.next       { opacity: 0; transform: translateY(20%); }
```

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (active word) | `--black` | `--white` | none | `translateY(0)` | 600ms `--ease`, 300ms delay |
| Leaving (`.was-active`) | — | opacity 0 | none | `translateY(-20%)` | 600ms `--ease` |
| Entering (`.next`) | — | opacity 0 | none | `translateY(20%)` | — |
| Focus-visible | n/a (not focusable) | — | — | — | — |
| Reduced motion | — | only `.active` shown, no cycling | none | none | none |

### Office clock (`.clock`)

- **Purpose:** live analogue time per office. Observed: 30×30 circle, `border: 2px solid #fff`, `border-radius: 50%`, two pseudo-element hands — hour hand 6px long × 2px, minute hand 8px long × 2px, rotated by `--hours` / `--minutes`, with `transition-timing-function: cubic-bezier(0.1, 2.7, 0.58, 1)`.
- **CSS (build):**

```css
.clock { position: relative; width: 30px; height: 30px; flex: none; border: 2px solid var(--white); border-radius: var(--radius-round); box-sizing: border-box; }
.clock::before, .clock::after { content: ""; position: absolute; left: 50%; top: 50%; height: 2px; margin-top: -1px;
  background: var(--white); transform-origin: 0 50%; transition: transform var(--dur-600) var(--ease-spring); }
.clock::before { width: 6px;  transform: rotate(calc(var(--hours, 0deg) - 90deg)); }   /* hour hand */
.clock::after  { width: 8px;  transform: rotate(calc(var(--minutes, 0deg) - 90deg)); } /* minute hand */
```

- **States:** no interaction states. Hands move once per minute with the spring overshoot (600ms, spec duration). Reduced motion: `transition: none`.
- **Rule:** angles accumulate (never wrap back from 354° to 0°), so the spring never spins backwards — see Behavior → Clocks.

### Newsletter field (`.field`, `.form-input`, `.form-submit`)

- **Purpose:** email signup in the footer (UI only).
- **Anatomy:** `fieldset.field` with `::after` underline: `content: ""; position: absolute; left: 0; right: 0; bottom: 0; border-bottom: 2px solid var(--line-dark); transition: border-bottom-color var(--dur-200);` (observed). Input: `flex: 1; min-width: 0; background: var(--black); color: var(--white); border: 0; border-radius: var(--radius-0); padding: 0 0 var(--sp-10); font: 400 var(--fs-para)/var(--lh-para) var(--font-sans); letter-spacing: var(--tracking-tight);` placeholder `--grey`. Submit: `background: none; border: 0; color: var(--white); padding: 0 0 var(--sp-10); font: inherit; cursor: pointer;` with draw-underline on hover.
- **Error:** `fieldset.error::after { border-bottom-color: var(--red); }`; `.error` span: Error role, `color: var(--red-text); position: absolute; top: calc(100% + var(--sp-10)); left: 0; animation: slideDown 1s;` (observed `animation: 1s slideDown`), text `footer.form.error`.
- **Complete:** `form.complete .field__row { opacity: 0; transition: opacity var(--dur-600) var(--ease-out); pointer-events: none; }` and `form.complete .field::before { content: attr(data-complete); … opacity: 1; transition: opacity var(--dur-600) var(--ease-out) var(--delay-600); }` (observed timings; message from `footer.form.done`). Because `attr()` reads the fieldset's own attribute, put `data-complete` on the `<fieldset>` (spec).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--black` | `--white`, placeholder `--grey` | underline 2px `--line-dark` | none | `border-bottom-color var(--dur-200)` |
| Hover | `--black` | `--white` | underline 2px `--grey` (spec) | none | 200ms |
| Focus-visible (input) | `--black` | `--white` | underline 2px `--grey` (observed) + `outline: 2px solid var(--white); outline-offset: 6px` (spec) | none | 200ms |
| Error | `--black` | `--white`; message `--red-text` | underline 2px `--red` | message `slideDown` | 1s keyframes |
| Disabled / complete | `--black` | row opacity 0; message `--white` | underline transparent | none | 600ms, message after 600ms |

### Certification badge (`.cert`)

- **Purpose:** stands in for the raster certification mark in the copyright row (observed `bcorp.png`). Text only (spec): `display: inline-flex; align-items: center; height: 40px; padding: 0 var(--sp-10); border: 1px solid var(--white); font: 400 var(--fs-small)/1 var(--font-sans); color: var(--white);` text `footer.cert`. No states (not interactive).

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| WordPress | 7.0 | `<meta name="generator" content="WordPress 7.0">` | page id 8; theme `tendril v1.36` |
| jQuery | 3.7.1 | `jquery-core-js` handle, banner in `jquery.min__2ab3a298.js` | from `wp-includes` |
| jQuery Migrate | 3.4.1 | `jquery-migrate-js` handle | |
| jQuery 2.2.4 (legacy reference) | 2.2.4 | `jquery.min__e9e68ca9.js` from `ajax.googleapis.com` | stale reference in the dump |
| smoothState | unversioned | `Website._smoothState = e.smoothState({…})`, `e.fn.smoothState` | AJAX page transitions; blacklist `.no-smoothState`, `mailto:`; cache length 0 |
| SmoothScroll (custom) | theme-internal | `class SmoothScroll { _init/_scroll/_resize/_lock/_unlock/register_handlers }` as `Website._SmoothScroll` | wheel/touch-driven transform scroll on `#smoothscroll`; `smoothScroll` factor 1 desktop, 0.08 touch |
| jQuery Chosen | legacy, bundled | `chosen-sprite.png`, `.chosen-container` | careers form selects |
| Vimeo Player API | 2.30.4 | `player__d04eaee2.js` banner, `player.vimeo.com/api/player.js` | plays/pauses reel iframes by scroll position |
| VimeoPlayer (iframe app) | 4.46.60 | `player.module__eccd2d4a.js` | inside iframes; bundles React 17.0.2, core-js 3.47.0 |
| TaxoPress / Simple Tags | 3.50.0 | `frontend__d55542b3.js`, `frontend__92aa2c5f.css` | careers taxonomy table |
| Google Analytics (UA + GA4) via gtag | — | `gtag('config', …)` | ids omitted |
| Cloudflare Web Analytics beacon | 2024.11.0 | `static.cloudflareinsights.com/beacon.min.js` | RUM; token omitted |

Theme JS shape (observed, `tendril.js` ≈ 113 KB): `Website = { _register, _init, _base, _controllers, _events, _functions, _SmoothScroll, _smoothState, _transition, _resize, _scroll }` and `Global = { _register, _functions, _interaction }`. Controllers are looked up by the `controller="…"` attribute (`global`, `homepage`). Elements with `scroll="…"` get a one-time `layout()` and a per-frame `render()`:

| `[scroll=…]` | Layout (once) | Render (per frame) |
| --- | --- | --- |
| `splash` | caches `div` and `video`; when the video ends, scrolls to one viewport height | none (SmoothScroll writes `--transform`, `--scale`) |
| `iframe` | copies `data-src` → `src` with `background=1`, creates `new Vimeo.Player`, pauses | plays when in view, pauses when out |
| `image` | caches top | swaps `data-src/srcset` in when in view |
| `reveal` | caches top | adds `reveal` when `baseline > top − 70` |
| `footer` | caches parent height `h` | `position = −((parentTop − (baseline − h)) × 0.8)`; `opacity = clamp((0.8h − |position|) / 0.8h, 0, 1)`; writes `translate3d(0, position px, 0)` + opacity |

Helpers: `progress({position, top, bottom, scale = 100, max, min})` = linear map `(position − top) × scale / (bottom − top)` with clamps; `get_top(el)` sums `offsetTop` up the tree; `goto(target)` animates `scrollTop` over 800ms `easeInOutCubic`; a Lighthouse user-agent check disables SmoothScroll.

**Build allowances:**

- No external libraries. Vanilla JS in one IIFE (`showcase/js/tendril/script.js`). No jQuery, no Vimeo, no smooth-scroll library, no iframes.
- Native APIs: `IntersectionObserver` (reveals, play-in-view), `requestAnimationFrame` (splash + footer render loop with lerp), `Intl.DateTimeFormat` (clocks), `matchMedia` (reduced motion, breakpoints), `setInterval` (greeting, clocks).
- Failure behaviour: if `IntersectionObserver` is missing, add `reveal` and `is-playing` to everything on load. If `Intl` time-zone formatting throws, the clocks show the visitor's local time for both offices and the time text reads `--:--` → local `HH:MM`. With JS disabled the page is fully readable (see Behavior → No-JS).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `slideDown` | `playwright/css/tendril__48d47c76.css:1` (minified, single line) | 1000ms | default `ease` (bounce in the stops) | form error span shown |
| `team` | `playwright/css/tendril__48d47c76.css:1` | 105–125s per row | `linear` | studio-page marquee (`ul.prepared`) — NOT on the homepage; not built |
| `reel-drift-1` (spec) | build only | 18s, alternate, infinite | `--ease` | splash blob 1 |
| `reel-drift-2` (spec) | build only | 22s, alternate, infinite | `--ease` | splash blob 2 |
| `reel-drift-3` (spec) | build only | 26s, alternate, infinite | `--ease` | splash blob 3 |
| `reel-spin` (spec) | build only | 14s, infinite | `linear` | splash ring |
| `art-pan` (spec) | build only | 12s, alternate, infinite | `--ease` | reel tile "video" while `.is-playing` |

```css
@keyframes slideDown {               /* observed stops */
  0%   { transform: translateY(-100%); }
  50%  { transform: translateY(8%); }
  65%  { transform: translateY(-4%); }
  80%  { transform: translateY(4%); }
  95%  { transform: translateY(-2%); }
  100% { transform: translateY(0); }
}

@keyframes reel-drift-1 {            /* (spec) */
  from { transform: translate3d(-12%, -8%, 0) scale(1); }
  to   { transform: translate3d(10%, 6%, 0) scale(1.15); }
}
@keyframes reel-drift-2 {            /* (spec) */
  from { transform: translate3d(14%, 10%, 0) scale(1.1); }
  to   { transform: translate3d(-8%, -12%, 0) scale(0.95); }
}
@keyframes reel-drift-3 {            /* (spec) */
  from { transform: translate3d(0, 14%, 0) scale(0.9); }
  to   { transform: translate3d(-14%, -4%, 0) scale(1.1); }
}
@keyframes reel-spin {               /* (spec) */
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to   { transform: translate(-50%, -50%) rotate(360deg); }
}
@keyframes art-pan {                 /* (spec) */
  from { background-position: 0% 50%; }
  to   { background-position: 100% 50%; }
}
```

Usage: `.splash__blob--1 { animation: reel-drift-1 18s var(--ease) infinite alternate; }` (2: 22s, 3: 26s); `.splash__ring { animation: reel-spin 14s linear infinite; }`; `.art { background-size: 200% 200%; animation: art-pan 12s var(--ease) infinite alternate; animation-play-state: paused; } .block.is-playing .art { animation-play-state: running; }`.

#### Transitions (observed unless marked)

| Effect | Selector | Property | Duration | Easing | Delay | Trigger |
| --- | --- | --- | --- | --- | --- | --- |
| Text fade-in | `.fade-in` → `.fade-in.reveal` | `opacity 0 → 1` | 600ms | `--ease` | 300ms | in view |
| Media wipe | `figure[data-reveal]` → `.reveal` | `clip-path inset(0 0 100% 0) → inset(0 0 0 0)`, `opacity 0 → 1` | 1000ms | `--ease` | 300ms | in view |
| Header sticky | `.header__bar` | `padding-top/bottom 40 → 20px` | 400ms | `ease-out` | 0 | scrollY > 10 |
| Header hide | `#site-header` (≥ 1023) | `transform: translateY(0 → -100%)` | 1000ms | `--ease` | 0 | scrolling down past 1 viewport |
| Header colour (spec) | `#site-header` | `color`, `background-color` | 400ms | `--ease` | 0 | leaves/enters splash |
| Greeting | `.hello__word` | `opacity`, `transform ±20%` | 600ms | `--ease` | 300ms on enter | every 3000ms |
| Link underline | `a::after` | `width 0 → 100%` (footer also `border-color`) | 400ms | `ease-out` | 0 | hover |
| Mobile menu | `#nav-container` | `height 0 → var(--vh100)` | 600ms | `--ease` | 0 | menu button |
| Mobile menu links | `.mobile-nav .nav-link` | `opacity 0 → 1` | 600ms | `--ease` | `0.2s + index × 0.03s` | menu open |
| Menu button bars | `.menu-button::before/::after` | `top`, `transform`, `border-color` | 600ms | `--ease` | 0 | menu toggle |
| Clock hands | `.clock::before/::after` | `transform` | 600ms (spec) | `--ease-spring` | 0 | each minute |
| Field underline | `.field::after` | `border-bottom-color` | 200ms | `ease` | 0 | focus |
| Form complete | `.field__row` / `.field::before` | `opacity` | 600ms | `ease-out` | 0 / 600ms | submit OK |
| Page fade | `html:not(.is-ready) body` | `opacity 0 → 1` | 400ms | `ease-out` | 0 | load (observed `body:not(.ready)`) |
| Tile hover (spec) | `.block .art` | `transform: scale(1 → 1.03)` | 1000ms | `--ease` | 0 | hover |

#### Easing curves

| Curve | Token | Use |
| --- | --- | --- |
| `cubic-bezier(0.65, 0, 0.35, 1)` | `--ease` | everything (signature) |
| `cubic-bezier(0.1, 2.7, 0.58, 1)` | `--ease-spring` | clock hands only |
| `ease-out` | `--ease-out` | header padding, link underline, page fade, form complete |
| `easeInOutCubic` (jQuery easing, 800ms) | — | programmatic scroll; build uses native `scrollIntoView({behavior:'smooth'})` |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| custom SmoothScroll (original) | transform-based page scroll | wheel / touch | NOT reproduced (native scroll in the build) |
| vanilla (build) | `page-ready` | `DOMContentLoaded` | adds `is-ready` → 400ms fade |
| vanilla (build) | `splash-parallax` | rAF loop | writes `--transform`, `--scale` with lerp 0.1 |
| vanilla (build) | `reveal` | IntersectionObserver | adds `.reveal` |
| vanilla (build) | `play-in-view` | IntersectionObserver | toggles `.is-playing` |
| vanilla (build) | `footer-rise` | rAF loop | writes transform + opacity on `.footer__inner` |
| vanilla (build) | `hello-cycle` | `setInterval` 3000ms | class swap |
| vanilla (build) | `clocks` | `setInterval` 1000ms | sets `--hours`, `--minutes`, time text |
| vanilla (build) | `menu` | button click | height + staggered link fade |

**`page-ready`:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `html` | `no-js` → `js` | — | — |
| 100 | 400 | `html.is-ready body` | `opacity 0 → 1` | `ease-out` | — |
| 100 | 0 | first-viewport `[data-reveal]` (none on load: hero is below the fold) | — | — | — |

The 100ms delay mirrors the observed `body.ready` being added 100ms after init. CSS: `html.js:not(.is-ready) body { opacity: 0; } body { transition: opacity var(--dur-400) var(--ease-out); }` — only under `html.js`, so no-JS users never see a blank page.

**`menu` open:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 600 | `#nav-container` | `height 0 → var(--vh100)` | `--ease` | — |
| 0 | 600 | `.menu-button::before/::after` | bars → X | `--ease` | — |
| 200 | 600 | `.mobile-nav .nav-link` | `opacity 0 → 1` | `--ease` | 30ms per link (`--index` 0–3) |
| 320 | 600 | `.mobile-nav__foot` | `opacity 0 → 1` (spec) | `--ease` | — |

Close: links `opacity → 0` with no delay (set `transition-delay: 0s` while closing), container `height → 0` over 600ms.

**`hello-cycle`** (every 3000ms): t = 0: current word `.active` → `.was-active` (fades up over 600ms); next word `.next` → `.active` (fades in from below over 600ms, starting at 300ms); the word after that becomes `.next`; at t = 700ms remove `.was-active` from the old word.

---

## Behavior & State

### Boot

- **Elements:** `html`, `body`.
- **State:** `html.no-js` in markup; `reduce = matchMedia('(prefers-reduced-motion: reduce)')`; `--vh100` set to `window.innerHeight + 'px'` on `documentElement`.
- **Events:** `DOMContentLoaded` → swap `no-js` → `js`; set `--vh100`; `setTimeout(100)` → add `is-ready`. `resize` (debounced 150ms) → reset `--vh100`, recompute cached geometry.
- **Edge cases:** on mobile browsers `innerHeight` changes as the URL bar hides; only update `--vh100` when the width changes or the height changes by more than 120px (spec), so the hero offset doesn't jump during scroll.

### Header states

- **Elements:** `#site-header`.
- **State:** `lastY = 0`; classes `is-on-dark` / `is-on-light`, `is-sticky`, `is-hidden`.
- **Events:** `scroll` (passive) → rAF → `update()`.
- **Pseudo-code:**
  1. `y = scrollY; vh = innerHeight; hh = header.offsetHeight;`
  2. `toggle('is-sticky', y > 10)`.
  3. `onLight = y > vh - hh` → `toggle('is-on-light', onLight); toggle('is-on-dark', !onLight)` — unless the mobile menu is open (then force on-dark).
  4. If `matchMedia('(min-width: 1023px)').matches`: `toggle('is-hidden', y > vh && y > lastY + 4)`; if `y < lastY - 4` remove `is-hidden`. Else always remove `is-hidden`.
  5. `lastY = y`.
- **Edge cases:** keyboard focus inside the header removes `is-hidden` (`focusin`). Anchor jumps (nav clicks) suppress hiding for 1000ms (observed: header locked during programmatic scroll). Reduced motion: hide/show without transition.

### Mobile menu

- **Elements:** `.menu-button`, `#nav-container`, `.mobile-nav .nav-link`, `#main`, `#site-footer`.
- **State:** `menuOpen = false`; `html.menu-open`; `aria-expanded`; `aria-hidden` + `inert` on `#nav-container` when closed.
- **Events:** button click → toggle; Escape → close + focus button; link click → close, then scroll to the target; `matchMedia('(min-width: 768px)')` change to true → force close.
- **Pseudo-code:** open: `nav.removeAttribute('inert'); nav.setAttribute('aria-hidden','false'); html.classList.add('menu-open'); btn.setAttribute('aria-expanded','true'); btn.setAttribute('aria-label', copy.menu_close); main.inert = footer.inert = true; setTimeout(() => firstLink.focus(), 200);` close: reverse; `html.menu-open { overflow: hidden; }`.
- **Edge cases:** reduced motion → no height/opacity transitions (instant). No-JS: button hidden (`.no-js .menu-button { display: none }`) and `#desktop-nav` shown at all widths as a wrapping row (`.no-js #desktop-nav { display: flex; flex-wrap: wrap; }`).

### Splash parallax

- **Elements:** `.splash__reel`, `documentElement` (custom properties).
- **State:** `current = 0` (eased progress), `target = 0`.
- **Pseudo-code (rAF loop, runs only while `scrollY < 2 × innerHeight`):**
  1. `target = Math.min(scrollY / innerHeight, 1.5)`.
  2. `current += (target - current) * 0.1` (lerp; stop when `|target − current| < 0.001`).
  3. `root.style.setProperty('--transform', (-current * innerHeight * 0.35).toFixed(1) + 'px')` (spec factor 0.35).
  4. `root.style.setProperty('--scale', (1 + current * 0.08).toFixed(4))` (spec factor 0.08).
- **Edge cases:** reduced motion → `--transform: 0px; --scale: 1`, no loop, blob/ring animations paused (`animation-play-state: paused`). The splash is `aria-hidden`. When `scrollY > 2 × innerHeight` set `#homepage-splash { visibility: hidden }` to save paint (spec), and back when above.

### Reveal

- **Elements:** `[data-reveal]` (hero h1, every `figure.block__media`, every `.block__caption`).
- **State:** IntersectionObserver `rootMargin: '0px 0px -70px 0px'`, `threshold: 0` (observed trigger: `baseline > top − 70`).
- **Pseudo-code:** on intersect → `el.classList.add('reveal'); io.unobserve(el);`.
- **Edge cases:** elements already above the viewport on load (restored scroll) reveal immediately. Reduced motion or no IO → add `reveal` to all at boot. No-JS: `.no-js [data-reveal] { opacity: 1; clip-path: none; }`.

### Play in view

- **Elements:** `.block`.
- **State:** IntersectionObserver `threshold: 0.25`.
- **Pseudo-code:** `entry.isIntersecting ? block.classList.add('is-playing') : block.classList.remove('is-playing')` (mirrors the original's Vimeo play/pause by viewport).
- **Edge cases:** reduced motion → never add `is-playing` (art stays still). `document.hidden` → remove all `is-playing`.

### Footer rise

- **Elements:** `#site-footer`, `.footer__inner`.
- **State:** `h = footer.offsetHeight` (cached on load/resize), `eased = 0`.
- **Pseudo-code (rAF, only while the footer intersects the viewport):**
  1. `r = footer.getBoundingClientRect(); remaining = Math.min(h, Math.max(0, r.bottom - innerHeight));` — 0 once the footer's bottom reaches the viewport bottom.
  2. `target = -0.8 * remaining;` (observed sign and factor: `position = −(distance) × 0.8`). Negative = the content sits higher than its resting place and is clipped by the footer's `overflow: hidden`; as the page scrolls down it settles to 0, so on screen it rises at 0.2× the scroll speed — the parallax lag.
  3. `eased += (target - eased) * 0.15;` (spec lerp).
  4. `opacity = Math.min(1, Math.max(0, (0.8 * h - Math.abs(eased)) / (0.8 * h)));` (observed formula).
  5. `inner.style.transform = 'translate3d(0,' + eased.toFixed(1) + 'px,0)'; inner.style.opacity = opacity.toFixed(3);` At the very bottom of the page the transform is `0px` and opacity `1`.
- **Edge cases:** if the footer is taller than the viewport (mobile), use `h = innerHeight`. Reduced motion or no-JS → no transform, opacity 1. Focus inside the footer forces `transform: none; opacity: 1` (`.footer__inner:focus-within`), so keyboard users never land on faded content.

### Greeting rotator

- **Elements:** `.hello__word` (6).
- **State:** `i = 0`; interval 3000ms (`--hello-interval`).
- **Pseudo-code:** `tick(): const cur = words[i], nxt = words[(i+1)%n], after = words[(i+2)%n]; cur.className = 'hello__word was-active'; nxt.className = 'hello__word active'; after.className = 'hello__word next'; setTimeout(() => cur.className = 'hello__word', 700); i = (i+1)%n;`
- **Edge cases:** pause when the footer is out of view (IO) or the tab is hidden; reduced motion → no interval. The visible word is `aria-hidden`; screen readers get the static `footer.hello_sr`. No `aria-live` (the cheap build announced every word — do not).

### Clocks

- **Elements:** `.clock[data-tz]`, sibling `.time__text`.
- **State:** per clock `lastH`, `lastM` (accumulated degrees).
- **Pseudo-code (every 1000ms; DOM writes only when the minute changes):**
  1. `parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())` → `h`, `m`.
  2. `targetM = m * 6; targetH = (h % 12) * 30 + m * 0.5;`
  3. Accumulate: `degM = lastM + ((targetM - (lastM % 360) + 360) % 360)`; same for hours.
  4. `clock.style.setProperty('--minutes', degM + 'deg'); clock.style.setProperty('--hours', degH + 'deg'); text.textContent = hh + ':' + mm; text.dateTime = hh + ':' + mm;` visually hidden text `footer.time_sr` with city + time.
- **Edge cases:** first run sets values with `transition: none` (add `.no-transition` for one frame). Reduced motion → no transition on hands.

### Newsletter form

- **Elements:** `#newsletter`, `#newsletter-email`, `.field`, `.error`.
- **Events:** `submit` → `preventDefault()`; validate with `input.checkValidity()` and a non-empty value.
- **Pseudo-code:** invalid → `field.classList.add('error'); errorEl.textContent = copy.form_error; input.setAttribute('aria-invalid','true'); input.focus();` valid → `form.classList.add('complete'); field.classList.remove('error'); input.setAttribute('aria-invalid','false'); input.disabled = true; button.disabled = true; status (visually hidden, role="status") = copy.form_done;` `input` event clears the error.
- **Edge cases:** nothing is sent anywhere. Reduced motion → `slideDown` off, swaps instant.

### Anchor navigation

- **Elements:** links with `href^="#"` to existing ids.
- **Pseudo-code:** click → `preventDefault(); target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); target.focus({ preventScroll: true })` (targets get `tabindex="-1"`). Links with `href="#"` only `preventDefault()`.
- **Edge cases:** `scroll-margin-top: 100px` on `#homepage-blocks` and `#site-footer` (spec) so the header never covers the target.

### No-JS fallback

- Page visible (no fade), all reveals shown, splash static (CSS animations still run; they're decorative), desktop nav shown at every width, clocks show `--:--`, greeting shows the first word only. The form has no `action`, so a no-JS submit just reloads the page — acceptable for a sample.

---

## Assets

Inventory from `tools/tmp/tendril/` (≈ 99 files, ≈ 38.2 MB; the static `html/` scrape hit a Cloudflare challenge, so `playwright/homepage.html` is the canonical DOM).

### 3D models

N/A — no `.glb/.gltf/.obj/.fbx/.usdz` and no rendered `<model-viewer>` on the homepage. The theme CSS styles `.flowing-blocks … figure model-viewer` (`--progress-bar-color: #fff; --progress-bar-height: 0`), so project pages may embed models; not relevant to the sample.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| HK Grotesque | 300, 300i, 400, 400i, 500, 500i, 600, 600i, 700, 700i registered | eot, woff, woff2 | `tools/tmp/tendril/playwright/fonts/HKGrotesk-Regular__9edd50ea.woff2` (30 KB), `HKGrotesk-SemiBold__3aaa18ed.woff2` (31 KB) captured; others referenced as `../fonts/HKGrotesk-*` in `tendril.css` | yes (theme) |

Build: Hanken Grotesk 400 + 600 from Google Fonts.

### Images

16 lazy images on the homepage (`<img scroll="image" data-src data-srcset sizes alt="">`), plus the certification PNG. Representative rows:

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `playwright/images/1481311326-…__0ee1e4a2` | PNG | 2160×2160 | 258 KB | `/wp-content/uploads/2026/02/…-1.png` | square still (1:1) |
| `playwright/images/2014068772-…__cc483952` | PNG | 1080×1080 | 252 KB | `/wp-content/uploads/2026/02/99.png` | square still |
| `playwright/images/2078174800-…__1e91f143` | PNG | 3840×2160 | 431 KB | `/wp-content/uploads/2022/09/…16x9_4K_06-scaled.jpg` | 16:9 still |
| `playwright/images/2127603764-…__bbc28be8` | PNG | 1920×1080 | 82 KB | `/wp-content/uploads/2024/12/image-10-1.png` | still |
| `playwright/images/2127578469-…__015aa2d6` | JPG | 2560×1440 | 45 KB | `/wp-content/uploads/2024/06/…_4k_16x9.jpg` | 16:9 still |
| `playwright/images/1971188332-…__eb1ee8fd` | JPG | 3840×2160 | 233 KB | `/wp-content/uploads/2022/09/…-scaled.jpg` | still |
| `playwright/images/1467848022-…__e5f519f1` | JPG | 1080×1080 | 23 KB | `/wp-content/uploads/2022/06/…-2048x1152-1.jpg` | square still |
| `playwright/images/bcorp__bb91b0ae.png` | PNG | raster mark | 19 KB | `/wp-content/themes/tendril/assets/img/bcorp.png` | certification mark in footer |
| `playwright/images/{3M61…, EwQo…, _bWr…, jkTH…, LtY0…, 1}` | PNG/JPG | small | 0–10 KB | unknown | residual capture artifacts |

Aspect ratios used by the reel (observed): 1:1 and 16:9 (iframes declare `aspect_ratio="1:1|16:9"`); the build adds 4:5 for two tiles (spec) to vary the rhythm.

### SVGs & icons

- Inline SVGs: 2 — header logo (viewBox `0 0 192 192`, black square mark) and footer greeting mark (viewBox `0 0 42 42`, line drawing, stroke `#000`, fill `#FCFCFC` in the original's markup).
- Standalone SVG files: 0.
- Icon system: none; menu button is CSS.
- Build: no logo artwork (text wordmark); greeting mark replaced by the generic circle + dot in Iconography.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/media/LandingPage__69f2624a.mp4` | MP4 H.264, full-bleed, 6.8 MB | splash showreel, fixed behind the page |
| `playwright/media/Explosion_200x200__ecb95c14.mp4` | MP4 200×200, 280 KB | logo loop over the header mark (hidden on mobile/touch) |
| `playwright/media/27bac82a-…__bb7873ea.mp4` | MP4 1920×1080, ≈ 7.1 s | reel tile (Vimeo rendition) |
| `playwright/media/d883d339-…__e44412c5.mp4` | MP4 1080×1080, ≈ 7.5 s | reel tile (square) |
| `playwright/media/5b432e50-…__44c86600.mp4` | MP4 1920×1080, ≈ 4.6 s | reel tile |
| `playwright/media/1a278bbb-…__756e9d4d.mp4` | MP4 1920×1080, ≈ 3.5 s | reel tile |
| `playwright/media/ff3f9567-…__1e92b630.mp4` | MP4 1920×1080, ≈ 7.2 s | reel tile |
| `playwright/media/505be799-…__b1318d1a.mp4` | MP4 1920×1080, ≈ 7.5 s | reel tile |
| `playwright/media/1e8c5ef9-…__76dacb6c.mp4` | MP4 1920×1080, ≈ 3.7 s | reel tile |
| `playwright/media/{a3e168c6, be6e7706, a3465cad}…mp4` | MP4 segments, 3–88 KB | partial DASH segments |
| `playwright/other/playlist__*.json` (7) | Vimeo DASH manifests | 5–7 renditions each, 240p → 4K, 3.2–7.5 s loops |

8 Vimeo iframes on the homepage (background mode: muted, looped, no controls), loaded lazily and played only in view. No audio anywhere.

### Substitution plan for the build

Each `.art--N` is an absolutely positioned layer inside the tile; `background-size: 200% 200%` so `art-pan` can move it. Pseudo-elements add one "object" per tile.

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Splash showreel MP4 (`art.splash`) | CSS reel | `#homepage-splash { background: #000000; }` · `.splash__blob { position: absolute; width: 70vmax; height: 70vmax; border-radius: 50%; filter: blur(60px); mix-blend-mode: screen; opacity: 0.85; }` · blob 1 `left: -10vmax; top: -15vmax; background: radial-gradient(circle, #4B5BFF 0%, rgba(75,91,255,0) 65%)` · blob 2 `right: -15vmax; top: 10vmax; background: radial-gradient(circle, #FF7A3D 0%, rgba(255,122,61,0) 65%)` · blob 3 `left: 20vmax; bottom: -30vmax; background: radial-gradient(circle, #C3BBD7 0%, rgba(195,187,215,0) 65%)` · `.splash__ring { position: absolute; left: 50%; top: 50%; width: min(56vw, 56vh); aspect-ratio: 1; border-radius: 50%; background: conic-gradient(from 0deg, #FFFFFF, #8A8A8A, #1A1A1A, #D9D9D9, #FFFFFF); -webkit-mask: radial-gradient(circle, transparent 54%, #000000 55%, #000000 70%, transparent 71%); mask: radial-gradient(circle, transparent 54%, #000000 55%, #000000 70%, transparent 71%); }` · `.splash__grain { position: absolute; inset: 0; opacity: 0.08; background: repeating-radial-gradient(circle at 30% 30%, #FFFFFF 0 1px, transparent 1px 3px); }` |
| Reel tile 1, 16:9 (`art.1`) | gradient "render" | `linear-gradient(120deg, #0B0B0F 0%, #1E2A78 45%, #E8E2D0 100%)`; `::after` a horizontal light streak `left: -10%; right: -10%; top: 58%; height: 2px; background: linear-gradient(90deg, rgba(255,255,255,0), #FFFFFF, rgba(255,255,255,0)); transform: rotate(-6deg);` |
| Tile 2, 1:1 (`art.2`) | gradient | `radial-gradient(circle at 50% 45%, #F2F2F2 0 18%, #9A9A9A 19% 21%, #121212 22% 100%)` + `::after` concentric ring `inset: 22%; border: 1px solid rgba(255,255,255,0.4); border-radius: 50%;` |
| Tile 3, 4:5 (`art.3`) | gradient | `linear-gradient(180deg, #D8D3CA 0%, #8C7F6E 60%, #2B241C 100%)` + `::after` a pale "figure" `left: 38%; right: 38%; top: 18%; bottom: 10%; border-radius: 40% 40% 8% 8% / 20% 20% 8% 8%; background: linear-gradient(180deg, #F4F1EC, #BDB4A6);` |
| Tile 4, 16:9 (`art.4`) | gradient | `linear-gradient(135deg, #FF7A3D 0%, #C2185B 50%, #2A0A3D 100%)` |
| Tile 5, 16:9 (`art.5`) | gradient | `radial-gradient(ellipse at 30% 70%, #3DDC97 0%, #0E4D3A 45%, #050B09 100%)` + `::after` grid `background: linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 40px 40px, linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 40px 40px; inset: 0;` |
| Tile 6, 1:1 (`art.6`) | gradient | `conic-gradient(from 210deg at 50% 50%, #111111, #4B5BFF, #C3BBD7, #111111)` |
| Tile 7, 1:1 (`art.7`) | gradient | `linear-gradient(160deg, #F5E6C8 0%, #D4A24C 50%, #5A3A10 100%)` |
| Tile 8, 1:1 (`art.8`) | gradient | `radial-gradient(circle at 70% 30%, #FFFFFF 0%, #B8C4D6 30%, #2E3A4F 100%)` |
| Tile 9, 4:5 (`art.9`) | gradient | `linear-gradient(200deg, #1A1A1A 0%, #3A3A3A 50%, #FF3D2E 100%)` |
| Tile 10, 16:9 (`art.10`) | gradient | `linear-gradient(90deg, #000000 0%, #000000 30%, #C3BBD7 30%, #C3BBD7 32%, #000000 32%)` with `background-size: 200% 100%` and `::after` a white disc `width: 18%; aspect-ratio: 1; left: 58%; top: 30%; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #FFFFFF, #9A9A9A 70%, #3A3A3A);` |
| Header logo SVG + logo loop video | text wordmark | `brand.wordmark`, wordmark role, `currentColor`; no hover video |
| Greeting mark SVG | generic mark | circle `r=19` stroke 1.5 + dot `r=4`, `currentColor` (white) |
| Certification PNG | text badge | `.cert` component |
| Vimeo iframes | animated gradients | `.art` recipes + `art-pan` while `.is-playing` |

The build MUST NOT hotlink or copy any asset from the original site (no Vimeo embeds, no WordPress media URLs).

---

## Motion & Interaction

### Principles

- One curve: `var(--ease)` for every transition and keyframe except the clock hands (`var(--ease-spring)`) and the observed `ease-out` micro-transitions (header padding, link underline, page fade, form complete).
- Durations: `var(--dur-1000)` for media wipes and header hide; `var(--dur-600)` for text fades, greeting, menu; `var(--dur-400)` for underlines, header padding and colour; `var(--dur-200)` for the field underline.
- Delays: `var(--delay-300)` on every reveal (observed); menu links `0.2s + index × 0.03s`.
- Animate only `opacity`, `transform`, `clip-path`, colours and the mobile menu's `height` (observed; the one layout animation allowed).

### Specific behaviors

- **Link hover:** 1px underline draws left → right, `width 0 → 100%`, 400ms ease-out.
- **Tile hover (spec):** art scales to 1.03 over 1000ms `--ease`; title gets the underline.
- **Reveals:** media `clip-path` wipe top → bottom + opacity, 1000ms after a 300ms delay; captions and the manifesto fade 600ms after 300ms.
- **Header:** padding 40 → 20px when scrolled (400ms ease-out); colour/background swap when the splash leaves (400ms); hides on scroll down ≥ 1023px (1000ms), returns on scroll up.
- **Splash:** drifts up 0.35× viewport and scales to 1.08 at one viewport of scroll, eased with a 0.1 lerp.
- **Footer:** rises at 0.2× scroll speed with opacity from 0 to 1 over its last 0.8 × height.
- **Greeting:** word swap every 3000ms (600ms slide ±20 %).
- **Clocks:** hands spring to the new minute (600ms, overshoot curve).
- **Menu (< 768):** black panel grows 0 → full height (600ms); links fade in staggered 30ms from 200ms; bars form an X.
- **Cursor:** native. The original's work-page cursor-follow preview is not on the homepage and is not built.
- **Scroll:** native. No wheel interception.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
                           transition-duration: 0.01ms !important; transition-delay: 0ms !important; scroll-behavior: auto !important; }
  [data-reveal], .fade-in { opacity: 1 !important; clip-path: none !important; }
  .splash__blob, .splash__ring, .art { animation: none !important; }
  .splash__reel { transform: none !important; }
  .footer__inner { transform: none !important; opacity: 1 !important; }
}
```

JS under `reduce.matches`: no splash/footer rAF loops, no greeting interval, no `is-playing`, reveals applied at boot, anchor scrolling instant. Listen for `change` and start/stop accordingly.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile | default (< 768) | margin 20px, gutter 20px | 1 (blocks full width) | menu button + overlay; h1 32–42px/42px; para 20/30; captions below; row gap 80px; locations stacked |
| Tablet | `(min-width: 768px)` | 20px / 20px | 2 (1c = half, 2c/3c = full) | desktop nav inline; h1 48/64; para 25/40; header pad 40px; row gap 120px; locations 2-up |
| Laptop | `(min-width: 1023px)` | 20px / 20px | 4 | full flowing-blocks layout incl. `layout_right`; h1 spans 3 cols; footer intro 3 cols, form cols 3–4; header hides on scroll down; row gap 200px |
| Desktop | `(min-width: 1440px)` | margin 40px, gutter 32px | 4 | h1 68/80; padding-top 190, padding-bottom 200 |

Per section:

- **Header:** < 768 wordmark + button (39×39); ≥ 768 wordmark + nav (gap = gutter); sticky padding 20px at all sizes.
- **Splash:** always 100 % × `--vh100`; ring `min(56vw, 56vh)`.
- **Hero:** h1 full width < 1023, cols 1–3 ≥ 1023; top offset `1.2 × --vh100 + --padding-top`.
- **Reel:** see Layout & Grid column table. At < 1023 `layout_right` blocks become `layout_below` (caption under media, `max-width: 28em`). At < 768, blocks in the same row stack with `margin-top: var(--sp-40)` between them.
- **Footer:** single column < 1023 except locations (2-up ≥ 768); newsletter row keeps input + button on one line at every width (button text never wraps: `white-space: nowrap`); copyright row wraps.

**320px rule:** at 320×568: h1 is 32px/42px (8.53vw = 27.3px clamps up to 32px), every block is 280px wide, the newsletter input shrinks (`min-width: 0`), the copyright row wraps, and `document.documentElement.scrollWidth === 320`. Long words in the manifesto use `overflow-wrap: break-word`.

**Touch (`(hover: none)`):** no hover scale on tiles (they still "play" in view); underlines on nav links are shown for `aria-current` only; the header never hides (always visible on touch, matching the original disabling SmoothScroll on touch); the mobile menu is the only navigation below 768.

---

## Content & Voice

- **Tone:** confident and quietly poetic; the manifesto is one long, rhythmic paragraph about making the unseen visible, in first-person plural. Project captions are factual: client-style title, one-line description, discipline credit.
- **Sentence length:** manifesto ≈ 50–60 words in 2–3 sentences; caption descriptions 8–14 words; titles 1–4 words.
- **Capitalization:** sentence case for body; title case for project titles; no all-caps anywhere.
- **Punctuation:** en/em-dashes in prose; middle dots between credit items (spec); greetings end with an exclamation mark.
- **CTA vocabulary:** almost none — the newsletter submit is the only button; the tiles themselves are the calls to action. Nav labels are single nouns.
- **Numbers:** clocks in 24-hour `HH:MM` (spec); phone numbers are not shown in the sample.
- **Names:** all project and client names below are fictional. Office cities are the studio's own; address lines are placeholders.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Tendril — motion and CGI studio (sample) | 40 |
| `meta.description` | meta description | A study of a motion studio homepage: fixed showreel, one-paragraph manifesto, flowing four-column reel and a black footer. | 122 |
| `skip.label` | `#skip` | Skip to content | 15 |
| `brand.wordmark` | `#logo` | Tendril | 7 |
| `header.home` | `#logo` aria-label | Tendril, back to top | 20 |
| `header.menu_open` | menu button (closed) | Open menu | 9 |
| `header.menu_close` | menu button (open) | Close menu | 10 |
| `nav.1` | nav link 1 | Work | 4 |
| `nav.2` | nav link 2 | Studio | 6 |
| `nav.3` | nav link 3 | Careers | 7 |
| `nav.4` | nav link 4 | Contact | 7 |
| `nav.footer` | mobile menu foot | Toronto · São Paulo | 19 |
| `hero.manifesto` | `#homepage-hero h1` | We give shape to the things that move too fast, sit too deep or run too small to notice. Machines, materials, markets and moods become film you can feel, lit like product and cut like music, and built frame by frame until a stranger stops, looks twice and finally understands. | 276 |
| `reel.heading` | visually hidden h2 | Selected work | 13 |
| `work.1.title` | block 1 | Meridian Run | 12 |
| `work.1.desc` | block 1 | Launch film for an electric endurance car, shot entirely in light. | 66 |
| `work.1.credit` | block 1 | Direction · CGI · 2026 | 22 |
| `work.1.alt` | block 1 art | A dark track lit by a single streak of white light | 50 |
| `work.2.title` | block 2 | Quiet Core | 10 |
| `work.2.desc` | block 2 | A data centre's heart rendered as a slow, breathing sculpture. | 62 |
| `work.2.credit` | block 2 | Design · Animation · 2026 | 25 |
| `work.2.alt` | block 2 art | A pale disc inside dark concentric rings | 40 |
| `work.3.title` | block 3 | Second Skin | 11 |
| `work.3.desc` | block 3 | Portrait loops for a robotics lab learning to walk among people. | 64 |
| `work.3.credit` | block 3 | Animation · 2025 | 16 |
| `work.3.alt` | block 3 art | A smooth pale figure against warm stone tones | 45 |
| `work.4.title` | block 4 | Ember Hours | 11 |
| `work.4.desc` | block 4 | Holiday idents where glass objects melt into evening colour. | 60 |
| `work.4.credit` | block 4 | Direction · Design · 2025 | 25 |
| `work.4.alt` | block 4 art | Orange fading through magenta into deep violet | 46 |
| `work.5.title` | block 5 | Field Signal | 12 |
| `work.5.desc` | block 5 | Broadcast package for a season of night-time championship games. | 64 |
| `work.5.credit` | block 5 | Design · Motion system · 2025 | 29 |
| `work.5.alt` | block 5 art | A green glow over a fine measuring grid | 39 |
| `work.6.title` | block 6 | Orbit Card | 10 |
| `work.6.desc` | block 6 | A payment card that turns like a small planet. | 46 |
| `work.6.credit` | block 6 | CGI · 2024 | 10 |
| `work.6.alt` | block 6 art | A swirl of blue, lilac and black | 32 |
| `work.7.title` | block 7 | Gilt | 4 |
| `work.7.desc` | block 7 | Product stills for a watchmaker's anniversary edition. | 54 |
| `work.7.credit` | block 7 | Look development · 2024 | 23 |
| `work.7.alt` | block 7 art | Warm gold light fading to bronze | 32 |
| `work.8.title` | block 8 | Cloud Desk | 10 |
| `work.8.desc` | block 8 | Explainer world for hybrid work, built from soft paper light. | 61 |
| `work.8.credit` | block 8 | Direction · Animation · 2023 | 28 |
| `work.8.alt` | block 8 art | A bright highlight over cool blue-grey | 38 |
| `work.9.title` | block 9 | Redline | 7 |
| `work.9.desc` | block 9 | Tournament opener for a global game final. | 42 |
| `work.9.credit` | block 9 | CGI · Compositing · 2023 | 24 |
| `work.9.alt` | block 9 art | Charcoal fading into a red glow | 31 |
| `work.10.title` | block 10 | Brand Refresh | 13 |
| `work.10.desc` | block 10 | Our own identity, rebuilt as a system of moving marks. | 54 |
| `work.10.credit` | block 10 | Studio · 2022 | 13 |
| `work.10.alt` | block 10 art | A lilac line and a silver sphere on black | 41 |
| `footer.hello_sr` | hidden greeting | Hello | 5 |
| `footer.hello.1` | greeting 1 | Hello! | 6 |
| `footer.hello.2` | greeting 2 | Bonjour! | 8 |
| `footer.hello.3` | greeting 3 | Olá! | 4 |
| `footer.hello.4` | greeting 4 | Ciao! | 5 |
| `footer.hello.5` | greeting 5 | Hallo! | 6 |
| `footer.hello.6` | greeting 6 | Hej! | 4 |
| `footer.statement` | statement | Got a strange idea or a hard problem? Tell us about it. | 55 |
| `footer.office.1.city` | location 1 | Toronto | 7 |
| `footer.office.1.address` | location 1 | Studio address line 1 · Toronto, Canada · hello@studio.example | 62 |
| `footer.office.2.city` | location 2 | São Paulo | 9 |
| `footer.office.2.address` | location 2 | Studio address line 2 · São Paulo, Brazil · ola@studio.example | 62 |
| `footer.time_sr` | hidden time | Local time in {city}: {HH:MM} | 29 |
| `footer.form.label` | newsletter label | Occasional news, no noise | 25 |
| `footer.form.placeholder` | input placeholder | Email address | 13 |
| `footer.form.submit` | submit | Sign up | 7 |
| `footer.form.error` | error | Please enter a valid email | 26 |
| `footer.form.done` | complete message | You're on the list. | 19 |
| `footer.copyright` | copyright | © 2027 Tendril sample | 21 |
| `footer.cert` | badge | Certified studio | 16 |
| `footer.social.1` | social 1 | Reel | 4 |
| `footer.social.2` | social 2 | Journal | 7 |
| `footer.social.3` | social 3 | Photos | 6 |
| `footer.social.4` | social 4 | Portfolio | 9 |

Address lines render as three lines (split at the `·`). The email addresses are fictional (`.example`).

---

## Information Architecture

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | homepage: splash, manifesto, reel, footer | this page |
| `/work` | work index with filters (`section#work-filters`) and a cursor-follow preview | `nav.1` → `#homepage-blocks` |
| `/work/{slug}` | project pages (≈ 21 slugs referenced), colour-block sections, galleries | every tile → `#` |
| `/studio` | manifesto block, services, key people, team marquee (`@keyframes team`) | `nav.2` → `#` |
| `/careers` | roles table, application form (Chosen selects, file upload) | `nav.3` → `#` |
| `/contact` | contact sections | `nav.4` → `#site-footer` |
| `admin-ajax.php` (POST) | newsletter and career form handler | not called |
| External social profiles (4) | — | footer links → `#` |

Page-to-page transitions in the original use smoothState (AJAX swap, 0.4s ease-out body fade); the sample has no routes.

---

## Accessibility

- **Color contrast:** see Color → Pairings. Build text pairings: black/white 21:1 everywhere; caption credits `#707070` on white 4.95:1; footer secondary `#808080` on black 5.32:1; error text `#FF5A5A` on black 6.86:1; selection black on lilac 11.41:1. The original's `#808080` on white (3.95:1) and white-on-lilac selection (1.84:1) are not used.
- **Header over splash:** white text on the reel. The reel stand-in's brightest areas are the lilac blob (white text 1.84:1 on pure `#C3BBD7`); so the header gets `text-shadow: 0 0 12px rgba(0, 0, 0, 0.35)` while `.is-on-dark` (spec — the one allowed text-shadow) and the blobs are kept at `opacity: 0.85` and blurred, so the area behind the header averages darker than `#555555` (≥ 7:1 with white).
- **Focus indicators:** the original resets outlines and adds nothing. Build:

```css
:focus { outline: none; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.block:focus-visible { outline: 2px solid var(--black); outline-offset: 6px; }
#site-footer :focus-visible, #nav-container :focus-visible { outline-color: var(--white); }
```

- **Keyboard:** order = skip → wordmark → nav (≥ 768) or menu button (< 768) → 10 reel tiles → newsletter input → submit → 4 social links. The menu overlay traps focus, Escape closes it and returns focus to the button. Skip link targets `#homepage-hero` (`tabindex="-1"`).
- **Landmarks:** `<header>`, `<nav aria-label="Primary">`, `<nav aria-label="Mobile">` (inside the overlay, `inert` when closed), `<main id="main">`, `<footer>`. One `<h1>` (manifesto); `<h2>`s: reel (hidden), greeting; `<h3>` per office.
- **Link names:** each tile `<a>` has `aria-label` = project title (the original's tiles carried a placeholder label that screen readers read verbatim — the build fixes this).
- **Live regions:** none for the greeting (it is `aria-hidden` with static hidden text); the form uses `role="alert"` on the error and a visually hidden `role="status"` for success.
- **Motion:** reduced-motion handling per Motion & Interaction (absent in the original).
- **Alt text:** tile art `role="img"` + `aria-label` from `work.N.alt`; splash `aria-hidden`; greeting mark and clock `aria-hidden` (time given as text).
- **Forms:** visible `<label for>`, `type="email"`, `autocomplete="email"`, `aria-invalid` toggled, error tied with `aria-describedby`.
- **Language:** `<html lang="en">`; greetings in other languages are `aria-hidden`, so no `lang` switching is needed.

---

## Build Specification

### Files

- `showcase/html/tendril/index.html` — links `../../css/tendril/style.css`
  and `../../js/tendril/script.js` (two levels up, exactly).
- `showcase/css/tendril/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/tendril/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tendril — motion and CGI studio (sample)</title>
  <meta name="description" content="A study of a motion studio homepage: fixed showreel, one-paragraph manifesto, flowing four-column reel and a black footer.">
  <meta name="theme-color" content="#000000">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/tendril/style.css">
  <script src="../../js/tendril/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with all 10 reel blocks written out (classes per the Rows table) and every string from the copy deck.
2. Paste the `:root` block and the three `min-width` token overrides into `style.css`.
3. Base: reset margins, `box-sizing`, `body` (16px/1, `--black` on `--white`), `::selection { background: var(--purple); color: var(--black); }`, `.visually-hidden`, skip link, focus styles.
4. Typography classes: `.h1`, `.h2`, `.para`, strong/small rules, wordmark.
5. Layout: `.container` 4-column grid with margin/gutter tokens.
6. Header (states `is-on-dark`, `is-on-light`, `is-sticky`, `is-hidden`), desktop nav with draw-underline links, menu button bars, mobile overlay.
7. Splash: fixed layer, reel stand-in (blobs, ring, grain) and its keyframes.
8. Hero: transparent-then-white background, offset padding, h1 placement.
9. Reel: `.block` grid placement for `size_*`, `position_*`, `layout_*`; media wipe; captions; the 10 art recipes and `art-pan`.
10. Footer: black slab, intro (mark + greeting + statement), locations with clocks, newsletter field states, copyright row with badge and links.
11. Responsive rules (tablet 2-column mapping, mobile stacking, footer grid), `(hover: none)` rules, 320px check.
12. Reduced-motion block.
13. JS in one IIFE: boot (`--vh100`, `is-ready`), header states, menu, anchor nav, reveal IO, play-in-view IO, splash rAF, footer rAF, greeting, clocks, form — each guarded.
14. Verify all Acceptance Criteria at 1440×900, 1024×768, 768×1024, 375×812, 320×568.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not reproduce or closely paraphrase the original manifesto; use `hero.manifesto` exactly.
- Do not draw the studio's logo mark (no black square with cut-out letterforms); the header shows the text wordmark only.
- Do not add sections the homepage does not have: no team marquee, no careers strip, no services list, no "scroll" hint text. The page is splash → manifesto → reel → footer.
- Do not hijack scrolling (no wheel/touch listeners that call `preventDefault`, no `position: fixed` on `body` or `main`, no transform on a scroll container).
- Do not put `aria-live` on the greeting rotator.
- Do not use any font other than Hanken Grotesk 400/600; no italics, no 300/500/700.
- Do not add borders, rounded corners (except the clock and greeting mark), shadows (except the header's on-dark text-shadow), or filled buttons.
- Do not centre the manifesto or captions; everything is left-aligned.
- Do not overlay captions on the media; captions sit below (or to the right at ≥ 1023).
- Do not use `#808080` for text on white; use `--grey-text` `#707070`.
- Do not show office street addresses or phone numbers; use the placeholder lines.
- Do not load Vimeo, YouTube, jQuery or any CDN script; no `<iframe>` or `<video>` elements.
- Do not use an easing other than `--ease`, `--ease-spring` (clocks) or `ease-out` (the four observed micro-transitions).

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 before scrolling, the viewport shows only the black splash reel (blobs + spinning ring) with the white wordmark top-left at 40px from the left and 40px from the top, and four white nav links top-right.
- [ ] `#homepage-hero h1` computes to Hanken Grotesk 400, 68px, line-height 80px, letter-spacing −1.36px, colour `rgb(0, 0, 0)` at 1440px; 48px/64px at 1024px; 32px/42px at 375px.
- [ ] At 1440×900 the hero h1's top edge sits at `1.2 × 900 + 190 = 1270px` from the document top (± 2px), left edge at x = 40px, width = 3 columns (1012px).
- [ ] Caption text (`.block__caption`) computes to 25px/40px at ≥ 768px, title weight 600, description 400, credit 16px `rgb(112, 112, 112)`.
- [ ] Footer background computes to `rgb(0, 0, 0)` and text to `rgb(255, 255, 255)`; the page has no element with a non-zero `border-radius` except `.clock` and the greeting mark.
- [ ] Selecting text shows a `#C3BBD7` background with black text.
- [ ] No element has a `box-shadow`; the only `text-shadow` is on `#site-header.is-on-dark`.
- [ ] Every `.art` tile shows its gradient recipe; tiles 1, 4, 5 and 10 are 16:9, tiles 2, 6, 7, 8 are 1:1, tiles 3 and 9 are 4:5.

### Structure

- [ ] The HTML contains exactly one `<h1>`, one `<main>`, one `<header>`, one `<footer>`, and exactly 10 `a.block` elements in 7 `.blocks` rows.
- [ ] At 1440px block 2 (`size_2c position_2 layout_right`) has its media spanning grid columns 2–3 and its caption in column 4, bottom-aligned with the media.
- [ ] `<main>` contains only `#homepage-splash`, `#homepage-hero` and `#homepage-blocks` (no marquee, careers or extra sections).
- [ ] The Google Fonts link is exactly `family=Hanken+Grotesk:wght@400;600&display=swap`, and no other font or script origin is requested.
- [ ] `node tests/run-tests.js --slug tendril` passes.

### Behavior

- [ ] Scrolling from 0 to 900px at 1440×900 moves `.splash__reel` up (computed `--transform` ≈ −315px when settled) and scales it to ≈ 1.08; native scrolling is never intercepted (`wheel` listeners are passive).
- [ ] Each `figure.block__media` starts with `clip-path: inset(0px 0px 100% 0px)` and opacity 0, and animates to `inset(0px)` / 1 over 1000ms with a 300ms delay once it is 70px inside the viewport.
- [ ] The header gains `is-sticky` (padding 20px) after 10px of scroll, switches to black-on-white once the splash has scrolled away, and at ≥ 1023px hides on scroll down and reappears on scroll up.
- [ ] The footer greeting changes word every 3000ms with a vertical slide, cycling through all six greetings.
- [ ] Both clocks show the current time for their office's time zone in `HH:MM`, and their hands match it; when the minute changes the minute hand springs forward, never backward.
- [ ] Submitting the newsletter with `abc` shows the red underline and `footer.form.error` with the `slideDown` bounce; submitting `a@b.co` fades the row out and shows `footer.form.done` 600ms later.
- [ ] The footer content rises with a lag: when the footer's top first enters the viewport `.footer__inner` has a negative translateY and opacity < 1; at the page bottom it is `translate3d(0, 0, 0)` with opacity 1.
- [ ] At 375px, pressing the menu button grows the black overlay to full height over 600ms, fades the four links in with a 30ms stagger and turns the bars into an X; Escape closes it.

### Responsive

- [ ] At 768×1024, the desktop nav is visible, the menu button is hidden, size_1c blocks are half width and size_2c/size_3c blocks are full width, and all captions are below their media.
- [ ] At 1024×768, the 4-column layout applies with 20px margins and gutters (blocks: 1c = 231px, 2c = 482px, 3c = 733px).
- [ ] At 375×812, every block is full width (335px), the footer is a single column and the newsletter input and "Sign up" button stay on one line.
- [ ] At 320×568, `document.documentElement.scrollWidth` is 320 with the menu closed and open.
- [ ] On a `(hover: none)` device the header never hides and tiles do not scale on tap.

### Accessibility

- [ ] Tab from page load focuses `#skip` first; activating it moves focus to `#homepage-hero`.
- [ ] Every link, button and input shows a 2px `currentColor` focus outline with 4px offset (6px on tiles); none relies on the browser default being absent.
- [ ] Each `a.block` has an accessible name equal to its project title; each `.art` has `role="img"` and a label.
- [ ] With the mobile menu open, `#main` and `#site-footer` are `inert` and Tab cycles within the header and overlay.
- [ ] With `prefers-reduced-motion: reduce`, all reveals are visible at load, the splash and tiles are static, the greeting does not cycle and no transition lasts longer than 0.01ms.
- [ ] The greeting rotator has no `aria-live`; the form error uses `role="alert"` and sets `aria-invalid="true"` on the input.

---

## Sources

URLs opened by the v1 author (no network access was used for v2):

- https://tendril.ca (redirects to https://tendril.studio) — homepage; rendered DOM in `tools/tmp/tendril/playwright/homepage.html` (51,629 bytes)
- `https://tendril.studio/wp-content/themes/tendril/assets/css/tendril.css?v1.36` → `playwright/css/tendril__48d47c76.css` (58,805 bytes)
- `https://tendril.studio/wp-content/themes/tendril/assets/js/tendril.js?v1.36` → `playwright/js/tendril__b5e878e2.js` (112,669 bytes)
- `https://player.vimeo.com/api/player.js` (`@vimeo/player` 2.30.4) and the iframe player module (4.46.60)
- WordPress includes (jQuery 3.7.1, jQuery Migrate 3.4.1), TaxoPress frontend assets, `wp-json/wp/v2/pages/8`
- 8 Vimeo iframe URLs and 16 WordPress media URLs on the homepage (listed in v1)

Dump paths and repository files used for v2:

- `tools/tmp/tendril/playwright/{homepage.html,css,js,fonts,images,media,other}` — as cited by v1
- `websites/tendril/design.md` (v1, 2026-06-20) — primary source of observed values
- `template/design.md` (v2 template), `tests/run-tests.js`
- `showcase/html/tendril/index.html`, `showcase/css/tendril/style.css`, `showcase/js/tendril/script.js` — earlier build, read only to find drift (paraphrased manifesto, traced logo mark, extra marquee/careers sections, `aria-live` greeting)
- No repo-root screenshot exists for this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: token block with breakpoint overrides, Hanken Grotesk substitute, exact reel row map, component states, native-scroll stand-ins for SmoothScroll (splash parallax, footer rise), copy deck, accessibility fixes (selection contrast, secondary text, focus, tile labels) and acceptance criteria. Removed the quoted manifesto, street address and phone number present in v1.
- 2026-06-20 — Initial draft, produced from the `tools/tmp/tendril/` dump (scraped 2026-06-19, 99 files, ≈ 38.2 MB).
