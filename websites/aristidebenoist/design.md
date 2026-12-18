# Aristide Benoist — design.md

> A structured design specification of **https://aristidebenoist.com**,
> written so a human or agent can reconstruct its look-and-feel without
> seeing the original site, and so a small coding model can build a
> faithful sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/aristidebenoist/` (gitignored)
> **Build target:** `showcase/html/aristidebenoist/index.html`, `showcase/css/aristidebenoist/style.css`, `showcase/js/aristidebenoist/script.js`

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

A creative developer's portfolio that is one fixed, non-scrolling viewport: a full-bleed WebGL canvas draws a horizontal filmstrip of project covers whose central tiles bulge toward the viewer and bloom from washed-out grey into colour, while two enormous lines of the current project's name — each letter individually masked and animated — fill the screen in that project's accent colour over that project's background colour. Wheel or drag slides the strip with heavy, frame-rate-independent damping; the whole page re-tints as the index changes. Tiny bold uppercase labels (10–12px) pin the four corners and the bottom centre like film-slate metadata. The same surface switches, without page loads, into a work-detail mode (a centred 16:9 preview with a vertical thumbnail rail and a moving selection frame) and an about mode (a monumental two-row code-like name on near-black `#141414` in sage-grey `#BAC4B8`, with lists of clients and recognition). No borders, no radii, no shadows: the design is all scale contrast, colour and motion.

**Category:** Personal portfolio (creative developer)
**Primary surface observed:** Home slider (`/`) as rendered DOM and computed styles at 1440×900, desktop CSS and JS, and the XHR JSON with all 30 projects; work and about modes from markup, CSS and JS
**Tone:** restrained, technical, confident; minimal copy in uppercase lockups
**Framework detected (if any):** none — hand-written JS (single 69,520-byte bundle), hand-written GLSL ES 1.0 shaders, hand-written CSS; SPA routing via `history.pushState` and an XHR JSON payload

### Signature traits (must survive any rebuild)

1. **One fixed viewport, no document scroll:** `#app { position: fixed; inset: 0; overflow: hidden }`; every interaction (wheel, drag, keys) drives a damped value, never the scrollbar.
2. **Per-project colour pair re-tints everything:** each project has an accent (`txt`) and a background (`bg`); the canvas clear colour, title, labels and nav all lerp to the active project's pair (background damped at 5 % per 60fps frame).
3. **Giant two-line title:** display face at `37.5vh` (337.5px at 900px tall), line-height `0.75em`, tracking `-0.024em`, line 1 from `calc(50% - 33.125vh)`, line 2 from `50%`; each letter is its own `overflow: hidden` mask whose inner slides from `translate3d(-101%, 0, 0)` to 0 over 1600ms expo-out with a 22ms per-letter stagger and line 2 delayed 400ms.
4. **Curved filmstrip shader:** tiles near the screen's centre are lifted in z by a smoothstep parabola (perspective makes them larger) and fade from a 40 %-alpha grey luminance version into full colour, then are multiplied by the background tint.
5. **Damped kinematics:** wheel/drag targets are approached with `lerp(curr, targ, 1 - (1 - 0.07)^(dt))` (7 % per 60fps frame); drag sensitivity 1.2; snap to the nearest tile on release.
6. **Corner slate typography:** bold uppercase labels 10px/10px at `bottom: 48px` left/right gutters 50px, wordmark at `top: 35px; left: 38px` (50px/44px), a centred `PROJECTS` button with a 14×14 polygon icon and 1px vertical rule at `top: 49px`, a centred `EXPLORE` CTA at `bottom: 49px`.
7. **External links end in `↗`** that fades in on hover (400ms) and out (200ms).
8. **Zero decoration:** `border-radius: 0` and no `box-shadow` on every element; the only border is the 1.34px selection frame in work mode and the 1px vertical rules.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

The sample has 10 fictional projects (not 30), hash routes instead of server routes (`#/`, `#/work/<slug>`, `#/about`), WebGL1 shaders written for the build that reproduce the observed technique, and procedurally painted covers. The owner's first name appears only as the plain-text wordmark.

---

## Visual Language

### Color

Chrome colours (observed):

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#141414` | `<html>` inline background, boot-script `color.bg`; about mode and loader |
| Background (elevated) | `--bg-elevated` | `#171717` | manifest `theme_color` / `background_color`, favicon ground |
| Background (subtle) | `--bg-subtle` | `#1E1E1E` | (spec) placeholder tile before a cover is painted |
| Text (primary) | `--text-primary` | `#BAC4B8` | boot-script `color.txt`; about text, loader digits, default nav |
| Text (secondary) | `--text-secondary` | `#8A9388` | (spec) list counts and the rights line in about mode |
| Mark | `--mark` | `#B9C6B8` | favicon bars |
| Accent | `--accent` | runtime; default `#D9D9D9` | current project's `txt`; title, labels, nav (spec: nav follows it outside about) |
| Accent (hover) | `--accent-hover` | same as `--accent` | hover never changes hue; it reveals `↗` and the underline instead |
| Project background | `--p-bg` | runtime; default `#0A0A0A` | current project's `bg`; GL clear colour and tint |
| Project label | `--p-label` | runtime; default `#D9D9D9` | (spec) small-text colour, see rule below |
| Border | `--border` | `currentColor` | work-mode selection frame `1.34px solid`, vertical rules `1px` |
| No-JS panel bg | `--iss-bg` | `#FFFFFF` | `.iss-w` |
| No-JS panel text | `--iss-text` | `#000000` | `.iss-w` |
| Mask icon | — | `#0B0C0C` | `<link rel="mask-icon">` only; not used in the build |

Per-project palettes. The original carries 30 projects; the build uses 10 fictional projects whose colour pairs are taken from observed rows chosen so that the title passes the 3:1 large-text minimum (multiply and overlay values are the observed values of the same rows):

| Build # | Observed row | Accent (`txt`) | Background (`bg`) | Title ratio | `multiply` | `inOverLight` | Media count |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | 05 | `#D9D9D9` | `#0A0A0A` | 14.03 | 0.75 | 0.5 | 8 |
| 02 | 03 | `#FFF1CE` | `#DE4C3F` | 3.59 | 1.00 | 0.8 | 7 |
| 03 | 16 | `#55729C` | `#EDE8DE` | 4.02 | 1.00 | 0.7 | 8 |
| 04 | 13 | `#FEA8B1` | `#1D1C22` | 9.22 | 0.75 | 0.7 | 7 |
| 05 | 24 | `#321D44` | `#ECDCE9` | 11.46 | 1.00 | 0.7 | 7 |
| 06 | 10 | `#DA452F` | `#0C0C0C` | 4.54 | 0.75 | 0.7 | 7 |
| 07 | 27 | `#D2DCF2` | `#32447F` | 6.73 | 1.00 | 0.7 | 8 |
| 08 | 20 | `#1E1F28` | `#B99E94` | 6.54 | 1.00 | 0.7 | 6 |
| 09 | 17 | `#E9786A` | `#222223` | 5.57 | 1.00 | 0.7 | 5 |
| 10 | 30 | `#734130` | `#ADADAB` | 3.70 | 1.00 | 0.7 | 8 |

**Small-text rule (spec):** labels under 18px use the accent when accent/bg ≥ 4.5:1, otherwise the darker of `#141414` / `#FFFFFF` that reaches ≥ 4.5:1. Resulting `--p-label`: 02 → `#141414` (4.57:1), 03 → `#141414` (15.09:1), 10 → `#141414` (8.20:1); every other project uses its accent.

Contradictions and corrections:

- v1 says the homepage starts on the first observed project's gold-on-white pair; that pair is `#CC9933` on `#FFFFFF` = **2.57:1**, which fails even the large-text minimum, so the build does not use it (nor the other eleven observed pairs below 3:1).
- v1 says the nav is `#BAC4B8` after every page change; on light project backgrounds that would be ~1.5:1. The build keeps `#BAC4B8` only in about mode and on the loader and lets the nav follow `--p-label` elsewhere (spec).

- **Usage ratios** (home at 1440×900): project background ≈ 70 %, cover tiles ≈ 12 %, title letters ≈ 15 %, labels ≈ 3 %.
- **Pairings** (WCAG, computed):

| Text | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#BAC4B8` | `#141414` | 10.24 | about text, loader digits |
| `#BAC4B8` | `#171717` | 9.97 | (theme colour surface) |
| `#8A9388` | `#141414` | 5.80 | (spec) secondary text in about |
| `#D9D9D9` | `#0A0A0A` | 14.03 | project 01 title and labels |
| `#141414` | `#DE4C3F` | 4.57 | project 02 labels |
| `#FFF1CE` | `#DE4C3F` | 3.59 | project 02 title (large only) |
| `#141414` | `#EDE8DE` | 15.09 | project 03 labels |
| `#55729C` | `#EDE8DE` | 4.02 | project 03 title (large only) |
| `#DA452F` | `#0C0C0C` | 4.54 | project 06 title and labels |
| `#141414` | `#ADADAB` | 8.20 | project 10 labels |
| `#734130` | `#ADADAB` | 3.70 | project 10 title (large only) |
| `#000000` | `#FFFFFF` | 21.00 | no-JS panel |
| `#CC9933` | `#FFFFFF` | 2.57 | FORBIDDEN (observed first project; fails) |

### Typography

Two self-hosted faces are observed: **TNY** (display, weight 400, a 2,760-byte subset WOFF2) and **jws** (labels/body, weight 700, a 4,228-byte subset WOFF2). Their glyph shapes could not be inspected for v2 (the dump is not in the repository), so the substitutes are chosen from the observed metrics: TNY sets huge, tight (`-0.024em`) lowercase lines at `0.75em` leading; jws is a bold sans used tiny and uppercase.

Body has `font-feature-settings: "liga" off` (observed) and `html` has `-webkit-font-smoothing: antialiased`.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (project title) | `var(--font-display)` | 400 | `var(--fs-title)` = `37.5vh` wide / `26.50602vw` narrow | 0.75 | `-0.024em` |
| Display (about name) | `var(--font-display)` | 400 | `var(--fs-name)` = `calc(17.5vh + 100px)` (≥850px tall), `calc(15vh + 100px)` (750–849), `calc(13.33333vh + 100px)` (<750) | 0.747 | `0` |
| Wordmark / loader counter | `var(--font-display)` | 400 | `var(--fs-mark)` = `50px` | 0.88 (44px) | `-0.02em` (wordmark), `-0.01em` (counter) |
| CTA / button label | `var(--font-label)` | 700 | `var(--fs-cta)` = `12px` | 34px in `.e`, 14px elsewhere | `-0.02em` |
| Social list (about) | `var(--font-label)` | 700 | `var(--fs-social)` = `12px` | 14px | `0` |
| About paragraph | `var(--font-label)` | 700 | `var(--fs-para)` = `11px` | 10px | `0` |
| Info / nav label | `var(--font-label)` | 700 | `var(--fs-label)` = `10px` | 12px info, 10px nav | `0.02em` info, `0` nav |
| Info key letter | `var(--font-label)` | 700 | `var(--fs-key)` = `6px` | 12px | `0.02em` |
| Body base / no-JS panel | `var(--font-label)` | 700 | `16px` | normal | `0` |

Resolved sizes:

| Token | 375×812 | 768×1024 | 1440×900 |
| --- | --- | --- | --- |
| `--fs-title` | 99.38px (26.5vw, narrow) | 203.53px (narrow) | 337.5px (37.5vh, observed computed) |
| line-height of title | 74.53px | 152.65px | 253.13px (observed computed) |
| `--fs-name` | 221.8px (17.5vh+100) | 279.2px | 257.5px (observed computed) |
| `--fs-mark` | 32px (spec ≤700) | 50px | 50px (observed computed) |
| `--fs-label` | 10px | 10px | 10px (observed computed) |
| `--fs-cta` | 12px | 12px | 12px (observed computed) |

The about name at 375×812 (221.8px) exceeds the screen width for six glyphs; the build caps it at ≤700px with `font-size: min(var(--fs-name), 22vw)` (spec), giving 82.5px.

Notes:

- **Case:** titles are lowercase as authored in the markup (observed letters `h o u s e`); every label, button, nav item and about text is uppercase.
- **Letter split:** each title letter is `<span class="ch"><span>x</span></span>`; spaces are `<span class="ch -sp">` with width `0.25em` (spec).
- **text-wrap:** never; each title line is one line, `white-space: nowrap`.
- **Numerals:** loader digits and paginator use `font-variant-numeric: tabular-nums` (spec).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| TNY (display, 400) | Inter Tight | 400 | `"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif` | neutral grotesque designed for tight display setting; holds `-0.024em` tracking and `0.75em` leading without collisions in lowercase |
| jws (labels, 700) | Instrument Sans | 700 | `"Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif` | compact bold sans that stays legible at 10px uppercase; distinct from the display face |

