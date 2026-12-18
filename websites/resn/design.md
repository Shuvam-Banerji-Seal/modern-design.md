# Resn — design.md

> A structured design specification of **https://resn.co.nz**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/resn/` (gitignored)
> **Build target:** `showcase/html/resn/index.html`, `showcase/css/resn/style.css`, `showcase/js/resn/script.js`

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

Resn is the homepage of a New Zealand interactive studio, built as one
full-viewport WebGL "stage" instead of a scrolling page: a warm-black
3D shard field fills the screen, four tiny white controls sit pinned to
the four corners (Drop, Discover, Showreel, Audio), a thin two-line tag
line floats in the exact centre, and a 250 px hairline "interactive
bar" near the bottom cycles the 3D scene. Everything else (the work
menu, the showreel, project case studies) opens as a full-screen
overlay on top of the same stage. The design is deliberately
monochrome and quiet so that motion, 3D and sound carry the brand; the
only chromatic pixel is a warm peach `#FFDA93` used for highlights.

**Category:** Portfolio (interactive studio), single-page app
**Primary surface observed:** Homepage only (one SPA build, versioned
folder `20260607232410_1_0_8475ced/`); overlays: Discover menu,
Showreel, Project.
**Tone:** confident, technical, playful, minimal; very low copy density
**Framework detected (if any):** none — bespoke SPA on RequireJS +
jQuery 2.1.4 + Underscore 1.8.3 + Backbone + GSAP (TweenMax) +
THREE.js r84

### Signature traits (must survive any rebuild)

1. A single non-scrolling `100svh` black stage: `body` `#000000`,
   3D scene clear colour `--bg-canvas` `#141214`, shards in the four
   near-black tones `#171719` / `#1A191B` / `#1C1A1C` / `#1E1C20`.
   No page scroll on the home state.
2. Four corner controls (`.shell__button`) at 23 px from the left /
   right edges and 15–21 px from the top / bottom: tiny white icons
   (18×24, 18×18, 15×17, 24×16 px) with an invisible 200 px round hit
   area and a label that slides 22 px in and fades in on hover.
3. A centred two-line tag line `h1.js-tagLine` in an extra-light
   grotesk (`--fw-extralight` 200 in the build), 43.2 px with
   line-height 1.0 at desktop, white, joined by a middle dot `·`.
4. The interactive bar: a 250 × 1 px white hairline, centred, 80 px
   above the bottom edge, with a small ring node and a 10 px grey helper
   message under it; clicking it morphs the 3D scene to the next of
   5 layouts.
5. The "drop": a white teardrop glyph (`#icon-drop`, viewBox
   `0 0 36.21 50`) as the top-left control; pressing it drops a white
   faceted gem into the scene and spawns expanding ripple rings.
6. One warm accent `--accent` `#FFDA93`, used on < 1 % of the viewport
   (hover underline in the menu, focus rings, the active scene digit).
7. Kinetic but restrained UI motion: 200 ms transitions on
   `cubic-bezier(0.165, 0.84, 0.44, 1)`, uppercase 0.1em-tracked menu
   items with a left-to-right underline wipe.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the stage, the four corner controls, the tag line,
  the interactive bar, the loader, the three overlays (Discover,
  Showreel, Project), the 3D shard scene (as a Three.js r128 stand-in),
  the drop/ripple moment, and a synthesized ambient sound toggle, with
  original placeholder copy and generated imagery.
- **Is not:** a copy of the original's text, logo artwork, Fort font
  files, the `drop_gem5.obj` model, posters, sprite PNGs, MP3 sprites,
  showreel video or JavaScript. Those are replaced as described in
  "Assets → Substitution plan for the build".

---

## Visual Language

### Color

Values come from `css/all__87c035b0.css`, the rendered DOM
(`playwright/homepage.html`) and `playwright/computed-styles.json`,
except rows marked (spec).

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (page) | `--bg-base` | `#000000` | `body` in the inline critical CSS; overlay panels |
| Background (3D clear) | `--bg-canvas` | `#141214` | `.background__shards` clear colour, warm black |
| Shard tone 1 | `--bg-shard-1` | `#171719` | Three.js mesh material |
| Shard tone 2 | `--bg-shard-2` | `#1A191B` | Three.js mesh material |
| Shard tone 3 | `--bg-shard-3` | `#1C1A1C` | Three.js mesh material |
| Shard tone 4 | `--bg-shard-4` | `#1E1C20` | Three.js mesh material |
| Old-browser panel | `--bg-oldie` | `#121212` | `#oldie_message`; build uses it for the no-WebGL note |
| Overlay scrim | `--bg-overlay` | `rgba(0, 0, 0, 0.88)` | (spec) Discover overlay backdrop over the live scene |
| Text (primary) | `--text-primary` | `#FFFFFF` | Tag line, headings, menu items |
| Text (secondary) | `--text-secondary` | `#E3E3E3` | `.button__text` labels; project body copy |
| Text (muted) | `--text-muted` | `#717171` | `.interactive_bar_msg` in the original; build: decorative only (fails AA small) |
| Text (muted 2) | `--text-muted-2` | `#A8A8A8` | Faint hint copy; build: meta values |
| Text (muted 3) | `--text-muted-3` | `#898989` | Tertiary hint; build: replaces `#717171` for 10 px helper text |
| Accent | `--accent` | `#FFDA93` | Warm peach; the only chromatic colour |
| Accent (hover) | `--accent-hover` | `#FFE7B8` | (spec) 30 % mix of `#FFDA93` toward white, used on accent link hover |
| Loader track | `--loader-track` | `#282828` | `rgb(40, 40, 40)` `.bar-background` |
| Loader fill | `--loader-fill` | `#FFFFFF` | `rgb(255, 255, 255)` `.bar-progress` |
| Hairline | `--divider` | `#FFFFFF` | `.button__divider`, `.interactive_bar_line` |
| Hairline (soft) | `--divider-soft` | `rgba(255, 255, 255, 0.2)` | Counter divider, faint separators |
| Underline (idle) | `--underline-idle` | `rgba(255, 255, 255, 0)` | `.underline.fade` |
| Underline (hover) | `--underline-hover` | `#FFFFFF` | `.underline.animate` on `.work__menu-list-btn` |
| Border (UA reset) | `--border` | `#C0C0C0` | UA `fieldset` reset; not used in the build |
| Mark (UA reset) | — | `#FFFF00` | UA `<mark>` reset; not used in the build |

Generated-art colours (build only, all (spec), used by the Substitution
plan): `--art-1` `#2A2630`, `--art-2` `#0D0B0D`, `--art-3` `#3A3440`,
`--art-4` `#5C5148`.

- **Usage ratios (home state, 1440×900):** `--bg-canvas` + shard tones
  ≈ 96 %; white type and hairlines ≈ 3 %; `--text-secondary` /
  muted greys ≈ 1 %; `--accent` 0 % at rest, < 1 % on hover/focus.
- **Pairings (WCAG 2.x contrast, computed):**
  - `#FFFFFF` on `#000000` → 21.00:1
  - `#FFFFFF` on `#141214` → 18.64:1
  - `#E3E3E3` on `#000000` → 16.36:1
  - `#E3E3E3` on `#141214` → 14.53:1
  - `#A8A8A8` on `#000000` → 8.83:1
  - `#898989` on `#000000` → 6.00:1
  - `#898989` on `#141214` → 5.33:1
  - `#717171` on `#000000` → 4.30:1 (fails AA for 10 px text)
  - `#717171` on `#141214` → 3.82:1 (fails AA)
  - `#FFDA93` on `#000000` → 15.70:1
  - `#FFDA93` on `#141214` → 13.94:1
  - `#000000` on `#FFDA93` → 15.70:1 (skip-link chip)
- **Theme switching:** none. No light mode, no `prefers-color-scheme`
  handling. The only "mode" changes are overlay states (body classes in
  Behavior & State); the 3D scene keeps running underneath.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display — tag line `h1.js-tagLine` | `var(--font-sans)` | 200 | `var(--fs-tagline)` = `clamp(1.75rem, 1.2rem + 2.2vw, 2.7rem)` | 1.0 | `0` |
| Display — loader percent `.interactive_loading` | `var(--font-sans)` | 200 | `var(--fs-loader)` = `clamp(2.5rem, 1.5rem + 3vw, 3.65625rem)` | 1.0 | `-0.02em` |
| H2 — project title (spec) | `var(--font-sans)` | 200 | `var(--fs-project-title)` = `clamp(2rem, 1.4rem + 2.4vw, 3.5rem)` | 1.05 | `-0.01em` |
| Body — project text (spec) | `var(--font-sans)` | 400 | `16px` | 1.6 | `0` |
| Body — shell base | `var(--font-sans)` | 400 | `16px` | 1.0 | `0` |
| Counter / award count | `var(--font-sans)` | 400 | `17px` | 1.0 | `0.02em` |
| Button label `.button__text` | `var(--font-sans)` | 500 | `15px` | 1.4 (21px) | `0` |
| Reel play label | `var(--font-sans)` | 500 | `14px` | 1.0 | `0.1em` |
| Menu item `.work__menu-list-btn` | `var(--font-sans)` | 500 | `11px` (observed 9.9px) | 2.0 (22px) | `0.1em` |
| Helper `.interactive_bar_msg` | `var(--font-sans)` | 500 | `10px` | 1.4 | `0.04em` (0.4px) |
| Meta label (spec) | `var(--font-sans)` | 500 | `10px` | 1.4 | `0.1em` |

The original self-hosts **Fort** (Extralight, Light, Book, Medium,
Bold; eot/woff/ttf/svg) and **Work Sans** (Thin, ExtraLight, Light,
Regular; ttf). The original root is `html { font-size: 9px }`, so its
`rem` values are 9 px multiples (menu `1.1rem` = 9.9 px, line-height
`2.2rem` = 19.8 px); the build MUST NOT copy the 9 px root (spec) and
uses the px / clamp() values above instead. Fort files declare every cut
as weight 400 (one family name per weight); the build maps each Fort cut
to a real Work Sans weight. The menu item is raised from the observed
9.9 px to 11 px (spec) for legibility; tracking stays 0.1em.

Resolved fluid sizes (px):

| Token | 375 px | 768 px | 1440 px |
| --- | --- | --- | --- |
| `--fs-tagline` | 28.00 | 36.10 | 43.20 |
| `--fs-loader` | 40.00 | 47.04 | 58.50 |
| `--fs-project-title` | 32.00 | 40.83 | 56.00 |

Calculation basis: `1rem = 16px`; e.g. tag line at 768 =
19.2 + 0.022 × 768 = 36.10. At 1440 the max clamps apply (43.2 px
observed at desktop; 58.5 px observed loader).

Rules:

- `text-transform: uppercase` on: menu items, meta labels, the
  helper message, the reel play label. Everything else as written.
- Tag line: two lines, a forced `<br>` between them; line 2 in the
  same style as line 1. `text-wrap: balance`; `font-kerning: normal`.
- Numbers (loader percent, counter, award counts):
  `font-variant-numeric: tabular-nums` (spec) so digits do not jitter.
- `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing:
  grayscale` on `body` (observed on menu items; spec page-wide).
- No hyphenation (`hyphens: manual`).
- Split markup: menu items carry two `span.underline` children for
  the underline wipe; award counts are wrapped in a `span.count__digits`
  that slides in (see Animations). No per-letter split (the original's
  pre-computed `letters.json` letter choreography is not rebuilt).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Fort Extralight (self-hosted, licensed) | Work Sans | 200 | `"Work Sans", Arial, Helvetica, sans-serif` | Work Sans is the original's own secondary face; at 200 it matches Fort Extralight's hairline stems, round geometric bowls and large x-height |
| Fort Book (self-hosted, licensed) | Work Sans | 400 | same stack | Same grotesk skeleton, neutral contrast, open apertures |
| Fort Medium (self-hosted, licensed) | Work Sans | 500 | same stack | Small uppercase labels at 10–15 px need the sturdier 500 stem |
| Work Sans Thin/ExtraLight/Light/Regular (self-hosted) | Work Sans | 200, 400 (only these needed) | same stack | Identical family, loaded from Google Fonts instead of the original's files |

