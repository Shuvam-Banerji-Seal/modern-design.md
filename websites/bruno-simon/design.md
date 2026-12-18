# Bruno Simon — design.md

> A structured design specification of **https://bruno-simon.com/**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/bruno-simon/` (gitignored)
> **Build target:** `showcase/html/bruno-simon/index.html`, `showcase/css/bruno-simon/style.css`, `showcase/js/bruno-simon/script.js`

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

Bruno Simon's portfolio is a single-page WebGL game: the whole viewport is a `<canvas>` showing a stylised low-poly night world in which the visitor drives a small car, and the portfolio content lives in an HTML overlay rather than in a scrolling page. On load there is no visible HTML at all except two small red-to-magenta tabs fixed to the right edge (menu and map); everything else is the 3D scene. Driving into marked areas, or opening the menu, brings up a framed dark-plum panel with a vertical icon rail, a square preview image on the left half and text on the right half, headed in the condensed hand-drawn Amatic SC and set in rounded Nunito. Achievement toasts drop in from the top with a springy overshoot, a full-screen top-down map shows a bouncing player marker, and modals reuse the same framed panel. The design is a portfolio dressed as a video game, and every piece of chrome (1px white frames at 35 % opacity, 8px radii, overshoot easing) is tuned to feel like game UI.

**Category:** Other — interactive 3D portfolio (game-as-résumé)
**Primary surface observed:** single page (`index.html`, one JS bundle, one CSS bundle, runtime 3D/texture assets)
**Tone:** playful, confident, wry, technically literate
**Framework detected (if any):** none (Vite SPA build of vanilla classes) with Three.js r183, GSAP 3.12.5, Howler.js 2.x, Rapier 3D, lil-gui.

### Signature traits (must survive any rebuild)

1. A full-viewport canvas (`.game canvas`) showing a low-poly night world with a small car on a wooden platform; no document scroll (`html, body { overflow: hidden; }`), no visible HTML on first load except the two edge tabs.
2. Edge tabs (`.menu-trigger` at `top: 20px`, `.map-trigger` at `top: 70px`, both `right: 0`) painted with `--grad-accent` = `radial-gradient(ellipse at top right, #C21515, #46123B)` and an inner 1px white frame at 35 % opacity open on the right side; they slide 4px outward on hover.
3. The framed panel: `--grad-panel` = `radial-gradient(ellipse at top left, #251F2B, #1D1721)` with an `inset: 3px` 1px white frame at `opacity: .35`, used by the menu previews, menu content, modals, map and toasts.
4. Two-face type system: Amatic SC 700 for titles (`2.5rem` = 50px at the 20px desktop root) and Nunito 400/700 for everything else; root font-size steps 20 → 18 → 16px.
5. The menu layout: a vertical icon rail outside the panel's left edge, a 50 % preview square and a 50 % content column inside a `min(1000px, calc(100% - 120px))` × `min(600px, calc(100% - 120px))` box.
6. Springy overshoot motion: content swaps on `cubic-bezier(.49, 2.2, .53, .75)` 300ms, toasts in on `cubic-bezier(.4, 1.6, .65, 1)` 600ms and out on `cubic-bezier(.42, 0, .47, -.55)` 450ms.
7. Sparse semantic accents on dark plum: lime `#D5FF95` success, coral `#FF6A7C` danger, pink `#FF87A2` danger text, peach `#FFC67B`, rose `#FFCECA` for valid inputs and the send icon.
8. The map modal with a player marker that runs `map-player-animation` (scale 1 → 1.2 → 1 → 1.2 → 1 over 1s after 0.5s) when the car moves.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery. The 3D world is a small stand-in scene built from Three.js
  primitives (boxes, cylinders, cones, icosahedra, tori), drivable with
  the keyboard or touch, with three marked zones that open menu
  sections.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models, textures, sounds or code. Those are replaced as
  described in "Assets → Substitution plan for the build". No GLB, KTX2,
  WebP or audio file is loaded. No physics engine, no WebGPU, no audio.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#251F2B` | dark plum; light stop of every radial; page background behind the canvas |
| Background (deep) | `--bg-deep` | `#1D1721` | near-black violet; dark stop of every radial; fog edge |
| Background (elevated) | `--grad-panel` | `radial-gradient(ellipse at top left, #251F2B, #1D1721)` | menu previews, content, modals, toasts |
| Background (page) | `--grad-page` | `radial-gradient(farthest-side at 0 0, #251F2B, #1D1721)` | on `html` (behind the transparent canvas) |
| Accent | `--accent-red` | `#C21515` | light stop of `--grad-accent` |
| Accent (deep) | `--accent-magenta` | `#46123B` | dark stop of `--grad-accent` |
| Accent surface | `--grad-accent` | `radial-gradient(ellipse at top right, #C21515, #46123B)` | edge tabs, active rail item, touch buttons |
| Text (primary) | `--text-primary` | `#FFFFFF` | all panel copy |
| Text (secondary) | `--text-secondary` | `rgba(255, 255, 255, 0.8)` | idle button labels and borders, placeholders |
| Text (muted) | `--text-muted` | `rgba(255, 255, 255, 0.6)` | (spec) table secondary column, hints |
| Frame | `--frame` | `rgba(255, 255, 255, 0.35)` | as `#FFFFFF` border at `opacity: .35` on `::after` |
| Key-cap border | `--border-key` | `rgba(255, 255, 255, 0.2)` | `.key` chip |
| Input divider | `--border-input` | `#555555` | input-group borders (decorative; see Accessibility) |
| Highlight strip | `--grad-highlight` | `linear-gradient(to top, rgba(255,255,255,0.02), rgba(255,255,255,0.06))` | observed `#ffffff05` → `#ffffff0f`; table row / tab background |
| Success | `--accent-success` | `#D5FF95` | `.button.is-success`, unlocked check, active toggle |
| Danger | `--accent-danger` | `#FF6A7C` | `.button.is-danger` |
| Danger text | `--accent-text-danger` | `#FF87A2` | `.text-danger` (offline notice) |
| Highlight | `--accent-peach` | `#FFC67B` | lantern light, toast icon |
| Valid / send | `--accent-rose` | `#FFCECA` | valid input border, send icon stroke, focus ring (spec) |
| Selection | `--selection-bg` / `--selection-fg` | `#FFFFFF` / `#251F2B` | `.menu *::selection` |
| Touch fade | `--grad-touch` | `linear-gradient(rgba(29,23,33,0), rgba(29,23,33,0.6))` | observed `#1D172100` → `#1D172199` |
| Shadow | `--shadow-flag` | `0 0 4px rgba(0, 0, 0, 0.44)` | observed `#0007`; flag chips |
| Shadow | `--shadow-tab` | `0 0 4px rgba(37, 31, 43, 0.47)` | observed `#251f2b77`; active tab background |

Scene (3D) colors are listed in Behavior & State → 3D world; they are
(spec) values chosen to match the observed night palette.

- **Usage ratios** (1440×900, menu closed): scene 97 % (mostly
  `#251F2B` → `#1D1721` sky and dark ground, small warm/white props),
  accent tabs < 1 %. Menu open: panel radial 55 %, dimmed scene 40 %,
  white text 4 %, accent 1 %.
- **Pairings** (WCAG, computed; rgba text blended over `#251F2B`):

| Text | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#FFFFFF` | `#251F2B` | 16.04 | body, titles |
| `#FFFFFF` | `#1D1721` | 17.55 | body at the panel's dark corner |
| `rgba(255,255,255,0.8)` → `#D3D2D5` | `#251F2B` | 10.65 | idle button labels |
| `rgba(255,255,255,0.6)` → `#A8A5AA` | `#251F2B` | 6.59 | muted text (spec) |
| `#D5FF95` | `#251F2B` | 14.18 | success |
| `#FF6A7C` | `#251F2B` | 5.81 | danger buttons |
| `#FF6A7C` | `#1D1721` | 6.35 | danger at dark corner |
| `#FF87A2` | `#251F2B` | 7.06 | danger text |
| `#FFC67B` | `#251F2B` | 10.40 | peach labels |
| `#FFCECA` | `#251F2B` | 11.40 | valid input text |
| `#FFFFFF` | `#C21515` | 6.15 | icons/labels on accent (light corner) |
| `#FFFFFF` | `#46123B` | 14.89 | icons/labels on accent (dark corner) |
| `#251F2B` | `#FFFFFF` | 16.04 | text selection |
| `#555555` | `#251F2B` | 2.15 | border only; fails 3:1 → build uses `--frame-strong` for inputs (see Accessibility) |
| `rgba(255,255,255,0.35)` → `#716D75` | `#251F2B` | 3.17 | frames (non-text, ≥ 3:1) |

  v1 gave "~14:1" for white on plum; the computed value is 16.04.
- **Theme switching:** none. The UI chrome is always dark. The
  original's scene cycles day/night and seasons procedurally; the
  sample keeps a fixed night (spec).

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Root / chrome | `var(--font-body)` | 400 | `1rem` (root 20px; 18px ≤ 520px; 16px ≤ 440px) | `1.4` (spec; v1 "inherit") | `0` |
| Panel title (`.title`, h2) | `var(--font-display)` | 700 | `2.5rem` (50 / 45 / 40px) | `1em` | `0` |
| Panel subtitle (`.subtitle`, h3) | `var(--font-display)` | 700 | `1.7rem` (34 / 30.6 / 27.2px) | `1em` | `0` |
| Body in panels (`p`) | `var(--font-body)` | 400 | `1rem` | `1.4` (spec) | `0` |
| Body small (`.small`) | `var(--font-body)` | 400 | `0.8rem` (16 / 14.4 / 12.8px) | `1.4` (spec) | `0` |
| Button label (`.button`) | `var(--font-body)` | 400 | `1rem` | `58px` (= height; 50px ≤ 520, 45px ≤ 440) | `0` |
| Key chip (`.key`) | `var(--font-body)` | 700 | `0.8rem` (spec; v1 "inherits") | `1.6` (spec) | `0` |
| Tab label (`.tab .label`) | `var(--font-body)` | 400 | `0.8rem` (spec) | `1.2` (spec) | `0` |
| Name-tag input | `var(--font-body)` | 700 | `25px` | `1em` | `8px`; placeholder `14px` with `padding-left: 4px` |
| Whisper text (in-world / modal) | `var(--font-body)` | 400 | `2.5rem` | `1em` | `0` |
| Toast title | `var(--font-body)` | 700 | `0.8rem` (spec) | `1.3` (spec) | `0.02em` (spec) |
| Toast body | `var(--font-body)` | 400 | `0.8rem` | `1.3` (spec) | `0` |
| Zone label (canvas texture) | `var(--font-display)` | 700 | 96px on a 512×128 texture (spec) | `1` | `0` |
| Mono (console only) | `monospace` | 400 | `1em` | `1em` | `0` |

- **Contradiction resolved:** v1 says body is `1rem (16px at desktop)`
  but also observes `html { font-size: 20px }` at desktop. The observed
  root rule wins: 1rem = 20px above 520px.
- Resolved sizes (root is stepped, not fluid):

| Token | 375px (root 16) | 768px (root 20) | 1440px (root 20) |
| --- | --- | --- | --- |
| `--fs-title` 2.5rem | 40px | 50px | 50px |
| `--fs-subtitle` 1.7rem | 27.2px | 34px | 34px |
| `--fs-body` 1rem | 16px | 20px | 20px |
| `--fs-small` 0.8rem | 12.8px | 16px | 16px |

  (At 441–520px the root is 18px: title 45px, body 18px.)
- **text-transform:** uppercase only on the name-tag input. All other
  text is sentence case as in the Copy deck.
- **font-feature-settings:** none observed; `font-variant-numeric:
  tabular-nums` on times and leaderboard cells (spec).
- **Rendering:** `-webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale; font-optical-sizing: auto;` on
  `html` (observed).