The build MUST use exactly:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@700&family=Inter+Tight:wght@400&display=swap" rel="stylesheet">
```

The build MUST NOT reference "TNY", "jws", "Archivo" or "Space Grotesk".

### Spacing & radius

- **Base unit:** none in the CSS; positions are fixed pixel insets from the viewport edges plus `vh`/`vw` fractions. A design reference of 1600×1200 ("PSD") drives JS geometry: `ratio = min(innerWidth / 1600, innerHeight / 1200)`.
- **Scale** (observed insets, turned into tokens):

| Token | Value | Use |
| --- | --- | --- |
| `--edge-l` | `38px` | wordmark, loader, title left |
| `--edge-r` | `50px` | ABOUT link, `#n3`, thumb rail, rights |
| `--edge-b-l` | `50px` | `#n2` left, about social left |
| `--edge-top` | `35px` | wordmark, loader top |
| `--edge-top-nav` | `40px` | ABOUT / CLOSE top |
| `--edge-top-p` | `49px` | PROJECTS button top |
| `--edge-bottom` | `48px` | `#n2`, `.i-r`, rights, design credit |
| `--edge-bottom-2` | `47px` | `#n3`, `.i-l` |
| `--edge-bottom-cta` | `49px` | EXPLORE CTA |
| `--info-gap` | `140px` | `.i-r` offset from centre (observed); `.i-l` mirrored (spec) |
| `--space-1` | `4px` | (spec) icon-to-rule and rule-to-text gaps |
| `--space-2` | `8px` | (spec) underline offset, label gaps |
| `--space-3` | `24px` | (spec) about list row step |

- **Section padding:** none; every block is absolutely positioned inside the fixed `#app`.
- **Radii:** `--radius-0: 0` everywhere (observed `borderRadius: 0` for all 201 computed elements). There is no other radius.
- **Shadows:** none (observed).
- **Borders / hairlines:** `.e-l` and `#p-l` are 1px wide vertical rules (`border-right: 1px solid currentColor` on `.e-l`; background bar on `#p-l`); `#w-a` selection frame `1.34px solid currentColor`.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-gl` | `1` | WebGL canvas |
| `--z-slides` | `2` | `#li` title / info slides |
| `--z-controls` | `3` | `#p`, `#v` |
| `--z-work` | `4` | `#w` work detail |
| `--z-about` | `5` | `#a` about overlay |
| `--z-nav` | `10` | `#nav` |
| `--z-load` | `9998` | `#load` (observed value) |
| `--z-skip` | `10000` | (spec) skip link |

### Iconography

- **Style:** filled polygons on a 14×14 grid; no strokes; colour `currentColor`.
- **Library:** none — inline SVG.
- **Sizes:** 14×14px.
- **Glyphs:**

| Icon | Where | Markup |
| --- | --- | --- |
| Plus | `.e-s` in each slide, and `#p-s` on the home screen | `<svg viewBox="0 0 14 14"><polygon fill="currentColor" points="6.1,3 7.9,3 7.9,6.1 11,6.1 11,7.9 7.9,7.9 7.9,11 6.1,11 6.1,7.9 3,7.9 3,6.1 6.1,6.1"/></svg>` (geometry drawn for the build: a 1.8-unit-thick plus spanning 3–11) |
| Cross | `#p-s` in work mode (close) | same plus polygon with `transform="rotate(45 7 7)"` |
| External arrow | after external links | the Unicode character `↗` (U+2197), never an SVG |
| Favicon mark | `<link rel="icon">` | three vertical bars `x = 4, 7, 10`, `y = 3`, `2 × 10`, fill `#B9C6B8` on `#171717` |

The original morphs the polygon's points between plus and cross; the build rotates the same polygon 45° instead (spec, same visual end states).

---

## Design Tokens

```css
:root {
  /* chrome color */
  --bg-base: #141414;
  --bg-elevated: #171717;
  --bg-subtle: #1E1E1E;
  --text-primary: #BAC4B8;
  --text-secondary: #8A9388;
  --mark: #B9C6B8;
  --iss-bg: #FFFFFF;
  --iss-text: #000000;
  --border: currentColor;

  /* per-project color (JS overwrites these on index change) */
  --accent: #D9D9D9;
  --accent-hover: #D9D9D9;
  --p-bg: #0A0A0A;
  --p-label: #D9D9D9;
  --nav-color: var(--p-label);

  /* type */
  --font-display: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-label: "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --fs-title: 37.5vh;
  --fs-name: calc(17.5vh + 100px);
  --fs-mark: 50px;
  --fs-cta: 12px;
  --fs-social: 12px;
  --fs-para: 11px;
  --fs-label: 10px;
  --fs-key: 6px;
  --lh-title: 0.75;
  --lh-name: 0.747;
  --tr-title: -0.024em;
  --tr-mark: -0.02em;
  --tr-info: 0.02em;

  /* layout */
  --edge-l: 38px;
  --edge-r: 50px;
  --edge-b-l: 50px;
  --edge-top: 35px;
  --edge-top-nav: 40px;
  --edge-top-p: 49px;
  --edge-bottom: 48px;
  --edge-bottom-2: 47px;
  --edge-bottom-cta: 49px;
  --info-gap: 140px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 24px;
  --title-top-1: calc(50% - 33.125vh);
  --title-top-2: 50%;
  --preview-w: 96.2963vh;
  --preview-h: 54.16667vh;
  --thumb-w: 8.88889vh;
  --thumb-h: 5vh;
  --thumb-gap: 1.66667vh;
  --rail-h: 65vh;

  /* radius, borders, focus */
  --radius-0: 0;
  --rule: 1px;
  --frame: 1.34px;
  --focus-ring: 2px solid currentColor;
  --focus-offset: 4px;

  /* motion */
  --ease-o6: cubic-bezier(0.19, 1, 0.22, 1);          /* expo out, JS "o6" */
  --ease-o5: cubic-bezier(0.23, 1, 0.32, 1);          /* quint out, JS "o5" */
  --ease-o3: cubic-bezier(0.215, 0.61, 0.355, 1);     /* cubic out, JS "o3" */
  --ease-ui: cubic-bezier(0.25, 0.46, 0.45, 0.94);    /* observed CSS color/opacity */
  --ease-img: cubic-bezier(0.39, 0.575, 0.565, 1);    /* observed image fades */
  --dur-fast: 200ms;
  --dur-hover-in: 400ms;
  --dur-ui: 500ms;
  --dur-move: 1200ms;
  --dur-show: 1600ms;
  --dur-img: 1000ms;
  --stagger-letter: 22ms;
  --delay-line-2: 400ms;
  --delay-cta: 600ms;
  --damp-tr: 0.07;
  --damp-bg: 0.05;

  /* layers */
  --z-gl: 1;
  --z-slides: 2;
  --z-controls: 3;
  --z-work: 4;
  --z-about: 5;
  --z-nav: 10;
  --z-load: 9998;
  --z-skip: 10000;
}

/* Title switches between vh and vw at the design aspect ratio (observed) */
@media (max-aspect-ratio: 1660/1200) {
  :root {
    --fs-title: 26.50602vw;
    --title-top-1: calc(50% - 23.49398vw);
    --preview-w: 69.61178vw;
    --preview-h: 39.15663vw;
  }
}

/* About name steps by viewport height (observed) */
@media (max-height: 849px) { :root { --fs-name: calc(15vh + 100px); } }
@media (max-height: 749px) { :root { --fs-name: calc(13.33333vh + 100px); } }

/* Small screens (spec; the original serves a separate mobile bundle not in the dump) */
@media (max-width: 700px) {
  :root {
    --edge-l: 20px;
    --edge-r: 20px;
    --edge-b-l: 20px;
    --edge-top: 20px;
    --edge-top-nav: 24px;
    --edge-bottom: 24px;
    --edge-bottom-2: 24px;
    --edge-bottom-cta: 72px;
    --fs-mark: 32px;
    --fs-name: min(calc(17.5vh + 100px), 22vw);
  }
}
```

---

## Layout & Grid

- **Max content width:** none; the app is the viewport.
- **Container:** `#app { position: fixed; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; user-select: none; }` (observed). Build exception: `#a-p` and `#a-list` set `user-select: text` (spec, lets people copy about text).
- **Grid:** none. Absolute positioning against edges and the centre line. JS geometry uses the 1600×1200 reference: `ratio = min(innerWidth / 1600, innerHeight / 1200)`, `psdW = innerWidth / 1600`.
- **Breakpoints:** the original mixes width, height and aspect-ratio queries (desktop-first `max-*` for hiding, `min-*` for growing). The build keeps them verbatim:

| Query | Effect |
| --- | --- |
| `(min-aspect-ratio: 1660/1200)` | title and preview sized in `vh` (default tokens) |
| `(max-aspect-ratio: 1660/1200)` | title and preview sized in `vw` |
| `(max-width: 1350px)` | hide `.i-l` and `.i-r` |
| `(max-width: 1250px)` | hide `#a-design` and the third about list |
| `(max-width: 1150px)` | hide `#w-s-w` rail and `#w-a` frame |
| `(max-width: 1050px)` | hide `#a-list` |
| `(min-width: 1800px)` | about list columns 260px (else 230px) |
| `(max-width: 1550px)` | hide the fourth about list |
| `(max-height: 849px)` | about name `calc(15vh + 100px)`; hide social items 4–5 |
| `(max-height: 749px)` | about name `calc(13.33333vh + 100px)` |
| `(max-height: 700px)` | hide `#a-p` |
| `(max-height: 600px)` | hide `#a-list` |
| `(min-height: 870px)` | `#p-l` rule 16px tall |
| `(min-height: 810px) and (max-height: 869px)` | `#p-l` rule `1.2vh` tall |
| `(max-height: 809px)` | hide `#p-l` |
| `(max-width: 700px)` | (spec) mobile: smaller gutters, wordmark 32px, paginator hidden as observed, CTA raised |

- **Vertical rhythm:** the title's two lines occupy `[50% - 33.125vh, 50% - 5vh]` and `[50%, 50% + 28.125vh]` at the wide aspect (a 5vh gap); labels sit on 10–12px line boxes at fixed insets.

Z-order inside `#app` (bottom to top): `#gl` canvas → `#li` slides → `#p` / `#v` controls → `#w` work → `#a` about → `#nav` → `#load`.

Home geometry at 1440×900 (wide aspect): title line 1 top 151.88px, line 2 top 450px, each 253.13px tall; filmstrip centre line `y = 450px`; tile 135×180px (spec, see Behavior → Filmstrip); `.e` CTA bottom 49px centred; `#p` top 49px centred.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass to the accessible project list (not in the original).
- **Box:** `position: fixed; top: 8px; left: 8px; z-index: var(--z-skip); transform: translateY(-200%); background: var(--bg-base); color: var(--text-primary); padding: 8px 12px; font: 700 var(--fs-cta)/14px var(--font-label); text-transform: uppercase`; `:focus-visible { transform: none }`.
- **Contents:** `<a class="skip-link" href="#projects-list">` copy `skip.label`.

### 1. Loader (`#load`)

- **Purpose:** count to 100 while covers are painted, then hand the corner to the wordmark.
- **Box:** `position: absolute; top: var(--edge-top); left: var(--edge-l); z-index: var(--z-load); font: 400 var(--fs-mark)/44px var(--font-display); letter-spacing: -0.01em; color: var(--text-primary)` (observed). The page under it is `#141414`.
- **Contents:** three `.ld` digit columns (`display: inline-block; overflow: hidden; padding-right: 10px; margin-left: -10px` on columns 2–3, observed), each holding one `<span>` digit (`display: block; transform: translate3d(-110%, 0, 0)` before it appears).
- **Behavior:** Behavior → Loader. Hidden at `(max-width: 700px)` (observed).
- **Motion:** digits enter `-110% → 0` (500ms `--ease-o6`); on complete all three exit to `110%` (500ms) and the wordmark letters enter.

### 2. WebGL canvas (`#gl`)

- **Purpose:** background colour and the curved filmstrip of covers.
- **Box:** `<canvas id="gl" aria-hidden="true">` `position: absolute; inset: 0; width: 100%; height: 100%; z-index: var(--z-gl); display: block`. Backing size `innerWidth × dpr`, `innerHeight × dpr` with `dpr = Math.min(devicePixelRatio, 1.5)` (observed engine `dpr: 1.5`).
- **Contents:** cleared every frame to the damped project background; one textured, subdivided quad per project (Behavior → Filmstrip).
- **Responsive:** same at every size; tile size follows `ratio`.

