# ToyFight — design.md

> A structured design specification of **https://toyfight.co**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/toyfight/` (gitignored)
> **Build target:** `showcase/html/toyfight/index.html`, `showcase/css/toyfight/style.css`, `showcase/js/toyfight/script.js`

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

ToyFight is a small UK creative studio whose homepage feels like a toy box built by type nerds: a linen-cream page, a playful 3D scene behind the headline, and words set inside rounded colored "chips" as if every phrase were a sticker. It is aimed at brands and collaborators who want a studio that is both careful and mischievous, so the design pairs a chunky pixel-capable grotesk with a calm condensed sans and a tiny monospace for metadata. Motion is snappy and generous: labels roll up inside their buttons, corners soften from square to pill on hover, sections slide in on scroll and a wall of black bars sweeps across the screen between pages. Dark bands hold the intro statement and the three featured projects, and an off-white footer closes the page with chip-shaped links. Hidden filters (pop, black-and-white, negative, disco, CRT) reward people who poke at it.

**Category:** Portfolio (creative studio)
**Primary surface observed:** Homepage (`/`) and `/services` (RSC payload); this spec builds the homepage.
**Tone:** confident, playful, craft-obsessed, punctuation-light.
**Framework detected (if any):** Next.js 14+ (App Router) with styled-components SSR; Prismic CMS; GSAP 3.12.2 + ScrollTrigger; Lenis 1.0.42; Spline runtime 1.9.82.

### Signature traits (must survive any rebuild)

1. Linen page `--bg-base` `#FAF6EF` with ink `--ink` `#0D0D0E`, interrupted by one continuous ink band (intro + featured work + tagline) and closed by an off-white `--block` `#F1EDE7` footer.
2. Words as chips: the hero H1 is three separate rounded chips (radius 100px) — first on lavender `#E9E3F3`, middle on frosted glass `rgba(241, 237, 231, 0.3)` with `backdrop-filter: blur(10px)`, last on pink `#FFD8F5` — floating over a moving 3D-ish toy scene.
3. Three type voices: `--font-display` (Space Grotesk standing in for FK Raster Grotesk) for headlines and labels with negative tracking; `--font-body` (Roboto Condensed for Spezia Condensed) for big paragraphs; `--font-mono` (DM Mono 500 for Spezia Mono) for tiny uppercase metadata.
4. Roll-up labels: every button, nav link and the logo pill hold two stacked copies of their label; on hover the first slides up out of a mask and the second slides in, with `--ease-expo` `cubic-bezier(0.19, 1, 0.22, 1)`.
5. Corner morph: buttons go from `border-radius: 2px` to `23px` over 1200ms `--ease-expo` on hover/focus.
6. The black-bar transition mask: 10 vertical `#0D0D0E` bars (4 on mobile) that sweep in/out with a centered three-chip loading pill; the build plays it on first load and on placeholder link clicks.
7. The "toyfight" logo pill: a 40px black circle with a blinking cursor that widens to 88px and rolls in the name on hover.
8. A yellow `#FFE500` "say hello" chip in the hero corner and accent tag chips (`#FFF490`, `#FDEDD4`, `#E9E3F3`) on the featured tiles — color appears only inside chips, never as section backgrounds.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (a 2D-canvas toy scene, CSS gradient "videos").
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build". It does not include the
  Spline scene, the audio, the chat panel (TOS) or analytics.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#FAF6EF` | Linen cream on `body`. |
| Background (elevated) | `--block` | `#F1EDE7` | Off-white chip, light buttons, footer band, mobile toggle. |
| Background (subtle) | `--block-dark` | `#1C1C1E` | Dark tile / image-wrap block inside the ink band. |
| Background (ink band) | `--ink` | `#0D0D0E` | Intro, featured work and tagline band; also primary text on light. |
| Card (rare) | `--card` | `#212826` | Teal-black; used for media placeholders in tiles (spec use). |
| Text (primary) | `--text-primary` | `#0D0D0E` | Same as `--ink`. |
| Text (secondary) | `--text-secondary` | `#5E5B57` | (spec) Muted text on light (footer captions); 6.27:1 on `#FAF6EF`. |
| Text (muted) | `--text-muted-inverse` | `#A3A09B` | (spec) Muted text on ink (tile meta); 7.45:1 on `#0D0D0E`. |
| Text (inverse) | `--text-inverse` | `#FAF6EF` | Text on the ink band. |
| Accent | `--accent-yellow` | `#FFE500` | "Say hello" chip only. |
| Accent (hover) | `--accent-yellow-hover` | `#FFF490` | (spec) Hover fill of the yellow chip (uses the observed lemon). |
| Accent lavender | `--accent-lavender` | `#E9E3F3` | First hero chip; third tile tag. |
| Accent pink | `--accent-pink` | `#FFD8F5` | Last hero chip. |
| Accent peach | `--accent-peach` | `#FDEDD4` | Second tile tag. |
| Accent lemon | `--accent-lemon` | `#FFF490` | First tile tag. |
| Mobile nav | `--accent-grey` | `#DCDCDC` | Mobile menu panel background (v1 called it "cyan-grey"; the value is neutral grey). |
| Border | `--border` | `rgba(13, 13, 14, 0.5)` | `HorizontalRule` 0.5px line (build: 1px). |
| Border (inverse) | `--border-inverse` | `rgba(250, 246, 239, 0.2)` | (spec) 1px rule inside the ink band. |
| Glass chip | `--chip-glass` | `rgba(241, 237, 231, 0.3)` | With `backdrop-filter: blur(10px)`. |
| Glass chip (dark) | `--chip-glass-dark` | `rgba(241, 237, 231, 0.05)` | Blocks inside the ink band. |
| Play glass | `--play-glass` | `rgba(230, 227, 223, 0.2)` | Play button, `backdrop-filter: blur(15px)`. |
| Chip shade | `--chip-shade` | `rgba(0, 0, 0, 0.05)` | `::before` overlay on hero chips for contrast. |
| Scanline dark | `--scan-a` | `rgba(0, 0, 0, 1)` | CRT overlay stripes. |
| Scanline light | `--scan-b` | `rgba(51, 51, 51, 0.5)` | CRT overlay stripes. |
| Selection | `--selection-bg` / `--selection-fg` | `#0D0D0E` / `#FAF6EF` | `::selection` inverted, `text-shadow: none`. |

Toy-scene palette for the hero canvas (spec — stand-in for the Spline scene colors, built from the observed accents): `#E9E3F3`, `#FFD8F5`, `#FFE500`, `#FFF490`, `#FDEDD4`, `#0D0D0E`, `#1C1C1E`.

- **Usage ratios** (homepage, one desktop viewport at a time): hero viewport — `--bg-base` 55 %, toy shapes 35 %, chips 8 %, ink text 2 %. Ink-band viewports — `--ink` 70 %, `--block-dark` tiles 22 %, text 6 %, accent tags < 2 %. Footer — `--block` 85 %, `--bg-base` chips 10 %, ink text 5 %.
- **Pairings** (WCAG 2.1, computed):
  - `#0D0D0E` on `#FAF6EF` — 18.03:1; on `#F1EDE7` — 16.66:1; on `#E9E3F3` — 15.49:1; on `#FFD8F5` — 15.16:1; on `#FFE500` — 15.23:1; on `#FFF490` — 17.20:1; on `#FDEDD4` — 16.87:1; on `#DCDCDC` — 14.17:1.
  - `#FAF6EF` on `#0D0D0E` — 18.03:1; on `#1C1C1E` — 15.79:1; on `#212826` — 13.96:1.
  - `#F1EDE7` on `#0D0D0E` (logo pill, dark buttons) — 16.66:1.
  - `#5E5B57` on `#FAF6EF` — 6.27:1; on `#F1EDE7` — 5.79:1.
  - `#A3A09B` on `#0D0D0E` — 7.45:1; on `#1C1C1E` — 6.53:1.
  - Glass chip text: `#0D0D0E` on `rgba(241,237,231,0.3)` over the canvas; worst case over the ink toy (`#0D0D0E`) the blended chip is ≈ `#51504F` → 2.6:1. The build MUST keep the dark toy shape out of the middle 40 % of the canvas height (see Behavior "Toy scene") so the glass chip always sits over cream or pastel (≥ 12:1).
- **Theme switching:** no dark mode. Section-level: `#intro`, `#work`, `#tagline` are ink; the rest is light. Easter-egg classes on `<html>` change `filter` (see Behavior "Filter modes"): `.pop` `saturate(10) contrast(3)`, `.bw` `grayscale(1)`, `.negative` `invert(1)`, `.disco` hue-rotate animation, `.sepia` `sepia(1)`, `.blur` `blur(5px)`, `.crt` `blur(1px)` + CRT overlay visible; `transition: filter 0.5s linear`.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero word (H1 chip) | `var(--font-display)` | 400 | `var(--fs-hero)` = `clamp(28px, calc(28px + 30 * (min(100vw, 177.78vh) - 375px) / 905), 58px)` | 1.1 | `-0.03em` |
| H1 (intro statement) | `var(--font-display)` | 400 | `var(--fs-h1)` = `clamp(36px, 10.857px + 2.4554vw, 58px)` | 1.1 | `-0.03em` |
| H2 (section label) | `var(--font-display)` | 400 | `var(--fs-h2)` = `clamp(28px, 16.571px + 1.1161vw, 38px)` | 1.1 | `-0.02em` |
| H3 | `var(--font-display)` | 400 | `var(--fs-h3)` = `24px` | 1.1 | `-0.02em` |
| H4 (tile titles, tagline, nav, chips) | `var(--font-display)` | 400 | `var(--fs-h4)` = `18px` | 1.1 | `-0.02em` |
| Body XL | `var(--font-body)` | 400 | `var(--fs-body-xl)` = `clamp(32px, 26.222px + 1.5408vw, 42px)` | 1.1 | `-0.02em` |
| Body L (intro paragraph) | `var(--font-body)` | 400 | `var(--fs-body-l)` = `clamp(26px, 22.533px + 0.9245vw, 32px)` | 1.4 | `-0.02em` |
| Body (base) | `var(--font-body)` | 400 | `var(--fs-body)` = `18px` | 1.3 | `-0.02em` |
| Body M (UI captions) | `var(--font-body)` | 400 | `var(--fs-body-m)` = `clamp(16px, 23.889px - 0.7704vw, 21px)` | 1.3 | `-0.02em` |
| Mono list | `var(--font-mono)` | 500 | `var(--fs-mono)` = `12px` | 1.4 | `0` |
| Caption / tag (mono) | `var(--font-mono)` | 500 | `var(--fs-caption)` = `11px` (observed 10px; +1px for legibility, spec) | 1.1 | `0.04em` |
| Terminal (year ticker, loader chips) | `var(--font-display)` | 400 | `var(--fs-terminal)` = `12px` | 1.6 | `0` |
| Button label | `var(--font-display)` | 400 | `var(--fs-button)` = `11px` | 1 | `-0.02em` |
| Logo pill text | `var(--font-mono)` | 500 | `12px` (spec) | 1 | `0.08em` |
| Mobile nav item | `var(--font-display)` | 400 | `var(--fs-mnav)` = `clamp(25px, 8vw, 58px)` (spec curve; observed bounds 25–58px) | 1.1 | `-0.02em` |

Resolved sizes (px):

| Token | 375×812 | 768×1024 | 1440×900 | 1920×1080 |
| --- | --- | --- | --- | --- |
| `--fs-hero` | 28 | 41.0 | 58 | 58 |
| `--fs-h1` | 36 | 36 | 46.2 | 58 |
| `--fs-h2` | 28 | 28 | 32.6 | 38 |
| `--fs-body-xl` | 32 | 38.1 | 42 | 42 |
| `--fs-body-l` | 26 | 29.6 | 32 | 32 |
| `--fs-body-m` | 21 | 18.0 | 16 | 16 |
| `--fs-mnav` | 30 | 58 | (hidden) | (hidden) |

Notes:

- Units: the original sets `html { font-size: 62.5% }` (1rem = 10px) and writes every size in rem. This spec converts every value to px (rem × 10). The build MUST use the px values here and MUST NOT set `html { font-size: 62.5% }`.
- `--fs-hero` scales with `min(100vw, 100vh × 1.7778)`, so a short wide window gets smaller words (observed two-axis clamp). It reaches its 58px cap at 1280px wide (if the window is at least 720px tall).
- v1 also lists a "Display S1" role (`clamp(36px…72px)` / `clamp(72px…102px)`); it is not used on the homepage's hero (the hero wrapper overrides H1 size as above). The build does not use Display S1.
- `text-transform: uppercase` on: button labels, mono captions/tags, terminal ticker, loader chips. Everything else is sentence case. The logo pill text is lowercase `toyfight` (v1 states the rendered letters are lowercase with `text-transform: none`; other v1 mentions write it in capitals as a name — this spec follows the explicit rendering note).
- `font-variation-settings`: the original sets `"pxls" 30, "jnts" 100` on the display family. Space Grotesk has no such axes; the build MUST NOT set `font-variation-settings`.
- `text-wrap: balance` on `.intro__title` and `.tile__title` (spec). `hyphens: none`.
- `font-variant-numeric: tabular-nums` on the year ticker (spec).
- Split markup: every roll-up label is two stacked copies (see Components "Roll label"). No per-character splitting on the homepage (per-character `SplitText` is observed only on `/services`).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| FKRasterGrotesk (variable, custom `pxls`/`jnts` axes, licensed) | Space Grotesk | 400, 500 | `"Space Grotesk", "Arial", sans-serif` | Techy grotesk with squared joints and open apertures, close to FK Raster at its smooth `pxls 30` setting; tight negative tracking still reads; x-height similar. |
| SpeziaCondensed (licensed) | Roboto Condensed | 400 | `"Roboto Condensed", "Arial Narrow", Arial, sans-serif` | Neutral condensed grotesk; large paragraphs keep the same narrow measure and calm texture. |
| SpeziaMono 500 (licensed) | DM Mono | 500 | `"DM Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` | Neutral grotesk-style mono (no slab serifs, unlike Space Mono) with a real 500 weight for tiny uppercase tags. |