- **text-wrap:** `balance` on `.title` and toast titles (spec).
- **Split markup:** none.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Nunito (Google Fonts, observed) | Nunito | 400, 700, 900 | `"Nunito", "Trebuchet MS", Arial, sans-serif` | same family as the original |
| Amatic SC (Google Fonts, observed) | Amatic SC | 700 | `"Amatic SC", "Nunito", cursive` | same family as the original |
| Pally Regular/Medium/Bold (self-hosted, owner's licensed family; only the debug panel uses it) | not used | — | — | the visible UI never renders Pally; the sample has no debug panel |

The build MUST use exactly:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amatic+SC:wght@700&family=Nunito:wght@400;700;900&display=block" rel="stylesheet">
```

(`display=block` is observed and avoids a fallback flash on the
condensed titles.) The canvas zone labels MUST be drawn only after
`document.fonts.load('700 96px "Amatic SC"')` resolves (or 1500ms).

### Spacing & radius

- **Base unit:** 5px at the 20px root (the original uses component
  values, not a scale). Tokens (px, fixed — they do not follow the root
  font-size): `--s-3: 3px`, `--s-4: 4px`, `--s-5: 5px`, `--s-6: 6px`,
  `--s-8: 8px`, `--s-10: 10px`, `--s-12: 12px`, `--s-15: 15px`,
  `--s-16: 16px`, `--s-20: 20px`, `--s-25: 25px`, `--s-30: 30px`,
  `--s-40: 40px`, `--s-50: 50px`, `--s-60: 60px`.
- **Panel padding (`.content-inner`, modal `.content`):**
  `25px 40px 40px` (default) → `20px 30px 30px` (≤ 870px) →
  `15px 20px 20px` (≤ 520px) → `10px 15px 15px` (≤ 440px).
- **Menu box:** width `min(1000px, calc(100% - 120px))`, height
  `min(600px, calc(100% - 120px))`; ≤ 800px (spec breakpoint for the
  observed "medium" rule) width `min(600px, calc(100% - 20px))`, height
  `calc(100% - 90px)` (spec).
- **Radii:** `--radius-key: 4px` (`.key`), `--radius-sm: 6px` (reward
  tiles, tooltips), `--radius: 8px` (`.button`, `.input-group`, edge tabs
  on the left side only: `8px 0 0 8px`), `--radius-pill: 15px` (gamepad
  glyph chips, 30×30 round buttons), `--radius-round: 50%` (touch
  buttons, map marker).
- **Shadows:** `--shadow-flag`, `--shadow-tab` only (see Color). No
  panel shadows.
- **Borders / hairlines:** frame = `::after { inset: 3px; border: 1px
  solid #FFFFFF; opacity: .35; border-radius: inherit; pointer-events:
  none; }`; edge-tab frame `inset: 3px 0 3px 3px; border-right: none`;
  idle button border `1px solid rgba(255,255,255,0.8)`; disabled button
  border `1px dashed rgba(255,255,255,0.35)`; input group `1px solid`
  `--frame-strong` (build) instead of `#555555`.
- **Z-index layers:**

| Token | Value | Element |
| --- | --- | --- |
| `--z-game` | 0 | `.game` (canvas) |
| `--z-world-labels` | 1 | (none in HTML; labels are in-canvas) |
| `--z-touch` | 10 | `.touch-buttons` |
| `--z-triggers` | 20 | `.menu-trigger`, `.map-trigger` |
| `--z-menu` | 30 | `.menu` |
| `--z-modals` | 40 | `.modals` |
| `--z-notifications` | 50 | `.notifications` |
| `--z-skip` | 60 | `.skip-link` |
| `--z-tooltip` | 70 | `.tooltip` |

### Iconography

- **Style:** hand-drawn monochrome outline, `fill="none"
  stroke="#FFFFFF"`, stroke-width 2 (3 for close icons), round caps and
  joins; a few glyphs filled white. No duotone.
- **Library:** none — bespoke standalone SVGs (`svgs/*.svg`, loaded as
  `<img loading="lazy">`) plus a few inline SVGs in buttons.
- **Sizes:** menu rail icons 22–28px; close 24px (16px mini); controls
  tab icons 16–36px wide × 22–26px; lock 16×22; warning 28×22; map 26×26.
- **Inventory for the build:** every icon is an inline
  `<svg aria-hidden="true" focusable="false">` with
  `fill="none" stroke="currentColor" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round"` unless noted. Paths
  are simple geometry written for the build:

| id / class | viewBox | Paths | Used in |
| --- | --- | --- | --- |
| `icon-home` | `0 0 24 24` | `<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>` | rail: home |
| `icon-gear` | `0 0 24 24` | `<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>` | rail: options |
| `icon-gamepad` | `0 0 34 22` | `<path d="M8 3h18a6 6 0 0 1 6 6v4a6 6 0 0 1-10 4l-2-2h-6l-2 2A6 6 0 0 1 2 13V9a6 6 0 0 1 6-6z"/><path d="M9 8v6M6 11h6"/><circle cx="24" cy="9" r="1"/><circle cx="27" cy="12" r="1"/>` | rail: controls; tab |
| `icon-medal` | `0 0 20 24` | `<path d="M6 2 10 9l4-7"/><circle cx="10" cy="15" r="6"/><path d="m10 12 1 2h2l-1.5 1.5.5 2-2-1-2 1 .5-2L7 14h2z"/>` | rail: achievements |
| `icon-wheel` | `0 0 24 24` | `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M4.2 16.5l6-3.5M19.8 16.5l-6-3.5"/>` | rail: circuit |
| `icon-whisper` | `0 0 28 28` | `<path d="M4 6h20v13H12l-6 5v-5H4z"/>` with `fill="currentColor"` at `fill-opacity: .25` | rail: whispers |
| `icon-question` | `0 0 16 24` | `<path d="M3 7a5 5 0 1 1 7 4.6c-1.3.6-2 1.6-2 3V16"/><circle cx="8" cy="21" r="1" fill="currentColor"/>` | rail: behind the scene |
| `icon-close` | `0 0 24 24` | `<path d="M5 5l14 14M19 5 5 19" stroke-width="3"/>` | modal close |
| `icon-map` | `0 0 26 26` | `<path d="M3 6l6-2 8 3 6-2v15l-6 2-8-3-6 2z"/><path d="M9 4v15M17 7v15"/>` | map trigger |
| `icon-lock` | `0 0 16 22` | `<rect x="2" y="9" width="12" height="11" rx="2"/><path d="M5 9V6a3 3 0 0 1 6 0v3"/>` | locked reward |
| `icon-check` | `0 0 17 13` | `<path d="M2 7l5 4 8-9"/>` | unlocked achievement |
| `icon-warning` | `0 0 28 22` | `<path d="M14 2 26 20H2z"/><path d="M14 8v6"/><circle cx="14" cy="17" r="1" fill="currentColor"/>` | offline notice |
| `icon-audio-on` | `0 0 29 27` | `<path d="M3 10h5l7-6v19l-7-6H3z"/><path d="M19 9a6 6 0 0 1 0 9M22 6a10 10 0 0 1 0 15"/>` | options |
| `icon-audio-off` | `0 0 29 27` | `<path d="M3 10h5l7-6v19l-7-6H3z"/><path d="M19 10l7 7M26 10l-7 7"/>` | options |
| `icon-mouse-keyboard` | `0 0 36 22` | `<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M6 10h2M10 10h2M14 10h2M6 14h10"/><rect x="26" y="4" width="8" height="15" rx="4"/><path d="M30 4v5"/>` | controls tab |
| `icon-touch` | `0 0 16 26` | `<rect x="2" y="2" width="12" height="22" rx="2"/><path d="M7 20h2"/>` | controls tab |
| `icon-send` | `0 0 39 38` | `<path d="M4 18 35 4 26 34 18 22z"/><path d="M18 22 35 4"/>`; stroke `currentColor` (`#FFCECA` when the form is valid, `rgba(255,255,255,0.6)` otherwise) | whisper submit |
| `icon-restart` | `0 0 20 24` | `<path d="M4 12a6 6 0 1 0 2-4.5"/><path d="M4 3v5h5"/>` | circuit |
| `icon-flag` | `0 0 23 20` | `<path d="M3 19V2"/><path d="M3 3h15l-3 4 3 4H3"/>` | circuit end; flag placeholder |
| `icon-controller` | `0 0 34 22` | same as `icon-gamepad` | circuit controls |

No icon traces any logo.

---
## Design Tokens

```css
:root {
  /* color */
  --bg-base: #251F2B;
  --bg-deep: #1D1721;
  --accent-red: #C21515;
  --accent-magenta: #46123B;
  --text-primary: #FFFFFF;
  --text-secondary: rgba(255, 255, 255, 0.8);
  --text-muted: rgba(255, 255, 255, 0.6);       /* (spec) */
  --frame-color: #FFFFFF;                      /* drawn at --frame-opacity */
  --frame-opacity: 0.35;
  --frame-opacity-hover: 0.8;
  --frame-strong: rgba(255, 255, 255, 0.5);    /* (spec) replaces #555555 on inputs */
  --border-key: rgba(255, 255, 255, 0.2);
  --border-input: #555555;                     /* observed; not used for borders in the build */
  --accent-success: #D5FF95;
  --accent-danger: #FF6A7C;
  --accent-text-danger: #FF87A2;
  --accent-peach: #FFC67B;
  --accent-rose: #FFCECA;
  --selection-bg: #FFFFFF;
  --selection-fg: #251F2B;
  --scrim: rgba(29, 23, 33, 0.55);             /* (spec) behind menu/modals */

  /* gradients */
  --grad-page: radial-gradient(farthest-side at 0 0, #251F2B, #1D1721);
  --grad-panel: radial-gradient(ellipse at top left, #251F2B, #1D1721);
  --grad-accent: radial-gradient(ellipse at top right, #C21515, #46123B);
  --grad-highlight: linear-gradient(to top, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.06));
  --grad-touch: linear-gradient(rgba(29, 23, 33, 0), rgba(29, 23, 33, 0.6));

  /* type */
  --font-body: "Nunito", "Trebuchet MS", Arial, sans-serif;
  --font-display: "Amatic SC", "Nunito", cursive;
  --root-size: 20px;          /* 18px ≤ 520px, 16px ≤ 440px */
  --fs-title: 2.5rem;
  --fs-subtitle: 1.7rem;
  --fs-body: 1rem;
  --fs-small: 0.8rem;
  --fs-name-tag: 25px;
  --fs-name-tag-placeholder: 14px;
  --lh-body: 1.4;             /* (spec) */
  --tracking-name-tag: 8px;

  /* space */
  --s-3: 3px;
  --s-4: 4px;
  --s-5: 5px;
  --s-6: 6px;
  --s-8: 8px;
  --s-10: 10px;
  --s-12: 12px;
  --s-15: 15px;
  --s-16: 16px;
  --s-20: 20px;
  --s-25: 25px;
  --s-30: 30px;
  --s-40: 40px;
  --s-50: 50px;
  --s-60: 60px;
  --panel-pad: 25px 40px 40px;   /* 20px 30px 30px ≤870; 15px 20px 20px ≤520; 10px 15px 15px ≤440 */
  --menu-w: min(1000px, calc(100% - 120px));
  --menu-h: min(600px, calc(100% - 120px));
  --toast-w: min(350px, calc(100% - 40px));
  --button-h: 58px;               /* 50px ≤520; 45px ≤440 */
  --tab-w: 56px;                  /* (spec) edge tab width */
  --tab-h: 44px;                  /* observed 44px hit area */
  --rail-item: 50px;              /* (spec) */
  --input-side: 62px;             /* flag and icon-submit cells */

  /* radius, shadow */
  --radius-key: 4px;
  --radius-sm: 6px;
  --radius: 8px;
  --radius-pill: 15px;
  --radius-round: 50%;
  --shadow-flag: 0 0 4px rgba(0, 0, 0, 0.44);
  --shadow-tab: 0 0 4px rgba(37, 31, 43, 0.47);
  --focus-ring: 0 0 0 2px #1D1721, 0 0 0 4px #FFCECA; /* (spec) */

  /* motion */
  --ease-spring: cubic-bezier(0.49, 2.2, 0.53, 0.75);
  --ease-toast-in: cubic-bezier(0.4, 1.6, 0.65, 1);
  --ease-toast-out: cubic-bezier(0.42, 0, 0.47, -0.55);
  --ease-out: cubic-bezier(0.25, 0.8, 0.25, 1);    /* (spec) fades */
  --dur-instant: 100ms;
  --dur-hover: 150ms;
  --dur-panel: 300ms;
  --dur-toast-out: 450ms;
  --dur-toast-in: 600ms;
  --dur-camera: 600ms;            /* (spec) */
  --dur-map-bounce: 1s;
  --delay-map-bounce: 0.5s;
  --toast-hold: 4000ms;           /* (spec) */

  /* layers */
  --z-game: 0;
  --z-world-labels: 1;
  --z-touch: 10;
  --z-triggers: 20;
  --z-menu: 30;
  --z-modals: 40;
  --z-notifications: 50;
  --z-skip: 60;
  --z-tooltip: 70;

  /* breakpoints (desktop-first, max-width; cannot be variables):
     @media (max-width: 1100px)
     @media (max-width: 870px)
     @media (max-width: 800px)      (spec: the "medium" menu switch)
     @media (max-width: 520px)
     @media (max-width: 440px)
     @media (max-width: 360px)
     @media (max-height: 620px)
     @media (max-height: 540px)
     @media (orientation: portrait) */
}

html { font-size: var(--root-size); }
@media (max-width: 520px) { :root { --root-size: 18px; --button-h: 50px; } }
@media (max-width: 440px) { :root { --root-size: 16px; --button-h: 45px; } }
@media (max-width: 870px) { :root { --panel-pad: 20px 30px 30px; } }
@media (max-width: 520px) { :root { --panel-pad: 15px 20px 20px; } }
@media (max-width: 440px) { :root { --panel-pad: 10px 15px 15px; } }
@media (max-width: 800px) { :root { --menu-w: min(600px, calc(100% - 20px)); --menu-h: calc(100% - 90px); } }
```

---

## Layout & Grid

- **Max content width:** none for the page (full viewport). The menu
  box is `var(--menu-w)` × `var(--menu-h)`, centered.
- **Page gutter:** none; overlays measure from the viewport edges
  (tabs `right: 0`, toasts `top: 20px`, menu 60px margin each side at
  desktop by virtue of `calc(100% - 120px)`).
- **Grid:** no CSS grid on the page. Fixed layers:

```css
html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; background: var(--grad-page); color: var(--text-primary); }
.game, .menu, .modals { position: fixed; top: 0; left: 0; width: 100%; height: 100%; }
.game { overflow: hidden; z-index: var(--z-game); }
.game canvas { display: block; width: 100%; height: 100%; touch-action: none; }
```

  Inside the menu: `.inner` is `display: flex`; `.navigation` is an
  absolutely positioned column to the left of `.inner`; `.container`
  is `display: flex` with `.previews` `width: 50%` and `.contents`
  `width: 50%`.
- **Breakpoints:** desktop-first. The build MUST write desktop styles
  as the base and use `max-width` / `max-height` / `orientation`
  queries only, matching the observed list:

| Name | Media query | What it changes |
| --- | --- | --- |
| large | `@media (max-width: 1100px)` | rail items 44px (spec), preview art scale |
| panel-md | `@media (max-width: 870px)` | panel padding 20/30/30 |
| medium | `@media (max-width: 800px)` | menu becomes one column: previews hidden, rail horizontal above the panel (spec placement) |
| small | `@media (max-width: 520px)` | root 18px, button 50px, padding 15/20/20 |
| xsmall | `@media (max-width: 440px)` | root 16px, button 45px, padding 10/15/15 |
| tiny | `@media (max-width: 360px)` | rail icons 18px, rail item 40px (spec) |
| short | `@media (max-height: 620px)` | menu height `calc(100% - 40px)`, title margin halves (spec) |
| very short | `@media (max-height: 540px)` | rail items 40px, touch buttons 48px (spec) |
| portrait | `@media (orientation: portrait)` | camera FOV 46 instead of 32 (JS), map modal square fits width |

- **Vertical rhythm:** none; panels own their padding. Paragraph
  spacing inside panels: `p + p { margin-top: 0.75em; }` (spec),
  `.title { margin: 0 0 0.4em; }` (spec).

Layout in prose, back to front: `.game` canvas fills the viewport →
`.touch-buttons` along the bottom (touch devices only) → two edge tabs
on the right edge → `.menu` (hidden until opened) → `.modals`
(map / circuit-end / community, hidden) → `.notifications` stack at top
centre → `.skip-link` (keyboard only).

---

## Page Blueprint

There are no scrolling sections; each "section" below is a fixed layer
in DOM order.

### 1. Game (`#game`)

- **Purpose:** the 3D world that is the homepage.
- **Box:** `div.game#game` fixed full viewport, `z-index: var(--z-game)`,
  background transparent (the `html` radial shows through the
  transparent canvas). Contains `canvas.js-canvas#world`
  (`role="img"`, `aria-label` from `game.canvas_label`, `tabindex="0"`
  so keyboard driving works when it has focus; keys are also listened
  on `window`).
- **Contents:** `h1.sr-only` (copy `game.h1`) and `p.sr-only#game-help`
  (copy `game.help`) referenced by the canvas `aria-describedby`.
- **Decoration:** none in HTML. The in-world hint (arrow keys painted
  on the ground in front of the platform) is a canvas texture inside
  the scene (Behavior & State → 3D world).
- **Motion:** render loop; camera follow; zone pulses.
- **Responsive:** canvas always 100 % × 100 %; renderer resized on
  `resize`; FOV 32° landscape, 46° portrait (spec).
- **Fallback:** if Three.js is missing or WebGL fails, the same canvas
  gets a 2D drawing (Behavior → Fallback scene) and a toast with
  `toast.no3d`.

### 2. Edge tabs (`.menu-trigger`, `.map-trigger`)

- **Purpose:** open the menu and the map; the only HTML visible at load.
- **Box:** `button.menu-trigger#menu-trigger` and
  `button.map-trigger#map-trigger`, `position: fixed; right: 0;` top
  `20px` and `70px`, `width: var(--tab-w); height: var(--tab-h);`
  `z-index: var(--z-triggers)`, `display: none` until
  `html.is-started` (observed), then `display: block`.
- **Contents:** `span.button-inner` (the painted tab) → `span.icon-container`
  → hamburger (`span.icon > span.line ×3`) or `svg.icon-map` (26×26).
  Labels via `aria-label` (`menu.open` / `menu.close`, `map.open`).
- **Decoration:** `--grad-accent`, left radius 8px, frame
  `inset: 3px 0 3px 3px; border-right: none`.
- **Motion:** hover outward slide 4px; tabs slide fully off-screen
  (`translateX(100%)`) while the map modal is open (observed) and while
  any modal is open (spec).
- **Responsive:** unchanged at all sizes; at ≤ 540px height the map tab
  top is `62px` (spec) so both fit.

### 3. Notifications (`#notifications`)

- **Purpose:** achievement and system toasts.
- **Box:** `div.notifications#notifications`, `position: fixed;
  top: 20px; left: calc(50% - var(--toast-w) / 2); width: var(--toast-w);
  z-index: var(--z-notifications); pointer-events: none;` flex column,
  gap `--s-10`. `role="status" aria-live="polite"`.
- **Contents:** zero or more `div.notification` (Components → Toast).
- **Responsive:** `--toast-w` keeps 20px side margins under 390px.

### 4. Menu (`#menu`)

- **Purpose:** the portfolio content in seven sections.
- **Box:** `div.menu#menu` fixed full viewport, `z-index:
  var(--z-menu)`, `display: flex; align-items: center;
  justify-content: center;` background `var(--scrim)` (spec dim over the
  still-rendering scene), `role="dialog" aria-modal="true"
  aria-labelledby="menu-title"`. Hidden state: `visibility: hidden;
  opacity: 0;` open (`.is-open`): `visibility: visible; opacity: 1;`
  transition `opacity var(--dur-panel) var(--ease-out)`.
- **Inner box:** `div.inner` `position: relative; width: var(--menu-w);
  height: var(--menu-h); display: flex;` translateY(20px) → 0 on open
  (`--dur-panel` `--ease-spring`, spec).
- **Children (DOM order):**
  1. `h2.sr-only#menu-title` (copy `menu.title_sr`).
  2. `div.navigation[role="tablist"][aria-orientation="vertical"]`
     — `position: absolute; right: calc(100% + 10px); top: 0;
     display: flex; flex-direction: column; gap: var(--s-10);`. Seven
     `button.navigation-item[role="tab"]` with `data-name` = `home`,
     `options`, `controls`, `achievements`, `circuit`, `whispers`,
     `behindTheScene`; each `aria-controls="content-<name>"`,
     `aria-label` from `menu.nav.<name>`, holds its icon (Iconography).
  3. `div.container` (`flex: 1; display: flex; min-width: 0;`):
     - `div.previews` (`position: relative; width: 50%; background:
       var(--grad-panel); overflow: hidden;` frame `::after`) holding
       seven `div.preview[data-name]`, each `position: absolute;
       inset: 0; opacity: 0;` with a `div.preview-art.preview-art--<name>`
       (generated art, Substitution plan) `width: 100%; height: 100%;`.
     - `div.contents` (`position: relative; width: 50%;`) holding seven
       `section.content#content-<name>[role="tabpanel"]`, each
       `position: absolute; inset: 0; opacity: 0; pointer-events: none;
       transform: translateY(20px);` → `.is-visible`: `opacity: 1;
       pointer-events: auto; transform: none;`. Inside, a
       `div.content-inner` (`height: 100%; overflow-y: auto;
       padding: var(--panel-pad); background: var(--grad-panel);
       position: relative;` frame `::after`).
  4. `button.close.js-close#menu-close` — `position: absolute;
     top: 10px; right: 10px;` 40×40, `icon-close` 24px, `aria-label`
     `menu.close`.
- **Section contents** (each starts with `h2.title` from the copy deck):
  - `home`: `menu.home.title`, three `p` (`menu.home.p1..p3`), and a
    `p.small` line of key chips (`menu.home.keys`) built with `.key`.
  - `options`: `menu.options.title`; a `div.options` list of rows
    (`div.option` = label left, control right, `display: flex;
    justify-content: space-between; align-items: center; gap:
    var(--s-20); padding: var(--s-10) 0; border-bottom: 1px solid
    rgba(255,255,255,0.1)` spec): Audio (`button.button.is-small.toggle`
    with audio icon, `aria-pressed`), Quality (`toggle`, High/Low),
    Renderer (`button.button.is-small.is-disabled` "WebGL", disabled),
    Respawn (`button.button.is-small`), Reset progress
    (`button.button.is-small.is-danger`), Server (`p.text-danger.small`
    with `icon-warning`, copy `menu.options.server`).
  - `controls`: `menu.controls.title`; `div.tabs` (Components → Tabs)
    with three tabs and three tables.
  - `achievements`: `menu.ach.title`; `p.small` play time
    (`menu.ach.time_label` + `span.js-play-time`); `h3.subtitle`
    `menu.ach.rewards`; `div.rewards` (6 × Reward tile); `h3.subtitle`
    `menu.ach.list`; `ul.achievements` (6 × `li.achievement`); 
    `button.button.is-small.is-danger` `menu.ach.reset`.
  - `circuit`: `menu.circuit.title`; `p` `menu.circuit.p1`;
    `p.text-danger.small` with warning icon `menu.circuit.offline`;
    `table.leaderboard` (5 rows: rank, tag, time); `div.button-row`
    with Restart (`icon-restart`), End (`icon-flag`), Controls
    (`icon-controller`) buttons.
  - `whispers`: `menu.whispers.title`; `p` `menu.whispers.p1`; `ul.rules`
    (3 `li.small`); `form.input-group.is-message` (Components → Input
    group); `ul.whispers-recent` (3 `li` with `.flag` chip + text).
  - `behindTheScene`: `menu.bts.title`; `p` `menu.bts.p1`; `ul.credits`
    (6 `li`: tool name + one-line role); `button.button.is-small`
    `menu.bts.community` (opens the community modal); `p.signature`
    `menu.bts.sign` (right-aligned, `font-family: var(--font-display);
    font-size: 1.7rem`).
- **Motion:** open/close; preview crossfade 300ms with 300ms delay on
  the leaving tile; content slide with `--ease-spring`; camera move in
  the scene (Behavior → Menu).
- **Responsive (≤ 800px, spec):** `.inner { flex-direction: column; }`
  `.navigation { position: static; flex-direction: row;
  justify-content: center; margin-bottom: var(--s-10); order: -1; }`
  (rail moves above the panel, `aria-orientation="horizontal"` set by
  JS), `.previews { display: none; }`, `.contents { width: 100%;
  flex: 1; }`, `.container { flex: 1; min-height: 0; }`.

### 5. Modals (`#modals`)

- **Purpose:** map, circuit-end and community dialogs.
- **Box:** `div.modals#modals` fixed full viewport, `z-index:
  var(--z-modals)`, `display: none;` → `.is-displayed { display: flex;
  align-items: center; justify-content: center; background:
  var(--scrim); }` (observed display switch); each `div.modal` is
  `opacity: 0` → `.is-visible { opacity: 1 }` with `transition: opacity
  var(--dur-panel)` (observed).
- **Children:**
  1. `div.modal.modal--map[data-name="map"][role="dialog"][aria-modal="true"][aria-labelledby="map-title"]`:
     `position: absolute; inset: 60px;` (spec; 20px ≤ 800px) containing
     `h2.sr-only#map-title` (`map.title_sr`), `div.map-container`
     (`position: absolute; inset: 0; overflow: hidden; background:
     var(--grad-panel);` frame) → `canvas.map-texture#map-canvas`
     (`width: 100%; height: 100%; object-fit: contain`) +
     `div.player#map-player` (Components → Map marker) +
     `button.close.js-close` (top-right, 10px).
  2. `div.modal.modal--circuit-end[data-name="circuit-end"]` (same
     ARIA pattern, `aria-labelledby="ce-title"`): `div.content`
     (`width: min(560px, calc(100% - 40px)); padding: var(--panel-pad);
     background: var(--grad-panel); position: relative;` frame) →
     `h2.title#ce-title` (`modal.ce.title`), `p` (`modal.ce.p1` with the
     time in `strong.js-ce-time`), `form.input-group.is-name-tag`
     (flag cell, 3-letter input, text submit `modal.ce.submit`),
     `div.button-row` (Restart, End), `button.close`.
  3. `div.modal.modal--community[data-name="community"]`
     (`aria-labelledby="cm-title"`): `div.content` as above but
     `width: min(760px, calc(100% - 40px))` → `h2.title#cm-title`
     (`modal.cm.title`), `div.columns` (`display: grid;
     grid-template-columns: 1fr 1fr; gap: var(--s-30);` 1 column
     ≤ 520px) with two `div.column`, each: `div.title-container`
     (`span.line.left` + `h3.subtitle` + `span.line.right`; lines are
     `flex: 1; height: 1px; background: var(--frame-strong)`), `p`, and
     a `button.button` (`modal.cm.col1_cta` / `modal.cm.col2_cta`),
     `button.close`.
- **Responsive:** map inset 20px ≤ 800px; content widths clamp to
  viewport − 40px.

### 6. Touch buttons (`#touch-buttons`)

- **Purpose:** game actions on touch devices.
- **Box:** `div.touch-buttons#touch-buttons`, `position: fixed;
  left: 0; right: 0; bottom: 0; height: 0; pointer-events: none;
  z-index: var(--z-touch); display: none;` →
  `html.is-mode-touch .touch-buttons.is-active { display: block; }`
  (observed).
- **Contents:** `div.overlay` (`position: absolute; left: 0; right: 0;
  bottom: 0; height: 15vh; background: var(--grad-touch);`) and six
  `button.touch-button` (Components → Touch button) with
  `data-action` = `interact`, `unstuck`, `previous`, `next`, `open`,
  `close`, `aria-label` from `touch.<action>`. Placement (spec):
  `interact` bottom 24px right 24px (64px); `unstuck` bottom 100px right
  24px; `open` bottom 24px left 24px; `previous`/`next` only while the
  menu is open, at bottom 24px left/right of centre (`left: calc(50% -
  76px)` and `calc(50% + 12px)`); `close` only while menu/modal is open,
  bottom 24px right 24px (replaces `interact`).
- **Motion:** buttons fade/scale in 150ms when shown (spec).
- **Responsive:** 56px buttons ≤ 360px; 48px at ≤ 540px height.

### 7. No-JS fallback (`noscript`)

- **Purpose:** keep content reachable without JavaScript.
- **Box:** `<noscript>` containing `div.noscript-panel` styled like a
  visible menu panel: `position: fixed; inset: 40px; overflow: auto;
  background: var(--grad-panel); padding: var(--panel-pad);
  z-index: var(--z-menu);` frame; contains the `home` and `controls`
  text from the Copy deck (title + paragraphs) and `noscript.note`.
- **Responsive:** `inset: 10px` ≤ 520px.

### DOM skeleton

```html
<html lang="en" class="input-filter-intro">
<body>
  <a class="skip-link" href="#menu-trigger"></a>
  <main id="main">
  <div class="game" id="game">
    <h1 class="sr-only"></h1>
    <p class="sr-only" id="game-help"></p>
    <canvas class="js-canvas" id="world" role="img" aria-label="" aria-describedby="game-help" tabindex="0"></canvas>
  </div>
  <div class="touch-buttons" id="touch-buttons">
    <div class="overlay"></div>
    <button class="touch-button" data-action="interact"><svg/></button> ×6 (interact, unstuck, previous, next, open, close)
  </div>
  <nav class="triggers" aria-label="Game">
  <button class="menu-trigger js-menu-trigger" id="menu-trigger" aria-expanded="false" aria-controls="menu">
    <span class="button-inner"><span class="icon-container"><span class="icon"><span class="line"></span><span class="line"></span><span class="line"></span></span></span></span>
  </button>
  <button class="map-trigger js-map-trigger" id="map-trigger" aria-expanded="false" aria-controls="modal-map">
    <span class="button-inner"><span class="icon-container"><svg class="icon-map"/></span></span>
  </button>
  </nav>
  <div class="menu js-menu" id="menu" role="dialog" aria-modal="true" aria-labelledby="menu-title">
    <div class="inner">
      <h2 class="sr-only" id="menu-title"></h2>
      <div class="navigation" role="tablist" aria-orientation="vertical">
        <button class="navigation-item" role="tab" data-name="home" aria-controls="content-home" aria-selected="true"><span class="button-inner"><svg/></span></button> ×7
      </div>
      <div class="container">
        <div class="previews"><div class="preview is-visible" data-name="home"><div class="preview-art preview-art--home"></div></div> ×7</div>
        <div class="contents">
          <section class="content is-visible" id="content-home" role="tabpanel" data-name="home"><div class="content-inner"><h2 class="title"></h2> … </div></section> ×7
        </div>
      </div>
      <button class="close js-close" id="menu-close"><svg class="icon-close"/></button>
    </div>
  </div>
  <div class="modals" id="modals">
    <div class="modal modal--map" id="modal-map" data-name="map" role="dialog" aria-modal="true" aria-labelledby="map-title">
      <h2 class="sr-only" id="map-title"></h2>
      <div class="map-container"><canvas class="map-texture" id="map-canvas"></canvas><div class="player" id="map-player"><span class="player__arrow"></span></div></div>
      <button class="close js-close"></button>
    </div>
    <div class="modal modal--circuit-end" id="modal-circuit-end" data-name="circuit-end" role="dialog" aria-modal="true" aria-labelledby="ce-title">
      <div class="content"><h2 class="title" id="ce-title"></h2><p></p><form class="input-group is-name-tag"></form><div class="button-row"></div><button class="close js-close"></button></div>
    </div>
    <div class="modal modal--community" id="modal-community" data-name="community" role="dialog" aria-modal="true" aria-labelledby="cm-title">
      <div class="content"><h2 class="title" id="cm-title"></h2><div class="columns"><div class="column"><div class="title-container"><span class="line left"></span><h3 class="subtitle"></h3><span class="line right"></span></div><p></p><button class="button"></button></div> ×2</div><button class="close js-close"></button></div>
    </div>
  </div>
  </main>
  <div class="notifications" id="notifications" role="status" aria-live="polite"></div>
  <noscript><div class="noscript-panel"> home + controls copy </div></noscript>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/0.158.0/three.min.js" defer></script>
  <script src="../../js/bruno-simon/script.js" defer></script>
</body>
</html>
```

The skip link targets the menu trigger (the first meaningful control);
its copy is `skip`.

---
## Components

### Frame (shared `::after`)

Every framed surface (`.button-inner`, `.previews`, `.content-inner`,
`.map-container`, `.modal .content`, `.notification`) uses:

```css
.framed { position: relative; }
.framed::after {
  content: "";
  position: absolute;
  inset: 3px;
  border: 1px solid var(--frame-color);
  border-radius: inherit;
  opacity: var(--frame-opacity);
  pointer-events: none;
  transition: opacity var(--dur-hover);
}
```

### Edge tab (`.menu-trigger`, `.map-trigger`)

- **Anatomy:** `button > span.button-inner.framed > span.icon-container > (span.icon > span.line×3 | svg.icon-map)`.
- **Sizes:** button `56×44px` (spec width; observed 44px hit height),
  transparent, no border. `.button-inner`: `position: absolute; inset: 0;
  left: 0; right: -8px;` (spec: 8px tucked past the edge so the slide
  never shows a gap), `border-radius: 8px 0 0 8px; background:
  var(--grad-accent);` frame `inset: 3px 0 3px 3px; border-right: none;`.
  `--hover-translate: 4px` (observed custom property).
- **Hamburger:** `.icon` `width: 20px; height: 14px; position:
  relative;` lines `position: absolute; left: 0; width: 100%;
  height: 2px; background: #FFFFFF; border-radius: 1px;` at `top: 0`,
  `6px`, `12px`. Open (menu `.is-open`): line 1 `top: 6px;
  transform: rotate(45deg)`, line 2 `opacity: 0`, line 3 `top: 6px;
  transform: rotate(-45deg)`, all `transition: transform, top, opacity
  var(--dur-panel) var(--ease-spring)`.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--grad-accent` | icon `#FFFFFF` | frame opacity .35 | `translateX(0)` | — |
| Hover (non-touch) | `--grad-accent` | `#FFFFFF` | frame opacity .8 | `translateX(calc(var(--hover-translate) * -1))` | `transform .15s .15s; frame opacity .15s` (observed) |
| Focus-visible | `--grad-accent` | `#FFFFFF` | frame opacity .8 + `box-shadow: var(--focus-ring)` on `.button-inner` | `translateX(-4px)` | same |
| Active / pressed | `--grad-accent` | `#FFFFFF` | frame opacity 1 | `translateX(-2px)` | `--dur-instant` |
| Open (menu) / hidden (map open) | `--grad-accent` | lines → X | — | map open: `translateX(100%)`, `transition-delay: 0` (observed) | `--dur-panel` |
| Disabled (input-filter cinematic) | — | — | — | — | `pointer-events: none` (observed for menu/modal/cinematic/intro filters; the sample only uses it while a modal is open) |

### Rail item (`.navigation-item`)

- **Anatomy:** `button[role=tab] > span.button-inner.framed > svg`.
- **Sizes:** `50×50px` (`--rail-item`, spec), radius `--radius` on all
  corners, icon 24px (`width: 24px; height: 24px; color: #FFFFFF`).
- **Background:** idle `var(--grad-panel)`; selected `var(--grad-accent)`.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--grad-panel` | icon `#FFFFFF` at opacity .7 | frame .35 | none | — |
| Hover (non-touch) | `--grad-panel` | icon opacity 1 | frame .8 | `translateX(-4px)` (outward, away from the panel) | `transform .15s; opacity .15s` |
| Focus-visible | `--grad-panel` | icon opacity 1 | `--focus-ring` | `translateX(-4px)` | same |
| Active / pressed | `--grad-panel` | icon opacity 1 | frame 1 | `translateX(-2px)` | `--dur-instant` |
| Selected (`aria-selected="true"`) | `--grad-accent` | icon opacity 1 | frame .35 | none | `background --dur-hover` |

  ≤ 800px the hover/focus translate is `translateY(-4px)` (rail is
  horizontal above the panel).

### Button (`.button`)

- **Anatomy:** `button.button > [svg.icon] + span.label`.
- **Sizes:** `display: inline-flex; align-items: center; gap:
  var(--s-10); height: var(--button-h); line-height: var(--button-h);
  padding: 0 16px; border: 1px solid var(--text-secondary);
  border-radius: var(--radius); color: var(--text-secondary);
  background: transparent; font: inherit; cursor: pointer;`
  `.is-small`: `padding: 0 12px` (spec). Icons `vertical-align:
  middle; position: relative; top: -1px;` (observed optical nudge).
- **Variants:** `.is-success` (text and border `--accent-success`),
  `.is-danger` (text and border `--accent-danger`), `.is-disabled`
  (dashed border `rgba(255,255,255,0.35)`, `cursor: not-allowed`,
  `aria-disabled="true"`), `.toggle[aria-pressed="true"]` (spec:
  border `--accent-success`, text `--accent-success`, label text from
  the copy deck "on" key).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `rgba(255,255,255,0.8)` | `1px solid rgba(255,255,255,0.8)` | none | — |
| Hover (`html:not(.is-mode-touch)` only) | `--grad-highlight` (spec) | `#FFFFFF` | `1px solid #FFFFFF` | none | `all .15s` (observed) |
| Focus-visible | transparent | `#FFFFFF` | border `#FFFFFF` + `--focus-ring` | none | same |
| Active / pressed | `rgba(255,255,255,0.08)` | `#FFFFFF` | `#FFFFFF` | `translateY(1px)` | `--dur-instant` |
| Disabled | transparent | `rgba(255,255,255,0.35)` | `1px dashed rgba(255,255,255,0.35)` | none | none; no pointer |

### Tabs (`.tabs`, controls panel)

- **Anatomy:**

```html
<div class="tabs js-tabs">
  <div class="tabs-navigation" role="tablist" aria-label="Input type">
    <button class="tab is-active" role="tab" aria-selected="true" aria-controls="tab-mk" data-tabs-name="mouse-keyboard">
      <span class="active-background"></span>
      <span class="icon-container"><svg class="icon icon-mouse-keyboard"/></span>
      <span class="label">Keyboard</span>
    </button>
    … touch, gamepad
  </div>
  <div class="tabs-content">
    <div class="tabs-content-item is-active" id="tab-mk" role="tabpanel"><table class="bindings">…</table></div> ×3
  </div>
</div>
```

- **Sizes:** nav `display: flex; margin-bottom: 30px;` (observed); tab
  `flex: 1; display: flex; flex-direction: column; align-items: center;
  justify-content: space-between; height: 60px; padding: 10px 0;`
  (observed) position relative; `.active-background` `position:
  absolute; inset: 0; border-radius: var(--radius); background:
  var(--grad-highlight); box-shadow: var(--shadow-tab); opacity: 0;`.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | icon opacity .35, label opacity .6 | none | none | — |
| Hover (non-touch) | none | icon .7, label 1 (observed same as active) | none | none | `opacity .15s` |
| Focus-visible | none | icon .7, label 1 | `--focus-ring`, radius 8px | none | — |
| Active / pressed | `.active-background` opacity .5 | as hover | none | none | — |
| Selected (`.is-active`) | `.active-background` opacity 1 | icon .7, label 1 (observed) | none | none | `opacity .15s` |

- **Bindings table:** `width: 100%; border-collapse: collapse;` rows
  `td` padding `8px 0` (spec), first column action text, second column
  right-aligned chips; zebra rows `tr:nth-child(odd) { background:
  var(--grad-highlight); }` (spec use of the observed highlight strip).

### Key chip (`.key`)

- `display: inline-block; padding: 0 4px; border: 1px solid
  var(--border-key); border-radius: var(--radius-key); font-weight: 700;`
  (observed), `font-size: var(--fs-small); line-height: 1.6;
  min-width: 1.6em; text-align: center;` (spec). Gamepad variants
  `.key.is-gamepad` are 30×30 circles (`border-radius: var(--radius-pill)`)
  with a geometric glyph (circle, cross, square, triangle drawn as
  inline SVG 14px). Static element; no states.

### Reward tile (`.reward`)

- **Anatomy:** `button.reward[data-paint] > span.picture + span.lock > svg.icon-lock` + `span.tooltip[role=tooltip]`.
- **Sizes:** `80×80px` (observed thumbnail size), radius `--radius-sm`,
  `.picture` fills it (generated paint swatch, Substitution plan).
  `.rewards { display: flex; flex-wrap: wrap; gap: var(--s-10); }`.
- **Lock:** `.lock { display: none; position: absolute; inset: 0;
  place-items: center; background: rgba(29,23,33,0.7); }`;
  `.is-locked .lock { display: grid; }` (observed).
- **Tooltip:** `position: absolute; bottom: calc(100% + 8px); left: 50%;
  transform: translateX(-50%); white-space: nowrap; padding: 6px 10px;
  background: var(--bg-deep); border-radius: var(--radius-sm);
  font-size: var(--fs-small); opacity: 0; pointer-events: none;
  z-index: var(--z-tooltip);` visible on hover and on focus-visible.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (unlocked) | swatch | — | `1px solid rgba(255,255,255,0.35)` | none | — |
| Hover | swatch | tooltip shown | `1px solid #FFFFFF` | `translateY(-2px)` | `.15s` |
| Focus-visible | swatch | tooltip shown | `--focus-ring` | `translateY(-2px)` | `.15s` |
| Active / pressed | swatch | — | `#FFFFFF` | `scale(0.96)` | `--dur-instant` |
| Current paint (`aria-pressed="true"`) | swatch | — | `2px solid var(--accent-success)` | none | — |
| Locked (`.is-locked`, `aria-disabled="true"`) | swatch under 70 % scrim + lock | tooltip shows the unlock rule | dashed 35 % | none | `cursor: not-allowed` (observed) |

### Achievement row (`.achievement`)

- `li.achievement` `display: flex; align-items: center; gap:
  var(--s-10); padding: 8px 0; border-bottom: 1px solid
  rgba(255,255,255,0.1);` → `span.state` 20×20 (check icon
  `--accent-success` when `.is-unlocked`, else a 10px hollow circle in
  `--text-muted`) + `span.name` (700) + `span.small.desc`
  (`--text-muted`, pushed right with `margin-left: auto`).

### Input group (`.input-group`)

- **Anatomy:** `form.input-group > button.input-flag + input.input-text + button.submit`.
- **Sizes:** `display: flex; height: var(--button-h);` cells:
  `.input-flag` `width: var(--input-side)` (62px), `.input-text`
  `flex: 1; min-width: 0; padding: 0 16px; background: transparent;
  border: 0; color: #FFFFFF;`, `.submit` `width: 62px` when icon-only
  (`.has-icon`) or `padding: 0 20px` with text. Borders `1px solid
  var(--frame-strong)` top and bottom on every cell; first cell
  `border-left` and `border-radius: 8px 0 0 8px`; last cell
  `border-right` and `border-radius: 0 8px 8px 0`; cells separated by
  `border-left: 1px solid var(--frame-strong)` (observed structure;
  `#555555` color raised to `--frame-strong`).
- **Variants:** `.is-message` (full width; text input
  `maxlength="30"`, placeholder `menu.whispers.placeholder`);
  `.is-name-tag` (input `width: 100px; maxlength="3";
  text-transform: uppercase; font-size: 25px; font-weight: 700;
  letter-spacing: 8px; text-align: center;` placeholder 14px with
  `padding-left: 4px` — observed values).
- **Flag cell (spec):** a 27×18px chip `.flag` with
  `box-shadow: var(--shadow-flag)` and a neutral two-band pattern
  `linear-gradient(180deg, #FFCECA 0 50%, #46123B 50% 100%)`; clicking
  cycles through 4 such patterns (Substitution plan). No national flags.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | input `#FFFFFF`; placeholder `rgba(255,255,255,0.6)`; submit `rgba(255,255,255,0.6)` | `--frame-strong` | none | — |
| Hover (non-touch) | `--grad-highlight` on the hovered cell | — | — | none | `.15s` |
| Focus-visible (input or buttons) | transparent | — | the group gets `box-shadow: var(--focus-ring)` via `:focus-within` | none | — |
| Valid (`.is-valide`, observed class name) | transparent | input `#FFCECA`, submit icon stroke `#FFCECA` | `#FFCECA` | none | `.15s` |
| Disabled (sending) | transparent | 35 % | dashed | none | — |

### Close button (`.close`)

- 40×40px transparent button, `icon-close` 24px white, `position:
  absolute; top: 10px; right: 10px;`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | icon opacity .8 | none | none | — |
| Hover | transparent | icon opacity 1 | none | `rotate(90deg)` | `transform var(--dur-panel) var(--ease-spring)` |
| Focus-visible | transparent | opacity 1 | `--focus-ring`, radius 8px | `rotate(90deg)` | same |
| Active / pressed | transparent | opacity 1 | none | `rotate(90deg) scale(0.9)` | `--dur-instant` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Toast (`.notification`)

- **Anatomy:**

```html
<div class="notification framed">
  <span class="notification__icon"><svg class="icon-medal"/></span>
  <div class="notification__text"><p class="notification__title"></p><p class="notification__body"></p></div>
</div>
```

- **Sizes:** `width: 100%; display: flex; gap: var(--s-12);
  align-items: center; padding: 12px 20px 15px 15px;` (observed)
  `background: var(--grad-panel); border-radius: var(--radius);
  pointer-events: auto;` icon 28px, `color: var(--accent-peach)`.
- **Motion:** initial `transform: translateY(calc(-100% - 20px));` →
  `.is-visible` `transform: translateY(0); transition: transform
  .6s var(--ease-toast-in);` → `.is-leaving` `transform:
  translateY(calc(-100% + 20px)) scale(0); transition-timing-function:
  var(--ease-toast-out); transition-duration: .45s;` (all observed).
  Removed from the DOM on `transitionend` of the leave.
- **States:** visible / leaving only; not focusable.

### Map marker (`.player`)

- `div.player` `position: absolute; width: 80px; height: 80px;
  top: -40px; left: -40px;` (observed negative half-size offset; the
  observed 160px WebP is shown at 80px, spec) moved with
  `transform: translate(Xpx, Ypx)`. Child `span.player__arrow`: a
  CSS triangle (`width: 0; height: 0; border-left: 10px solid
  transparent; border-right: 10px solid transparent; border-bottom:
  22px solid #FFFFFF;` centered, rotated to the car heading).
  `::after` ring: `position: absolute; inset: 22px; border-radius: 50%;
  border: 2px solid var(--accent-rose);` — this ring runs
  `map-player-animation` when `.is-bouncing` (observed selector
  `.player.is-bouncing:after`).

### Touch button (`.touch-button`)

- 64×64px circle (`border-radius: var(--radius-round)`), background
  `var(--grad-accent)`, frame `inset: 3px` circular, icon 26px white,
  `pointer-events: auto; position: absolute;`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--grad-accent` | icon `#FFFFFF` | frame .35 | none | — |
| Hover | n/a (touch) | — | — | — | — |
| Focus-visible | `--grad-accent` | `#FFFFFF` | `--focus-ring` | none | — |
| Active / pressed | `--grad-accent` | `#FFFFFF` | frame 1 | `scale(0.92)` | `--dur-instant` |
| Hidden (not relevant to state) | — | — | — | `scale(0.6)`, opacity 0, `visibility: hidden` | `.15s` |

### Skip link (`.skip-link`)

- `position: fixed; left: 16px; top: -80px; z-index: var(--z-skip);
  padding: 10px 16px; background: var(--grad-accent); color: #FFFFFF;
  border-radius: var(--radius); font-weight: 700;` → `:focus` `top: 16px`.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Three.js | r183 | `REVISION = "183"` in `index-ORr3L4no.js`; ~186 `THREE.*` references | WebGLRenderer and WebGPURenderer (39 mentions); TSL materials; Options toggles WebGPU |
| GSAP | 3.12.5 | `gsap.version = "3.12.5"` in the bundle | camera and UI tweens |
| Howler.js | 2.x | `Howler`, `Howl`, `HowlerGlobal` in the bundle | engine, jukebox and ambient audio; Options audio toggle calls `Howler.mute()` |
| Rapier (3D) | not visible | chunk `rapier-BmPn8Tpt.js` (~230 KB) via `__vitePreload` | vehicle physics |
| lil-gui | not visible | `.mini-panel-content .item-row` styles | debug panel |
| Draco / KTX2 loaders | bundled | `draco_decoder.wasm`, `KTX2Loader`, `setDRACOLoader` | compressed GLB and KTX2 textures |
| Vite | inferred | `__vitePreload`, `import.meta.url` | build tool; no UI framework |
| Google Fonts | n/a | stylesheet link for Amatic SC 700 + Nunito 400/700/900, `display=block` | as in the build |
| Google Analytics (gtag) | n/a | inline gtag script | not in the sample |

Runtime resources named in the original's loader (models: vehicle,
playground, terrain, scenery, areas, bushes, birch/oak/cherry trees,
flowers, bricks, fences, benches, explosive crates, lanterns, pole
lights, tornado path, respawns; ~22 KTX2 textures) are listed in Assets.