### 3. Project slides (`#li`, one `<li class="sl">` per project)

- **Purpose:** the active project's title, metadata and Explore CTA.
- **Box:** `<ul id="li">` `position: absolute; inset: 0; z-index: var(--z-slides); list-style: none; margin: 0; padding: 0; pointer-events: none`. Each `<li class="sl">` `position: absolute; inset: 0; opacity: 0; visibility: hidden`; `.sl.is-active` `opacity: 1; visibility: visible` (instant; the letters provide the motion).
- **Contents (per slide):**
  1. `<h2 class="u-sr">` copy `projects[n].name` (screen readers).
  2. `.t.tt` — title line 1, `position: absolute; left: var(--edge-l); top: var(--title-top-1); font: 400 var(--fs-title)/var(--lh-title) var(--font-display); letter-spacing: var(--tr-title); color: var(--accent); white-space: nowrap; aria-hidden="true"`; letters split (copy `projects[n].line1`).
  3. `.t.tb` — title line 2, `top: var(--title-top-2); right: var(--edge-r); left: auto` (spec: line 2 flush right), copy `projects[n].line2`.
  4. `.i-l` — info table (Components → Info table), `position: absolute; bottom: var(--edge-bottom-2); left: 50%; transform: translateX(-100%); margin-left: calc(var(--info-gap) * -1)` (translate observed; margin spec).
  5. `.i-r` — info prose, `position: absolute; bottom: var(--edge-bottom); left: calc(50% + var(--info-gap)); width: 250px` (left observed; width spec), two lines copy `projects[n].desc1`, `projects[n].desc2`.
  6. `<a class="e" href="#/work/<slug>">` — Explore CTA (Components → Explore CTA), `position: absolute; bottom: var(--edge-bottom-cta); left: 50%; transform: translateX(-50%); pointer-events: all` (observed `pointer-events: none` on the wrapper; the build re-enables it on the link itself).
- **Responsive:** `.i-l`/`.i-r` hidden `(max-width: 1350px)`; at `(max-width: 700px)` the title lines use the narrow tokens and both lines are flush left (spec).

### 4. Paginator (`.pgn`)

- **Purpose:** "current / total" counter.
- **Box:** one shared `<p class="pgn" aria-hidden="true">` (spec: shared instead of one per slide) `position: absolute; top: calc(var(--edge-top) + 57px); left: var(--edge-l); z-index: var(--z-controls); font: 700 var(--fs-cta)/14px var(--font-label); color: var(--p-label); font-variant-numeric: tabular-nums` (position spec).
- **Contents:** `.pgn-a` (current, two digits, overflow-hidden mask with stacked old/new digits), ` / `, `.pgn-b` (total `10`).
- **Motion:** new number enters `translate3d(-101%, 0, 0) → 0`, old leaves `0 → 101%`, 1600ms `--ease-o6` (observed directions).
- **Responsive:** hidden `(max-width: 700px)` (observed).

### 5. Projects button (`#p`)

- **Purpose:** on home, open the current project; in work mode, close back to home (observed toggling).
- **Box:** `<a id="p" href="#/work/<slug>">` `position: absolute; top: var(--edge-top-p); left: 50%; transform: translateX(-50%); z-index: var(--z-controls); display: flex; flex-direction: column; align-items: center; gap: var(--space-1); color: var(--p-label); text-decoration: none`.
- **Contents:** `#p-s` (14×14 plus/cross SVG), `#p-l` (1px × 16px rule, `background: currentColor`), `#p-t` (`PROJECTS` / `CLOSE`, `--fs-cta`, uppercase, with `.line` underline). Order top→bottom icon, rule, text (spec).
- **Responsive:** `#p-l` height per height queries above.

### 6. Visit link (`#v`)

- **Purpose:** external link for the active project (observed label "VISIT SITE ↗").
- **Box:** `<a id="v" href="#" rel="noopener">` `position: absolute; bottom: var(--edge-bottom-cta); left: 50%; transform: translateX(-50%); z-index: var(--z-controls); font: 700 var(--fs-cta)/14px var(--font-label); text-transform: uppercase; color: var(--p-label)`; visible only in work mode (spec: the home bottom-centre belongs to Explore). Copy `work.visit`.

### 7. Work detail (`#w`)

- **Purpose:** the project's media, one at a time.
- **Box:** `<section id="w" aria-labelledby="w-title" hidden>` `position: absolute; inset: 0; z-index: var(--z-work); color: var(--p-label)`.
- **Contents:**
  1. `<h2 id="w-title" class="u-sr">` copy `projects[n].name`.
  2. `#w-l` — preview, `position: absolute; top: 50%; left: 50%; width: var(--preview-w); height: var(--preview-h); transform: translate(-50%, -50%); overflow: hidden; background: var(--p-bg)`; holds one `.w-l-item` per media (`position: absolute; inset: 0`) each containing `.w-l-bg` (solid `var(--accent)` block, `opacity: 1`) and `<canvas class="w-l-img">` (`width: 100%; height: 100%; opacity: 0`). Active item `z-index: 2`.
  3. `#w-s-w` — thumb rail, `position: absolute; top: 50%; right: var(--edge-r); height: var(--rail-h); transform: translateY(-50%); display: flex; flex-direction: column; gap: var(--thumb-gap)`; one `<button class="w-s">` per media (`width: var(--thumb-w); height: var(--thumb-h); padding: 0; border: 0; background: var(--bg-subtle)`) containing `<canvas class="w-s-img">` (`opacity: 0`).
  4. `#w-a` — selection frame, `position: absolute; top: calc(50% - var(--rail-h) / 2 - 6px); right: calc(var(--edge-r) - 6px); width: calc(var(--thumb-w) + 12px); height: calc(var(--thumb-h) + 12px); border: var(--frame) solid currentColor; pointer-events: none; transform: translate3d(0, Ypx, 0)` (observed geometry: `top: calc(17.5vh - 6px); right: 44px`; JS moves it to the active thumb).
  5. `.w-count` — `position: absolute; bottom: var(--edge-bottom); left: 50%; transform: translateX(-50%) translateY(-24px)` (spec) "03 / 08" in `--fs-cta`.
- **Responsive:** `#w-s-w` and `#w-a` hidden `(max-width: 1150px)`; preview uses `vw` tokens below the design aspect.

### 8. About (`#a`)

- **Purpose:** identity, short bio, contact, clients and recognition.
- **Box:** `<section id="a" aria-labelledby="a-title" hidden>` `position: absolute; inset: 0; z-index: var(--z-about); color: var(--text-primary); background: transparent` (the GL clear colour damps to `#141414` in about mode).
- **Contents:**
  1. `#a-left` `position: absolute; top: calc(var(--edge-top) + 70px); left: var(--edge-l)` (spec):
     - `<h2 id="a-title" class="a-nif-w">` two `.a-nif` rows, `font: 400 var(--fs-name)/var(--lh-name) var(--font-display); text-transform: uppercase; white-space: nowrap`, letters split like titles; copy `about.name1`, `about.name2`; `aria-label` copy `about.nameLabel`.
     - `#a-p` `padding-top: 7.5vh; font: 700 var(--fs-para)/10px var(--font-label); text-transform: uppercase; max-width: 36ch`; four `.ap-l` lines (each `display: block; overflow: hidden` + inner span); copy `about.p[0..3]`.
  2. `#a-social` `position: absolute; left: var(--edge-b-l); bottom: calc(6.66667vh + 50px); font: 700 var(--fs-social)/14px var(--font-label); text-transform: uppercase` (observed); seven `<div><a>` rows, copy `about.social[0..6]`, each external with `↗`.
  3. `#a-list` `position: absolute; right: 0; bottom: calc(10.83333vh + 50px); display: flex; list-style: none; margin: 0; padding: 0` (observed); four `<li class="a-li">` columns `width: 230px; height: 385px; position: relative` (260px at `(min-width: 1800px)`); each column: `<h3>` label + `<ul>` items `position: absolute; top: calc(var(--i) * var(--space-3) + 24px)` (spec uniform steps), font `--fs-label`/12px uppercase; counts `--text-secondary`. Copy `about.lists`.
  4. `#a-design` `position: absolute; bottom: var(--edge-bottom); right: 0; width: 908px; font: 700 var(--fs-label)/10px var(--font-label)` (observed; 1028px ≥1800, 678px ≤1550); copy `about.credit`.
  5. `#a-rights` `position: absolute; bottom: var(--edge-bottom); right: var(--edge-r); text-align: right; font: 700 var(--fs-label)/10px var(--font-label); color: var(--text-secondary)` (spec colour); two lines copy `about.rights1`, `about.rights2`.
- **Responsive:** see Breakpoints table (hides by width and height).

### 9. Navigation (`#nav`)

- **Purpose:** wordmark, About/Close, status, contact.
- **Box:** `<nav id="nav" aria-label>` `position: absolute; inset: 0; z-index: var(--z-nav); pointer-events: none; color: var(--nav-color); transition: color var(--dur-ui) var(--ease-ui)`; children re-enable `pointer-events: all`.
- **Contents:**
  1. `<a id="n0" href="#/">` wordmark — `position: absolute; top: var(--edge-top); left: var(--edge-l); font: 400 var(--fs-mark)/44px var(--font-display); letter-spacing: var(--tr-mark); text-decoration: none; color: inherit`; letters split (`<span><span>x</span></span>`, each outer `overflow: hidden; display: inline-block`); copy `nav.wordmark`; `aria-label` copy `nav.wordmarkLabel`.
  2. `.n1` — `position: absolute; top: var(--edge-top-nav); right: var(--edge-r)`; `<a id="n1-0" href="#/about">` copy `nav.about` and `<a id="n1-1" href="#/">` copy `nav.close` (only one visible: `hidden` swaps by mode). Font `--fs-cta`/14px uppercase, `.line` underline.
  3. `#n2` — `position: absolute; bottom: var(--edge-bottom); left: var(--edge-b-l); font: 700 var(--fs-label)/10px var(--font-label); text-transform: uppercase`; two lines `nav.status1` and a `mailto:` link `nav.status2` with `↗`.
  4. `#n3` — `position: absolute; bottom: var(--edge-bottom-2); right: var(--edge-r); text-align: right`; three links (`nav.links`) each on its own line, `↗` after each.
- **Responsive:** `(max-width: 700px)`: `#n2` keeps line 1 only; `#n3` keeps EMAIL only (spec).

### 10. Accessible project list (`#projects-list`)

- **Purpose:** a real, focusable list of all projects (absent in the original).
- **Box:** `<section id="projects-list" class="u-sr-focusable" tabindex="-1" aria-labelledby="pl-title">` — visually hidden (`.u-sr`) until it or a child has focus, then shown as a panel `position: fixed; left: var(--edge-l); top: 120px; background: var(--bg-base); color: var(--text-primary); padding: 16px 20px; z-index: var(--z-skip)` (spec).
- **Contents:** `<h2 id="pl-title">` copy `list.title`; `<ol>` of `<a href="#/work/<slug>">` per project, each `name — type, year`.

### 11. No-JS panel (`.iss-w`)

- **Box:** inside `<noscript>`: `position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--iss-bg); color: var(--iss-text); font: 700 16px/1.4 var(--font-label); z-index: var(--z-skip)` (observed colours); copy `noscript.text`. The accessible list stays readable under it via `<noscript><style>#projects-list{position:static;clip:auto;...}</style></noscript>` (spec): the panel is shown at the top and the list below it.

### DOM skeleton

