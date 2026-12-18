# Stink Studios — design.md

> A structured design specification of **https://www.stinkstudios.com**, written
> so a human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/stinkstudios/` (gitignored)
> **Build target:** `showcase/html/stinkstudios/index.html`, `showcase/css/stinkstudios/style.css`, `showcase/js/stinkstudios/script.js`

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

Stink Studios is an independent creative studio with offices on several continents, and its homepage reads as a strict, monochrome editorial portfolio. The chrome uses exactly two colors that swap roles between a dark default (white on black) and a light mode (black on white), switched by a small yin-yang button in the header. Type is a deliberately plain triad: a light-weight neo-grotesque sans for almost everything, a Times-style serif for editorial display lines, and a typewriter monospace for uppercase tag chips. The homepage opens on a full-viewport showreel with the studio's five-letter name set enormous at the bottom of the screen in `mix-blend-mode: difference`; scrolling on, a black panel brings a three-line light-weight statement that fades in word by word, three underlined tag links, and then a 12-column project grid whose tiles sit at deliberately uneven column spans (5, 7, 9) and reveal client, subtitle and tags in a slow staggered sequence. A news list with hairline dividers, inverted text banners, office cards and a full-height inverted footer (rotating dingbat, newsletter pill, a huge outlined logotype) close the page. Every icon is a single-color hand-drawn "ding". Motion is restrained and slow: opacity-only reveals, a 0.75× global GSAP time scale, a 1 s `power4.inOut` card-to-fullscreen flip, and a header that slides away on scroll down.

**Category:** Creative agency / portfolio (marketing site)
**Primary surface observed:** Homepage (`/`); Work, case study, About, News, Contact, Careers and Job routes exist in the dump.
**Tone:** confident, restrained, dry, slightly playful in its dingbats.
**Framework detected:** Next.js pages router (React 18.2.0), static export, Sanity content, Netlify hosting.

### Signature traits (must survive any rebuild)

1. **Two-color chrome that inverts.** Background `--primary` and text `--secondary` are `#000000`/`#FFFFFF` in the default dark mode and swap to `#FFFFFF`/`#000000` in light mode. No accent color anywhere in the chrome; the only saturated chrome hue is the error red `#FA0000`.
2. **Giant five-letter wordmark in difference blend** pinned to the bottom of the viewport across the 200vh hero, filling the content width edge to edge, always `#FFFFFF` with `mix-blend-mode: difference` so it inverts over whatever is underneath.
3. **Full-bleed showreel behind the first viewport** at `opacity: 0.85` over black (built as a CSS crossfading stand-in, see Substitution plan).
4. **Light-weight (300) sans statement** with a tight negative tracking, revealed word by word with opacity only (no translate), last phrase kept on one line.
5. **Uppercase monospace tag chips** at 14px, `letter-spacing: 0.1em`, underlined with a half-alpha underline.
6. **Uneven 12-column project grid**: tiles span 5, 7 or 9 columns at shifting start columns, each with media, bold client line (` × ` joins co-clients), light subtitle that underlines on hover, and caption tags; reveal order client → subtitle → tags.
7. **Card-to-fullscreen flip**: clicking a tile morphs its media rect to the full viewport over 1 s `power4.inOut` and opens the case view.
8. **Fixed header that hides on scroll down and returns on scroll up** (0.2 s linear translate), nav links dimmed until hovered, a yin-yang theme toggle.
9. **Inverted full-height footer** (`background: var(--secondary)`) with a dingbat spinning once every 7 s, a 10px-radius newsletter pill and an outlined logotype that draws itself in.
10. **Hand-drawn single-color dingbats ("dings")** used as section marks, loader glyphs and inline icons; never a stock icon set.

### What the sample build is (and is not)

- **Is:** a one-page, static rebuild of the homepage at
  `showcase/html/stinkstudios/index.html` with the hero, project grid,
  news list, text banners, office cards and footer, plus the theme
  toggle, mobile menu, transition loader and the card-flip case view as
  working behaviors.
- **Is not:** a copy of the original's text, logo artwork, photos,
  video, Lottie files or code. All copy is original (see Copy deck),
  every image and the reel are CSS recipes, the wordmark is plain text
  in SVG `<text>`, and no request goes to the original's hosts.
- **Is not:** a multi-route app. Other routes are represented by
  in-page anchors and the case view overlay (see Information
  Architecture).
- **Correction to v1:** v1 listed Three.js because the bundle contains
  `HybridRenderer`, `threeDElements` and `this.camera`. Those identifiers
  belong to lottie-web's hybrid renderer, not to Three.js. The build
  uses no 3D library.

---

## Visual Language

### Color

The chrome palette is two colors plus an error red. Mid-tones are never
separate hex values on the original; they come from the two base colors
at reduced alpha (`rgba(var(--secondary-rgb), 0.5)` for underlines and
dividers). The only full-color pixels on the original page are client
photography and video inside project tiles and the reel; those are not
in the dump, so the build's media colors are **(spec)** recipes kept in
a separate `--media-*` group.

| Role | Token | Dark mode (default) | Light mode | Notes |
| --- | --- | --- | --- | --- |
| Page background | `--primary` | `#000000` | `#FFFFFF` | `body` background |
| Text, icons, rules | `--secondary` | `#FFFFFF` | `#000000` | all chrome text |
| RGB triplet of primary | `--primary-rgb` | `0, 0, 0` | `255, 255, 255` | for `rgba()` |
| RGB triplet of secondary | `--secondary-rgb` | `255, 255, 255` | `0, 0, 0` | for `rgba()` |
| Half-alpha line | `--line` | `rgba(255, 255, 255, 0.5)` | `rgba(0, 0, 0, 0.5)` | dividers, tag underlines |
| Faint glyph | `--faint` | `rgba(255, 255, 255, 0.3)` | `rgba(0, 0, 0, 0.3)` | news source ding (decorative) |
| Error | `--error` | `#FA0000` | `#FA0000` | input border on invalid; never body text |
| Reel base | `--reel-base` | `#000000` | `#000000` | behind the reel in both modes |
| Hero wordmark | `--logo` | `#FFFFFF` | `#FFFFFF` | always white, blended with difference |
| Header over reel | `--header-on-reel` | `#FFFFFF` | `#FFFFFF` | header text while it overlaps the reel (spec) |

Observed computed values (dark mode at capture): `body` background
`#000000`; header and footer text `#FFFFFF`; tag underline
`rgba(255, 255, 255, 0.5)`; footer background `#FFFFFF` with `#000000`
text (inverted). A cookie-consent card used `#000000` with a `#303030`
preference row; the build has no cookie banner, so `#303030` is not used.

**Media palette (spec).** Stand-ins for client photography. Muted,
cinematic, never neon; each tile uses one recipe from the Substitution
plan. Values:

| Token | Hex | Use |
| --- | --- | --- |
| `--media-ink` | `#14161A` | deep shadow stop shared by all recipes |
| `--media-dusk` | `#1F3A5F` | night-train tile, reel shot 1 |
| `--media-steel` | `#4F7CAC` | night-train highlight |
| `--media-mist` | `#C0D6DF` | pale highlight, reel shot 3 |
| `--media-clay` | `#B5583A` | cereal tile, reel shot 2 |
| `--media-sand` | `#E8C9A0` | cereal highlight, office 1 |
| `--media-moss` | `#3E5641` | gin tile, office 2 |
| `--media-lime` | `#C7D66D` | sneaker accent |
| `--media-plum` | `#4A2C40` | audio tile, reel shot 4 |
| `--media-rose` | `#D9A5B3` | audio highlight, office 3 |

### Typography

The original sets everything in system fonts (no webfont request in the
dump): `"Helvetica", sans-serif` for the sans, `"Times New Roman",
serif` for the serif and `"Courier New", Courier, monospace` for the
mono. The build MUST load Google Fonts substitutes so every machine
renders the same:

- **Sans:** `Inter Tight` 300 / 400 / 700 (closest free neo-grotesque
  with a true light weight; Arimo has no 300).
- **Serif:** `Tinos` 400 and 400 italic (metric-compatible with Times
  New Roman).
- **Mono:** `Courier Prime` 400 / 700 (typewriter Courier look).

Exact link:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Inter+Tight:wght@300;400;700&family=Tinos:ital,wght@0,400;1,400&display=swap" rel="stylesheet">
```

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero wordmark (`.hero__logo text`) | `--font-sans` | 700 | fills content width via SVG `textLength` (spec) | 1 (SVG) | 0 (spec) |
| Footer logotype (`.footer__logotype text`) | `--font-sans` | 700 | fills content width via `textLength` (spec), stroked | 1 (SVG) | 0 (spec) |
| Hero statement (`.hero__title`) | `--font-sans` | 300 | `--fs-hero` `clamp(32px, 4.4vw, 64px)` (spec) | 1.1 (spec) | -0.04em (spec) |
| Display serif (`.font-big-title-0`) | `--font-serif` | 400 | 14.583vw | 0.73 | -0.07em |
| Title 1 (`.font-title-1`) | `--font-sans` | 700 | 52px → 23px ≤500 | 115% | -0.05em |
| Title 2 (`.font-title-2`, news titles) | `--font-sans` | 300 | 52px → 23px ≤500 | 115% | -0.04em |
| Title 3 (`.font-title-3`, banner titles) | `--font-serif` | 400 | 60px → 27px ≤500 | 100% | -0.05em |
| Mobile menu links (`.menu__link`) | `--font-serif` | 400 italic | 60px (≤500 only) | 100% | -0.05em |
| Subtitle (`.font-subtitle`, card client, header brand) | `--font-sans` | 700 | 23px → 16px ≤1023 | 130% | -0.03em |
| Menu text (`.nav__link`) | `--font-sans` | 300 | 23px | 130% | -0.03em |
| Text 1 (`.font-text-1`, body, card subtitle) | `--font-sans` | 300 | 23px → 16px ≤500 | 130% → 125% ≤500 | -0.02em → 0.01em ≤500 |
| Text 2 (`.font-text-2`, office address) | `--font-serif` | 400 | 27px | 111% | -0.04em |
| Small text (`.font-smalltext-1`, footer links) | `--font-sans` | 300 | 16px | 125% | 0.01em |
| Caption (`.font-caption`, tags, labels) | `--font-mono` | 400 | 14px → 12px ≤360 | 143% | 0.1em, uppercase |
| Button label (newsletter submit) | `--font-mono` | 700 | 14px | 143% | 0.1em, uppercase |

Notes:

- The original's hero heading has no tracking override and is sized by
  its parent; the `--fs-hero`, line-height and tracking above are spec
  decisions chosen to match the light, tight look of the other titles.
- The last word group of the hero statement is wrapped in
  `.is-last-line` with `white-space: nowrap` (observed behavior: the
  final phrase never breaks).
- Body copy is weight 300 at 23px on desktop; never set body text in
  400 or at 16px on desktop.
- The studio name in the header is uppercase via `text-transform`.
- v1's type table gave the ≤500 column for most sizes but noted the
  subtitle switches at ≤1023; this spec keeps both as listed (spec
  resolution of an ambiguous column).

### Spacing & radius

- **Base unit:** 10px.
- **Scale (observed tokens):** `--spacing-1` 10px, `--spacing-2` 20px,
  `--spacing-3` 30px, `--spacing-4` 60px, `--spacing-5` 120px,
  `--spacing-5-5` 180px, `--spacing-6` 240px.
- **Grid margin and gutter:** 20px each.
- **Hero content padding:** top `--spacing-5-5` (180px), bottom
  `--spacing-5` (120px) on desktop.
- **Section rhythm (spec):** `--spacing-5` (120px) between home sections
  on desktop, `--spacing-4` (60px) at ≤500.
- **Radii:** `0` everywhere by default (the brand avoids rounded chrome);
  `--radius-pill` 10px for the newsletter field and the view toggle;
  `--radius-sm` 8px kept in tokens for small buttons inside the case view
  (spec use); `50%` only for the round play button.
- **Shadows:** none. No `box-shadow` anywhere in the build.

### Iconography

- **Style:** single-color "dings": compact pictograms drawn with thick
  rounded strokes, colored with `currentColor`, no fills except small
  dots. The original's set has more than 130 named dings (e.g. folder,
  monitor, newspaper, globe, stairs, incognito, yinyang, asterisk).
- **Sizes:** 40px tall as section marks, 20px inline in nav/links,
  `1.1em` inline in office info, 145px in loaders (100px ≤500), 18px
  wide for the header yin-yang.
- **Stroke:** loader dings use `stroke-width: 6`; build dings use
  `stroke-width: 5` in a `0 0 64 64` viewBox (spec), `fill: none`,
  `stroke-linecap: round`, `stroke-linejoin: round`.
- **Inventory for the build** (all paths written for the build, simple
  geometry; put them as `<symbol>`s in one hidden sprite):

| Symbol id | viewBox | Use | Path data (spec) |
| --- | --- | --- | --- |
| `ding-yinyang` | `0 0 64 64` | theme toggle, theme overlay | `<circle cx="32" cy="32" r="28"/>` + `<path d="M32 4a14 14 0 0 1 0 28a14 14 0 0 0 0 28"/>` + dots `<circle cx="32" cy="18" r="4" fill="currentColor" stroke="none"/>` and `<circle cx="32" cy="46" r="4" fill="currentColor" stroke="none"/>` |
| `ding-asterisk` | `0 0 64 64` | footer spinner | `<path d="M32 8v48M11 20l42 24M53 20L11 44"/>` |
| `ding-folder` | `0 0 64 64` | transition to `#work` | `<path d="M8 18h17l5 7h26v29H8z"/>` |
| `ding-newspaper` | `0 0 64 64` | transition to `#news`, news source | `<rect x="9" y="13" width="46" height="38" rx="2"/><path d="M17 23h30M17 32h30M17 41h18"/>` |
| `ding-incognito` | `0 0 64 64` | transition to `#about` | `<path d="M10 30h44M18 30l5-16h18l5 16"/><circle cx="22" cy="42" r="7"/><circle cx="42" cy="42" r="7"/><path d="M29 42h6"/>` |
| `ding-globe` | `0 0 64 64` | transition to `#contact`, office mark | `<circle cx="32" cy="32" r="23"/><ellipse cx="32" cy="32" rx="10" ry="23"/><path d="M9 32h46"/>` |
| `ding-stairs` | `0 0 64 64` | careers banner | `<path d="M8 56h12V44h12V32h12V20h12"/>` |
| `ding-sun` | `0 0 64 64` | awards banner | `<circle cx="32" cy="32" r="11"/><path d="M32 7v8M32 49v8M7 32h8M49 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6"/>` |
| `ding-arrow` | `0 0 64 64` | "all projects", back button | `<path d="M10 32h42M38 18l14 14-14 14"/>` |
| `ding-warning` | `0 0 64 64` | newsletter error | `<path d="M32 9L59 55H5z"/><path d="M32 26v14"/><circle cx="32" cy="48" r="3" fill="currentColor" stroke="none"/>` |
| `ding-play` | `0 0 64 64` | case-view play button | `<path d="M24 16l24 16-24 16z" fill="currentColor"/>` |
| `ding-figure` | `0 0 64 80` | footer mascot stand-in | `<circle cx="32" cy="16" r="10"/><path d="M14 74c0-18 8-28 18-28s18 10 18 28M32 46l-5 8 5 14 5-14z"/>` |