Exact `<link>` the build MUST use:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Roboto+Condensed:wght@400&family=Space+Grotesk:wght@400;500&display=swap" rel="stylesheet">
```

The build MUST NOT declare `@font-face` rules that name FKRasterGrotesk, SpeziaCondensed or SpeziaMono (the cheap v1 build did this with `local()` sources that never resolve).

### Spacing & radius

- **Base unit:** 4px.
- **Scale (px; observed rem × 10):** `--space-1: 1px`, `--space-2: 2px`, `--space-4: 4px`, `--space-6: 6px`, `--space-8: 8px`, `--space-10: 10px`, `--space-12: 12px`, `--space-16: 16px`, `--space-20: 20px`, `--space-24: 24px`, `--space-28: 28px`, `--space-32: 32px`, `--space-40: 40px`, `--space-48: 48px`, `--space-64: 64px`, `--space-70: 70px`, `--space-78: 78px`, `--space-96: 96px`, `--space-120: 120px`.
- **Fluid space:**

| Token | Value | 375 | 768 | 1440 | 1920 |
| --- | --- | --- | --- | --- | --- |
| `--gutter` | `clamp(20px, 13.204px + 1.8123vw, 48px)` | 20 | 27.1 | 39.3 | 48 |
| `--col-gap` | `clamp(10px, 6.602px + 0.9061vw, 24px)` | 10 | 13.6 | 19.7 | 24 |
| `--spacer` | `clamp(32px, 10.155px + 5.8252vw, 122px)` | 32 | 54.9 | 94.0 | 122 |
| `--hero-gap` | `clamp(4px, 3.029px + 0.2589vw, 8px)` | 4 | 5 | 6.8 | 8 |
| `--intro-pt` | `clamp(128px, 118.534px + 2.5243vw, 167px)` | 128 | 137.9 | 154.9 | 167 |
| `--footer-pt` | `clamp(32px, 97.864px - 3.4304vw, 85px)` | 85 | 71.5 | 48.5 | 32 |
| `--tile-pad` | `clamp(16px, 10.98px + 1.338vw, 32px)` (spec curve; observed bounds 16–32px) | 16 | 21.3 | 30.2 | 32 |
| `--hero-maxw` | `clamp(380px, 205.243px + 46.6019vw, 1100px)` | 380 | 563 | 876 | 1100 |

- **Section padding:**

| Section | Top | Bottom | Sides |
| --- | --- | --- | --- |
| `#hero` | 0 (content centered in 100svh) | 0 | `--gutter` |
| `#intro` | `--intro-pt` | 134px (<1280), 78px (≥1280) | `--gutter` |
| `#work` | 120px | 100px | `--gutter` |
| `#tagline` | `--spacer` | `--spacer` | `--gutter` |
| `footer` | `--footer-pt` | 28px | `--gutter` |

- **Radii:** `--radius-xs: 2px` (button default, sharp chip), `--radius-sm: 4px` (tiles, media, default block), `--radius-md: 6px`, `--radius-lg: 8px` (mobile menu items' inner, logo cursor), `--radius-xl: 10px`, `--radius-play: 16px` (play button), `--radius-hover: 23px` (button hover), `--radius-chip: 100px` (hero chips), `--radius-pill: 999px` (full pill: logo, toggle, loader chips, mobile items).
- **Shadows:** none on UI (`--shadow-none: none`). The only observed shadow is `drop-shadow(3px 5px 3px rgb(0, 0, 0))` on the CRT corner paths (`--shadow-crt`).
- **Backdrop blur:** `--blur-chip: blur(10px)` (hero glass chip), `--blur-play: blur(15px)` (play button).
- **Borders / hairlines:** `--rule: 1px solid var(--border)` (light, spec 1px for observed 0.5px), `--rule-inverse: 1px solid var(--border-inverse)` in the ink band.
- **Z-index layers (observed values kept):**

| Layer | Token | Value |
| --- | --- | --- |
| Hero canvas | `--z-canvas` | 0 |
| Hero chips | `--z-hero-words` | 2 |
| Sections (intro) | `--z-intro` | 3 |
| Hero section | `--z-hero` | 4 |
| Smooth content wrapper | `--z-content` | 29 |
| Header | `--z-header` | 31 |
| Mobile nav | `--z-mnav` | 30 (spec: below header so the toggle stays on top; observed 31 = header) |
| Transition mask | `--z-mask` | 60 |
| CRT overlay | `--z-crt` | 99 |
| Skip link | `--z-skip` | 100 |

### Iconography

- **Style:** no icon library; inline SVGs only; filled glyphs (play) and 1.8px strokes (arrows, spec).
- **Library (if observable):** none.
- **Sizes:** button icon box 38×38px (large button); play glyph 33px wide inside the glass chip; arrow 14px.
- **Inventory for the build:**

| Icon | Where | viewBox | Size | SVG (build) |
| --- | --- | --- | --- | --- |
| Play triangle | `.playBtn` | `0 0 24 24` | 22×22px (spec; observed glyph width 33px) | `<path d="M7 4.5V19.5L19.5 12L7 4.5Z" fill="currentColor"/>` |
| Arrow right | `.btn--large .btn__icon` | `0 0 24 24` | 14×14px | `<path d="M4 12H19M13 6L19 12L13 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/>` |
| Arrow up-right | tile CTA `.btn--small .btn__icon` | `0 0 24 24` | 10×10px | `<path d="M7 17L17 7M9 7H17V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>` |
| CRT corner | `.crt__corner` ×4 | `0 0 1330 850` | full viewport | `<path d="M0 0H220C90 40 30 120 0 240Z" fill="#0D0D0E"/>` (spec simple curved corner; rotated copies) |

---

## Design Tokens

```css
:root {
  /* color — surfaces */
  --bg-base: #FAF6EF;
  --block: #F1EDE7;
  --block-dark: #1C1C1E;
  --ink: #0D0D0E;
  --card: #212826;
  /* color — text */
  --text-primary: #0D0D0E;
  --text-secondary: #5E5B57;
  --text-inverse: #FAF6EF;
  --text-muted-inverse: #A3A09B;
  /* color — accents */
  --accent-yellow: #FFE500;
  --accent-yellow-hover: #FFF490;
  --accent-lavender: #E9E3F3;
  --accent-pink: #FFD8F5;
  --accent-peach: #FDEDD4;
  --accent-lemon: #FFF490;
  --accent-grey: #DCDCDC;
  /* color — lines, glass, overlays */
  --border: rgba(13, 13, 14, 0.5);
  --border-inverse: rgba(250, 246, 239, 0.2);
  --chip-glass: rgba(241, 237, 231, 0.3);
  --chip-glass-dark: rgba(241, 237, 231, 0.05);
  --play-glass: rgba(230, 227, 223, 0.2);
  --chip-shade: rgba(0, 0, 0, 0.05);
  --scan-a: rgba(0, 0, 0, 1);
  --scan-b: rgba(51, 51, 51, 0.5);
  --selection-bg: #0D0D0E;
  --selection-fg: #FAF6EF;
  /* type — families */
  --font-display: "Space Grotesk", "Arial", sans-serif;
  --font-body: "Roboto Condensed", "Arial Narrow", Arial, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  /* type — sizes */
  --fs-hero: clamp(28px, calc(28px + 30 * (min(100vw, 177.78vh) - 375px) / 905), 58px);
  --fs-h1: clamp(36px, 10.857px + 2.4554vw, 58px);
  --fs-h2: clamp(28px, 16.571px + 1.1161vw, 38px);
  --fs-h3: 24px;
  --fs-h4: 18px;
  --fs-body-xl: clamp(32px, 26.222px + 1.5408vw, 42px);
  --fs-body-l: clamp(26px, 22.533px + 0.9245vw, 32px);
  --fs-body: 18px;
  --fs-body-m: clamp(16px, 23.889px - 0.7704vw, 21px);
  --fs-mono: 12px;
  --fs-caption: 11px;
  --fs-terminal: 12px;
  --fs-button: 11px;
  --fs-logo: 12px;
  --fs-mnav: clamp(25px, 8vw, 58px);
  --lh-tight: 1;
  --lh-head: 1.1;
  --lh-body: 1.3;
  --lh-body-l: 1.4;
  --lh-terminal: 1.6;
  --tr-hero: -0.03em;
  --tr-head: -0.02em;
  --tr-caption: 0.04em;
  --tr-logo: 0.08em;
  /* space — fixed */
  --space-1: 1px;
  --space-2: 2px;
  --space-4: 4px;
  --space-6: 6px;
  --space-8: 8px;
  --space-10: 10px;
  --space-12: 12px;
  --space-16: 16px;
  --space-20: 20px;
  --space-24: 24px;
  --space-28: 28px;
  --space-32: 32px;
  --space-40: 40px;
  --space-48: 48px;
  --space-64: 64px;
  --space-70: 70px;
  --space-78: 78px;
  --space-96: 96px;
  --space-120: 120px;
  /* space — fluid */
  --gutter: clamp(20px, 13.204px + 1.8123vw, 48px);
  --col-gap: clamp(10px, 6.602px + 0.9061vw, 24px);
  --spacer: clamp(32px, 10.155px + 5.8252vw, 122px);
  --hero-gap: clamp(4px, 3.029px + 0.2589vw, 8px);
  --intro-pt: clamp(128px, 118.534px + 2.5243vw, 167px);
  --footer-pt: clamp(32px, 97.864px - 3.4304vw, 85px);
  --tile-pad: clamp(16px, 10.98px + 1.338vw, 32px);
  --hero-maxw: clamp(380px, 205.243px + 46.6019vw, 1100px);
  --max-w: 1920px;
  --header-h: 80px;
  /* radius, shadow, blur */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 10px;
  --radius-play: 16px;
  --radius-hover: 23px;
  --radius-chip: 100px;
  --radius-pill: 999px;
  --shadow-none: none;
  --shadow-crt: drop-shadow(3px 5px 3px rgb(0, 0, 0));
  --blur-chip: blur(10px);
  --blur-play: blur(15px);
  --rule: 1px solid var(--border);
  --rule-inverse: 1px solid var(--border-inverse);
  /* motion — easing */
  --ease-expo: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-smooth: cubic-bezier(0.13, 0.47, 0.13, 0.98);
  --ease-back: cubic-bezier(1, -0.5, 0, 1.5);
  --ease-scan: cubic-bezier(0.8, 0, 0.2, 0.99);
  --ease-inout: ease-in-out;
  /* motion — durations */
  --dur-fast: 300ms;
  --dur-ui: 400ms;
  --dur-filter: 500ms;
  --dur-roll: 667ms;
  --dur-reveal-2: 700ms;
  --dur-rule: 1000ms;
  --dur-morph: 1200ms;
  --dur-blink: 1500ms;
  --dur-disco: 2000ms;
  --dur-ticker: 2000ms;
  --dur-bar: 600ms;
  --stagger-bar: 40ms;
  --stagger-reveal: 80ms;
  /* layers */
  --z-canvas: 0;
  --z-hero-words: 2;
  --z-intro: 3;
  --z-hero: 4;
  --z-content: 29;
  --z-mnav: 30;
  --z-header: 31;
  --z-mask: 60;
  --z-crt: 99;
  --z-skip: 100;
  /* breakpoints (mobile-first; use literally in @media)
     tablet:  (min-width: 768px)    — 12 columns, nav visible
     desktop: (min-width: 1280px)   — 14 columns, say-hello chip visible
     wide:    (min-width: 1440px)   — intro copy re-placed
     xl:      (min-width: 1920px)   — container cap 1920px
     pinned:  (min-width: 1280px) and (min-height: 950px) — 100vh bands
     mobile-only: (max-width: 767.98px) */
}
```

---

## Layout & Grid

- **Max content width:** `--max-w` 1920px; `.container { width: 100%; max-width: var(--max-w); margin: 0 auto; padding-left: var(--gutter); padding-right: var(--gutter); }` (observed `ContainerMain`). Section backgrounds are full-bleed; content is inside `.container`.
- **Page gutter:** `--gutter` (20 → 48px).
- **Grid:** `.grid { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); column-gap: var(--col-gap); }` with `--columns: 6` (base), `12` at `(min-width: 768px)`, `14` at `(min-width: 1280px)`.
  - Decision: v1 records 14 columns only at ≥1920px, but every observed `GridItemMain` placement for ≥1280 and ≥1440 (`6/8`, `7/7`, `7/6`, `9/4`) only fits inside 14 columns (`6 + 8 − 1 = 13 > 12`). This spec uses 14 columns from 1280px. Placements are written `start / span n`.
- **Breakpoints:** mobile-first; the build MUST write base styles for mobile and add `min-width` queries (matching the original's `48rem`, `80rem`, `90rem`, `120rem`).

| Name | Query | Columns |
| --- | --- | --- |
| Mobile (base) | none; mobile-only rules use `(max-width: 767.98px)` | 6 |
| Tablet | `(min-width: 768px)` | 12 |
| Desktop | `(min-width: 1280px)` | 14 |
| Wide | `(min-width: 1440px)` | 14 |
| XL | `(min-width: 1920px)` | 14 (container capped) |
| Pinned bands | `(min-width: 1280px) and (min-height: 950px)` | — |

- **Observed placements (kept):**

| Element | Mobile | ≥768 | ≥1280 | ≥1440 | ≥1920 |
| --- | --- | --- | --- | --- | --- |
| `.intro__title` | `1 / -1` | `5 / span 8` | `6 / span 8` | `7 / span 7` | `8 / span 7` |
| `.intro__lede` (aside) | `1 / -1` | `1 / span 6` | `1 / span 6` | `1 / span 6` | `1 / span 7` |
| `.intro__media` | `1 / -1` | `8 / span 5` | `7 / span 6` | `7 / span 6` | `9 / span 6` |
| `.tile--2` | `1 / -1` | `1 / span 6` | `9 / span 4` | `9 / span 4` | `11 / span 4` |
| `.tile--3` | `1 / -1` | `7 / span 6` | `9 / span 4` | `9 / span 4` | `11 / span 4` |
| `.tile--1` (primary) | `1 / -1` | `1 / -1` | `1 / span 8`, rows 1–2 | same | `1 / span 10`, rows 1–2 |
| `.work__aside` | `1 / -1`, first | `1 / -1`, first | `13 / span 2`, rows 1–2 | same | hidden column → moves above grid (spec) |

  (The `.intro__lede` and `.tile--1` / `.work__aside` placements are (spec) completions around the observed ones.) At ≥1920 the aside sits above the grid as at tablet, right aligned, so the 14 columns hold primary `1 / span 10` and side tiles `11 / span 4`.
- **Vertical rhythm:** `--spacer` between blocks inside sections; bands at `(min-width: 1280px) and (min-height: 950px)` get `min-height: 100vh` (observed `HomeIntroPinned`, `HomeLinksPinned`; the original also pins them with ScrollTrigger — the build does not pin).

Page flow, top to bottom: `.mask` (fixed transition mask, plays on load) → `#header` (fixed) → `#mnav` (fixed mobile panel) → `main#main` containing `#hero` (light, 100svh) → `#intro` (ink) → `#work` (ink) → `#tagline` (ink) → `footer#footer` (off-white). Fixed overlay `.crt` (hidden until `.crt` mode).

---

## Page Blueprint

### 0. Skip link (`.skipLink`)

- **Purpose:** jump to `#main`.
- **Box:** `position: fixed; top: var(--space-8); left: var(--space-8); z-index: var(--z-skip)`; `transform: translateY(-150%)`; on `:focus-visible` `translateY(0)`.
- **Contents:** `<a class="skipLink" href="#main">` — `--font-display` `--fs-h4`, `--ink` on `--accent-yellow`, padding `var(--space-12) var(--space-16)`, radius `--radius-pill`. Copy `a11y.skip`.

### 1. Transition mask (`.mask`)

- **Purpose:** the black-bar wipe; plays once on load (bars retract) and on every placeholder-link click (bars sweep in, then out).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-mask); pointer-events: none; display: flex`. Each bar `.mask__bar` `flex: 0 0 10%; height: 100%; background: var(--ink); transform-origin: 0 100%; transform: scaleX(1.05)` (1.05 overlaps neighbors so no hairline seams). Mobile (`max-width: 767.98px`): bars `flex-basis: 25%`, bars 5–10 `display: none`.
- **Contents:** 10 × `<div class="mask__bar">`; centered `.mask__pill` (`position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; gap: var(--space-4)`) holding three `.mask__chip` spans: `background: var(--block); color: var(--ink); border-radius: var(--radius-pill); padding: 16px 16px 13px 16px` (observed), `--font-display` `--fs-terminal` uppercase `--lh-tight`; each chip's text sits inside an `overflow: hidden` span for the slide-up. Copy `mask.c1`, `mask.c2`, `mask.c3`.
- **States:** `.mask.is-covering` (bars `scaleX(1.05)`, chips visible) and `.mask.is-open` (bars `scaleX(0)`, chips `translateY(100%)`, `visibility: hidden` after the last bar). Initial HTML state: `is-covering` (with `html.js`); `html:not(.js) .mask { display: none; }`.
- **Motion:** `mask-out` / `mask-in` timelines (JS-driven animations).
- **Responsive:** 4 bars at 25 % on mobile, 10 bars at 10 % from 768px.

### 2. Header (`#header`, `.header`)

- **Purpose:** logo pill, center nav, mobile toggle.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-header); padding: var(--gutter); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; pointer-events: none` (children `pointer-events: auto`); transparent background (observed); height ≈ `--header-h` 80px at 1440.
- **Contents:**
  1. `a.logo` (TFMain) — column 1, `justify-self: start`. See Components "Logo pill". Copy `brand.logo`, `aria-label` copy `a11y.logo`.
  2. `nav.header__nav[aria-label="Primary"]` — column 2, `display: none` below 768px, `display: flex; gap: var(--space-4)` from 768px. Four `a.navChip` links (Components "Nav chip"), copy `nav.work`, `nav.services`, `nav.studio`, `nav.contact`.
  3. `button.mtoggle` — column 3, `justify-self: end`; visible below 768px only (`display: none` from 768px). See Components "Mobile toggle".
  4. From 768px column 3 holds `a.btn.btn--small.btn--dark.header__cta` copy `header.cta` (`justify-self: end`) (spec; v1 header anatomy shows only logo/nav/toggle; a right-side control keeps the 3-column balance and gives desktop a contact affordance).
- **Motion:** header fades in after the mask (`opacity 0 → 1`, 400ms `--ease-smooth`, delay 200ms after `mask-out` ends) (spec).
- **Responsive:** <768: logo left, toggle right; ≥768: logo, centered nav, CTA right.

### 3. Mobile nav (`#mnav`, `.mnav`)