```html
<html lang="en" class="no-js is-loading" data-mode="out">
<body>
  <a class="skip-link" href="#projects-list"></a>
  <noscript><div class="iss-w"></div></noscript>
  <main id="app">
    <div id="load" aria-hidden="true">
      <span class="ld"><span>0</span></span><span class="ld"><span>0</span></span><span class="ld"><span>0</span></span>
    </div>
    <canvas id="gl" aria-hidden="true"></canvas>
    <ul id="li">
      <li class="sl" data-slug="">
        <h2 class="u-sr"></h2>
        <div class="t tt" aria-hidden="true"><span class="ch"><span></span></span><!-- per letter --></div>
        <div class="t tb" aria-hidden="true"><span class="ch"><span></span></span></div>
        <dl class="i-l">
          <div class="i-row"><dt><span class="i-k" aria-hidden="true">A</span><span class="i-lab"></span></dt><dd><span></span></dd></div>
          <!-- ×4: completed, type, role, client -->
        </dl>
        <p class="i-r"><span class="i-line"><span></span></span><span class="i-line"><span></span></span></p>
        <a class="e" href="#/work/">
          <span class="e-t"><span class="e-t-in"><span class="e-label"></span><span class="line" aria-hidden="true"><i></i><i></i></span></span></span>
          <span class="e-l" aria-hidden="true"><i></i></span>
          <span class="e-s" aria-hidden="true"><span><svg viewBox="0 0 14 14" focusable="false"><polygon fill="currentColor" points="6.1,3 7.9,3 7.9,6.1 11,6.1 11,7.9 7.9,7.9 7.9,11 6.1,11 6.1,7.9 3,7.9 3,6.1 6.1,6.1"/></svg></span></span>
        </a>
      </li>
      <!-- ×10 -->
    </ul>
    <p class="pgn" aria-hidden="true"><span class="pgn-a"><span class="pgn-old"></span><span class="pgn-new"></span></span> / <span class="pgn-b">10</span></p>
    <p class="u-sr" aria-live="polite" id="announce"></p>
    <a id="p" href="#/work/">
      <span id="p-s" aria-hidden="true"><svg viewBox="0 0 14 14" focusable="false"><polygon fill="currentColor" points="6.1,3 7.9,3 7.9,6.1 11,6.1 11,7.9 7.9,7.9 7.9,11 6.1,11 6.1,7.9 3,7.9 3,6.1 6.1,6.1"/></svg></span>
      <span id="p-l" aria-hidden="true"></span>
      <span id="p-t"><span class="p-label"></span><span class="line" aria-hidden="true"><i></i><i></i></span></span>
    </a>
    <a id="v" href="#" rel="noopener" hidden><span></span><span class="arr" aria-hidden="true">↗</span></a>
    <section id="w" aria-labelledby="w-title" hidden>
      <h2 id="w-title" class="u-sr"></h2>
      <div id="w-l"><div class="w-l-item"><div class="w-l-bg"></div><canvas class="w-l-img"></canvas></div><!-- per media --></div>
      <div id="w-s-w" role="group" aria-label=""><button class="w-s" type="button" aria-label=""><canvas class="w-s-img"></canvas></button><!-- per media --></div>
      <div id="w-a" aria-hidden="true"></div>
      <p class="w-count" aria-hidden="true"></p>
    </section>
    <section id="a" aria-labelledby="a-title" hidden>
      <div id="a-left">
        <h2 id="a-title" class="a-nif-w" aria-label=""><span class="a-nif" aria-hidden="true"></span><span class="a-nif" aria-hidden="true"></span></h2>
        <p id="a-p"><span class="ap-l"><span></span></span><!-- ×4 --></p>
      </div>
      <div id="a-social"><div><a href="mailto:hello@studio.example"></a></div><!-- ×7 --></div>
      <ul id="a-list"><li class="a-li"><h3></h3><ul><li style="--i:0"></li></ul></li><!-- ×4 --></ul>
      <p id="a-design"></p>
      <p id="a-rights"><span></span><span></span></p>
    </section>
    <nav id="nav" aria-label="">
      <a id="n0" href="#/" aria-label=""><span><span></span></span><!-- per letter --></a>
      <div class="n1"><a id="n1-0" href="#/about"></a><a id="n1-1" href="#/" hidden></a></div>
      <div id="n2"><span></span><a href="mailto:hello@studio.example"></a></div>
      <div id="n3"><a href="mailto:hello@studio.example"></a><a href="#"></a><a href="#"></a></div>
    </nav>
    <section id="projects-list" class="u-sr-focusable" tabindex="-1" aria-labelledby="pl-title">
      <h2 id="pl-title"></h2>
      <ol><li><a href="#/work/"></a></li><!-- ×10 --></ol>
    </section>
  </main>
</body>
</html>
```

---

## Components

### Title line (`.t`)

- **Anatomy:** `.t` → `.ch` per letter (`display: inline-block; overflow: hidden; vertical-align: top; padding: 0.05em 0` to protect ascenders, spec) → inner `<span>` (`display: block; transform: translate3d(-101%, 0, 0); will-change: transform`).
- **Colour:** `var(--accent)` with `transition: color var(--dur-ui) var(--ease-ui)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden (default) | none | `--accent` | none | inner `translate3d(-101%, 0, 0)` | — |
| Showing | none | `--accent` | none | inner `0` | `transform var(--dur-show) var(--ease-o6)`, delay `i × 22ms` (+400ms line 2) |
| Hiding | none | `--accent` | none | inner `-101%` | `transform var(--dur-ui) var(--ease-o6)`, no stagger |
| Work mode | none | `--accent` | none | `.t` container moves (Behavior → Mode switch) | `transform var(--dur-move) var(--ease-o6)` |
| Hover / Focus / Active | not interactive (`aria-hidden`) | — | — | — | — |

### Info table (`.i-l`)

- **Anatomy:** `<dl>` of four `.i-row` (`display: flex; height: 12px`); `dt` holds `.i-k` (key letter A–D, `width: 30px; font-size: var(--fs-key)`, `aria-hidden`) and `.i-lab` (`width: 130px`); `dd` (`width: 250px; margin: 0`) the value. All `font: 700 var(--fs-label)/12px var(--font-label); letter-spacing: var(--tr-info); text-transform: uppercase; color: var(--p-label)`. Each cell's text is wrapped in an `overflow: hidden` mask.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden | none | `--p-label` | none | inner `translate3d(0, 101%, 0)` | — |
| Showing | none | `--p-label` | none | inner `0` | `transform var(--dur-show) var(--ease-o6)`, row delay `r × 60ms` (spec) |
| Hiding | none | `--p-label` | none | inner `-101%` | `var(--dur-ui) var(--ease-o6)` |
| Hover / Focus / Active | static text | — | — | — | — |
| Hidden by width | `(max-width: 1350px)` `display: none` | — | — | — | — |

### Explore CTA (`.e`)

- **Anatomy:** column (`display: flex; flex-direction: column; align-items: center; gap: var(--space-1)`): `.e-t` (mask → label `EXPLORE` + `.line`), `.e-l` (mask → `<i>` 1px × 16px, `background: currentColor`), `.e-s` (mask → 14×14 plus). Font `700 var(--fs-cta)/34px var(--font-label)`, letter-spacing `-0.02em`, uppercase, colour `var(--p-label)`, `text-decoration: none`.
- **`.line`:** `display: block; position: relative; height: 1px; margin-top: -10px; overflow: hidden` (spec offset so it sits under the cap height in the 34px line box); two `<i>` bars `position: absolute; inset: 0`: first `background: currentColor; opacity: 0.35`, second `background: currentColor; transform: translate3d(-101%, 0, 0); transition: transform var(--dur-ui) var(--ease-o6)` (spec realisation of the observed two-bar line).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--p-label` | none | masks at `0` | `color var(--dur-ui) var(--ease-ui)` |
| Hover | none | `--p-label` | underline bar 2 wipes in | `.line i:last-child` `translate3d(0, 0, 0)`; plus `rotate(90deg)` (spec) | `var(--dur-ui) var(--ease-o6)` |
| Focus-visible | none | `--p-label` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` + hover visuals | as hover | — |
| Active / pressed | none | `--p-label` | none | `scale(0.96)` on `.e-s` | `var(--dur-fast)` |
| Entering | — | — | — | masks `translate3d(0, 110%, 0) → 0` | `var(--dur-show) var(--ease-o6)` after 600ms (observed) |
| Leaving | — | — | — | masks `0 → -110%` | `var(--dur-ui)` |

### Projects button (`#p`) and nav text links (`#n1-0`, `#n1-1`)

- **Anatomy:** label + `.line` (as Explore). `#p` adds icon and rule.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--p-label` (nav: `--nav-color`) | none | icon `rotate(0)` (plus) | `color var(--dur-ui) var(--ease-ui)` |
| Hover | none | same | underline wipes in | `.line i:last-child` `0` | `var(--dur-ui) var(--ease-o6)` |
| Focus-visible | none | same | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | as hover | — |
| Active / pressed | none | same | none | icon `scale(0.9)` | `var(--dur-fast)` |
| Work mode (`#p` = close) | none | same; label `CLOSE` | none | icon `rotate(45deg)` (cross) | `transform var(--dur-show) var(--ease-o5)` delay 400ms show / 500ms no delay hide (observed d/delay) |

### External link with arrow (`#n2 a`, `#n3 a`, `#a-social a`, `#v`)

- **Anatomy:** text + `<span class="arr" aria-hidden="true">↗</span>` with `padding-left: 5px` (left-aligned links) or `padding-right: 5px` and placed first (right-aligned links), observed 5px; plus `<span class="u-sr">` copy `a11y.newTab` when `target="_blank"` (the build uses no `_blank`; arrows mark external destinations).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | `.arr` `opacity: 0` | `opacity var(--dur-fast) var(--ease-ui)` (observed 200ms out) |
| Hover | none | inherit | none | `.arr` `opacity: 1` | `opacity var(--dur-hover-in) var(--ease-ui)` (observed 400ms in) |
| Focus-visible | none | inherit | `outline: var(--focus-ring); outline-offset: 3px` | `.arr` `opacity: 1` | — |
| Active / pressed | none | inherit | none | `.arr` `translate(1px, -1px)` | `var(--dur-fast)` |
| Touch (`hover: none`) | none | inherit | none | `.arr` `opacity: 1` always | — |

In `#a-social` the arrow is always visible (observed text includes `↗`); the fade applies to the nav (`#n2`, `#n3`) only.

### Thumb button (`.w-s`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Loading | `--bg-subtle` | — | none | none | — |
| Loaded (`.w-s-img.fx`) | cover | — | none | none | `opacity var(--dur-img) var(--ease-img)`, delay `80ms × index` (observed) |
| Hover | cover | — | none | canvas `opacity: 0.8` (spec) | `var(--dur-fast)` |
| Focus-visible | cover | — | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active (current) | cover | — | `#w-a` frame sits around it | none | frame damped (Behavior → Work mode) |

### Selection frame (`#w-a`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | — | `1.34px solid currentColor` | `translate3d(0, index × (thumb-h + gap), 0)` | JS damping 0.07/frame |
| Hover / Focus / Active | not interactive | — | — | — | — |
| Hidden | `(max-width: 1150px)` | — | — | — | — |

### Preview item (`.w-l-item`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Before decode | `.w-l-bg` solid accent | — | none | none | — |
| Decoded (`.fx`) | canvas fades in; `.w-l-bg` fades out | — | none | none | img `opacity var(--dur-img) var(--ease-img)`; bg `opacity 100ms linear 1000ms` (observed) |
| Inactive | — | — | — | `opacity: 0` | `opacity 600ms var(--ease-img)` (spec) |
| Active | — | — | — | `opacity: 1`, `z-index: 2` | same |
| Hover / Focus | not interactive (rail and keys drive it) | — | — | — | — |

### About list column (`.a-li`)

- **Anatomy:** `<h3>` (`--fs-label`/12px uppercase, `margin: 0 0 12px`) + `<ul>` with absolutely stacked `<li>` rows (`--fs-label`/12px uppercase), count in `<span class="cnt">` `color: var(--text-secondary); margin-left: 6px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden | none | `--text-primary` | none | rows `translate3d(0, 101%, 0)` in masks | — |
| Showing | none | `--text-primary` | none | rows `0` | `var(--dur-show) var(--ease-o6)`, row delay `20ms × i` (spec), column delay `80ms × c` |
| Hover / Focus / Active | static text | — | — | — | — |
| Hidden by size | see Breakpoints | — | — | — | — |

### Wordmark (`#n0`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Before loader ends | none | `--nav-color` | none | letters `translate3d(-101%, 0, 0)` | — |
| Default | none | `--nav-color` | none | letters `0` | `transform var(--dur-show) var(--ease-o6)`, `22ms × i` |
| Hover | none | `--nav-color` | none | letters re-run a 500ms `-101% → 0` wave (spec) | `var(--dur-ui) var(--ease-o6)` |
| Focus-visible | none | `--nav-color` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | none | — |
| Active / pressed | none | `--nav-color` | none | none | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| None (third-party) | — | grep of `js/d__a7ac30d7.js` for gsap, three, lottie, framer, tweenmax, scrolltrigger, barba, swup → 0 matches | everything is hand-written |
| Custom rAF singleton (`R.Raf`) | — | `js/d__a7ac30d7.js` | one loop; `add({id, cb})`, `remove(id)`; pauses on `visibilitychange` (`R.Tab`) |
| Custom tween (`R.M`, `R.TL`, `R.Delay`) | — | same file | property tweens with Penner easings `o1–o6`, `i1–i6`, `io1–io6`, and a cubic-bezier solver `R.Ease4` |
| Custom damping helpers | — | `R.Damp`, `R.Lerp`, `R.Clamp`, `R.Remap` | `damp = lerp(curr, targ, 1 - exp(log(1 - e) × dt))` |
| Custom WebGL renderer | — | `getContext("webgl", { antialias: true, alpha: true })` + `OES_vertex_array_object` | one shader pair, `TRIANGLE_STRIP` planes subdivided 20 × 2, camera fov 45, near 1, far 2000, dpr 1.5 |
| Custom SPA router | — | `history.pushState`, `popstate`, XHR `?xhr=true&device=d&webp=true` | routes `/`, `/<slug>`, `/about` |
| Device split | — | UA sniff → `d.css`/`d.js` or `m.css`/`m.js` | mobile bundle not in the dump |