Exact link (MUST be the only web-font request):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@200;400;500&display=swap" rel="stylesheet">
```

The CSS MUST NOT name `Fort`, `Fort-Book`, `Fort-Medium` or
`Fort-Extralight` in any `font-family` (they cannot load).

### Spacing & radius

- **Base unit:** 4 px for the build's scale (spec). The original has no
  scale; it positions with literal px offsets measured from the
  viewport edges (observed values 15, 18, 20, 21, 23, 65, 80, 84, 100,
  180, 200 px).
- **Scale:**
  - `--space-1: 4px`
  - `--space-2: 8px`
  - `--space-3: 12px`
  - `--space-4: 16px`
  - `--space-5: 20px`
  - `--space-6: 24px`
  - `--space-8: 32px`
  - `--space-12: 48px`
  - `--space-16: 64px`
  - `--space-24: 96px`
  - `--space-32: 128px`
- **Edge offsets (observed):**
  - `--edge-x: 23px` — left / right inset of every corner control
  - `--edge-top: 20px` — top of the Discover control
  - `--edge-top-drop: 15px` — top of the Drop control
  - `--edge-bottom: 21px` — bottom of the Showreel and Audio controls
  - `--bar-bottom: 80px` — interactive bar distance from bottom
  - `--hit-size: 200px` — round invisible hit area
  - `--label-shift: 22px` — label slide distance
  - `--close-right: 65px` — close control right inset (observed `right:65px`)
- **Section padding:** the stage has none (full bleed). Overlays
  (spec): Project content column `padding: 120px 23px 160px` desktop,
  `96px 23px 140px` ≤ 640 px; Discover list has no padding (centred).
- **Radii:**
  - `--radius-round: 50%` — `.button__hitarea`, bar ring node
  - `--radius-sm: 3px` — utility rules in the bundle; build: skip-link
    chip and project gallery tiles
  - Everything else is square (radius 0).
- **Shadows:** `--shadow-soft: rgba(0, 0, 0, 0.2) 0 2px 4px 1px` — the
  only shadow in the bundle. Build: skip-link chip only.
- **Borders / hairlines:**
  - `--hairline: 1px solid var(--divider)` — interactive bar line,
    close-control divider (vertical, 1 × 40 px).
  - `--hairline-soft: 1px solid var(--divider-soft)` — counter
    divider (vertical 1 × 12 px), project meta row separators.
  - Underline wipe: 1 px tall `span.underline` (background, not border).
- **Z-index layers:** see Design Tokens `--z-*`. Observed values:
  loader 10 (inside its container), project 100, menu 1000,
  interactive bar 2000, old-browser 10000. Build order bottom → top:
  canvas 0 · grain 1 · stage UI 5 · project 100 · discover 1000 ·
  reel 1500 · interactive bar 2000 · shell controls 2500 ·
  loader 9000 · skip link 9500 · no-WebGL note 10000.

### Iconography

- **Style:** single-colour white glyphs on black; line icons use a
  1–1.4 px stroke with square caps (`stroke-linecap: square`), the drop
  is a solid fill.
- **Library:** custom inline SVG sprite (`<svg class="spritemapSVG">`
  in `<body>`, `<symbol id="icon-…">`, used with `<use href>`). 14
  symbols observed: `icon-arrow`, `icon-close`, `icon-close-alt`,
  `icon-close-left`, `icon-close-right`, `icon-drag-arrows`,
  `icon-drop`, `icon-fb-logo`, `icon-fullscreen`, `icon-ipad`,
  `icon-loading_ring`, `icon-play`, `icon-rotate`, `icon-temp-menu`,
  `icon-twitter-logo` (v1 says 14; the list has 15 names — the build
  needs only 7, so the discrepancy does not matter). The menu glyph is
  a third-party export (Noun Project id in the symbol title).
- **Sizes:** drop 18×24 (corner) and 24×22 (loader, landscape) /
  30×30 (portrait); menu 18×18; reel 15×17; sound 24×16; loading ring
  20×20; close 18×18 (spec); arrow 14×10 (spec).
- **Inventory for the build** (write these symbols; all paths are
  simple geometry written for this spec, never traced):

| Symbol id | viewBox | Build path / shapes |
| --- | --- | --- |
| `icon-drop` | `0 0 36.21 50` | `<path d="M18.105 0C18.105 0 0 22.4 0 33.2a18.105 16.8 0 0 0 36.21 0C36.21 22.4 18.105 0 18.105 0Z"/>` fill `currentColor` |
| `icon-menu` | `0 0 18 18` | three `<rect>` 18×1.4 at y = 3, 8.3, 13.6, fill `currentColor` |
| `icon-play` | `0 0 15 17` | `<path d="M0 0v17l15-8.5Z"/>` fill `currentColor` |
| `icon-close` | `0 0 18 18` | `<path d="M1.5 1.5l15 15M16.5 1.5l-15 15"/>` stroke `currentColor`, width 1.4, fill none, linecap square |
| `icon-arrow` | `0 0 14 10` | `<path d="M0 5h12M8 1l4 4-4 4"/>` stroke 1.2, fill none, linecap square |
| `icon-loading-ring` | `0 0 20 20` | `<circle cx="10" cy="10" r="8.5"/>` stroke 1, fill none, `stroke-dasharray: 40 14` |
| `icon-fullscreen` | `0 0 18 18` | `<path d="M1 6V1h5M12 1h5v5M17 12v5h-5M6 17H1v-5"/>` stroke 1.2, fill none |

The sound control is not a symbol: it is four `<i>` bars (see
Components → Audio ticks). Social glyphs (`icon-fb-logo`,
`icon-twitter-logo`) and `icon-ipad`, `icon-rotate` are not needed.

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --bg-base: #000000;
  --bg-canvas: #141214;
  --bg-shard-1: #171719;
  --bg-shard-2: #1A191B;
  --bg-shard-3: #1C1A1C;
  --bg-shard-4: #1E1C20;
  --bg-oldie: #121212;
  --bg-overlay: rgba(0, 0, 0, 0.88);           /* spec */
  --text-primary: #FFFFFF;
  --text-secondary: #E3E3E3;
  --text-muted: #717171;                       /* decorative only */
  --text-muted-2: #A8A8A8;
  --text-muted-3: #898989;
  --accent: #FFDA93;
  --accent-hover: #FFE7B8;                     /* spec */
  --loader-track: #282828;
  --loader-fill: #FFFFFF;
  --divider: #FFFFFF;
  --divider-soft: rgba(255, 255, 255, 0.2);
  --underline-idle: rgba(255, 255, 255, 0);
  --underline-hover: #FFFFFF;
  --art-1: #2A2630;                            /* spec, generated art */
  --art-2: #0D0B0D;                            /* spec */
  --art-3: #3A3440;                            /* spec */
  --art-4: #5C5148;                            /* spec */

  /* ---------- type ---------- */
  --font-sans: "Work Sans", Arial, Helvetica, sans-serif;
  --fw-extralight: 200;
  --fw-book: 400;
  --fw-medium: 500;
  --fs-tagline: clamp(1.75rem, 1.2rem + 2.2vw, 2.7rem);
  --fs-loader: clamp(2.5rem, 1.5rem + 3vw, 3.65625rem);
  --fs-project-title: clamp(2rem, 1.4rem + 2.4vw, 3.5rem);
  --fs-body: 16px;
  --fs-counter: 17px;
  --fs-label: 15px;
  --fs-reel-label: 14px;
  --fs-menu: 11px;
  --fs-msg: 10px;
  --fs-meta: 10px;
  --lh-tight: 1;
  --lh-label: 1.4;
  --lh-menu: 2;
  --lh-body: 1.6;
  --tr-caps: 0.1em;
  --tr-loader: -0.02em;
  --tr-msg: 0.04em;

  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
  --space-32: 128px;
  --edge-x: 23px;
  --edge-top: 20px;
  --edge-top-drop: 15px;
  --edge-bottom: 21px;
  --bar-bottom: 80px;
  --bar-width: 250px;
  --hit-size: 200px;
  --label-shift: 22px;
  --close-right: 65px;
  --project-max: 880px;                        /* spec */

  /* ---------- radius, shadow, border ---------- */
  --radius-round: 50%;
  --radius-sm: 3px;
  --shadow-soft: rgba(0, 0, 0, 0.2) 0 2px 4px 1px;
  --hairline: 1px solid var(--divider);
  --hairline-soft: 1px solid var(--divider-soft);
  --focus-ring: 2px solid var(--accent);       /* spec */
  --focus-offset: 4px;                         /* spec */

  /* ---------- motion ---------- */
  --ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
  --ease-out: cubic-bezier(0, 0, 0.58, 1);
  --ease-ring: cubic-bezier(0.46, 0.03, 0.52, 0.96);
  --ease-drop: cubic-bezier(0.55, 0, 0.9, 0.4);        /* spec, gravity-like */
  --dur-fast: 200ms;
  --dur-bg: 300ms;
  --dur-overlay: 600ms;                                /* spec */
  --dur-slow: 800ms;
  --dur-ring: 1500ms;
  --dur-drop: 1500ms;
  --dur-scene: 900ms;                                  /* spec */
  --stagger-menu: 40ms;                                /* spec */

  /* ---------- layers ---------- */
  --z-canvas: 0;
  --z-grain: 1;
  --z-stage-ui: 5;
  --z-project: 100;
  --z-discover: 1000;
  --z-reel: 1500;
  --z-bar: 2000;
  --z-shell: 2500;
  --z-loader: 9000;
  --z-skip: 9500;
  --z-oldie: 10000;

  /* breakpoints (desktop-first; use literally in @media):
     xl     (min-width: 1921px)   observed
     tablet (max-width: 1024px)   spec
     mobile (max-width: 640px)    spec
     short  (max-height: 520px)   spec, landscape phones */
}
```

---

## Layout & Grid

- **Max content width:** none for the stage (full-bleed, every control
  is positioned against the viewport edges). Project overlay content
  column: `max-width: var(--project-max)` (880 px, spec), centred.
- **Page gutter:** `--edge-x` 23 px at every breakpoint (observed on
  all corner controls; kept on mobile).
- **Grid:** no column grid. The stage is a positioned composition:
  - `html, body { height: 100%; overflow: hidden; }` in the home state.
  - `#home` is `position: fixed; inset: 0; display: grid;
    place-items: center;` — the tag line sits in the single cell.
  - Corner controls: `position: fixed` with the offsets in Components.
  - Interactive bar: `position: fixed; left: 50%; bottom: var(--bar-bottom);
    width: var(--bar-width); margin-left: -125px;` (observed).
  - Project overlay content: one column; meta row is
    `grid-template-columns: repeat(4, minmax(0, 1fr))` desktop,
    `repeat(2, minmax(0, 1fr))` ≤ 640 px (spec).
- **Breakpoints:** desktop-first (the original ships a desktop build and
  a separate mobile build; only one media query is in the desktop CSS).
  The build MUST be desktop-first with `max-width` queries.

| Name | Media query | Source |
| --- | --- | --- |
| XL | `@media only screen and (min-width: 1921px)` | observed (6 uses, asset scale-up) |
| Desktop | default (no query) | — |
| Tablet | `@media (max-width: 1024px)` | (spec) |
| Mobile | `@media (max-width: 640px)` | (spec) |
| Short | `@media (max-height: 520px)` | (spec) |

- **Vertical rhythm:** none in the page sense; the stage has three
  vertical anchors: top controls at 15–20 px, tag line centred at 50 %,
  bar at `bottom: 80px`, bottom controls at 21 px.

Page flow, top to bottom in DOM order: skip link → sprite → `#stage`
canvas + `.grain` → `#loader` → `header.shell` (four controls) →
`main#home` (tag line, awards, interactive bar) → `#discover` overlay →
`#reel` overlay → `#project` overlay → `#nowebgl` note → `#scene-status`
live region. Only `main#home` is visible at rest; overlays are `hidden`
until opened.

---

## Page Blueprint

### 1. Skip link (`a.skip-link`)

- **Purpose:** keyboard users jump straight to the tag line / bar.
- **Box:** `position: fixed; left: var(--space-4); top: var(--space-4);
  z-index: var(--z-skip); transform: translateY(-200%);` until
  `:focus-visible`, then `translateY(0)`.
- **Contents:** `<a class="skip-link" href="#home">` — copy
  `a11y.skip`. Background `--accent`, text `#000000`, 12 px Work Sans
  500 uppercase, tracking `--tr-caps`, padding `8px 12px`, radius
  `--radius-sm`, `box-shadow: var(--shadow-soft)`.
- **Motion:** `transform var(--dur-fast) var(--ease-out-quart)`.
- **Responsive:** unchanged.

### 2. Icon sprite (`svg.spritemapSVG`)

- **Purpose:** holds the seven `<symbol>`s from Iconography.
- **Box:** `position: absolute; width: 0; height: 0; overflow: hidden;`
  with `aria-hidden="true"` and `focusable="false"`.
- **Contents:** the symbols, each with a `<title>` (copy keys
  `icon.*`).

### 3. Stage (`canvas#stage.background__shards` + `div.grain`)

- **Purpose:** the always-on 3D shard field behind everything.
- **Box:** canvas `position: fixed; inset: 0; width: 100vw;
  height: 100svh; display: block; z-index: var(--z-canvas);
  background: var(--bg-canvas);`.
- **Fallback background** (when WebGL or Three.js is missing; class
  `html.no-webgl`): canvas `display: none`, `body` gets
  `background: radial-gradient(120% 80% at 50% 60%, #1E1C20 0%,
  #141214 55%, #000000 100%);`.
- **Grain:** `div.grain` `position: fixed; inset: -50%; z-index:
  var(--z-grain); pointer-events: none; opacity: 0.06;` with the SVG
  noise background from the Substitution plan; animated with
  `@keyframes grain` (1 s, `steps(8)`, infinite); stands in for the
  original FilmShader / NoiseShader grain.
- **Motion:** "Shard scene" behavior (ambient rotation, pointer
  parallax, scene morphs, drop + ripple).
- **Responsive:** renderer pixel ratio `Math.min(devicePixelRatio, 2)`;
  ≤ 640 px shard count 28 instead of 48 (spec).

### 4. Loader (`div#loader.loader`)

- **Purpose:** first-paint preloader; mirrors the original's drop icon
  + percent + 1 px progress bar.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader);
  background: var(--bg-base); display: grid; place-items: center;
  align-content: center; gap: 24px;`.
- **Contents (in order):**
  1. `svg.loader__drop` (`<use href="#icon-drop">`), 24 × 33 px
     (drop aspect 36.21 : 50), fill `--text-primary`, starts
     `opacity: 0`.
  2. `p.interactive_loading` — role Display — loader percent,
     `--text-primary`, centred; `span.loader__num` shows `00` → `100`;
     `span.loader__unit` shows `%` at `font-size: 0.4em`,
     `vertical-align: top` (spec).
  3. `div.loader__bar` — `position: absolute; left: 0; right: 0;
     bottom: 0; height: 1px;` with `span.bar-background` (full width,
     `--loader-track`) and `span.bar-progress` (`--loader-fill`,
     `position: absolute; inset: 0; transform-origin: 0 50%;
     transform: scaleX(0)`).
- **Motion:** "Preloader" behavior; exit = `opacity 1 → 0`,
  `--dur-slow`, `--ease-out`, then `hidden`.
- **Responsive:** percent size follows `--fs-loader` (40 px at 375).

### 5. Shell controls (`header.shell`)

- **Purpose:** the four corner controls; the site's whole navigation.
- **Box:** `header.shell` is `position: fixed; inset: 0;
  pointer-events: none; z-index: var(--z-shell);`; each child button
  gets `pointer-events: auto`.
- **Contents (DOM order = tab order):**

| # | Element | Position | Icon box | Label key | Label side | Label visible at rest |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `button.shell__button.shell__button--drop` | `left: 23px; top: 15px` | 18 × 24 (`#icon-drop`) | `shell.drop` | right of icon | no |
| 2 | `button.shell__button.shell__button--menu` | `right: 23px; top: 20px` | 18 × 18 (`#icon-menu`) | `shell.menu` | left of icon | no |
| 3 | `button.shell__button.shell__button--reel` | `left: 23px; bottom: 21px` | 15 × 17 (`#icon-play`) | `shell.reel` | right of icon | yes |
| 4 | `button.shell__button.shell__button--sound` | `right: 23px; bottom: 21px` | 24 × 16 (4 bars) | `shell.sound` | left of icon | no |