The original's mascot is a specific suited character; the build's
`ding-figure` is a generic head-and-shoulders pictogram (spec), not a
redraw of that character.

---

## Design Tokens

Paste-ready. Every value used anywhere in this file appears here once.
`html.light-mode` overrides only the six theme tokens.

```css
:root {
  /* color: theme (dark default) */
  --primary: #000000;
  --secondary: #FFFFFF;
  --primary-rgb: 0, 0, 0;
  --secondary-rgb: 255, 255, 255;
  --line: rgba(var(--secondary-rgb), 0.5);
  --faint: rgba(var(--secondary-rgb), 0.3);
  /* color: fixed */
  --error: #FA0000;
  --reel-base: #000000;
  --logo: #FFFFFF;
  --header-on-reel: #FFFFFF;
  --reel-scrim: linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 30%);
  --controls-scrim: linear-gradient(-180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 100%);
  /* color: media stand-ins (spec) */
  --media-ink: #14161A;
  --media-dusk: #1F3A5F;
  --media-steel: #4F7CAC;
  --media-mist: #C0D6DF;
  --media-clay: #B5583A;
  --media-sand: #E8C9A0;
  --media-moss: #3E5641;
  --media-lime: #C7D66D;
  --media-plum: #4A2C40;
  --media-rose: #D9A5B3;
  /* type */
  --font-sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-serif: "Tinos", "Times New Roman", Times, serif;
  --font-mono: "Courier Prime", "Courier New", Courier, monospace;
  --fs-hero: clamp(32px, 4.4vw, 64px);
  --fs-big-title-0: 14.583vw;
  --fs-title: 52px;
  --fs-title-3: 60px;
  --fs-menu-mobile: 60px;
  --fs-subtitle: 23px;
  --fs-text-1: 23px;
  --fs-text-2: 27px;
  --fs-small: 16px;
  --fs-caption: 14px;
  --lh-title: 1.15;
  --lh-text: 1.3;
  --lh-caption: 1.43;
  --track-title-1: -0.05em;
  --track-title-2: -0.04em;
  --track-subtitle: -0.03em;
  --track-text: -0.02em;
  --track-caption: 0.1em;
  /* space */
  --spacing-1: 10px;
  --spacing-2: 20px;
  --spacing-3: 30px;
  --spacing-4: 60px;
  --spacing-5: 120px;
  --spacing-5-5: 180px;
  --spacing-6: 240px;
  --grid-columns: 12;
  --grid-margin: 20px;
  --grid-gutter: 20px;
  --section-gap: var(--spacing-5);
  --header-h: 70px;
  --ding-section: 40px;
  --ding-loader: 145px;
  /* radius, shadow */
  --radius-0: 0;
  --radius-sm: 8px;
  --radius-pill: 10px;
  --radius-round: 50%;
  --shadow: none;
  /* opacity */
  --nav-dim: 0.55;
  --reel-opacity: 0.85;
  /* motion */
  --ease-linear: linear;
  --ease-out: ease-out;
  --ease-in-out: ease-in-out;
  --ease-power3-out: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-power4-inout: cubic-bezier(0.77, 0, 0.175, 1);
  --dur-header: 200ms;
  --dur-fade: 400ms;
  --dur-theme: 400ms;
  --dur-page-in: 750ms;
  --dur-page-out: 400ms;
  --dur-flip: 1000ms;
  --dur-spin: 7s;
  --dur-reel-cycle: 16s;
  --dur-draw: 2400ms;
  --time-scale: 0.75;
  /* layers */
  --z-content: 1;
  --z-hero-logo: 2;
  --z-header: 5;
  --z-transition: 6;
  --z-menu: 7;
  --z-case: 8;
  --z-yinyang: 9;
  --z-skip: 10;
}

html.light-mode {
  --primary: #FFFFFF;
  --secondary: #000000;
  --primary-rgb: 255, 255, 255;
  --secondary-rgb: 0, 0, 0;
}

@media (max-width: 1023px) {
  :root { --fs-subtitle: 16px; }
}
@media (max-width: 500px) {
  :root {
    --grid-columns: 4;
    --fs-title: 23px;
    --fs-title-3: 27px;
    --fs-text-1: 16px;
    --section-gap: var(--spacing-4);
    --ding-loader: 100px;
    --header-h: 56px;
  }
}
@media (max-width: 360px) {
  :root { --fs-caption: 12px; }
}

/* Breakpoints (desktop-first, max-width):
   1023px tablet · 640px footer reshape · 560px footer stack
   500px phone (4 columns) · 360px small phone (caption 12px) */
```

Observed vs spec: the color hexes, font roles, spacing scale, grid
sizes, radii 8/10/50%, durations 200/400/750/400/1000 ms and 7 s, and
the 0.75 time scale are observed. `--fs-hero`, `--header-h`,
`--section-gap`, `--nav-dim` (original 0.4), the media palette, the
scrims (the 0.7 controls gradient is observed, the reel scrim is spec),
`--dur-reel-cycle`, `--dur-draw` and the z-index ladder above 6 are
spec. `--ease-power3-out` and `--ease-power4-inout` are the CSS cubic
equivalents of GSAP's eases, used only by the no-GSAP fallback.

---

## Layout & Grid

- **Max content width:** none — full-bleed. The grid stretches to the
  viewport with 20px margins at every width.
- **Direction:** desktop-first; the build MUST write base styles for
  ≥1024px and override with `max-width` queries.
- **Grid:** CSS Grid with named edge lines so full-bleed children can
  reach the viewport edge:

```css
.grid {
  display: grid;
  grid-template-columns:
    [wrapper-start] minmax(0, calc(var(--grid-margin) - var(--grid-gutter)))
    [start] repeat(var(--grid-columns), minmax(0, 1fr)) [end]
    minmax(0, calc(var(--grid-margin) - var(--grid-gutter)))
    [wrapper-end];
  column-gap: var(--grid-gutter);
}
.subgrid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  column-gap: var(--grid-gutter);
  padding-inline: var(--grid-margin);
}
```

  With margin and gutter both 20px the edge tracks are 0 wide, so the
  build MAY simply use `.subgrid` everywhere; the named lines are kept
  for full-bleed children (`grid-column: wrapper-start / wrapper-end`).
  Column numbers in this file refer to the 12 (or 4) content columns,
  1-based, as used inside `.subgrid`.
- **Breakpoints:**

| Name | Query | Columns |
| --- | --- | --- |
| Desktop | default (≥1024px) | 12 |
| Tablet | `@media (max-width: 1023px)` | 12 |
| Footer reshape | `@media (max-width: 640px)` | 12 |
| Footer stack | `@media (max-width: 560px)` | 12 |
| Phone | `@media (max-width: 500px)` | 4 |
| Small phone | `@media (max-width: 360px)` | 4 |

- **Vertical rhythm:** 10px base; every padding and margin uses a
  `--spacing-*` token. Sections are separated by `--section-gap`.

**Page flow, top to bottom:** skip link → fixed `#site-header` →
`#hero` (reel viewport, then black statement panel, wordmark pinned
across both) → `#work` (project grid + "all projects" link) → `#news`
(four dated rows) → `#about` (two inverted text banners) → `#contact`
(heading with city links, three office cards) → `#footer` (inverted,
100vh). Overlays outside the flow: `#menu` (phone menu), `#transition`
(ding-grid loader), `#case` (flip target), and the transient
`.yinyang` theme overlay.

---
## Page Blueprint

Sections in DOM order. Copy keys refer to the Copy deck. Column numbers
are 1-based inside a 12-column `.subgrid` (4 columns at ≤500).

### 1. Skip link (`#skip`)

- **Purpose:** first focusable element; jumps to `#main`.
- **Box:** `a.skip-link` absolutely positioned at `top: var(--spacing-3)`,
  `left: -99999px` until focused; on `:focus-visible` it moves to
  `left: var(--grid-margin)`, `z-index: var(--z-skip)`.
- **Contents:** copy `skip.label`; `--font-sans` 700, 23px, background
  `var(--secondary)`, text `var(--primary)`, padding `var(--spacing-1)
  var(--spacing-2)`. The original used a 50px Arial label with a pink
  border; the build keeps the off-screen pattern but uses theme colors
  (spec).
- **Motion:** none.

### 2. Header (`#site-header`)

- **Purpose:** fixed brand + primary navigation + theme toggle.
- **Box:** `position: fixed; inset: 0 0 auto 0; z-index: var(--z-header)`;
  padding-top `--spacing-2` (20px), padding-bottom `--spacing-2`
  (spec); height ≈ `--header-h` (70px desktop, 56px ≤500). A `::before`
  fills the header with `var(--primary)` at `opacity:
  var(--header-bg-opacity, 0)`, transition `opacity var(--dur-fade)
  var(--ease-out)`.
- **Grid placement (`.site-header__inner.subgrid`):**
  - `a.brand` — columns 1 / span 4 desktop, 1 / span 5 tablet, 1 / span 3
    phone.
  - `nav.nav` — columns 6 / -1 desktop, 7 / -1 tablet; hidden at ≤500.
  - `button.menu-toggle` — hidden above 500; columns 4 / -1 at ≤500,
    `justify-self: end`.
- **Contents:**
  1. `a.brand` (`href="#top"`) — copy `header.brand`, role Subtitle
     (23px 700, `text-transform: uppercase`), color `var(--header-fg)`.
  2. `nav.nav[aria-label="Primary"] > ul.nav__list` — four
     `li > a.nav__link` with copy `nav.work`, `nav.about`, `nav.news`,
     `nav.contact`, role Menu text (23px 300), links separated by
     `margin-left: 0.87em`; then `li > button.theme-toggle` holding an
     18px-wide `svg > use[href="#ding-yinyang"]`.
  3. `button.menu-toggle` — copy `header.menu` / `header.close`, role
     Menu text, lowercase.
- **Color:** `--header-fg` is `var(--header-on-reel)` (`#FFFFFF`) while
  `.site-header.is-on-reel`, otherwise `var(--secondary)`. Background
  opacity 0 on the reel and at the top of the page; 1 once the header
  sits over any content below `#hero`'s reel viewport.
- **Motion:** "Header hide/reveal" (Behavior), nav dim (Components →
  Nav link), theme toggle (Behavior).
- **Responsive:** at ≤500 the nav list and toggle move into `#menu`;
  the header keeps brand + `menu` button.

### 3. Phone menu (`#menu`)

- **Purpose:** full-viewport navigation at ≤500px.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu)`;
  background `var(--primary)`; padding `calc(var(--header-h) +
  var(--spacing-4)) var(--grid-margin) var(--spacing-4)`; `display:
  none` above 500px; at ≤500 it is `visibility: hidden; opacity: 0`
  until `.is-open`.
- **Contents:**
  1. `ul.menu__list` — four `a.menu__link`, role Mobile menu links
     (Tinos italic 60px, underlined, `text-underline-offset: 0.08em`,
     `text-decoration-thickness: 1px`), one per line, gap
     `--spacing-1`.
  2. `ul.menu__secondary` — 2-column grid (`grid-template-columns: 1fr
     1fr`, gap `--spacing-2`), copy `menu.careers`, `menu.privacy`,
     `menu.impact`, `menu.values`, role Small text, underlined.
  3. `button.theme-toggle.theme-toggle--menu` — 32px-wide yin-yang at
     the bottom left.
- **Motion:** opacity 0 → 1 over `--dur-fade` `--ease-out`.
- **Responsive:** never visible above 500px, even if `.is-open` lingers.

### 4. Hero (`#hero`)

- **Purpose:** first impression — showreel, giant wordmark, statement,
  tag links.
- **Box:** `section#hero` (also carries `id="top"` on its first child
  for the brand link), `position: relative`, `display: grid;
  grid-template-rows: 100svh auto`, background `var(--reel-base)`.
  Total height ≈ 200svh (row 2 has `min-height: 100svh`).
- **Layers and grid placement:**
  1. `div.hero__reel` (row 1, full width) — the reel stand-in: four
     `div.reel__shot` absolutely stacked, `opacity` per
     `reelCycle`, `transform` per `reelDrift`; the container has
     `opacity: var(--reel-opacity)` (0.85) and a `::after` with
     `background: var(--reel-scrim)` across the top 30%. `aria-hidden`.
  2. `div.hero__panel.subgrid` (row 2) — background `var(--primary)`,
     padding `var(--spacing-5-5) var(--grid-margin) calc(var(--spacing-5)
     + 22vw)`; the extra 22vw at the bottom keeps the statement clear of
     the pinned wordmark (spec). Children:
     - `div.hero__dupnav` — columns 1 / -1, a non-interactive copy of
       the header row (`aria-hidden="true"`): brand at columns 1 / span 4
       and the four nav words at 6 / -1, role Subtitle / Menu text,
       color `var(--secondary)`, `margin-bottom: var(--spacing-5)`. It
       is decoration (observed: the original duplicates the nav under
       the reel so the brand stays in context).
     - `h1.hero__title` — columns 1 / span 10 desktop, 1 / -1 tablet and
       phone. Three lines (`hero.line1`, `hero.line2`, `hero.line3`),
       each word in `span.word`; the line-3 phrase in
       `span.is-last-line` (nowrap). Role Hero statement, color
       `var(--secondary)`, left-aligned.
     - `ul.hero__tags` — columns 1 / -1, `margin-top: var(--spacing-4)`,
       flex row, gap `var(--spacing-2)`. Three `a.tag` (Components →
       Tag chip) with `tag.campaigns`, `tag.digital`, `tag.identity`,
       linking to `#work`.
  3. `div.hero__logo-layer` — `position: absolute; inset: 0;
     z-index: var(--z-hero-logo); pointer-events: none; display: flex;
     flex-direction: column; justify-content: flex-end;
     mix-blend-mode: difference; padding: 0 var(--grid-margin)
     var(--spacing-2)`; spans both rows.
     - `svg.hero__logo` — `position: sticky; bottom: var(--spacing-2);
       width: 100%; height: auto; display: block`, `viewBox="0 0 1000
       214"`, `aria-hidden="true"`, containing `<text x="0" y="196"
       textLength="1000" lengthAdjust="spacingAndGlyphs">` with copy
       `brand.wordmark`, `font-family: var(--font-sans); font-weight:
       700; font-size: 250px; fill: var(--logo)`.
- **Decoration:** difference blend makes the wordmark read white over
  dark reel shots and dark over light ones; over the black panel it is
  white; in light mode over the white panel it is black.
- **Motion:** `reelCycle`, `reelDrift` (CSS); "Hero word reveal" (JS)
  when the title enters; tag chips fade with the last word.
- **Responsive:** ≤1023 title spans all 12 columns; ≤500 panel padding
  top `--spacing-5`, dupnav hidden, title 1 / -1, tags wrap with
  row-gap `--spacing-1`; reel row stays `100svh`.

### 5. Work (`#work`)

- **Purpose:** featured project grid.
- **Box:** `section#work`, padding `var(--section-gap) 0 0`, background
  `var(--primary)`.