- **Purpose:** full-screen menu on phones.
- **Box:** `position: fixed; inset: 0; height: 100dvh; z-index: var(--z-mnav); background: var(--accent-grey); padding: 60px 10px 26px 10px` (observed); `display: flex; flex-direction: column; justify-content: space-between`; closed: `opacity: 0; visibility: hidden`; open `.mnav.is-open`: `opacity: 1; visibility: visible`; `transition: opacity var(--dur-fast) var(--ease-inout), visibility 0s linear var(--dur-fast)` (closed) / `visibility 0s` (open). Only rendered below 768px (`display: none` from 768px).
- **Contents:**
  1. `<nav aria-label="Mobile"><ul class="mnav__list">` — `display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-4)`; five `a.mnav__item` pills: `background: var(--bg-base); color: var(--ink); border-radius: var(--radius-pill); padding: var(--space-16)`, `--font-display` `--fs-mnav` `--lh-head` `--tr-head`. Copy `nav.work`, `nav.services`, `nav.studio`, `nav.contact`, and a fifth pill on `--accent-yellow` copy `hero.hello`.
  2. `ul.mnav__social` — column of three `--fs-h4` links, copy `social.ig`, `social.li`, `social.vimeo`.
  3. `p.mnav__meta` — `--font-mono` `--fs-caption` uppercase `--tr-caption`, copy `mnav.meta`.
- **Motion:** items `slide-up` (translateY(100%) → 0 inside their own mask, 400ms `--ease-smooth`, stagger 60ms) when opening.

### 4. Hero (`#hero`, `.hero`)

- **Purpose:** the three-chip headline over the toy scene.
- **Box:** `position: relative; z-index: var(--z-hero); height: 100svh; min-height: 560px; display: flex; align-items: center; justify-content: center; overflow: hidden; background: var(--bg-base)`.
- **Contents (DOM order):**
  1. `canvas.hero__canvas` — `position: absolute; inset: 0; width: 100%; height: 100%; z-index: var(--z-canvas)`; `aria-hidden="true"`. See Behavior "Toy scene".
  2. `h1.hero__title` (HomeHeroHeading) — `position: relative; z-index: var(--z-hero-words); display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--hero-gap); width: 95%; max-width: var(--hero-maxw); margin: -60px auto 0; pointer-events: none` (observed `margin-top: -6rem` for the no-Spline layout). Three `span.chip.chip--hero` children (Components "Hero chip"):
     - chip 1 `.chip--lavender` copy `hero.w1`;
     - chip 2 `.chip--glass` copy `hero.w2`;
     - chip 3 `.chip--pink` copy `hero.w3`.
     Font `--font-display` 400 `--fs-hero` `--lh-head` `--tr-hero`, color `--ink`.
  3. `p.hero__ticker` (year caption) — `position: absolute; left: var(--gutter); bottom: var(--gutter); z-index: var(--z-hero-words); mix-blend-mode: difference; color: var(--bg-base)`; `--font-display` `--fs-terminal` `--lh-terminal` uppercase, tabular numbers. Holds three `span.hero__tick` stacked (`position: absolute` except the first), only one at `opacity: 1`. Copy `hero.tick1` (current year from JS, fallback `2026`), `hero.tick2`, `hero.tick3`.
  4. `a.hello` (HomeContact) — `position: absolute; right: var(--gutter); bottom: 0; padding-bottom: 70px; display: none` below 1280px, `display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-4)` from 1280px (observed hidden <1280, `padding-bottom: 70px`, `gap: 0.4rem`). Contains a `.chip.chip--yellow` with `--fs-h4` label copy `hero.hello` and a rotating caption `.hello__caption` (`--font-mono` `--fs-caption` uppercase, `--ink` on `--block` chip) cycling copy `hero.helloAlt1`, `hero.helloAlt2`. (Observed as fixed; the build keeps it absolute inside the hero so it never covers the footer, spec.)
- **Decoration:** chips' `::before` shade (`--chip-shade`), glass blur.
- **Motion:** chips `chip-pop` on load after the mask (stagger 80ms); ticker every 2000ms; toy scene continuous.
- **Responsive:** chips wrap to 2 rows when `--hero-maxw` is narrower than the three words (e.g. 375px: words at 28px fit on one row if copy ≤ 22 characters total; copy deck guarantees 19). Say-hello hidden below 1280px (the mobile nav carries it).

### 5. Intro band (`#intro`, `.intro`)

- **Purpose:** studio statement + reel.
- **Box:** `position: relative; z-index: var(--z-intro); background: var(--ink); color: var(--text-inverse); overflow: hidden; padding-top: var(--intro-pt); padding-bottom: 134px`; from 1280px `padding-bottom: 78px`; at `(min-width: 1280px) and (min-height: 950px)` `min-height: 100vh`.
- **Grid:** `.container.grid` with `row-gap: var(--spacer)`.
- **Contents:**
  1. `h2.intro__title` — row 1, placements per Layout table; `text-align: right` (observed `margin-left: auto; text-align: right`); `--font-display` `--fs-h1` `--lh-head` `--tr-hero`, `--text-inverse`. Copy `intro.title` (two short sentences, ≤ 90 chars). One word is wrapped in an inline chip `.chip.chip--inline.chip--yellow` (copy `intro.titleChip`; `--ink` text) (spec, applying the observed BlockText pattern).
  2. `p.intro__lede` — row 2, `align-self: end`; `--font-body` `--fs-body-l` `--lh-body-l` `--tr-head`, `--text-inverse`, `max-width: 40ch` (observed BodyL recipe). Copy `intro.lede`.
  3. `figure.intro__media` — row 2; `.media.media--reel` `aspect-ratio: 16 / 9; border-radius: var(--radius-sm); overflow: hidden` with the reel stand-in and a `.playBtn` overlay; `figcaption` below: `--font-mono` `--fs-caption` uppercase `--text-muted-inverse`, copy `intro.caption`, margin-top `var(--space-8)`.
  4. `ul.intro__facts` — row 3, `grid-column: 1 / -1`; `display: flex; flex-wrap: wrap; gap: var(--space-4)`; four `li` chips `.chip.chip--tag.chip--darkglass` (`background: var(--chip-glass-dark); color: var(--text-inverse)`), copy `intro.f1`…`intro.f4`.
- **Motion:** title `slide-up` per line chunk (the whole title in one mask), lede `slide-up`, media `scale-in` (0.8 → 1, 400ms `--ease-smooth`), facts batched `slide-up` with 80ms stagger.
- **Responsive:** mobile all `1 / -1` stacked: title (right aligned stays), lede, media, facts.

### 6. Featured work (`#work`, `.work`)

- **Purpose:** three featured project tiles + a side column with the section label and contact chip.
- **Box:** `background: var(--ink); color: var(--text-inverse); position: relative; z-index: 2; padding-top: 120px; padding-bottom: 100px`; pinned-band query `min-height: 100vh`.
- **Grid:** `.container.grid.work__grid` with `row-gap: var(--col-gap)`; from 1280px `grid-template-rows: auto auto`.
- **Contents:**
  1. `div.work__aside` — placement per Layout table; `display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; text-align: right; gap: var(--space-16)`; below 1280px `order: -1; padding-bottom: 28px` (observed). Holds `h2.work__label` (`--fs-h2` `--font-display`, copy `work.label`), `p.work__count` (`--font-mono` `--fs-caption` uppercase `--text-muted-inverse`, copy `work.count`) and `a.btn.btn--large.btn--light` copy `work.all`.
  2. `article.tile.tile--1` (primary), `article.tile.tile--2`, `article.tile.tile--3` — see Components "Project tile". Tag colors: tile 1 `--accent-lemon`, tile 2 `--accent-peach`, tile 3 `--accent-lavender` (observed order). Media max-height: tile 1 `clamp(200px, 26vw, 500px)`, tiles 2–3 `clamp(200px, 14vw, 240px)` (observed bounds 20–50rem / 20–24rem; curves spec).
- **Motion:** tiles `slide-up` batch, stagger 80ms; play button on hover.
- **Responsive:** mobile: aside (right aligned), tile 1, tile 2, tile 3 each `1 / -1`; tablet: aside, tile 1 full, tiles 2 and 3 side by side; desktop: primary left over two rows, tiles 2–3 stacked right, aside far right.

### 7. Tagline (`#tagline`, `.tagline`)

- **Purpose:** one rotating line before the footer (FooterTagline).
- **Box:** `background: var(--ink); padding: var(--spacer) var(--gutter); display: flex; justify-content: center`.
- **Contents:** `p.tagline__line` — `display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-4)`; static chips `.chip.chip--tag.chip--linen` (`background: var(--bg-base); color: var(--ink)`, `--fs-h4` `--font-display`, radius `--radius-xs`, padding `var(--space-4) var(--space-6)`) with copy `tagline.a`, `tagline.b`, then a rotating chip `.tagline__rot` that contains 5 `span.tagline__word` stacked (`grid-area: 1 / 1`), only one `opacity: 1`. Copy `tagline.r1`…`tagline.r5`. `aria-live="off"`; a `.visually-hidden` span holds the full sentence with the first word.
- **Motion:** word rotation every 2000ms (Behavior "Tagline rotator").
- **Responsive:** wraps to two lines below 420px.

### 8. Footer (`#footer`, `footer.footer`)

- **Purpose:** legal, contact, social in chips.
- **Box:** `background: var(--block); color: var(--ink); margin-top: -1px; padding: var(--footer-pt) var(--gutter) 28px` (observed).
- **Layout:** `.container` → `div.footer__cols` `display: flex; flex-direction: column-reverse; gap: var(--space-32)` (mobile, observed column-reverse) → from 768px `flex-direction: row; justify-content: space-between; align-items: flex-end`.
- **Contents (DOM order = desktop left→right):**
  1. `div.footer__legal` — chips `.chip.chip--linen.chip--link` copy `footer.copy`, `footer.privacy`; then `p.footer__note` `--font-mono` `--fs-caption` uppercase `--text-secondary` copy `footer.note`.
  2. `div.footer__contact` — `p.footer__kicker` (`--font-mono` `--fs-caption`, `--text-secondary`, copy `footer.kicker`) + chip link `mailto:hello@studio.example` (`--fs-h3` `--font-display`, copy `footer.email`).
  3. `ul.footer__social` — chips copy `social.ig`, `social.li`, `social.vimeo`; `display: flex; gap: var(--space-4)`.
- **Below:** `div.footer__bar` — full width, `margin-top: var(--space-48)`, first child a `.rule` (1px `--border`, scaleX reveal), then `padding-top: var(--space-16)`, centered `p` `--font-mono` `--fs-caption` uppercase copy `footer.bar`.
- **Motion:** chips `slide-up` batch on enter; link chips roll on hover.
- **Responsive:** mobile column-reverse puts socials first, legal last.