- Each button: see Components → Shell control.
- **Decoration:** none (no fill, border or shadow).
- **Motion:** label slide-in (hover / focus), hit-area pulse on press
  (`@keyframes hitPulse`), sound bars `@keyframes tick` when audio on.
- **Responsive:** positions unchanged at every width. ≤ 640 px the hit
  area shrinks to 96 px (spec) so the four areas never overlap on a
  320 × 568 screen; the reel label stays visible.
  Touch: labels of drop / menu / sound show on `:focus-visible` and
  while the control's overlay is open; no hover dependence.

### 6. Home (`main#home`)

- **Purpose:** the resting stage content.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-stage-ui);
  display: grid; place-items: center; pointer-events: none;`
  (children that are interactive set `pointer-events: auto`).
  `tabindex="-1"` so the skip link can focus it.

#### 6a. Tag line (`h1.js-tagLine`)

- Two lines: `span.tagline__line` ×2 separated by `<br>`; copy
  `home.tagline.1`, `home.tagline.2`.
- Role Display — tag line; `--text-primary`; `text-align: center`;
  `max-width: 90vw`; `margin: 0`.
- Centred both axes in the viewport (grid cell), optical offset
  `transform: translateY(-2vh)` (spec) so it clears the bar.
- **Motion:** `@keyframes taglineIn` on load complete (opacity 0 → 1,
  rising 12 px, 1200 ms `--ease-out-quart`, delay 200 ms); fades to 0
  (300 ms) whenever an overlay opens.

#### 6b. Award tally (`aside.awards`)

- **Status:** (spec). v1 notes an award count ticker on the right in
  its overview and lists 7 award totals in `projects.json`; its exact
  styling was not captured, so this layout is specified here.
- **Box:** `position: fixed; right: var(--edge-x); top: 50%;
  transform: translateY(-50%); text-align: right; z-index:
  var(--z-stage-ui); pointer-events: none;`
- **Contents:** `ul.awards__list` (`list-style: none; margin: 0;
  padding: 0; display: grid; gap: var(--space-4);`) of 7
  `li.awards__row`; each row: `span.awards__count` (Counter role,
  `--text-primary`, 17 px, `tabular-nums`, `display: block;
  overflow: hidden; height: 17px;` with inner `span.count__digits`
  `display: inline-block`) above `span.awards__label` (Meta label role,
  `--text-muted-3`, 10 px, uppercase, `display: block;
  margin-top: 4px`). Copy keys `awards.1…7`.
- **Motion:** "Award tally" behavior — digits slide from
  `translateY(24px)` to 0 (observed counter motion), stagger 80 ms,
  after the tag line intro.
- **Responsive:** ≤ 1024 px hidden (`display: none`) (spec), because it
  collides with the centred tag line on narrow screens.

#### 6c. Interactive bar (`div.interactive_bar`)

- **Box:** `position: fixed; left: 50%; bottom: var(--bar-bottom);
  width: var(--bar-width); height: 1px; margin-left: -125px;
  z-index: var(--z-bar); pointer-events: none;` (observed); the hit
  button inside sets `pointer-events: auto`.
- **Contents:**
  1. `button.interactive_bar_hit` — transparent, `position: absolute;
     left: 0; top: -20px; width: 100%; height: 41px; background: none;
     border: 0; cursor: pointer;` (spec hit strip), `aria-label` from
     `bar.aria`.
  2. `span.interactive_bar_line` — `position: absolute; inset: 0;`
     250 × 1 px, background `--divider`.
  3. `span.interactive_bar_circle` — 14 × 14 px ring (spec size; the
     original draws it on an 80 px canvas with `margin: -40px 0 0
     -40px`), `position: absolute; top: 0; margin: -7px 0 0 -7px;
     border: 1px solid var(--divider); border-radius:
     var(--radius-round); background: var(--bg-base);` placed at
     `left: X%` where X = `scene / 4 × 100` (0, 25, 50, 75, 100).
  4. `span.interactive_bar_counter` — `position: absolute; left: 0;
     right: 0; bottom: 17px; display: flex; justify-content: center;
     align-items: center; gap: 8px;`: `span.counter__current`
     (`--accent`) + `i.counter__divider` (1 × 12 px `--divider-soft`)
     + `span.counter__total` (`--text-primary`); Counter role 17 px;
     each number in a 17 px-tall `overflow: hidden` box; copy
     `bar.total`.
  5. `p.interactive_bar_msg` — `position: absolute; left: -40px;
     right: -40px; top: 15px; margin: 0; text-align: center;`,
     Helper role, `--text-muted-3` (build; original `#717171`),
     copy `bar.msg`.
- **Motion:** circle `left` transition `--dur-scene`
  `--ease-out-quart`; counter digit slide (`translateY(24px)` → 0,
  observed); scene morph in the canvas.
- **Responsive:** ≤ 640 px `--bar-width` becomes 200 px and
  `margin-left: -100px`; `--bar-bottom` 72 px. Short (≤ 520 px high):
  `--bar-bottom` 56 px and the helper message hides.

### 7. Discover overlay (`section#discover.work-menu`)

- **Purpose:** the category menu opened by the top-right control.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-discover);
  background: var(--bg-overlay); display: flex; flex-direction: column;
  align-items: center; justify-content: center; opacity: 0;
  transition: opacity var(--dur-overlay) var(--ease-out);` (centred
  column is observed; scrim is spec). `hidden` until open;
  `.is-open` sets `opacity: 1`. `role="dialog"`, `aria-modal="true"`,
  `aria-labelledby="discover-title"`.
- **Contents:**
  1. `h2#discover-title.sr-only` — copy `discover.title`.
  2. `ul.work__menu-list` (`list-style: none; margin: 0; padding: 0;
     text-align: center;`) — 10 `li`, each
     `a.work__menu-list-btn[href="#project"]` with
     `span.work__menu-label` + `span.underline.underline--fade` +
     `span.underline.underline--animate`. First item copy
     `discover.all`, then `discover.cat.1…9`. Menu item role,
     `--text-primary`, `display: inline-block; position: relative;
     padding: 0 4px; text-decoration: none;`.
- **Decoration:** underline wipe on hover/focus (Components).
- **Motion:** overlay fade `opacity 0 → 1` over `--dur-overlay`;
  items stagger in (`@keyframes menuItemIn`, 40 ms apart).
- **Responsive:** on ≤ 640 px the menu item size stays 11 px but
  line-height grows to 2.6 (spec, 28.6 px tap height).

### 8. Showreel overlay (`section#reel.reel-page`)

- **Purpose:** stand-in for the full-screen showreel player.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-reel);
  background: var(--bg-base); display: grid; place-items: center;
  opacity: 0; transition: opacity var(--dur-overlay) var(--ease-out);`
  `hidden` until open; `role="dialog"`, `aria-modal="true"`,
  `aria-label` from `reel.aria`.
- **Contents:**
  1. `div.reel__screen` — `width: min(80vw, 142svh * 0.8)`,
     `aspect-ratio: 16 / 9`, background = reel screen recipe
     (Substitution plan), `position: relative; overflow: hidden;
     display: grid; place-items: center;`.
  2. Inside it: `button.reel__play` centred — 72 × 72 px ring
     (`border: var(--hairline)`, radius `--radius-round`, background
     none, `display: grid; place-items: center;`) with `#icon-play`
     15 × 17 px (`margin-left: 4px` optical), and directly under the
     ring `span.reel__label` (Reel play label role, uppercase,
     `position: absolute; top: calc(100% + 16px); left: 50%;
     transform: translateX(-50%); white-space: nowrap;`, copy
     `reel.play` / `reel.pause`).
  3. `div.reel__hud` at the screen's bottom edge: `position: absolute;
     left: 16px; right: 16px; bottom: 16px; display: flex;
     align-items: center; gap: 16px;` — `span.reel__time` (12 px Work
     Sans 400 `tabular-nums`, `--text-secondary`, copy `reel.time`),
     `span.reel__progress` (`flex: 1; height: 1px; background:
     var(--divider-soft); position: relative;` with inner `i`
     `position: absolute; inset: 0; background: var(--divider);
     transform-origin: 0 50%; transform: scaleX(0)`), `#icon-fullscreen`
     18 × 18 (decorative).
  4. `button.close-control` — see Components → Close control; copy
     `reel.close`.
- **Motion:** "Showreel" behavior; the screen's gradient drifts
  (`@keyframes reelDrift`) only while "playing".
- **Responsive:** ≤ 640 px `div.reel__screen` width `100vw`, no side
  inset.

### 9. Project overlay (`section#project.project-page`)

- **Purpose:** one case-study page (the state the Drop control and the
  Discover items lead to).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-project);
  background: var(--bg-base); overflow-y: auto; overflow-x: clip;
  overscroll-behavior: contain; opacity: 0; transition: opacity
  var(--dur-overlay) var(--ease-out);` (observed `.rootNode` is fixed
  100 % × 100 %, scrolls inside). `hidden` until open;
  `role="dialog"`, `aria-modal="true"`,
  `aria-labelledby="project-title"`.
- **Contents** (inside `article.project`, `max-width:
  var(--project-max)`, `margin: 0 auto`, padding
  `120px 23px 160px`):
  1. `div.project__poster` — `aspect-ratio: 16 / 9`, poster recipe,
     `display: grid; place-items: center;`; the drop glyph 96 × 133 px
     in `--text-primary` at 0.9 opacity.
  2. `dl.project__meta` — `display: grid; grid-template-columns:
     repeat(4, minmax(0, 1fr)); gap: var(--space-6); margin: 48px 0;
     padding-top: var(--space-4); border-top: var(--hairline-soft);`
     4 `div` cells (client, year, role, platforms): `dt` Meta label
     role `--text-muted-3`, `margin-bottom: 6px`; `dd` 15 px Work Sans
     400 `--text-secondary`, `margin: 0`.
  3. `h2#project-title` — H2 project title role, `--text-primary`,
     `text-align: left`, `max-width: 18ch`, `margin: 0`,
     `tabindex="-1"`, copy `project.title`.
  4. `p.project__text` — Body role, `--text-secondary`,
     `max-width: 62ch`, `margin: 24px 0 0`; copy `project.body.1`.
  5. `div.project__gallery` — `display: grid; grid-template-columns:
     2fr 1fr; grid-template-rows: auto auto; gap: var(--space-3);
     margin: 64px 0;` 3 `span.tile`: tile 1 `grid-row: 1 / 3;
     aspect-ratio: 4 / 5`; tiles 2 and 3 `aspect-ratio: 4 / 3`;
     radius `--radius-sm`; recipes in Substitution plan.
  6. `p.project__text` — copy `project.body.2`, same style as 4.
  7. `a.project__link[href="#"]` — `display: inline-flex;
     align-items: center; gap: 12px; margin-top: 48px; position:
     relative;` 15 px Work Sans 500 `--text-primary`, `#icon-arrow`
     14 × 10 after the text, copy `project.link`; underline wipe like
     the menu (two `span.underline`).
  8. `button.close-control` (fixed, see Components), copy
     `project.close`.
- **Motion:** overlay fade-in `--dur-overlay`; poster scales
  `1.04 → 1` over 1200 ms `--ease-out-quart` (spec); blocks 2–7 carry
  `.reveal` and run `riseIn` when they enter the overlay viewport.
- **Responsive:** ≤ 640 px padding `96px 23px 140px`; meta grid
  2 columns; gallery becomes one column (all tiles `grid-row: auto;
  aspect-ratio: 4 / 3`).

### 10. No-WebGL note (`p#nowebgl`)

- **Purpose:** replaces the original `#oldie_message` panel; shown only
  when `html.no-webgl`.
- **Box:** `position: fixed; left: 50%; top: var(--space-6);
  transform: translateX(-50%); z-index: var(--z-oldie);
  background: var(--bg-oldie); padding: 8px 12px; margin: 0;` 12 px
  Work Sans 400 `--text-muted-2`; copy `fallback.nowebgl`. `hidden`
  otherwise.
- **Responsive:** `max-width: calc(100vw - 2 * var(--edge-x))`,
  `text-align: center`; it sits between the two top controls.

### 11. Scene status (`p#scene-status.sr-only`)

- Visually hidden live region, `aria-live="polite"`, empty at load;
  receives `scene.{n}` after each bar change.

### DOM skeleton