Animator class roles (observed, minified names): `L` title, `k` line, `T` letter, `_` CTAs, `P`/`I` paginator, `C` letter re-layout (`letter.move({ start: "work", end: "home", d: 1200 })`), `A` work controller, `b` work preview, `W` nav colour, `X`/`S` about, `O` mode layouts (`modeOut`, `modeIn`, `modeW`), `E` slide runner, `v` home input (`sensi = 1.2`), `x` wheel, `y` pointer.

Engine lerp factors (observed): translation `0.07` in every mode; scroll `0.08` (home, about) / `0.07` (in, work); latency `0.08` (home, about), `0.3` (in), `0.07` (work).

**Build allowances:** none. The sample MUST be vanilla JS in one IIFE with WebGL1 (no library). If `getContext("webgl")` fails, it MUST fall back to a 2D-canvas strip (Behavior → Filmstrip fallback).

---

## Animations (Catalog)

### CSS @keyframes

None are observed in the original CSS (all motion is CSS transitions plus rAF). The build defines none either; every animation below is a transition toggled by class or a rAF-driven property.

Observed CSS transitions (`css/d__cc8c00bb.css`):

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `.line div` background | `d__cc8c00bb.css` (line rules) | 500ms | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | colour change |
| nav colour (`#n0 span span`, `#n1-0`, `.n2`) | `d__cc8c00bb.css` | 500ms | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | project/mode change |
| `#n2::after`, `.n3::after` opacity (out) | `d__cc8c00bb.css:28,34` | 200ms | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | hover end |
| same (in) | same | 400ms | same | hover |
| `.w-l-img.fx` opacity | `d__cc8c00bb.css` | 1000ms | `cubic-bezier(0.39, 0.575, 0.565, 1)` | image decoded |
| `.w-l-bg.fx` opacity | `d__cc8c00bb.css` | 100ms linear, delay 1000ms | linear | image decoded |
| `.w-s-img.fx` opacity | `d__cc8c00bb.css` | 1000ms | `cubic-bezier(0.39, 0.575, 0.565, 1)` | thumb decoded |

Build transition rules (exact):

```css
.t .ch > span { transform: translate3d(-101%, 0, 0); transition: transform var(--dur-ui) var(--ease-o6); }
.sl.is-shown .t .ch > span { transform: translate3d(0, 0, 0); transition-duration: var(--dur-show);
  transition-delay: calc(var(--i) * var(--stagger-letter)); }
.sl.is-shown .t.tb .ch > span { transition-delay: calc(var(--i) * var(--stagger-letter) + var(--delay-line-2)); }
.i-l .m > span, .i-r .m > span { transform: translate3d(0, 101%, 0); transition: transform var(--dur-ui) var(--ease-o6); }
.sl.is-shown .i-l .m > span, .sl.is-shown .i-r .m > span { transform: none; transition-duration: var(--dur-show); }
.e .m > span { transform: translate3d(0, 110%, 0); transition: transform var(--dur-ui) var(--ease-o6); }
.sl.is-shown .e .m > span { transform: none; transition-duration: var(--dur-show); transition-delay: var(--delay-cta); }
.w-l-img, .w-s-img { opacity: 0; }
.w-l-img.fx, .w-s-img.fx { opacity: 1; transition: opacity var(--dur-img) var(--ease-img); }
.w-l-bg.fx { opacity: 0; transition: opacity 100ms linear var(--dur-img); }
#nav, .t, .sl, #p, #v, .pgn { transition: color var(--dur-ui) var(--ease-ui); }
```

`--i` is set inline on each `.ch` (0-based within its line).

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| custom tween (observed) | title show | slide becomes active | 1600ms `o6`, letters `-101% → 0`, 22ms per letter, line 2 +400ms → build: CSS transition above |
| custom tween (observed) | title hide | slide becomes inactive / leaving home | 500ms `o6` back to `-101%` |
| custom tween (observed) | info + prose show/hide | slide change | 1600ms / 500ms `o6`, `0 ↔ ±101%` vertical |
| custom tween (observed) | Explore show/hide | slide change | 1600ms after 600ms / 500ms, `±110%` vertical |
| custom tween (observed) | projects icon morph | mode change | plus ↔ cross, 1600ms `o5` after 400ms (show) / 500ms (hide) → build: rotate 45° |
| custom tween (observed) | nav colour | mode / index change | 500ms `o6` → build: CSS colour transition 500ms |
| custom tween (observed) | letter re-layout home ↔ work | entering / leaving work | 1200ms → build: `.t` container transform (Behavior → Mode switch) |
| custom tween (observed) | about show / hide | entering / leaving about | 1600ms after 100ms / 500ms, `o6` |
| rAF damping (observed) | filmstrip x, latency, rotation | wheel / drag / keys | 0.07 per frame; latency rotate `clamp(latency / 500, -2, 2)` |
| rAF damping (observed) | background colour | index / mode change | 0.05 per frame on normalised RGB |
| rAF damping (observed) | per-tile `o` (colour bloom), `light`, `multiply` | index change | 0.07 per frame |
| rAF damping (build) | work selection frame | media change | 0.07 per frame |
| delay chain (observed) | image fade-in | decode | 100ms (preview) / `80ms × index` (thumbs), then `.fx` |

**Timeline `boot`** (t = 0 at `DOMContentLoaded`):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 500 | `#load .ld > span` | translateX(-110%) → 0 (shows `000`) | `--ease-o6` | 60ms per column (spec) |
| 0 → ~900 | per cover | `#load` digits | text counts to `100` as covers paint (10 % each) | — | — |
| done + 200 | 500 | `#load .ld > span` | translateX(0) → 110% | `--ease-o6` | 60ms |
| done + 500 | 1600 | `#n0` letters | translateX(-101%) → 0 | `--ease-o6` | 22ms |
| done + 500 | continuous | `#gl` bg | `#141414` damps to project 01 bg | damp 0.05 | — |
| done + 600 | 1600 | slide 01 (title, info, CTA) | `.is-shown` added | see transitions | letters 22ms; line 2 +400; CTA +600 |
| done + 600 | 1600 | `#p`, `.pgn`, `#n1-0`, `#n2`, `#n3` | masks translateY(101%) → 0 | `--ease-o6` | 0, 60, 120, 180, 240ms (spec) |

`done` = all covers painted, or 2500ms, whichever first (spec). `html.is-loading` is removed at `done + 500`.

**Timeline `index-change`** (t = 0 when the rounded index changes):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 500 | old slide letters, info, CTA | shown → hidden | `--ease-o6` | none |
| 0 | 1600 | new slide letters | hidden → shown | `--ease-o6` | 22ms, line 2 +400ms |
| 0 | 1600 | new slide CTA | hidden → shown | `--ease-o6` | delay 600ms |
| 0 | 1600 | `.pgn-new` / `.pgn-old` | -101% → 0 / 0 → 101% | `--ease-o6` | — |
| 0 | 500 | `--accent`, `--p-label` colour on DOM | old → new | `--ease-ui` | — |
| 0 | continuous | GL clear colour, tile tint `p` | damp 0.05 | — | — |

The old slide keeps `visibility: visible` until its hide transition ends (500ms), then loses `.is-active`.

### Page transitions

The original swaps modes without reloading (`pushState`, cached XHR payload). The build does the same with hash routes; see Behavior → Mode switch for `out → w`, `w → out`, `out → a`, `a → out`.

---

## Behavior & State

### Global state

```js
const S = {
  mode: "out",            // "out" | "w" | "a"
  index: 0,               // active project
  x: { curr: 0, targ: 0 },// filmstrip offset in tile units × gapX (px)
  latency: 0,             // curr - targ, px
  bg: [r, g, b],          // damped clear colour, 0..1
  bgTarg: [r, g, b],
  media: { curr: 0, frameY: 0, frameYTarg: 0 },
  drag: { on: false, startX: 0, startTarg: 0, moved: 0 },
  reduce: matchMedia("(prefers-reduced-motion: reduce)").matches
};
```

`damp(a, b, e, dt) = a + (b - a) * (1 - Math.pow(1 - e, dt))` where `dt = elapsedMs / (1000 / 60)` (observed formula, rewritten).

### Loader

- **Elements:** `#load`, covers.
- **State:** `painted` (0–10).
- **Events:** `DOMContentLoaded` → start; each cover painted (one per animation frame to keep the main thread free) → `painted++`; `document.fonts.ready` awaited before measuring letters.
- **Pseudo-code:**
  1. Add `.is-in` to `#load` (digits enter).
  2. For each project `i`: `requestAnimationFrame` → paint its cover into an offscreen canvas (Assets → Substitution plan), upload as a texture, `painted++`, write `String(Math.round(painted / 10 * 100)).padStart(3, "0")` into the three digit spans.
  3. When `painted === 10` (or 2500ms passed): wait 200ms, add `.is-out` to `#load`; after 500ms set `#load` `hidden`, remove `html.is-loading`, run Timeline `boot` remainder.
- **Edge cases:** reduced motion → skip digit motion, run all paints synchronously, show slide 01 instantly.

### Filmstrip (WebGL)

- **Elements:** `#gl`.
- **State:** per tile `i`: `o` (colour bloom, 0–1), `light` (spec: equals `inOverLight` of the active project), `multiply` (project value), texture.
- **Geometry (spec, observed technique):** tile size in px `tw = 180 * ratio`, `th = 240 * ratio`, gap `30 * ratio`, `gapX = tw + gap`. Tile `i` centre `x_i = i * gapX - S.x.curr`, `y = 0` (screen centre). Each tile is a plane subdivided 20 × 2 (observed) drawn as `TRIANGLE_STRIP` or as triangles; vertex positions in pixels relative to the screen centre.
- **Camera (spec):** perspective `fov = 45°`, `near = 1`, `far = 2000` (observed); camera at `z = (innerHeight / 2) / tan(22.5°)` so that `z = 0` maps 1 CSS px to 1 px.
- **Vertex stage (written for the build):**

```glsl
precision highp float;
attribute vec2 aPos;          // px, relative to screen centre
attribute vec2 aUv;
uniform mat4 uProj;
uniform mat4 uView;
uniform vec2 uOffset;         // tile centre in px (x, y)
uniform float uRot;           // radians, strip tilt from drag latency
uniform float uBend;          // curve strength, 0.35 (spec)
uniform float uReach;         // half-width of the bulge in px: 500 * psdW
varying vec2 vUv;
varying float vEdge;
float ease(float t) { return t < 0.5 ? 2.0 * t * t : -1.0 + (4.0 - 2.0 * t) * t; }
void main() {
  vec2 p = aPos + uOffset;
  float c = cos(uRot), s = sin(uRot);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  float dist = abs(p.x);
  float lift = 0.0;
  if (dist < uReach) { lift = (uReach - ease(dist / uReach) * uReach) * uBend; }
  gl_Position = uProj * uView * vec4(p, lift, 1.0);
  vUv = aUv;
  vEdge = min(lift * 0.005, 0.7);
}
```

- **Fragment stage (written for the build):**

```glsl
precision highp float;
uniform sampler2D uTex;
uniform vec3 uTint;           // damped project background, 0..1
uniform float uBloom;         // tile o, 0..1
uniform float uMultiply;      // project multiply
uniform float uAlpha;         // global strip alpha (mode fades)
varying vec2 vUv;
varying float vEdge;
void main() {
  vec4 img = texture2D(uTex, vUv);
  float grey = (img.r + img.g + img.b) / 3.0;
  vec4 col = mix(vec4(grey, grey, grey, 0.4), img, clamp(vEdge + uBloom, 0.0, 1.0));
  col.rgb = mix(col.rgb, col.rgb * uTint, uMultiply);
  gl_FragColor = vec4(col.rgb, col.a * uAlpha);
}
```