### 9. CRT overlay (`.crt`)

- **Purpose:** easter-egg overlay shown only in `.crt` mode.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-crt); pointer-events: none; transform: scale(1.1); visibility: hidden` (observed); `html.crt .crt { visibility: visible; }`.
- **Contents:** four `svg.crt__corner` (viewBox `0 0 1330 850`, `preserveAspectRatio="none"`, `position:absolute; inset:0; width:100%; height:100%`) with the corner path; copies 2–4 use `transform: scaleX(-1)`, `scaleY(-1)`, `scale(-1, -1)`; paths have `filter: var(--shadow-crt)`. `::before` vertical scanlines: `background: linear-gradient(to bottom, var(--scan-a) 0%, var(--scan-b) 50%, var(--scan-a) 100%); background-size: 100% 5px; opacity: 0.12; animation: tf-scan-v 0.2s linear infinite` (opacity spec). `::after` horizontal band: `background: linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(255,255,255,0.04) 50%, rgba(0,0,0,0) 100%); background-size: 100px 100%; animation: tf-scan-h 4s var(--ease-scan) alternate infinite`.

#### DOM skeleton

```html
<body>
  <a class="skipLink" href="#main"></a>
  <div class="mask is-covering" aria-hidden="true">
    <div class="mask__bar"></div>×10
    <div class="mask__pill"><span class="mask__chip"><span class="mask__t"></span></span>×3</div>
  </div>
  <header class="header" id="header">
    <a class="logo" href="#hero" aria-label="">
      <span class="logo__blink" aria-hidden="true"></span>
      <span class="logo__mask"><span class="logo__t logo__t--a"></span><span class="logo__t logo__t--b" aria-hidden="true"></span></span>
    </a>
    <nav class="header__nav" aria-label="Primary">
      <a class="navChip" href="#"><span class="roll"><span class="roll__a"></span><span class="roll__b" aria-hidden="true"></span></span></a>×4
    </nav>
    <a class="btn btn--small btn--dark header__cta" href="#footer">…</a>
    <button class="mtoggle" aria-expanded="false" aria-controls="mnav"><span class="roll"><span class="roll__a"></span><span class="roll__b" aria-hidden="true"></span></span></button>
  </header>
  <div class="mnav" id="mnav" inert>
    <nav aria-label="Mobile"><ul class="mnav__list"><li><a class="mnav__item" href="#"></a></li>×5</ul></nav>
    <ul class="mnav__social"><li><a href="#"></a></li>×3</ul>
    <p class="mnav__meta"></p>
  </div>
  <main id="main" tabindex="-1">
    <section class="hero" id="hero" aria-labelledby="hero-title">
      <canvas class="hero__canvas" aria-hidden="true"></canvas>
      <h1 class="hero__title" id="hero-title">
        <span class="chip chip--hero chip--lavender"><span class="chip__t"></span></span>
        <span class="chip chip--hero chip--glass"><span class="chip__t"></span></span>
        <span class="chip chip--hero chip--pink"><span class="chip__t"></span></span>
      </h1>
      <p class="hero__ticker" aria-hidden="true"><span class="hero__tick is-on"></span><span class="hero__tick"></span><span class="hero__tick"></span></p>
      <a class="hello" href="#footer"><span class="chip chip--yellow"><span class="roll">…</span></span><span class="hello__caption chip chip--tag"></span></a>
    </section>
    <section class="intro" id="intro" aria-labelledby="intro-title">
      <div class="container grid">
        <h2 class="intro__title" id="intro-title">… <span class="chip chip--inline chip--yellow"></span> …</h2>
        <p class="intro__lede"></p>
        <figure class="intro__media"><div class="media media--reel" role="img" aria-label=""><button class="playBtn" type="button" aria-label=""><svg></svg></button></div><figcaption></figcaption></figure>
        <ul class="intro__facts"><li class="chip chip--tag chip--darkglass"></li>×4</ul>
      </div>
    </section>
    <section class="work" id="work" aria-labelledby="work-label">
      <div class="container grid work__grid">
        <div class="work__aside"><h2 class="work__label" id="work-label"></h2><p class="work__count"></p><a class="btn btn--large btn--light" href="#">…</a></div>
        <article class="tile tile--1">
          <h3 class="tile__title"></h3>
          <div class="tile__media"><div class="media media--p1" role="img" aria-label=""></div><button class="playBtn" type="button" aria-label=""><svg></svg></button></div>
          <div class="tile__bottom"><ul class="tile__tags"><li class="chip chip--tag chip--lemon"></li><li class="chip chip--tag chip--darkglass"></li></ul><a class="btn btn--small btn--light" href="#">…</a></div>
        </article>
        <article class="tile tile--2">…</article>
        <article class="tile tile--3">…</article>
      </div>
    </section>
    <section class="tagline" id="tagline" aria-label="">
      <p class="tagline__line"><span class="chip chip--tag chip--linen"></span>×2<span class="chip chip--tag chip--linen tagline__rot"><span class="tagline__word is-on"></span>×5</span><span class="visually-hidden"></span></p>
    </section>
  </main>
  <footer class="footer" id="footer">
    <div class="container">
      <div class="footer__cols">
        <div class="footer__legal"><a class="chip chip--linen chip--link" href="#"></a>×2<p class="footer__note"></p></div>
        <div class="footer__contact"><p class="footer__kicker"></p><a class="chip chip--linen chip--link chip--big" href="mailto:hello@studio.example"></a></div>
        <ul class="footer__social"><li><a class="chip chip--linen chip--link" href="#"></a></li>×3</ul>
      </div>
      <div class="footer__bar"><div class="rule"></div><p></p></div>
    </div>
  </footer>
  <div class="crt" aria-hidden="true"><svg class="crt__corner" viewBox="0 0 1330 850" preserveAspectRatio="none"><path/></svg>×4</div>
</body>
```

---

## Components

### Chip (`.chip`) — BlockText

- **Purpose:** the brand primitive: any text can sit on a colored rounded block.
- **Anatomy:** `span.chip` (the mask: `display: inline-grid; overflow: hidden; background: var(--chip-bg); border-radius: var(--chip-radius); padding: var(--chip-pad)`) → one or two `span.chip__t` in `grid-area: 1 / 1`. Observed: background from `var(--blockTextColor)`, radius from `var(--blockTextRadius)`; on show, the second child goes `translateY(150%) → 0` and the first `0 → -150%`.
- **Variants:**

| Class | `--chip-bg` | Text | `--chip-radius` | `--chip-pad` |
| --- | --- | --- | --- | --- |
| `.chip--hero` | per color class | `--ink` | `--radius-chip` | `0.3em 0.3em 0.2em 0.3em` (observed) |
| `.chip--lavender` | `#E9E3F3` | `--ink` | inherit | inherit |
| `.chip--pink` | `#FFD8F5` | `--ink` | inherit | inherit |
| `.chip--glass` | `--chip-glass` + `backdrop-filter: var(--blur-chip)` | `--ink` | inherit | inherit |
| `.chip--yellow` | `#FFE500` | `--ink` | `--radius-xs` | `var(--space-6) var(--space-8) var(--space-4)` |
| `.chip--tag` | `--block` | `--ink`, mono caption uppercase | `--radius-xs` | `var(--space-4)` (observed 0.4rem) |
| `.chip--lemon` / `--peach` | `#FFF490` / `#FDEDD4` | `--ink` | `--radius-xs` | `var(--space-4)` |
| `.chip--darkglass` | `--chip-glass-dark` | `--text-inverse` | `--radius-xs` | `var(--space-4)` |
| `.chip--linen` | `--bg-base` | `--ink`, `--fs-h4` display | `--radius-xs` | `var(--space-4) var(--space-6)` |
| `.chip--inline` | per color | `--ink` | `--radius-sm` | `0 0.15em` |
| `.chip--big` | inherit | `--fs-h3` | inherit | `var(--space-6) var(--space-10)` |

- Hero chips get `position: relative` and `::before { content:""; position:absolute; inset:0; border-radius: inherit; background: var(--chip-shade); pointer-events:none; }` (observed 5 % black overlay).
- `@supports not (backdrop-filter: blur(1px))` → `.chip--glass { background: rgba(241, 237, 231, 0.85); }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (static chip) | `--chip-bg` | `--ink` or `--text-inverse` | none | `.chip__t` `translateY(0)` | — |
| Hover (`.chip--link` only) | unchanged | label rolls: a → `translateY(-150%)`, b → `0` | none | per roll | `transform var(--dur-roll) var(--ease-expo)` |
| Focus-visible (`.chip--link`) | unchanged | same as hover | `outline: 2px solid var(--ink); outline-offset: 2px` (light) / `var(--text-inverse)` (ink band) | same as hover | same |
| Active / pressed | `filter: brightness(0.95)` | — | — | — | 100ms |
| Disabled / current (`aria-current="page"`) | `--accent-yellow` | `--ink` | none | none | none |

### Roll label (`.roll`)

- **Purpose:** two stacked copies of a label; hover swaps them (used by nav chips, buttons, link chips, toggle).
- **Markup:**

```html
<span class="roll">
  <span class="roll__a">Work</span>
  <span class="roll__b" aria-hidden="true">Work</span>
</span>
```

- **CSS:** `.roll { display: inline-grid; overflow: hidden; vertical-align: top; } .roll__a, .roll__b { grid-area: 1 / 1; transition: transform var(--dur-roll) var(--ease-expo); } .roll__b { transform: translateY(105%); } :is(a, button):is(:hover, :focus-visible) .roll__a { transform: translateY(-100%); } :is(a, button):is(:hover, :focus-visible) .roll__b { transform: translateY(0); }` (observed: 105 % start, −100 % exit, 0.667s expo for buttons; 0.4s for `TextLink` — nav chips use `--dur-ui` 400ms).

### Logo pill (`.logo`) — TFMain

- **Purpose:** brand mark as an interactive pill.
- **Anatomy:** `a.logo` (`display: inline-flex; align-items: center; height: 40px; width: 40px; padding: 0 14px; border-radius: var(--radius-pill); background: var(--ink); color: var(--block); overflow: hidden; transition: width var(--dur-morph) var(--ease-expo), background-color var(--dur-ui) var(--ease-expo)`) → `span.logo__blink` (a 2px × 14px bar, `background: currentColor`, `animation: tf-blink var(--dur-blink) infinite`) → `span.logo__mask` (`display: grid; overflow: hidden; margin-left: 6px`) with `.logo__t--a` and `.logo__t--b` (`grid-area: 1/1`), `--font-mono` 500 `--fs-logo` `--tr-logo`, lowercase copy `brand.logo`.
- **Sizes:** idle width 40px (observed 4rem) shows only the blink bar centered (`.logo__mask` clipped); hover/focus width 88px (observed 8.8rem). Text rows: `.logo__t--a` idle `translateY(0)`, hover `translateX(-40%) translateY(-100%)`; `.logo__t--b` idle `translateY(100%)`, hover `translateY(0)` (observed), both `transition: transform var(--dur-morph) var(--ease-expo)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--ink` | `--block`, blink bar | none | width 40px | — |
| Hover | `--ink` | name visible (row b) | none | width 88px | `width 1200ms var(--ease-expo)` |
| Focus-visible | `--ink` | as hover | `outline: 2px solid var(--ink); outline-offset: 3px` | width 88px | same |
| Active / pressed | `#1C1C1E` | as hover | none | `scale(0.97)` | 100ms |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Nav chip (`.navChip`)

- **Purpose:** desktop header links (spec styling: `TextLink` behavior inside a `.chip--linen`-like block on `--block`).
- **Anatomy:** `a.navChip` → `.roll`; `background: var(--block); color: var(--ink); border-radius: var(--radius-xs); padding: 13px 16px 12px` (mirrors the observed toggle padding); `--font-display` `--fs-h4` `--tr-head` `--lh-head`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--block` | `--ink` | none | roll a visible | — |
| Hover | `--block` | roll b visible | none | roll | `transform 400ms var(--ease-expo)`; radius `2px → 23px` over 1200ms |
| Focus-visible | `--block` | as hover | `outline: 2px solid var(--ink); outline-offset: 2px` | roll | same |
| Active / pressed | `#E6E1D9` (spec, 4 % darker) | — | — | — | 100ms |
| Disabled / current (`aria-current`) | `--ink` | `--block` | none | none | `background-color 400ms var(--ease-expo)` |

### Button (`.btn`) — ButtonMain

- **Purpose:** the CTA family.
- **Anatomy:** `a.btn` (`display: inline-flex; align-items: stretch; gap: 2px; text-decoration: none`) → `span.btn__body` (`display: inline-flex; align-items: center; border-radius: var(--radius-xs); transition: border-radius var(--dur-morph) var(--ease-expo), background-color var(--dur-ui) var(--ease-expo), color var(--dur-ui) var(--ease-expo)`) containing `.roll` with the label (`--font-display` `--fs-button` uppercase `--tr-head` `--lh-tight`) → optional `span.btn__icon` (square, same height as body, same background, same radius transition) with an arrow SVG.
- **Variants (observed):**

| Variant | Body bg / text | Height | Padding | Icon |
| --- | --- | --- | --- | --- |
| `.btn--small.btn--dark` | `--ink` / `--block` | 19px | `0 6px` | optional 19×19 |
| `.btn--small.btn--light` | `--block` / `--ink` | 19px | `0 6px` | 19×19 up-right arrow 10px |
| `.btn--large.btn--light` | `--block` / `--ink` | 38px | `0 16px` | 38×38, arrow 14px |
| `.btn--large.btn--dark` | `--ink` / `--block` | 38px | `0 16px` | 38×38 |

- Hit area: small buttons are 19px tall (observed); the build adds `.btn--small::after { content:""; position:absolute; inset:-12px; }` with `position: relative` on `.btn` so the touch target is ≥ 43px (spec).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | variant bg | variant text, roll a | radius 2px | none | — |
| Hover | variant bg | roll b in (667ms expo) | radius 23px (1200ms expo) | roll | as anatomy |
| Focus-visible | variant bg | as hover | `outline: 2px solid currentColor` of the surrounding text color; `outline-offset: 3px`; radius 23px | roll | same |
| Active / pressed | dark: `#1C1C1E`; light: `#E6E1D9` | — | radius 23px | `scale(0.98)` | 100ms |
| Disabled / current | variant bg, `opacity: 0.5` | roll static | radius 2px | none | none (observed: disabled 0.5, mask static) |