```html
<body class="is-loading">
  <a class="skip-link" href="#home"></a>
  <svg class="spritemapSVG" aria-hidden="true" focusable="false">
    <symbol id="icon-drop"/> <symbol id="icon-menu"/> <symbol id="icon-play"/>
    <symbol id="icon-close"/> <symbol id="icon-arrow"/>
    <symbol id="icon-loading-ring"/> <symbol id="icon-fullscreen"/>
  </svg>
  <canvas id="stage" class="background__shards" aria-hidden="true"></canvas>
  <div class="grain" aria-hidden="true"></div>
  <div id="loader" class="loader" role="status" aria-live="polite">
    <svg class="loader__drop" aria-hidden="true"><use href="#icon-drop"/></svg>
    <p class="interactive_loading"><span class="loader__num"></span><span class="loader__unit"></span></p>
    <div class="loader__bar"><span class="bar-background"></span><span class="bar-progress"></span></div>
  </div>
  <header class="shell">
    <nav class="shell__nav" aria-label="">
      <button class="shell__button shell__button--drop" type="button" aria-label="">
        <span class="button__icon-wrap">
          <span class="button__hitarea" aria-hidden="true"></span>
          <svg class="button__icon" aria-hidden="true"><use href="#icon-drop"/></svg>
        </span>
        <span class="button__text"></span>
      </button>
      <button class="shell__button shell__button--menu" type="button" aria-expanded="false" aria-controls="discover"></button>
      <button class="shell__button shell__button--reel" type="button" aria-controls="reel"></button>
      <button class="shell__button shell__button--sound" type="button" aria-pressed="false">
        <span class="button__icon-wrap">
          <span class="button__hitarea" aria-hidden="true"></span>
          <span class="button__icon audio-ticks" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </span>
        <span class="button__text"></span>
      </button>
    </nav>
  </header>
  <main id="home" tabindex="-1">
    <h1 class="js-tagLine"><span class="tagline__line"></span><br><span class="tagline__line"></span></h1>
    <aside class="awards" aria-label="">
      <ul class="awards__list">
        <li class="awards__row"><span class="awards__count"><span class="count__digits"></span></span><span class="awards__label"></span></li>
        <!-- ×7 -->
      </ul>
    </aside>
    <div class="interactive_bar">
      <button class="interactive_bar_hit" type="button" aria-label=""></button>
      <span class="interactive_bar_line" aria-hidden="true"></span>
      <span class="interactive_bar_circle" aria-hidden="true"></span>
      <span class="interactive_bar_counter" aria-hidden="true"><span class="counter__current"></span><i class="counter__divider"></i><span class="counter__total"></span></span>
      <p class="interactive_bar_msg"></p>
    </div>
  </main>
  <section id="discover" class="work-menu" role="dialog" aria-modal="true" aria-labelledby="discover-title" hidden>
    <h2 id="discover-title" class="sr-only"></h2>
    <ul class="work__menu-list">
      <li><a class="work__menu-list-btn" href="#project"><span class="work__menu-label"></span><span class="underline underline--fade" aria-hidden="true"></span><span class="underline underline--animate" aria-hidden="true"></span></a></li>
      <!-- ×10 -->
    </ul>
  </section>
  <section id="reel" class="reel-page" role="dialog" aria-modal="true" aria-label="" hidden>
    <div class="reel__screen">
      <button class="reel__play" type="button" aria-pressed="false"><svg aria-hidden="true"><use href="#icon-play"/></svg><span class="reel__label"></span></button>
      <div class="reel__hud"><span class="reel__time"></span><span class="reel__progress"><i></i></span><svg aria-hidden="true"><use href="#icon-fullscreen"/></svg></div>
    </div>
    <button class="close-control" type="button"><span class="button__text"></span><span class="button__divider" aria-hidden="true"></span></button>
  </section>
  <section id="project" class="project-page" role="dialog" aria-modal="true" aria-labelledby="project-title" hidden>
    <article class="project">
      <div class="project__poster" aria-hidden="true"><svg><use href="#icon-drop"/></svg></div>
      <dl class="project__meta reveal"><div><dt></dt><dd></dd></div><!-- ×4 --></dl>
      <h2 id="project-title" class="reveal" tabindex="-1"></h2>
      <p class="project__text reveal"></p>
      <div class="project__gallery reveal" aria-hidden="true"><span class="tile tile--1"></span><span class="tile tile--2"></span><span class="tile tile--3"></span></div>
      <p class="project__text reveal"></p>
      <a class="project__link reveal" href="#"><span></span><svg aria-hidden="true"><use href="#icon-arrow"/></svg><span class="underline underline--fade" aria-hidden="true"></span><span class="underline underline--animate" aria-hidden="true"></span></a>
    </article>
    <button class="close-control" type="button"><span class="button__text"></span><span class="button__divider" aria-hidden="true"></span></button>
  </section>
  <p id="nowebgl" hidden></p>
  <p id="scene-status" class="sr-only" aria-live="polite"></p>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="../../js/resn/script.js" defer></script>
</body>
```

---

## Components

### Shell control (`.shell__button`)

- **Purpose:** the four corner controls. One component, four variants.
- **Anatomy:**
  - `button.shell__button.shell__button--{drop|menu|reel|sound}` —
    `position: fixed; display: flex; align-items: center; gap: 12px;
    background: none; border: 0; padding: 0; color:
    var(--text-primary); cursor: pointer; font: inherit;`. Right-side
    variants (menu, sound) use `flex-direction: row-reverse`.
  - `span.button__icon-wrap` — `position: relative; display: block;`
    sized to the icon.
  - `span.button__hitarea` — `position: absolute; width:
    var(--hit-size); height: var(--hit-size); left: 50%; top: 50%;
    margin: -100px 0 0 -100px; border-radius: var(--radius-round);`
    transparent; centred on the icon. It extends the clickable area
    because it is a child of the button.
  - `svg.button__icon` / `span.button__icon` — sizes per variant
    (Page Blueprint §5), `fill: currentColor; display: block;
    position: relative;`.
  - `span.button__text` — Button label role, `--text-secondary`,
    `white-space: nowrap`; the 12 px `gap` separates it from the icon
    (spec; observed padding `0 23px 0 0`).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | label `opacity: 0` (reel: 1) | none | label `translateX(-22px)` (left variants) / `translateX(22px)` (right variants); reel label `translateX(0)` | — |
| Hover | none | label `opacity: 1`, `--text-primary` | none | label `translateX(0)`; icon `scale(1.08)` (spec) | label `transform 200ms var(--ease-out-quart), opacity 200ms var(--ease-in-out)` |
| Focus-visible | none | as Hover | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` on the button (spec) | as Hover | as Hover |
| Active / pressed | none | label `--text-primary` | none | icon `scale(0.9)`; hit area plays `hitPulse` | `transform 120ms var(--ease-out-quart)` (spec) |
| Current (its overlay open) | none | label visible, `--accent` | none | label `translateX(0)` | 200 ms |

- **Markup (left variant):**

```html
<button class="shell__button shell__button--drop" type="button" aria-label="Drop">
  <span class="button__icon-wrap">
    <span class="button__hitarea" aria-hidden="true"></span>
    <svg class="button__icon" width="18" height="24" aria-hidden="true"><use href="#icon-drop"/></svg>
  </span>
  <span class="button__text" aria-hidden="true">Drop</span>
</button>
```

The `aria-label` text equals the visible label key (`shell.*`) so the
name is announced even while the label is `opacity: 0`; the visible
label span is `aria-hidden` to avoid a double read. Labels use
`opacity`, never `visibility: hidden` (the original hides some labels
with `visibility`, which removes them from the accessibility tree).

### Audio ticks (`span.audio-ticks`)

- **Anatomy:** 24 × 16 px flex row, `display: flex; align-items:
  flex-end; gap: 4px`; four `i` bars `width: 3px; background:
  currentColor; transform-origin: 50% 100%;` heights 6, 12, 9, 16 px
  (spec, a rising equaliser silhouette).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (muted) | bars `--text-primary` at `opacity: 0.45` | label `shell.sound` | none | bars `scaleY(0.35)` | `transform 300ms var(--ease-out-quart)` |
| Hover | bars `opacity: 1` | label visible | none | bars `scaleY(0.6)` | 200 ms |
| Focus-visible | as Hover | as Hover | focus ring on the button | as Hover | 200 ms |
| Active (playing, `aria-pressed="true"`) | bars `opacity: 1` | label `shell.soundOn` | none | `@keyframes tick` per bar, delays 0 / 120 / 240 / 360 ms | infinite alternate |
| Disabled (no Web Audio) | bars `opacity: 0.25` | label `shell.soundNa` | none | `scaleY(0.35)` | none |

### Interactive bar (`.interactive_bar`)

- **Anatomy:** see Page Blueprint §6c. Sizes: line 250 × 1, ring
  14 × 14, hit strip 250 × 41, counter 17 px, message 10 px.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | line `--divider` | msg `--text-muted-3` | ring 1 px `--divider` | ring at scene position | — |
| Hover (hit strip) | line `--divider` | msg `--text-secondary` | ring `border-color: var(--accent)` | ring `scale(1.35)` | `transform 200ms var(--ease-out-quart), border-color 200ms var(--ease-in-out)` |
| Focus-visible | as Hover | as Hover | `outline: var(--focus-ring)` on `.interactive_bar_hit`, offset 2px | as Hover | 200 ms |
| Active / pressed | line flashes `opacity 0.4 → 1` | — | ring `--accent` | ring `scale(0.8)`, then moves to next position | `left var(--dur-scene) var(--ease-out-quart)` |
| Busy (scene morphing) | — | — | — | clicks ignored for `--dur-scene` | `aria-busy="true"` on `.interactive_bar` |

### Menu item (`.work__menu-list-btn`)

- **Anatomy:** `a` → `span.work__menu-label` + two underline spans.
  Both underlines: `position: absolute; left: 4px; right: 4px;
  bottom: 3px; height: 1px;`. `underline--fade` background
  `--divider-soft`, `opacity: 0`; `underline--animate` background
  `--underline-hover`, `transform-origin: 0 50%; transform: scaleX(0)`.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | animate `scaleX(0)` | — |
| Hover | none | `--text-primary` | fade underline `opacity: 1` | animate `scaleX(1)` growing from the left | `transform 400ms var(--ease-out-quart)` (spec), fade `opacity 200ms var(--ease-in-out)` |
| Focus-visible | none | `--text-primary` | `outline: var(--focus-ring); outline-offset: 4px` | animate `scaleX(1)` | as Hover |
| Active / pressed | none | `--accent` | none | — | 100 ms |
| Current (first item, "all") | none | `--text-primary` | animate underline background `--accent`, `scaleX(1)` | — | — |

On mouseleave the animate underline collapses toward the right:
`transform-origin: 100% 50%` then `scaleX(0)`, 300 ms (spec; mimics the
two-span stretch-from-left / exit-right effect). Implementation: the
default rule sets `transform-origin: 100% 50%`; `:hover` and
`:focus-visible` set `transform-origin: 0 50%`.

### Close control (`.close-control`)

- **Anatomy:** observed `.shell__button--project`: `position: fixed;
  right: 65px; top: 0; width: 180px; padding: 18px 0 84px;` with a
  label and a 1 px white vertical divider. Build:
  `button.close-control` (`position: fixed; right: var(--close-right);
  top: 0; width: 180px; padding: 18px 0 0; background: none; border: 0;
  color: var(--text-primary); cursor: pointer;
  z-index: calc(var(--z-shell) + 1);`) with `span.button__text`
  (Button label role, `--text-primary`, `display: block;
  text-align: center;`) and `span.button__divider` (`display: block;
  width: 1px; height: 40px; margin: 16px auto 0; background:
  var(--divider); transition: height 300ms var(--ease-out-quart);`).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | divider 40 px | — | — |
| Hover | none | `--text-primary` | divider grows to 64 px | — | `height 300ms var(--ease-out-quart)` |
| Focus-visible | none | `--text-primary` | `outline: var(--focus-ring)`, offset `--focus-offset`; divider 64 px | — | 200 ms |
| Active / pressed | none | `--accent` | divider 24 px | — | 120 ms |
| Disabled | n/a | — | — | — | — |

- ≤ 640 px: `right: var(--edge-x); width: auto; padding-top: 18px;`
  (spec). While any overlay is open the Discover control is hidden
  (`body.has-overlay .shell__button--menu { opacity: 0;
  pointer-events: none; }` except when `data-overlay="discover"`), so
  the top-right slot is free.

### Reel play button (`.reel__play`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | label `--text-primary` | ring 1 px `--divider` | — | — |
| Hover | `rgba(255, 255, 255, 0.08)` | `--text-primary` | ring 1 px `--accent` | ring `scale(1.06)` | 200 ms `--ease-out-quart` |
| Focus-visible | as Hover | as Hover | `outline: var(--focus-ring)`, offset 6 px | as Hover | 200 ms |
| Active / pressed | as Hover | `--accent` | ring `--accent` | `scale(0.96)` | 120 ms |
| Playing (`aria-pressed="true"`) | none | label `reel.pause` | ring fades to `opacity: 0` after 1500 ms without pointer movement | — | `opacity 300ms` |

### Award row (`.awards__row`)

- Static apart from the intro animation; not `aria-hidden` — the list
  is read as count then label.

### Skip link (`.skip-link`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--accent` | `#000000` | none | `translateY(-200%)` (off-screen) | — |
| Hover | `--accent-hover` | `#000000` | none | — | 200 ms |
| Focus-visible | `--accent` | `#000000` | `outline: 2px solid #FFFFFF`, offset 2px | `translateY(0)` | `transform 200ms var(--ease-out-quart)` |
| Active / pressed | `--accent` | `#000000` | — | — | — |
| Disabled / current | n/a | — | — | — | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| jQuery | 2.1.4 | header comment in `js/loader__f3584788.js` | plus Sizzle |
| Underscore | 1.8.3 | header comment in `js/loader__f3584788.js` | |
| Backbone | not pinned | `js/main_desktop_extended__11addd3c.js` defines `route/router` with `["backbone", "underscore"]` | Router, View, Model, Collection, Events |
| GSAP / TweenMax | no banner | `TweenMax`, `TweenLite`, `TimelineLite` in `main_desktop_extended` | drop/ripple, overlay transitions, menu reveals |
| THREE.js | r84 (`THREE.REVISION = "84"`) | `js/main_desktop_extended__11addd3c.js` | plus OBJLoader, EffectComposer, RenderPass, ShaderPass, BloomPass, BasicBlurShader, FXAAShader, FilmShader, MaskPass, CopyShader, ColorCorrectionShader, NoiseShader; `THREE.AudioLoader`, `THREE.AudioAnalyser` hooks |
| Modernizr | 2.5.3 | `js/modernizr-2.5.3.min__055a69b0.js` | drives `#oldie_message` and `js-` classes |
| Device.js | MIT, no version | bundled in `js/loader__f3584788.js` | phone / tablet / desktop / orientation |
| RequireJS | bundled | `js/require__4c3eee79.js` | `data-requiremodule="loader"`, `"text"` |
| text.js | bundled | `js/text__c72bea23.js` | RequireJS plugin for HTML/JSON templates |
| es6-shim | bundled | `js/es6-shim.min__161e83d8.js` | polyfills |
| video.js | default skin CSS | inline `<style class="vjs-styles-defaults">` | showreel player |
| LinkedIn Insight | live | `snap.licdn.com/li.lms-analytics/insight.min.js` | analytics (not in dump) |
| HubSpot | live | `js.hs-analytics.net/analytics/…`, `hubspot-web-interactives-embed.js`, `banner.js`, `pixels.js` | marketing / cookie banner |