- **Blending:** `gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)` (observed). Textures `LINEAR`, `CLAMP_TO_EDGE`, `UNPACK_FLIP_Y_WEBGL = true`.
- **Per frame:**
  1. `S.x.curr = damp(S.x.curr, S.x.targ, 0.07, dt)` (0 under reduced motion: snap).
  2. `S.latency = S.x.curr - S.x.targ`; `rotDeg = clamp(S.latency / 500, -2, 2) * (S.drag.on ? 1.7 : 2)` (observed constants); `uRot = rotDeg * Math.PI / 180` (spec reading: degrees).
  3. `S.bg = damp(S.bg, S.bgTarg, 0.05, dt)` per channel; `gl.clearColor(...S.bg, 1)`; clear.
  4. For each tile: `o_i = damp(o_i, i === S.index ? 1 : 0, 0.07, dt)`; skip tiles whose `|x_i| > innerWidth / 2 + tw`; draw with uniforms.
  5. `uAlpha = damp(uAlpha, S.mode === "out" ? 1 : 0, 0.07, dt)`.
- **Edge cases:** context lost → stop the loop, switch to the 2D fallback; `resize` (debounced 100ms) → backing size, `ratio`, camera z, keep `S.x.targ = S.index * gapX` so the active tile stays centred.

### Filmstrip fallback (no WebGL)

- Same layout on a 2D canvas: for each visible tile, `scale = 1 + 0.17 * (1 - ease(min(|x_i| / reach, 1)))`; draw the cover with `ctx.globalAlpha = 0.4 + 0.6 * max(bloom, edge)` and `ctx.filter = "grayscale(" + (1 - max(bloom, edge)) + ")"`, then `ctx.globalCompositeOperation = "multiply"` fill of the tint at `multiply` alpha, then reset. Background `fillRect` with the damped colour.

### Input on the home strip

- **Elements:** `#app` (wheel, pointer, keys), `.e`, `#p`.
- **State:** `S.x`, `S.drag`, `S.index`.
- **Events:**
  1. `wheel` (passive: false, `preventDefault`) in mode `out`: `S.x.targ += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.2` (observed uses horizontal delta only; the build also accepts vertical, spec). Clamp `S.x.targ` to `[0, (N - 1) * gapX]`. After 150ms without wheel → snap `S.x.targ = round(S.x.targ / gapX) * gapX`.
  2. `pointerdown` on `#app` (not on a link): `S.drag = { on: true, startX: e.clientX, startTarg: S.x.targ, moved: 0 }`; capture pointer.
  3. `pointermove` while dragging: `dx = e.clientX - startX`; `S.x.targ = clamp(startTarg - dx * 1.2, 0, max)`; `moved = |dx|`.
  4. `pointerup` / `pointercancel`: `S.drag.on = false`; snap as in 1. If `moved / 1.2 < 6` (observed threshold) treat as click: if the pointer is over the centre tile (`|clientX - innerWidth/2| < tw/2` and `|clientY - innerHeight/2| < th/2`) navigate to its work route.
  5. `keydown`: `ArrowRight`/`ArrowDown` → `S.x.targ = min(S.index + 1, N - 1) * gapX`; `ArrowLeft`/`ArrowUp` → previous; `Home`/`End` → first/last; `Enter` when focus is on `#app` or the body → open active project (spec; the original's arrow handling is not confirmed).
  6. Each frame: `newIndex = clamp(round(S.x.curr / gapX), 0, N - 1)`; if changed → `setIndex(newIndex)`.
- **`setIndex(i)`:** run Timeline `index-change`; set `--accent`, `--p-bg`, `--p-label` on `:root`; `S.bgTarg = rgb(project.bg)`; update `.e`/`#p` hrefs and the paginator; write `#announce` copy `a11y.announce` with name and position.
- **Edge cases:** ignore input while `html.is-loading`; ignore wheel in modes `w`/`a` except as below.

### Mode switch (router)

- **Elements:** `html[data-mode]`, `#li`, `#w`, `#a`, `#p`, `#v`, `#n1-0`, `#n1-1`.
- **State:** `S.mode`; route from `location.hash`: `#/` or empty → `out`; `#/work/<slug>` → `w` with that index; `#/about` → `a`.
- **Events:** `hashchange`; links use real `href` hashes; `Escape` → `location.hash = "#/"` from `w` or `a`.
- **Pseudo-code `go(route)`:**
  1. `out → w`: hide current slide's info and CTA (500ms); move title containers over 1200ms `--ease-o6` (spec placement): `.tt` to `transform: translate3d(0, calc(-1 * var(--title-top-1) + 2vh), 0) scale(0.42)` with `transform-origin: 0 0`, `.tb` to `translate3d(0, calc(50vh - 2vh - 0.75em * 0.42), 0) scale(0.42)` with `transform-origin: 100% 0` so line 1 sits top-left and line 2 bottom-right, clear of the preview; `uAlpha → 0`; after 300ms un-hide `#w`, build media for the project, add `.fx` to items as they paint; `#p` label `CLOSE`, icon to cross, href `#/`; `#v` shown; `#n1-0` stays.
  2. `w → out`: reverse: `#w` media fade out (500ms) then `hidden`; titles return (1200ms); info/CTA show; `uAlpha → 1`; `#p` back to plus/`PROJECTS`.
  3. `out → a` or `w → a`: hide slide (500ms) or `#w`; `S.bgTarg = #141414`; `--nav-color: var(--text-primary)`; un-hide `#a` and run about show (1600ms after 100ms: name letters `101% → 0` vertically 22ms stagger, paragraph lines 60ms stagger, social rows 40ms stagger, lists per About list column); `#n1-0` hidden, `#n1-1` shown; focus `#a-title`.
  4. `a → out`: about hide (500ms, all masks to `-101%`), then `hidden`; nav colour back to `--p-label`; slide shows; focus returns to `#n1-0`.
  5. Set `document.title` from Copy deck (`meta.title`, `meta.titleWork`, `meta.titleAbout`).
- **Edge cases:** unknown slug → `#/`; rapid switching cancels pending timeouts (store ids, clear before scheduling); reduced motion → all transitions instant, damping snaps.

### Work mode media

- **Elements:** `.w-l-item`, `.w-s`, `#w-a`, `.w-count`.
- **State:** `S.media.curr`, `count = project.media`.
- **Events:** click `.w-s` → `setMedia(i)`; `wheel` in mode `w` → accumulate delta; every 120px (spec) → `setMedia(curr ± 1)`; `ArrowDown`/`ArrowRight` next, `ArrowUp`/`ArrowLeft` previous; `Escape` → home.
- **Pseudo-code `setMedia(i)`:** clamp; toggle `.is-active` on preview items; `S.media.frameYTarg = i * (thumbH + gapPx)` measured from the first two thumbs' `getBoundingClientRect()`; update `.w-count` (`"03 / 08"`); `aria-current="true"` on the active thumb.
- **Per frame:** `frameY = damp(frameY, frameYTarg, 0.07, dt)`; `#w-a.style.transform = translate3d(0, frameY px, 0)`.
- **Paint:** media canvases are painted on entering `w` (one per frame); preview item `i` gets `.fx` 100ms after paint (observed delay), thumb `i` after `80ms × i`.

### Hover colour and arrows

- `(hover: hover)`: arrows fade as specified. `(hover: none)`: arrows always visible; underline bar 2 shown on `:active`.

### Resize

- Debounce 100ms: recompute `ratio`, `psdW`, GL sizes, camera, tile geometry, `S.x.targ = S.x.curr = S.index * gapX`; re-measure thumb positions; the title font-size is pure CSS. Safety fit (spec): if a title line's `scrollWidth > innerWidth - 2 * edge`, set its `font-size` to `calc(var(--fs-title) * k)` with `k = available / scrollWidth`.

### Visibility

- `visibilitychange` → `document.hidden` pauses the rAF loop; on return reset the frame clock so `dt` does not spike (observed `R.Tab` behaviour).

### No-JS baseline

- `html.no-js` (swapped to `js` by the first script line). Under `.no-js`: `#load`, `#gl`, `#li`, `.pgn`, `#p`, `#w`, `#a` hidden; the `<noscript>` panel shows; `#projects-list` is statically visible below the panel; nav corners stay (plain links).

---

## Assets

### 3D models

N/A — none. The "3D" is a perspective projection of flat textured planes.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| TNY | 400 | WOFF2, 2,760 B | `https://aristidebenoist.com/static/font/t.woff2` → `tmp/aristidebenoist/fonts/t__847aac8f.woff2` | yes (subset) |
| jws | 700 | WOFF2, 4,228 B | `https://aristidebenoist.com/static/font/jw.woff2` → `tmp/aristidebenoist/fonts/jw__19210970.woff2` | yes (subset) |

Licences not observed.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| (not in dump) | WebP | not recorded | ~300 KB each (v1 estimate) | `/static/media/<folder>/h/0.webp?v=2` × 30 | home covers (WebGL textures) |
| (not in dump) | WebP | not recorded | not recorded | `/static/media/<folder>/w/l/<n>.webp`, `/w/s/<n>.webp` | work previews and thumbs (5–8 per project, ~210 total) |
| `tmp/aristidebenoist/images/1200-630__ad072ac8.jpg` | JPEG | 1200×630 | 77,589 B | `/static/og/1200-630.jpg` | Open Graph |
| `tmp/aristidebenoist/images/fav__6d555951.ico` | ICO | 32×32 (assumed) | 6,318 B | `/static/fav/fav.ico?2` | favicon |
| `tmp/aristidebenoist/images/apple-touch__c95b0832.png` | PNG | 180×180 | 580 B | `/static/fav/apple-touch.png?2` | touch icon |

### SVGs & icons

| Local path | Size | Purpose |
| --- | --- | --- |
| `tmp/aristidebenoist/svgs/fav__6d05a725.svg` | 651 B | 16×16 favicon, three `#B9C6B8` bars on `#171717` |
| `tmp/aristidebenoist/svgs/fav-mask__dee8d346.svg` | 551 B | Safari pinned-tab mask |
| inline | — | plus polygon (`.e-s`), 8-point cross polygon (`#p-s`) on 14×14 viewBoxes |

### Audio & video

N/A — none observed.

Other: `tmp/aristidebenoist/other/manifest__1fd52375.json` (245 B; `display: "fullscreen"`, theme `#171717`), `css/d__cc8c00bb.css` (9,485 B), `js/d__a7ac30d7.js` (69,520 B), XHR JSON `html/asset_16__f94aba49` (100,329 B), rendered DOM `playwright/homepage.html` (82,708 B), computed styles `playwright/computed-styles.json` (201 elements).

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| 30 home covers (WebP) | 10 procedural covers, 512×683 offscreen canvas each | `paintCover(ctx, w, h, p, 0)` below |
| Work previews / thumbs | procedural canvases per media | preview 1280×720, thumb 160×90, `paintCover(ctx, w, h, p, v)` with `v = 1..media` |
| TNY / jws | Inter Tight 400 / Instrument Sans 700 | Google Fonts link above |
| Polygon morph plus ↔ cross | one plus polygon rotated 45° | Iconography |
| Favicon | data-URI SVG | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23171717'/%3E%3Crect x='4' y='3' width='2' height='10' fill='%23B9C6B8'/%3E%3Crect x='7' y='3' width='2' height='10' fill='%23B9C6B8'/%3E%3Crect x='10' y='3' width='2' height='10' fill='%23B9C6B8'/%3E%3C/svg%3E` |
| OG image | omitted | — |

`paintCover(ctx, w, h, p, v)` (spec), seeded PRNG `mulberry32(p.index * 97 + v * 13 + 1)`:

1. `ctx.fillStyle = p.bg; ctx.fillRect(0, 0, w, h)`.
2. Linear gradient from `(0, 0)` to `(w, h)`: stop 0 `p.accent`, stop 1 `p.bg`; `ctx.globalAlpha = 0.85`; fill; `globalAlpha = 1`.
3. Composition by `(p.index + v) % 4`:
   - `0` — disc: `arc(0.62w, 0.42h, 0.32 × min(w, h))` filled `p.accent`; inner disc radius 0.6× filled `p.bg` at alpha 0.5.
   - `1` — bars: 7 vertical bars `width 0.04w`, `x = 0.12w + k × 0.12w`, height `0.3h..0.8h` (random), filled `#141414` at alpha 0.5.
   - `2` — horizon: rect `y = 0.66h`, height `0.02h`, full width, `p.accent`; square `0.18w` at `(0.2w, 0.3h)` stroked `p.accent` 2px.
   - `3` — grid: 6 × 8 dots radius `0.008w`, `p.accent`, plus one filled rect `0.5w × 0.25h` at `(0.25w, 0.55h)` in `p.bg`.
4. Grain: 1,600 random 1px rects, colour `#FFFFFF` or `#000000` (random) at alpha 0.06.
5. Vignette: radial gradient centre `(0.5w, 0.5h)`, inner radius `0.3w` transparent → outer `0.75w` `rgba(0, 0, 0, 0.25)`.

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- **Expo-out for everything shown** (`o6`, 1600ms); expo-out at 500ms for everything hidden; the asymmetry (slow in, fast out) is the house style.
- **Damping, not tweens, for anything the user drives:** 7 % per 60fps frame for position, 5 % for colour.
- **Masks, not fades:** text appears by sliding inside `overflow: hidden` boxes; opacity is reserved for images and the `↗`.
- **Small UI motion uses CSS:** colour 500ms `--ease-ui`; arrow 400ms in / 200ms out.
- Only `transform`, `opacity` and `color` animate in the DOM; the canvas animates uniforms.

### Specific behaviors

- **Wheel/drag:** strip glides and tilts up to ±2° (×1.7 while dragging, ×2 otherwise) proportional to how far it lags its target; it settles on the nearest tile.
- **Index change:** the whole screen re-tints over ~1s (5 % per frame) while letters exit in 500ms and the new name rolls in letter by letter over 1.6s.
- **Hover on Explore / Projects / About:** underline wipes in from the left (500ms), icon turns 90° (spec).
- **Hover on nav externals:** `↗` fades in (400ms).
- **Enter work:** title shrinks to the corners over 1.2s, the strip fades, the preview's solid accent block holds for 1s then the image fades in.
- **Cursor:** `cursor: default` on `html` (observed); `grab` on `#app` in mode `out` and `grabbing` while dragging (spec).
- **Selection:** `user-select: none` on `#app` (observed), except about text (spec).
- **Scroll:** the document never scrolls (`overflow: hidden` on `html, body`).

### Reduced motion

The original has no reduced-motion handling (observed). The build:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
    animation: none !important;
  }
  .t .ch > span, .i-l .m > span, .i-r .m > span, .e .m > span { transform: none !important; }
}
```

JS: when `S.reduce`, every `damp` call returns the target (no glide), `uRot = 0`, `uBend` stays (static geometry, not motion), mode switches are instant, and the loader shows `100` immediately.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Wide aspect | `(min-aspect-ratio: 1660/1200)` | 38 / 50px | none | title `37.5vh`; preview `96.2963vh × 54.16667vh` |
| Narrow aspect | `(max-aspect-ratio: 1660/1200)` | 38 / 50px | none | title `26.50602vw`; line 1 top `calc(50% - 23.49398vw)`; preview `69.61178vw × 39.15663vw` |
| ≤ 1350 wide | `(max-width: 1350px)` | — | — | hide `.i-l`, `.i-r` |
| ≤ 1250 wide | `(max-width: 1250px)` | — | — | hide `#a-design`, third about list |
| ≤ 1150 wide | `(max-width: 1150px)` | — | — | hide thumb rail and frame; preview + arrow keys only |
| ≤ 1050 wide | `(max-width: 1050px)` | — | — | hide `#a-list` |
| Height steps | `(max-height: 849px)`, `(max-height: 749px)`, `(max-height: 700px)`, `(max-height: 600px)` | — | — | about name steps; hide social 4–5; hide `#a-p`; hide lists |
| `#p-l` rule | `(min-height: 870px)` / `(min-height: 810px) and (max-height: 869px)` / `(max-height: 809px)` | — | — | 16px / 1.2vh / hidden |
| Mobile | `(max-width: 700px)` | 20px (spec) | none | wordmark 32px; loader and paginator hidden (observed); Explore at `bottom: 72px`; title lines both flush left; `#n3` keeps EMAIL only; about name `min(..., 22vw)`; tiles use `ratio` (≈ 0.23 at 375 wide → 42×56px tiles, spec override: `max(ratio, 0.45)` → 81×108px) |