**Build allowances:**

- The sample MAY load exactly one library:
  `https://cdnjs.cloudflare.com/ajax/libs/three.js/0.158.0/three.min.js`
  (Three.js r158, classic global build exposing `window.THREE`),
  with `defer`, placed before `script.js` (also `defer`) so execution
  order is preserved. Use only APIs that exist in r158 and r128 alike
  where possible (`Scene`, `PerspectiveCamera`, `WebGLRenderer`,
  `Group`, `Mesh`, `BoxGeometry`, `CylinderGeometry`, `ConeGeometry`,
  `IcosahedronGeometry`, `TorusGeometry`, `PlaneGeometry`,
  `CircleGeometry`, `BufferGeometry`, `Points`, `PointsMaterial`,
  `MeshStandardMaterial`, `MeshBasicMaterial`, `HemisphereLight`,
  `DirectionalLight`, `PointLight`, `Fog`, `Color`, `Vector3`,
  `CatmullRomCurve3`, `CanvasTexture`, `Sprite`, `SpriteMaterial`,
  `Raycaster`, `Plane`). The r158 classic build logs one deprecation
  `console.warn`; that is acceptable.
- No GSAP (tweens are done in the render loop or with CSS), no Howler
  (no audio), no Rapier (hand-written kinematics), no loaders, no
  postprocessing, no WebGPU.