Main bundle `main_desktop_extended.js` is 4.0 MB and embeds every page
module plus the THREE.js post-processing chain. Deploy path
`/20260607232410_1_0_8475ced/` = timestamp + build hash.

**Build allowances:**

| Library | Exact URL | Used for | If it fails to load |
| --- | --- | --- | --- |
| Three.js r128 | `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` | Shard scene, gem, ripples (stand-in for the r84 scene). r128 is used because it still ships the global `three.min.js` build on cdnjs. | Script sets `html.no-webgl`, shows `#nowebgl`, uses the CSS radial fallback; every overlay, control and the bar still work (the bar then only updates its ring, counter and live region). |

- MUST NOT load jQuery, Backbone, RequireJS, GSAP, video.js, Modernizr
  or any analytics. All UI animation is CSS transitions / keyframes
  plus `requestAnimationFrame`; audio is the Web Audio API (built in).
- Load order: Three.js `<script defer>` before `script.js` `<script
  defer>`; `script.js` checks `typeof window.THREE !== "undefined"`.
- No post-processing passes (no EffectComposer); bloom/grain are faked
  with the CSS `.grain` layer and the light settings.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `loadingRing` | `css/all__87c035b0.css` (inline) | 1500ms | `cubic-bezier(0.46, 0.03, 0.52, 0.96)` | infinite while loading (observed) |
| `hitPulse` | build `style.css` (spec) | 600ms | `var(--ease-out-quart)` | press on any shell control |
| `taglineIn` | build (spec) | 1200ms | `var(--ease-out-quart)` | `body.is-ready` |
| `digitIn` | build (spec; motion observed as GSAP) | 500ms | `var(--ease-out-quart)` | award tally / counter update |
| `menuItemIn` | build (spec) | 500ms | `var(--ease-out-quart)` | Discover open, stagger 40ms |
| `riseIn` | build (spec) | 700ms | `var(--ease-out-quart)` | project block enters viewport |
| `tick` | build (spec) | 900ms | `var(--ease-in-out)` | audio on, infinite alternate |
| `grain` | build (spec) | 1000ms | `steps(8)` | always (off under reduced motion) |
| `reelDrift` | build (spec) | 12000ms | `linear` | reel "playing", infinite alternate |

Observed CSS transitions (keep these exact values):

| Property | Duration | Easing |
| --- | --- | --- |
| `border-color` | 200ms | `ease-in-out` |
| `opacity` | 200ms | `ease-in-out` |
| `opacity` | 800ms (0.8s) | `ease-out` |
| `background-color` | 300ms | `ease-in-out` |
| `transform` | 200ms | `cubic-bezier(0.165, 0.84, 0.44, 1)` |
| `all` | 200ms | `cubic-bezier(0.165, 0.84, 0.44, 1)` (build: never `all`; list properties) |

Keyframe bodies:

```css
@keyframes loadingRing {            /* observed name/timing; body spec */
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes hitPulse {               /* spec */
  0%   { transform: scale(0.2); opacity: 0.35; background: rgba(255, 255, 255, 0.12); }
  100% { transform: scale(1);   opacity: 0;    background: rgba(255, 255, 255, 0); }
}
@keyframes taglineIn {              /* spec */
  0%   { opacity: 0; transform: translateY(calc(-2vh + 12px)); }
  100% { opacity: 1; transform: translateY(-2vh); }
}
@keyframes digitIn {                /* spec; observed GSAP matrix(…, 0, 24) -> 0 */
  0%   { transform: translateY(24px); opacity: 0; }
  100% { transform: translateY(0);    opacity: 1; }
}
@keyframes menuItemIn {             /* spec */
  0%   { transform: translateY(14px); opacity: 0; }
  100% { transform: translateY(0);    opacity: 1; }
}
@keyframes riseIn {                 /* spec */
  0%   { transform: translateY(32px); opacity: 0; }
  100% { transform: translateY(0);    opacity: 1; }
}
@keyframes tick {                   /* spec */
  0%   { transform: scaleY(0.35); }
  50%  { transform: scaleY(1); }
  100% { transform: scaleY(0.55); }
}
@keyframes grain {                  /* spec */
  0%    { transform: translate(0, 0); }
  12.5% { transform: translate(-5%, -10%); }
  25%   { transform: translate(-15%, 5%); }
  37.5% { transform: translate(7%, -25%); }
  50%   { transform: translate(-5%, 25%); }
  62.5% { transform: translate(-15%, 10%); }
  75%   { transform: translate(15%, 0%); }
  87.5% { transform: translate(0%, 15%); }
  100%  { transform: translate(3%, 35%); }
}
@keyframes reelDrift {              /* spec */
  0%   { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
```

The loading ring (`#icon-loading-ring`, 20 × 20, `loadingRing`
1500 ms `--ease-ring` infinite) appears only inside the reel screen for
the first 600 ms after Play ("buffering", spec). The preloader uses the
percent + bar, not the ring.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP TweenMax (observed) → CSS (build) | shell label slide | mouseenter / focus | `translate(±22, 0)` → 0, opacity 0 → 1 |
| GSAP (observed) → CSS (build) | interactive bar counter | scene change | digits from `matrix(1,0,0,1,0,24)` to identity |
| GSAP (observed) → CSS (build) | tag line fade | load | inline `opacity: 0.695913` caught mid-tween |
| GSAP (observed) → CSS (build) | Discover reveal | menu control click | `opacity 0` + `pointer-events: none` → 1, items stagger |
| GSAP (observed) → CSS (build) | underline wipe | hover on menu item | 0 → 100 % width |
| GSAP (observed) → rAF (build) | preloader bar | load | `.bar-progress` 0 → 100 % |
| THREE.js (observed) → Three r128 (build) | drop + ripple | Drop click | gem falls, ripple rings expand, project opens (~1.5 s) |
| THREE.js (observed) → Three r128 (build) | scene cycle | bar click | 5 scenes from `interactives.json` (observed); build: 5 layouts |
| THREE.js EffectComposer (observed) | bloom + film + FXAA + colour + noise | always | build: not rebuilt; CSS grain stand-in |
| rAF sprite player (observed) | `letters.json` word build-up | menu/page reveal | build: not rebuilt |

Build timelines (all (spec), times in ms from the trigger). Easing
names used in JS: `easeOutQuart(t) = 1 - Math.pow(1 - t, 4)`,
`easeInOutCubic(t) = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2`,
`easeInQuad(t) = t * t`, `gravity(t) = t * t * (1.2 - 0.2 * t)`.

**T1 · Intro (after preloader completes)**

| Start | Duration | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 800 | `#loader` | opacity 1 → 0 | `--ease-out` | — |
| 0 | 1600 | camera (Three) | `position.z` 18 → 12 | easeOutQuart | — |
| 200 | 1200 | `h1.js-tagLine` | `taglineIn` | `--ease-out-quart` | — |
| 600 | 400 | `.shell__button` | opacity 0 → 1 | `--ease-in-out` | 80 per button in DOM order |
| 900 | 500 | `.interactive_bar` | opacity 0 → 1 | `--ease-in-out` | — |
| 1100 | 500 | `.awards__row .count__digits` | `digitIn` | `--ease-out-quart` | 80 |
| 1400 | 200 | `.shell__button--reel .button__text` | opacity 0 → 1 | `--ease-in-out` | — |

**T2 · Drop (Drop control click) — 1500 ms, then overlay**

| Start | Duration | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 600 | `.shell__button--drop .button__hitarea` | `hitPulse` | `--ease-out-quart` | — |
| 0 | 300 | `h1.js-tagLine`, `.awards`, `.interactive_bar` | opacity 1 → 0 | `--ease-in-out` | — |
| 0 | 400 | gem mesh | `scale` 0 → 1, `position.y` 4.5 → 3.5 (visible = true) | easeOutQuart | — |
| 400 | 700 | gem mesh | `position.y` 3.5 → −1.2; `rotation.y` += π | gravity | — |
| 1100 | 1200 | ripple rings ×3 | `scale` 0.2 → 6, `opacity` 0.8 → 0 | easeOutQuart | 180 |
| 1100 | 400 | gem mesh | `scale` 1 → 0 (then visible = false) | easeInQuad | — |
| 1100 | 900 | shards | radial push: position × 1.15 then back to layout | easeOutQuart (out 300, back 600) | — |
| 1500 | 600 | `#project` | open (T4) | `--ease-out` | — |

**T3 · Scene change (bar click)**

| Start | Duration | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 200 | `.interactive_bar_line` | opacity 0.4 → 1 | `--ease-in-out` | — |
| 0 | 900 | `.interactive_bar_circle` | `left` old % → new % | `--ease-out-quart` | — |
| 0 | 900 | each shard | position / rotation / scale → layout target | easeInOutCubic | 8 × index, capped at 380 |
| 0 | 900 | `scene.fog.density` | → scene value | linear | — |
| 100 | 500 | `.counter__current` | `digitIn` with new number | `--ease-out-quart` | — |

**T4 · Overlay open / close (Discover, Reel, Project)**

| Start | Duration | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 300 | `#home` children | opacity 1 → 0 | `--ease-in-out` | — |
| 0 | 600 | overlay | opacity 0 → 1 (after removing `hidden`) | `--ease-out` | — |
| 150 | 500 | `.work__menu-list li` (Discover only) | `menuItemIn` | `--ease-out-quart` | 40 |
| 300 | 400 | `.close-control` | opacity 0 → 1, `translateY(-8px)` → 0 | `--ease-out-quart` | — |
| close 0 | 400 | overlay | opacity 1 → 0, then `hidden` | `--ease-in-out` | — |
| close 200 | 400 | `#home` children | opacity 0 → 1 | `--ease-in-out` | — |

### Page transitions

N/A as routes (one-page sample). State transitions (home ↔ discover,
home ↔ reel, home ↔ project, discover → project) use T4; Drop uses T2
then T4. The URL hash updates to `#discover`, `#reel`, `#project`
(spec) with `history.replaceState`, and loading the page with one of
those hashes opens that overlay after the intro.

---

## Behavior & State

### Global state

- `html.js` replaces `html.no-js` as the first line of `script.js`.
- `body.is-loading` → `body.is-ready` when the preloader ends.
- `body.has-overlay` + `body[data-overlay="discover|reel|project"]`
  while an overlay is open.
- JS object: `state = { scene: 0, sceneCount: 5, overlay: null,
  audioOn: false, busy: false, reduced: false, lastFocus: null,
  webgl: false }`.
- `state.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches`,
  updated on the query's `change` event.

### Preloader

- **Elements:** `#loader`, `.loader__num`, `.bar-progress`,
  `.loader__drop`.
- **State:** `shown` 0..1, `ready = { fonts: false, scene: false }`,
  `t0 = performance.now()`.
- **Events:** start on script run (scripts are `defer`);
  `document.fonts.ready.then` → `ready.fonts = true`; scene init end →
  `ready.scene = true` (also true when WebGL is unavailable).
- **Pseudo-code:**
  1. Fade in `.loader__drop` (opacity 0 → 1, 300 ms CSS transition).
  2. Each frame: `elapsed = now - t0`;
     `target = Math.min(1, elapsed / 1400)`; if not both ready,
     `target = Math.min(target, 0.7)`; `shown += (target - shown) *
     0.08`.
  3. Write `String(Math.round(shown * 100)).padStart(2, "0")` to
     `.loader__num`; set `.bar-progress` `transform: scaleX(shown)`.
  4. When `shown > 0.995` or `elapsed > 3000`: write `100`, wait
     200 ms, run T1, add `body.is-ready`, remove `body.is-loading`,
     set `#loader.hidden = true` after the 800 ms fade.
- **Edge cases:** reduced motion → no easing (jump to 100 once ready),
  no fade (hide instantly), T1 runs with durations of 1 ms. Hard cap
  3000 ms. No-JS: CSS `html.no-js #loader { display: none; }` and
  `html.no-js .shell__button { opacity: 1; }` so the static stage
  shows with the radial gradient (`html.no-js body` uses the same
  fallback background).

### Shell labels (hover / focus)

- **Elements:** `.shell__button`, `.button__text`.
- **State:** CSS only (`:hover`, `:focus-visible`, `.is-current`).
- **Events:** none in JS except `.is-current` toggled by the overlay
  controller.
- **Edge cases:** wrap hover rules in `@media (hover: hover)` so touch
  taps do not leave labels stuck open; the reel label stays visible
  everywhere; others show while `.is-current`.

### Shard scene (Three.js stand-in)

- **Elements:** `canvas#stage`.
- **State:** `renderer, scene, camera, group, shards[], gem, rings[],
  pointer = {x: 0, y: 0}, target = {x: 0, y: 0}, running = true,
  last = 0`.