- **Contents:**
  1. `div.work__head.subgrid` — `h2.work__title.font-title-1` (copy
     `work.title`) at columns 1 / span 6; `button.view-toggle` (copy
     `work.toggleList` / `work.toggleGrid`) at columns 10 / -1,
     `justify-self: end`, `align-self: center`. The toggle is borrowed
     from the `/work` route (spec placement). `margin-bottom:
     var(--spacing-4)`.
  2. `div.project-grid.subgrid` — `row-gap: var(--spacing-5)` (spec;
     `--spacing-4` at ≤500). Eight `article.tile` in this order and
     placement (observed layout patterns):

| # | Class | Desktop/tablet columns | Media ratio (spec) | Copy keys |
| --- | --- | --- | --- | --- |
| 1 | `.layout-1-0` | 1 / span 5 | 4 / 5 | `p1.*` |
| 2 | `.layout-1-1` | 6 / span 7 | 16 / 10 | `p2.*` |
| 3 | `.layout-1-2` | 1 / span 9 | 16 / 9 | `p3.*` |
| 4 | `.layout-1-3` | 1 / span 7 | 16 / 10 | `p4.*` |
| 5 | `.layout-1-4` | 8 / span 5 | 4 / 5 | `p5.*` |
| 6 | `.layout-1-5` | 4 / span 9 | 16 / 9 | `p6.*` |
| 7 | `.layout-1-6` | 1 / span 7 | 16 / 10 | `p7.*` |
| 8 | `.layout-1-7` | 3 / span 5 | 4 / 5 | `p8.*` |

     Auto-placement then yields rows [1,2], [3], [4,5], [6], [7], [8].
     The build MUST NOT set `grid-row` and MUST NOT use
     `grid-auto-flow: dense`.
  3. `div.work__more.subgrid` — `a.more-link` (copy `work.more`) at
     columns 1 / -1, `margin-top: var(--spacing-5)`, role Text 1,
     underlined, followed by a 20px `ding-arrow`.
- **Tile anatomy:** see Components → Project tile.
- **Motion:** "Tile reveal" (JS) per tile; "Card flip" on click.
- **Responsive:** ≤500 every tile is `grid-column: 1 / -1` with media
  ratio 4 / 5; view toggle drops under the title (`grid-column: 1 /
  -1; justify-self: start; margin-top: var(--spacing-2)`).

### 6. News (`#news`)

- **Purpose:** four latest studio stories.
- **Box:** `section#news`, padding `var(--section-gap) 0 0`.
- **Contents:**
  1. `div.subgrid > h2.news__title.font-title-1` (copy `news.title`),
     columns 1 / span 6, `margin-bottom: var(--spacing-4)`.
  2. `ol.news-list` (no bullets) of four `li.news-row.subgrid`, each
     with `border-top: 1px solid var(--line)`; the last row also has a
     bottom border. Row padding `var(--spacing-3) var(--grid-margin)`.
     - `time.news-row__date` — columns 1 / span 3, role Small text.
     - `div.news-row__body` — columns 4 / -1:
       `ul.news-row__tags` (caption tags, not links, gap
       `--spacing-1`), `h3.news-row__title.font-title-2 > a` (copy
       `n1.title` …), `a.news-row__source` (role Small text, preceded
       by a 20px `ding-newspaper` in `var(--faint)` with
       `margin-right: 5px`).
- **Motion:** "Inner fade" (JS) per row.
- **Responsive:** ≤1023 the date is hidden (`display: none`) and the
  body spans 1 / -1.

### 7. About banners (`#about`)

- **Purpose:** two inverted statement blocks (awards, careers).
- **Box:** `section#about`, `margin-top: var(--section-gap)`; each
  `div.text-banner.subgrid` has background `var(--secondary)`, text
  `var(--primary)`, padding `var(--spacing-4) var(--grid-margin)`, and
  `border-bottom: 1px solid var(--primary)` except the last.
- **Contents per banner:**
  1. `div.text-banner__head` — columns 1 / span 6: a 40px ding
     (`ding-sun` for banner 1, `ding-stairs` for banner 2) above an
     `h2.text-banner__title.font-title-3` (copy `b1.title`,
     `b2.title`), underlined (`text-underline-offset: 0.08em`, 1px).
  2. `p.text-banner__body.font-text-1` — columns 7 / span 5 desktop
     (start / span 5 observed relative to the body column), 1 / span 7
     tablet, 1 / -1 phone; copy `b1.body`, `b2.body`.
  3. Banner 2 adds `a.text-banner__link` (copy `b2.link`) under the
     body, underlined, role Text 1.
- **Motion:** "Inner fade" on title and body.
- **Responsive:** ≤1023 head and body stack (both 1 / -1, body
  `margin-top: var(--spacing-3)`).

### 8. Contact (`#contact`)

- **Purpose:** studio locations.
- **Box:** `section#contact`, padding `var(--section-gap) 0
  var(--section-gap)`.
- **Contents:**
  1. `div.subgrid > h2.contact__title.font-title-2` — columns 1 /
     span 10; copy `contact.lead` followed by city words, each an
     underlined `a` to its card (`#office-london`, `#office-buenos-aires`,
     `#office-shanghai`), separated by commas; `margin-bottom:
     var(--spacing-5)`.
  2. Three `article.office.subgrid` (`id="office-…"`) separated by
     `border-top: 1px solid var(--line)` and padding
     `var(--spacing-4) var(--grid-margin)`.
     - `div.office__info` — columns 1 / span 4: 38px `ding-globe`,
       `h3.office__city` (23px 700, underlined), `p.office__tz`
       (caption: zone name + live clock `span[data-clock]`),
       `p.office__address.font-text-2` (two fictional lines),
       `a.office__mail` (role Small text, fictional
       `@studio.example` address).
     - `div.office__media` — columns 6 / -1 (7 columns), `aspect-ratio:
       16 / 9`, media recipe `office-1..3`, `aria-hidden="true"`.
- **Motion:** "Inner fade" on info and media; "Office clocks" (JS).
- **Responsive:** ≤1023 info 1 / span 5, media 7 / -1; ≤500 both
  1 / -1 with media after info (`margin-top: var(--spacing-3)`).

### 9. Footer (`#footer`)

- **Purpose:** inverted closing panel: secondary links, newsletter,
  spinning ding, mascot, outlined logotype.
- **Box:** `footer#footer`, `min-height: 100vh`, `position: relative`,
  `display: grid; grid-template-rows: auto 1fr auto`, background
  `var(--secondary)`, text `var(--primary)`, padding `var(--spacing-2)
  0 calc(var(--spacing-4) + var(--spacing-3))` (20px top, 90px bottom);
  bottom padding 0 at ≤500.
- **Grid placement (`.footer__top.subgrid`):**
  - `nav.footer__menu[aria-label="Footer"]` — columns 1 / span 2
    desktop, 1 / span 4 at ≤640, 1 / -1 at ≤500. Four links (copy
    `footer.impact`, `footer.values`, `footer.conduct`,
    `footer.privacy`), role Small text, underlined, one per line.
  - `form.newsletter` — columns 3 / span 3 desktop, 5 / span 6 at ≤640,
    1 / -1 at ≤560 (with `margin-top: var(--spacing-4)`).
  - `svg.footer__ding` — column 12, `justify-self: end`, 40px tall
    `ding-asterisk`, animation `spin`.
- **Row 2:** `div.footer__mascot` — centered (`place-self: center`),
  `ding-figure` at `max-width: 100px; max-height: 10.5vw`,
  `aria-hidden`.
- **Row 3:** `div.footer__logo-wrap` — padding-inline
  `var(--grid-margin)`; `svg.footer__logotype` `viewBox="0 0 1000
  214"`, `role="img"`, `aria-label` = copy `brand.name`, `<text x="0"
  y="196" textLength="1000" lengthAdjust="spacingAndGlyphs">` with
  `brand.wordmark`, `fill: none; stroke: currentColor; stroke-width:
  2.5; stroke-dasharray: 3000; stroke-dashoffset: 3000`, drawn by
  "Logotype draw".
- **Motion:** `spin` (CSS), "Logotype draw" (JS), newsletter states.
- **Responsive:** see Responsive Behavior.

### 10. Transition loader (`#transition`)

- **Purpose:** the between-route reveal, reused for in-page nav jumps.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-transition)`;
  background `var(--primary)`; `display: grid; place-items: center`;
  `opacity: 0; visibility: hidden` at rest; `aria-hidden="true"`.
- **Contents:** `div.transition__row` — `display: grid;
  grid-template-columns: repeat(9, calc(100vw / 10)); justify-content:
  center`; nine `svg.transition__ding` (each `width: calc(100vw / 10 -
  10px)`, stroke `var(--secondary)`, `stroke-width: 6`) all showing the
  target section's ding; and above the row an `svg.transition__logo`
  (same `<text>` recipe as the hero, `fill: var(--secondary)`,
  width 40vw).
- **Motion:** "Transition loader" timeline.
- **Responsive:** unchanged; at ≤500 the logo is 70vw wide.

### 11. Case view (`#case`)

- **Purpose:** target of the card flip; a short fictional case study.
- **Box:** `div#case[role="dialog"][aria-modal="true"]
  [aria-labelledby="case-title"]`, `position: fixed; inset: 0;
  z-index: var(--z-case); overflow-y: auto`; hidden (`hidden`
  attribute) until opened.
- **Contents:**
  1. `div.case__bg` — fixed full layer, background `var(--secondary)`
     (observed: the fullscreen background uses `--secondary`).
  2. `div.case__media` — the morph target: `position: fixed; inset: 0`
     during the flip, then `position: relative; height: 100svh` once
     settled; holds the tile's recipe class and a centered
     `button.play` (Components → Play button).
  3. `div.case__body.subgrid` — color `var(--primary)`, padding
     `var(--spacing-5) var(--grid-margin)`: caption tags (1 / -1),
     `h2#case-title.font-title-1` (client line, 1 / span 8),
     `p.font-text-1` subtitle (1 / span 7), two paragraphs
     `case.body1`, `case.body2` (columns 4 / span 7), and a credits
     `dl` (caption labels, small-text values) at 1 / span 3.
  4. `button.case__back` — fixed `top: var(--spacing-2); left:
     var(--grid-margin)`, copy `case.back`, role Caption, `ding-arrow`
     rotated 180°, color `#FFFFFF` with `mix-blend-mode: difference`.
- **Motion:** "Card flip" open and close.
- **Responsive:** body columns collapse to 1 / -1 at ≤500.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <svg class="sprite" aria-hidden="true" focusable="false" width="0" height="0"><!-- <symbol>s from Iconography --></svg>
  <header id="site-header" class="site-header is-on-reel">
    <div class="site-header__inner subgrid">
      <a class="brand" href="#top"></a>
      <nav class="nav" aria-label="Primary">
        <ul class="nav__list">
          <li><a class="nav__link" href="#work" data-ding="folder"></a></li>
          <li><a class="nav__link" href="#about" data-ding="incognito"></a></li>
          <li><a class="nav__link" href="#news" data-ding="newspaper"></a></li>
          <li><a class="nav__link" href="#contact" data-ding="globe"></a></li>
          <li><button class="theme-toggle" type="button" aria-pressed="false" aria-label=""><svg><use href="#ding-yinyang"/></svg></button></li>
        </ul>
      </nav>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu"></button>
    </div>
  </header>
  <div id="menu" class="menu" hidden>
    <nav aria-label="Menu">
      <ul class="menu__list"><li><a class="menu__link" href="#work" data-ding="folder"></a></li><!-- ×4 --></ul>
      <ul class="menu__secondary"><li><a href="#about"></a></li><!-- ×4 --></ul>
    </nav>
    <button class="theme-toggle theme-toggle--menu" type="button" aria-pressed="false" aria-label=""><svg><use href="#ding-yinyang"/></svg></button>
  </div>
  <main id="main">
    <section id="hero" class="hero" aria-labelledby="hero-title">
      <div class="hero__reel" id="top" aria-hidden="true">
        <div class="reel__shot reel__shot--1"></div><div class="reel__shot reel__shot--2"></div>
        <div class="reel__shot reel__shot--3"></div><div class="reel__shot reel__shot--4"></div>
      </div>
      <div class="hero__panel subgrid">
        <div class="hero__dupnav" aria-hidden="true"><span class="hero__dupbrand"></span><span class="hero__duplinks"></span></div>
        <h1 class="hero__title" id="hero-title">
          <span class="hero__line"><span class="word"></span> …</span>
          <span class="hero__line"><span class="word"></span> …</span>
          <span class="hero__line"><span class="word"></span> <span class="is-last-line"><span class="word"></span> …</span></span>
        </h1>
        <ul class="hero__tags"><li><a class="tag" href="#work"></a></li><!-- ×3 --></ul>
      </div>
      <div class="hero__logo-layer" aria-hidden="true">
        <svg class="hero__logo" viewBox="0 0 1000 214"><text x="0" y="196" textLength="1000" lengthAdjust="spacingAndGlyphs"></text></svg>
      </div>
    </section>
    <section id="work" class="work" aria-labelledby="work-title">
      <div class="work__head subgrid"><h2 id="work-title" class="work__title font-title-1"></h2><button class="view-toggle" type="button" aria-pressed="false"></button></div>
      <div class="project-grid subgrid">
        <article class="tile layout-1-0" data-recipe="tile-1">
          <a class="tile__media" href="#case" aria-hidden="true" tabindex="-1"><span class="tile__art media--tile-1"></span></a>
          <h3 class="tile__title js-stagger"><a class="tile__link" href="#case"></a></h3>
          <p class="tile__subtitle js-subtitle"></p>
          <ul class="tile__tags"><li class="js-tag"><a class="tag" href="#work"></a></li></ul>
        </article>
        <!-- ×8, layouts 1-0 … 1-7 -->
      </div>
      <div class="work__more subgrid"><a class="more-link" href="#work"><span></span><svg><use href="#ding-arrow"/></svg></a></div>
    </section>
    <section id="news" class="news" aria-labelledby="news-title">
      <div class="subgrid"><h2 id="news-title" class="news__title font-title-1"></h2></div>
      <ol class="news-list">
        <li class="news-row subgrid js-inner">
          <time class="news-row__date" datetime=""></time>
          <div class="news-row__body"><ul class="news-row__tags"><li></li></ul><h3 class="news-row__title font-title-2"><a href="#news"></a></h3><a class="news-row__source" href="#news"><svg><use href="#ding-newspaper"/></svg><span></span></a></div>
        </li><!-- ×4 -->
      </ol>
    </section>
    <section id="about" class="about" aria-label="">
      <div class="text-banner subgrid"><div class="text-banner__head"><svg><use href="#ding-sun"/></svg><h2 class="text-banner__title font-title-3"></h2></div><p class="text-banner__body font-text-1"></p></div>
      <div class="text-banner subgrid"><div class="text-banner__head"><svg><use href="#ding-stairs"/></svg><h2 class="text-banner__title font-title-3"></h2></div><div class="text-banner__copy"><p class="text-banner__body font-text-1"></p><a class="text-banner__link" href="#contact"></a></div></div>
    </section>
    <section id="contact" class="contact" aria-labelledby="contact-title">
      <div class="subgrid"><h2 id="contact-title" class="contact__title font-title-2"></h2></div>
      <article class="office subgrid" id="office-london">
        <div class="office__info"><svg><use href="#ding-globe"/></svg><h3 class="office__city"></h3><p class="office__tz font-caption"><span></span> <span data-clock data-tz="Europe/London"></span></p><p class="office__address font-text-2"></p><a class="office__mail" href="mailto:"></a></div>
        <div class="office__media media--office-1" aria-hidden="true"></div>
      </article><!-- ×3 -->
    </section>
  </main>
  <footer id="footer" class="footer">
    <div class="footer__top subgrid">
      <nav class="footer__menu" aria-label="Footer"><ul><li><a href="#about"></a></li><!-- ×4 --></ul></nav>
      <form class="newsletter" novalidate>
        <label class="newsletter__label font-caption" for="newsletter-email"></label>
        <div class="newsletter__field"><input id="newsletter-email" type="email" name="email" autocomplete="email" aria-describedby="newsletter-msg"><button class="newsletter__submit" type="submit"></button></div>
        <p class="newsletter__msg" id="newsletter-msg" aria-live="polite"></p>
      </form>
      <svg class="footer__ding" aria-hidden="true"><use href="#ding-asterisk"/></svg>
    </div>
    <div class="footer__mascot" aria-hidden="true"><svg viewBox="0 0 64 80"><use href="#ding-figure"/></svg></div>
    <div class="footer__logo-wrap"><svg class="footer__logotype" viewBox="0 0 1000 214" role="img" aria-label=""><text x="0" y="196" textLength="1000" lengthAdjust="spacingAndGlyphs"></text></svg></div>
  </footer>
  <div id="transition" class="transition" aria-hidden="true">
    <svg class="transition__logo" viewBox="0 0 1000 214"><text x="0" y="196" textLength="1000" lengthAdjust="spacingAndGlyphs"></text></svg>
    <div class="transition__row"><svg class="transition__ding"><use href="#ding-folder"/></svg><!-- ×9 --></div>
  </div>
  <div id="case" class="case" role="dialog" aria-modal="true" aria-labelledby="case-title" hidden>
    <div class="case__bg"></div>
    <div class="case__media"><button class="play" type="button" aria-label=""><svg><use href="#ding-play"/></svg></button></div>
    <div class="case__body subgrid"><ul class="case__tags"></ul><h2 id="case-title" class="font-title-1"></h2><p class="case__subtitle font-text-1"></p><div class="case__copy"><p></p><p></p></div><dl class="case__credits"></dl></div>
    <button class="case__back" type="button"><svg><use href="#ding-arrow"/></svg><span></span></button>
  </div>
  <noscript><style>.word,.js-stagger,.js-subtitle,.js-tag,.js-inner{opacity:1!important;visibility:visible!important}</style></noscript>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
  <script src="../../js/stinkstudios/script.js" defer></script>