- **Touch:** horizontal swipe = drag (pointer events, `touch-action: pan-y` off: `#app { touch-action: none }` in mode `out`); tap on the centre tile opens it; `↗` always visible; in work mode vertical swipe of 60px (spec) changes media.
- **320px:** every title word in the Copy deck is ≤ 6 letters; at 26.5vw (84.8px) and Inter Tight's ≈ 0.55em lowercase advance, 6 letters ≈ 280px ≤ 320 − 40px; the JS safety fit covers font differences. Corner labels are ≤ 140px wide each. `document.documentElement.scrollWidth` MUST equal 320.
- **Landscape phones (height < 500px):** about lists and paragraph are hidden by the height queries; the name still fits by `min(..., 22vw)`.

---

## Content & Voice

- **Language:** English, `lang="en"`.
- **Tone:** terse, technical, self-assured; no marketing adjectives; facts in lockups (`COMPLETED`, `TYPE`, `ROLE`, `CLIENT`).
- **Case:** lowercase project titles; UPPERCASE everything else.
- **Punctuation tics (observed):** project prose ends with a double full stop `..`; external links end with `↗`; years/months in full caps (`FEBRUARY 2022`); `&` in roles.
- **Sentence length:** prose lines ≤ 34 characters each, two lines per project; about paragraph four lines ≤ 36 characters.
- **Pronouns:** the build's about copy avoids third-person pronouns.
- **CTA vocabulary:** EXPLORE, PROJECTS, CLOSE, ABOUT, VISIT SITE.
- **Names:** every project and client name below is fictional; the wordmark is the owner's first name as plain text (allowed).

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` (home) | Aristide — design study | 23 |
| `meta.titleWork` | `<title>` (work) | Aristide — {name} — design study | — |
| `meta.titleAbout` | `<title>` (about) | Aristide — About — design study | 31 |
| `meta.description` | meta description | A study of a single-canvas developer portfolio: curved filmstrip, giant kinetic titles, per-project colour. | 107 |
| `skip.label` | skip link | Skip to project list | 20 |
| `noscript.text` | `.iss-w` | Turn on JavaScript to see the moving version. The project list below works without it. | 87 |
| `nav.wordmark` | `#n0` | ARISTIDE | 8 |
| `nav.wordmarkLabel` | `#n0` `aria-label` | Home | 4 |
| `nav.label` | `#nav` `aria-label` | Site | 4 |
| `nav.about` | `#n1-0` | ABOUT | 5 |
| `nav.close` | `#n1-1` | CLOSE | 5 |
| `nav.status1` | `#n2` line 1 | INDEPENDENT DEVELOPER | 21 |
| `nav.status2` | `#n2` line 2 (mailto) | BOOKING FROM MARCH | 18 |
| `nav.links` | `#n3` | EMAIL · INSTAGRAM · TWITTER (EMAIL → `mailto:hello@studio.example`, others `#`) | — |
| `p.open` | `#p-t` (home) | PROJECTS | 8 |
| `p.close` | `#p-t` (work) | CLOSE | 5 |
| `cta.explore` | `.e-label` | EXPLORE | 7 |
| `work.visit` | `#v` | VISIT SITE | 10 |
| `work.railLabel` | `#w-s-w` `aria-label` | Media | 5 |
| `work.thumbLabel` | `.w-s` `aria-label` | Show image {n} of {total} | — |
| `info.keys` | `.i-k` | A · B · C · D | — |
| `info.labels` | `.i-lab` | COMPLETED · TYPE · ROLE · CLIENT | — |
| `list.title` | `#pl-title` | All projects | 12 |
| `a11y.announce` | `#announce` | Project {n} of 10: {name} | — |
| `projects[0]` | slug · line1 / line2 · completed · type · role · client | `salt-quay` · salt / quay · MARCH 2025 · EDITORIAL · WEBGL & MOTION · HARBOUR PRESS | — |
| `projects[0].desc` | `.i-r` | A TIDE-TABLE MAGAZINE THAT · TURNS WITH THE WEATHER.. | — |
| `projects[1]` | | `red-ferry` · red / ferry · JANUARY 2025 · CAMPAIGN · FULLSTACK & MOTION · LOWLINE TRANSIT | — |
| `projects[1].desc` | | A CROSSING TIMETABLE THAT · PLAYS LIKE A FILM.. | — |
| `projects[2]` | | `blue-atlas` · blue / atlas · OCTOBER 2024 · PLATFORM · CREATIVE DEVELOPMENT · ORRA MAPS | — |
| `projects[2].desc` | | AN ATLAS OF SMALL RIVERS, · DRAWN IN REAL TIME.. | — |
| `projects[3]` | | `night-garden` · night / garden · JULY 2024 · PORTFOLIO · DESIGN & DEVELOPMENT · MOTH STUDIO | — |
| `projects[3].desc` | | A NOCTURNAL PORTFOLIO THAT · BLOOMS AS YOU SCROLL.. | — |
| `projects[4]` | | `violet-house` · violet / house · APRIL 2024 · E-COMMERCE · FRONT-END & WEBGL · VELLUM HOME | — |
| `projects[4].desc` | | A FURNITURE HOUSE ARRANGED · ROOM BY ROOM.. | — |
| `projects[5]` | | `ember-forge` · ember / forge · DECEMBER 2023 · PROMOTIONAL · FULLSTACK & MOTION · KILN RECORDS | — |
| `projects[5].desc` | | A RECORD LAUNCH LIT BY · ONE MOVING SPARK.. | — |
| `projects[6]` | | `deep-tide` · deep / tide · SEPTEMBER 2023 · EXHIBITION · INTERACTION & CODE · MARROW INSTITUTE | — |
| `projects[6].desc` | | A SEA-FLOOR EXHIBITION YOU · STEER WITH ONE FINGER.. | — |
| `projects[7]` | | `dust-bone` · dust / bone · MAY 2023 · EDITORIAL · WEBGL & MOTION · OSSIER JOURNAL | — |
| `projects[7].desc` | | A FIELD JOURNAL OF FOUND · OBJECTS AND THEIR NAMES.. | — |
| `projects[8]` | | `coral-signal` · coral / signal · FEBRUARY 2023 · PRODUCT · FRONT-END BUILD · PERIGEE RADIO | — |
| `projects[8].desc` | | A LISTENING APP THAT DRAWS · EVERY STATION IT FINDS.. | — |
| `projects[9]` | | `clay-vault` · clay / vault · OCTOBER 2022 · ARCHIVE · DESIGN ENGINEERING · TERRA COLLECTIVE | — |
| `projects[9].desc` | | A CERAMICS ARCHIVE SORTED · BY HAND, THEN BY LIGHT.. | — |
| `about.name1` | `.a-nif` row 1 | NRW41 | 5 |
| `about.name2` | `.a-nif` row 2 | 20716K | 6 |
| `about.nameLabel` | `#a-title` `aria-label` | About | 5 |
| `about.p[0..3]` | `#a-p` lines | AN INDEPENDENT DEVELOPER BUILDING · MOTION-LED WEBSITES AND REAL-TIME · INTERFACES FOR STUDIOS, BRANDS · AND CURIOUS PEOPLE, FROM ONE DESK. | — |
| `about.social` | `#a-social` | EMAIL ↗ · INSTAGRAM ↗ · TWITTER ↗ · BEHANCE ↗ · DRIBBBLE ↗ · LINKEDIN ↗ · GITHUB ↗ (EMAIL → `mailto:hello@studio.example`, others `#`) | — |
| `about.lists[0]` | column 1 | CLIENTS: HARBOUR PRESS, LOWLINE TRANSIT, ORRA MAPS, MOTH STUDIO, VELLUM HOME, KILN RECORDS, MARROW INSTITUTE, OSSIER JOURNAL, PERIGEE RADIO, TERRA COLLECTIVE | — |
| `about.lists[1]` | column 2 | RECOGNITION: SITE OF THE WEEK ×4, DEVELOPER PICK ×6, MOTION MENTION ×3 (fictional programme names) | — |
| `about.lists[2]` | column 3 | PRESS: FIELD NOTES ISSUE 12, THE GRID QUARTERLY, SCREEN & TYPE | — |
| `about.lists[3]` | column 4 | TALKS: NORTH WEB DAYS, MOTION MEETUP, SMALL STUDIO SUMMIT | — |
| `about.credit` | `#a-design` | DESIGN STUDY BASED ON A PUBLIC PORTFOLIO ↗ (href `#`) | 41 |
| `about.rights1` | `#a-rights` line 1 | ALL RIGHTS RESERVED | 19 |
| `about.rights2` | `#a-rights` line 2 | DESIGN STUDY 2026 | 17 |

Media counts per project come from the Color table (8, 7, 8, 7, 7, 7, 8, 6, 5, 8).

---

## Information Architecture

| Route (build) | Original route | Mode | Contents |
| --- | --- | --- | --- |
| `#/` | `/` | `out` | filmstrip, active slide, nav, paginator |
| `#/work/<slug>` | `/<project-slug>` (30) | `w` | preview, rail, frame, counter, Close, Visit |
| `#/about` | `/about` | `a` | name, paragraph, social, lists, credit, rights |