- **Setup (all values (spec), chosen to read like the observed
  warm-black shard field):**
  - `renderer = new THREE.WebGLRenderer({ canvas, antialias: true,
    alpha: false })`; `setPixelRatio(Math.min(devicePixelRatio, 2))`;
    `setClearColor(0x141214, 1)`; `setSize(innerWidth, innerHeight)`.
  - `scene.fog = new THREE.FogExp2(0x141214, 0.045)`.
  - `camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100)`;
    `position.set(0, 0, 18)` (animates to z 12 in T1);
    `lookAt(0, 0, 0)`.
  - Lights: `AmbientLight(0xFFFFFF, 0.35)`;
    `DirectionalLight(0xFFFFFF, 0.85)` at `(4, 6, 8)`;
    `PointLight(0xFFDA93, 0.35, 30)` at `(-6, -3, 6)` (the accent as a
    faint warm rim — the only colour in the scene).
  - `group = new THREE.Group()` holds shards, gem and rings.
  - Shards: N = 48 (28 when `innerWidth <= 640`). For each i:
    geometry `new THREE.TetrahedronGeometry(1, 0)` (one shared
    instance); mesh scale `(s, s * (0.25 + r() * 0.25),
    s * (0.6 + r() * 0.4))` with `s = 0.5 + r() * 1.3`; material
    `new THREE.MeshStandardMaterial({ color: palette[i % 4],
    roughness: 0.55, metalness: 0.35, flatShading: true })`,
    palette `[0x171719, 0x1A191B, 0x1C1A1C, 0x1E1C20]`; spin speed
    `0.03 + r() * 0.12` rad/s on x and on y. `r()` = mulberry32 PRNG
    seeded with 2004 so the layout is identical on every load:

```js
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

  - Gem: `new THREE.IcosahedronGeometry(1, 0)`, scale
    `(0.8, 1.1, 0.8)`, `MeshStandardMaterial({ color: 0xFFFFFF,
    roughness: 0.2, metalness: 0.1, flatShading: true })` plus an
    `EdgesGeometry` `LineSegments` child with `LineBasicMaterial({
    color: 0xFFFFFF, transparent: true, opacity: 0.35 })`;
    `visible = false` and scale 0 at rest; position `(0, 4.5, 2)`.
  - Ripple rings ×3: `new THREE.RingGeometry(0.96, 1, 96)`,
    `MeshBasicMaterial({ color: 0xFFFFFF, transparent: true,
    opacity: 0, side: THREE.DoubleSide, depthWrite: false })`,
    `rotation.x = -Math.PI * 0.38` (reads as a water surface),
    position `(0, -1.2, 2)`.
- **Scene layouts** (bar cycles 0 → 4 → 0; target per shard i of N,
  t = i / N). Layout 0 targets are the seeded random values generated
  once at setup and stored on each shard.

| # | Name (copy key) | Position target | Rotation / scale target | Fog density |
| --- | --- | --- | --- | --- |
| 0 | `scene.0` scatter | seeded random in x ±9, y ±5, z −8…2 | seeded random rotation, base scale | 0.045 |
| 1 | `scene.1` rods | x = −9 + 18t, y = 0, z = −3 + sin(t·12)·2 | rotation (0, 0, π/2); scale y × 3 | 0.04 |
| 2 | `scene.2` ring | x = 6·cos(2πt), y = 3.6·sin(2πt), z = −2 | rotation.z = 2πt | 0.05 |
| 3 | `scene.3` strata | x = −9 + 18·((i·7) % N)/N, y = −4 + 2·(i % 5), z = −4 | rotation (0, 0, 0); scale y × 0.4 | 0.055 |
| 4 | `scene.4` tunnel | x = 3·cos(6πt), y = 3·sin(6πt), z = 2 − 16t | rotation.z = 6πt | 0.06 |

- **Events:**
  - `pointermove` (window) → `target.x = (e.clientX / innerWidth -
    0.5) * 2`, `target.y = (e.clientY / innerHeight - 0.5) * 2`.
  - `pointerup` / `pointercancel` with `pointerType === "touch"` →
    `target.x = target.y = 0`.
  - `resize` (debounced 150 ms) → `camera.aspect = w / h`,
    `camera.updateProjectionMatrix()`, `renderer.setSize(w, h)`.
  - `visibilitychange` → hidden: `running = false`; visible:
    `running = true`, `last = performance.now()`, request a frame.
  - `webglcontextlost` on the canvas → `e.preventDefault()`,
    `running = false`, add `html.no-webgl`, show `#nowebgl`.
- **Pseudo-code (frame):**
  1. `dt = Math.min(0.05, (now - last) / 1000)`; `last = now`.
  2. `pointer.x += (target.x - pointer.x) * 0.05` (same for y);
     `group.rotation.y = pointer.x * 0.12`;
     `group.rotation.x = pointer.y * 0.08`.
  3. For each shard: if a morph is active, `p = clamp((now - m.start -
     m.delay) / 900, 0, 1)`, `e = easeInOutCubic(p)`; lerp position,
     rotation and scale from `m.from` to `m.to`; else add
     `speed.x * dt` and `speed.y * dt` to rotation.
  4. Advance T2 tweens (gem, rings, push) if active.
  5. `renderer.render(scene, camera)`; if `running`, request the next
     frame.
- **Edge cases:**
  - Reduced motion: no loop; render once after each change. No ambient
    spin, no parallax, morphs set targets directly, Drop skips the
    fall/ripples (opens Project after 100 ms), camera starts at z 12.
  - `typeof THREE === "undefined"` or the renderer constructor throws →
    `state.webgl = false`, `html.no-webgl`, `#nowebgl.hidden = false`,
    canvas hidden. Wrap setup in `try { … } catch (err) { … }`.
  - Resize between breakpoints does not rebuild shards (count is fixed
    at load).

### Interactive bar (scene cycle)

- **Elements:** `.interactive_bar_hit`, `.interactive_bar_circle`,
  `.counter__current`, `.interactive_bar`, `#scene-status`.
- **State:** `state.scene` (0–4), `state.busy`.
- **Events:**
  - `click` on the hit button → `go(+1)`.
  - `keydown` on the hit button: `ArrowRight` → `go(+1)`,
    `ArrowLeft` → `go(-1)` (spec); Enter / Space via native button.
- **Pseudo-code `go(dir)`:**
  1. If `state.busy` return. `state.busy = true`;
     `.interactive_bar` `aria-busy="true"`.
  2. `state.scene = (state.scene + dir + 5) % 5`.
  3. Circle `style.left = state.scene * 25 + "%"`.
  4. Counter: replace text with `"0" + (state.scene + 1)`, restart
     `digitIn` (remove class, force reflow, add class).
  5. Scene: if WebGL, start T3 morph to layout `state.scene`.
  6. Hit `aria-label` = `bar.aria` with `{n}` = scene + 1;
     `#scene-status.textContent` = `scene.{n}` name.
  7. Blip if audio on. After 900 ms: busy = false, `aria-busy` false.
- **Edge cases:** no WebGL → steps 3, 4, 6, 7 only. While an overlay is
  open the bar is hidden: `body.has-overlay .interactive_bar
  { opacity: 0; pointer-events: none; }` and the hit button is inside
  `inert` `#home`.

### Overlay controller (Discover, Reel, Project)

- **Elements:** `#discover`, `#reel`, `#project`, their
  `.close-control`, `.shell__button--menu`, `.shell__button--reel`,
  `.shell__button--drop`, `.work__menu-list-btn`.
- **State:** `state.overlay` (null | id), `state.lastFocus`.
- **Events:**
  - `.shell__button--menu` click → Discover open if closed, close if
    open; keeps `aria-expanded` in sync.
  - `.shell__button--reel` click → open Reel.
  - `.shell__button--drop` click → T2, then open Project.
  - `.work__menu-list-btn` click → `preventDefault()`; close Discover
    (400 ms), then open Project.
  - `.close-control` click → close the current overlay.
  - `keydown` Escape (document) → close the current overlay.
  - `keydown` Tab while an overlay is open → focus trap over the
    focusable elements of [overlay, its `.close-control`,
    `.shell__button--sound`, and `.shell__button--menu` when the
    overlay is Discover].
- **Pseudo-code `open(id)`:**
  1. If `state.overlay` is set → `close({ restore: false })` first.
  2. `state.lastFocus = document.activeElement`.
  3. `el.hidden = false`; read `el.offsetWidth` (reflow); add
     `.is-open` (CSS fades opacity over `--dur-overlay`).
  4. `body.classList.add("has-overlay")`; `body.dataset.overlay = id`;
     `state.overlay = id`; matching shell control gets `.is-current`.
  5. Set `inert` (and `aria-hidden="true"` as a fallback) on `#home`;
     shell controls not in the trap list get `tabindex="-1"`.
  6. Focus: Discover → first `.work__menu-list-btn`; Reel →
     `.reel__play`; Project → `#project-title`; set `el.scrollTop = 0`
     for Project.
  7. `history.replaceState(null, "", "#" + id)`.
- **Pseudo-code `close({ restore = true })`:** remove `.is-open`;
  after 400 ms set `hidden`; remove `inert` / `aria-hidden` /
  `tabindex`, `.is-current`, body classes; pause the reel;
  `state.overlay = null`; if restore, focus `state.lastFocus`;
  `history.replaceState(null, "", location.pathname)`.
- **Edge cases:** reduced motion → no fades (instant `hidden` change).
  Body never scrolls. Double clicks during the 400 ms close are
  ignored (`state.busy`). No-JS: overlays stay hidden; the controls do
  nothing; the stage remains readable.

### Project reveals

- **Elements:** `#project .reveal`.
- **Events:** `IntersectionObserver` with `root: #project`,
  `threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"` → add `.is-in`
  (CSS: `.reveal { opacity: 0; } .reveal.is-in { animation: riseIn
  700ms var(--ease-out-quart) both; }`), then unobserve.
- **Edge cases:** reduced motion or no `IntersectionObserver` → add
  `.is-in` to all at once. Observers are created on first open.

### Showreel stand-in

- **Elements:** `.reel__play`, `.reel__label`, `.reel__progress i`,
  `.reel__time`, `.reel__screen`.
- **State:** `playing = false`, `t = 0` (seconds), `duration = 72`.
- **Events:** `.reel__play` click → toggle; `pointermove` on the
  screen → show the ring again (playing state hides it after 1500 ms).
- **Pseudo-code:** on play: `playing = true`, `aria-pressed="true"`,
  label `reel.pause`, show the loading ring for 600 ms, add
  `.is-playing` (runs `reelDrift`), start a rAF that adds `dt` to `t`,
  sets progress `scaleX(t / duration)` and time text
  `mm:ss / 01:12`. On end: `playing = false`, `t = 0`, reset label.
- **Edge cases:** overlay close → pause. Reduced motion → no drift,
  progress still advances.

### Audio (synthesized ambient)