</body>
```

---
## Components

All states use theme tokens, so each table holds for both modes.
`:focus-visible` is the same everywhere unless a row says otherwise:
`outline: 2px solid currentColor; outline-offset: 4px` (spec; the
original relies on the browser ring).

### Brand link (`a.brand`)

- **Anatomy:** plain text, copy `header.brand`, uppercase, role
  Subtitle (23px 700 → 16px ≤1023), `color: var(--header-fg)`, no
  underline.
- **Size:** line box only; hit area padded by `padding-block: 5px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--header-fg` | none | none | none |
| Hover | none | `--header-fg` | underline 1px, offset 0.08em | none | none |
| Focus-visible | none | `--header-fg` | 2px outline, offset 4px | none | none |
| Active / pressed | none | `--header-fg` | underline | none | none |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Nav link (`a.nav__link`)

- **Anatomy:** text only, role Menu text (23px 300, -0.03em), `color:
  var(--header-fg)`, `opacity: var(--nav-dim)` (0.55; original 0.4,
  raised for contrast — see Accessibility), `margin-left: 0.87em`
  between items.
- **Group dimming (observed pattern):** `.nav__list:hover .nav__link
  { opacity: var(--nav-dim) }` and `.nav__list .nav__link:hover {
  opacity: 1 }`; the same with `:focus-within` / `:focus-visible`.
- **Over the reel:** while `.site-header.is-on-reel`, links and the
  theme toggle sit at opacity 1 (spec): dimmed white over the lightest
  reel shot drops to 3.7:1 (see Accessibility).
- **Current:** the link whose section is in view gets `.is-active` and
  `aria-current="true"` (spec: set by the section observer).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--header-fg` at opacity 0.55 | none | none | `opacity var(--dur-fade) var(--ease-out)` |
| Hover | none | `--header-fg` at opacity 1 | none | none | same |
| Focus-visible | none | opacity 1 | 2px outline, offset 4px | none | same |
| Active / pressed | none | opacity 1 | none | none | same |
| Disabled / current (`.is-active`) | none | opacity 1 | underline 1px, offset 0.08em | none | same |

### Theme toggle (`button.theme-toggle`)

- **Anatomy:** `button > svg` (`use #ding-yinyang`), icon 18px wide in
  the header (32px in `#menu`), `color: var(--header-fg)`. Accessible
  name from copy `theme.toLight` when dark is active, `theme.toDark`
  when light is active; `aria-pressed="true"` in light mode.
- **Hit area:** 44 × 44px (padding around the 18px icon), `margin-left:
  0.87em`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | icon `--header-fg`, opacity 0.55 | none | none | `opacity var(--dur-fade) var(--ease-out)` |
| Hover | none | opacity 1 | none | `rotate(180deg)` (spec) | `transform var(--dur-fade) var(--ease-out)` |
| Focus-visible | none | opacity 1 | 2px outline, offset 2px | none | — |
| Active / pressed | none | opacity 1 | none | `rotate(180deg)` | — |
| Disabled / current | `.is-busy` while the overlay runs: `pointer-events: none` | opacity 1 | none | none | — |

### Menu toggle (`button.menu-toggle`)

- **Anatomy:** lowercase text `header.menu`, swapped to `header.close`
  when open; role Menu text at 23px (spec at ≤500); `aria-expanded`,
  `aria-controls="menu"`; min height 44px.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--header-fg` | none | none | none |
| Hover | none | `--header-fg` | underline 1px | none | none |
| Focus-visible | none | `--header-fg` | 2px outline, offset 4px | none | none |
| Active / pressed (`aria-expanded="true"`) | none | `--secondary`, label `header.close` | none | none | none |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Tag chip (`a.tag`)

- **Anatomy:** inline link, role Caption (`--font-mono` 14px,
  uppercase, 0.1em), `color: var(--secondary)`, `text-decoration:
  underline; text-decoration-color: var(--line);
  text-underline-offset: 0.2em; text-decoration-thickness: 1px`. No
  background, no border, no radius — it is a text link, not a pill.
- **Plain variant:** `li` inside `.news-row__tags` and `.case__tags`
  uses the same type with no underline and is not a link.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--secondary` | underline `--line` | none | `text-decoration-color var(--dur-fade) var(--ease-out)` |
| Hover | none | `--secondary` | underline `--secondary` | none | same |
| Focus-visible | none | `--secondary` | 2px outline, offset 4px | none | — |
| Active / pressed | none | `--secondary` | underline `--secondary` | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Project tile (`article.tile`)

- **Anatomy (in order):**
  1. `a.tile__media` (`aria-hidden="true"`, `tabindex="-1"`) —
     `display: block; position: relative; overflow: hidden;
     aspect-ratio` per the Work table; child `span.tile__art` absolutely
     fills it with the tile's media recipe (`media--tile-N`) and a grain
     overlay (`::after`, see Substitution plan).
  2. `h3.tile__title.js-stagger` — `margin-top: var(--spacing-2)`, role
     Subtitle (23px 700), co-clients joined by ` × `; contains the
     tile's only focusable link `a.tile__link` (inherits color, no
     underline).
  3. `p.tile__subtitle.js-subtitle` — role Text 1 (23px 300),
     `margin-top: 2px`, max 2 lines.
  4. `ul.tile__tags` — flex row, gap `var(--spacing-2)`, `margin-top:
     var(--spacing-1)`; each `li.js-tag > a.tag`.
- **Interaction:** a click anywhere on the media or title link runs
  "Card flip" (`preventDefault` on the `#case` href).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | media recipe | title/subtitle `--secondary` | none | art `scale(1)` | — |
| Hover (pointer on tile) | media recipe | subtitle underlined (1px, offset 0.08em) | none | art `scale(1.02)` (spec) | `transform 1000ms var(--ease-power3-out)` |
| Focus-visible (`a.tile__link`) | media recipe | subtitle underlined | 2px outline on the title link, offset 4px | art `scale(1.02)` | same |
| Active / pressed | media recipe | as hover | none | as hover | — |
| Disabled / current (`.is-flipping`) | media hidden (`visibility: hidden`) while its clone flies | unchanged | none | none | — |

### View toggle (`button.view-toggle`)

- **Anatomy:** pill, `border: 1px solid var(--secondary); border-radius:
  var(--radius-pill)` (10px), padding `6px var(--spacing-2) 8px`, role
  Caption, copy `work.toggleList` (grid active) / `work.toggleGrid`
  (list active), `aria-pressed="true"` in list view.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--secondary` | 1px `--secondary` | none | `color, background-color var(--dur-fade) var(--ease-out)` |
| Hover | `--secondary` | `--primary` | 1px `--secondary` | none | same |
| Focus-visible | `--secondary` | `--primary` | outline 2px `--secondary`, offset 3px | none | same |
| Active / pressed (`aria-pressed="true"`) | `--secondary` | `--primary` | 1px `--secondary` | none | same |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### News row (`li.news-row`)

- **Anatomy:** see Page Blueprint §6. Title link: no underline at rest.
- **Hover target:** the whole row is not a link; only the title link
  and the source link react.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--secondary` | top rule 1px `--line` | none | — |
| Hover (title link) | none | `--secondary` | underline 1px, offset 0.08em | none | none (instant, observed) |
| Focus-visible (title link) | none | `--secondary` | underline + 2px outline, offset 4px | none | — |
| Active / pressed | none | `--secondary` | underline | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Text banner (`div.text-banner`)

- **Anatomy:** inverted block; see Page Blueprint §7. Ding 40px tall,
  `color: var(--primary)`, `margin-bottom: var(--spacing-2)`.
- **Link (`a.text-banner__link`):** underlined, color `var(--primary)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--secondary` | `--primary` | bottom 1px `--primary` (not last) | none | — |
| Hover (link) | `--secondary` | `--primary` | underline thickness 2px | none | none |
| Focus-visible (link) | `--secondary` | `--primary` | 2px outline `--primary`, offset 4px | none | — |
| Active / pressed | `--secondary` | `--primary` | as hover | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Office card (`article.office`)

- **Anatomy:** see Page Blueprint §8. City `h3` 23px 700 underlined;
  zone caption uppercase mono with the live time; address in Tinos 27px;
  mail link Small text underlined.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--secondary` | top rule 1px `--line` | none | — |
| Hover (mail link) | none | `--secondary` | underline 2px | none | none |
| Focus-visible (mail link) | none | `--secondary` | 2px outline, offset 4px | none | — |
| Active / pressed | none | `--secondary` | underline 2px | none | — |
| Disabled / current (`:target`) | none | `--secondary` | top rule `--secondary` (spec) | none | — |

### Newsletter (`form.newsletter`)

- **Anatomy:** label (caption, copy `footer.newsLabel`,
  `margin-bottom: var(--spacing-1)`), then `div.newsletter__field`:
  `display: flex; border: 1px solid var(--primary); border-radius:
  var(--radius-pill); overflow: hidden`; `input` (flex 1, transparent,
  no border, padding `10px 14px`, role Small text, color
  `var(--primary)`, placeholder copy `footer.newsPlaceholder` in
  `var(--primary)` at opacity 0.6); `button.newsletter__submit`
  (role Button label, copy `footer.newsSubmit`, uppercase, underlined
  with `rgba(var(--primary-rgb), 0.5)`, padding `10px 14px`).
  `p.newsletter__msg` under the field (role Small text, weight 400,
  with a 12px `ding-warning` in the error state).
- **Remember:** the footer is inverted, so `--primary` is the text
  color here.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--primary` | 1px `--primary`, radius 10px | none | `background-color, color var(--dur-fade) var(--ease-out)` |
| Hover (submit) | transparent | `--primary` | submit underline `--primary` | none | same |
| Focus-visible (input) | transparent | `--primary` | field gets `outline: 2px solid var(--primary); outline-offset: 3px` via `:focus-within` | none | — |
| Active / pressed (`.is-success`) | `--primary` | `--secondary` (input + button) | 1px `--primary` | none | same |
| Disabled / current (`.is-error`) | transparent | `--primary`; message shows | 1px `--error` | none | same |

### Play button (`button.play`)

- **Anatomy:** round, `width: clamp(45px, 10vw, 80px)`, square, radius
  `var(--radius-round)`, background `rgba(0, 0, 0, 0.35)` (spec), icon
  `ding-play` 50% of the button, `fill: #FFFFFF`; centered in
  `.case__media`. Accessible name `case.play` / `case.pause`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `rgba(0, 0, 0, 0.35)` | icon `#FFFFFF` | none | `scale(1)` | `transform, opacity 0.4s var(--ease-in-out)` (observed) |
| Hover | `rgba(0, 0, 0, 0.35)` | icon `#FFFFFF` | none | `scale(1.08)` | same |
| Focus-visible | same | same | 2px outline `#FFFFFF`, offset 4px | `scale(1.08)` | same |
| Active / pressed (`.is-playing`) | same | icon hidden | none | `scale(0.9)`, `opacity: 0` | same |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Case back button (`button.case__back`)

- **Anatomy:** caption text `case.back` after a 20px `ding-arrow`
  rotated 180°; `color: #FFFFFF; mix-blend-mode: difference`; padding
  `var(--spacing-1)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#FFFFFF` (difference) | none | none | — |
| Hover | none | same | underline 1px | arrow `translateX(-4px)` | `transform var(--dur-fade) var(--ease-out)` |
| Focus-visible | none | same | 2px outline `#FFFFFF`, offset 4px | none | — |
| Active / pressed | none | same | none | arrow `translateX(-4px)` | — |
| Disabled / current | hidden during the flip | — | — | — | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js (pages router) | 12.x (inferred) | `_buildManifest.js`, `_ssgManifest.js`, `/_next/data/<buildId>/*.json` | Static export; per-route JSON payloads from Sanity |
| React / React-DOM | 18.2.0 | `framework-*.js` contains `version="18.2.0"` | — |
| GSAP + ScrollTrigger | 3.x | `gsap.timeline({paused:!0})`, `ScrollTrigger.create`, `gsap-animate-{word,stagger,subtitle,tag,inner}` hooks | Word reveal, tile stagger, card flip; global `timeScale` 0.75 from content config |
| lottie-web | bundled | `__lottie_element_*` ids, `HybridRenderer`, `threeDElements`, `animationManager` | Loader dings and the mobile hero circle; v1 misread the hybrid renderer as Three.js |
| react-player → hls.js / dash.js / flv.js | runtime CDN | FilePlayer source, `HLS_EXTENSIONS` | Hero reel as HLS segments; dash/flv loaders never used |
| Sanity | — | `cdn.sanity.io/images/…` URLs, `lqip` strings | Content and images |
| Cookiebot | — | `cc__*.js` (309 KB) | Consent banner |
| Netlify RUM, Google Tag Manager, Monotype tracking beacon | — | script tags | Telemetry only |