- **If Three.js fails to load** (`typeof THREE === 'undefined'`) or
  `WebGLRenderer` throws (wrap construction in `try/catch`), the page
  MUST still work: run the 2D fallback scene (Behavior → Fallback
  scene), keep the menu, map (drawn in 2D), toasts and touch buttons
  working, add `html.is-started`, and show toast `toast.no3d`. No
  uncaught errors.
- No other network requests except Google Fonts.

---
## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `map-player-animation` | `css/index-Di03QkGT__63faf864.css` (single-line bundle) | 1s, delay 0.5s | default (`ease`) | `.player.is-bouncing::after` |
| `tab-in` | (spec) | 600ms | `--ease-toast-in` | `html.is-started` (edge tabs appear) |
| `zone-hint` | (spec; HTML-free, used only by the fallback scene's CSS-drawn hint) | 1.6s | ease-in-out infinite | fallback only |

```css
@keyframes map-player-animation {      /* observed steps */
  0%   { transform: scale(1); }
  20%  { transform: scale(1.2); }
  40%  { transform: scale(1); }
  60%  { transform: scale(1.2); }
  80%  { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes tab-in {                    /* (spec) */
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
}
@keyframes zone-hint {                 /* (spec) */
  0%, 100% { opacity: 0.4; }
  50%      { opacity: 1; }
}

.player.is-bouncing::after { animation: map-player-animation var(--dur-map-bounce) var(--delay-map-bounce); }
html.is-started .menu-trigger .button-inner { animation: tab-in 600ms var(--ease-toast-in) both; }
html.is-started .map-trigger .button-inner  { animation: tab-in 600ms var(--ease-toast-in) 120ms both; }
```

Observed CSS transitions the build reproduces:

| Property | Selector (build) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `transform` | `.menu-trigger .button-inner` (hover) | .15s, delay .15s | default | hover |
| `opacity` | `.framed::after` | .15s | default | hover |
| `opacity` | `.preview` | .3s, delay .3s (leaving) / 0 (entering) | default | section change |
| `transform`, `opacity` | `.content` | .3s | `--ease-spring` | section change |
| `opacity` | `.modal` | .3s | default | open/close |
| `transform` | `.notification` | .6s in / .45s out | `--ease-toast-in` / `--ease-toast-out` | show/leave |
| `transform` | `.map-trigger .button-inner` | .3s, delay 0 | `--ease-spring` | map open |
| all | `.button` | .15s | default | hover |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| Three.js (rAF) | render loop | always (paused when tab hidden) | one `requestAnimationFrame` ticker drives everything (observed `Ticker`) |
| Three.js | camera follow | every frame | exponential lerp toward the car offset |
| Three.js | camera menu framing | menu open/close | 600ms (spec) offset blend |
| Three.js | car idle bob, wheels, steering, body roll | every frame | kinematic, not physics |
| Three.js | zone ring pulse | every frame | scale and opacity oscillation |
| Three.js | crate knock | car contact | impulse + gravity |
| Three.js | intro reveal | first frame | world scales up from 0.85 and fades from the fog (spec) |
| JS + CSS | toast enter/leave | achievement unlock | class toggles |
| JS + CSS | map marker bounce | rounded map position changes | class re-trigger |

Step lists:

**`intro`** (starts on the first rendered frame; `t = 0`):

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 1200ms | `world` group | `scale 0.85 → 1` (uniform) | easeOutCubic `1 - (1 - p)^3` | — |
| 0 | 1200ms | `scene.fog` | `near 0 → 25`, `far 10 → 75` | easeOutCubic | — |
| 0 | 1200ms | camera offset | `(8,12,12) × 1.6 → (8,12,12)` | easeOutCubic | — |
| 900ms | 0 | `html` | add `is-started` (tabs animate in with `tab-in`) | — | — |
| 1400ms | 300ms | ground hint texture | opacity 0 → 0.9 | linear | — |

**`menu-camera`** (on menu open; reverse on close):

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 600ms | camera offset | follow offset `(8, 12, 12)` → behind-car offset `(Math.sin(h) * 7, 4.5, Math.cos(h) * 7)` (h = car heading; the car faces `(-sin h, 0, -cos h)`) | easeInOutCubic `p < .5 ? 4p³ : 1 - (-2p + 2)³ / 2` | — |
| 0 | 300ms | `.menu` | opacity 0 → 1 | `--ease-out` | — |
| 0 | 300ms | `.menu .inner` | `translateY(20px) → 0` | `--ease-spring` | — |
| 0 | 300ms | `.preview.is-visible`, `.content.is-visible` | see section change | — | — |

**`section-change`** (rail click or next/previous):

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 300ms | leaving `.preview` | opacity 1 → 0, delay 300ms | linear | — |
| 0 | 300ms | entering `.preview` | opacity 0 → 1 | linear | — |
| 0 | 300ms | leaving `.content` | opacity 1 → 0, `translateY(0) → translateY(-20px)` | `--ease-spring` | — |
| 0 | 300ms | entering `.content` | opacity 0 → 1, `translateY(20px) → 0` | `--ease-spring` | — |

**`toast`**: insert → next frame add `.is-visible` (600ms in) → after
`--toast-hold` (4000ms) add `.is-leaving` (450ms out) → remove on
`transitionend`. Max 3 toasts; a 4th forces the oldest to leave.

### Page transitions

N/A — single page. State changes are overlays toggled by classes on
`html` and on `.menu` / `.modals` (see Behavior & State).

---

## Behavior & State

### Input-filter state machine

- **Elements:** `html`.
- **State:** `mode` ∈ `intro | wandering | menu | modal | cinematic`;
  exactly one class `input-filter-<mode>` on `html` (observed class
  names). Initial `intro` (set in the HTML). Also `html.is-started`
  (after intro), `html.is-mode-touch` (after the first touch event, or
  at boot when `matchMedia('(pointer: coarse)').matches`).
- **Events → transitions:**
  - `intro` + any drive input (key or touch drive) → `wandering`.
  - `intro|wandering` + menu trigger / `Escape` (when nothing open) /
    zone entry → `menu`.
  - `intro|wandering` + map trigger / `M` → `modal` (map).
  - `menu` + rail "community" button → `modal` (community); closing it
    returns to `menu`.
  - `menu|modal` + close / `Escape` / touch `close` → previous mode
    (`wandering` if the car has moved, else `intro`).
  - `cinematic` is reserved (not used in the sample).
- **Rule:** drive inputs are ignored unless mode is `intro` or
  `wandering` (observed purpose of the input filters). Edge tabs get
  `pointer-events: none` in `modal` mode.

### Boot

- **Elements:** `#world`, `html`.
- **Pseudo-code:**
  1. Read `reduce = matchMedia('(prefers-reduced-motion: reduce)').matches`.
  2. If `window.THREE` exists, try `initThree()`; on failure or absence
     run `initFallback()`.
  3. Build menu, tabs, rewards, achievements list, toasts, map.
  4. Start the loop. On the first frame run `intro` (or, with `reduce`,
     jump to its end state and add `is-started` at once).
  5. `document.fonts.load('700 96px "Amatic SC"')` (timeout 1500ms) →
     draw zone label textures.
- **Edge cases:** `visibilitychange` hidden → stop the loop; visible →
  resume with `dt` reset. No JS → `noscript` panel.

### 3D world (Three.js stand-in for the original scene)

- **Renderer:** `new THREE.WebGLRenderer({ canvas, antialias: true,
  alpha: true, powerPreference: 'high-performance' })`;
  `setClearColor(0x000000, 0)` (transparent, so `--grad-page` shows as
  the sky); `setPixelRatio(Math.min(devicePixelRatio, quality ===
  'high' ? 2 : 1))`; `shadowMap.enabled = quality === 'high'`;
  `shadowMap.type = THREE.PCFSoftShadowMap`.
- **Scene:** `scene.fog = new THREE.Fog(0x251F2B, 25, 75)`.
- **Camera:** `PerspectiveCamera(32, w / h, 0.1, 200)` (46 in portrait);
  follow offset `(8, 12, 12)` from the car; look-at `car + (0, 0.6, 0)`;
  position lerp `alpha = 1 - Math.exp(-5 * dt)`.
- **Lights (r158 physically-based intensities):**
  - `HemisphereLight(0x8C7AA8, 0x1D1721, 1.6)`.
  - `DirectionalLight(0xC9C3FF, 2.4)` at `(-10, 18, 8)` targeting the
    car, `castShadow = true`, `shadow.mapSize = 1024×1024`, shadow
    camera `left/bottom = -25`, `right/top = 25`, `near 1`, `far 60`;
    the light and its target follow the car each frame.
  - Up to 4 `PointLight(0xFFC67B, 8, 7, 2)` on the 4 lanterns nearest
    the platform.
- **Materials:** all `MeshStandardMaterial({ flatShading: true,
  roughness: 0.9, metalness: 0 })` unless noted. Every mesh
  `castShadow = receiveShadow = true` except ground (receive only).
- **World geometry (units = metres; seed for all randomness:
  `mulberry32(7)`):**

| Object | Geometry | Position / layout | Color |
| --- | --- | --- | --- |
| Ground | `PlaneGeometry(140, 140)` rotated `x = -π/2` | y 0 | `#2C2433` |
| Platform | `BoxGeometry(5, 0.4, 5)` | `(0, 0.2, 0)` | `#8A5A3B` |
| Platform planks | 4 × `BoxGeometry(0.05, 0.02, 5)` | x = −1.5, −0.5, 0.5, 1.5; y 0.41 | `#5B3A29` |
| Road | closed `CatmullRomCurve3` through (x, z): (0,−4), (0,−18), (12,−28), (28,−24), (32,−8), (24,6), (8,8); 120 samples; each segment a `BoxGeometry(3.2, 0.02, len + 0.05)` at the midpoint, `rotation.y = atan2(dx, dz)`, y 0.01 | — | `#4A4153` |
| Road dashes | every 4th segment a `BoxGeometry(0.15, 0.03, 0.8)` on the centre line | y 0.025 | `#8A8494` |
| Zones | 3 × (`TorusGeometry(1.6, 0.08, 8, 48)` rotated `x = -π/2` + `CircleGeometry(1.5, 32)` at opacity 0.12), `MeshBasicMaterial`, transparent | home `(-7, 0.05, -10)`; achievements `(20, 0.05, -14)`; behindTheScene `(36, 0.05, -20)` | `#FFCECA` |
| Zone labels | `Sprite` with a 512×128 `CanvasTexture` (Amatic SC 700 96px, `#FFFFFF`, centered), scale `(4, 1, 1)` | zone centre + `(0, 2.4, 0)` | text keys `zone.home`, `zone.achievements`, `zone.bts` |
| Ground hint | `PlaneGeometry(3, 1.5)` with a `CanvasTexture` (512×256) drawing four key caps (↑ ← ↓ →) as 1px-white-framed rounded squares, transparent, `MeshBasicMaterial` | `(0, 0.02, -6)` rotated `x = -π/2` | white at opacity 0.9 |
| Trees (28) | oak: trunk `CylinderGeometry(0.15, 0.2, 1.2, 6)` + `IcosahedronGeometry(1.1, 0)` at y 1.9; birch: trunk `CylinderGeometry(0.1, 0.12, 1.8, 6)` + `ConeGeometry(0.9, 2.2, 6)` at y 2.4; cherry: trunk as oak + `IcosahedronGeometry(1.0, 0)` at y 1.8 | types cycle oak, birch, cherry; position rejection-sampled inside radius 50: > 3.5 from any road sample, > 5 from origin, > 3 from zones; random scale 0.8–1.3, random `rotation.y` | trunks `#5B3A29` (birch `#EDE6DA`); oak `#4F7A4A`, birch `#6E9150`, cherry `#FFB3C1` |
| Lanterns (8) | post `BoxGeometry(0.12, 1.4, 0.12)` at y 0.7 + lamp `BoxGeometry(0.3, 0.35, 0.3)` at y 1.55 with `emissive: 0xFFC67B, emissiveIntensity: 1.5` | every 15th road sample, offset 2.2 m to the right of the road direction | post `#2B2430`, lamp `#FFC67B` |
| Crates (4) | `BoxGeometry(0.8, 0.8, 0.8)` | `(4, 0.4, -8)`, `(5, 0.4, -9.2)`, `(4.4, 1.2, -8.6)`, `(-3, 0.4, -14)` | `#A0522D`, with a `0.82 × 0.12 × 0.82` band `#FF6A7C` at mid-height |
| Stars | `Points`, 300 points on a hemisphere radius 80, y > 12, `PointsMaterial({ size: 0.25, color: 0xFFFFFF, transparent: true, opacity: 0.8, fog: false })` | — | `#FFFFFF` |

- **Car (`Group`, origin at ground contact):**

| Part | Geometry | Position | Color |
| --- | --- | --- | --- |
| Body | `BoxGeometry(1.2, 0.45, 2.0)` | `(0, 0.5, 0)` | current paint (default red `#C21515`) |
| Cabin | `BoxGeometry(0.9, 0.4, 1.0)` | `(0, 0.92, 0.1)` | `#F2EEE8` |
| Wheels ×4 | `CylinderGeometry(0.28, 0.28, 0.24, 12)` rotated `z = π/2` | `(±0.62, 0.28, ±0.65)` | `#1A1A1A` |
| Headlights ×2 | `BoxGeometry(0.22, 0.12, 0.05)`, `MeshBasicMaterial` | `(±0.38, 0.55, -1.01)` | `#FFFFFF` |
| Tail lights ×2 | `BoxGeometry(0.22, 0.1, 0.05)`, `MeshBasicMaterial` | `(±0.38, 0.55, 1.01)` | `#FF6A7C` |
| Antenna | `CylinderGeometry(0.015, 0.015, 0.6, 4)` + `BoxGeometry(0.1, 0.1, 0.1)` tip | `(0.4, 1.35, 0.4)`, tip at `(0.4, 1.68, 0.4)` | `#1A1A1A`, tip `#FFC67B` |

  Front of the car faces −z at heading 0 (headlights at z = −1.01).
- **Paints (reward ids → body color):** red `#C21515` (default),
  orange `#FF7A2F`, white `#F2EEE8`, black `#1F1A24`, flames
  `#FF5A1F`, abyssal `#2B1D5C`.

### Car kinematics

- **State:** `x = 0, z = 0, y = 0.4` (on the platform), `heading = 0`,
  `speed = 0`, `vy = 0`, `steer = 0`, `distance = 0`.
- **Inputs:** `up` (W, ↑, touch-drive forward), `down` (S, ↓),
  `left` (A, ←), `right` (D, →), `boost` (Shift), `jump` (Space),
  `respawn` (R). Keys handled on `window` `keydown`/`keyup` with
  `event.code`; `preventDefault()` for arrows and Space only when mode
  is `intro`/`wandering` and focus is not in a form field.
- **Per frame (`dt` clamped to 0.05s):**

```
const ACC = 14, REV_MAX = -4, DRAG = 1.6, TURN = 2.2, MAX = boost ? 13 : 8;
const throttle = (up ? 1 : 0) - (down ? 1 : 0);
speed += throttle * ACC * dt;
speed *= Math.exp(-DRAG * dt * (throttle === 0 ? 1.6 : 1));
speed = clamp(speed, REV_MAX, MAX);
steer = lerp(steer, (left ? 1 : 0) - (right ? 1 : 0), 1 - Math.exp(-10 * dt));
heading += steer * TURN * dt * clamp(speed / 4, -1, 1);
x += -Math.sin(heading) * speed * dt;
z += -Math.cos(heading) * speed * dt;
const r = Math.hypot(x, z); if (r > 55) { x *= 55 / r; z *= 55 / r; speed *= -0.3; }
const groundY = (Math.abs(x) < 2.5 && Math.abs(z) < 2.5) ? 0.4 : 0;
if (jump && y <= groundY + 0.001) vy = 5.5;
vy -= 18 * dt; y = Math.max(groundY, y + vy * dt); if (y === groundY) vy = 0;
distance += Math.abs(speed * dt);
```

- **Visuals:** `car.position.set(x, y, z)`, `car.rotation.y = heading`;
  wheels `rotation.x -= speed * dt / 0.28`; front wheels `rotation.y =
  steer * 0.35`; body `rotation.z = clamp(-steer * speed * 0.01, -0.08,
  0.08)`; idle bob when `|speed| < 0.1`: body `position.y = 0.5 +
  Math.sin(t * 8) * 0.01`.
- **Respawn (R or Options → Respawn):** reset state to the initial
  values; toast `toast.respawn`.
- **Crates:** each frame, if `distance2D(car, crate) < 1.1` and the
  crate is at rest → `crate.v = normalize(crate - car) * (|speed| + 2)`
  with `vy = 3`, angular velocity random ±4 rad/s; integrate with
  gravity −18, ground bounce `vy *= -0.3`, friction `v *= exp(-2 dt)`.
  First hit unlocks `demolition`.
- **Edge cases:** reduced motion → idle bob off, intro skipped, camera
  lerp alpha 1 (no easing), zone pulse off. Losing focus (`blur`) →
  clear all held keys.

### Zones (drive-in content)

- **Elements:** three zone groups; menu.
- **State:** per zone `inside` (bool), `consumed` (bool).
- **Per frame:** `d = distance2D(car, zone)`; if `d < 1.6` and not
  `inside` → `inside = true`; if not `consumed` → `consumed = true`,
  unlock `explorer`, open the menu on that zone's section after 250ms
  (spec). If `d > 2.4` → `inside = false; consumed = false`.
- **Pulse:** ring `scale = 1 + Math.sin(t * 2.4) * 0.06`, disc opacity
  `0.08 + 0.06 * (0.5 + 0.5 * Math.sin(t * 2.4))`.
- **Enter key / touch `interact`:** if inside a zone → open its section.

### Menu

- **Elements:** `#menu`, `#menu-trigger`, `.navigation-item`, `.preview`,
  `.content`, `#menu-close`.
- **State:** `open = false`, `section = 'home'`, `lastFocus`.
- **Events:**
  - trigger `click` → `open ? close() : openMenu('home' or last
    section)`.
  - `.navigation-item` `click` → `show(name)`; arrow keys inside the
    tablist move selection (Up/Down; Left/Right when horizontal),
    Home/End jump; selection follows focus.
  - `Escape` → close (if no modal on top).
  - touch `previous`/`next` → cycle sections.
  - `Tab` → focus trapped inside `.inner` (first focusable = selected
    rail item, last = close button) while open.
- **Pseudo-code:**
  1. `openMenu(name)`: `lastFocus = document.activeElement`; set mode
     `menu`; `menu.classList.add('is-open')`; trigger
     `aria-expanded="true"`, `aria-label = menu.close`; `show(name)`;
     focus the selected rail item; start `menu-camera`; unlock
     `curious` (first open).
  2. `show(name)`: for each preview/content toggle `is-visible` by
     `data-name`; rail `aria-selected`, `tabindex` (0 for selected, −1
     others); store `section`; if `name === 'achievements'` refresh
     play time every 1000ms while visible.
  3. `close()`: remove `is-open`; mode back; trigger
     `aria-expanded="false"`; reverse `menu-camera`; focus `lastFocus`
     or the trigger.
- **Edge cases:** ≤ 800px set the tablist `aria-orientation` to
  `horizontal`; resize recalculates. Reduced motion: no spring, no
  camera move (instant offset).

### Map modal

- **Elements:** `#map-trigger`, `#modal-map`, `#map-canvas`,
  `#map-player`.
- **State:** `mapOpen`, `lastCell = ''`, `lastBounce = 0`.
- **Events:** trigger `click` / `M` → open (`.modals.is-displayed`,
  modal `.is-visible` next frame, mode `modal`, tabs slide out, focus
  close button, unlock `mapmaker`); close / `Escape` / `M` → close and
  focus the trigger.
- **Drawing (2D, on open and on resize):** canvas sized to its box ×
  `devicePixelRatio`; world → map scale `s = min(w, h) / 120`, origin
  at the centre. Fill `#1D1721`; draw the ground disk radius 55
  `#2C2433`; road polyline (all samples, closed) `#4A4153` line width
  `3.2 * s`; dashes none; trees as circles radius `0.9 * s` in their
  foliage colors; zones as `#FFCECA` rings radius `1.6 * s` with their
  labels in Amatic SC 700 `14px` `#FFFFFF`; platform as a `#8A5A3B`
  square 5 × 5 m.
- **Marker (every frame while open):** `transform =
  translate(cx + x * s, cy + z * s)` (canvas CSS px),
  `.player__arrow` `rotate(${-heading}rad)`; cell =
  `Math.round(x / 4) + ',' + Math.round(z / 4)`; if it changed and
  `now - lastBounce > 1500` → remove `is-bouncing`, force reflow
  (`void el.offsetWidth`), add `is-bouncing`, `lastBounce = now`.
- **Edge cases:** reduced motion → no bounce class. Fallback mode uses
  the same drawing.

### Achievements and toasts

- **State:** `unlocked` set, persisted to `localStorage` key
  `bs-sample-v2` inside `try/catch` (private mode safe); `paint`
  (default `red`); `startTime = performance.now()`.
- **Achievements (id → rule → reward):**

| id | Rule | Unlocks paint |
| --- | --- | --- |
| `first-drive` | `distance > 10` | orange |
| `curious` | first menu open | — |
| `explorer` | first zone entry | white |
| `jumper` | first jump | black |
| `demolition` | first crate hit | flames |
| `mapmaker` | first map open | abyssal |

- **Unlock:** if not already unlocked → add, persist, update the list
  row (`.is-unlocked`), unlock the reward tile (remove `.is-locked`,
  `aria-disabled`), show toast (title `toast.ach_title`, body = the
  achievement name from the copy deck).
- **Reward click:** if unlocked → set paint, body material color,
  `aria-pressed` on tiles, persist, unlock nothing else.
- **Reset (Options → Reset progress, or Achievements → Reset):** ask
  `window.confirm(copy.reset_confirm)`; on yes clear the set, paint
  red, relock tiles, persist, toast `toast.reset`.
- **Play time:** `Xh YYmin ZZs` from `startTime` (spec format, matches
  the observed style).

### Options

- **Audio toggle:** flips `aria-pressed`, swaps icon on/off and label
  (`menu.options.audio_on` / `_off`); no sound exists (sample), so it
  only stores the state. `L` key toggles it too (observed binding).
- **Quality toggle:** High ↔ Low: pixel ratio 2 ↔ 1, shadows on ↔ off,
  point lights 4 ↔ 0; persisted.
- **Renderer:** disabled button "WebGL" with `aria-disabled="true"`
  and tooltip `menu.options.renderer_note`.
- **Respawn:** as `R`. **Server:** static danger text.

### Whispers (local only)

- **Form:** `.input-group.is-message`; `input` event → add
  `.is-valide` when `value.trim().length` is 1–30; submit →
  `preventDefault`; if valid: add a whisper `Sprite` in the world at
  the car position + `(0, 2, 0)` (CanvasTexture 512×128, Nunito 700
  44px `#FFFFFF` text, a `#FFC67B` 10px dot before it), prepend the
  text to `.whispers-recent` (keep 5), clear the input, toast
  `toast.whisper`. Nothing is sent anywhere.
- **Flag button:** cycles 4 abstract two-band patterns (Assets);
  `aria-label` `menu.whispers.flag`.
- **Shortcut:** `T` while wandering opens the menu on `whispers` and
  focuses the input (observed binding).

### Circuit (local only)

- Restart → respawn the car at `(0, 0, -6)` facing −z and start a timer
  (`circuitStart`); End → stop timer, open `circuit-end` with the time
  (`m:ss.cc`), or `0:00.00` if never started; Controls → `show('controls')`.
- Circuit-end form: 1–3 letters `[A-Z]` (uppercase forced), valid →
  `.is-valide`; submit → insert into the leaderboard table sorted by
  time (keep 5 rows), close the modal, toast `toast.circuit`.

### Touch

- **Detection:** first `touchstart` or `pointerdown` with
  `pointerType === 'touch'` → `html.is-mode-touch`, show
  `#touch-buttons.is-active`.
- **Drive by touch (spec):** `pointerdown` on the canvas (touch) →
  `driveTarget = raycast(pointer, groundPlane)`; while held, each frame:
  `want = atan2(-(tx - x), -(tz - z))`; `diff = wrapPi(want -
  heading)`; `up = true`; `left = diff > 0.12`; `right = diff < -0.12`;
  stop (`up = false`) when within 1.5 m. `pointerup`/`cancel` → clear.
- **Buttons:** `interact` (enter zone / open nearest section),
  `unstuck` (respawn), `open` (menu), `previous`/`next` (sections, menu
  only), `close` (close top overlay). Visibility per mode as in Page
  Blueprint §6.

### Fallback scene (no Three.js / no WebGL)

- 2D context on `#world`; each frame draw: the page radial as the sky
  (or leave transparent), an ellipse ground `#2C2433` at 60 % height,
  the road as a thick `#4A4153` ellipse ring, the platform as a
  `#8A5A3B` parallelogram, the car as a `#C21515` rounded rect with a
  `#F2EEE8` cabin rect, moved by the same kinematics in a top-down
  projection (`screenX = cx + x * 8`, `screenY = cy + z * 4`).
- Zones drawn as `#FFCECA` ellipses; entering them opens the menu.
- Toast `toast.no3d` once.

---
## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| `models/respawnsReferences-compressed__f1eac004.glb` | glTF binary (Draco) | 2.8 KB | `https://bruno-simon.com/respawns/respawnsReferences-compressed.glb` | only model in the dump (preloaded); respawn reference points |
| (runtime, not in dump) | GLB, `-compressed` | — | `vehicle/default`, `playground/playground{Visual,Physical}`, `terrain/terrain`, `scenery/scenery`, `areas/areas`, `bushes/bushesReferences`, `{birch,oak,cherry}Trees/*{Visual,References}`, `flowers/flowersReferences`, `bricks/bricks`, `fences/fences`, `benches/benches`, `explosiveCrates/explosiveCrates`, `lanterns/lanterns`, `poleLights/poleLights`, `tornado/tornadoPathReferences` | named in the JS resource loader; informs the stand-in's object list (car, platform, trees of three kinds, lanterns, crates) |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Pally | 400, 500, 700 | woff2, woff, ttf (9 files, ~347 KB) | `fonts/Pally-{Regular,Medium,Bold}.*` | yes (owner's family; debug panel only) |
| Nunito | 400, 700, 900 | woff2 | Google Fonts | no |
| Amatic SC | 700 | woff2 | Google Fonts | no |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/{home,options,controls,achievements,circuit,whispers,behindTheScene}__*.webp` | WebP ×7 | 600×600 | 27–64 KB | `/ui/previews/<name>.webp` | menu preview squares, one per section |
| `images/{red,orange,white,black,flames,abyssal}__*.webp` | WebP ×6 | 80×80 | 0.8–1.6 KB | `/ui/achievements/rewards/<name>.webp` | car paint rewards |
| `images/player__dc50c5fe.webp` | WebP | 160×160 | 6.7 KB | `/ui/map/player.webp` | map marker |
| `images/actions-icon-{arrow,close,open}__*.webp` | WebP ×3 | 40×72, 72×72, 76×76 | < 1 KB | `/ui/actions/*` | in-world action icons |
| `images/fr__2b135113.webp` | WebP | 54×36 | 0.2 KB | `/ui/flags/fr.webp` | default flag chip |
| `images/gamepad-{circle,cross,square,triangle}__*.webp` | WebP ×4 | 28–32 px | 0.3 KB | `/ui/controls/*` | gamepad glyphs |
| `images/share-image__1a2ffb1c.png` | PNG | 1200×630 | 687 KB | `/social/share-image.png` | OG image |
| `images/apple-touch-icon__8725935a.png`, `favicon-96x96__9e719cfd.png`, `favicon__8c2338e0.ico` | PNG/ICO | 180, 96, 48 | 1–15 KB | `/favicons/*` | favicons |

### SVGs & icons

- Inline in HTML: `icon-restart` (20×24), `icon-flag` (23×20),
  `icon-controller` (34×22), whisper submit (39×38, `#FFCECA` strokes).
- Standalone `svgs/` (20 files, white outline, ≤ 9.7 KB each):
  audioOff/On 29×27, check 17×13, close 24×24, close-mini 16×16,
  discord 42×42, favicon 512×512 (embeds a PNG), gamepad 34×22, gear
  22×24, home 23×21, lock 16×22, map 26×26, medal 20×24,
  mouse-keyboard 36×22, music-note 16×18, question 15×23, remove
  15×17, touch 16×26, warning 28×22, wheel 31×24, whisper-fill 28×28.
  Loaded as `<img loading="lazy">`; no sprite.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (none in dump) | — | engine, jukebox and ambient music load at runtime via Howler; not captured; the sample has no audio |

Other: `other/palette__cf56d289.ktx` (1×8 palette LUT),
`other/sound__e16c4f2e.ktx`, `other/stars__f7da153a.ktx` (preloaded
KTX2), `other/site__4e0dab4c.webmanifest` (`display: standalone`,
theme color `#FFFFFF`).

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Whole 3D world (GLB/KTX2) | Three.js primitives | Behavior & State → 3D world tables (geometry, positions, colors, seed 7) |
| Vehicle model | Primitive car group | Behavior & State → Car table; default paint `#C21515` |
| Physics (Rapier) | Kinematic model | Behavior & State → Car kinematics pseudo-code |
| Palette / terrain textures | Flat-shaded `MeshStandardMaterial` colors | ground `#2C2433`, road `#4A4153`, dashes `#8A8494` |
| Stars KTX2 | `Points` | 300 points, size 0.25, `#FFFFFF`, opacity 0.8 |
| Preview: home | CSS art | `.preview-art--home { background: radial-gradient(circle at 50% 62%, #C21515 0 12%, rgba(194,21,21,0) 12.5%), radial-gradient(ellipse at 50% 75%, #8A5A3B 0 28%, rgba(138,90,59,0) 28.5%), var(--grad-panel); }` (red car dot on a wooden platform) |
| Preview: options | CSS art | `radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 0 18%, #FFFFFF 18.5% 20%, rgba(255,255,255,0) 20.5%), repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,0.18) 0 10deg, rgba(255,255,255,0) 10deg 30deg), var(--grad-panel)` (gear-like) |
| Preview: controls | CSS art | `repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 2px, rgba(255,255,255,0) 2px 60px), repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0 2px, rgba(255,255,255,0) 2px 60px), var(--grad-panel)` (key grid) |
| Preview: achievements | CSS art | `radial-gradient(circle at 50% 45%, #FFC67B 0 16%, rgba(255,198,123,0) 16.5%), radial-gradient(circle at 50% 45%, rgba(255,198,123,0.25) 0 34%, rgba(255,198,123,0) 34.5%), var(--grad-panel)` (medal glow) |
| Preview: circuit | CSS art | `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 0 30%, #4A4153 30.5% 42%, rgba(0,0,0,0) 42.5%), var(--grad-panel)` (track ring) |
| Preview: whispers | CSS art | `radial-gradient(circle at 30% 40%, #FFCECA 0 3%, rgba(255,206,202,0) 3.5%), radial-gradient(circle at 62% 30%, #FFCECA 0 2%, rgba(255,206,202,0) 2.5%), radial-gradient(circle at 70% 66%, #FFC67B 0 2.5%, rgba(255,198,123,0) 3%), var(--grad-panel)` (floating notes) |
| Preview: behind the scene | CSS art | `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.9) 0 0.6%, rgba(255,255,255,0) 0.8%) 0 0 / 80px 80px, radial-gradient(circle at 70% 60%, rgba(255,255,255,0.7) 0 0.5%, rgba(255,255,255,0) 0.7%) 0 0 / 120px 120px, var(--grad-panel)` (starfield) |
| Reward thumbnails (6) | CSS swatches | `.picture` `background: radial-gradient(circle at 35% 30%, rgba(255,255,255,0.35) 0 18%, rgba(255,255,255,0) 19%), <paint>`; paints red `#C21515`, orange `#FF7A2F`, white `#F2EEE8`, black `#1F1A24`, flames `linear-gradient(0deg, #FF5A1F 0%, #FFC67B 100%)`, abyssal `linear-gradient(0deg, #2B1D5C 0%, #46123B 100%)` |
| Map player WebP | CSS marker | Components → Map marker |
| Map texture | 2D canvas drawing | Behavior → Map modal |
| Flag WebP chips | Abstract two-band chips | 27×18: (1) `#FFCECA`/`#46123B`, (2) `#D5FF95`/`#251F2B`, (3) `#FFC67B`/`#C21515`, (4) `#FFFFFF`/`#4A4153`, each `linear-gradient(180deg, A 0 50%, B 50% 100%)` |
| Gamepad glyph WebPs | Inline SVG | circle `<circle cx="7" cy="7" r="5"/>`, cross `<path d="M3 3l8 8M11 3 3 11"/>`, square `<rect x="2.5" y="2.5" width="9" height="9"/>`, triangle `<path d="M7 2l5.5 9.5h-11z"/>` in viewBox `0 0 14 14`, stroke 2 |
| SVG icons (20) | Inline SVG | Visual Language → Iconography inventory |
| Favicon | Data URI | `<link rel="icon" href="data:,">` |
| OG image, manifest | none | not needed for the sample |
| Audio | none | toggle stores state only |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Easing: `--ease-spring` for content and the close button,
  `--ease-toast-in` / `--ease-toast-out` for toasts and tab entry,
  plain default `ease` for 150ms hovers, `--ease-out` for fades,
  exponential lerps in the 3D loop.
- Durations: `--dur-instant` 100ms (press), `--dur-hover` 150ms,
  `--dur-panel` 300ms, `--dur-toast-out` 450ms, `--dur-toast-in` 600ms,
  `--dur-camera` 600ms, map bounce 1s after 0.5s.
- Motion always has a cause (hover, press, state change, unlock); the
  world is the only thing that moves continuously.

### Specific behaviors

- **Edge tab hover:** `.button-inner` `translateX(-4px)` after a 150ms
  delay over 150ms; frame opacity .35 → .8 over 150ms.
- **Rail hover:** `translateX(-4px)`, icon opacity .7 → 1, frame
  .35 → .8, 150ms.
- **Button hover:** border and text to `#FFFFFF`, 150ms.
- **Section change:** preview crossfade 300ms (leaving tile held 300ms);
  content `translateY(20px → 0)` with `--ease-spring` 300ms.
- **Menu open:** scrim fade 300ms; inner `translateY(20px → 0)`
  spring 300ms; hamburger → X 300ms spring; camera moves behind the car
  600ms.
- **Map open:** tabs `translateX(100%)` 300ms; modal fade 300ms; marker
  bounce on movement.
- **Toasts:** drop in 600ms overshoot, hold 4000ms, lift-and-shrink
  450ms.
- **Close button:** rotates 90° on hover with the spring.
- **3D:** camera follow lerp `1 - exp(-5 dt)`; zone pulse 2.4 rad/s;
  wheels spin with distance; body roll ≤ 0.08 rad; idle bob ±0.01 m at
  8 rad/s.

### Reduced motion

- Original: no `prefers-reduced-motion` handling observed.
- Build CSS:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
  }
  .player.is-bouncing::after { animation: none !important; }
}
```

- Build JS (`reduce` true, also live via `change`): skip the intro
  (final state at once), camera snaps (lerp alpha 1) and the menu
  camera move is instant, no idle bob, zone rings static at scale 1 and
  disc opacity 0.12, no map bounce, toasts appear and leave without
  movement (opacity only, via the CSS above). Driving still works.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default (base) | 60px around the menu | menu: rail + 50/50 | root 20px; button 58px |
| large | `(max-width: 1100px)` | 60px | same | rail items 44px; rail icons 22px (spec) |
| panel-md | `(max-width: 870px)` | 60px | same | panel padding 20/30/30 |
| medium | `(max-width: 800px)` | 10px | 1 (content only) | previews hidden; rail horizontal above the panel; menu width `min(600px, 100% − 20px)`; map inset 20px |
| small | `(max-width: 520px)` | 10px | 1 | root 18px; button 50px; padding 15/20/20; community columns stack |
| xsmall | `(max-width: 440px)` | 10px | 1 | root 16px; button 45px; padding 10/15/15 |
| tiny | `(max-width: 360px)` | 10px | 1 | rail items 40px, icons 18px; touch buttons 56px |
| short | `(max-height: 620px)` | — | — | menu height `calc(100% − 40px)`; title margin-bottom 0.2em |
| very short | `(max-height: 540px)` | — | — | rail items 40px; map tab top 62px; touch buttons 48px |
| portrait | `(orientation: portrait)` | — | — | camera FOV 46 (JS reads `matchMedia`) |

Per layer:

- **Game:** always full viewport; renderer `setSize(innerWidth,
  innerHeight)` and camera aspect updated on `resize` (debounced to one
  per frame).
- **Edge tabs:** fixed size; never hidden by width.
- **Menu:** desktop rail outside the left edge (needs the 60px
  margin); ≤ 800px rail above, previews hidden, content full width,
  section content scrolls inside `.content-inner`.
- **Modals:** content widths `min(…, 100% − 40px)`; map inset 60 → 20px.
- **Toasts:** width `min(350px, 100% − 40px)`.
- **Touch buttons:** only on touch; sizes step 64 → 56 → 48px.

**320px rule:** at 320×568 nothing overflows horizontally (`html`,
`body` are `overflow: hidden`, so also check that no overlay is wider
than the viewport: menu `.inner` ≤ 300px, toasts ≤ 280px, rail of 7
items × 40px + 6 × 6px gaps = 316px — at ≤ 360px the rail gap MUST be
4px (spec) so it measures 304px and fits).

**Touch:** hover effects are scoped to `html:not(.is-mode-touch)`
(observed pattern); tooltips show on focus and on a first tap of a
locked reward (second tap hides); drive by press-and-hold on the
canvas; all overlays reachable by touch buttons.

---

## Content & Voice

- **Tone:** first person, playful and a little cheeky, proud of the
  craft but self-deprecating; addresses the visitor as "you".
- **Sentence length:** short; panels hold 1–4 sentences plus small
  lists. Titles are 1–3 words, often with an exclamation in the home
  title.
- **Capitalization:** sentence case everywhere, including nav labels.
- **Punctuation:** exclamation marks allowed sparingly (home title,
  playful rules); no Oxford comma; parentheses for constraints.
- **CTA vocabulary:** short verbs — Submit, Restart, End, Respawn,
  Reset, Join, Chat.
- The original's own panel copy is not reused; the copy deck below is
  written for the sample.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Bruno Simon — design study | 26 |
| `meta.description` | meta description | A drivable night world as a portfolio: a sample page built from a design spec. | 79 |
| `skip` | `.skip-link` | Skip to the menu | 16 |
| `game.h1` | `h1.sr-only` | Bruno Simon, a portfolio you can drive | 38 |
| `game.canvas_label` | canvas `aria-label` | A small car on a wooden platform in a night-time low-poly world | 63 |
| `game.help` | `#game-help` | Drive with the arrow keys or WASD. Press M for the map and Escape for the menu. | 79 |
| `menu.open` | trigger label | Open menu | 9 |
| `menu.close` | trigger/close label | Close menu | 10 |
| `map.open` | map trigger label | Open map | 8 |
| `map.title_sr` | map heading | World map | 9 |
| `menu.title_sr` | menu heading | Menu | 4 |
| `menu.nav.home` | rail | Home | 4 |
| `menu.nav.options` | rail | Options | 7 |
| `menu.nav.controls` | rail | Controls | 8 |
| `menu.nav.achievements` | rail | Achievements | 12 |
| `menu.nav.circuit` | rail | Circuit | 7 |
| `menu.nav.whispers` | rail | Whispers | 8 |
| `menu.nav.behindTheScene` | rail | Behind the scene | 16 |
| `menu.home.title` | home h2 | Hey, you made it! | 17 |
| `menu.home.p1` | home | I make things for the web that move, glow and sometimes crash into trees. | 74 |
| `menu.home.p2` | home | This little world is my portfolio. Drive around, find the glowing circles and see what pops up. | 95 |
| `menu.home.p3` | home | Please be gentle with the crates. They have feelings. | 53 |
| `menu.home.keys` | home small | Drive [W][A][S][D] · Map [M] · Menu [Esc] | 41 |
| `menu.options.title` | options h2 | Options | 7 |
| `menu.options.audio` | row label | Audio | 5 |
| `menu.options.audio_on` | toggle | On | 2 |
| `menu.options.audio_off` | toggle | Off | 3 |
| `menu.options.quality` | row label | Quality | 7 |
| `menu.options.quality_high` | toggle | High | 4 |
| `menu.options.quality_low` | toggle | Low | 3 |
| `menu.options.renderer` | row label | Renderer | 8 |
| `menu.options.renderer_btn` | disabled button | WebGL | 5 |
| `menu.options.renderer_note` | tooltip | Only one renderer in this sample | 32 |
| `menu.options.respawn` | button | Respawn | 7 |
| `menu.options.reset` | danger button | Reset progress | 14 |
| `menu.options.server_label` | row label | Server | 6 |
| `menu.options.server` | danger text | Offline in this sample | 22 |
| `menu.controls.title` | controls h2 | Controls | 8 |
| `menu.controls.tab_mk` | tab | Keyboard | 8 |
| `menu.controls.tab_touch` | tab | Touch | 5 |
| `menu.controls.tab_pad` | tab | Gamepad | 7 |
| `menu.controls.mk_rows` | table rows | Drive: W A S D or arrows · Boost: Shift · Jump: Space · Interact: Enter · Map: M · Mute: L · Whisper: T · Respawn: R · Menu: Escape | — |
| `menu.controls.touch_rows` | table rows | Drive: press and hold where you want to go · Interact: round button · Menu: left button · Unstuck: upper button | — |
| `menu.controls.pad_rows` | table rows | Drive: left stick · Jump: cross · Interact: circle · Map: square · Menu: triangle (shown for reference; gamepads are not read in this sample) | — |
| `menu.ach.title` | achievements h2 | Achievements | 12 |
| `menu.ach.time_label` | small | Time on the road: | 17 |
| `menu.ach.rewards` | h3 | Paint jobs | 10 |
| `menu.ach.list` | h3 | Your progress | 13 |
| `menu.ach.reset` | danger button | Reset achievements | 18 |
| `ach.first-drive` | row / toast | Rolling — drive ten metres | 26 |
| `ach.curious` | row / toast | Curious — open the menu | 23 |
| `ach.explorer` | row / toast | Explorer — find a glowing circle | 32 |
| `ach.jumper` | row / toast | Airtime — jump once | 19 |
| `ach.demolition` | row / toast | Oops — bump a crate | 19 |
| `ach.mapmaker` | row / toast | Cartographer — open the map | 27 |
| `reward.locked` | tooltip prefix | Unlock with: | 12 |
| `menu.circuit.title` | circuit h2 | Circuit | 7 |
| `menu.circuit.p1` | circuit | One lap around the loop. Start at the platform, finish where you began. | 71 |
| `menu.circuit.offline` | danger text | The online leaderboard is offline here | 38 |
| `menu.circuit.restart` | button | Restart | 7 |
| `menu.circuit.end` | button | End | 3 |
| `menu.circuit.controls` | button | Controls | 8 |
| `menu.circuit.rows` | table | 1 ZIP 0:41.20 · 2 OWL 0:43.05 · 3 KAI 0:44.90 · 4 MOO 0:47.12 · 5 RAY 0:52.33 | — |
| `menu.whispers.title` | whispers h2 | Whispers | 8 |
| `menu.whispers.p1` | whispers | Leave a short note in the world. It floats where your car is parked. | 68 |
| `menu.whispers.rule1` | rules | Thirty characters, no more | 26 |
| `menu.whispers.rule2` | rules | Be kind, no insults | 19 |
| `menu.whispers.rule3` | rules | Only you can see it in this sample | 34 |
| `menu.whispers.placeholder` | input | Your note here | 14 |
| `menu.whispers.flag` | flag button label | Change badge | 12 |
| `menu.whispers.submit` | submit label | Post note | 9 |
| `menu.whispers.recent` | 3 list items | nice crates · I got lost twice · the cherry trees! | — |
| `menu.bts.title` | bts h2 | Behind the scene | 16 |
| `menu.bts.p1` | bts | This sample is a tiny stand-in for the real thing, built with: | 62 |
| `menu.bts.credits` | 6 list items | Three.js — rendering · Vanilla JS — car and camera · Canvas 2D — map and labels · Nunito — text · Amatic SC — titles · CSS — every panel and toast | — |
| `menu.bts.community` | button | Meet the community | 18 |
| `menu.bts.sign` | signature | — the driver | 12 |
| `modal.ce.title` | circuit-end h2 | Lap done! | 9 |
| `modal.ce.p1` | circuit-end | Your time was {time}. Sign it with three letters. | 49 |
| `modal.ce.placeholder` | name-tag input | ABC | 3 |
| `modal.ce.submit` | submit | Submit | 6 |
| `modal.cm.title` | community h2 | Community | 9 |
| `modal.cm.col1_title` | column 1 h3 | Public room | 11 |
| `modal.cm.col1_text` | column 1 | Share clips, find secrets and swap lap times with other drivers. | 64 |
| `modal.cm.col1_cta` | button | Join the room | 13 |
| `modal.cm.col2_title` | column 2 h3 | Direct line | 11 |
| `modal.cm.col2_text` | column 2 | Questions about work or a project? Write to hello@studio.example. | 65 |
| `modal.cm.col2_cta` | button | Start a chat | 12 |
| `zone.home` | zone label | About | 5 |
| `zone.achievements` | zone label | Trophies | 8 |
| `zone.bts` | zone label | Workshop | 8 |
| `touch.interact` | touch label | Interact | 8 |
| `touch.unstuck` | touch label | Unstuck | 7 |
| `touch.previous` | touch label | Previous section | 16 |
| `touch.next` | touch label | Next section | 12 |
| `touch.open` | touch label | Open menu | 9 |
| `touch.close` | touch label | Close | 5 |
| `toast.ach_title` | toast title | Achievement unlocked | 20 |
| `toast.respawn` | toast | Back on the platform | 20 |
| `toast.reset` | toast | Progress cleared | 16 |
| `toast.whisper` | toast | Note posted nearby | 18 |
| `toast.circuit` | toast | Time saved to the board | 23 |
| `toast.no3d` | toast | 3D is unavailable here, showing a flat map instead | 50 |
| `toast.sample_link` | toast (community buttons) | Links are disabled in this sample | 33 |
| `copy.reset_confirm` | confirm dialog | Clear all achievements and paint jobs? | 38 |
| `noscript.note` | noscript | This world needs JavaScript to drive. Here is the short version. | 64 |

---

## Information Architecture

| Route / state | Purpose | In the sample |
| --- | --- | --- |
| `/` (intro) | car idle on the platform, camera close | `input-filter-intro` |
| wandering | free driving | `input-filter-wandering` |
| menu → home, options, controls, achievements, circuit, whispers, behindTheScene | the portfolio content | all seven sections as tab panels |
| map modal | top-down world map | `#modal-map` (2D drawing) |
| discord modal | community links | `#modal-community`, buttons show `toast.sample_link` |
| circuit-end modal | lap result + name tag | `#modal-circuit-end` |
| external links (credits, source, socials) | off-site | not linked; plain text only |

There are no URLs other than `/`; no hash routing (spec: none added).

---

## Accessibility

- **Color contrast:** all text pairings in Visual Language → Color →
  Pairings are ≥ 5.81:1; frames ≥ 3.17:1; the observed `#555555`
  input border (2.15:1) is replaced by `--frame-strong`
  (`rgba(255,255,255,0.5)` over `#251F2B` ≈ `#928F95`, 5.03:1).
- **Focus indicators:** the original leaves focus to the browser
  (`outline: inherit`). Build:

```css
:focus { outline: none; }
:focus-visible { outline: 2px solid #FFCECA; outline-offset: 3px; border-radius: 8px; }
.menu-trigger:focus-visible, .map-trigger:focus-visible { outline: none; }
.menu-trigger:focus-visible .button-inner, .map-trigger:focus-visible .button-inner { box-shadow: var(--focus-ring); }
.input-group:focus-within { box-shadow: var(--focus-ring); border-radius: 8px; }
.input-group :focus-visible { outline: none; }
```

  `#FFCECA` on `#251F2B` is 11.40:1; on the canvas it sits on the
  `#1D1721` ring of `--focus-ring`.
- **Keyboard:** skip link → menu trigger → map trigger → canvas
  (focusable; driving keys also work globally). Menu: focus moves to
  the selected rail item; arrows move between rail items (roving
  tabindex); Tab moves into the panel content and to the close button;
  focus is trapped; Escape closes and restores focus. Modals: focus to
  their close button (map) or first field (circuit-end), trapped,
  Escape closes. Game keys never fire while a text input has focus.
- **Landmarks:** `<main id="main">` wraps `.game`, the triggers and the
  overlays except the notifications (spec, the original has no
  landmarks); triggers sit in `<nav aria-label="Game">` (spec); menu
  and modals are `role="dialog" aria-modal="true"` with labelled
  headings; rail is a `tablist` with `tab`/`tabpanel` pairs;
  notifications are `role="status"`.
- **Headings:** `h1` (sr-only, `game.h1`), `h2` per menu section and
  modal, `h3` for subtitles.
- **Motion:** see Motion & Interaction → Reduced motion.
- **Alt text:** no `<img>`; decorative SVGs `aria-hidden="true"`;
  icon-only buttons have `aria-label`; reward tiles have
  `aria-label="<paint> paint"` plus `aria-disabled` when locked; the
  canvas has `role="img"` with label and `aria-describedby` help text.
- **Forms:** whisper input `aria-label` from the placeholder key plus a
  visually hidden `<label>`; `maxlength` enforced; validity reflected
  by `.is-valide` and `aria-invalid` on submit failure.
- **Where the original falls short:** no landmarks, empty alts, no
  reduced motion, low-contrast input borders, browser-default focus.
  The build fixes each as above.

---

## Build Specification

### Files

- `showcase/html/bruno-simon/index.html` — links `../../css/bruno-simon/style.css`
  and `../../js/bruno-simon/script.js` (two levels up, exactly).
- `showcase/css/bruno-simon/style.css` — tokens (`:root` + token media
  overrides) → reset/base (`html`, `body`, `.sr-only`) → layers (`.game`,
  `.menu`, `.modals`, `.notifications`, `.touch-buttons`) → components
  (frame, edge tab, rail item, button, tabs, key, reward, achievement,
  input group, close, toast, map marker, touch button, skip link) →
  menu sections → modals → keyframes → `max-width` media queries
  (descending 1100 → 360) → `max-height` → `orientation` → reduced
  motion.
- `showcase/js/bruno-simon/script.js` — one IIFE, `'use strict'`.
  Modules as functions: `copy` (object of copy-deck strings used by JS),
  `state`, `inputs`, `initThree`, `initFallback`, `buildWorld`,
  `buildCar`, `updateCar`, `updateCamera`, `zones`, `menu`, `tabs`,
  `modals`, `map`, `achievements`, `toasts`, `options`, `whispers`,
  `circuit`, `touch`, `loop`.

### Head

```html
<!doctype html>
<html lang="en" class="input-filter-intro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Bruno Simon — design study</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#251F2B">
  <link rel="icon" href="data:,">
  (the three font lines from Typography → Font sourcing)
  <link rel="stylesheet" href="../../css/bruno-simon/style.css">
</head>
```

Scripts go at the end of `<body>`, in this order, both `defer`:
`https://cdnjs.cloudflare.com/ajax/libs/three.js/0.158.0/three.min.js`,
then `../../js/bruno-simon/script.js`.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write the head, then the DOM skeleton with every copy-deck string
   (menu sections fully written in HTML, not generated).
2. Paste the `:root` block and token overrides; base styles for
   `html`/`body` (`--grad-page`, `overflow: hidden`, smoothing).
3. Layer styles: `.game`, edge tabs, `.menu` (hidden), `.modals`
   (hidden), `.notifications`, `.touch-buttons`.
4. Components with every state from their tables; `.framed::after`.
5. Menu internals: rail, previews with CSS art, contents, section
   layouts; then modals.
6. Keyframes and transitions; then the `max-width`, `max-height`,
   `orientation` queries; then reduced motion.
7. JS skeleton: IIFE, `copy`, `state`, mode machine, key handling.
8. `initThree`: renderer, scene, fog, camera, lights, world tables,
   car, stars, zone labels after fonts; `resize`.
9. Loop: car kinematics, crates, zones, camera follow, intro,
   menu-camera blend, render.
10. Menu (open/close/show, roving tabindex, focus trap), tabs, modals,
    map drawing and marker.
11. Achievements, rewards and paint, toasts, options, whispers,
    circuit.
12. Touch detection, touch drive, touch buttons; `initFallback` and the
    `typeof THREE` / `try/catch` guard.
13. Accessibility pass and every Acceptance Criteria item at 1440×900,
    768×1024, 375×812, 320×568; `node tests/run-tests.js --slug bruno-simon`.

### Do not

- Do not copy text, logos, images, video, audio, models or code from
  the original site; do not load any URL on the original's domain.
- Do not use Three.js r128 (the previous build did); use the r158 URL
  above only.
- Do not load GSAP, Howler, Rapier, lil-gui or any loader; there is no
  audio and no GLB/KTX2.
- Do not show any HTML UI on first load other than the two edge tabs
  (no title card, no intro text box, no HUD of keys); the driving hint
  is painted on the ground inside the scene.
- Do not make the edge tabs plain squares with a full border; they are
  flush with the right edge, left-rounded 8px, with a frame open on
  the right.
- Do not use any font other than Nunito and Amatic SC; do not set body
  text in Amatic SC.
- Do not set the root font-size to 16px on desktop; it is 20px above
  520px.
- Do not use Unicode arrow glyphs (◀ ▶ ▲ ▼ ✦ ☰) as touch-button icons
  (the previous build did); use the inline SVG icons.
- Do not use national flag images; flag chips are abstract two-band
  swatches.
- Do not let the scene stop the UI: if WebGL fails the menu, map,
  toasts and fallback drawing still work with no uncaught error.
- Do not let game keys fire while typing in an input.
- Do not use `max-width` breakpoints other than the listed ones, and do
  not write mobile-first `min-width` layout queries (the original is
  desktop-first).

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 on load, the only visible HTML elements are the two edge tabs at `right: 0`, `top: 20px` and `top: 70px`, each 44px tall with `--grad-accent` background.
- [ ] `html` computed `font-size` is 20px at 1440, 18px at 500, 16px at 400.
- [ ] Menu `.title` computes to Amatic SC 700, 50px at 1440 and 40px at 375; body `p` computes to Nunito 400, 20px at 1440.
- [ ] At 1440×900 the open menu `.inner` measures 1000×600px, centered; `.previews` and `.contents` are each 500px wide; the rail sits outside the left edge.
- [ ] `.content-inner` padding computes to `25px 40px 40px` at 1440 and `10px 15px 15px` at 375.
- [ ] Every framed surface shows a 1px white frame inset 3px at opacity 0.35.
- [ ] `.button` height computes to 58px at 1440, 50px at 500, 45px at 375, with radius 8px.
- [ ] The scene shows a red car on a brown platform, a road loop, trees in green and pink, warm lanterns and three rose rings; the sky is the plum radial (`#251F2B` → `#1D1721`).
- [ ] No `<img>`, `<video>`, `<audio>` or `<iframe>` exists in the page, and no request goes to the original's domain.

### Structure

- [ ] The DOM contains `#game > canvas#world`, `#menu-trigger`, `#map-trigger`, `#menu`, `#modals` with three `.modal`, `#notifications`, `#touch-buttons`, and a `noscript` panel.
- [ ] The rail has 7 `role="tab"` buttons with `data-name` home, options, controls, achievements, circuit, whispers, behindTheScene, each controlling a matching `role="tabpanel"`.
- [ ] Exactly one `h1` exists (sr-only); each menu section and modal has an `h2.title`.
- [ ] The CSS `:root` contains every token from Design Tokens with the same names and values.
- [ ] Layout media queries are `max-width` / `max-height` / `orientation` only, using the listed values.
- [ ] Every visible string matches the Copy deck.

### Behavior

- [ ] Pressing ↑ (or W) moves the car forward along −z; ← turns it left; Shift raises top speed from 8 to 13 m/s; Space makes it jump and land.
- [ ] Driving into the "About" ring opens the menu on Home within 300ms; leaving and re-entering the ring reopens it.
- [ ] Clicking the menu tab opens the menu (hamburger turns into an X), the camera moves behind the car, and Escape closes it.
- [ ] Clicking a rail item crossfades the preview and slides the content in with the overshoot easing in 300ms.
- [ ] Pressing M opens the map; the tabs slide off to the right; the marker follows the car and its ring pulses (scale 1 → 1.2 → 1 → 1.2 → 1) after it moves.
- [ ] The first drive of 10m shows a toast that drops in from above with an overshoot, stays about 4s and leaves with a lift-and-shrink.
- [ ] Unlocking "Explorer" unlocks the white paint; clicking it recolors the car body to `#F2EEE8`.
- [ ] Typing in the whisper input never moves the car; a valid note turns the field rose `#FFCECA` and posting adds a floating label in the world.
- [ ] With `three.min.js` blocked, the page shows the 2D fallback, the `toast.no3d` message, and the menu and map still work, with no uncaught error in the console.

### Responsive

- [ ] At 800px wide the previews are hidden and the rail is a horizontal row above the content panel.
- [ ] At 1100px the rail items are 44px; at 360px they are 40px with a 4px gap and the whole rail fits.
- [ ] At 320×568 no overlay (menu, toasts, modals) extends past the viewport edges.
- [ ] On a touch device the six touch buttons appear per mode, press-and-hold on the canvas drives toward the finger, and no hover styles stick after tapping.
- [ ] In portrait the camera FOV is 46°; resizing keeps the canvas full-viewport without distortion.

### Accessibility

- [ ] The first Tab shows the skip link at `top: 16px`; activating it focuses the menu tab.
- [ ] Every focusable element shows a 2px `#FFCECA` outline (or ring on the edge tabs) on keyboard focus.
- [ ] With the menu open, Tab cycles only inside the menu; arrow keys move between rail tabs; Escape closes and returns focus to the menu tab.
- [ ] With `prefers-reduced-motion: reduce`, the intro is skipped, the camera snaps, rings do not pulse, the map marker does not bounce, and toasts only fade.
- [ ] All text/background pairs are ≥ 4.5:1 per the Pairings table, and input borders use `--frame-strong`.
- [ ] With JavaScript disabled, the noscript panel shows the home and controls copy.

---

## Sources

- https://bruno-simon.com/ — rendered DOM in `tools/tmp/bruno-simon/html/asset_4__e50c794b` (dump; not reopened for v2, network to the original is blocked).
- Bundles: `/assets/index-ORr3L4no.js` (main, Three.js r183, GSAP 3.12.5, Howler), `/assets/rapier-BmPn8Tpt.js`, `/assets/index-Di03QkGT.css`.
- Fonts: `/fonts/Pally-{Regular,Medium,Bold}.{woff2,woff,ttf}`; `https://fonts.googleapis.com/css2?family=Amatic+SC:wght@700&family=Nunito:wght@400;700;900&display=block`.
- Preloaded assets: `/respawns/respawnsReferences-compressed.glb`, `/behindTheScene/stars.ktx`, `/intro/sound.ktx`, `/palette.ktx`; favicons and manifest under `/favicons/`; OG image `/social/share-image.png`.
- Runtime model and texture URLs as declared in the JS resource loader (listed in Assets).
- Repository files read for v2: `websites/bruno-simon/design.md` (v1), `template/design.md`, `tests/run-tests.js`, and the previous build in `showcase/{html,css,js}/bruno-simon/` (drift check only). No repo-root screenshot belongs to this site.

---

## Changelog

- 2026-06-19 — Initial draft by design.md sub-agent.
- 2026-12-18 — v2 rewrite by design.md-gen v2: tokens, desktop-first
  breakpoint contract, menu/modal/toast blueprint and DOM skeleton,
  component state tables, a fully specified Three.js r158 stand-in
  world (geometry, colors, lights, camera, kinematics), 2D fallback,
  behaviors, substitution recipes, original copy deck, accessibility
  fixes and acceptance criteria. Resolved: root size 20px (not 16px) at
  desktop; page radial stop order; white-on-plum contrast corrected to
  16.04:1; observed `#555555` input border raised for contrast.