- **Elements:** `.shell__button--sound`.
- **State:** `audioOn = false` (default off, spec — browsers block
  autoplay; the original's sprites are not reused), `ctx = null`,
  `master = null`.
- **Events:** click → toggle. The first click creates the
  `AudioContext` (`window.AudioContext || window.webkitAudioContext`).
- **Pseudo-code (on):** `ctx.resume()`; master `GainNode` 0 → 0.06
  over 800 ms (`linearRampToValueAtTime`); oscillators: sine 55 Hz
  (gain 0.5), sine 82.41 Hz (0.3), triangle 110 Hz (0.16), sine
  164.81 Hz (0.09) → `BiquadFilterNode` lowpass 900 Hz → master →
  destination; LFO sine 0.07 Hz with gain 300 → filter frequency.
  Off: master → 0 over 400 ms, then `ctx.suspend()`. Blip (bar change,
  menu item hover, only when on): sine 880 Hz, gain 0.03 → 0 over
  60 ms.
- **Edge cases:** no `AudioContext` → disabled state, label
  `shell.soundNa`, `aria-disabled="true"`. Nothing is persisted.

### Award tally

- **Elements:** `.awards__row .count__digits`.
- **Events:** T1 at 1100 ms → each row gets `.is-in` (runs `digitIn`)
  with 80 ms stagger; the numbers are static text (no count-up).
- **Edge cases:** hidden ≤ 1024 px; reduced motion → no animation.

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| `tools/tmp/resn/models/drop_gem5__b86bb146.obj` | Wavefront OBJ | 192,726 B (188 KB) | `https://resn.co.nz/20260607232410_1_0_8475ced/models/drop_gem5.obj` | crystal "drop gem" loaded with `THREE.OBJLoader`; the only model in the dump, everything else is procedural |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Fort | Extralight, Light, Book, Medium, Bold | eot + woff + ttf + svg | `tools/tmp/resn/fonts/` | yes — 5 weights × 4 formats |
| Work Sans | Thin, ExtraLight, Light, Regular | ttf | `tools/tmp/resn/fonts/` | yes — 4 weights, ttf only |

### Images

| Group | Files (selected) | Format | Sizes | Notes |
| --- | --- | --- | --- | --- |
| Project posters | `pioneer-poster__b2821365.png`, `poster-desktop__5f346499.png`, `LUCID-POSTER-DESKTOP__dec6ac5e.jpg`, `world-of-laMer-poster__eb00ee91.jpg`, `vanmoof-poster__bf0fb829.jpg`, `hero-V4__f58e4356.png`, `desktop-poster__f5ad1c54.webp`, `poster@lg__1f66b872.webp` (+10) | png / jpg / webp | 28 KB – 2.0 MB | per-project hero art |
| Character sprite frames | `body__f828a1b7.png`, `face_0..5__*.png`, `hand_left_0..5__*.png`, `hand_right_0..5__*.png`, `leg_left_0..5__*.png`, `foot_left/right__*.png`, `slice0..3__*.png` | png | 11 – 95 KB | six-frame rig sheets used in an interactive scene |
| Background / texture | `bg-ios-fallback__3b20e219.jpg`, `lines__4958619a.jpg`, `refraction__c28dae3e.jpg`, `_bg_grain_01..03__*.jpg`, `zerolandfill_overlay__be0d8d44.png` | jpg / png | 41 – 289 KB | lines, refraction, grain, iOS fallback |
| UI textures | `menu__5938e21a.png`, `home__345d2056.png`, `reel__92af9f93.png`, `audio_on__a9b74f6f.png`, `audio_off__59ecaf75.png`, `contact_arrow__91e8134b.png`, `old-browser__53776c6a.png` (552 × 168, 7.9 KB) | png | 1 – 21 KB | canvas-drawn corner icons, old-browser art |
| OG / share | `resn-share__464d1b6c.jpg`, `showreel-poster__d6b75c56.jpg` | jpg | 54 – 237 KB | share image, reel poster |
| Device art | `mobile-landscape.png`, `mobile-portrait.png` | png | — | rotate-device prompts |

About 70 images in total; most are per-project art.

### SVGs & icons

- Inline: one hidden `svg.spritemapSVG` with the sprite symbols (listed
  in Iconography), each with a `<title>`.
- Standalone in `tools/tmp/resn/svgs/`: 8 award badges (`awwwards`,
  `cssda`, `d-and-ad`, `fwa`, `fwa-m`, `cannes-lion`, `one-show`,
  `webbys`), 5 Fort SVG-font outlines (Bold, Book, Extralight, Light,
  Medium), and `spritemap__4e9faf24.svg` (cached copy of the sprite).
  (v1 said "7 award badges" but named 8; 8 is used here.)

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `media/default_mixdown__3a08d9b4.mp3` | MP3 150 KB | SFX sprite: word appear, intro sting, randoms |
| `media/rollovers_mixdown__b8655438.mp3` | MP3 117 KB | menu rollover sprite (4 clicks) |
| `media/menu_drop_loop__cd60cacb.mp3` | MP3 68 KB | menu loop |
| `media/drop_vibrate__7751c4f3.mp3` | MP3 23 KB | drop vibrate |
| `media/inside_drop_01__8beebd61.mp3` | MP3 583 KB | inside-the-drop ambient |
| `media/tunnel__b5d3fd46.mp3` | MP3 155 KB | tunnel transition |
| `media/accordian_mixdown__feea9ada.mp3`, `bats_mixdown__f029bc15.mp3`, `shapes_mixdown__b7cf741d.mp3`, `shapeshifter__dcb50c8b.mp3` | MP3 106 – 473 KB | scene music beds |
| `media/interactive__ea36b337.mp3` | MP3 51 KB | bar click |
| `media/bg_01..03__*.mp3` | MP3 729 KB each | three background loops |
| `media/work_01..04__*.mp3` | MP3 66 – 137 KB | per-project beds |
| (showreel video) | — | not captured; streamed via video.js at runtime |

### Data feeds (`other/`)

| Local path | Type | Notes |
| --- | --- | --- |
| `other/projects__6fb92b8c.json` | JSON 870 KB | 84 projects (`title, description, client, date, role, platforms, url, poster, items[]`; item types `image, headline, text, video, gallery`) + 7 award totals |
| `other/categories__03ddedb9.json` | JSON 827 B | 9 categories (generic discipline names) |
| `other/interactives__a905ee64.json` | JSON 29 KB | 5 background scenes, per-device textures |
| `other/letters__e35f5a8e.json` | JSON 422 KB | 206 pre-computed word animations (per-letter x/y) |
| `other/sounds__d1aae042.json` | JSON 5.7 KB | audio sprite manifest |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Fort font files | Work Sans from Google Fonts | link in Typography; weights 200/400/500 |
| `drop_gem5.obj` gem | Three.js primitive | `IcosahedronGeometry(1, 0)`, scale (0.8, 1.1, 0.8), white flat-shaded standard material + 35 % white edges |
| THREE scene + shaders + post FX | Three r128 shard scene | Behavior → Shard scene; no EffectComposer |
| Film grain shader | `.grain` SVG noise | `background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`, `background-size: 200px 200px`, opacity 0.06, `mix-blend-mode: screen` |
| iOS / no-WebGL fallback JPG | CSS gradient | `radial-gradient(120% 80% at 50% 60%, #1E1C20 0%, #141214 55%, #000000 100%)` on `body` |
| Corner icon PNG textures / canvases | Inline SVG symbols + `<i>` bars | Iconography inventory |
| Showreel poster + video | Animated gradient screen | `.reel__screen { background: linear-gradient(115deg, #0D0B0D 0%, #2A2630 30%, #5C5148 50%, #2A2630 70%, #0D0B0D 100%); background-size: 300% 100%; }` + `::before` drop glyph (inline SVG data URI, fill `#FFFFFF`) 64 px tall at opacity 0.15 centred behind the play ring |
| Project poster (16:9) | Gradient + glyph | `background: radial-gradient(40% 50% at 70% 35%, rgba(255, 218, 147, 0.18) 0%, rgba(255, 218, 147, 0) 100%), linear-gradient(158deg, #3A3440 0%, #1E1C20 45%, #0D0B0D 100%);` white drop glyph 96 × 133 centred |
| Gallery tile 1 (4:5) | Gradient | `linear-gradient(200deg, #2A2630 0%, #121012 100%)` + `box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08)` |
| Gallery tile 2 (4:3) | Gradient + hairlines | `background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0 1px, transparent 1px 24px), linear-gradient(160deg, #1B191C 0%, #0F0D0F 100%);` (stands in for `lines.jpg`) |
| Gallery tile 3 (4:3) | Conic gradient | `background: conic-gradient(from 210deg at 30% 70%, #5C5148, #1E1C20, #3A3440, #5C5148); opacity: 0.85;` on a `#0D0B0D` parent |
| Award badge SVGs | Text labels | Award tally rows (no logos) |
| MP3 sprites | Web Audio synthesis | Behavior → Audio |
| `letters.json` choreography | Not rebuilt | — |
| Old-browser PNG | Text note | `#nowebgl` |
| Studio logo | Not needed | the tag line carries the name as text; no logo drawing |
| Favicon | Inline SVG data URI | the build's own `icon-drop` path filled `%23FFFFFF`, viewBox `0 0 36.21 50` |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Micro-interactions: `--dur-fast` (200 ms) on `--ease-out-quart`
  for transforms and `--ease-in-out` for opacity (observed pair).
- Fades of whole layers: `--dur-slow` (800 ms) `--ease-out` (observed
  0.8 s ease-out) for the loader; `--dur-overlay` (600 ms, spec) for
  overlays.
- The 3D scene never stops (except when the tab is hidden or reduced
  motion is on). UI motion is small; the scene carries the drama.
- Distances: labels 22 px; digits 24 px; menu items 14 px; project
  blocks 32 px.

### Specific behaviors

- **Shell label:** `translateX(±22px)` → 0 + opacity 0 → 1, 200 ms.
- **Shell press:** `hitPulse` 600 ms on the 200 px circle (white 12 %
  → 0); icon `scale(0.9)` 120 ms.
- **Menu item hover:** underline `scaleX(0 → 1)` from the left,
  400 ms; leave collapses toward the right, 300 ms.
- **Bar:** ring `scale(1.35)` + accent border on hover; morph 900 ms;
  digit slide 500 ms.
- **Close control:** divider 40 → 64 px on hover, 300 ms.
- **Cursor:** native cursor (`pointer` on controls). No custom cursor
  observed.
- **Scroll:** home never scrolls; Project overlay scrolls natively with
  `riseIn` reveals.

### Reduced motion

- CSS:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .grain { animation: none; }
  .audio-ticks i { animation: none !important; }
}
```

- JS (`state.reduced`): Three.js renders static frames only (no spin,
  no parallax, instant morphs), Drop skips the fall/ripple, preloader
  skips easing, reel drift off. Everything stays usable.
- The original has no reduced-motion handling (observed gap).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| XL | `@media only screen and (min-width: 1921px)` | 23px | — | `--bar-width: 320px` and `margin-left: -160px`; tag line `font-size: 3.375rem` (54px) |
| Desktop | default | 23px | — | as specified |
| Tablet | `@media (max-width: 1024px)` | 23px | — | `.awards` hidden; project gallery gap 8px |
| Mobile | `@media (max-width: 640px)` | 23px | 1 (project) | hit areas 96px; bar 200px wide at bottom 72px; close control `right: 23px`; project padding `96px 23px 140px`; meta 2 columns; gallery 1 column; menu line-height 2.6; shards 28 |
| Short | `@media (max-height: 520px)` | 23px | — | bar bottom 56px; `.interactive_bar_msg` hidden; tag line `font-size: 1.5rem` |

Per section:

- **Stage:** always full viewport (`height: 100vh; height: 100svh;`
  pair for older browsers).
- **Shell controls:** fixed offsets never change; at 320 px each label
  opens toward the centre, so the longest label ("Discover", ~70 px)
  stays inside the viewport.
- **Tag line:** 28 px at 375; `max-width: 90vw`; never wraps beyond
  its two forced lines at ≥ 320 px (copy lines ≤ 25 chars ≈ 290 px at
  28 px Work Sans 200).
- **Bar:** see table.
- **Overlays:** Discover list centred; Reel screen full width ≤ 640;
  Project single column.
- **320 px rule:** at 320 × 568 nothing may overflow horizontally
  (`document.documentElement.scrollWidth === 320`); set
  `overflow-x: clip` on `body` and `#project`.
- **Touch:** hover styles live inside `@media (hover: hover)`; labels
  show via `.is-current` and `:focus-visible`; the reel label is always
  visible; the menu underline shows on `:active`; pointer parallax runs
  only while a finger is down and eases back to 0 on release.

---

## Content & Voice

- **Tone:** spare, assured, a little playful. The work and the motion
  do the talking; text is labels, one tag line and a case study.
- **Sentence length:** labels 1–2 words; tag line ≤ 25 chars per
  line; project paragraphs 25–45 words.
- **Capitalization:** title case for control labels; sentence case for
  the tag line's second line; UPPERCASE via CSS for menu items, meta
  labels and the helper message.
- **Punctuation:** the middle dot `·` (U+00B7) joins name and role in
  the tag line; no exclamation marks.
- **CTA vocabulary:** verbs of play and viewing — drop, discover,
  play, close, step inside. No sales language.
- Do not paste the original's tag line or labels; use the deck below.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Resn · Interactive Studio — sample | 34 |
| `meta.description` | meta description | A one-page study of an interactive studio stage: warm-black 3D shards, four corner controls and a single drop. | 109 |
| `a11y.skip` | `.skip-link` | Skip to stage | 13 |
| `a11y.shellNav` | `nav.shell__nav` aria-label | Studio controls | 15 |
| `shell.drop` | drop label + aria-label | Drop | 4 |
| `shell.menu` | menu label + aria-label | Discover | 8 |
| `shell.reel` | reel label + aria-label | Showreel | 8 |
| `shell.sound` | sound label (off) | Audio | 5 |
| `shell.soundOn` | sound label (on) | Audio on | 8 |
| `shell.soundNa` | sound label (no Web Audio) | No audio | 8 |
| `home.tagline.1` | `h1` line 1 | Resn · Interactive Studio | 25 |
| `home.tagline.2` | `h1` line 2 | Playing since 2004 | 18 |
| `awards.aria` | `aside.awards` aria-label | Recognition tally (sample numbers) | 34 |
| `awards.1` | row 1 count · label | 31 · Interactive | — |
| `awards.2` | row 2 | 24 · Craft | — |
| `awards.3` | row 3 | 12 · Film | — |
| `awards.4` | row 4 | 9 · Design | — |
| `awards.5` | row 5 | 7 · Innovation | — |
| `awards.6` | row 6 | 5 · Games | — |
| `awards.7` | row 7 | 3 · Mobile | — |
| `bar.current` | `.counter__current` at load | 01 | 2 |
| `bar.total` | `.counter__total` | 05 | 2 |
| `bar.msg` | `.interactive_bar_msg` | Tap the line to shift the world | 31 |
| `bar.aria` | hit button aria-label | Change scene, {n} of 5 | 21 |
| `scene.0` – `scene.4` | `#scene-status` text | Scatter · Rods · Ring · Strata · Tunnel | — |
| `discover.title` | `#discover-title` | Work by discipline | 18 |
| `discover.all` | menu item 1 | Every project | 13 |
| `discover.cat.1` – `.9` | menu items 2–10 | Activation · Animation · Branding · Content · Creative Strategy · Design · Development · Games · Motion | — |
| `reel.aria` | `#reel` aria-label | Showreel | 8 |
| `reel.play` | `.reel__label` | Play reel | 9 |
| `reel.pause` | `.reel__label` (playing) | Pause | 5 |
| `reel.time` | `.reel__time` | 00:00 / 01:12 | 13 |
| `reel.close` | close label | Close reel | 10 |
| `project.meta.client` | `dt` / `dd` | Client · Lumen Hall Museum | — |
| `project.meta.year` | `dt` / `dd` | Year · 2026 | — |
| `project.meta.role` | `dt` / `dd` | Role · Concept, build, motion | — |
| `project.meta.platforms` | `dt` / `dd` | Platforms · Desktop, tablet, mobile | — |
| `project.title` | `#project-title` | Glasswater — a gallery you pour | 31 |
| `project.body.1` | first `.project__text` | Visitors tip a glowing drop into a dark pool and the room answers: every ripple redraws the exhibit around them, so no two walks through the space look the same. | 160 |
| `project.body.2` | second `.project__text` | One continuous canvas runs the whole piece — refraction for the glass, a particle pass for the spray, and a sound bed that rises with each pour. | 145 |
| `project.link` | `.project__link` | Step inside the piece | 21 |
| `project.close` | close label | Close project | 13 |
| `fallback.nowebgl` | `#nowebgl` | 3D is off in this browser — the stage is shown flat. | 52 |
| `icon.*` | symbol `<title>`s | Drop · Menu · Play · Close · Arrow · Loading · Fullscreen | — |