### Mobile toggle (`.mtoggle`)

- **Anatomy:** `button.mtoggle` → `.roll` with `roll__a` = copy `nav.menu`, `roll__b` = copy `nav.close`; `border-radius: 64px; padding: 13px 16px 12px; background: var(--block); color: var(--ink)` (observed), `--font-display` `--fs-h4`. When `aria-expanded="true"` the roll stays on b (`roll__a` `translateY(-100%)`, `roll__b` `0`), background `--ink`, text `--block`, `transition: background-color var(--dur-ui) var(--ease-expo), color var(--dur-ui) var(--ease-expo)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--block` | `--ink`, "Menu" | none | — | — |
| Hover | `--block` | `--ink`, "Menu" (the toggle does not roll on hover, spec) | none | none | — |
| Focus-visible | `--block` | `--ink` | `outline: 2px solid var(--ink); outline-offset: 2px` | none | — |
| Active / pressed | `#E6E1D9` | — | — | `scale(0.97)` | 100ms |
| Disabled / current (`aria-expanded="true"`) | `--ink` | `--block`, "Close" | none | roll b | 400ms expo |

### Project tile (`.tile`) — HomeLinksLink

- **Purpose:** featured project card in the ink band.
- **Anatomy:** `article.tile` (`position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: 100%; background: var(--block-dark); border-radius: var(--radius-sm); overflow: hidden; padding: var(--tile-pad); color: var(--text-inverse)`) → `h3.tile__title` (top-left, `--font-display` `--fs-h4` `--lh-head` `--tr-head`, max-width 24ch) → `div.tile__media` (`position: relative; display: flex; justify-content: center; align-items: center; margin: var(--space-24) 0`) holding `.media` (`width: 100%; max-height: <tile max>; aspect-ratio: 16 / 9` for tile 1, `4 / 3` for tiles 2–3; `border-radius: var(--radius-sm); overflow: hidden`) and the `.playBtn` → `div.tile__bottom` (`display: flex; justify-content: space-between; align-items: flex-end; gap: var(--space-8)`) with `ul.tile__tags` (`display:flex; gap: var(--space-4); flex-wrap: wrap`) of `.chip--tag` (first colored, second `--darkglass`) and a `.btn--small.btn--light` CTA (copy `pN.cta`).
- **Whole-card link:** the CTA `a` has `::before { content:""; position:absolute; inset:0; }` relative to `.tile` (stretched link), so the whole tile is clickable; the play button sits above it (`z-index: 2`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--block-dark` | `--text-inverse` | none | media `scale(1)`; play `opacity: 0` | — |
| Hover | `--block-dark` | CTA rolls | none | media `scale(1.02)` (spec); play `opacity: 1`, `translate(-50%,-50%) scale(1.1)` | play `transform 300ms var(--ease-back)`, `opacity 300ms ease` |
| Focus-visible (CTA) | `--block-dark` | — | `outline: 2px solid var(--text-inverse); outline-offset: -4px` on the tile via `.tile:focus-within` | play visible | same |
| Active / pressed | `--block-dark` | — | — | media `scale(1)` | 100ms |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Play button (`.playBtn`) — CloudinaryPlayButton

- **Anatomy:** `button.playBtn` absolutely centered (`left: 50%; top: 50%; transform: translate(-50%, -50%) scale(1)`), `background: var(--play-glass); backdrop-filter: var(--blur-play); border-radius: var(--radius-play); padding: 18px 39px 18px 45px` (observed), `color: var(--bg-base)`, play SVG 22×22, `opacity: 0`.
- **Behavior:** toggles `.is-playing` on its `.media` (pauses/resumes the CSS animation) and `aria-pressed`; label copy `a11y.play` / `a11y.pause`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--play-glass` + blur 15px | `--bg-base` | none | `translate(-50%,-50%) scale(1)`, `opacity: 0` (1 on touch) | — |
| Hover (parent) | same | same | none | `scale(1.1)`, `opacity: 1` | `transform 300ms var(--ease-back)` (observed) |
| Focus-visible | same | same | `outline: 2px solid var(--bg-base); outline-offset: 3px`; `opacity: 1` | `scale(1.1)` | same |
| Active / pressed (`aria-pressed="true"`) | `rgba(230, 227, 223, 0.35)` | pause glyph (two 4×14 bars) | none | `scale(1)` | 150ms |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Horizontal rule (`.rule`)

- **Anatomy:** `div.rule` `height: 1px; background: var(--border); transform: scaleX(0); transform-origin: 25% 50%; transition: transform var(--dur-rule) var(--ease-expo)` → `.rule.is-shown { transform: scaleX(1); }` (observed `HorizontalRule`, 0.05rem height → 1px build). Used as `.footer__bar` top border stand-in (the footer bar's `border-top` is replaced by a `.rule` element, spec) and inside `#intro` above the facts row with `background: var(--border-inverse)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--border` | — | — | `scaleX(0)` | — |
| Revealed | `--border` | — | — | `scaleX(1)` | 1000ms expo |
| Hover | n/a | n/a | n/a | n/a | n/a |
| Focus-visible | n/a | n/a | n/a | n/a | n/a |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js | 14+ (App Router) | `_next/static/chunks/app/page-*.js`, `app/layout-*.js`, `app/[...uid]/page-*.js`; webpack runtime chunk | RSC + hydration; webpack build (not Turbopack). |
| React | 18+ | `jsx-runtime` symbols; `4bd1b696-….js` | Via Next.js. |
| styled-components | 6.x | inline `<style data-styled.g*>`; `sc-keyframes-*` ids | All CSS inlined at SSR. |
| GSAP | 3.12.2 | `H.version="3.12.2"`, `g.version="3.12.2"` in chunks `6366-…`, `9088-…`, `5559-…` | Core + ScrollTrigger + Observer + CustomEase (`_CE`); bundle also ships SplitText, ScrollToPlugin, Draggable, InertiaPlugin, MotionPath, DrawSVG, Physics2D, Easel, PixiPlugin, CSSRulePlugin. |
| Lenis | 1.0.42 | `window.lenisVersion="1.0.42"` in `5559-…` | Smooth scroll; `lerp 0.1`, wheel/touch multipliers 1; adds `html.lenis`, `.lenis-smooth`, `.lenis-scrolling`, `.lenis-stopped`. |
| @splinetool/runtime | 1.9.82 | `c6a54c64.afb25de4a57a55c9.js` (1.96 MB) | Loads `scene.splinecode` (13.18 MB) + wasm helpers from a package CDN. |
| three.js (inside Spline) | r160-ish | string in `c6a54c64…js`; `a0e187c9…js` | Not used directly by site code. |
| Prismic | `@prismic/client` | `7411-…js`; `prismic.js?repo=…` | CMS, image CDN, editor toolbar iframe. |
| Google Analytics | GA4 | `gtag/js?id=…` script tag | Analytics only. |
| @next/third-parties | bundled | `65125.js`, `51642.js` | YouTube / Maps embeds wired, unused on `/`. |

Feature mapping (observed): transition mask → styled-components classes + GSAP; hero → Spline; smooth scroll → Lenis; reveals → GSAP adds `.show` (ScrollTrigger.batch); pinned bands → ScrollTrigger at ≥1280×950; per-character reveal → SplitText + CustomEase (services only); audio → native `<audio>`.

**Build allowances**

- The sample MUST be vanilla JS in one IIFE (ES2017), no modules, no bundler.
- The build MUST NOT load GSAP, ScrollTrigger, CustomEase, Lenis, Spline, Three.js, Prismic or analytics. (The cheap v1 build loaded GSAP, ScrollTrigger, CustomEase and Lenis from jsdelivr; v2 removes them.)
- Every effect in this file is implementable with CSS transitions, `IntersectionObserver`, `requestAnimationFrame`, `setInterval`, `matchMedia` and Canvas 2D. Feature-check each; if one is missing the page still renders fully with content visible and no console output.
- Scrolling is native. `html { scroll-behavior: smooth; }` unless reduced motion.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `lgITyu` → build `tf-disco` | `html/asset_85__9bc81d8d:38` | 2000ms infinite | linear | `html.disco` |
| `hSCXYX` → build `tf-scan-v` | `html/asset_85__9bc81d8d:121` | 200ms infinite | linear | `.crt::before` |
| `ifEVSn` → build `tf-scan-h` | `html/asset_85__9bc81d8d:123` | 4000ms alternate infinite | `cubic-bezier(0.8, 0, 0.2, 0.99)` | `.crt::after` |
| `fGfiBX` → build `tf-blink` | `html/asset_85__9bc81d8d:242` | 1500ms infinite | stepped (0/49/51/100 %) | `.logo__blink` |
| `tf-chip-pop` (spec) | `style.css` | 600ms | `--ease-back` | hero chips after mask |
| `tf-reel` (spec) | `style.css` | 9s infinite alternate | `ease-in-out` | `.media.is-playing` |
| `tf-tv` (spec) | `style.css` | 2400ms infinite | `steps(6)` | `.media--p2.is-playing` |

```css
@keyframes tf-disco {
  from { filter: hue-rotate(0deg); }
  to   { filter: hue-rotate(360deg); }
}

@keyframes tf-scan-v {
  from { background-position: 0 0; }
  to   { background-position: 0 5px; }
}

@keyframes tf-scan-h {
  from { background-position: 0 0; }
  to   { background-position: 100px 0; }
}

@keyframes tf-blink {
  0%, 49%   { opacity: 0; }
  51%, 100% { opacity: 1; }
}

/* (spec) hero chip entrance */
@keyframes tf-chip-pop {
  0%   { opacity: 0; transform: translateY(40%) scale(0.8); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

/* (spec) "video" stand-in: slow pan of a gradient field */
@keyframes tf-reel {
  0%   { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}

/* (spec) "tv" stand-in: stepped hue jumps like a looping GIF */
@keyframes tf-tv {
  0%   { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}
```

Observed CSS transitions (the build MUST reproduce these values):

| Trigger | Properties | Duration | Easing |
| --- | --- | --- | --- |
| `.btn__body` hover/focus | `border-radius 2px → 23px` | 1200ms | `--ease-expo` |
| `.roll__a/.roll__b` in buttons | `transform` | 667ms | `--ease-expo` |
| button colors | `color, background-color` | 400ms | `--ease-expo` |
| `.roll` in nav links | `transform` | 400ms | `--ease-expo` |
| `.logo` hover | `width 40 → 88px` | 1200ms (+ `background-color` 400ms) | `--ease-expo` |
| `.logo__t` hover | `transform` | 1200ms | `--ease-expo` |
| `.mtoggle` | `background-color, color` | 400ms | `--ease-expo` |
| `.reveal` → `.show` (AnimateSlide/Smooth) | `transform translateY(100%) → 0`, `opacity 0 → 1` | 400ms | `--ease-smooth` |
| `.reveal--scale` → `.show` | `transform scale(0.8) → 1` | 400ms | `--ease-smooth` |
| `.chip__t` second child (BlockText show) | `transform translateY(150%) → 0` | 700ms | `--ease-back` |
| `.mnav` open/close | `opacity` | 300ms | `ease-in-out` |
| `.playBtn` (parent hover) | `transform scale(1) → 1.1` | 300ms | `--ease-back` |
| `.crt::before` | `opacity 0 → 1` | 1000ms | `--ease-smooth` |
| `.rule` in view | `transform scaleX(0) → 1` | 1000ms | `--ease-expo` |
| `html` filter modes | `filter` | 500ms | linear |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| styled-components + GSAP (observed) → CSS + JS (build) | `mask-out` | `DOMContentLoaded` (+ fonts ready or 1200ms) | Bars retract left→right. |
| same | `mask-in` → `mask-out` | click on `a[href="#"]` | Simulated route change. |
| GSAP ScrollTrigger.batch (observed) → IntersectionObserver (build) | `reveal-batch` | elements entering viewport | Adds `.show`, stagger 80ms within a batch. |
| GSAP ScrollTrigger pin/scrub (observed) | pinned intro/work at ≥1280×950 | scroll | NOT reproduced; bands get `min-height: 100vh` only. |
| Spline (observed) → Canvas 2D (build) | `toy-scene` | mount, pointer | See Behavior. |
| setInterval | `ticker` (hero year caption, hello caption, tagline) | every 2000ms | Opacity swap. |

**`mask-out` step list** (t = 0 when `document.fonts.ready` resolves or 1200ms after `DOMContentLoaded`, whichever first):

| Start (ms) | Duration (ms) | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 300 | `.mask__chip .mask__t` | `translateY(0)` → `translateY(-110%)` | `--ease-expo` | 60ms (chip 1, 2, 3) |
| 200 | 600 | `.mask__bar` (i = 0…9) | `transform: scaleX(1.05)` → `scaleX(0)`, origin `0 100%` → set origin `100% 0` before exit so bars shrink toward the right (spec) | `--ease-expo` | 40ms by index |
| 200 + 600 + 9×40 = 1160 | 0 | `.mask` | add `.is-open` (`visibility: hidden`) | — | — |
| 1160 | 600 | `.chip--hero` (3) | `tf-chip-pop` | `--ease-back` | 80ms |
| 1360 | 400 | `#header` | `opacity 0 → 1` | `--ease-smooth` | — |

**`mask-in` step list** (placeholder-link click; t = 0 at click):

| Start (ms) | Duration (ms) | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `.mask` | remove `.is-open`; bars `transform-origin: 0 100%`, `scaleX(0)` | — | — |
| 0 | 500 | `.mask__bar` | `scaleX(0)` → `scaleX(1.05)` | `--ease-expo` | 40ms |
| 400 | 400 | `.mask__chip .mask__t` | `translateY(100%)` → `0` | `--ease-expo` | 60ms |
| 1300 | — | — | run `mask-out` from its step 1 (hold covered ~500ms) | — | — |

Total click → page visible again ≈ 2.5s. Implement each step by toggling classes and setting `transition-delay` inline per bar (`style.transitionDelay = i * 40 + 'ms'`).

**`reveal-batch`:** IntersectionObserver `threshold: 0.15`, `rootMargin: '0px 0px -10% 0px'`; collect entries that intersect in the same callback, sort by DOM order, then for entry k set `el.style.transitionDelay = (k * 80) + 'ms'` and add `.show`; unobserve.

### Page transitions

The original has a route transition (the black-bar mask). The one-page sample plays `mask-out` on load and `mask-in` → `mask-out` on clicks of `a[href="#"]` (placeholder routes). In-page anchors (`#hero`, `#intro`, `#work`, `#footer`, `#main`) scroll natively with no mask.

---

## Behavior & State

### Bootstrapping

- **Elements:** `html`, `body`.
- **State:** inline `<head>` script adds `html.js`; `reduced = matchMedia('(prefers-reduced-motion: reduce)').matches`; `canHover = matchMedia('(hover: hover)').matches`.
- **Events:** `DOMContentLoaded` → `initMask()`, `initHeader()`, `initMobileNav()`, `initReveals()`, `initTickers()`, `initToyScene()`, `initPlayButtons()`, `initFilterModes()`, `initPlaceholderLinks()`, `setYear()`. Each in its own `try { } catch (e) { }`.
- **Edge cases:** no-JS: `html:not(.js)` shows everything (`.reveal { opacity: 1; transform: none; }`, `.mask { display: none; }`, `#header { opacity: 1; }`), the mobile nav is reachable because the toggle is hidden and the panel is shown as a static list (`html:not(.js) .mnav { position: static; opacity: 1; visibility: visible; height: auto; }`).

### Transition mask

- **Elements:** `.mask`, `.mask__bar` ×10, `.mask__t` ×3, `#header`, `.chip--hero`.
- **State:** `busy = false`; classes `.mask.is-covering`, `.mask.is-open`, `.mask.is-leaving`.
- **Events:** load → `maskOut()`; click on `a[href="#"]` → `preventDefault()`; if `!busy` → `maskIn().then(maskOut)`.
- **Pseudo-code `maskOut()`:** `busy = true`; set each bar `transitionDelay = 200 + i*40 + 'ms'`; add `.is-leaving` (CSS: `.mask.is-leaving .mask__bar { transform-origin: 100% 0; transform: scaleX(0); transition: transform 600ms var(--ease-expo); }`, `.mask.is-leaving .mask__t { transform: translateY(-110%); }`); after 1160ms add `.is-open`, remove `.is-covering`/`.is-leaving`, add `body.is-ready` (triggers chips and header), `busy = false`.
- **Pseudo-code `maskIn()`:** `busy = true`; remove `.is-open`; force reflow (`void mask.offsetWidth`); add `.is-covering` with bars animating from `scaleX(0)` to `scaleX(1.05)`; resolve after 1300ms.
- **Edge cases:** reduced motion → no bars: `.mask` hidden immediately on load; placeholder clicks do nothing visible. Safety: the mask MUST be `.is-open` within 3000ms of `DOMContentLoaded` (timeout). While covering, `.mask` has `pointer-events: auto` to block double clicks; when open, `none`. Escape while covering → jump to the open state.

### Header and mobile nav

- **Elements:** `#header`, `.mtoggle`, `#mnav`, `.mnav__item`, `body`.
- **State:** `open = false`; `body.mnav-open` (`overflow: hidden`), `#mnav.is-open`, `#mnav[inert]` when closed, `.mtoggle[aria-expanded]`.
- **Events:**
  1. click `.mtoggle` → toggle.
  2. Escape while open → close, focus `.mtoggle`.
  3. click `.mnav__item` → close (then the link's own behavior: in-page scroll or mask).
  4. `matchMedia('(min-width: 768px)')` change to true while open → close without animation.
  5. Tab trap while open: focusable set = `[.mtoggle, ...#mnav a]`.
- **Pseudo-code open:** remove `inert`; add classes; `aria-expanded="true"`; stagger items (`style.transitionDelay = 100 + i*60 + 'ms'`, add `.show`); focus the first item after 50ms.
- **Edge cases:** reduced motion → opacity change instant, no item slide.

### Reveal on scroll

- **Elements:** `.reveal` (slide), `.reveal--scale`, `.rule`.
- **State:** `.show` / `.is-shown` added once.
- **CSS:** `.reveal { opacity: 0; transform: translateY(100%); transition: transform 400ms var(--ease-smooth), opacity 400ms var(--ease-smooth); }` — for multi-line blocks (`.intro__title`, `.intro__lede`) use `translateY(40px)` instead of 100 % (spec, avoids huge travel on tall blocks); `.reveal.show { opacity: 1; transform: none; }`; `.reveal--scale { transform: scale(0.8); }`.
- **Which elements:** `.intro__title`, `.intro__lede`, `.intro__media` (scale), each `.intro__facts li`, `.work__aside`, each `.tile`, each tagline chip, each footer chip, `.rule`.
- **Edge cases:** no IO → add `.show` to all. Reduced motion → `.reveal` has no transform/transition and `opacity: 1` from the start.

### Toy scene (hero canvas)

- **Elements:** `canvas.hero__canvas`.
- **State:** `toys[]` (7 items), `pointer = {x: 0.5, y: 0.5}` (normalized), `t`, `running` (hero intersecting and tab visible).
- **Toys (spec; normalized positions relative to canvas width/height; radius relative to `min(w, h)`):**

| # | Shape | Color | Center (x, y) | Size | Motion |
| --- | --- | --- | --- | --- | --- |
| 1 | circle (ball) | `#FFE500` | (0.18, 0.24) | r 0.11 | bob ±10px, 3.2s |
| 2 | rounded square (block) | `#E9E3F3` | (0.80, 0.20) | side 0.20, radius 0.04 | rotate ±8°, 4.1s |
| 3 | ring (torus top view) | `#FFD8F5` | (0.86, 0.76) | outer r 0.12, inner r 0.055 | bob ±12px, 3.7s |
| 4 | capsule | `#FDEDD4` | (0.12, 0.80) | 0.26 × 0.10, rotated −20° | sway ±6°, 4.6s |
| 5 | triangle (rounded corners) | `#FFF490` | (0.62, 0.86) | side 0.14 | rotate ±10°, 5.0s |
| 6 | small ball | `#0D0D0E` | (0.30, 0.90) | r 0.045 | bob ±8px, 2.9s |
| 7 | star (5 points) | `#1C1C1E` | (0.92, 0.46) | outer r 0.06 | spin 360° per 18s |

  Rule: no dark toy (6, 7) may have its center between y 0.30 and 0.70 and x 0.25 and 0.75 (keeps the glass chip over light content).
- **Rendering per frame:** clear to `#FAF6EF`; for each toy: offset by parallax `dx = (pointer.x − 0.5) × depth × 40px`, `dy = (pointer.y − 0.5) × depth × 30px` with `depth` 0.4–1.0 (toy 1: 1.0, 2: 0.6, 3: 0.8, 4: 0.5, 5: 0.7, 6: 0.9, 7: 0.4); fill with a radial gradient for a soft 3D look: from a 20 % lighter tint at (−0.35r, −0.35r) to the base color at 1.0r; then a contact shadow ellipse below (`rgba(13,13,14,0.08)`, width 1.4r, height 0.25r, 0.15r below the shape).
- **Events:** `pointermove` on `window` → `pointer` target; current pointer eases toward target by 0.08 per frame. `resize` (debounced 150ms) → set canvas size to CSS size × `min(devicePixelRatio, 2)`. IntersectionObserver on `#hero` → `running`. `visibilitychange` → pause.
- **Edge cases:** reduced motion → draw one static frame (no bob, no parallax). Touch → no pointer parallax (pointer stays centered); motion continues. No canvas support → `.hero` falls back to `background: radial-gradient(40% 50% at 18% 24%, #FFE500 0%, rgba(255,229,0,0) 60%), radial-gradient(35% 45% at 82% 22%, #E9E3F3 0%, rgba(233,227,243,0) 60%), radial-gradient(40% 45% at 85% 78%, #FFD8F5 0%, rgba(255,216,245,0) 60%), #FAF6EF` (set in CSS on `.hero`; the canvas paints over it when it works).

### Tickers (year caption, hello caption, tagline)

- **Elements:** `.hero__tick` ×3, `.hello__caption` spans ×2, `.tagline__word` ×5.
- **State:** index per ticker; class `.is-on` on the visible child.
- **CSS:** children `grid-area: 1 / 1` (or absolute), `opacity: 0; transform: translateY(30%); transition: opacity 400ms var(--ease-smooth), transform 400ms var(--ease-smooth)`; `.is-on { opacity: 1; transform: none; }`.
- **Pseudo-code:** one `setInterval(step, 2000)`; each tick advances all three tickers (tagline every tick, hero ticker every tick, hello caption every second tick).
- **Year:** `hero.tick1` text = `String(new Date().getFullYear())`.
- **Edge cases:** reduced motion → no interval; first child stays on. Tab hidden → clear interval; restart on visible.

### Play buttons

- **Elements:** `.playBtn`, its sibling `.media`.
- **State:** each `.media` starts with `.is-playing` when in view (IO, threshold 0.25) unless reduced motion; `aria-pressed="true"` when playing.
- **Events:** click → toggle `.is-playing` on `.media`, update `aria-pressed` and `aria-label` (`a11y.pause` ↔ `a11y.play`), swap glyph.
- **Edge cases:** touch devices: `.playBtn` `opacity: 1` always (no hover). Leaving view removes `.is-playing` automatically but the user's paused choice is remembered (`data-user-paused`).

### Filter modes (easter egg)

- **Elements:** `html`.
- **State:** `mode = ''`; one of `pop`, `bw`, `negative`, `disco`, `sepia`, `blur`, `crt` on `html`.
- **Events:** `keydown` on `document` when `event.target` is not an input/textarea and no modifier key is held: `1` pop, `2` bw, `3` negative, `4` disco, `5` sepia, `6` blur, `7` crt, `0` or Escape → none (spec key map; the original toggles these from an internal menu).
- **CSS:** `html { transition: filter var(--dur-filter) linear; } html.pop { filter: saturate(10) contrast(3); } html.bw { filter: grayscale(1); } html.negative { filter: invert(1); } html.disco { animation: tf-disco var(--dur-disco) linear infinite; } html.sepia { filter: sepia(1); } html.blur { filter: blur(5px); } html.crt { filter: blur(1px); }` (observed values).
- **Edge cases:** reduced motion → `disco` behaves like `bw` (no animation) and `crt` scanlines do not animate. `blur` mode auto-clears after 4000ms (spec) so the page is never left unreadable. Announce the mode in a `.visually-hidden[aria-live="polite"]` region (copy `a11y.mode` + name).

### Placeholder links

- **Elements:** `a[href="#"]`.
- **Events:** click → `preventDefault()`; run the mask (unless reduced motion). Never navigate.

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| `tools/tmp/toyfight/other/scene__131cc2cd.splinecode` | Spline scene | 13.18 MB | site origin (inferred from manifest) | Hero scene behind the H1 chips; Spline runtime 1.9.82. |
| `tools/tmp/toyfight/other/process__790d3810.wasm` | wasm | 506,500 B | package CDN (`@splinetool/modelling-wasm@1.9.82`) | Conditional. |
| `tools/tmp/toyfight/other/draco_decoder__f0d7a121.wasm` | wasm | 280,793 B | Spline | Geometry decode. |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| FKRasterGrotesk (variable; `pxls`, `jnts` axes) | 400 | woff2 (33,168 B) | `/_next/static/media/f6a33cbbfc2edd60-s.p.woff2` | yes |
| SpeziaCondensed | 400 | woff2 (49,652 B) + woff (64,752 B) | `/_next/static/media/…` | yes |
| SpeziaMono | 500 | woff2 (40,244 B) + woff (52,044 B) | `/_next/static/media/…` | yes |
| `…Fallback` faces | — | `local("Arial")` with `ascent-override: 95.89%; descent-override: 29.51%; size-adjust: 112.97%` (FKRaster) | CSS `ff5c93d9b97df999.css` | metric overrides |
| Inter (next/font metric files) | — | ttf | `playwright/fonts/` | not referenced by visible CSS |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/toyfight/images/opengraph-image__273a0394.png` | PNG | not recorded | 162,208 B | `/opengraph-image.png` | OG card. |
| `tools/tmp/toyfight/images/apple-icon__24be5b73.png` | PNG | not recorded | 8,705 B | `/apple-icon.png` | iOS icon. |
| `tools/tmp/toyfight/images/icon__cbc77ba4.png` | PNG | not recorded | 5,786 B | `/icon.png` | Favicon. |
| `tools/tmp/toyfight/images/favicon__d214e7ae.ico` | ICO | not recorded | 15,086 B | `/favicon.ico` | Legacy favicon. |
| `tools/tmp/toyfight/images/tv__e9f291aa.gif` | GIF | not recorded | 274,868 B | CMS image CDN | Featured tile 2 animation. |
| `tools/tmp/toyfight/images/panda__493c804b.gif` | GIF | not recorded | 394,816 B | CMS image CDN | Featured tile 3 animation. |
| `tools/tmp/toyfight/images/mask__6cbaf654.gif` | GIF | not recorded | 274,826 B | `/images/services/mask.gif` | Services page. |
| `playwright/images/…featured2__8764f73a.jpg` | JPG | not recorded | 245,611 B | CMS image CDN | Poster, tile 2. |
| `playwright/images/…featured3__0f2bdf3c.jpg` | JPG | not recorded | 58,534 B | CMS image CDN | Poster, tile 3. |

### SVGs & icons

- No standalone SVG files. Inline: four CRT corner paths (viewBox 1330×850, fill `#0D0D0E`, `drop-shadow(3px 5px 3px rgb(0,0,0))`), one play triangle in the play button.
- The logo is live text in the pill (no SVG logo).

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `tools/tmp/toyfight/media/fx__ae827ed0.mp3` | MP3, 21,281 B | Header/hero interaction sound. |
| `tools/tmp/toyfight/media/fx__21ca8775.mp3` | MP3, 1,769 B | Button blip. |
| `tools/tmp/toyfight/media/techno-remix__e97b4341.mp3` | MP3, 385,604 B | Chat panel (TOS) backing track. |
| `tools/tmp/toyfight/playwright/media/home-mini-tint-new__8e6f58a5` | video (no extension), 4,038,748 B | Intro reel (autoplay, muted, loop). |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Spline hero scene | Canvas 2D toy scene | Behavior "Toy scene": 7 toys, colors `#FFE500 #E9E3F3 #FFD8F5 #FDEDD4 #FFF490 #0D0D0E #1C1C1E`, radial-gradient shading, contact shadows, pointer parallax. |
| Spline fallback | CSS radial gradients on `.hero` | Three radial gradients given in Behavior "Toy scene" over `#FAF6EF`. |
| Intro reel video (16:9) | `.media--reel` animated gradient | `background: linear-gradient(110deg, #1C1C1E 0%, #212826 30%, #E9E3F3 50%, #FFD8F5 62%, #212826 80%, #1C1C1E 100%); background-size: 300% 100%; animation: tf-reel 9s ease-in-out infinite alternate; animation-play-state: paused` → running with `.is-playing`. Inner `::after`: centered 18 % wide yellow `#FFE500` circle (`border-radius: 50%; aspect-ratio: 1`) for a "toy" focal point. |
| Featured tile 1 media (video, 16:9) | `.media--p1` | `background: radial-gradient(30% 45% at 30% 50%, #FFF490 0%, rgba(255,244,144,0) 70%), radial-gradient(25% 40% at 70% 45%, #E9E3F3 0%, rgba(233,227,243,0) 70%), #212826; background-size: 160% 160%; animation: tf-reel 9s ease-in-out infinite alternate` (paused until `.is-playing`). |
| Featured tile 2 GIF ("tv") | `.media--p2` | `background: repeating-linear-gradient(0deg, rgba(13,13,14,0.25) 0 2px, rgba(13,13,14,0) 2px 4px), linear-gradient(135deg, #FDEDD4 0%, #FFD8F5 100%); animation: tf-tv 2400ms steps(6) infinite` (paused until `.is-playing`); `border-radius: var(--radius-sm)`. |
| Featured tile 3 GIF | `.media--p3` | `background: radial-gradient(circle at 50% 55%, #0D0D0E 0 12%, #FAF6EF 12.5% 22%, #0D0D0E 22.5% 26%, rgba(0,0,0,0) 26.5%), linear-gradient(160deg, #E9E3F3 0%, #DCDCDC 100%); background-size: 100% 100%`; `.is-playing` adds `animation: tf-reel 6s ease-in-out infinite alternate` with `background-size: 140% 140%`. |
| Poster JPGs | Not needed | The gradients are the posters. |
| Logo | Live text in `.logo` | lowercase name, DM Mono 500 12px, tracking 0.08em; never draw a logo. |
| Audio (3 MP3s) | None | No sound in the sample; no audio elements. |
| CRT corners | Inline SVG | `<path d="M0 0H220C90 40 30 120 0 240Z" fill="#0D0D0E"/>` ×4 with mirrored transforms. |
| Favicon | Inline SVG data URI | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%230D0D0E'/%3E%3Crect x='14' y='9' width='3' height='14' fill='%23F1EDE7'/%3E%3C/svg%3E` (black pill with cursor bar). |
| OG image | Omitted | — |

The build MUST NOT hotlink or copy any asset from the original site (no site origin, CMS CDN, Spline or package-CDN URLs in any build file).

---

## Motion & Interaction

### Principles

- UI affordances use `--ease-expo` (`cubic-bezier(0.19, 1, 0.22, 1)`) with generous durations: 400ms (nav roll, colors), 667ms (button label roll), 1200ms (corner morph, logo width).
- Reveals use `--ease-smooth` (`cubic-bezier(0.13, 0.47, 0.13, 0.98)`) at 400ms, sliding up from inside a mask.
- Overshoot (`--ease-back`, `cubic-bezier(1, -0.5, 0, 1.5)`) is reserved for the play button and chip pops.
- Stagger: 80ms between items in a reveal batch; 40ms between mask bars; 60ms between loader chips and mobile-nav items.
- Motion always communicates a state change or an arrival; idle loops are limited to the toy scene, the media stand-ins, the logo blink and the tickers.

### Specific behaviors

| Interaction | Property | From → to | Duration | Easing |
| --- | --- | --- | --- | --- |
| Button hover/focus | `border-radius` | 2px → 23px | 1200ms | `--ease-expo` |
| Button hover/focus | label roll | a 0 → −100 %, b 105 % → 0 | 667ms | `--ease-expo` |
| Nav chip / link chip hover | label roll | same | 400ms | `--ease-expo` |
| Logo hover | `width` | 40px → 88px; text rows roll | 1200ms | `--ease-expo` |
| Logo idle | blink bar `opacity` | stepped 0/1 | 1500ms loop | steps |
| Reveal | `transform`, `opacity` | `translateY(100%)` (or 40px), 0 → 0, 1 | 400ms (+80ms stagger) | `--ease-smooth` |
| Media reveal | `transform` | `scale(0.8)` → 1 | 400ms | `--ease-smooth` |
| Hero chips after mask | `tf-chip-pop` | 40 %, 0.8, 0 → 0, 1, 1 | 600ms (+80ms stagger) | `--ease-back` |
| Tile hover | play button `transform`, `opacity` | 1, 0 → 1.1, 1 | 300ms | `--ease-back` |
| Tile hover | media `transform` | `scale(1)` → `scale(1.02)` | 600ms | `--ease-expo` |
| Mobile nav | `opacity` | 0 → 1 | 300ms | `ease-in-out` |
| Mask bars | `transform` | `scaleX(1.05)` ↔ `scaleX(0)` | 600ms (in: 500ms), 40ms stagger | `--ease-expo` |
| Ticker swap | `opacity`, `transform` | 0, 30 % → 1, 0 | 400ms every 2000ms | `--ease-smooth` |
| Filter mode | `filter` | none → mode | 500ms | linear |
| Toy scene | position | bob/rotate loops, pointer lerp 0.08 | continuous | sine |

### Reduced motion

Under `@media (prefers-reduced-motion: reduce)` and JS `reduced === true`:

- Mask: not shown at all (`.mask { display: none; }`); header and chips visible immediately.
- `.reveal`, `.reveal--scale`, `.rule`: final state, no transition.
- Rolls: labels do not roll (`.roll__b { display: none; }`, `.roll__a { transform: none !important; }`); hover feedback becomes `text-decoration: underline; text-underline-offset: 3px` on the label (spec).
- Corner morph and logo width: `transition: none` (they still change state on hover, instantly).
- Toy scene: one static frame. Media stand-ins: `animation: none`. Tickers: no interval. Logo blink: steady `opacity: 1`. CRT scanlines: no animation. `disco` behaves as `bw`.
- `html { scroll-behavior: auto; }`.
- v1 found no reduced-motion handling in the dumped CSS (GSAP `matchMedia` may handle it at runtime on the live site; not verifiable). The build implements it fully.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (base) | none / `(max-width: 767.98px)` | 20–27px | 6 | header: logo + toggle; mask 4 bars; all blocks stacked; footer column-reverse |
| Tablet | `(min-width: 768px)` | 27–35px | 12 | nav chips + small CTA appear; toggle and mobile nav hidden; mask 10 bars; intro two-column; tiles 2/3 side by side |
| Desktop | `(min-width: 1280px)` | 35–40px | 14 | say-hello chip visible; work grid: primary left two rows, side tiles, aside right; intro padding-bottom 78px |
| Wide | `(min-width: 1440px)` | 39px+ | 14 | intro title `7 / span 7` |
| XL | `(min-width: 1920px)` | 48px | 14 | container capped at 1920px; intro title `8 / span 7`, media `9 / span 6`; work aside above grid |
| Pinned bands | `(min-width: 1280px) and (min-height: 950px)` | — | — | `#intro` and `#work` `min-height: 100vh` |

Per section:

- **Header:** height follows `--gutter` padding; logo pill 40px tall at every width.
- **Hero:** always 100svh (min 560px); chip font follows `--fs-hero` (28px at 375, 41px at 768, 58px at ≥1280); chips wrap to two rows only if the copy exceeds the width; ticker bottom-left at `--gutter`.
- **Intro:** mobile stack (title right aligned, lede, media full width, facts wrap); tablet/desktop per placement table.
- **Work:** see Blueprint 6.
- **Tagline:** centered, wraps.
- **Footer:** mobile column-reverse (social, contact, legal); ≥768 row with space-between.

**320px rule:** at 320×640, `document.documentElement.scrollWidth === 320`. Guarantees: `--gutter` is 20px; hero chips at 28px with copy ≤ 19 characters total fit in 280px across at most two rows; the footer email chip uses `font-size: min(var(--fs-h3), 6.5vw)` below 400px; tiles have no fixed widths; `.mask__pill` chips shrink (`padding: 12px 12px 10px`) below 400px. `overflow-x: hidden` on `body` is NOT allowed as a fix.

**Touch:** hover-only effects get equivalents: play buttons always visible (`@media (hover: none) { .playBtn { opacity: 1; } }`); label rolls run on `:focus-visible` and on `:active`; the logo pill shows its expanded state on `:focus-visible` and `:active`; no information is available only on hover.

---

## Content & Voice

- **Tone:** confident, plain-spoken, a little cheeky; first person plural ("we make…"); craft over hype.
- **Sentence length:** short; hero is three words; statements ≤ 2 short sentences; tile titles ≤ 6 words.
- **Capitalization:** sentence case; UI chips, buttons, tags and tickers uppercase via CSS (write the copy in sentence case, CSS uppercases it).
- **Punctuation:** light; periods; hyphens rather than em-dashes for asides; no exclamation marks.
- **CTA vocabulary:** say hello, see work, view project, all work, menu/close.
- The original's headline, statements and captions are NOT reused. Every string below is written for the build. Client and project names are fictional.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `a11y.skip` | `.skipLink` | Skip to content | 15 |
| `brand.logo` | `.logo__t` | toyfight | 8 |
| `a11y.logo` | `.logo[aria-label]` | ToyFight, back to top | 21 |
| `mask.c1` | `.mask__chip` 1 | Loading | 7 |
| `mask.c2` | `.mask__chip` 2 | One | 3 |
| `mask.c3` | `.mask__chip` 3 | Sec | 3 |
| `nav.work` | nav chip 1 | Work | 4 |
| `nav.services` | nav chip 2 | Services | 8 |
| `nav.studio` | nav chip 3 | Studio | 6 |
| `nav.contact` | nav chip 4 | Contact | 7 |
| `nav.menu` | `.mtoggle` closed | Menu | 4 |
| `nav.close` | `.mtoggle` open | Close | 5 |
| `header.cta` | `.header__cta` | Say hello | 9 |
| `mnav.meta` | `.mnav__meta` | Made by the sea, shipped everywhere | 35 |
| `hero.w1` | chip 1 (lavender) | Serious | 7 |
| `hero.w2` | chip 2 (glass) | about | 5 |
| `hero.w3` | chip 3 (pink) | play | 4 |
| `hero.tick1` | `.hero__tick` 1 | (current year, e.g. 2026) | 4 |
| `hero.tick2` | `.hero__tick` 2 | Booting toys… | 13 |
| `hero.tick3` | `.hero__tick` 3 | All systems fun | 15 |
| `hero.hello` | `.hello .chip--yellow` | Say hello | 9 |
| `hero.helloAlt1` | `.hello__caption` 1 | New brief? | 10 |
| `hero.helloAlt2` | `.hello__caption` 2 | Got an idea? | 12 |
| `intro.title` | `.intro__title` | We make sharp, joyful things for the web. Then we sweat the details. | 68 |
| `intro.titleChip` | chip inside title | joyful | 6 |
| `intro.lede` | `.intro__lede` | A small team of designers, developers and animators who treat every button like a toy and every launch like a premiere. | 119 |
| `intro.caption` | `.intro__media figcaption` | Studio reel, muted loop | 23 |
| `a11y.reel` | `.media--reel[aria-label]` | Animated gradient standing in for the studio reel | 49 |
| `intro.f1` | fact chip 1 | Brand worlds | 12 |
| `intro.f2` | fact chip 2 | Websites | 8 |
| `intro.f3` | fact chip 3 | Motion | 6 |
| `intro.f4` | fact chip 4 | Interactive 3D | 14 |
| `work.label` | `.work__label` | Selected work | 13 |
| `work.count` | `.work__count` | 3 of 24 projects | 16 |
| `work.all` | `.work__aside .btn` | All work | 8 |
| `p1.title` | `.tile--1 .tile__title` | Pocket Orbit - a launch site that bounces | 41 |
| `p1.tag` | tile 1 lemon tag | Website | 7 |
| `p1.tag2` | tile 1 dark tag | 3D | 2 |
| `p1.cta` | tile 1 CTA | View project | 12 |
| `p1.alt` | `.media--p1[aria-label]` | Soft yellow and lilac glows on a dark green field | 49 |
| `p2.title` | `.tile--2 .tile__title` | Hollow Tide - channel idents | 28 |
| `p2.tag` | tile 2 peach tag | Motion | 6 |
| `p2.tag2` | tile 2 dark tag | Broadcast | 9 |
| `p2.cta` | tile 2 CTA | View project | 12 |
| `p2.alt` | `.media--p2[aria-label]` | Peach-to-pink gradient with TV scanlines | 40 |
| `p3.title` | `.tile--3 .tile__title` | Marlow Kit - a brand with a face | 32 |
| `p3.tag` | tile 3 lavender tag | Identity | 8 |
| `p3.tag2` | tile 3 dark tag | Character | 9 |
| `p3.cta` | tile 3 CTA | View project | 12 |
| `p3.alt` | `.media--p3[aria-label]` | Black and cream rings on a pale lilac field | 43 |
| `a11y.play` | `.playBtn[aria-label]` (paused) | Play animation | 14 |
| `a11y.pause` | `.playBtn[aria-label]` (playing) | Pause animation | 15 |
| `tagline.a` | tagline chip 1 | Proudly | 7 |
| `tagline.b` | tagline chip 2 | independent | 11 |
| `tagline.r1` | rotating word 1 | studio | 6 |
| `tagline.r2` | rotating word 2 | makers | 6 |
| `tagline.r3` | rotating word 3 | tinkerers | 9 |
| `tagline.r4` | rotating word 4 | toy builders | 12 |
| `tagline.r5` | rotating word 5 | pixel pushers | 13 |
| `a11y.tagline` | `#tagline[aria-label]` | Studio tagline | 14 |
| `footer.copy` | legal chip 1 | © 2026 ToyFight sample | 22 |
| `footer.privacy` | legal chip 2 | Privacy | 7 |
| `footer.note` | `.footer__note` | Design study. Not affiliated. | 29 |
| `footer.kicker` | `.footer__kicker` | New project or just a chat | 26 |
| `footer.email` | contact chip | hello@studio.example | 20 |
| `social.ig` | social chip 1 | Instagram | 9 |
| `social.li` | social chip 2 | LinkedIn | 8 |
| `social.vimeo` | social chip 3 | Vimeo | 5 |
| `footer.bar` | `.footer__bar p` | Made with care and a little chaos | 33 |
| `a11y.mode` | live region | Filter mode: | 12 |
| `meta.title` | `<title>` | ToyFight — design study | 23 |
| `meta.description` | meta description | A one-page study of a playful studio site: chip headlines, roll-up buttons and a black-bar page wipe. | 101 |

Hero chips total 16 characters (+2 spaces) — keeps one row at 375px (28px Space Grotesk ≈ 15px per char → ≈ 250px + chip padding ≈ 290px; wraps to 2 rows at 320px, which is allowed).

---

## Information Architecture

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | Homepage: hero, intro, featured work, tagline, footer | The sample page |
| `/services` | Capabilities, services blocks, clients grid, awards canvas | `nav.services` → `href="#"` (mask plays) |
| `/[...uid]` | CMS pages (case studies) | tile CTAs and `work.all` → `href="#"` |
| `/not-found` | 404 | — |
| metadata routes (`/opengraph-image.png`, `/icon.png`, …) | icons | — |
| `/audio/*`, `/images/services/mask.gif` | static assets | not used |

In-page anchors: `nav.work` → `#work`, `nav.studio` → `#intro`, `nav.contact` / `header.cta` / `hero.hello` → `#footer`, logo → `#hero`. Placeholder routes use `href="#"` and run the mask without navigating.

---

## Accessibility

- **Color contrast** (computed):

| Text | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#0D0D0E` | `#FAF6EF` | 18.03:1 | page text, linen chips |
| `#0D0D0E` | `#F1EDE7` | 16.66:1 | buttons, nav chips, footer |
| `#0D0D0E` | `#E9E3F3` | 15.49:1 | lavender chips |
| `#0D0D0E` | `#FFD8F5` | 15.16:1 | pink chip |
| `#0D0D0E` | `#FFE500` | 15.23:1 | say-hello chip, skip link |
| `#0D0D0E` | `#FFF490` | 17.20:1 | lemon tag |
| `#0D0D0E` | `#FDEDD4` | 16.87:1 | peach tag |
| `#0D0D0E` | `#DCDCDC` | 14.17:1 | mobile nav meta |
| `#FAF6EF` | `#0D0D0E` | 18.03:1 | ink band text |
| `#FAF6EF` | `#1C1C1E` | 15.79:1 | tile text |
| `#F1EDE7` | `#0D0D0E` | 16.66:1 | logo pill, dark buttons |
| `#A3A09B` | `#0D0D0E` / `#1C1C1E` | 7.45:1 / 6.53:1 | muted on ink |
| `#5E5B57` | `#FAF6EF` / `#F1EDE7` | 6.27:1 / 5.79:1 | muted on light |

  The glass chip is safe only because the toy scene keeps dark shapes away from the center (see Toy scene). The year ticker uses `mix-blend-mode: difference` over cream → renders near-black (≥ 15:1).
- **Focus indicators:** global `:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }` and `:focus:not(:focus-visible) { outline: none; }`; component-specific colors in Components. The original sets `outline-offset: 0.2rem; outline-color: #0D0D0E` and suppresses focus outlines entirely below 1024px; the build MUST NOT suppress outlines at any width.
- **Keyboard:** order = skip link → logo → nav chips (or toggle) → header CTA → (main) say-hello → intro play button → work aside button → tile 1 play, CTA → tile 2 … → tile 3 … → footer chips. Mobile nav: focus to first item on open, Tab trapped, Escape closes and returns focus. The mask blocks pointer events only while covering (≤ 2.5s) and never traps focus. Filter-mode keys (1–7, 0) ignore events from form fields and never fire with modifier keys.
- **Landmarks:** `<header id="header">` (banner) containing `<nav aria-label="Primary">`; `<main id="main" tabindex="-1">`; sections labelled with `aria-labelledby` / `aria-label`; `<footer id="footer">`. The original renders no explicit landmarks in the SSR snapshot; the build adds them.
- **Headings:** `h1` = the three hero chips (accessible name reads "Serious about play"); `h2` intro title, work label; `h3` tile titles.
- **Motion:** full reduced-motion support (see above). Tickers are `aria-hidden` (year) or have a static `.visually-hidden` equivalent (tagline).
- **Alt text:** every `.media` is `role="img"` with an `aria-label` describing the abstract stand-in; canvas, CRT overlay and mask are `aria-hidden="true"`.
- **Selection:** `::selection { background: var(--selection-bg); color: var(--selection-fg); text-shadow: none; }` (observed).
- **Hit targets:** small 19px buttons get a 12px invisible hit extension (≥ 43px); pills ≥ 40px.
- **Filters:** `blur` mode auto-clears after 4s; modes are announced in a polite live region.

---

## Build Specification

### Files

- `showcase/html/toyfight/index.html` — links `../../css/toyfight/style.css`
  and `../../js/toyfight/script.js` (two levels up, exactly).
- `showcase/css/toyfight/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/toyfight/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ToyFight — design study</title>
  <meta name="description" content="A one-page study of a playful studio site: chip headlines, roll-up buttons and a black-bar page wipe.">
  <meta name="theme-color" content="#FAF6EF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%230D0D0E'/%3E%3Crect x='14' y='9' width='3' height='14' fill='%23F1EDE7'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Roboto+Condensed:wght@400&family=Space+Grotesk:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/toyfight/style.css">
  <script>document.documentElement.classList.add('js');</script>
  <script src="../../js/toyfight/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Create the three files and the `<head>` above exactly.
2. Paste the `:root` token block verbatim; add the reset (`box-sizing: border-box`, zero margins, `body { background: var(--bg-base); color: var(--ink); font: 400 var(--fs-body)/var(--lh-body) var(--font-body); letter-spacing: -0.02em; -webkit-font-smoothing: antialiased; }`), `::selection`, `.visually-hidden`, `.container`, `.grid` with `--columns` and its two `min-width` overrides.
3. Write the full DOM from the skeleton with every copy-deck string (content visible without JS).
4. Build the primitives: `.chip` and all variants, `.roll`, `.btn` (4 variants), `.logo`, `.navChip`, `.mtoggle`, `.playBtn`, `.rule`.
5. Style the header and the mobile nav.
6. Style the hero: canvas layer, CSS gradient fallback, chip headline with `--fs-hero`, ticker, say-hello.
7. Style the ink band: intro grid placements per breakpoint, media stand-ins and keyframes, facts chips.
8. Style the work grid (primary, side tiles, aside) for 6/12/14 columns, tile anatomy, tag colors.
9. Style the tagline and footer (column-reverse on mobile, row from 768px), footer bar with `.rule`.
10. Style the transition mask and the CRT overlay; add filter-mode classes and keyframes.
11. Add `@media` blocks in order: `(min-width: 768px)`, `(min-width: 1280px)`, `(min-width: 1440px)`, `(min-width: 1920px)`, `(min-width: 1280px) and (min-height: 950px)`, `(max-width: 767.98px)` mask rules, `(hover: none)`, then `(prefers-reduced-motion: reduce)` last.
12. JS: bootstrapping, placeholder links, `maskOut` / `maskIn`, header fade.
13. JS: mobile nav (toggle, Escape, focus trap, breakpoint close), reveal batches, rule reveal.
14. JS: toy scene canvas, play buttons, tickers, filter modes with live region.
15. Verify every Acceptance Criteria item at 1440×900, 768×1024, 375×812, 320×640, and with reduced motion.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site.
- Do not load GSAP, ScrollTrigger, CustomEase, Lenis, Spline or Three.js, and do not load scripts from jsdelivr or unpkg (the cheap v1 build did).
- Do not declare `@font-face` with the original family names or `local()` sources; use the Google Fonts link only.
- Do not use Archivo, Space Mono or Inter; the families are Space Grotesk, Roboto Condensed and DM Mono.
- Do not set `html { font-size: 62.5% }`; use the px tokens.
- Do not add sections the homepage does not have (no services grid, no clients wall, no contact form, no testimonials); the order is hero → intro → work → tagline → footer.
- Do not put the hero words in one plain heading; each word is its own chip with its own background (lavender, glass, pink).
- Do not color section backgrounds with accents; accents live only in chips, tags and the toy scene.
- Do not left-align the intro title; it is right aligned on its columns.
- Do not make tiles light; tiles are `#1C1C1E` blocks on the `#0D0D0E` band.
- Do not use a 12-column grid at 1280px and above; it is 14 columns.
- Do not leave the mask covering the page: it MUST be open within 3000ms of `DOMContentLoaded`.
- Do not suppress focus outlines below 1024px (the original does).
- Do not place a dark toy shape behind the glass chip.
- Do not autoplay sound or include `<audio>`.
- Do not call `console.error` outside a `catch`.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` background is `rgb(250, 246, 239)` (`#FAF6EF`) and text color `rgb(13, 13, 14)`.
- [ ] At 1440×900, each `.chip--hero` computes to Space Grotesk 400 at `58px`, letter-spacing `-1.74px` (−0.03em), with backgrounds `#E9E3F3`, `rgba(241, 237, 231, 0.3)` + `backdrop-filter: blur(10px)`, `#FFD8F5` in that order, and `border-radius: 100px`.
- [ ] At 375×812, `.chip--hero` font-size is `28px`; at 768×1024 it is ≈ `41px` (±1px).
- [ ] `#intro`, `#work` and `#tagline` have background `#0D0D0E`; `.tile` background is `#1C1C1E` with `border-radius: 4px`.
- [ ] `.intro__title` is right aligned and computes to `46.2px` (±0.5px) at 1440 wide.
- [ ] `.intro__lede` uses Roboto Condensed 400 at `32px`, line-height `44.8px` at 1440 wide.
- [ ] Tile tags use `#FFF490` (tile 1), `#FDEDD4` (tile 2), `#E9E3F3` (tile 3) and DM Mono 500 uppercase at `11px`.
- [ ] The footer background is `#F1EDE7` and its link chips are `#FAF6EF`.
- [ ] Only Space Grotesk, Roboto Condensed and DM Mono are requested from Google Fonts.
- [ ] No element has a non-`none` `box-shadow`.

### Structure

- [ ] DOM order inside `main`: `#hero`, `#intro`, `#work`, `#tagline`; then `footer#footer`; no other sections.
- [ ] Exactly one `h1` (`.hero__title`) containing three `.chip--hero` spans.
- [ ] `.mask` contains exactly 10 `.mask__bar` and 3 `.mask__chip`.
- [ ] Every button and nav link label uses the `.roll` two-copy markup with the second copy `aria-hidden="true"`.
- [ ] No URL containing `toyfight.co`, `prismic`, `unpkg`, `jsdelivr` or `spline` appears in the three build files.
- [ ] `hello@studio.example` is the only email address in the page.
- [ ] CSS and JS paths are `../../css/toyfight/style.css` and `../../js/toyfight/script.js`.

### Behavior

- [ ] On load the black bars retract and `.mask` has `visibility: hidden` within 3000ms; the hero chips then pop in with an 80ms stagger.
- [ ] Clicking a `href="#"` link (e.g. `nav.services`) sweeps the bars in, shows the three loader chips, then retracts; the URL hash does not change.
- [ ] Hovering a `.btn` changes `.btn__body` border-radius from `2px` to `23px` over ~1.2s and rolls the label.
- [ ] Hovering `.logo` widens it from `40px` to `88px` and reveals the lowercase name; at rest the blink bar toggles every 0.75s.
- [ ] At 375 wide, `.mtoggle` opens `#mnav` (background `#DCDCDC`), focus moves to the first item, Escape closes it and returns focus.
- [ ] Scrolling to `#work` adds `.show` to the three tiles with staggered delays of 0, 80 and 160ms.
- [ ] The hero ticker cycles three captions every 2s; the first shows the current year.
- [ ] Pressing `3` applies `filter: invert(1)` to `html`; pressing `0` clears it; typing `3` inside a focused input does nothing.
- [ ] Moving the mouse over the hero shifts the toy shapes (parallax); no dark shape is ever behind the middle chip.
- [ ] Clicking a `.playBtn` toggles `aria-pressed` and pauses/resumes its media animation.
- [ ] No console errors when Google Fonts is blocked or when `canvas.getContext` returns null.

### Responsive

- [ ] At 320×640, `document.documentElement.scrollWidth` is `320` with the menu closed and open.
- [ ] At 375×812 the mask shows 4 bars of 25 % width; at 1024×768 it shows 10 bars of 10 %.
- [ ] At 1280×800 the work grid has 14 columns: `.tile--1` spans columns 1–8 over two rows, `.tile--2`/`.tile--3` sit in columns 9–12, `.work__aside` in 13–14.
- [ ] At 1100×800, `.hello` is not displayed; at 1280×800 it is displayed bottom-right of the hero.
- [ ] On a touch device, `.playBtn` is visible without hover.

### Accessibility

- [ ] The first Tab shows the skip link (`#FFE500` background); Enter moves focus to `#main`.
- [ ] Every focusable element shows a 2px outline on `:focus-visible` at every viewport width, including 375px.
- [ ] With `prefers-reduced-motion: reduce`: no mask, no chip pop, no toy motion, no tickers; content is fully visible on load.
- [ ] All text pairs in the Accessibility table compute to at least 4.5:1.
- [ ] Every `.media` has `role="img"` and a non-empty `aria-label`; canvas, mask and CRT overlay are `aria-hidden="true"`.

---

## Sources

- https://toyfight.co/ (SSR HTML in the v1 dump; not re-opened for v2 — network blocked)
- https://toyfight.co/services (RSC payload in the v1 dump)
- Dump files cited by v1: `tools/tmp/toyfight/manifest.json`, `html/asset_85__9bc81d8d`, `html/asset_118__9bc81d8d`, `html/services__09fe3f60`, `css/ff5c93d9b97df999__6e521622.css`, `playwright/homepage.html`, `playwright/computed-styles.json`, `js/*.js` (27 chunks), `fonts/*`
- Repository files used for v2: `websites/toyfight/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/toyfight/index.html`, `showcase/css/toyfight/style.css`, `showcase/js/toyfight/script.js` (cheap build, read only to find drift)
- No repo-root screenshot belongs to this site; no value in this file is taken from a screenshot.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: v2 template structure; px token block (from rem × 10); Space Grotesk / Roboto Condensed / DM Mono substitution; blueprint with grid placements; 14 columns from 1280px (resolves v1 placements that overflow 12 columns); logo pill resolved to black `#0D0D0E` on the left with lowercase text (v1 also called it "yellow" and placed it right); hero size resolved to the hero-wrapper override (28→58px), not Display S1; Spline replaced by a Canvas 2D toy scene; copy deck rewritten originally; reduced-motion and focus handling specified beyond the original.
- 2026-06-20 — Initial draft by opencode, generated from `tools/tmp/toyfight/`.