No CSS framework; plain CSS Modules (`Component_part__hash` names) plus
a small `:root` token block.

**Build allowances**

- MAY load GSAP 3.12.5 and ScrollTrigger 3.12.5, `defer`, in this order:
  - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`
  - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`
  Used for: word reveal, tile stagger timelines, the card flip, the
  transition loader and the logotype draw. Set
  `gsap.globalTimeline.timeScale(0.75)` once (spec reading of the
  observed config).
- If `window.gsap` is undefined after `DOMContentLoaded`, the script
  MUST run the vanilla fallbacks written in Behavior & State
  (IntersectionObserver + CSS transitions + Web Animations API). The
  page MUST render fully with every text visible, no errors.
- MUST NOT load: Three.js, lottie-web, hls.js, react-player, any
  cookie or analytics script, any smooth-scroll library, or any font
  other than the Google link above.

---

## Animations (Catalog)

All durations below are authored values. GSAP timelines run under the
global 0.75 time scale, so their wall-clock length is authored ÷ 0.75;
both are given. CSS animations are not scaled.

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `spin` | `css/8ba5003dffc9d10e__30803963.css` (`.Footer_ding`, as `Footer_spin__ABM0A`) | 7s | `linear`, infinite | always |
| `reelCycle` | build only (spec) | 16s | `linear`, infinite | page load |
| `reelDrift` | build only (spec) | 16s | `ease-in-out`, infinite alternate | page load |
| `menuIn` | build only (spec) | 400ms | `ease-out` | `#menu.is-open` |

The original has one `@keyframes` rule; everything else is transitions
or GSAP. Bodies for the build:

```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* (spec) each of four shots is visible for a quarter of the cycle */
@keyframes reelCycle {
  0%   { opacity: 0; }
  4%   { opacity: 1; }
  25%  { opacity: 1; }
  29%  { opacity: 0; }
  100% { opacity: 0; }
}

/* (spec) slow push-in standing in for camera movement */
@keyframes reelDrift {
  from { transform: scale(1.08) translate3d(-1.5%, 0, 0); }
  to   { transform: scale(1) translate3d(1.5%, 0, 0); }
}

/* (spec) */
@keyframes menuIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

Usage:

```css
.footer__ding { animation: spin var(--dur-spin) linear infinite; transform-origin: 50% 50%; }
.reel__shot { animation: reelCycle var(--dur-reel-cycle) linear infinite, reelDrift var(--dur-reel-cycle) ease-in-out infinite alternate; }
.reel__shot--1 { animation-delay: 0s, 0s; }
.reel__shot--2 { animation-delay: 4s, -4s; }
.reel__shot--3 { animation-delay: 8s, -8s; }
.reel__shot--4 { animation-delay: 12s, -12s; }
.reel__shot--1 { opacity: 1; } /* visible before the first keyframe tick */
```

**Transitions (observed unless marked):**

| Element | Property | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `.site-header` | `transform` | 200ms | linear | scroll direction |
| `.site-header::before` | `opacity` | 400ms | ease-out | `.has-bg` |
| `.nav__link`, `.theme-toggle` | `opacity` | 400ms | ease-out | hover / focus |
| `.view-toggle` | `color, background-color` | 400ms (spec; original default) | ease-out | hover |
| `.play` | `transform, opacity` | 400ms | ease-in-out | hover / play |
| `.yinyang` overlay | `background-color, color` | 400ms | linear | theme click |
| `.tile__art` | `transform` | 1000ms (spec) | power3-out curve | hover |
| `.tag` | `text-decoration-color` | 400ms (spec) | ease-out | hover |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP | Hero word reveal | `#hero .hero__title` top crosses 85% of viewport | opacity only |
| GSAP | Tile reveal (one per tile) | tile top crosses 85% of viewport | observed sequence and eases |
| GSAP | Inner fade (`.js-inner`) | element top crosses 90% | opacity only |
| GSAP | Card flip open / close | tile click / back | observed 1s power4.inOut / power4.out |
| GSAP | Transition loader | nav link click | observed in 0.75s / out 0.4s |
| GSAP | Logotype draw | `#footer` top crosses 60% | spec duration |

**Hero word reveal** (authored; ×1.333 wall clock):

| Start (ms) | Duration (ms) | Target | Property | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 100 | `.hero__title .word` | `autoAlpha` 0 → 1 | `none` | 60ms per word (spec) |
| after last word + 100 | 100 | `.hero__tags .tag` | `autoAlpha` 0 → 1 | `none` | 100ms |

With 15–17 words the statement finishes in about 1.1 s authored
(≈1.5 s wall clock).

**Tile reveal** (observed; per tile, `gsap.timeline({paused: true})`,
played once by ScrollTrigger `onEnter`):

| Start (ms) | Duration (ms) | Target | Property | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 600 (spec) | `.tile__media` | `autoAlpha` 0 → 1 | `power3.out` | — |
| 250 | 100 | `.js-stagger` | `autoAlpha` 0 → 1 | `none` | 150ms |
| 1000 | 1000 | `.js-subtitle` | `autoAlpha` 0 → 1 | `power3.out` | — |
| 1500 | 100 | `.js-tag` | `autoAlpha` 0 → 1 | `none` | 100ms |

Wall clock at 0.75: title at 333ms, subtitle 1333–2667ms, tags from
2000ms. The media fade is spec (the original's media is already
visible behind its loader).

**Inner fade:** `autoAlpha` 0 → 1, 600ms (spec), `power3.out`, once.

**Card flip open** (observed eases and duration; geometry spec):

| Start (ms) | Duration (ms) | Target | Property | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `#case` | remove `hidden`; `.case__body`, `.case__back` `autoAlpha` 0 | — | — |
| 0 | 0 | `.case__media` | set to the tile media rect: `x`, `y`, `width`, `height` from `getBoundingClientRect()` | — | — |
| 0 | 1000 | `.case__media` | rect → `x 0, y 0, width 100vw, height 100svh` | `power4.inOut` | — |
| 300 | 700 | `.case__bg` | `autoAlpha` 0 → 1 | `power4.inOut` | — |
| 1000 | 600 | `.case__body`, `.case__back` | `autoAlpha` 0 → 1 | `power3.out` | 100ms |

**Card flip close** (observed `power4.out`, 1000ms): fade body and back
button out (200ms), then `.case__media` rect → the tile's current rect
(re-measured) over 1000ms `power4.out` while `.case__bg` fades to 0 in
the last 500ms; then `hidden` back on `#case`.

**Transition loader** (observed in 750ms / out 400ms; inner steps spec):

| Start (ms) | Duration (ms) | Target | Property | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 200 | `#transition` | `autoAlpha` 0 → 1 | `power2.out` | — |
| 100 | 400 | `.transition__ding` | `opacity` 0 → 1, `scale` 0.975 → 1, `x/y` 0.1em → 0 | `power3.out` | 40ms |
| 150 | 500 | `.transition__logo` | `autoAlpha` 0 → 1 | `power3.out` | — |
| 750 | 0 | window | jump to the target section (`behavior: "instant"`) | — | — |
| 750 | 400 | `#transition` | `autoAlpha` 1 → 0 | `power2.in` | — |

Wall clock at 0.75: the jump happens at 1000ms and the overlay is gone
by about 1533ms.

**Logotype draw** (spec): `.footer__logotype text` `strokeDashoffset`
3000 → 0 over 2400ms `power2.inOut`, once.

### Page transitions

The original is multi-route: every route change shows the
`TransitionLoader` (a nine-cell row of the destination's ding, each
10vw square, scaling in from 0.975 with a stagger, plus the wordmark),
in 0.75 s and out 0.4 s, sitting at `z-index` 6 above the header (5).
It does not run on the first paint of the homepage. Card clicks use the
flip instead. The sample reproduces both as in-page effects: nav links
run "Transition loader" before jumping, tile clicks run "Card flip".

---
## Behavior & State

The script is one IIFE. Shared helpers: `qs`, `qsa`, `reduced =
matchMedia('(prefers-reduced-motion: reduce)').matches`, `hasGsap =
!!window.gsap`. Run `init()` on `DOMContentLoaded`; scripts are `defer`
so GSAP (if it loaded) is already defined.

### Boot

- **Elements:** `html`, `body`.
- **State:** `html.js` added first thing (spec); `html.light-mode` from
  storage; `html.has-gsap` when GSAP is present.
- **Events:** `DOMContentLoaded` → `init()`.
- **Pseudo-code:**
  1. `document.documentElement.classList.add('js')`.
  2. Apply stored theme (see Theme toggle) before anything paints.
  3. If `hasGsap && !reduced`: `gsap.registerPlugin(ScrollTrigger)`;
     `gsap.globalTimeline.timeScale(0.75)`; add `html.has-gsap`.
  4. Fill SVG `<text>` nodes and every copy string from the Copy deck
     (they are written in the HTML; JS fills nothing it does not own).
  5. Call, in order: `initHeader()`, `initTheme()`, `initMenu()`,
     `initReveals()`, `initTiles()`, `initViewToggle()`,
     `initTransitions()`, `initCase()`, `initNewsletter()`,
     `initClocks()`, `initLogotype()`.
- **Edge cases:** reveal CSS hides elements only under `html.js`
  (`html.js .word { opacity: 0; visibility: hidden }` etc.), so no-JS
  visitors see everything. If any init throws, catch it, log with
  `console.warn`, and add `html.reveal-all` which forces opacity 1.

### Header hide/reveal

- **Elements:** `#site-header`, `#hero .hero__reel`.
- **State:** `lastY = 0`, `ticking = false`; classes on the header:
  `.is-hidden` (`transform: translateY(-100%)`), `.has-bg` (sets
  `--header-bg-opacity: 1`), `.is-on-reel` (white text).
- **Events:** `scroll` (passive) → `requestAnimationFrame(update)`.
- **Pseudo-code:**
  1. `y = scrollY; reelBottom = reel.getBoundingClientRect().bottom`.
  2. `header.classList.toggle('is-on-reel', reelBottom > headerHeight)`.
  3. `header.classList.toggle('has-bg', reelBottom <= headerHeight)`.
  4. If `menuOpen` → remove `.is-hidden` and return.
  5. If `y > lastY + 4 && y > headerHeight` → add `.is-hidden`; if
     `y < lastY - 4` → remove `.is-hidden`.
  6. If the footer's top is above the viewport top + 1px (scrolled to
     the very end) → add `.is-hidden` (observed `isAtTheBottom`).
  7. `lastY = y`.
- **Edge cases:** keyboard focus inside the header removes
  `.is-hidden` (`focusin` listener). Under reduced motion keep the
  behavior but set the transform transition to `0ms`. Resize → re-run
  `update`.

### Theme toggle

- **Elements:** every `button.theme-toggle`, `html`.
- **State:** `theme = localStorage.getItem('stink-theme') || 'dark'`
  (spec key); `html.light-mode` present when `theme === 'light'`;
  `busy = false`.
- **Events:** click → `flip()`.
- **Pseudo-code:**
  1. If `busy` return; `busy = true`; add `.is-busy` to toggles.
  2. `from = getComputedStyle(html).getPropertyValue('--primary')`.
  3. Create `div.yinyang` (`position: fixed; inset: 0; z-index:
     var(--z-yinyang); display: grid; place-items: center;
     background-color: from; color: <old --secondary>; transition:
     background-color 400ms linear, color 400ms linear`) containing a
     145px `ding-yinyang` (`stroke: currentColor`); append to `body`.
  4. Next frame: toggle `html.light-mode`, save the theme, then set the
     overlay's `background-color` and `color` to the new `--primary` /
     `--secondary`.
  5. After 400ms + 150ms hold (spec): fade the overlay `opacity` to 0
     over 200ms, then remove it; `busy = false`.
  6. Update every toggle's `aria-pressed` and `aria-label`
     (`theme.toLight` / `theme.toDark`).
- **Edge cases:** reduced motion → skip the overlay, toggle the class
  instantly. Storage blocked → wrap in try/catch, keep in-memory.

### Phone menu

- **Elements:** `button.menu-toggle`, `#menu`, its links.
- **State:** `menuOpen = false`; `#menu[hidden]` when closed;
  `#menu.is-open`; `body.is-locked` (`overflow: hidden`).
- **Events:** toggle click → open/close; `Escape` → close; menu link
  click → close then run the link's normal handler; `resize` to
  >500px → close.
- **Pseudo-code (open):** remove `hidden`; force reflow; add
  `.is-open` (runs `menuIn`); set `aria-expanded="true"`, label
  `header.close`; add `body.is-locked`; focus the first
  `.menu__link`; trap Tab between the first link and the menu's theme
  toggle (and the menu toggle button, which stays visible above the
  menu at `z-index: calc(var(--z-menu) + 1)`).
- **Pseudo-code (close):** remove `.is-open`; after 400ms set
  `hidden`; `aria-expanded="false"`, label `header.menu`; remove
  `body.is-locked`; return focus to the toggle.
- **Edge cases:** reduced motion → no fade.

### Hero word reveal

- **Elements:** `.hero__title .word`, `.hero__tags .tag`.
- **State:** hidden via `html.js .word { opacity: 0; visibility:
  hidden }` until revealed.
- **Events:** ScrollTrigger `{ trigger: '.hero__title', start: 'top
  85%', once: true }` → play the timeline in the Catalog.
- **Fallback (no GSAP):** IntersectionObserver on the title
  (`threshold: 0`, `rootMargin: '0px 0px -15% 0px'`); on intersect add
  `.is-visible` to each word with `transition-delay: i * 80ms` (wall
  clock, already scaled) and `transition: opacity 133ms linear,
  visibility 0s`.
- **Edge cases:** reduced motion → everything visible at once. If the
  title is already in view on load (short or zoomed viewport), the
  timeline plays immediately.

### Tile reveal

- **Elements:** each `article.tile` and its `.tile__media`,
  `.js-stagger`, `.js-subtitle`, `.js-tag`.
- **State:** all start hidden under `html.js`.
- **Events:** ScrollTrigger per tile `{ start: 'top 85%', once: true,
  onEnter: () => tl.play() }`.
- **Fallback:** IntersectionObserver (`rootMargin: '0px 0px -15% 0px'`)
  adds `.is-visible`; CSS delays reproduce the wall-clock times:
  media 0ms/800ms, title 333ms/133ms, subtitle 1333ms/1333ms
  `var(--ease-power3-out)`, tags from 2000ms with 133ms steps.
- **Edge cases:** reduced motion → visible immediately. In list view
  (`.project-grid.is-list`) the reveal state is kept as is.

### Inner fade

- **Elements:** `.js-inner` (news rows, banner titles and bodies, office
  info and media, section titles).