All client, project and place names above are fictional; the award
numbers are sample values. "Resn" appears only as a plain-text wordmark
in the tag line and title. The nine category names are generic
discipline words.

---

## Information Architecture

Observed: one route `/` (SPA). Logical states, all overlays on the
stage: home, Discover menu (9 categories + an "all projects" entry from
`categories.json`), Showreel, Project pages (84 entries in
`projects.json`, each a sequence of image / headline / text / video /
gallery items). No separate about, contact, careers, blog or press
pages in the dump. The SPA updates `document.title` per state via
`history.pushState`.

Sample mapping:

| Original state | Sample | Link behavior |
| --- | --- | --- |
| Home | `main#home` | default |
| Discover | `#discover` overlay | menu control; `#discover` hash opens it |
| Showreel | `#reel` overlay | reel control; `#reel` hash |
| Project (any) | `#project` overlay, one fictional case | Drop control, any Discover item, `#project` hash |
| External project URL | `.project__link[href="#"]` | `preventDefault`, no navigation |

---

## Accessibility

- **Color contrast** (see Visual Language → Pairings): all text in the
  build meets WCAG AA. The original's `#717171` helper text on black
  (4.30:1) and on the scene (3.82:1) fails AA at 10 px; the build uses
  `--text-muted-3` `#898989` (6.00:1 / 5.33:1).
- **Focus indicators:** the original sets `a:active, a:hover
  { outline: 0 }` and defines no focus style. The build:

```css
:focus { outline: none; }
:focus-visible {
  outline: 2px solid var(--accent);   /* #FFDA93 */
  outline-offset: 4px;
}
```

  The accent ring on black is 15.70:1; on `#141214` 13.94:1.
- **Keyboard:** tab order = skip link → Drop → Discover → Showreel →
  Audio → interactive bar → (overlay content when open). Enter/Space
  activate every control (native `<button>` / `<a>`). Escape closes any
  overlay and returns focus to the control that opened it. Focus is
  trapped inside an open overlay (plus its close control and the sound
  control). Arrow Left / Right on the bar change scene.
- **Landmarks:** `header.shell` (banner) containing
  `nav[aria-label="Studio controls"]`; `main#home`; overlays are
  `section[role="dialog"][aria-modal="true"]` with labels. No footer
  (the original has none; the build MUST NOT add a visible one). The
  original has no landmarks at all — only a flat div list and one `h1`.
- **Live regions:** `#scene-status` (`.sr-only`, `aria-live="polite"`)
  announces `scene.{n}` after each bar change; `#loader` is
  `role="status"`.
- **Labels:** every icon button carries `aria-label` equal to its
  visible label; the sound control uses `aria-pressed`; the menu control
  uses `aria-expanded` + `aria-controls="discover"`.
- **Motion:** reduced motion honoured in CSS and JS (see Motion); the
  original has none. Audio never starts on its own.
- **Alt text:** no `<img>`; decorative SVGs and generated tiles are
  `aria-hidden="true"`. Symbol `<title>`s exist for completeness.
- **`.sr-only` utility:** `position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0);
  white-space: nowrap; border: 0;`.

---

## Build Specification

### Files

- `showcase/html/resn/index.html` — links `../../css/resn/style.css`
  and `../../js/resn/script.js` (two levels up, exactly).
- `showcase/css/resn/style.css` — order: tokens (`:root`), reset/base,
  utilities (`.sr-only`, `.skip-link`), stage + grain, loader, shell
  controls, home (tag line, awards, bar), overlays (discover, reel,
  project), close control, keyframes, media queries, reduced motion.
- `showcase/js/resn/script.js` — one IIFE, `"use strict"`, no modules,
  no build step. Sections: state + helpers, preloader, scene, bar,
  overlays, reel, audio, reveals, init.

### Head

```html
<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Resn · Interactive Studio — sample</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,…icon-drop path, fill %23FFFFFF…">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@200;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/resn/style.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="../../js/resn/script.js" defer></script>
</head>
```

(The two scripts may sit at the end of `<body>` instead; keep `defer`
and the order.)

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every copy-deck string
   in place, the seven sprite symbols, and the head above.
2. Paste the `:root` block into `style.css`; add the reset
   (`box-sizing: border-box`, margin 0) and `html, body { height: 100%;
   overflow: hidden; background: var(--bg-base); color:
   var(--text-primary); font-family: var(--font-sans); }`.
3. Style the stage canvas, `.grain`, and the `html.no-webgl` /
   `html.no-js` fallback background.
4. Style the four shell controls with exact offsets and icon sizes;
   implement the label states table with CSS only.
5. Style `#home`: centred tag line, award tally, interactive bar
   (line, ring, counter, message) with exact px values.
6. Style the loader; add every `@keyframes` body from the catalog.
7. Style the three overlays and the close control, each with `.is-open`
   opacity transitions.
8. Add media queries (XL, 1024, 640, short) and the reduced-motion
   block.
9. JS: state, reduced-motion query, `html.js`, preloader (rAF, 3 s cap)
   and T1.
10. JS: Three.js scene (seeded PRNG, shards, lights, gem, rings), frame
    loop, pointer parallax, resize, visibility, context loss, fallback.
11. JS: interactive bar (T3, 5 layouts, keyboard, live region).
12. JS: overlay controller (open/close, inert, focus trap, Escape,
    hash), Drop timeline T2, Discover items → Project.
13. JS: reel stand-in, Web Audio toggle, project reveals, award tally.
14. Check every Acceptance Criterion at 1440×900, 768×1024, 375×812 and
    320×568, with and without reduced motion, and with the Three.js
    script blocked.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not name Fort (or any non-Google font) in `font-family`; the only
  web font is Work Sans 200/400/500.
- Do not set `html { font-size: 9px }`; use the px/clamp tokens.
- Do not make the home state scroll, and do not add a visible footer,
  a hero paragraph, a nav bar or any element the Page Blueprint does not
  list (the cheap build added a visible footer line).
- Do not left- or right-align the tag line; it is centred on both axes.
- Do not use the peach accent for large fills, the tag line, or beyond
  the listed accent uses.
- Do not give corner controls a background, border, pill shape or
  shadow; they are bare white glyphs.
- Do not use `visibility: hidden` for labels (screen readers lose
  them); use opacity + `aria-label`.
- Do not use `#717171` for any readable text.
- Do not load GSAP, jQuery, Backbone or an ES-module-only Three.js; use
  the r128 `three.min.js` global.
- Do not start audio without a click; do not autoplay anything.
- Do not use `transition: all`.
- Do not let the four 200 px hit areas overlap other controls on
  mobile (shrink to 96 px ≤ 640 px).
- Do not throw if `THREE` is undefined; check first and fall back.
- Do not use real client names, real award counts, emails or
  addresses.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` background computes to `rgb(0, 0, 0)` and the
      canvas clears to `#141214`; no other large colour field is visible.
- [ ] At 1440×900, `h1.js-tagLine` computes to Work Sans 200, 43.2px,
      line-height 43.2px, colour `rgb(255, 255, 255)`, `text-align:
      center`, and its box centre is within 30px of the viewport centre.
- [ ] At 375×812, `h1.js-tagLine` font-size computes to 28px.
- [ ] `.shell__button--drop` sits at left 23px / top 15px with an
      18×24 icon; `--menu` at right 23px / top 20px (18×18); `--reel` at
      left 23px / bottom 21px (15×17); `--sound` at right 23px / bottom
      21px (24×16).
- [ ] At rest only the Showreel label is visible (opacity 1); the other
      three labels compute to opacity 0.
- [ ] `.interactive_bar_line` is exactly 250×1px, white, its centre at
      50 % width, and its top edge 80px above the viewport bottom.
- [ ] `.interactive_bar_msg` is 10px Work Sans 500 uppercase in
      `rgb(137, 137, 137)`.
- [ ] Menu items are 11px Work Sans 500, uppercase, letter-spacing
      1.1px, white, centred in the Discover overlay.
- [ ] `#FFDA93` appears only on: focus rings, `.counter__current`, the
      skip link, the hover/current accents listed in Components, and the
      warm point light.
- [ ] The page loads exactly one Google Fonts stylesheet whose URL
      contains `family=Work+Sans:wght@200;400;500`.

### Structure

- [ ] DOM order is: skip link, sprite, `canvas#stage`, `.grain`,
      `#loader`, `header.shell`, `main#home`, `#discover`, `#reel`,
      `#project`, `#nowebgl`, `#scene-status`.
- [ ] `header.shell nav` contains exactly four `button.shell__button`
      elements in the order drop, menu, reel, sound.
- [ ] `main#home` contains one `h1`, one `aside.awards` with 7 rows,
      and one `.interactive_bar`.
- [ ] `#discover .work__menu-list` holds 10 links (1 "all" + 9
      categories).
- [ ] `#project` holds a 16:9 poster, a `dl` with 4 meta pairs, an `h2`,
      two paragraphs, a 3-tile gallery and one link.
- [ ] No `<img>`, `<video>` or `<audio>` element and no URL pointing to
      resn.co.nz exists in the three files.
- [ ] CSS contains no `Fort` font name and no `font-size: 9px` on
      `html`.

### Behavior

- [ ] The loader counts 00 → 100, the 1px bar fills left to right, and
      the loader is gone within 3000ms of the script running.
- [ ] Hovering the Drop control slides its label from 22px left of rest
      to rest and fades it in within 200ms.
- [ ] Clicking the interactive bar moves the ring to 25 %, updates the
      counter to 02, and morphs shards for 900ms; five clicks return to
      01 and the scatter layout.
- [ ] Clicking Drop plays the gem fall + 3 ripple rings, then opens
      `#project` about 1500ms after the click.
- [ ] Clicking Discover opens `#discover`, sets `aria-expanded="true"`,
      staggers items 40ms apart; clicking any item opens `#project`.
- [ ] Escape closes any open overlay and focus returns to the opening
      control.
- [ ] The sound control toggles `aria-pressed`, animates its 4 bars
      while on, and produces sound only after a click.
- [ ] With the Three.js script blocked, the page shows the radial
      gradient, `#nowebgl` is visible, all controls work and the console
      shows no uncaught error.

### Responsive

- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320 in
      the home state and with each overlay open.
- [ ] At 375×812, hit areas are 96px, the bar is 200px wide at bottom
      72px, and `.awards` is not displayed.
- [ ] At 1024×768, `.awards` is not displayed; at 1025×768 it is.
- [ ] At 2560×1440 (min-width 1921px), the bar is 320px wide.
- [ ] At 812×375 (short), `.interactive_bar_msg` is hidden and the bar
      sits 56px from the bottom.

### Accessibility

- [ ] Tabbing from page load reaches skip link, Drop, Discover,
      Showreel, Audio, bar, in that order, each with a 2px `#FFDA93`
      outline at 4px offset.
- [ ] With an overlay open, Tab never leaves the overlay + its close
      control + the sound control (+ the menu control for Discover).
- [ ] Every shell button has an accessible name equal to its label even
      while the label is at opacity 0.
- [ ] A scene change announces the scene name through a polite live
      region.
- [ ] With `prefers-reduced-motion: reduce`, the shards do not spin,
      pointer movement does not rotate the scene, the grain does not
      animate, and Drop opens `#project` within 200ms.
- [ ] Every text/background pair used has contrast ≥ 4.5:1 (smallest:
      `#898989` on `#141214`, 5.33:1).

---

## Sources

Dump and repository files used:

- `tools/tmp/resn/` (static + Playwright dump, 2026-06-18):
  `css/all__87c035b0.css`, `playwright/homepage.html`,
  `playwright/computed-styles.json`, `js/loader__f3584788.js`,
  `js/main_desktop_extended__11addd3c.js`, `other/*.json`,
  `models/`, `fonts/`, `images/`, `svgs/`, `media/`.
- `websites/resn/design.md` v1 (2026-06-19) — primary source.
- `showcase/html/resn/index.html`, `showcase/css/resn/style.css`,
  `showcase/js/resn/script.js` — cheap build, checked for drift only.
- `template/design.md`, `tests/run-tests.js`.
- No repo-root screenshot exists for this site.

URLs recorded in the v1 dump (not re-opened for v2; network blocked):

- https://resn.co.nz/
- https://resn.co.nz/index_desktop.html
- https://resn.co.nz/20260607232410_1_0_8475ced/data/projects.json
- https://resn.co.nz/20260607232410_1_0_8475ced/data/categories.json
- https://resn.co.nz/20260607232410_1_0_8475ced/data/interactives/interactives.json
- https://resn.co.nz/20260607232410_1_0_8475ced/data/letters.json
- https://resn.co.nz/20260607232410_1_0_8475ced/data/sounds.json
- https://resn.co.nz/20260607232410_1_0_8475ced/css/all.css
- https://resn.co.nz/20260607232410_1_0_8475ced/js/main_desktop_extended.js
- https://resn.co.nz/20260607232410_1_0_8475ced/js/loader.js
- https://resn.co.nz/20260607232410_1_0_8475ced/svg/spritemap.svg
- https://resn.co.nz/20260607232410_1_0_8475ced/svg/awards/
- https://resn.co.nz/20260607232410_1_0_8475ced/fonts/
- https://resn.co.nz/20260607232410_1_0_8475ced/models/drop_gem5.obj
- https://resn.co.nz/resn-share.jpg

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure;
  complete token block; Work Sans substitution for Fort; Page Blueprint
  with DOM skeleton; component state tables; build timelines T1–T4;
  Three.js r128 stand-in scene with exact geometry, lights, layouts and
  fallback; Web Audio stand-in; copy deck; contrast computed (v1's
  "~5.1:1" for `#717171` corrected to 4.30:1); resolved v1
  contradictions: Showreel label visible at rest (v1 Accessibility said
  hidden), award badges counted as 8 (v1 said 7), award tally kept as a
  (spec) element (v1 overview mentions it, v1 components do not).
- 2026-06-19 — Initial draft by sub-agent from the `tools/tmp/resn/`
  static + Playwright dump.