- The original keeps every page's data in one cached XHR payload (`data.work[30]`, `routes`, `cache` titles) and swaps modes with `pushState`; the build keeps the 10 projects in a `const PROJECTS = [...]` array in `script.js` and uses `hashchange`.
- Slide order is the Copy deck order; the paginator total is `10`.
- All external destinations are `#` or `mailto:hello@studio.example`; no request leaves the page.

---

## Accessibility

- **Contrast:** see Color → Pairings. Titles ≥ 3.59:1 (large text, ≥ 74px); all labels ≥ 4.5:1 via the small-text rule; about text 10.24:1; secondary 5.80:1.
- **Original shortfalls and build fixes:**
  - No ARIA, no headings, no focus styles, `user-select: none` everywhere, no reduced-motion handling, letters announced as separate characters → build adds headings (`h2` per slide, work, about, list), `aria-hidden` letter splits with real names in `.u-sr`, visible focus, a live region for index changes, a focusable full project list, about text selectable, reduced motion.
  - Gold-on-white first project at 2.57:1 → palette excluded.
- **Focus indicators:** `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }` (`2px solid currentColor`, so it always matches the label colour that already passes 4.5:1); `:focus:not(:focus-visible) { outline: none; }`.
- **Keyboard:** Tab order = skip link → `#n0` → `#n1-0` → `#p` → active `.e` → `#n2` link → `#n3` links → (work) thumbs → `#v`; (about) social links. Inactive slides are `visibility: hidden` so their links are not tabbable. Arrow keys move the strip (home) or media (work); `Enter` on `.e` opens; `Escape` returns home from work and about.
- **Landmarks:** `<main id="app">`, `<nav aria-label="Site">`, `<section>` for work, about and the project list.
- **Live region:** `#announce` (`aria-live="polite"`) receives `a11y.announce` on index change (debounced 400ms so fast wheels announce once).
- **Canvas:** `#gl` and media canvases `aria-hidden="true"`; thumbs are `<button>`s with `aria-label` copy `work.thumbLabel`; active thumb `aria-current="true"`.
- **Motion:** see Reduced motion; nothing flashes faster than 3 Hz.
- **Language:** `lang="en"`.
- **Text size:** the observed 6px key letters are decorative (`aria-hidden`); the smallest informative text is 10px bold uppercase (observed). Browser zoom works because labels are px and the layout is edge-anchored; at 200 % zoom corner labels must not overlap (the `(max-width: 1350px)` hide rules fire at the zoomed width).

---

## Build Specification

### Files

- `showcase/html/aristidebenoist/index.html` — links `../../css/aristidebenoist/style.css`
  and `../../js/aristidebenoist/script.js` (two levels up, exactly).
- `showcase/css/aristidebenoist/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/aristidebenoist/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js is-loading" data-mode="out">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=5">
  <meta name="format-detection" content="telephone=no">
  <title>Aristide — design study</title>
  <meta name="description" content="A study of a single-canvas developer portfolio: curved filmstrip, giant kinetic titles, per-project colour.">
  <meta name="theme-color" content="#171717">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23171717'/%3E%3Crect x='4' y='3' width='2' height='10' fill='%23B9C6B8'/%3E%3Crect x='7' y='3' width='2' height='10' fill='%23B9C6B8'/%3E%3Crect x='10' y='3' width='2' height='10' fill='%23B9C6B8'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@700&family=Inter+Tight:wght@400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/aristidebenoist/style.css">
  <script src="../../js/aristidebenoist/script.js" defer></script>
</head>
```

`html, body { margin: 0; height: 100%; overflow: hidden; background: #141414; }` — the first paint MUST be `#141414` (observed inline style), not white.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the Head block and the DOM skeleton; generate the 10 slides, the project list and the about lists by hand from the Copy deck (static HTML, so the no-JS list works).
2. Paste the Design Tokens block into `style.css`; add base rules (`html/body` fixed, `#app`, `.u-sr`, `.u-sr-focusable`, `:focus-visible`, `.skip-link`, `.iss-w`).
3. Style the nav corners, wordmark, `#p`, `.e`, `.line`, arrows and the paginator.
4. Style the slide: title lines with letter masks, info table, prose; add the show/hide transition rules from Animations.
5. Style work mode (`#w-l`, items, rail, frame, counter, `#v`) and about mode (`#a-left`, name, paragraph, social, lists, credit, rights).
6. Add every media query from Responsive Behavior, then the reduced-motion block.
7. `script.js` part 1: no-js swap, `PROJECTS` array (slug, names, colours, `multiply`, `inOverLight`, media count, label colour computed by the small-text rule), letter splitting with `--i`, `damp`, PRNG and `paintCover`.
8. Part 2: WebGL setup (context, shaders, plane buffers 20 × 2, textures, camera), the rAF loop, the 2D fallback.
9. Part 3: loader, input (wheel, pointer, keys), `setIndex`, paginator, live region.
10. Part 4: router and mode switches (`out ↔ w ↔ a`), work media (paint, `.fx`, rail, frame damping, wheel/keys), Escape, resize, visibility.
11. Verify the Acceptance Criteria at 1440×900, 768×1024, 375×812 and 320×640, with and without WebGL (`?nogl` query switch, spec) and with reduced motion.
12. Run `node tests/run-tests.js --slug aristidebenoist` and fix failures.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site; the shaders here are written for the build — do not paste the original's minified GLSL.
- Do not use the original's project names, client names, award counts, email address or the two-row code name; use the Copy deck.
- Do not load Archivo or Space Grotesk (the previous build did); the only fonts are Inter Tight 400 and Instrument Sans 700.
- Do not let the document scroll or show a scrollbar; all input drives damped values.
- Do not replace damping with fixed-duration tweens for wheel/drag, and do not snap the strip without the 0.07 glide (except under reduced motion).
- Do not uppercase the project titles; do not lowercase the labels.
- Do not fade title letters with opacity; they slide inside masks.
- Do not add border-radius, box-shadow, gradients on UI chrome, or any border other than the 1px rules and the 1.34px frame.
- Do not use the gold-on-white pair or any project pair below 3:1 for titles; do not put small labels in an accent that is below 4.5:1 on its background.
- Do not leave a white first paint; `html` starts `#141414`.
- Do not use `<img>` with external URLs; every cover is painted on a canvas.
- Do not hide the project list from assistive tech or make inactive slides tabbable.
- Do not write a pronoun for the site owner in any copy.

---

## Acceptance Criteria

### Visual

- [ ] First paint (before fonts/JS) is a `#141414` page; after the loader the background is project 01's `#0A0A0A` and the title is `#D9D9D9`.
- [ ] At 1440×900 the title lines compute to `font-size: 337.5px`, `line-height: 253.125px`, `letter-spacing` ≈ `-8.1px`, family Inter Tight 400, lowercase.
- [ ] At 1440×900 line 1 starts at `top: 151.875px` and line 2 at `top: 450px`.
- [ ] At 768×1024 (narrow aspect) the title computes to ≈ 203.5px (`26.50602vw`).
- [ ] The wordmark sits at `top: 35px; left: 38px` in Inter Tight 400 50px/44px; the ABOUT link at `top: 40px; right: 50px`; `#n2` at `bottom: 48px; left: 50px`; `#n3` at `bottom: 47px; right: 50px`.
- [ ] Labels compute to Instrument Sans 700, 10px (info, nav) or 12px (CTA, social), uppercase.
- [ ] The tile under the screen centre is in full colour and visibly larger than its neighbours; tiles away from centre are grey and semi-transparent.
- [ ] No element has a non-zero `border-radius` or any `box-shadow`.
- [ ] In about mode the background damps to `#141414`, text is `#BAC4B8`, and the name renders at `calc(17.5vh + 100px)` (257.5px at 900px tall).

### Structure

- [ ] `index.html` contains `<main id="app">`, `<nav id="nav">`, 10 `li.sl` slides each with an `h2.u-sr`, `#w` and `#a` sections, and `#projects-list` with 10 links.
- [ ] Every title letter is a `.ch` mask with an inner span and an inline `--i` index; titles are `aria-hidden`.
- [ ] All project/client names, the about name and the email match the Copy deck; no original names or addresses appear.
- [ ] The three files link with `../../css/aristidebenoist/style.css` and `../../js/aristidebenoist/script.js`; `node tests/run-tests.js --slug aristidebenoist` passes.

### Behavior

- [ ] The loader counts `000` → `100` in the top-left, then slides out and the wordmark letters slide in.
- [ ] A wheel or drag moves the strip with a visible glide (no jumps) and tilts it slightly; releasing settles on the nearest tile.
- [ ] Changing project hides the old title in ~500ms and reveals the new one letter by letter (22ms apart, line 2 ~400ms later) over ~1.6s, while the background colour crossfades.
- [ ] The paginator updates (`02 / 10`) with the new number sliding in from the left.
- [ ] ArrowRight/ArrowLeft change project; Enter or clicking Explore opens `#/work/<slug>`.
- [ ] In work mode the title moves to the corners over ~1.2s, the preview shows a solid accent block that gives way to the image, the frame glides to the clicked thumb, and Escape or CLOSE returns home.
- [ ] ABOUT opens the about mode with masked reveals; CLOSE or Escape returns; browser back/forward follow the hash routes.
- [ ] Hovering `#n3` links fades in `↗` (~400ms) and fades it out on leave (~200ms).
- [ ] With WebGL disabled the 2D fallback strip renders with the same layout and colour bloom.
- [ ] With JS disabled the white notice and the full project list are visible.

### Responsive

- [ ] At 1300px wide `.i-l`/`.i-r` are hidden; at 1100px the thumb rail and frame are hidden.
- [ ] At 375×812 the loader and paginator are hidden, gutters are 20px, Explore sits at `bottom: 72px`, and both title lines are flush left.
- [ ] At 320×640 `document.documentElement.scrollWidth` is 320 and no title line is clipped.
- [ ] On touch, a horizontal swipe changes project and a tap on the centre tile opens it.

### Accessibility

- [ ] Tab first reaches the skip link; activating it shows and focuses the project list.
- [ ] Every interactive element shows a 2px `currentColor` outline on `:focus-visible`.
- [ ] Changing project announces "Project n of 10: name" once via the live region.
- [ ] Every small label measures ≥ 4.5:1 against its project background (projects 02, 03 and 10 use `#141414` labels).
- [ ] With `prefers-reduced-motion: reduce`, project changes and mode switches are instant and the strip does not glide or tilt.
- [ ] Inactive slides' links cannot be focused.

---

## Sources

- Homepage — https://aristidebenoist.com (via dump; not re-opened for v2)
- XHR data — https://aristidebenoist.com/?xhr=true&device=d&webp=true → `tools/tmp/aristidebenoist/html/asset_16__f94aba49` (100,329 B; 30 projects, colours, routes)
- Desktop CSS — https://aristidebenoist.com/static/css/d.css?2 → `tools/tmp/aristidebenoist/css/d__cc8c00bb.css` (9,485 B)
- Desktop JS — https://aristidebenoist.com/static/js/d.js?2 → `tools/tmp/aristidebenoist/js/d__a7ac30d7.js` (69,520 B)
- Fonts — https://aristidebenoist.com/static/font/t.woff2, https://aristidebenoist.com/static/font/jw.woff2
- Icons — https://aristidebenoist.com/static/fav/fav.svg?2, https://aristidebenoist.com/static/fav/fav-mask.svg?2, https://aristidebenoist.com/static/fav/manifest.json?2
- Rendered DOM — `tools/tmp/aristidebenoist/playwright/homepage.html` (82,708 B)
- Computed styles — `tools/tmp/aristidebenoist/playwright/computed-styles.json` (201 elements, 1440×900)
- Screenshots in dump — `tools/tmp/aristidebenoist/playwright/homepage.png`, `homepage-fullpage.png` (not in the repository and not viewed; no repo-root screenshot exists for this site)
- Repository files — `websites/aristidebenoist/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/aristidebenoist/index.html`, `showcase/css/aristidebenoist/style.css`, `showcase/js/aristidebenoist/script.js` (previous build, used only to find drift)

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; role-named token block with runtime per-project tokens; contrast computed for all 30 observed pairs and a 10-pair subset chosen (first observed pair 2.57:1 excluded); small-text colour rule; TNY/jws → Inter Tight/Instrument Sans; build-written WebGL1 shaders reproducing the observed curve/bloom/tint technique plus a 2D fallback; geometry for tiles, title relocation, paginator and about block marked (spec); `#w-a` reinterpreted from its geometry as the selection frame; fictional copy deck; behaviors, timelines, accessibility fixes and acceptance criteria added; personal email and real client/award lists removed.
- 2026-06-20 — Initial draft by design.md_gen agent (dump of 2026-06-19; mobile bundle not captured; screenshots not viewed).