- **Events / fallback:** as Tile reveal with `start: 'top 90%'`,
  600ms authored `power3.out`.

### View toggle

- **Elements:** `button.view-toggle`, `.project-grid`.
- **State:** `view = 'grid'`; `.project-grid.is-list`.
- **Events:** click → toggle.
- **Effect:** list view (spec, from the `/work` route): every tile
  becomes `grid-column: 1 / -1; display: grid;
  grid-template-columns: subgrid` (or a nested 12-col grid) with the
  title at 1 / span 4, subtitle at 5 / span 5, tags at 10 / -1,
  `.tile__media` hidden, a 1px `--line` top rule, padding
  `var(--spacing-2) 0`, `row-gap: 0` on the grid. Label and
  `aria-pressed` update.
- **Edge cases:** at ≤500 list view shows title and subtitle stacked,
  tags hidden.

### Transition loader

- **Elements:** header and menu `a[data-ding]`, `#transition`,
  `.transition__ding use`.
- **State:** `running = false`.
- **Events:** click on a nav link whose `href` starts with `#`.
- **Pseudo-code:**
  1. `preventDefault`; if `running` return.
  2. Set every `.transition__ding use` `href` to `#ding-` +
     `link.dataset.ding`.
  3. Play the Catalog timeline; at 750ms call
     `target.scrollIntoView({ behavior: 'instant', block: 'start' })`,
     update `history.replaceState(null, '', hash)`, move focus to the
     target section (`tabindex="-1"` on sections), then fade out.
- **Fallback (no GSAP):** Web Animations API with wall-clock times
  (authored ÷ 0.75): overlay opacity 267ms, dings (`opacity`,
  `transform`) 533ms with `delay: 133 + i * 53`, `setTimeout` 1000ms
  for the jump, then fade out 533ms.
- **Edge cases:** reduced motion → no overlay; plain instant jump with
  focus move. Clicks with a modifier key, or on the brand link, skip
  the loader.

### Card flip (case view)

- **Elements:** `.tile__media`, `.tile__link`, `#case` and children.
- **State:** `openTile = null`; `.tile.is-flipping`; `body.is-locked`
  while open.
- **Events:** click on `.tile__media` or `.tile__link` →
  `open(tile)`; `.case__back` click, `Escape` → `close()`; play button
  click → toggle `.is-playing` on `.case__media`.
- **Pseudo-code (open):**
  1. `preventDefault`. Fill `#case` from the tile: copy the
     `media--tile-N` class onto `.case__media`, client line into
     `#case-title`, subtitle, tags, and the shared `case.*` strings
     with the tile's credits.
  2. `r = tile.querySelector('.tile__media').getBoundingClientRect()`;
     add `.is-flipping` to the tile; remove `hidden` from `#case`.
  3. Run the Catalog "Card flip open" (GSAP sets `position: fixed` on
     `.case__media` with `left: r.left; top: r.top; width: r.width;
     height: r.height`, then tweens to `0, 0, innerWidth, innerHeight`).
  4. On complete: `.case__media` → `position: relative; inset: auto;
     width: 100%; height: 100svh` (clear inline styles); add
     `body.is-locked`; focus `.case__back`; set `openTile = tile`.
- **Pseudo-code (close):** scroll `#case` to 0; set `.case__media` back
  to fixed full-viewport; tween to the tile's re-measured rect
  (`power4.out`, 1000ms); fade `.case__bg`; then `hidden` on `#case`,
  remove `.is-flipping`, unlock body, focus `openTile`'s
  `.tile__link`.
- **Playing state (spec):** `.case__media.is-playing .media-art`
  runs `reelDrift` at 6s and hides the play button; a second click
  anywhere on the media pauses (`animation-play-state: paused`).
- **Fallback (no GSAP):** WAAPI on `.case__media` with keyframes
  `[{ left, top, width, height from r }, { left: 0, top: 0, width:
  '100vw', height: '100svh' }]`, 1333ms (wall clock),
  `easing: 'cubic-bezier(0.77, 0, 0.175, 1)'`, `fill: 'forwards'`.
- **Edge cases:** reduced motion → no morph: show `#case` with an
  opacity fade of 200ms. Focus trap inside `#case` while open (Tab
  cycles `.case__back` → `.play` → links in the body). Resize while
  open → nothing to do (settled media is in flow).

### Newsletter

- **Elements:** `form.newsletter`, `#newsletter-email`,
  `.newsletter__msg`.
- **State:** `.is-error`, `.is-success` on the form.
- **Events:** `submit` → validate.
- **Pseudo-code:**
  1. `preventDefault`.
  2. `ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())`.
  3. Not ok → add `.is-error`, `aria-invalid="true"` on the input,
     message `footer.newsError` with the warning ding, keep focus in
     the input.
  4. Ok → remove error, add `.is-success`, message
     `footer.newsSuccess`, disable input and button, clear the value.
     Nothing is sent anywhere.
  5. `input` event while `.is-error` → remove the error state.
- **Edge cases:** no-JS → the form has `action="#footer"` and the
  browser's own `type="email"` validation still works.

### Office clocks

- **Elements:** `[data-clock][data-tz]`.
- **Pseudo-code:** every 30 s (and once at load) set `textContent` to
  `new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute:
  '2-digit', timeZone: el.dataset.tz }).format(new Date())`; wrap in
  try/catch and leave the static `--:--` if the zone is unsupported.
- **Edge cases:** pause the interval when `document.hidden`.

### Logotype draw

- **Elements:** `.footer__logotype text`.
- **State:** `html.js .footer__logotype text { stroke-dashoffset: 3000 }`.
- **Events:** ScrollTrigger `{ trigger: '#footer', start: 'top 60%',
  once: true }` → tween `strokeDashoffset` to 0 (Catalog).
- **Fallback:** IntersectionObserver adds `.is-drawn` which transitions
  `stroke-dashoffset` to 0 over 2400ms `ease-in-out`.
- **Edge cases:** reduced motion → `stroke-dashoffset: 0` from the
  start. Browsers that ignore dashes on `<text>` simply show the
  outline.

---

## Assets

Inventory from the dump, trimmed to what informs the build. Content
media lives on the original's image CDN and video host and is not in
the dump.

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | None. `models/` is empty; no 3D library is used (see the v1 correction in Overview). |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Helvetica | 300, 400, 700 | system | `--sans-serif: "Helvetica", sans-serif` | no |
| Times New Roman | 400 | system | `--serif: "Times New Roman", serif` | no |
| Courier New | 400, 700 | system | `"Courier New", Courier, monospace` | no |
| Inter Tight (build) | 300, 400, 700 | woff2 via Google Fonts | link in Typography | no |
| Tinos (build) | 400, 400 italic | woff2 via Google Fonts | link in Typography | no |
| Courier Prime (build) | 400, 700 | woff2 via Google Fonts | link in Typography | no |

The only font-related file in the dump is a 882 B Monotype tracking
script; no font files.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/favicon-16x16__c15c602d.png` | PNG | 16×16 | small | self | favicon |
| `images/favicon-32x32__3033b82e.png` | PNG | 32×32 | small | self | favicon |
| `images/favicon-96x96__805051b1.png` | PNG | 96×96 | small | self | favicon |
| `images/favicon__503c2d60.ico` | ICO | 32×32 | small | self | favicon |
| `images/apple-icon-*.png` (9 files) | PNG | 57–180 | small | self | home-screen icons |
| `images/android-icon-192x192__58b4ddff.png` | PNG | 192×192 | small | self | home-screen icon |
| (CDN) office reel GIFs ×3 | GIF | 500×281 | 2.8–3.5 MB | image CDN | looping office clips on Contact |
| (CDN) leadership portrait | JPEG | 1000×1500 | 786 KB | image CDN | Contact page |
| (CDN) share image | JPEG | 1200×628 | 604 KB | image CDN | OG / social card |

### SVGs & icons

- Inline in the homepage DOM: two yin-yang toggles (viewBox
  `0 0 605.08 605.08`), the loader wordmark, a 776×605 Lottie SVG
  (`__lottie_element_11`), bell and megaphone `<symbol>` sprites and a
  small accent ding (`0 0 40.707 39.094`).
- `svgs/` is empty; about 133 dings ship as JS modules
  (`src/assets/svg/dings/*.svg`) and are inlined or used as `<img>`.
- The build replaces all of them with the 12 symbols in Iconography.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/media/{0..5}__*.ts` | HLS segments (~21 MB) | homepage showreel, muted, looping, `playsinline` |
| (video host) contact reel | HLS, 1920×1080, 5.42 s | one office's loop |
| (CDN) project thumbnails with `source: "video"` | HLS / MP4 | autoplay, loop, muted |
| — | audio | none observed |

### Substitution plan for the build

Every recipe is CSS only. Grain overlay shared by all media
(`.tile__art::after`, `.reel__shot::after`, `.office__media::after`,
`.case__media::after`), spec:

```css
.media-grain::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  opacity: 0.18; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Homepage HLS showreel | four crossfading CSS shots (`.reel__shot--1..4`) on `--reel-base`, container opacity 0.85, `reelCycle` + `reelDrift` | shot 1 `radial-gradient(60% 50% at 70% 35%, #4F7CAC 0%, rgba(79, 124, 172, 0) 70%), linear-gradient(160deg, #1F3A5F 0%, #14161A 75%)`; shot 2 `radial-gradient(45% 55% at 30% 60%, #E8C9A0 0%, rgba(232, 201, 160, 0) 70%), linear-gradient(200deg, #B5583A 0%, #14161A 80%)`; shot 3 `linear-gradient(180deg, #14161A 0%, #4F7CAC 55%, #C0D6DF 100%)`; shot 4 `radial-gradient(50% 50% at 50% 50%, #D9A5B3 0%, rgba(217, 165, 179, 0) 65%), linear-gradient(135deg, #4A2C40 0%, #14161A 85%)` |
| Hero wordmark (lottie + SVG logotype) | SVG `<text>` with `textLength="1000"` | Inter Tight 700, `font-size: 250px` in a `0 0 1000 214` viewBox, `y="196"`, fill `#FFFFFF`, `mix-blend-mode: difference` on the layer |
| Footer stroked logotype | same `<text>`, outlined | `fill: none; stroke: currentColor; stroke-width: 2.5; stroke-dasharray: 3000` |
| Tile 1 (night train) | `.media--tile-1` | `radial-gradient(40% 30% at 65% 30%, #C0D6DF 0%, rgba(192, 214, 223, 0) 70%), linear-gradient(170deg, #1F3A5F 0%, #4F7CAC 60%, #14161A 100%)` |
| Tile 2 (headphones) | `.media--tile-2` | `radial-gradient(circle at 50% 55%, #D9A5B3 0 18%, #4A2C40 19% 30%, rgba(74, 44, 64, 0) 31%), linear-gradient(135deg, #4A2C40 0%, #14161A 100%)` |
| Tile 3 (cereal) | `.media--tile-3` | `repeating-linear-gradient(90deg, rgba(232, 201, 160, 0.25) 0 2px, rgba(0, 0, 0, 0) 2px 24px), linear-gradient(180deg, #E8C9A0 0%, #B5583A 100%)` |
| Tile 4 (sneaker) | `.media--tile-4` | `linear-gradient(115deg, #14161A 0 45%, #C7D66D 45% 52%, #14161A 52% 100%)` |
| Tile 5 (city app) | `.media--tile-5` | `repeating-linear-gradient(0deg, rgba(192, 214, 223, 0.35) 0 1px, rgba(0, 0, 0, 0) 1px 32px), repeating-linear-gradient(90deg, rgba(192, 214, 223, 0.35) 0 1px, rgba(0, 0, 0, 0) 1px 32px), #1F3A5F` |
| Tile 6 (gin) | `.media--tile-6` | `radial-gradient(30% 40% at 50% 65%, #C7D66D 0%, rgba(199, 214, 109, 0) 70%), linear-gradient(180deg, #C0D6DF 0%, #3E5641 60%, #14161A 100%)` |
| Tile 7 (letters) | `.media--tile-7` | `linear-gradient(135deg, #E8C9A0 0 50%, #D9A5B3 50% 100%)` with a centered `::before` 30% × 20% `#14161A` rectangle at `rotate(-8deg)` |
| Tile 8 (recipes) | `.media--tile-8` | `radial-gradient(circle at 50% 50%, #14161A 0 8%, #B5583A 8.5% 12%, #14161A 12.5% 40%, rgba(20, 22, 26, 0) 41%), linear-gradient(160deg, #B5583A 0%, #4A2C40 100%)` |
| Office loop GIFs ×3 | `.media--office-1..3` | 1: `linear-gradient(180deg, #E8C9A0 0%, #B5583A 100%)`; 2: `linear-gradient(180deg, #C0D6DF 0%, #3E5641 100%)`; 3: `linear-gradient(180deg, #D9A5B3 0%, #4A2C40 100%)`; each with `reelDrift` at 12s while in view (spec) |
| Lottie loader ding | `ding-*` symbols, stroke 6 | see Iconography |
| Suited mascot | `ding-figure` | generic pictogram, 100px max |
| Favicon set | inline SVG data URI | `<link rel="icon" href="data:image/svg+xml,…">` drawing `ding-yinyang` in `#FFFFFF` on a `#000000` circle |
| Leadership portrait, share image | not used | — |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Opacity is the only property GSAP reveals animate; nothing slides
  up. `power3.out` for content fades, `power4.inOut` / `power4.out` for
  the flip, `none` for word and tag steps, `linear` for the header and
  theme, `ease-out` for hovers.
- Durations: 200ms (`--dur-header`), 400ms (`--dur-fade`,
  `--dur-theme`, `--dur-page-out`), 750ms (`--dur-page-in`), 1000ms
  (`--dur-flip`), 7s (`--dur-spin`). GSAP timelines run at 0.75×.
- Slow is correct: the reveal of a single tile takes over two seconds
  of wall-clock time. Do not speed it up.

### Specific behaviors

- **Link hover:** underline appears instantly (no animation) on titles,
  subtitles and footer links; nav links change opacity 0.55 → 1 over
  400ms ease-out; siblings dim while one is hovered.
- **Tag hover:** underline color `--line` → `--secondary`, 400ms.
- **Tile hover:** subtitle underline; media art scales 1 → 1.02 over
  1000ms (spec) — subtle, never a lift or shadow.
- **Button press:** no scale on text buttons; the view toggle inverts
  fill and text.
- **Scroll reveal:** opacity only, `start: top 85%` (tiles, hero) or
  `top 90%` (inner), once.
- **Header:** slides out upward on scroll down (200ms linear), returns
  on scroll up; its background fades in (400ms ease-out) once past the
  reel.
- **Theme flip:** full-screen color wipe-in-place with a centered
  yin-yang, 400ms linear.
- **Footer ding:** one full turn per 7s, forever.
- **Cursor:** default system cursor; no custom cursor.

### Reduced motion

The original does not handle `prefers-reduced-motion`. The build MUST:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .reel__shot { animation: none !important; opacity: 0; }
  .reel__shot--1 { opacity: 1; }
  .footer__ding { animation: none !important; }
  html.js .word, html.js .js-stagger, html.js .js-subtitle,
  html.js .js-tag, html.js .js-inner, html.js .tile__media { opacity: 1 !important; visibility: visible !important; }
  .footer__logotype text { stroke-dashoffset: 0 !important; }
}
```

and in JS, when `reduced` is true: skip GSAP setup, the theme overlay,
the transition loader and the flip morph (case view fades 200ms), and
show every reveal target at once.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default (≥1024px) | 20px | 12 | as specified |
| Tablet | `(max-width: 1023px)` | 20px | 12 | subtitle 16px; hero title full width; news date hidden; banners stack; office info 1/5 + media 7/-1 |
| Footer reshape | `(max-width: 640px)` | 20px | 12 | footer menu 1/span 4, newsletter 5/span 6 |
| Footer stack | `(max-width: 560px)` | 20px | 12 | newsletter 1/-1 under the menu |
| Phone | `(max-width: 500px)` | 20px | 4 | titles 23px, text 16px, nav → `#menu`, tiles full width, section gap 60px, footer bottom padding 0 |
| Small phone | `(max-width: 360px)` | 20px | 4 | caption 12px; hero tags wrap to two lines |

Per section:

- **Header:** ≤500 shows brand (16px, uppercase) + `menu` button only.
- **Hero:** the wordmark keeps filling the width at every size (SVG
  scales). ≤500: panel padding-top `--spacing-5`; dupnav hidden; title
  `font-size: clamp(28px, 8.4vw, 40px)` (spec, overrides
  `--fs-hero`); panel padding-bottom `calc(var(--spacing-4) + 22vw)`.
- **Work:** ≤500 tiles `1 / -1`, media 4 / 5, row gap 60px; view toggle
  under the heading.
- **News:** ≤1023 date hidden; title role drops to 23px at ≤500.
- **About:** ≤1023 stacked; ≤500 banner padding `--spacing-4` top and
  bottom kept, body 16px.
- **Contact:** ≤500 info then media, full width; address 27px stays
  (observed fixed size) but `overflow-wrap: anywhere`.
- **Footer:** ≤500 `min-height: 100svh`, menu then newsletter then
  ding row; ding moves to `grid-row: 1; grid-column: 4; justify-self:
  end`; mascot 64px.
- **Case view:** body 1 / -1 at ≤500; back button stays top-left.

**320px rule:** at 320px wide nothing may scroll horizontally. Long
words in titles use `overflow-wrap: anywhere`; the hero `.is-last-line`
phrase is ≤ 16 characters so its nowrap fits at 28px; the SVG
wordmarks are `width: 100%`; the transition row uses `100vw / 10`
cells (9 cells = 90vw). `html, body { overflow-x: clip }` is set as a
safety net, not as the fix.

**Touch:** hover-only effects have static equivalents: tile subtitles
show their underline on `:focus-visible` and on `@media (hover: none)`
they are always underlined (spec); nav links are not dimmed on
`(hover: none)` (opacity 1); tag underlines stay `--line`. All hit
areas ≥ 44 × 44px (menu toggle, theme toggle, play, back, submit).

---
## Content & Voice

- **Tone:** confident, restrained, dry; a little wink in names and
  icons (the studio calls its pictograms dings and gives them odd
  subjects). Never salesy, no exclamation marks.
- **Sentence length:** short declaratives; the hero statement is three
  short lines of 4–6 words each; subtitles are one clause of 5–9 words.
- **Capitalization:** sentence case for headings and subtitles; nav
  labels capitalized single words; utility buttons lowercase (`menu`,
  `close`, `submit`, `back to projects`); tags uppercase via CSS;
  header brand uppercase via CSS.
- **Punctuation:** periods end the hero lines; ` × ` (U+00D7 with
  spaces) joins co-clients; no Oxford-comma rule.
- **CTA vocabulary:** single verbs or verb + noun, lowercase where they
  are utilities: view list, view grid, all projects, back to projects,
  submit, see open roles.
- **Paraphrase only:** the original's hero claims a global studio that
  handles everything from concept to production internally. The build
  says something different in the same shape (see `hero.*`).

### Copy deck for the build

All strings are original to this spec. Client, project, publication
and address names are fictional; mail addresses use `studio.example`.
In addresses, ` / ` marks a `<br>`. Character counts include spaces.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `skip.label` | `a.skip-link` | Skip to content | 15 |
| `brand.name` | footer logotype `aria-label`, `<title>` | Stink Studios | 13 |
| `brand.wordmark` | hero, footer and loader `<text>` | STINK | 5 |
| `header.brand` | `a.brand` (uppercased by CSS) | Stink studios | 13 |
| `header.menu` | `button.menu-toggle` closed | menu | 4 |
| `header.close` | `button.menu-toggle` open | close | 5 |
| `nav.work` | nav, menu | Work | 4 |
| `nav.about` | nav, menu | About | 5 |
| `nav.news` | nav, menu | News | 4 |
| `nav.contact` | nav, menu | Contact | 7 |
| `theme.toLight` | theme toggle label (dark active) | Switch to light mode | 20 |
| `theme.toDark` | theme toggle label (light active) | Switch to dark mode | 19 |
| `menu.careers` | `#menu .menu__secondary` | Careers | 7 |
| `menu.privacy` | `#menu .menu__secondary` | Privacy | 7 |
| `menu.impact` | `#menu .menu__secondary` | Impact report | 13 |
| `menu.values` | `#menu .menu__secondary` | Values | 6 |
| `hero.line1` | `.hero__title` line 1 | We make brands that move. | 25 |
| `hero.line2` | `.hero__title` line 2 | Ideas, film, code and craft, | 28 |
| `hero.line3` | `.hero__title` line 3 (`very large roof.` is `.is-last-line`) | all under one very large roof. | 30 |
| `tag.campaigns` | hero tag 1, tile tags | Campaigns | 9 |
| `tag.digital` | hero tag 2, tile tags | Digital | 7 |
| `tag.identity` | hero tag 3, tile tags | Identity | 8 |
| `tag.film` | tile tags | Film | 4 |
| `work.title` | `#work-title` | Selected work | 13 |
| `work.toggleList` | view toggle in grid view | View list | 9 |
| `work.toggleGrid` | view toggle in list view | View grid | 9 |
| `work.more` | `.more-link` | All projects | 12 |
| `p1.title` | tile 1 client line | Harbor Line × Lumen Rail | 24 |
| `p1.subtitle` | tile 1 subtitle | A night train that sells its own sunrise | 40 |
| `p1.tags` | tile 1 tags | Campaigns, Film | 15 |
| `p2.title` | tile 2 | Okto Audio | 10 |
| `p2.subtitle` | tile 2 | Headphones tuned by a choir of strangers | 40 |
| `p2.tags` | tile 2 | Digital | 7 |
| `p3.title` | tile 3 | Field Day Oats | 14 |
| `p3.subtitle` | tile 3 | A breakfast cereal with its own weather report | 46 |
| `p3.tags` | tile 3 | Identity, Campaigns | 19 |
| `p4.title` | tile 4 | Marrow Running Co. | 18 |
| `p4.subtitle` | tile 4 | A racing shoe launched at walking pace | 38 |
| `p4.tags` | tile 4 | Campaigns | 9 |
| `p5.title` | tile 5 | Civic Kite | 10 |
| `p5.subtitle` | tile 5 | A city app that hands the map back to residents | 47 |
| `p5.tags` | tile 5 | Digital, Identity | 17 |
| `p6.title` | tile 6 | Saltworks Gin × Tidepool | 24 |
| `p6.subtitle` | tile 6 | Bottling a coastline for one summer only | 40 |
| `p6.tags` | tile 6 | Identity | 8 |
| `p7.title` | tile 7 | Paperplane Post | 15 |
| `p7.subtitle` | tile 7 | Letters that travel slower on purpose | 37 |
| `p7.tags` | tile 7 | Digital, Film | 13 |
| `p8.title` | tile 8 | Gramophone Kitchen | 18 |
| `p8.subtitle` | tile 8 | Recipes that play out like albums | 33 |
| `p8.tags` | tile 8 | Film | 4 |
| `news.title` | `#news-title` | News | 4 |
| `n1.date` | row 1 `time` (`datetime="2026-11-24"`) | 24 Nov 2026 | 11 |
| `n1.tags` | row 1 tags | Awards | 6 |
| `n1.title` | row 1 title | Three shortlist nods for a train that sells sunrises | 52 |
| `n1.source` | row 1 source | Motion Ledger | 13 |
| `n2.date` | row 2 (`2026-10-08`) | 08 Oct 2026 | 11 |
| `n2.tags` | row 2 tags | Studio, People | 14 |
| `n2.title` | row 2 title | Our Buenos Aires floor gets a new sound team | 44 |
| `n2.source` | row 2 source | Studio journal | 14 |
| `n3.date` | row 3 (`2026-09-15`) | 15 Sep 2026 | 11 |
| `n3.tags` | row 3 tags | Work | 4 |
| `n3.title` | row 3 title | Civic Kite lands in four more cities | 36 |
| `n3.source` | row 3 source | Interface Weekly | 16 |
| `n4.date` | row 4 (`2026-07-02`) | 02 Jul 2026 | 11 |
| `n4.tags` | row 4 tags | Talks | 5 |
| `n4.title` | row 4 title | Notes from a talk on making less, slower | 40 |
| `n4.source` | row 4 source | Craft & Code | 12 |
| `about.label` | `#about` `aria-label` | About the studio | 16 |
| `b1.title` | banner 1 title | Awards, quietly kept | 20 |
| `b1.body` | banner 1 body | Juries keep pointing at what we leave out. Two colors, big type and a patient grid have carried a shelf of trophies we rarely mention, mostly because the shelf is in a cupboard. | 177 |
| `b2.title` | banner 2 title | We are hiring makers | 20 |
| `b2.body` | banner 2 body | Writers, designers, engineers and producers share one floor and one list. If you like shipping the idea as much as having it, there is a desk with your name on it in one of our cities. | 184 |
| `b2.link` | banner 2 link | See open roles | 14 |
| `contact.lead` | `#contact-title` lead (cities follow as links) | Say hello in | 12 |
| `o1.city` | office 1 `h3` | London | 6 |
| `o1.tz` | office 1 zone caption | Europe / London | 15 |
| `o1.address` | office 1 address (fictional) | 4 Lantern Yard / Studio address line two | 40 |
| `o1.mail` | office 1 mail | london@studio.example | 21 |
| `o2.city` | office 2 | Buenos Aires | 12 |
| `o2.tz` | office 2 | America / Buenos Aires | 22 |
| `o2.address` | office 2 (fictional) | Pasaje Ficticio 120 / Studio address line two | 45 |
| `o2.mail` | office 2 | ba@studio.example | 17 |
| `o3.city` | office 3 | Shanghai | 8 |
| `o3.tz` | office 3 | Asia / Shanghai | 15 |
| `o3.address` | office 3 (fictional) | Unit 9, Example Lane / Studio address line two | 46 |
| `o3.mail` | office 3 | shanghai@studio.example | 23 |
| `footer.impact` | footer menu | Impact report | 13 |
| `footer.values` | footer menu | Values | 6 |
| `footer.conduct` | footer menu | Code of conduct | 15 |
| `footer.privacy` | footer menu | Privacy | 7 |
| `footer.newsLabel` | newsletter label | Get the occasional letter | 25 |
| `footer.newsPlaceholder` | input placeholder | email address | 13 |
| `footer.newsSubmit` | submit button | submit | 6 |
| `footer.newsError` | error message | That address needs another look. | 32 |
| `footer.newsSuccess` | success message | You are on the list. This sample sends nothing. | 47 |
| `case.back` | `.case__back` | back to projects | 16 |
| `case.play` | play button label | Play the film | 13 |
| `case.pause` | play button label while playing | Pause the film | 14 |
| `case.body1` | case paragraph 1 | We started with a single question and a very long whiteboard. Six weeks later the answer had a name, a sound, a typeface and a launch plan that fit on one page. | 160 |
| `case.body2` | case paragraph 2 | Everything was made in-studio: the film, the site, the type and the small print. The client says it feels inevitable. We say it took a lot of coffee. | 149 |
| `case.creditLabels` | credits `dt`s | Client / Role / Year | 20 |
| `case.creditValues` | credits `dd`s | {tile title} / Strategy, film, digital / 2026 | 45 |
| `doc.title` | `<title>` | Stink Studios — sample rebuild | 30 |
| `doc.description` | meta description | A one-page sample rebuild of a monochrome creative-studio homepage: two-color theme, showreel hero, uneven project grid. | 120 |

---

## Information Architecture

Routes observed in the dump: `/` (home: hero, project grid, news,
awards teaser, footer), `/work` (filters, search, grid/list toggle),
`/work/[project]` (case study), `/about` (reel, disciplines, people,
awards), `/news` and `/news/[article]`, `/contact` (city links, office
cards), `/careers` and `/job/[id]` (application form), `/wechat`,
`/privacy-policy`, `/404`. Each route has a static JSON data file.

The sample is the homepage only. Mapping:

| Original target | Sample behavior |
| --- | --- |
| `/work`, tag links | `#work` (tags and "all projects" jump there) |
| `/work/[project]` | `#case` overlay via the card flip |
| `/about` | `#about` banners |
| `/news`, articles | `#news` rows (links point to `#news`) |
| `/contact` | `#contact` |
| `/careers` | banner 2 link → `#contact` |
| Footer policy links, impact report, values | `#footer` (no-op anchors, spec) |

No link may point to the original domain or any external site.

---

## Accessibility

**Color contrast** (computed, WCAG 2.x):

| Pairing | Where | Ratio | Result |
| --- | --- | --- | --- |
| `#FFFFFF` on `#000000` | all dark-mode text; light-mode footer and banners | 21.00:1 | AAA |
| `#000000` on `#FFFFFF` | all light-mode text; dark-mode footer and banners | 21.00:1 | AAA |
| nav at 0.55: `#8C8C8C` on `#000000` | dark mode, past the reel | 6.25:1 | AA |
| nav at 0.55: `#737373` on `#FFFFFF` | light mode, past the reel | 4.74:1 | AA |
| original nav at 0.4: `#666666` on `#000000` / `#999999` on `#FFFFFF` | not used | 3.66:1 / 2.85:1 | fails — why `--nav-dim` is 0.55 |
| `#FFFFFF` on darkest-to-lightest reel top (shot under 0.85 opacity and 0.55 scrim: `#1C1118` … `#594D3D`) | header on reel, opacity 1 | 18.38:1 … 8.01:1 | AAA |
| dimmed white on the lightest reel top | not used | 3.70:1 | fails — why links are not dimmed on the reel |
| placeholder at 0.6: `#666666` on `#FFFFFF` | dark-mode footer | 5.74:1 | AA |
| placeholder at 0.6: `#999999` on `#000000` | light-mode footer | 7.37:1 | AA |
| `--line` underline `#808080` on `#000000` / `#7F7F7F` on `#FFFFFF` | tag underline, rules (non-text) | 5.32:1 / 4.00:1 | ≥3:1 |
| `#FA0000` border on `#FFFFFF` / on `#000000` | newsletter error (non-text) | 4.15:1 / 5.06:1 | ≥3:1 |
| `#FFFFFF` play icon on `rgba(0,0,0,0.35)` over `#C0D6DF` (lightest media) | play button (non-text) | 3.52:1 | ≥3:1 |

Error text is never red: it stays `--primary` on the footer (21:1).
The hero wordmark, reel, dings and media are decorative.

- **Focus indicators:** `:focus-visible { outline: 2px solid
  currentColor; outline-offset: 4px }` on every link and button;
  `.newsletter__field:focus-within` gets the outline instead of the
  input. Never `outline: none` without this replacement. The original
  relies on browser rings (and patched Safari with a 1px outline); the
  build defines one ring everywhere.
- **Keyboard:** order is skip link → brand → nav links → theme toggle
  → hero tags → view toggle → tile title links (one per tile; media
  links are `tabindex="-1"`) → all projects → news links → banner link → city links → office mail →
  footer links → newsletter → (overlays when open). Enter on a tile
  title link opens the case view.
- **Skip link:** first element, visible on focus, targets `#main`
  (`tabindex="-1"` on `main`).
- **Menu and case view:** focus moves in on open, is trapped while
  open, returns to the opener on close; `Escape` closes both;
  `aria-expanded` on the menu toggle; `#case` is
  `role="dialog" aria-modal="true" aria-labelledby="case-title"`.
- **Landmarks:** `header` (banner) with `nav[aria-label="Primary"]`;
  `#menu` holds `nav[aria-label="Menu"]`; `main#main`; each section
  labelled by its heading (`aria-labelledby`) or `aria-label`
  (`#about` uses `about.label`); `footer` with
  `nav[aria-label="Footer"]`.
- **Headings:** one `h1` (hero statement); `h2` per section; `h3` for
  tile clients, news titles and office cities.
- **Theme toggle:** real `button`, name says what it will do
  (`theme.toLight` / `theme.toDark`), `aria-pressed` reflects light mode.
- **Forms:** the newsletter input has a visible `label` (the original
  had none and relied on the placeholder), `aria-describedby` to the
  message, `aria-invalid` on error, message region `aria-live="polite"`.
- **Motion:** see Reduced motion; the original ignores it, the build
  honors it in CSS and JS.
- **Alt text:** all media are CSS backgrounds inside `aria-hidden`
  wrappers; decorative SVGs carry `aria-hidden="true"` and
  `focusable="false"`; the footer logotype is the one SVG with
  `role="img"` and an `aria-label`.
- **Live clocks:** the time spans are not live regions (they would
  chatter); they are plain text.

---

## Build Specification

### Files

- `showcase/html/stinkstudios/index.html` — links
  `../../css/stinkstudios/style.css` and `../../js/stinkstudios/script.js`
  (two levels up, exactly). Contains the sprite, all sections, all copy.
- `showcase/css/stinkstudios/style.css` — order: tokens (`:root`,
  `html.light-mode`, token media queries) → reset/base → grid utilities
  (`.subgrid`, type classes `.font-*`) → components → sections in page
  order → overlays → keyframes → responsive queries (1023, 640, 560,
  500, 360, `hover: none`) → reduced motion.
- `showcase/js/stinkstudios/script.js` — one IIFE, `'use strict'`, no
  modules, no build step; feature-detects GSAP.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Stink Studios — sample rebuild</title>
  <meta name="description" content="A one-page sample rebuild of a monochrome creative-studio homepage: two-color theme, showreel hero, uneven project grid.">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23000000'/%3E%3Cg fill='none' stroke='%23FFFFFF' stroke-width='5'%3E%3Ccircle cx='32' cy='32' r='22'/%3E%3Cpath d='M32 10a11 11 0 0 1 0 22a11 11 0 0 0 0 22'/%3E%3C/g%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Inter+Tight:wght@300;400;700&family=Tinos:ital,wght@0,400;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/stinkstudios/style.css">
  <script>try{if(localStorage.getItem('stink-theme')==='light'){document.documentElement.classList.add('light-mode')}}catch(e){}</script>
</head>
```

The inline script prevents a dark flash for light-mode visitors; the
GSAP and page scripts go at the end of `body` with `defer` (DOM
skeleton).

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at
least one `@media` query; at least one font reference; `node --check`
passes on the JS; HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines;
no `console.error` outside a `catch` block (use `console.warn`).

### Build order

1. Write `style.css` tokens exactly as in Design Tokens, then base
   styles: `body { background: var(--primary); color: var(--secondary);
   font: 300 var(--fs-text-1)/var(--lh-text) var(--font-sans);
   letter-spacing: var(--track-text) }`, link and button resets, the
   `.font-*` type classes from the Typography table.
2. Build the grid utilities (`.subgrid`) and check 12 columns at
   1440px and 4 at 400px.
3. Write the HTML skeleton from Page Blueprint → DOM skeleton with all
   copy from the Copy deck and the icon sprite.
4. Header: fixed bar, brand, dimmed nav, theme toggle, menu button;
   `.is-on-reel`, `.has-bg`, `.is-hidden` styles.
5. Hero: reel shots with `reelCycle`/`reelDrift` and the scrim, the
   black panel with dupnav, statement and tags, then the sticky SVG
   wordmark in a difference-blend layer. Verify the wordmark spans the
   content width and stays pinned at the bottom while scrolling the
   hero.
6. Work grid: eight tiles with the exact layout classes and media
   recipes; check auto-placement rows [1,2], [3], [4,5], [6], [7], [8].
7. News rows, text banners and office cards.
8. Footer: inverted panel, menu, newsletter pill and states, spinning
   ding, mascot, stroked logotype.
9. Overlays: `#menu`, `#transition`, `#case` styles (hidden states
   first).
10. JS boot, header hide/reveal, theme toggle with overlay and storage,
    phone menu with focus trap.
11. Reveals: hero words, tile timelines, inner fades — GSAP path, then
    the no-GSAP fallback (test by blocking the CDN).
12. Transition loader on nav links, card flip open/close, view toggle,
    newsletter validation, office clocks, logotype draw.
13. Responsive queries (1023, 640, 560, 500, 360, `hover: none`) and the
    320px check.
14. Reduced-motion CSS and JS branches; focus styles; run
    `node tests/run-tests.js` and walk the Acceptance Criteria.

### Do not

- Do not copy text, logos, images, video, audio, Lottie files or code
  from the original site; do not hotlink its image CDN or video host.
- Do not paraphrase the original hero statement line by line; use
  `hero.*` from the Copy deck.
- Do not draw the hero with `<canvas>`, WebGL, Three.js or a video
  element; the reel is four CSS gradient shots.
- Do not render the wordmark as a styled `<span>` sized in `vw`; use the
  SVG `<text textLength>` recipe so it fills the width exactly.
- Do not drop `mix-blend-mode: difference` on the wordmark layer or
  color the wordmark anything but `#FFFFFF`.
- Do not center the hero statement; it is left-aligned from column 1.
- Do not add any accent color to chrome (buttons, links, tags, rules);
  color appears only inside media recipes.
- Do not make media recipes grayscale; they are muted color stand-ins
  for photography (see media palette).
- Do not turn tag chips into filled or bordered pills; they are
  underlined monospace text.
- Do not translate (slide) reveal elements; reveals are opacity only.
- Do not speed up the reveal timings or remove the 0.75 time scale.
- Do not use rounded corners other than the 10px newsletter field, the
  10px view toggle and the round play button; no shadows anywhere.
- Do not set body copy below 23px or above weight 300 on desktop.
- Do not use real street addresses, phone numbers or mail domains in
  office cards; use the fictional deck entries.
- Do not add a cookie banner, analytics, smooth-scroll or custom
  cursor library.
- Do not use Archivo, Arial-only or system Helvetica as the primary
  sans; load Inter Tight.
- Do not make the footer the same color as the page; it is inverted.

---

## Acceptance Criteria

Checks are pass/fail at the stated viewport, dark mode unless said.

### Visual

- [ ] At 1440×900 `body` computes `background-color: rgb(0, 0, 0)` and `color: rgb(255, 255, 255)`; after clicking `.theme-toggle` they compute `rgb(255, 255, 255)` and `rgb(0, 0, 0)`.
- [ ] At 1440×900, before scrolling, `.hero__logo` is visible at the bottom of the viewport, its bounding box spans `x` 20px → 1420px (±2px), and its layer computes `mix-blend-mode: difference`.
- [ ] Scrolling to `scrollY = 600` keeps `.hero__logo`'s bottom edge within 20–24px of the viewport bottom (sticky).
- [ ] `.hero__reel` computes `opacity: 0.85` and contains exactly four `.reel__shot` elements with gradient backgrounds; no `canvas` or `video` element exists in the document.
- [ ] `.hero__title` computes `font-family` starting with `"Inter Tight"`, `font-weight: 300`, `text-align: start` (left), and at 1440px a font-size of 63.36px (±1px).
- [ ] `.tag` computes `font-family` starting with `"Courier Prime"`, `font-size: 14px`, `text-transform: uppercase`, `letter-spacing: 1.4px`, `text-decoration-line: underline`, and has no background or border.
- [ ] `.tile__title` computes 23px, weight 700; `.tile__subtitle` computes 23px, weight 300.
- [ ] `#footer` computes `background-color: rgb(255, 255, 255)` and `color: rgb(0, 0, 0)` in dark mode; `min-height` ≥ the viewport height.
- [ ] `.footer__ding` has a running `spin` animation of 7s linear infinite.
- [ ] `.newsletter__field` computes `border-radius: 10px` and `border: 1px solid rgb(0, 0, 0)` in dark mode.
- [ ] No element computes a `box-shadow` other than `none`.

### Structure

- [ ] The document has exactly one `h1` (`.hero__title`) and `h2`s for `#work`, `#news`, `#contact`, and both text banners.
- [ ] `main#main` contains, in order, `#hero`, `#work`, `#news`, `#about`, `#contact`; `#footer` follows `main`.
- [ ] `.project-grid` contains eight `article.tile`, with classes `layout-1-0` through `layout-1-7` in order.
- [ ] At 1440px tile 2 starts at the same `top` as tile 1 (same row) and tile 5 shares a row with tile 4; tiles 3, 6, 7 and 8 sit alone in their rows.
- [ ] Every copy string in the page matches the Copy deck; no client name from the original appears; every `mailto:` ends in `@studio.example`.
- [ ] `index.html` links `../../css/stinkstudios/style.css` and `../../js/stinkstudios/script.js`; the only external hosts referenced are `fonts.googleapis.com`, `fonts.gstatic.com` and `cdnjs.cloudflare.com`.

### Behavior

- [ ] Scrolling down 200px past the reel adds `.is-hidden` to `#site-header` (computed transform `translateY(-100%)` equivalent); scrolling up 10px removes it within 250ms.
- [ ] Past the reel `#site-header` has `.has-bg` and its `::before` computes `opacity: 1`; over the reel it has `.is-on-reel` and text `rgb(255, 255, 255)` in both themes.
- [ ] Clicking `.theme-toggle` shows a `.yinyang` overlay that is removed within 900ms, toggles `html.light-mode`, flips `aria-pressed`, and the choice survives a reload.
- [ ] When `.hero__title` enters the viewport its `.word` spans go from opacity 0 to 1 one after another, the last finishing within 2s; no word changes `transform`.
- [ ] For a tile entering the viewport, the title becomes visible before the subtitle, and the subtitle before the tags; the whole sequence lasts at least 2s of wall-clock time.
- [ ] Clicking tile 3's title link animates `.case__media` from the tile's rect to the full viewport in about 1.33s and then shows `#case-title` with tile 3's client line; `Escape` reverses the morph and returns focus to that title link.
- [ ] Clicking the `Work` nav link shows `#transition` with nine `ding-folder` glyphs, then the page is at `#work` and the overlay is hidden within 1.7s.
- [ ] Submitting the newsletter with `abc` adds `.is-error`, a red field border and `footer.newsError`; submitting `a@b.co` adds `.is-success`, inverts the field and sends no network request.
- [ ] With the GSAP CDN blocked, every heading, subtitle, tag, row and banner is visible after scrolling, and the console shows no errors.

### Responsive

- [ ] At 1023px `.news-row__date` is `display: none` and `.tile__title` computes 16px.
- [ ] At 500px `.nav` is hidden, `.menu-toggle` is visible, and every tile spans the full content width (left 20px, right viewport − 20px).
- [ ] At 500px opening the menu shows four `.menu__link` items in Tinos italic 60px, focus lands on the first, and `Escape` closes it.
- [ ] At 360px `.tag` computes `font-size: 12px`.
- [ ] At 320×640 `document.documentElement.scrollWidth` equals 320 on load, with the menu open, and with the case view open.
- [ ] Under `(hover: none)` emulation `.nav__link` computes `opacity: 1` and tile subtitles are underlined.

### Accessibility

- [ ] The first Tab press focuses `.skip-link`, which becomes visible; Enter moves focus to `main`.
- [ ] Every link and button shows a 2px `currentColor` outline with 4px offset on `:focus-visible` (2px offset on the theme toggle).
- [ ] `.nav__link` at rest computes `opacity: 0.55` past the reel and `1` over the reel.
- [ ] With `prefers-reduced-motion: reduce`, the reel shows only shot 1 and is still, `.footer__ding` does not rotate, all reveal targets are visible on load, and the theme toggle switches without an overlay.
- [ ] `#case` has `role="dialog"`, `aria-modal="true"` and `aria-labelledby="case-title"`; Tab cannot leave it while open.
- [ ] The newsletter input has a visible associated `label`, `aria-describedby="newsletter-msg"`, and `aria-invalid="true"` in the error state.
- [ ] Every decorative SVG has `aria-hidden="true"`; `.footer__logotype` has `role="img"` and `aria-label="Stink Studios"`.

---

## Sources

No URL was opened for this revision (network to the original is
blocked); it was rewritten from the repository only. URLs the v1 dump
was built from: https://www.stinkstudios.com/ and its `/work`,
`/about`, `/news`, `/contact`, `/careers` and `/privacy-policy`
routes, plus the per-route `/_next/data/<buildId>/*.json` payloads.

Repository files used:

- `websites/stinkstudios/design.md` (v1, 2026-06-20) — observations
  and dump inventory, from `tools/tmp/stinkstudios/` (manifest,
  `playwright/homepage.html`, `computed-styles.json`, six CSS files,
  JS chunks, Sanity JSON payloads, HLS segments).
- `template/design.md`, `tools/validate_design.py`,
  `tests/run-tests.js` — v2 format and test constraints.
- `showcase/html/stinkstudios/index.html`,
  `showcase/css/stinkstudios/style.css`,
  `showcase/js/stinkstudios/script.js` — the earlier sample build,
  read to list drift for the Do not section.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: full token block with
  Google Fonts substitutes, page blueprint and DOM skeleton, component
  state tables, GSAP timelines with time-scale math, behaviors with
  no-GSAP fallbacks, CSS media recipes, original copy deck, computed
  contrast, build specification and acceptance criteria. Corrected
  v1's Three.js detection (lottie-web hybrid renderer). Removed real
  addresses, person names and tracking ids.
- 2026-06-20 — Initial draft by sub-agent (read dump from
  `tools/tmp/stinkstudios/`).
