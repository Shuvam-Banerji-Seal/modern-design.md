# Garden Eight — design.md

> A structured design specification of **https://garden-eight.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/garden-eight/` (gitignored)
> **Build target:** `showcase/html/garden-eight/index.html`, `showcase/css/garden-eight/style.css`, `showcase/js/garden-eight/script.js`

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

Garden Eight is the website of a small digital design studio in Tokyo, and the site is its own loudest case study: a near-monochrome page that flips between a warm charcoal and a warm bone tone, carried almost entirely by type. A high-contrast display serif is set at poster scale — the homepage headline fills the screen in a three-row staircase — while a quiet neo-grotesk in light weights handles every label and paragraph at small sizes, so the page swings between whisper and shout. It is aimed at brands looking for a craft-driven web partner, and it proves the craft with hand-tuned motion rather than claims: words rise out of invisible masks, case-study names scroll past as giant marquees with a round video "pebble" set into them, and a WebGL field drifts behind the hero. A single brick-orange accent appears only as a small spark, never as a surface. Everything else is restraint: generous viewport-relative margins, hairline rules, one-line captions and a footer that copies the studio's email to the clipboard.

**Category:** Portfolio (studio / brand site)
**Primary surface observed:** Homepage and 404 (Playwright DOM in the v1 dump), plus API artifacts for the other routes; this spec builds the homepage.
**Tone:** quiet, confident, technical, warm; the work is the headline.
**Framework detected (if any):** Nuxt 2.4.0 (SSR) with `@nuxtjs/i18n` 1.4.1 and Vuex; three.js r133 with glslify shaders; GSAP 3.12.1 + ScrollTrigger. Most visible motion is plain CSS transitions toggled by classes.

### Signature traits (must survive any rebuild)

1. Two-tone warm monochrome: charcoal `--col-black` `#1E1F1F` and bone `--col-white` `#DBD6D0` (never pure black or white for text or surfaces), with brick orange `--col-orange` `#DC5648` used only on the small spark badge.
2. The poster-scale serif staircase: the hero `h1.site-title` is three rows ("What" / "can we" / "make next") in `--font-serif` 600 at `--fs-display` (`14.93vw`), rows overlapping to a 0.6em pitch, each row offset by an em-based `padding-left` (0.4em, 1.3em, and 1.3em before "next").
3. Mask reveals: every display word sits in an `overflow: hidden` mask and rises from `translate3d(0, 140%, 0)` to `0` over `--dur-reveal` 1400ms on `--ease-soft` `cubic-bezier(0.32, 0.94, 0.6, 1)`, staggered 50ms per word (`--stagger`).
4. Case marquees: each case title runs as an endless one-line serif marquee at `--fs-cases` with a round "pebble" thumbnail (`.thumb`, 0.53em circle with the bezel shadow `--shadow-bezel`) set into the line; hovering one row dims the others to 0.5 opacity.
5. Hairline links: every text link carries a 1px underline `.b` that grows `scaleX(0 → 1)` over 300ms `--ease-soft` from the left.
6. Viewport-relative frame: `--pad-x` 12.5vw side margins, a `--header-h` 6.25vw header with the "Garden EIGHT" wordmark at left and a stacked MENU/CLOSE label at right, and a fixed circular scroll-progress disk (`.ui-scroll`) bottom-right.
7. The top vignette `.Sd` (`inset 0 6.25vw 5vw #000000`) darkening the first 12.5vw of the hero under the header, and a slowly rotating spark badge `.ui-budge` (`rotate` keyframes) at the hero's upper right.
8. A custom "view" cursor: a dark disc with a bone arrow that scales from 0 to 1 over 300ms when the pointer is over a case or a "view" link (fine pointers only).

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (a Canvas 2D particle field, CSS gradient "pebbles" and a CSS
  gradient "video" panel).
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build". It does not include the
  three.js scene, the fox and lizard models, the AI chat route, the
  Japanese locale or any other route.

---

## Visual Language

### Color

The palette is six observed tokens declared once on `:root` in the
original (`--col-black`, `--col-white`, `--col-black2`, `--col-black3`,
`--col-gray`, `--col-orange`). Light and dark are swapped per section with
`[data-bg="white"]` / `[data-bg="black"]`; there is no dark-mode toggle.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Charcoal (dark surface, text on light) | `--col-black` | `#1E1F1F` | Default `html` background in the original; hero and about panel |
| Bone (light surface, text on dark) | `--col-white` | `#DBD6D0` | Default text color; intro and cases surfaces |
| Deep charcoal | `--col-black2` | `#1C1D1D` | `.ui-budge` disc, cursor disc, menu overlay |
| Deepest | `--col-black3` | `#141414` | Third pebble gradient stop (spec use; observed token, no active use found) |
| Gray | `--col-gray` | `#3C3C3C` | Rings, pebble gradient stop (spec use; observed token, not used as text) |
| Orange accent | `--col-orange` | `#DC5648` | Spark badge and spark separators only; never text, never a surface |
| Vignette | `--col-void` | `#000000` | Only inside `--shadow-vignette` (observed `inset 0 6.25vw 5vw #000000`) |
| Muted text on charcoal | `--text-muted-dark` | `#A39E99` | (spec) captions and meta labels on dark; 6.22:1 |
| Muted text on bone | `--text-muted-light` | `#5A5856` | (spec) captions and meta labels on light; 4.90:1 |
| Bone wash 20 % | `--bone-20` | `rgba(219, 214, 208, 0.2)` | Pebble backing plate `.thumb .b` (observed `hsla(33,13%,84%,0.2)`) |
| Bone wash 30 % | `--bone-30` | `rgba(219, 214, 208, 0.3)` | Progress-ring track, disc borders on dark (spec use) |
| Ink wash 30 % | `--ink-30` | `rgba(30, 31, 31, 0.3)` | Hairlines on bone (observed on chat borders) |
| Ink wash 10 % | `--ink-10` | `rgba(30, 31, 31, 0.1)` | Pressed fill of pills on bone (spec use; observed on code blocks) |
| Pebble 1 | `--thumb-1a` / `--thumb-1b` | `#DC5648` / `#3C3C3C` | (spec) gradient for case 1 pebble |
| Pebble 2 | `--thumb-2a` / `--thumb-2b` | `#DBD6D0` / `#8A847D` | (spec) gradient for case 2 pebble |
| Pebble 3 | `--thumb-3a` / `--thumb-3b` | `#6B655E` / `#141414` | (spec) gradient for case 3 pebble |
| Particle | `--particle` | `#DBD6D0` | (spec) canvas particles, drawn at 0.06–0.28 alpha |

Selection: on dark sections `::selection { background: #DBD6D0; color: #1E1F1F; }`; on `[data-bg="white"]` sections the inverse (observed).

Text pairs used by the build (computed with the WCAG 2.x formula):

| Foreground | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#DBD6D0` | `#1E1F1F` | 11.44:1 | all text on charcoal |
| `#1E1F1F` | `#DBD6D0` | 11.44:1 | all text on bone |
| `#DBD6D0` | `#1C1D1D` | 11.70:1 | menu overlay, cursor arrow |
| `#A39E99` | `#1E1F1F` | 6.22:1 | muted captions on charcoal |
| `#5A5856` | `#DBD6D0` | 4.90:1 | muted captions on bone |
| `#DC5648` | `#1E1F1F` | 4.30:1 | spark only (non-text, ≥3:1 for graphics) |
| `#DC5648` | `#DBD6D0` | 2.66:1 | never used (orange MUST NOT appear on bone) |

(v1 quoted "~12.8:1" for bone on charcoal; the computed value is 11.44:1.
12.76:1 is bone on `#141414`.)

### Typography

The original self-hosts two families: TWK Lausanne (200, 300, 400) for
everything functional and `gunsan` 600 (a high-contrast display serif)
for display words. The build substitutes Google Fonts (spec): **Inter**
200/300/400 for Lausanne and **Playfair Display** 600 for gunsan.

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400&family=Playfair+Display:wght@600&display=swap" rel="stylesheet">
```

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (hero staircase) | `--font-serif` | 600 | `--fs-display` `min(14.93vw, 286.66px)`; ≤640px `15.5vw` (spec) | words `1`; row pitch `0.6em` | `0` |
| Case marquee title | `--font-serif` | 600 | `--fs-cases` `min(14.93vw, 286.66px)`; ≤640px `17.916vw` | `1` inside masks; row `0.85em` tall (spec) | `0` |
| Menu links | `--font-serif` | 600 | `--fs-menu` `clamp(44px, 6.25vw, 120px)` (spec) | `1.05` | `0` |
| Intro lines | `--font-sans` | 200 | `--fs-h4` `clamp(24px, 3.125vw, 60px)` | `--lh-head` `1.2` | `-0.01em` (spec) |
| About caption (in media) | `--font-serif` | 600 | `--fs-h5` `clamp(18px, 1.666vw, 32px)` | `1.2` | `0` |
| Editor paragraph | `--font-sans` | 200 | `--fs-editor` `clamp(15px, 1.076vw, 20.66px)` | `--lh-lead` `1.6` | `normal` |
| Body / UI labels | `--font-sans` | 400 | `--fs-body` `clamp(14px, 0.972vw, 18.66px)` | `--lh-body` `1.42` | `normal` |
| Logo wordmark | `--font-sans` | 400 | `--fs-logo` `clamp(14px, 1.041vw, 20px)` | `1.42` | `normal` (second word uppercase) |
| Hero description | `--font-sans` | 200 | `--fs-logo` | `--lh-lead` `1.6` | `normal` |
| Small (footer, links) | `--font-sans` | 400 | `--fs-s` `clamp(12px, 0.833vw, 16px)` | `1.5` | `normal` |
| Extra small (meta, numbers) | `--font-sans` | 200 | `--fs-xs` `clamp(11px, 0.763vw, 14.65px)` | `1.5` | `0.04em` (spec) |

Notes:

- Observed sizes are `vw` values tuned at 1440 wide (1vw = 14.4px):
  `14.93vw` ≈ 215px, `3.125vw` = 45px, `1.666vw` = 24px, `1.076vw` =
  15.5px, `1.041vw` = 15px, `0.972vw` = 14px, `0.833vw` = 12px,
  `0.763vw` = 11px. The original pins sizes above 1920 wide; the build's
  `clamp()` maxima are the 1920 values (spec), and the minima are the
  observed mobile values (body 14px at ≤640) or (spec) floors.
- Mobile display sizes observed: `17.916vw` (home h1, portrait) and
  `14.1835vw` (other h1). The build uses `15.5vw` for the hero (spec)
  because Playfair Display is wider than gunsan and `17.916vw` overflows
  the "make next" row at 320px. Case marquees keep `17.916vw` (they
  scroll, so width does not matter).
- Landscape phones (`max-width: 844px` and landscape): hero drops to
  `11.944vw` (observed).
- Uppercase is applied with CSS only for the logo's second word
  (`.js-p`), the menu label and `--fs-xs` meta labels (observed header
  chrome is uppercase).
- No italics. No font-weight between 400 and 600 is used.
- Japanese text is out of scope for the build.

### Spacing & radius

The original has no spacing tokens: it inlines `vw` values on desktop
and switches to `px` at ≤640px. The build names them (spec names,
observed values).

- **Base unit:** `--n` = `2.083vw` (30px at 1440). Section gaps use
  multiples: `--sp-0-5` 1.042vw, `--sp-1` 2.083vw, `--sp-2` 4.167vw,
  `--sp-3` 6.25vw, `--sp-4` 8.333vw, `--sp-5` 10.417vw, `--sp-6` 12.5vw,
  `--sp-8` 16.667vw, `--sp-10` 20.833vw (observed `[data-n="N"]` ladder,
  0.5 to 10 in half steps). At ≤640px the same names become multiples
  of 10px (observed `[data-mb]` ladder in 5px steps) — see the media
  overrides in Design Tokens.
- **Page side padding:** `--pad-x` 12.5vw (desktop and tablet),
  20px at ≤640px (observed `.body` padding).
- **Header side padding:** `--gutter` 3.125vw left (logo) and
  `--gutter-r` 2.625vw right (menu label) (observed); both 20px at
  ≤640px.
- **Header height:** `--header-h` `max(60px, 6.25vw)` (observed 6.25vw,
  60px at ≤1280px).
- **Hero vertical padding:** `25vh` top and bottom; `18.75vw` top and
  `10.42vw` bottom from 641 to 1180px (observed `.site-title`).
- **Columns gap:** `.col` padding `0 2.083vw` (observed `.col-wrap`).
- **Radii:**
  - `--r-pill` `100vmax`: pills, discs, cursor, scroll disk (observed).
  - `--r-thumb` `1em`: the pebble (observed `.thumb { border-radius: 1em }`
    on a 0.53em square, so it renders as a circle).
  - `--r-bd` `2.0833vw`: pill button border `.bd` (observed).
  - `--r-panel` `6.25vw`: the about media panel at rest, animating to 0
    when revealed (spec use of the observed `[data-border-radius]`
    ladder, 0 → 6.25vw; 30px on mobile).
- **Shadows (observed):**
  - `--shadow-bezel` `inset 0 2px 2px #1E1F1F, inset 0 3px 2px #DBD6D0, inset 0 3px 3px #DBD6D0`
    (cursor disc, pebble plate, spark badge). Mobile:
    `--shadow-bezel-sm` `inset 0 1px 1px #1E1F1F, inset 0 1px 1px #DBD6D0, inset 0 2px 2px #DBD6D0`.
  - `--shadow-vignette` `inset 0 6.25vw 5vw #000000` on `.Sd`; mobile
    `inset 0 40px 32px #000000`.
  - No drop shadows anywhere.

### Iconography

The original defines a three-symbol sprite in a hidden `<svg>` at the end
of `<body>` and uses it through `<use>`: a four-point spark (`#i-start`,
`viewBox="0 0 53.84 53.72"`), an arrow (`#i-arrow`, `viewBox="0 0 100 100"`)
and a circle (`#i-circle`, `viewBox="0 0 100 100"`, `r="50"`). The only
other artwork is the studio's hand-drawn character mark (inline, `viewBox="0 0 160 90"`).
No icon library.

The build redraws the three symbols with original paths (spec):

```html
<svg class="sprite" aria-hidden="true" focusable="false">
  <symbol id="i-start" viewBox="0 0 54 54"><path d="M27 0 C29 17 37 25 54 27 C37 29 29 37 27 54 C25 37 17 29 0 27 C17 25 25 17 27 0 Z"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 100 100"><path d="M50 12 L82 46 L60 46 L60 88 L40 88 L40 46 L18 46 Z"/></symbol>
  <symbol id="i-circle" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50"/></symbol>
</svg>
```

- `#i-start` is a concave four-point star (curved sides), filled
  `currentColor`.
- `#i-arrow` points **up** at rest. Uses rotate it.
- The studio mark is replaced by an original mark (spec): a horizontal
  figure eight, two 22-unit circles side by side, stroke only:
  `<svg viewBox="0 0 160 90"><circle cx="58" cy="45" r="22"/><circle cx="102" cy="45" r="22"/></svg>`
  with `fill: none; stroke: currentColor; stroke-width: 6`.
- The `.sprite` element: `position: absolute; width: 0; height: 0; overflow: hidden`.
- Favicon (spec): inline SVG data URI, charcoal disc with an orange
  spark (see Build Specification → Head).

---

## Design Tokens

The only `:root` block in the build. Paste verbatim. `--header-h` is
re-declared as `60px` on `html` inside the `(max-width: 1280px)` query,
and the tokens listed after the block are re-declared on `html` inside
the ≤640px query; nothing else is re-declared.

```css
:root {
  /* color — observed */
  --col-black: #1E1F1F;
  --col-white: #DBD6D0;
  --col-black2: #1C1D1D;
  --col-black3: #141414;
  --col-gray: #3C3C3C;
  --col-orange: #DC5648;
  --col-void: #000000;
  /* color — spec */
  --text-muted-dark: #A39E99;
  --text-muted-light: #5A5856;
  --bone-20: rgba(219, 214, 208, 0.2);
  --bone-30: rgba(219, 214, 208, 0.3);
  --ink-30: rgba(30, 31, 31, 0.3);
  --ink-10: rgba(30, 31, 31, 0.1);
  --thumb-1a: #DC5648;
  --thumb-1b: #3C3C3C;
  --thumb-2a: #DBD6D0;
  --thumb-2b: #8A847D;
  --thumb-3a: #6B655E;
  --thumb-3b: #141414;
  --particle: #DBD6D0;

  /* type */
  --font-sans: "Inter", "Helvetica Neue", Arial, sans-serif;
  --font-serif: "Playfair Display", Georgia, "Times New Roman", serif;
  --fs-display: min(14.93vw, 286.66px);
  --fs-cases: min(14.93vw, 286.66px);
  --fs-menu: clamp(44px, 6.25vw, 120px);
  --fs-h4: clamp(24px, 3.125vw, 60px);
  --fs-h5: clamp(18px, 1.666vw, 32px);
  --fs-editor: clamp(15px, 1.076vw, 20.66px);
  --fs-logo: clamp(14px, 1.041vw, 20px);
  --fs-body: clamp(14px, 0.972vw, 18.66px);
  --fs-s: clamp(12px, 0.833vw, 16px);
  --fs-xs: clamp(11px, 0.763vw, 14.65px);
  --lh-body: 1.42;
  --lh-lead: 1.6;
  --lh-head: 1.2;
  --lh-small: 1.5;
  --row-pitch: 0.6em;

  /* space */
  --n: 2.083vw;
  --sp-0-5: 1.042vw;
  --sp-1: 2.083vw;
  --sp-2: 4.167vw;
  --sp-3: 6.25vw;
  --sp-4: 8.333vw;
  --sp-5: 10.417vw;
  --sp-6: 12.5vw;
  --sp-8: 16.667vw;
  --sp-10: 20.833vw;
  --pad-x: 12.5vw;
  --gutter: 3.125vw;
  --gutter-r: 2.625vw;
  --header-h: max(60px, 6.25vw);
  --desc-w: 25vw;

  /* sizes */
  --scroll-d: clamp(48px, 4.167vw, 72px);
  --cursor-d: clamp(72px, 6.667vw, 128px);
  --budge-d: clamp(64px, 7.778vw, 150px);
  --thumb-d: 0.53em;

  /* radius, shadow */
  --r-pill: 100vmax;
  --r-thumb: 1em;
  --r-bd: 2.0833vw;
  --r-panel: 6.25vw;
  --shadow-bezel: inset 0 2px 2px #1E1F1F, inset 0 3px 2px #DBD6D0, inset 0 3px 3px #DBD6D0;
  --shadow-bezel-sm: inset 0 1px 1px #1E1F1F, inset 0 1px 1px #DBD6D0, inset 0 2px 2px #DBD6D0;
  --shadow-vignette: inset 0 6.25vw 5vw #000000;
  --vignette-opacity: 0.6;

  /* motion */
  --ease-soft: cubic-bezier(0.32, 0.94, 0.6, 1);
  --ease-exit: cubic-bezier(0.4, 0, 0.68, 0.06);
  --ease-wipe: cubic-bezier(0.66, 0, 0.34, 1);
  --ease-linear: linear;
  --dur-flip: 100ms;
  --dur-fast: 300ms;
  --dur-exit: 400ms;
  --dur-menu: 450ms;
  --dur-label: 600ms;
  --dur-fade: 700ms;
  --dur-rule: 1200ms;
  --dur-reveal: 1400ms;
  --dur-media: 1800ms;
  --dur-budge: 24s;
  --dur-mq-1: 46s;
  --dur-mq-2: 52s;
  --dur-mq-3: 40s;
  --stagger: 50ms;

  /* layers */
  --z-canvas: 1;
  --z-page: 2;
  --z-menu: 5;
  --z-fixed: 6;
  --z-cursor: 99;
  --z-name: 100;
  --z-skip: 200;
}

/* Breakpoints (cannot be custom properties):
   1920 cap · 1366 · 1280 · 1180 · 844 landscape · 768 · 640 · 560 short */
```

Mobile overrides (observed values, written once, inside the last
`@media (max-width: 640px)` block of the stylesheet):

```css
@media (max-width: 640px) {
  html {
    --pad-x: 20px;
    --gutter: 20px;
    --gutter-r: 20px;
    --n: 10px;
    --fs-display: 15.5vw;
    --fs-cases: 17.916vw;
    --r-panel: 30px;
    --sp-0-5: 5px; --sp-1: 10px; --sp-2: 20px; --sp-3: 30px; --sp-4: 40px;
    --sp-5: 50px; --sp-6: 60px; --sp-8: 80px; --sp-10: 100px;
    --shadow-bezel: var(--shadow-bezel-sm);
    --shadow-vignette: inset 0 40px 32px #000000;
    --desc-w: calc(100vw - 40px);
  }
}
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. Text columns are bounded by
  `--pad-x` on both sides (readable width `100vw − 25vw` = 75vw on
  desktop).
- **Page shell (original):** `#__app` holds a sticky viewport `.Sc` and
  a custom scroll layer `.Sw`, a fixed WebGL canvas `#js-back` at
  `z-index: 1`, page content at `2`, fixed UI at `6`, cursor at `99`,
  wordmark at `100`. **Build (spec):** native document scroll; fixed
  `canvas#js-back` at `--z-canvas`; `main` at `--z-page`; header,
  scroll disk and menu fixed above. No custom scroll container.
- **Columns:** `.col-wrap { display: flex; margin: 0 calc(var(--n) * -1); }`
  and `.col { width: 50%; padding: 0 var(--n); }` (observed; `data-col="3"`
  gives 33.3 %, not used). At ≤768px `.col-wrap` is a column and `.col`
  is 100 % (spec).
- **Breakpoints:** desktop-first `max-width` queries, as in the original.

| Name | Query | Main changes |
| --- | --- | --- |
| Cap | `(min-width: 1920px)` | type stops growing (clamp maxima) |
| Desktop | none (base, tuned at 1440) | everything as specified |
| Laptop | `(max-width: 1280px)` | header 60px tall; pill buttons 28px tall |
| Tablet | `(max-width: 1180px)` | hero padding `18.75vw` / `10.42vw`; spark badge moves |
| Landscape phone | `(max-width: 844px) and (orientation: landscape)` | hero `11.944vw`; hero padding-top `18.75vw` |
| Small tablet | `(max-width: 768px)` | `.col-wrap` stacks; menu links left-aligned full width |
| Mobile | `(max-width: 640px)` | token overrides above; footer 2×2; cursor off; description full width |
| Short | `(max-height: 560px)` | hero padding `12vh` top and bottom (spec) |

- **Vertical rhythm:** sections stack full-bleed: `#hero` (charcoal,
  canvas visible through it) → `#intro` (bone) → `#cases` (bone) →
  `#about` (charcoal) → `footer#contact` (charcoal). Gaps inside
  sections use the `--sp-*` ladder.
- **Hero composition:** `.site-title` is a vertical flex column,
  `align-items: center`, so each row is centered and then pushed right
  by its own `padding-left`; the visual result is a staircase: "What"
  right of center, "can we" further right, "make next" wide and centered
  with a large gap before "next". Measured on ge-hero.png at 1440×1000
  (a screenshot of the earlier sample build, see Sources; used only
  because it agrees with the dump's offsets):
  "What" spans x 540–1000, "can we" 578–1140, "make next" 150–1295,
  baselines at y ≈ 460, 585, 710 (row pitch ≈ 125px ≈ 0.58em).
- **Description:** absolute, `top: calc(var(--header-h) * 0.667)`
  (60px at 1440, observed `top: 4.17vw`), `left: var(--gutter)`,
  `width: var(--desc-w)` (observed in ge-hero.png ≈ 350px wide at 1440).

---
## Page Blueprint

### 0. Skip link (`.skip`)

- **Purpose:** jump past the header to `#main`.
- **Box:** `position: fixed; top: 12px; left: var(--gutter); z-index: var(--z-skip)`; `transform: translateY(-200%)`; `:focus-visible` → `translateY(0)`.
- **Contents:** `<a class="skip" href="#main">`, `--font-sans` 400 `--fs-s`, `--col-black` on `--col-white`, padding `8px 14px`, `border-radius: var(--r-pill)`. Copy `a11y.skip`.

### 1. Background canvas (`#js-back`)

- **Purpose:** the drifting particle field behind the hero (stand-in for the original WebGL scene).
- **Box:** `canvas#js-back.js-sp`, `position: fixed; inset: 0; width: 100%; height: 100%; z-index: var(--z-canvas); pointer-events: none`; `aria-hidden="true"`. Opacity 0 while `html.is-loading-a`, then `opacity: 1` over `--dur-fade` (observed `.js-sp` behavior).
- **Contents:** drawn by JS (Behavior "Particle field").
- **Decoration:** none; the charcoal comes from `body { background: var(--col-black) }`.
- **Motion:** continuous while `#hero` intersects the viewport; paused otherwise.
- **Responsive:** 70 particles ≥1024px wide, 40 from 641–1023px, 24 at ≤640px (spec).

### 2. Header (`header.Hd`)

- **Purpose:** wordmark left, menu toggle right; floats over everything.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; height: var(--header-h); z-index: var(--z-fixed); display: flex; justify-content: space-between; align-items: center; pointer-events: none` (children `pointer-events: auto`). Transparent; color comes from `html[data-ov]`: `dark` (over charcoal) → `--col-white`; `light` (over bone) → `--col-black`; `transition: color var(--dur-flip) var(--ease-linear)` (observed 0.1s flip).
- **Contents:**
  1. `a.ui-name[href="#hero"]` — `padding: 0 var(--gutter); height: 100%; display: flex; align-items: center; z-index: var(--z-name)`; `--font-sans` 400 `--fs-logo` `--lh-body`. Text: `Garden` + `<span class="js-p">Eight</span>`, `.js-p { text-transform: uppercase; padding-left: 0.33em; }` (observed; renders "Garden EIGHT", observed in ge-hero.png). Each word is wrapped in a `.clip-y` mask for the load reveal. Copy `brand.w1`, `brand.w2`, `aria-label` `a11y.home`.
  2. `button.ui-menu` — `padding: 0 var(--gutter-r); height: 100%`; label `--font-sans` 400 `--fs-s` uppercase, `letter-spacing: 0.04em` (spec). Inside a one-line mask `.ui-menu .m` (`display: block; height: 1.42em; overflow: hidden`) sits `.y` holding two lines: `MENU` then `CLOSE`. Closed: `.y { transform: translateY(0) }` shows MENU; open: `translateY(-50%)` shows CLOSE (spec orientation; v1 records the same two-line stack, ge-hero.png shows CLOSE at rest, which this spec treats as a sample-build bug). `aria-expanded`, `aria-controls="menu"`, `aria-label` from copy `a11y.menuOpen` / `a11y.menuClose`. Copy `menu.open`, `menu.close`.
- **Decoration:** none (the vignette belongs to the hero).
- **Motion:** load reveal (`.clip-y` words rise, delay 400ms, spec); label slide `--dur-label` `--ease-soft`.
- **Responsive:** height 60px at ≤1280px; paddings 20px at ≤640px.

### 3. Menu overlay (`#menu`, `.ui-navi-wrap`)

- **Purpose:** full-screen navigation that drops from the top.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu); pointer-events: none; visibility: hidden` (closed). Open (`html.is-menu-opened`): `pointer-events: auto; visibility: visible`. Child `.ui-navi-bg`: `position: absolute; inset: 0; background: var(--col-black2); transform: translateY(-101%); transition: transform var(--dur-menu) var(--ease-soft)`; open → `translateY(0)` (observed −101 % → 0 over 0.45s).
- **Contents:**
  1. `nav.ui-navi[aria-label="Main"]` — `position: relative; height: 100%; display: flex; flex-direction: column; justify-content: center; padding: var(--header-h) var(--pad-x)`. A `ul` of six `li > a.ui-navi-a.clip-y` links, each `--font-serif` 600 `--fs-menu` `line-height: 1.05`, color `--col-white`, `display: inline-block`. Inside each: `span.t` (the moving word, with `data-d="0..5"`), and `i.b` (underline). Copy `nav.home` (`#hero`), `nav.cases` (`#cases`), `nav.about` (`#about`), `nav.archives` (`#`), `nav.contact` (`#contact`), `nav.ai` (`#`). The current item (`nav.home` at load, then whichever section is under the header) has `aria-current="true"` and its `.b` at `scaleX(1)`.
  2. `div.ui-navi-footer` — `position: absolute; left: var(--pad-x); right: var(--pad-x); bottom: var(--sp-2); display: flex; justify-content: space-between; align-items: center`. Left: `p` meta, `--fs-xs` uppercase `--text-muted-dark`, copy `menu.meta`. Right: two `.ui-btn` pills, `EN` (`aria-current="true"`, filled) and `JA` (`href="#"`, placeholder), copy `menu.en`, `menu.ja`.
- **Motion:** background drop; links cascade (`.t` from `translateY(-120%)` to `0`, `--dur-label`, delay `calc(var(--stagger) * N + 150ms)` where N = `data-d`); closing reverses with no stagger (spec).
- **Responsive:** ≤768px links left-aligned with `padding-left: var(--pad-x)`; ≤640px `--fs-menu` floor 44px keeps six links within 100svh at 640px tall (6 × 46px = 276px).

### 4. Hero (`#hero`, `section.Ph`)

- **Purpose:** the staircase headline, the description and the spark badge.
- **Box:** `position: relative; min-height: 100svh; display: flex; align-items: center; justify-content: center; overflow: hidden; background: transparent` (the canvas shows through), `color: var(--col-white)`, `data-bg="black"`.
- **Contents (DOM order):**
  1. `div.Sd` — vignette: `position: absolute; top: 0; left: -6.25vw; width: calc(100% + 12.5vw); height: 12.5vw; box-shadow: var(--shadow-vignette); pointer-events: none; opacity: 0` → `var(--vignette-opacity)` when loaded (`.fadein`, `--dur-fade`). (Observed geometry; observed final opacity 0.2, while ge-hero.png shows a near-black top band — pixels `#040505` at y=5 fading to `#1E1F1F` by y≈130 at 1440; this spec uses 0.6 (spec) so the header stays legible over the particles.) At ≤640px height 80px.
  2. `p.description` — `position: absolute; top: calc(var(--header-h) * 0.667); left: var(--gutter); width: var(--desc-w); max-width: 420px (spec)`; `--font-sans` 200 `--fs-logo` `--lh-lead`, color `--col-white`; class `.fadein`. Copy `hero.desc` (≤ 120 characters, three lines at 1440).
  3. `div.ui-budge` — the spark badge, `aria-hidden="true"`: `position: absolute; top: 11.1vw; right: 6.25vw; width: var(--budge-d); height: var(--budge-d); border-radius: var(--r-pill); background: var(--col-black2); box-shadow: var(--shadow-bezel); color: var(--col-orange)`. Inside: `svg.ring` (`viewBox="0 0 100 100"`, `circle cx=50 cy=50 r=48`, `fill: none; stroke: currentColor; stroke-width: 1.2; stroke-dasharray: 3 5`) rotating with `rotate` over `--dur-budge` linear infinite (observed `rotate` keyframes on `.ui-budge`; duration spec), and `svg.spark` (`use #i-start`) at 45 % of the disc, centered, `fill: currentColor`, static. Class `.zoomin`. (Geometry observed in ge-hero.png: dashed orange ring ≈ 112px across, centered at x 1295, y 217 at 1440×1000; the disc and bezel come from v1's `.ui-budge` notes.)
  4. `h1.site-title` — `aria-label` copy `a11y.h1`; `--font-serif` 600 `--fs-display`; `display: flex; flex-direction: column; align-items: center; width: 100%; padding: 25vh 0; margin-bottom: -3.125vw; line-height: 1; letter-spacing: 0; white-space: nowrap; color: var(--col-white)`. Three rows `span.p` (`display: flex; gap: 0.14em`), `.p + .p { margin-top: calc(var(--row-pitch) - 1em) }` (−0.4em, giving the 0.6em pitch). Rows and words (each word is `span.w > span.t[data-d]`, see Components "Mask word"):
     - row 1 `[data-str="what"]` `padding-left: 0.4em`: `hero.w1` (d=0)
     - row 2 `[data-str="canwe"]` `padding-left: 1.3em`: `hero.w2` (d=1), `hero.w3` (d=2)
     - row 3 `[data-str="makenext"]` `padding-left: 0`: `hero.w4` (d=3), then `span.w._next` with `padding-left: 1.3em` holding `hero.w5` (d=4)
     All inner words are `aria-hidden="true"` (the `h1` label carries the text).
- **Decoration:** vignette; canvas behind.
- **Motion:** `load-reveal` (words rise, 1400ms, stagger 50ms, first word after 200ms); description `.fadein`; badge `.zoomin` then `rotate` forever.
- **Responsive:** ≤1180px: `padding: 18.75vw 0 10.42vw`; badge `top: auto; bottom: var(--sp-6); right: var(--pad-x)`. Landscape ≤844px: `--fs-display: 11.944vw`. ≤640px: `--fs-display: 15.5vw`; row 2 `padding-left: 0.6em`; `._next` `padding-left: 0.5em`; description full width (`--desc-w`), `top: 72px`; badge `width: 64px; height: 64px; bottom: 96px; right: 20px`. Short screens (`max-height: 560px`): `padding: 12vh 0`.

### 5. Intro (`#intro`, `section.Pb`)

- **Purpose:** a three-line statement between hero and cases.
- **Box:** `background: var(--col-white); color: var(--col-black); data-bg="white"; padding: var(--sp-5) var(--pad-x) var(--sp-3)`; `position: relative; z-index: var(--z-page)`.
- **Contents:**
  1. `div.intro.js-iv` — centered; three `p.p.clip-y` lines, each holding one `span.t` (`data-d` 0, 1, 2), `--font-sans` 200 `--fs-h4` `--lh-head` `letter-spacing: -0.01em`, `text-align: center`. Copy `intro.l1`, `intro.l2`, `intro.l3`.
  2. `p.intro-meta.fadein` — `margin-top: var(--sp-2)`; `--fs-xs` uppercase `letter-spacing: 0.04em`, `--text-muted-light`, centered, with an orange-free `svg` spark (`use #i-start`, 0.9em, `fill: currentColor`) before the text. Copy `intro.meta`.
- **Motion:** `.clip-y` reveal on scroll (`data-shown`), lines stagger 50ms.
- **Responsive:** ≤640px lines `text-align: left` and `padding-bottom: 20px` (observed); meta left-aligned.

### 6. Cases (`#cases`, `section.pickup`)

- **Purpose:** three case studies as giant moving serif lines with pebble thumbnails, then a "view cases" link.
- **Box:** `background: var(--col-white); color: var(--col-black); data-bg="white"; padding: var(--sp-2) 0 var(--sp-5)`; `.pickup-wrap { overflow: hidden; width: 100% }`.
- **Contents:**
  1. `h2.visually-hidden` copy `cases.heading`.
  2. `ul.pickup-ul` (`display: flex; flex-direction: column`) with three `li.pickup-li > a.pickup-a[data-cursor="view"]` (`display: block; line-height: 0; text-decoration: none; color: inherit`), `aria-label` = case title + copy `a11y.caseSuffix`. Each link holds `div.mq` (Components "Case marquee") with `--mq-dur` set to `var(--dur-mq-1|2|3)` and row 2 reversed (`.mq--rev`). Each marquee repeats: pebble `.thumb.thumb--N` + title `.l` + spark separator `.sep`. Copy `case1.title`, `case2.title`, `case3.title` and `case1.meta` etc. (meta goes into a `p.pickup-meta` under each marquee: `--fs-xs` uppercase, `--text-muted-light`, `padding: 0 var(--pad-x)`, `display: flex; justify-content: space-between`, two spans: discipline left, year right).
  3. `div.hr.js-iv` — `margin: var(--sp-3) var(--pad-x) 0; height: 1px; overflow: hidden`; child `div` `height: 1px; background: currentColor; transform: scaleX(0); transform-origin: 0 50%`, shown → `scaleX(1)` over `--dur-rule` (observed `.hr`).
  4. `p.view` — `text-align: center; margin-top: var(--sp-2)`; `a.ui-link.ui-link-hn[href="#cases"][data-cursor="view"]` copy `cases.view` + `span.num` copy `cases.count` (`font-weight: 200; padding-left: 0.5em; padding-top: 1px`, observed).
- **Motion:** marquees run continuously (CSS `ge-marquee`); pebbles fade in when shown (`opacity 0 → 0.9`, `--dur-reveal`, observed); hover dims siblings (`.l` opacity 0.5 / 1, observed).
- **Responsive:** ≤640px `--fs-cases: 17.916vw`; meta row stays; hover dimming off on touch (all `.l` opacity 1).

### 7. About (`#about`, `section.Pf`)

- **Purpose:** a full-bleed media panel and the studio's short statement.
- **Box:** `background: var(--col-black); color: var(--col-white); data-bg="black"; padding: var(--sp-3) 0 var(--sp-6)`; `position: relative; z-index: var(--z-page)`.
- **Contents:**
  1. `div.Pf-body.zoomin` — `height: calc(100svh - var(--header-h)); margin: 0 var(--gutter); position: relative; overflow: hidden; border-radius: var(--r-panel)`; `role="img"` with `aria-label` copy `about.mediaAlt`. Inside, `div.media` (Components "Gradient media") and `p.Pf-caption` (`position: absolute; left: var(--sp-1); bottom: var(--sp-1); --font-serif` 600 `--fs-h5`, `--col-white`; copy `about.caption`). On show: `border-radius` animates `var(--r-panel) → 0` and `transform: scale(0.92) → scale(1)` over `--dur-reveal` `--ease-soft` (spec, built on observed `.zoomin` + radius ladder).
  2. `div.col-wrap` — `margin: var(--sp-4) var(--pad-x) 0` (inner `.col` padding `0 var(--n)`):
     - `.col` 1: `p.label` `--fs-xs` uppercase `--text-muted-dark`, copy `about.label`.
     - `.col` 2 `.editor`: `p.slidein` `--font-sans` 200 `--fs-editor` `--lh-lead`, `opacity: 0.9` when shown (observed editor paragraphs end at 0.9), copy `about.body`; then `p.slidein` with `a.ui-link.ui-link-bl[href="#about"][data-cursor="view"]` copy `about.link`.
- **Motion:** `.zoomin` panel; `.slidein` paragraphs (1em up + fade, 1400ms); gradient media drifts (`ge-drift`).
- **Responsive:** ≤768px `.col-wrap` stacks (label above paragraph); ≤640px `.Pf-body` `height: auto; aspect-ratio: 3 / 2` (observed `.a-mask` 66.67 % padding), margins 20px, radius 30px.

### 8. Footer (`footer.Sm#contact`)

- **Purpose:** mark, year, social links and the copy-email button.
- **Box:** `background: var(--col-black); color: var(--col-white); data-bg="black"; height: var(--header-h)` (observed 6.25vw); `padding: 0 var(--pad-x)`; `display: grid; grid-template-columns: 1fr auto 1fr; align-items: center`; `border-top: 1px solid var(--bone-20)` (spec).
- **Contents:**
  1. `div.Sm-left` (`display: flex; align-items: center; gap: var(--sp-1)`): `a.Sm-logo[href="#hero"]` with the eight mark (`height: 1.67vw; min-height: 24px`, observed; `aria-label` copy `a11y.top`) and `p.Sm-year` `--font-sans` 200 `--fs-s`, copy `footer.year`.
  2. `ul.Sm-sns` — centered, `display: flex; gap: var(--sp-1)`; three `a.ui-link.ui-link-sns[href="#"]` `--fs-s`, copy `social.ig`, `social.x`, `social.in`, each with `aria-label` copy `a11y.ig` / `a11y.x` / `a11y.in`.
  3. `button.Sm-mail.ui-btn-mail` — `justify-self: end`; one-line mask `.o` holding three `span.t` lines (`footer.email`, `footer.copy`, `footer.copied`); `--fs-s`; underline `.b`. See Components "Copy-email button".
- **Motion:** words `.clip-y` reveal on scroll.
- **Responsive:** ≤640px `height: auto; padding: var(--sp-3) 20px; grid-template-columns: 1fr 1fr; row-gap: 20px` → 2×2 (logo+year top-left, mail top-right, social bottom-left, empty bottom-right) (observed 2×2 restructuring; placement spec).

### 9. Scroll disk (`button.ui-scroll`)

- **Purpose:** shows reading progress; click scrolls down one screen, or to the top once the footer is visible.
- **Box:** `position: fixed; right: var(--gutter-r); bottom: var(--sp-1); width: var(--scroll-d); height: var(--scroll-d); z-index: var(--z-fixed); border-radius: var(--r-pill); color: inherit` (follows `html[data-ov]` like the header). Hidden until loaded: `transform: translate3d(calc(100% + var(--gutter-r) + 10px), 0, 0)` → `translate3d(0, 0, 0)` over `--dur-reveal` (observed off-canvas 110 % slide). Measured on ge-hero.png: a 60px ring centered at x 1380, y 940 at 1440×1000.
- **Contents:** `svg.progress` (`viewBox="0 0 124 124"`, track `circle r=60` `stroke: var(--bone-30)` on dark / `var(--ink-30)` on light, bar `circle r=60` `stroke: currentColor; stroke-width: 4; fill: none; pathLength: 1; stroke-dasharray: 1; stroke-dashoffset: 1 − progress`, rotated −90° so it starts at 12 o'clock); `span.arrow` with `svg.bg` (`use #i-circle`, `fill: currentColor`, `opacity: 0.08`, `transform: scale(0.7)` → hover `scale(1)` over 300ms) and `svg.ic` (`use #i-arrow`, 34 % of the disk, `fill: currentColor`). The arrow points down (`rotate(180deg)`) until the footer is visible, then up (`rotate(0)`) over `--dur-fade` (observed: rotates −180° when the footer enters). `aria-label` copy `a11y.scrollDown` / `a11y.scrollTop`.
- **Responsive:** ≤640px `right: 20px; bottom: 20px`, size 48px.

### 10. Custom cursor (`.ui-cursor`)

- **Purpose:** the "view" bubble that follows the pointer over cases and view links.
- **Box:** `position: fixed; left: 0; top: 0; width: var(--cursor-d); height: var(--cursor-d); margin: calc(var(--cursor-d) / -2) 0 0 calc(var(--cursor-d) / -2); z-index: var(--z-cursor); pointer-events: none`; moved with `transform: translate3d(x, y, 0)` by JS. `aria-hidden="true"`. Rendered only when `(hover: hover) and (pointer: fine)`; otherwise `display: none`.
- **Contents:** `span.bg` (`position: absolute; inset: 0; border-radius: var(--r-pill); background: var(--col-black2); box-shadow: var(--shadow-bezel)`) and `span.icon` (`svg use #i-arrow`, 36 % of the disc, `fill: var(--col-white)`, `transform: rotate(45deg)` so the arrow points up-right (spec; the original rotates its own arrow −90°, whose rest direction is not recorded)). Both `transform: scale(0)` at rest → `scale(1)` in `[data-cursor-type="view"]` over `--dur-fast`.
- **Motion:** position eased with lerp factor 0.18 per frame (spec).

### DOM skeleton

```html
<body>
  <a class="skip" href="#main"></a>
  <canvas id="js-back" class="js-sp" aria-hidden="true"></canvas>
  <header class="Hd">
    <a class="ui-name" href="#hero" aria-label="">
      <span class="clip-y"><span class="t" data-d="0">Garden</span></span><span class="js-p clip-y"><span class="t" data-d="1">Eight</span></span>
    </a>
    <button class="ui-menu" type="button" aria-expanded="false" aria-controls="menu" aria-label="">
      <span class="m"><span class="y"><span></span><span aria-hidden="true"></span></span></span>
    </button>
  </header>
  <div class="ui-navi-wrap" id="menu" inert>
    <div class="ui-navi-bg"></div>
    <nav class="ui-navi" aria-label="Main">
      <ul>
        <li><a class="ui-navi-a clip-y" href="#hero" aria-current="true"><span class="t" data-d="0"></span><i class="b" aria-hidden="true"></i></a></li>
        <!-- 5 more: #cases, #about, #, #contact, # -->
      </ul>
    </nav>
    <div class="ui-navi-footer">
      <p class="meta"></p>
      <div class="lang"><a class="ui-btn is-current" href="#" aria-current="true"></a><a class="ui-btn" href="#" lang="ja"></a></div>
    </div>
  </div>
  <main id="main">
    <section class="Ph" id="hero" data-bg="black">
      <div class="Sd fadein" aria-hidden="true"></div>
      <p class="description fadein"></p>
      <div class="ui-budge zoomin" aria-hidden="true"><svg class="ring"></svg><svg class="spark"></svg></div>
      <h1 class="site-title" aria-label="">
        <span class="p" data-str="what"><span class="w clip-y"><span class="t" data-d="0" aria-hidden="true"></span></span></span>
        <span class="p" data-str="canwe"><span class="w clip-y">…d=1…</span><span class="w clip-y">…d=2…</span></span>
        <span class="p" data-str="makenext"><span class="w clip-y">…d=3…</span><span class="w _next clip-y">…d=4…</span></span>
      </h1>
    </section>
    <section class="Pb" id="intro" data-bg="white">
      <div class="intro js-iv"><p class="p clip-y"><span class="t" data-d="0"></span></p><!-- ×3 --></div>
      <p class="intro-meta fadein js-iv"><svg></svg><span></span></p>
    </section>
    <section class="pickup" id="cases" data-bg="white" aria-labelledby="cases-h">
      <h2 class="visually-hidden" id="cases-h"></h2>
      <div class="pickup-wrap">
        <ul class="pickup-ul">
          <li class="pickup-li js-iv">
            <a class="pickup-a" href="#cases" data-cursor="view" aria-label="">
              <div class="mq" style="--mq-dur: var(--dur-mq-1)" aria-hidden="true">
                <div class="mq-anim">
                  <div class="mq-t"><span class="item"><span class="thumb thumb--1"><span class="b"></span><span class="g"></span></span><span class="l"></span><svg class="sep"></svg></span><!-- item ×3 --></div>
                  <div class="mq-t"><!-- identical copy --></div>
                </div>
              </div>
              <p class="pickup-meta"><span></span><span></span></p>
            </a>
          </li>
          <!-- li ×2 more; the second .mq also has class mq--rev -->
        </ul>
      </div>
      <div class="hr js-iv" aria-hidden="true"><div></div></div>
      <p class="view js-iv fadein"><a class="ui-link ui-link-hn" href="#cases" data-cursor="view"><span class="label"></span><span class="num"></span><i class="b" aria-hidden="true"></i></a></p>
    </section>
    <section class="Pf" id="about" data-bg="black" aria-labelledby="about-h">
      <h2 class="visually-hidden" id="about-h"></h2>
      <div class="Pf-body zoomin js-iv" role="img" aria-label="">
        <div class="media"><span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span></div>
        <p class="Pf-caption" aria-hidden="true"></p>
      </div>
      <div class="col-wrap">
        <div class="col"><p class="label slidein js-iv"></p></div>
        <div class="col editor"><p class="slidein js-iv"></p><p class="slidein js-iv"><a class="ui-link ui-link-bl" href="#about" data-cursor="view"><span class="label"></span><i class="b" aria-hidden="true"></i></a></p></div>
      </div>
    </section>
  </main>
  <footer class="Sm" id="contact" data-bg="black">
    <div class="Sm-left"><a class="Sm-logo" href="#hero" aria-label=""><svg></svg></a><p class="Sm-year"></p></div>
    <ul class="Sm-sns"><li><a class="ui-link ui-link-sns" href="#" aria-label=""></a></li><!-- ×3 --></ul>
    <button class="Sm-mail ui-btn-mail" type="button" aria-label="">
      <span class="o"><span class="t"></span><span class="t" aria-hidden="true"></span><span class="t" aria-hidden="true"></span></span><i class="b" aria-hidden="true"></i>
    </button>
    <p class="visually-hidden" role="status" aria-live="polite" id="mail-status"></p>
  </footer>
  <button class="ui-scroll" type="button" aria-label="">
    <svg class="progress" viewBox="0 0 124 124"><circle class="track" cx="62" cy="62" r="60"/><circle class="bar" cx="62" cy="62" r="60" pathLength="1"/></svg>
    <span class="arrow"><svg class="bg"><use href="#i-circle"/></svg><svg class="ic"><use href="#i-arrow"/></svg></span>
  </button>
  <div class="ui-cursor" aria-hidden="true"><span class="bg"></span><span class="icon"><svg viewBox="0 0 100 100"><use href="#i-arrow"/></svg></span></div>
  <svg class="sprite" aria-hidden="true" focusable="false"><!-- 3 symbols --></svg>
</body>
```

---

## Components

### Mask word (`.clip-y > .t`)

- **Purpose:** the reveal primitive for every display word and header word.
- **Anatomy:** outer `.clip-y` (or `.w.clip-y`) `display: inline-block; overflow: hidden; vertical-align: top; line-height: 1; padding-bottom: 0.06em` (spec padding so round glyph bottoms are not shaved; ge-hero.png shows flat-cut bowls on "can we" and "make", which this spec treats as a defect); inner `.t` `display: inline-block; transform: translate3d(0, 140%, 0); transition: transform var(--dur-reveal) var(--ease-soft); transition-delay: calc(var(--stagger) * var(--d, 0))`. JS copies `data-d` into `style="--d:N"` (or the build writes `style="--d:N"` directly; spec).
- **Shown:** ancestor `[data-shown="1"]` or `html.is-loaded` for hero/header words → `.t { transform: translate3d(0, 0, 0) }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (hidden) | none | inherit | none | `.t` `translate3d(0, 140%, 0)` | — |
| Shown | none | inherit | none | `.t` `translate3d(0, 0, 0)` | `transform 1400ms var(--ease-soft)`, delay `50ms × d` |
| Hover (inside links) | none | inherit | the link's `.b` underline grows (see Text link) | `.t` unchanged | — |
| Focus-visible (inside links) | none | inherit | link outline (see Text link) | `.t` unchanged | — |
| Reduced motion | none | inherit | none | none (always shown) | none |

### Text link (`.ui-link`, `.ui-link-hn`, `.ui-link-bl`, `.ui-link-sns`)

- **Purpose:** every inline link, with the 1px hairline underline.
- **Anatomy:** `a.ui-link { position: relative; display: inline-block; color: inherit; text-decoration: none; padding-bottom: 3px }` → `span.label` + optional `span.num` + `i.b { position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: 0 50%; transition: transform var(--dur-fast) var(--ease-soft) }` (observed).
- **Variants:** `.ui-link-hn` (`--fs-body`, number badge), `.ui-link-bl` (`--fs-body` uppercase, `letter-spacing: 0.04em`, observed "ABOUT US" uppercase), `.ui-link-sns` (`--fs-s`; hover plays the `hover` keyframes instead of scaling: the line is visible at rest, wipes out to the right and back in from the left).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `currentColor` | `.b` hidden (`scaleX(0)`); `.ui-link-sns` `.b` visible `scaleX(1)` | — | — |
| Hover | none | unchanged | `.b` `scaleX(1)`; `.ui-link-sns` `.b` runs `hover` 600ms `--ease-wipe` | — | `transform 300ms var(--ease-soft)` |
| Focus-visible | none | unchanged | `outline: 1px solid currentColor; outline-offset: 4px` and `.b` `scaleX(1)` | — | same |
| Active / pressed | none | `opacity: 0.7` | `.b` `scaleX(1)` | — | 100ms |
| Current (`aria-current`) | none | unchanged | `.b` `scaleX(1)` permanently; `pointer-events: none` for nav items (observed) | — | none |

### Menu toggle (`.ui-menu`)

- **Purpose:** opens and closes the overlay; label swaps MENU ↔ CLOSE.
- **Anatomy:** `button.ui-menu` (reset: `background: none; border: 0; color: inherit; font: inherit; cursor: pointer`) → `.m` (`height: 1.42em; overflow: hidden; display: block`) → `.y` (`display: flex; flex-direction: column; transition: transform var(--dur-label) var(--ease-soft)`) → two `span` lines.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (closed) | none | MENU, `currentColor` | none | `.y` `translateY(0)` | — |
| Hover | none | `.m::after` 1px underline grows (spec) | none | — | 300ms `--ease-soft` |
| Focus-visible | none | unchanged | `outline: 1px solid currentColor; outline-offset: 4px` | — | — |
| Active / open (`aria-expanded="true"`) | none | CLOSE, `--col-white` (overlay is dark) | none | `.y` `translateY(-50%)` | `600ms var(--ease-soft)` |
| Disabled | not used | — | — | — | — |

### Pill button (`.ui-btn`)

- **Purpose:** the language pills in the menu footer (only use in the build).
- **Anatomy:** `a.ui-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; height: 2.15rem; min-width: 4.17vw; padding: 0 1.1em; border-radius: var(--r-pill); overflow: hidden; isolation: isolate; color: var(--col-white); font: 400 var(--fs-xs)/1 var(--font-sans); text-transform: uppercase; letter-spacing: 0.04em }` with `::before` border (`inset: 0; border: 1px solid var(--bone-30); border-radius: var(--r-bd)` → effectively pill) and `::after` fill circle (`width: 100%; aspect-ratio: 1; border-radius: 50%; background: var(--col-white); transform: scale(0); z-index: -1; transition: transform var(--dur-fast) var(--ease-soft)`) (observed `.bg:after` `scale(0) → scale(2)` and color flip). Height 28px at ≤1280px (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--col-white` | 1px `--bone-30` | fill `scale(0)` | — |
| Hover | fill `--col-white` | `--col-black2` | 1px `--col-white` | fill `scale(2)` | `300ms var(--ease-soft)` |
| Focus-visible | same as hover | `--col-black2` | `outline: 1px solid var(--col-white); outline-offset: 3px` | fill `scale(2)` | same |
| Active / pressed | fill `--col-white` | `--col-black2` | — | `scale(0.97)` on the pill | 100ms |
| Current (`aria-current="true"`) | fill `--col-white` | `--col-black2` | none | fill `scale(2)`, no hover change | none |

### Case marquee (`.mq`)

- **Purpose:** one endlessly scrolling line per case.
- **Anatomy:** `.mq { font: 600 var(--fs-cases)/1 var(--font-serif); white-space: nowrap; overflow: hidden; padding: 0.06em 0 0.1em }` → `.mq-anim { display: flex; width: max-content; animation: ge-marquee var(--mq-dur) linear infinite; will-change: transform }` → two identical `.mq-t` (`display: flex; flex: none`), each with three `.item` (`display: inline-flex; align-items: center; gap: 0.12em; padding-right: 0.25em`): `.thumb` + `.l` + `svg.sep`. `.mq--rev .mq-anim { animation-direction: reverse }`. Separator `svg.sep` (`use #i-start`) `width: 0.22em; height: 0.22em; fill: var(--col-orange)` — on bone this is decoration only (2.66:1, non-text) (spec; observed spark icon used for emphasis).
- **Pebble `.thumb`:** `position: relative; display: inline-block; width: var(--thumb-d); height: var(--thumb-d); border-radius: var(--r-thumb); overflow: hidden; flex: none; transform: translateY(0.02em)`; `.b` `position: absolute; inset: 0; background: var(--bone-20); box-shadow: var(--shadow-bezel)`; `.g` `position: absolute; inset: 0; border-radius: inherit` with the case gradient (`radial-gradient(circle at 30% 28%, var(--thumb-Na) 0%, var(--thumb-Nb) 78%)`) and `animation: ge-pebble 9s ease-in-out infinite alternate` (spec stand-in for the looping video). Shown: `.thumb { opacity: 0 }` → `opacity: 0.9` over `--dur-reveal` `--ease-soft` (observed).
- **Title `.l`:** `opacity: 0.7` at rest (observed), transitions `opacity var(--dur-label) var(--ease-soft)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `.l` opacity 0.7 | none | marquee running | — |
| Hover (this row) `.is-selected` | none | `.l` opacity 1 | none | marquee paused (`animation-play-state: paused`) (spec) | `600ms var(--ease-soft)` |
| Hover (other rows, `.pickup-ul.is-entered`) | none | `.l` opacity 0.5 | none | running | `600ms var(--ease-soft)` |
| Focus-visible (on `.pickup-a`) | none | `.l` opacity 1 | `outline: 2px solid var(--col-black); outline-offset: -6px` | paused | same |
| Reduced motion | none | `.l` opacity 1 | none | no animation; `.mq-anim { padding-left: 3.125vw }` (observed static indent) | none |

### Copy-email button (`.ui-btn-mail`)

- **Purpose:** shows the address; hover hints "copy"; click copies and confirms.
- **Anatomy:** `button.Sm-mail { background: none; border: 0; color: inherit; font: 400 var(--fs-s)/1.42 var(--font-sans); position: relative; padding: 0 0 3px; cursor: pointer }` → `.o { display: block; height: 1.42em; overflow: hidden }` → inner wrapper `.o > .t` ×3 each `display: block; height: 1.42em; transition: transform var(--dur-label) var(--ease-soft)`; `.b` underline as Text link.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | line 1 `footer.email` | `.b` `scaleX(0)` | `.t` `translateY(0)` | — |
| Hover (fine pointer) | none | line 2 `footer.copy` | `.b` `scaleX(1)` | `.t` `translateY(-100%)` | `600ms var(--ease-soft)` |
| Focus-visible | none | line 2 | `outline: 1px solid currentColor; outline-offset: 4px` | `translateY(-100%)` | same |
| Active / copied (`.is-copied`, 2000ms) | none | line 3 `footer.copied` | `.b` `scaleX(1)` | `.t` `translateY(-200%)` | same |
| Touch (`hover: none`) | none | line 1 only until tapped | — | no hover step | — |

### Gradient media (`.media`)

- **Purpose:** stand-in for the about video: slow, soft color fields.
- **Anatomy:** `.media { position: absolute; inset: 0; background: var(--col-black2); overflow: hidden }` with three `.blob` (`position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.85`): `.blob--1` 55 % wide, `background: radial-gradient(circle, var(--col-gray) 0%, transparent 70%)`, at 10 % / 15 %; `.blob--2` 45 % wide, `radial-gradient(circle, var(--col-white) 0%, transparent 70%)` at 50 % / 40 %, `opacity: 0.35`; `.blob--3` 30 % wide, `radial-gradient(circle, var(--col-orange) 0%, transparent 70%)` at 70 % / 10 %, `opacity: 0.25`. Each `aspect-ratio: 1` and `animation: ge-drift 22s ease-in-out infinite alternate` with delays 0, −7s, −14s (spec). A 1px grain is not used.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (before shown) | `--col-black2` | — | radius `--r-panel` | `.Pf-body` `scale(0.92)` | — |
| Shown | same | caption visible | radius `0` | `scale(1)` | `1400ms var(--ease-soft)` |
| Hover | unchanged | — | — | — | — |
| Focus-visible | not focusable | — | — | — | — |
| Reduced motion | static blobs | — | radius `0` | `scale(1)` | none |

### Scroll disk (`.ui-scroll`)

See Page Blueprint 9 for geometry.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (loaded) | transparent | arrow `currentColor` | progress ring | `.bg` `scale(0.7)`; arrow `rotate(180deg)` | — |
| Hover | `.bg` opacity 0.14 | — | — | `.bg` `scale(1)` | `300ms var(--ease-soft)` |
| Focus-visible | — | — | `outline: 1px solid currentColor; outline-offset: 4px` | `.bg` `scale(1)` | — |
| Footer visible (`.is-top`) | — | — | — | arrow `rotate(0)` | `700ms var(--ease-soft)` |
| Loading | — | — | — | `translate3d(110%+, 0, 0)` | `1400ms var(--ease-soft)` on enter |

### Spark badge (`.ui-budge`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--col-black2` + `--shadow-bezel` | spark `--col-orange` | dashed ring `--col-orange` | ring `rotate` 24s linear infinite | — |
| Loading | same | — | — | badge `scale(0)` | `700ms` (`.zoomin`) |
| Hover / focus | not interactive | — | — | — | — |
| Reduced motion | same | — | — | no rotation | none |

---
## JavaScript & Libraries

The original is a Nuxt 2 SSR app split into page chunks under `/_app/`
(the 889 KB `ef88170` chunk holds three.js, the shaders and GLTF loading;
`a2881b3` holds the app, GSAP and i18n). Observed in the v1 dump:

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Nuxt.js | 2.4.0 | `version:"2.4.0"` string in `js/85c6b91__55ce1346.js` | SSR, `window.__NUXT__` payload, route manifest |
| Vue.js | 2.x (v1 reports both 2.6.11 and 2.4.0 strings) | Vue runtime in `85c6b91` | Components per section; `NoSsr` wrapper for the chat |
| `@nuxtjs/i18n` | 1.4.1 | `version:"1.4.1"` in `js/a2881b3__2b366779.js` | `en` default, `ja` under `/ja/` |
| Vuex | 3.6.2 | `version:"3.6.2"` in `85c6b91` | `state.projects`, `state.time.tokyo` |
| GSAP | 3.12.1 | `version:"3.12.1"` in `a2881b3` and `ef88170` | logo lift-out tween (`duration: .6, ease: "power2.in", y: "-120%"`), timelines |
| ScrollTrigger | bundled with GSAP 3.12 | `ScrollTrigger.create(...)` in `ef88170` | sets `data-ov-*` attributes (header color flips) and transition classes |
| three.js | r133 | `REVISION` `"133"` in `ef88170` | `WebGLRenderer` (`alpha: false, antialias: false`, ACES filmic, exposure 1.5), render target + 9-tap blur, GLTFLoader (Draco) |
| glslify | — | `GLSLIFY 1` pragma in 9 shader strings | build-time shader includes |
| IntersectionObserver | native | `data-shown` / `data-visible` toggles | drives every reveal transition |

No jQuery, Lottie, Locomotive, Barba/Swup or Framer Motion. Most motion
is CSS transitions switched by classes on `html` (`is-loading-a`,
`is-loaded`, `is-menu-opened`, `is-tr-start`) and attributes on elements.

**Build allowances (spec):** the build MUST NOT load any library. Every
behavior below is vanilla JS in one IIFE in `script.js`: an
IntersectionObserver for reveals and header color, `requestAnimationFrame`
for the canvas, cursor and progress ring, CSS keyframes for marquees and
drifting media. There is no CDN script tag at all, so there is no
failure mode to handle beyond fonts (if Google Fonts is blocked, the
fallback stacks `Helvetica Neue`/`Arial` and `Georgia` render and nothing
else changes) and `canvas.getContext('2d')` returning `null` (skip the
particle field; the charcoal body background remains).

---

## Animations (Catalog)

Two regimes, as in the original: **load** (`html.is-loading-a` →
`html.is-loaded`) and **in-view** (`data-shown="1"` set once by the
observer). Nearly all motion is `transition`, not `@keyframes`.

### CSS @keyframes

| Name | Where | Duration | Easing | Trigger | Keyframes |
| --- | --- | --- | --- | --- | --- |
| `rotate` | `.ui-budge .ring` | `--dur-budge` 24s (spec), infinite | linear | always (observed name and use; duration not recorded) | `from { transform: rotate(0deg) } to { transform: rotate(360deg) }` |
| `hover` | `.ui-link-sns:hover .b` | 600ms | `--ease-wipe` `cubic-bezier(0.66, 0, 0.34, 1)` | hover (observed on markdown links; build uses it on social links) | `0% { transform: translateX(0) } 50% { transform: translateX(110%) } 50.01% { transform: translateX(-110%) } 100% { transform: translateX(0) }` (the `.b` parent needs `overflow: hidden` via `.ui-link-sns { overflow: hidden }`) |
| `ge-marquee` | `.mq-anim` | `--mq-dur` (46s / 52s / 40s), infinite | linear | always; paused on row hover/focus | `from { transform: translate3d(0, 0, 0) } to { transform: translate3d(-50%, 0, 0) }` (spec; the original swaps slots with JS) |
| `ge-pebble` | `.thumb .g` | 9s, infinite alternate | ease-in-out | always | `from { transform: scale(1.15) rotate(0deg); background-position: 0% 0% } to { transform: scale(1.3) rotate(25deg); background-position: 100% 100% }` (spec stand-in for looping thumb video) |
| `ge-drift` | `.media .blob` | 22s, infinite alternate | ease-in-out | always while `#about` is near view (`animation-play-state` toggled by JS, spec) | `0% { transform: translate3d(0, 0, 0) scale(1) } 50% { transform: translate3d(12%, 8%, 0) scale(1.1) } 100% { transform: translate3d(-8%, 14%, 0) scale(0.95) }` (spec) |

Transition "keyframes" (the real system; all observed unless marked):

| Selector (target) | From | To | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- | --- |
| `.clip-y .t` | `translate3d(0, 140%, 0)` | `translate3d(0, 0, 0)` | 1400ms | `--ease-soft` | `is-loaded` (hero, header) / `data-shown` (others); delay 50ms × `d` |
| `.slidein` | `opacity: 0; translate3d(0, 1em, 0)` | `opacity: 1` (0.9 for `.editor p`); `none` | 1400ms | `--ease-soft` (v1 lists linear; spec picks the house curve) | `data-shown` |
| `.fadein` | `opacity: 0` | `opacity: 1` (`.Sd`: `--vignette-opacity`) | 700ms | linear | `is-loaded` / `data-shown` |
| `.zoomin` | `scale(0)` (`.ui-budge`) / `scale(0.92)` + radius (`.Pf-body`, spec) | `scale(1)` | 700ms / 1400ms | linear / `--ease-soft` | `is-loaded` / `data-shown` |
| `.hr > div` | `scaleX(0)` | `scaleX(1)` | 1200ms | `--ease-soft` | `data-shown` |
| `.thumb` | `opacity: 0` | `opacity: 0.9` | 1400ms | `--ease-soft` | `data-shown` on its `.pickup-li` |
| `.ui-link .b` | `scaleX(0)` | `scaleX(1)` | 300ms | `--ease-soft` | hover / focus / current |
| `.ui-btn::after` | `scale(0)` | `scale(2)` | 300ms | `--ease-soft` | hover / focus / current |
| `.ui-cursor .bg, .icon` | `scale(0)` | `scale(1)` | 300ms | `--ease-soft` | pointer over `[data-cursor="view"]` |
| `.ui-scroll` | `translate3d(110%, 0, 0)` | `translate3d(0, 0, 0)` | 1400ms | `--ease-soft` | `is-loaded` |
| `.ui-scroll .arrow .bg` | `scale(0.7)` | `scale(1)` | 300ms | `--ease-soft` | hover / focus |
| `.ui-scroll .ic` | `rotate(180deg)` | `rotate(0deg)` | 700ms | `--ease-soft` | footer visible |
| `.ui-navi-bg` | `translateY(-101%)` | `translateY(0)` | 450ms | `--ease-soft` | menu open |
| `.ui-navi-a .t` | `translateY(-120%)` | `translateY(0)` | 600ms | `--ease-soft` | menu open; delay `150ms + 50ms × d` |
| `.ui-menu .y` | `translateY(0)` | `translateY(-50%)` | 600ms | `--ease-soft` | menu open |
| `.pickup-a .l` | `opacity: 0.7` | `0.5` (others) / `1` (selected) | 600ms | `--ease-soft` | hover / focus |
| `.Hd`, `.ui-scroll` color | `--col-white` | `--col-black` | 100ms | linear | `html[data-ov]` change |
| `.Sm-mail .t` | `translateY(0)` | `-100%` / `-200%` | 600ms | `--ease-soft` | hover / copied |
| `#js-back` | `opacity: 0` | `opacity: 1` | 700ms | linear | `is-loaded` |

### JS-driven animations

1. **`boot()` load sequence** (replaces the original GSAP logo lift-out
   and `is-loading-a` removal):
   1. `html` starts with classes `js is-loading-a` (set by the inline head script).
   2. Wait for `document.fonts.ready` or 1500ms, whichever first.
   3. Wait two animation frames (so the hidden state paints).
   4. Remove `is-loading-a`, add `is-loaded`. CSS then runs: hero words (delay 200ms + 50ms × d), header words (delay 400ms + 50ms × d, spec), description `.fadein` (delay 600ms, spec), vignette `.fadein`, badge `.zoomin` (delay 800ms, spec), scroll disk slide-in (delay 1000ms, spec), canvas fade.
   5. Start the observer for in-view reveals.
2. **Particle field** (`requestAnimationFrame`, stand-in for the WebGL
   scene): per frame, clear; for each particle update position by its
   velocity plus 2 % of the eased pointer offset times its depth; wrap
   at the edges; draw a filled circle `fillStyle = rgba(219, 214, 208, alpha)`;
   then draw the pointer glow (radial gradient from
   `rgba(220, 86, 72, 0.10)` to `rgba(220, 86, 72, 0)`, radius 18vw) at the
   eased pointer. Details in Behavior "Particle field".
3. **Cursor follow:** per frame `cx += (mx - cx) * 0.18`, same for y;
   `cursor.style.transform = translate3d(cx px, cy px, 0)`.
4. **Progress ring:** on `scroll` (rAF-throttled) set
   `bar.style.strokeDashoffset = 1 - scrollY / (scrollHeight - innerHeight)`.
5. **Menu cascade:** set each link's `--d`; toggling `is-menu-opened`
   lets CSS run the stagger.

### Page transitions

The original lifts every visible `.t`, `.o` and `.slidein` element out
upward on route change: `html.is-tr-start.is-loaded` forces
`transform: translate3d(0, -120%, 0)` (editor paragraphs `-2em`) with
`transition: transform 400ms cubic-bezier(0.4, 0, 0.68, 0.06) !important`,
then the next page reveals with the 1400ms soft curve. The build is one
page and does not navigate. It reuses the exit for the placeholder links
only (spec): clicking a link with `href="#"` (Archives, AI, JA, social)
runs `liftOut()` — add `is-tr-start` to `html` for `--dur-exit` 400ms,
then remove it so the words fall back in with the normal 1400ms reveal;
`preventDefault()` keeps the URL unchanged. In-page anchors scroll
smoothly (`html { scroll-behavior: smooth }`, off under reduced motion).

---

## Behavior & State

### Bootstrapping

- **Elements:** `html`, `body`.
- **State:** inline head script: `document.documentElement.classList.add('js', 'is-loading-a')`. In `script.js`: `reduced = matchMedia('(prefers-reduced-motion: reduce)')`, `fine = matchMedia('(hover: hover) and (pointer: fine)')`, `mobile = matchMedia('(max-width: 640px)')`.
- **Events:** `DOMContentLoaded` → `initReveals()`, `initHeaderTone()`, `initMenu()`, `initCases()`, `initCursor()`, `initScrollDisk()`, `initParticles()`, `initMail()`, `initPlaceholders()`, then `boot()`. Each init in its own `try { } catch (e) { }`.
- **Pseudo-code `boot()`:** `Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(1500)])` → `raf(raf(() => { html.classList.remove('is-loading-a'); html.classList.add('is-loaded'); }))`.
- **Edge cases:** no JS → `html` lacks `.js`, so every hidden state is scoped under `.js` (`.js .clip-y .t { transform: … }`, `.js .fadein { opacity: 0 }`, etc.) and content shows immediately; the menu is not reachable but every target is on the page. Safety: if `is-loaded` has not been added 3000ms after `DOMContentLoaded`, add it.

### Reveal on scroll

- **Elements:** `.js-iv` (and every `.slidein`, `.fadein`, `.zoomin`, `.clip-y` outside hero and header).
- **State:** attribute `data-shown="0"` written by JS at init, set to `"1"` once.
- **Events:** `IntersectionObserver` with `rootMargin: '0px 0px -12% 0px'`, `threshold: 0.15` → set `data-shown="1"`, unobserve.
- **CSS hook:** `.is-loaded [data-shown="1"].clip-y .t, .is-loaded [data-shown="1"] .clip-y .t { transform: translate3d(0,0,0) }`, and likewise for `.slidein`, `.fadein`, `.zoomin`, `.hr`, `.thumb`.
- **Edge cases:** no IO support → set all to `"1"`. Elements already in view at load reveal right after `is-loaded`. Reduced motion → set all to `"1"` immediately; transitions are `none`.

### Header tone (light / dark flip)

- **Elements:** `[data-bg]` sections, `html`.
- **State:** `html[data-ov="dark"|"light"]` (spec name; the original uses `data-ov-hb` / `data-ov-fb`).
- **Events:** IntersectionObserver over every `[data-bg]` with `rootMargin: '0px 0px -100% 0px'` and `threshold: 0` (observes the top edge line where the header sits); the last intersecting entry wins: `data-bg="white"` → `data-ov="light"`, `"black"` → `"dark"`.
- **Effect:** `.Hd`, `.ui-scroll` `color: var(--col-white)` under `dark`, `var(--col-black)` under `light`, 100ms.
- **Edge cases:** while the menu is open, force `dark` look for the header (`html.is-menu-opened .Hd { color: var(--col-white) }`).

### Menu

- **Elements:** `.ui-menu`, `#menu`, `.ui-navi-a`.
- **State:** `open = false`; `html.is-menu-opened`; `#menu[inert]` when closed; `aria-expanded`; `aria-label` swaps between `a11y.menuOpen` and `a11y.menuClose`.
- **Events:**
  1. click `.ui-menu` → toggle.
  2. `Escape` while open → close and focus `.ui-menu`.
  3. click a `.ui-navi-a` with an in-page `href` → close; let the anchor scroll (after 450ms so the overlay is lifting, spec).
  4. Focus trap while open: Tab cycles `.ui-menu` + every link in `#menu`.
  5. `body { overflow: hidden }` while open (spec) — scrollbar compensation not needed (overlay is full screen).
- **Pseudo-code open:** `menu.removeAttribute('inert')`; `html.classList.add('is-menu-opened')`; `toggle.setAttribute('aria-expanded','true')`; after 150ms focus the first link.
- **Current item:** the header-tone observer also records the section under the header; the matching menu link gets `aria-current="true"` (Home for `#hero` and `#intro`, Cases for `#cases`, About for `#about`, Contact for `#contact`).
- **Edge cases:** reduced motion → overlay appears without transforms.

### Cases (hover states)

- **Elements:** `.pickup-ul`, `.pickup-a`.
- **Events (fine pointer only):** `pointerenter` on a `.pickup-a` → add `.is-entered` to `.pickup-ul` and `.is-selected` to the link; `pointerleave` → remove both. `focusin` / `focusout` on a link → same classes (all pointers).
- **CSS:** `.pickup-ul.is-entered .pickup-a .l { opacity: 0.5 }`, `.pickup-a.is-selected .l { opacity: 1 }`, `.pickup-a.is-selected .mq-anim { animation-play-state: paused }`.
- **Edge cases:** touch → no classes; all titles at opacity 1 (`@media (hover: none) { .pickup-a .l { opacity: 1 } }`).

### Cursor

- **Elements:** `.ui-cursor`, every `[data-cursor="view"]`.
- **State:** `mx, my` (pointer), `cx, cy` (eased); `.ui-cursor[data-cursor-type="view"|""]`.
- **Events:** `pointermove` on `window` → update `mx, my`; `pointerover` / `pointerout` with `closest('[data-cursor="view"]')` → set or clear the type; `pointerleave` on `document` → clear.
- **Edge cases:** not initialised unless `fine.matches`; reduced motion → the cursor jumps (no lerp) but still scales; hidden while the menu is open.

### Scroll disk

- **Elements:** `.ui-scroll`, `.ui-scroll .bar`, `footer#contact`.
- **State:** `progress` 0–1; `.is-top` when the footer intersects.
- **Events:** `scroll` (passive, rAF-throttled) → update the ring; IO on the footer → toggle `.is-top` and swap the `aria-label` (`a11y.scrollDown` ↔ `a11y.scrollTop`); click → if `.is-top` `scrollTo({ top: 0 })` else `scrollBy({ top: innerHeight * 0.9 })` (smooth unless reduced).
- **Edge cases:** page shorter than the viewport → hide the disk.

### Particle field

- **Elements:** `canvas#js-back`, `#hero`.
- **State:** `particles[]` of `{ x, y, r, z, vx, vy, a }`: `x, y` random in the canvas; `z` depth 0.2–1; `r = 0.6 + z * 1.8` CSS px; `vx = (Math.random() - 0.5) * 0.12 * z`, `vy = -0.05 - 0.1 * z` (slow upward drift); `a = 0.06 + z * 0.22`. Count per Blueprint 1. Pointer target `tx, ty` (center when no pointer), eased `px += (tx - px) * 0.06`.
- **Size:** canvas backing store = CSS size × `Math.min(devicePixelRatio, 2)`; `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`; recompute on `resize` (debounced 150ms), keeping particles inside.
- **Draw:** `ctx.clearRect`; for each particle: `x += vx; y += vy`; wrap (`y < -5 → y = h + 5`, etc.); draw at `x + (px - w/2) * 0.02 * z`, `y + (py - h/2) * 0.02 * z`; then the orange glow at `(px, py)` only if `fine.matches`.
- **Run:** only while `#hero` intersects the viewport (IO) and `document.visibilityState === 'visible'`.
- **Edge cases:** reduced motion → draw one static frame, no loop; `getContext` null → return.

### Copy email

- **Elements:** `.Sm-mail`, `#mail-status`.
- **Events:** click → `navigator.clipboard.writeText(address)` where `address` is read from the first `.t` text (`hello@studio.example`); on success add `.is-copied` for 2000ms and write copy `footer.copiedSr` into `#mail-status`; if the Clipboard API is missing or rejects, select nothing and set `location.href = 'mailto:' + address` instead (spec).
- **Edge cases:** repeated clicks restart the 2000ms timer.

### Placeholder links

- **Elements:** every `a[href="#"]`.
- **Events:** click → `preventDefault()`; if the link is inside `#menu`, close the menu; run `liftOut()` (Page transitions) unless reduced motion.

---

## Assets

### 3D models

Observed: two Draco-compressed glTF 2.0 models, `fox.gltf` (5,620 B JSON,
1 mesh, 2 materials, 1 texture) and `lizard.gltf` (6,024 B JSON), loaded
by three.js GLTFLoader on the about pages as team mascots (other animals
fetched on demand). **Build:** no 3D models (spec).

### Fonts

| Family | Weights | Format | Original source | Build |
| --- | --- | --- | --- | --- |
| TWK Lausanne | 200, 300, 400 | woff2 (self-hosted, preloaded, `font-display: swap`) | `/assets/fonts/lausanne/TWKLausanne-{200,300,400}.woff2` | Inter 200/300/400 (Google Fonts) |
| gunsan | 600 | woff2 (self-hosted, preloaded) | `/assets/fonts/gunsan.woff2` | Playfair Display 600 (Google Fonts) |
| Noto Sans CJK JP | 300 | system fallback | — | not used |

Weight 300 is loaded for completeness of the substitution but only 200
and 400 are used by the build's components; the build MAY drop 300 from
the URL only if it also drops it everywhere (spec: keep the URL exactly
as given).

### Images

Observed: WebP/JPG case thumbnails (`thumb@1x/@2x`) and footer posters
from a CloudFront CDN, an OGP image (1200×630) and a 192×192 touch icon.
**Build:** no raster images (spec). Pebbles and media are CSS gradients.

### SVGs & icons

Observed: the three-symbol sprite and the inline studio mark. **Build:**
the original-path sprite and the figure-eight mark from Visual Language →
Iconography; favicon as a data URI.

### Audio & video

Observed: an autoplaying, muted, looping about-panel video (`@1x`, `@2x`,
`@mb` MP4 sources chosen by viewport) and one looping case thumbnail
video; no audio. **Build:** no `<video>` and no `<audio>` (spec).

### Substitution plan for the build

| Original asset | Build substitute | Exact recipe |
| --- | --- | --- |
| WebGL background (three.js, blur pass) | `canvas#js-back` Canvas 2D particle field | Behavior "Particle field"; colors `--particle` and `--col-orange` |
| Case thumbnail videos / images | `.thumb .g` CSS gradient pebble | `radial-gradient(circle at 30% 28%, var(--thumb-Na) 0%, var(--thumb-Nb) 78%)`, `background-size: 160% 160%`, `ge-pebble` 9s |
| About-panel video | `.media` with three blurred `.blob` | Components "Gradient media"; `ge-drift` 22s |
| Studio character mark | figure-eight mark | two circles r 22 at x 58 and 102, `stroke-width: 6` |
| Sprite (spark, arrow, circle) | redrawn sprite | Visual Language → Iconography |
| TWK Lausanne / gunsan | Inter / Playfair Display | Google Fonts link in Head |
| Hachi chatbot, fox and lizard models | none | out of scope |
| Real case names, client names, address, email | fictional copy | Copy deck |

---

## Motion & Interaction

### Principles

- One house curve for everything that arrives: `--ease-soft`
  `cubic-bezier(0.32, 0.94, 0.6, 1)`, a fast start that settles softly.
- One sharp curve for things that leave: `--ease-exit`
  `cubic-bezier(0.4, 0, 0.68, 0.06)`, 400ms.
- Long reveals, short feedback: 1400ms for words and panels, 600ms for
  labels, 300ms for hover feedback, 100ms for color flips.
- Motion is vertical: words rise from below their masks; the menu drops
  from above; the only horizontal motion is the marquee and underline
  growth from the left.
- Stagger is always 50ms per item (`--stagger`).
- Nothing bounces, nothing overshoots, nothing blinks.

### Specific behaviors

- **Load:** charcoal page with empty masks → hero words rise one after
  another (What, can, we, make, next) → header words → description fades
  → spark badge zooms → scroll disk slides in from the right.
- **Scroll:** each block reveals once when 15 % in view; header and disk
  flip color at the hero/intro boundary and again at the cases/about
  boundary; the progress ring fills; at the footer the disk arrow turns
  to point up.
- **Case rows:** marquees run at different speeds, row 2 the other way;
  hovering a row pauses it, brightens it and dims the others; the cursor
  bubble grows on it.
- **Links:** hairline grows left to right on hover; social links wipe
  their line out and back in.
- **Menu:** label rolls MENU → CLOSE; deep-charcoal sheet drops in 450ms;
  six serif links drop into their masks 50ms apart.
- **Email:** hover rolls the label to the copy hint; click rolls to the
  confirmation and back after 2s.

### Reduced motion

Under `@media (prefers-reduced-motion: reduce)` (the original adds
`is-reduced` to `html` and forces `transition: none !important`):

- `*, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }` and every hidden state is shown (`.clip-y .t`, `.slidein`, `.fadein`, `.zoomin`, `.hr > div`, `.thumb` at their final values).
- Marquees stop; `.mq-anim { padding-left: 3.125vw }` (observed static indent) and the duplicated `.mq-t` stays (it is off-screen to the right).
- The particle field draws one static frame; the cursor does not lerp; `ge-drift`, `ge-pebble` and `rotate` do not run.
- Smooth scrolling is off (`html { scroll-behavior: auto }`).
- The menu still opens and closes (instantly).

---

## Responsive Behavior

| Breakpoint | Media query | Side padding | Changes |
| --- | --- | --- | --- |
| Cap | `(min-width: 1920px)` | 12.5vw | clamp maxima reached; display stops at 286.66px |
| Desktop (base) | — | 12.5vw | as specified (tuned at 1440×900) |
| Laptop | `(max-width: 1280px)` | 12.5vw | header 60px; `.ui-btn` height 28px |
| Tablet | `(max-width: 1180px)` | 12.5vw | hero padding `18.75vw 0 10.42vw`; badge bottom-right of hero |
| Landscape phone | `(max-width: 844px) and (orientation: landscape)` | 12.5vw | `--fs-display: 11.944vw`; hero `min-height: auto` |
| Small tablet | `(max-width: 768px)` | 12.5vw | `.col-wrap` stacks; menu links left; footer keeps one row |
| Mobile | `(max-width: 640px)` | 20px | token overrides; hero 15.5vw; cases 17.916vw; footer 2×2; cursor off; disk 48px |
| Short | `(max-height: 560px)` | — | hero padding `12vh 0` |

Per section:

- **Header:** always one row; wordmark and label never wrap (`white-space: nowrap`).
- **Hero:** staircase always three rows; at ≤640px the row offsets shrink (row 2 `0.6em`, `._next` `0.5em`); description moves to full width under the header; badge 64px bottom-right.
- **Intro:** centered ≥641px, left-aligned ≤640px.
- **Cases:** marquee lines keep scrolling at every width; meta row under each.
- **About:** panel `100svh − header` on desktop, 3:2 on mobile; text columns stack ≤768px.
- **Footer:** one grid row ≥641px; 2×2 ≤640px.

**320px rule:** at 320×640, `document.documentElement.scrollWidth === 320`
with the menu closed and open. Guarantees: hero at 15.5vw (49.6px) — the
widest row "make next" is ≈ 5.3em ≈ 262px with the 0.5em gap, inside the
280px between 20px paddings; `.mq` and `.pickup-wrap` have
`overflow: hidden`; the `.Sd` vignette is inside `#hero` which has
`overflow: hidden` (its negative left offset cannot widen the page);
the footer email (`hello@studio.example`, 20 characters at 12px ≈ 125px)
fits a half column; menu links at 44px fit ("Archives" ≈ 190px).
`overflow-x: hidden` on `body` or `html` is NOT allowed as a fix.

**Touch:** `(hover: none)` → no cursor, case titles at full opacity,
email shows the address and confirms on tap, menu links and pills show
their underline/fill on `:active`. No information exists only on hover.

---
## Content & Voice

- **Tone:** quiet, warm, a little playful; confident without claims.
  The work and the motion do the persuading.
- **Person:** first person plural ("we").
- **Sentence length:** short. One idea per line; the intro is three
  short lines; the about statement is two sentences.
- **Capitalization:** sentence case in copy; header chrome, small meta
  labels and the about link are uppercase via CSS (write the copy in
  sentence case). The logo's second word is uppercased by `.js-p`.
- **Punctuation:** periods; an em-dash for one aside at most; straight
  quotes; no exclamation marks.
- **CTA vocabulary:** see all cases, meet the studio, menu / close,
  click to copy / copied (the original says "View Cases", "About Us"
  and "Copy to clipboard"; the build rewords them).
- **Original words kept:** only the hero line "What can we make next"
  (5 words) as the signature, plus three one-word UI labels (menu,
  close, copied) — 8 words in all. Every other string below
  is written for the build. Case, client and place names are fictional;
  there is no street address, phone number or real email.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `a11y.skip` | `.skip` | Skip to content | 15 |
| `brand.w1` | `.ui-name` word 1 | Garden | 6 |
| `brand.w2` | `.ui-name .js-p` | Eight | 5 |
| `a11y.home` | `.ui-name[aria-label]` | Garden Eight, back to top | 25 |
| `menu.open` | `.ui-menu` line 1 | Menu | 4 |
| `menu.close` | `.ui-menu` line 2 | Close | 5 |
| `a11y.menuOpen` | `.ui-menu[aria-label]` closed | Open menu | 9 |
| `a11y.menuClose` | `.ui-menu[aria-label]` open | Close menu | 10 |
| `nav.home` | menu link 1 | Home | 4 |
| `nav.cases` | menu link 2 | Cases | 5 |
| `nav.about` | menu link 3 | About | 5 |
| `nav.archives` | menu link 4 | Archives | 8 |
| `nav.contact` | menu link 5 | Contact | 7 |
| `nav.ai` | menu link 6 | AI | 2 |
| `menu.meta` | menu footer left | Design and code · Tokyo | 23 |
| `menu.en` | pill 1 | EN | 2 |
| `menu.ja` | pill 2 | JA | 2 |
| `hero.desc` | `.description` | A small studio making calm, carefully built websites — one considered detail at a time, from Tokyo. | 98 |
| `a11y.h1` | `h1[aria-label]` | What can we make next | 21 |
| `hero.w1` | row 1 | What | 4 |
| `hero.w2` | row 2 word 1 | can | 3 |
| `hero.w3` | row 2 word 2 | we | 2 |
| `hero.w4` | row 3 word 1 | make | 4 |
| `hero.w5` | row 3 `._next` | next | 4 |
| `intro.l1` | intro line 1 | We start every project curious, | 31 |
| `intro.l2` | intro line 2 | stay with it until it feels simple, | 35 |
| `intro.l3` | intro line 3 | and then polish it once more. | 29 |
| `intro.meta` | `.intro-meta` | Design and development under one roof | 37 |
| `cases.heading` | `h2.visually-hidden` | Selected cases | 14 |
| `case1.title` | marquee 1 `.l` | Kiri Ceramics | 13 |
| `case1.meta` | meta row 1 | Online shop and identity · 2026 | 31 |
| `case2.title` | marquee 2 `.l` | Halden Print | 12 |
| `case2.meta` | meta row 2 | Editorial website · 2025 | 24 |
| `case3.title` | marquee 3 `.l` | Ume Joinery | 11 |
| `case3.meta` | meta row 3 | Brand site and catalogue · 2025 | 31 |
| `a11y.caseSuffix` | appended to each case `aria-label` | , view case | 11 |
| `cases.view` | `.ui-link-hn .label` | See all cases | 13 |
| `cases.count` | `.ui-link-hn .num` | 03 | 2 |
| `about.heading` | `h2.visually-hidden` | About the studio | 16 |
| `about.mediaAlt` | `.Pf-body[aria-label]` | Slow-moving fields of charcoal, bone and a little orange | 56 |
| `about.caption` | `.Pf-caption` | Playful, never loud. | 20 |
| `about.label` | `.col .label` | About | 5 |
| `about.body` | editor paragraph | We are a small team of designers and developers who like the parts of the web nobody asks about: the easing curve, the empty state, the second look. We would rather make one thing well than many things fast. | 214 |
| `about.link` | `.ui-link-bl .label` | Meet the studio | 15 |
| `a11y.top` | `.Sm-logo[aria-label]` | Back to top | 11 |
| `footer.year` | `.Sm-year` | © 2026 | 6 |
| `social.ig` | social 1 | IG | 2 |
| `social.x` | social 2 | X | 1 |
| `social.in` | social 3 | IN | 2 |
| `a11y.ig` | social 1 `aria-label` | Instagram (placeholder) | 23 |
| `a11y.x` | social 2 `aria-label` | X (placeholder) | 15 |
| `a11y.in` | social 3 `aria-label` | LinkedIn (placeholder) | 22 |
| `footer.email` | mail line 1 | hello@studio.example | 20 |
| `footer.copy` | mail line 2 | Click to copy | 13 |
| `footer.copied` | mail line 3 | Copied | 6 |
| `a11y.mail` | `.Sm-mail[aria-label]` | Copy email address hello@studio.example | 39 |
| `footer.copiedSr` | `#mail-status` | Email address copied | 20 |
| `a11y.scrollDown` | `.ui-scroll[aria-label]` | Scroll down | 11 |
| `a11y.scrollTop` | `.ui-scroll[aria-label]` at footer | Back to top | 11 |

Marquee text per case: `.mq-t` repeats the `.item` (pebble, title,
spark) three times; with two `.mq-t` copies each title appears six
times per row in the DOM, all inside the `aria-hidden` `.mq`.

---

## Information Architecture

Original routes: `/` (home), `/cases`, `/about` (3D mascot panels, team
grid), `/archives` (WebGL plane gallery), `/contact` (Tokyo clock,
address), `/ai` (chatbot fed by two JSON files), `/privacy-policy`,
`/terms`, error routes, and `/ja/…` for every route.

The build is the homepage only:

- `#hero` — staircase headline, description, spark badge
- `#intro` — three-line statement
- `#cases` — three case marquees and "view cases"
- `#about` — media panel and statement
- `#contact` (footer) — mark, year, social, copy email

Menu targets: Home → `#hero`, Cases → `#cases`, About → `#about`,
Contact → `#contact`; Archives, AI, JA and the three social links are
`href="#"` placeholders (lift-out effect, no navigation).

---

## Accessibility

| Pair | Ratio | Where | Verdict |
| --- | --- | --- | --- |
| `#DBD6D0` on `#1E1F1F` | 11.44:1 | hero, about, footer text | AAA |
| `#1E1F1F` on `#DBD6D0` | 11.44:1 | intro, cases text | AAA |
| `#DBD6D0` on `#1C1D1D` | 11.70:1 | menu links, cursor arrow, badge (decor) | AAA |
| `#A39E99` on `#1E1F1F` | 6.22:1 | muted labels on charcoal | AA |
| `#5A5856` on `#DBD6D0` | 4.90:1 | muted labels on bone | AA |
| `#DC5648` on `#1E1F1F` | 4.30:1 | spark badge (graphic) | ≥3:1 non-text, OK |
| `#DC5648` on `#DBD6D0` | 2.66:1 | marquee spark separators (decorative, `aria-hidden`) | decoration only; MUST NOT carry text |

- **Focus:** the original keeps outlines and colors them per surface
  (`[data-bg="black"] a { outline-color: var(--col-white) }`, white
  sections black). The build: `:focus-visible { outline: 1px solid currentColor; outline-offset: 4px; }` everywhere; `.pickup-a` uses `outline: 2px solid currentColor; outline-offset: -6px`; never `outline: none` without a replacement.
- **Keyboard:** Tab order: skip link → wordmark → menu toggle → (menu
  links and pills when open) → case links → view cases → about us →
  footer mark → social links → email button → scroll disk. Escape closes
  the menu; focus is trapped while it is open; the closed menu is `inert`.
- **Landmarks:** `header`, `nav[aria-label="Main"]` (inside the menu),
  `main#main`, `footer`. One `h1` (hero, `aria-label` with the whole
  line); `h2` per section (visually hidden for cases and about).
- **Motion:** reduced motion honoured as in Motion & Interaction; no
  content depends on animation; marquee text is duplicated decoration
  and is `aria-hidden`, with the case name in the link's `aria-label`.
- **Live region:** `#mail-status` announces the copy result.
- **Pointer:** the custom cursor never replaces the system cursor
  (`cursor` stays `pointer` on links) (spec; the original hides nothing
  either).
- **Language:** `<html lang="en">`; the `JA` pill has `lang="ja"`.

---

## Build Specification

### Files

- `showcase/html/garden-eight/index.html` — links `../../css/garden-eight/style.css`
  and `../../js/garden-eight/script.js` (two levels up, exactly).
- `showcase/css/garden-eight/style.css` — tokens first, then reset and
  base, primitives (mask word, links, pills), sections in DOM order,
  fixed UI (scroll disk, cursor), keyframes, media queries in the order
  1280 → 1180 → 844 landscape → 768 → 640 → 560 short → `(hover: none)`
  → `(prefers-reduced-motion: reduce)` last.
- `showcase/js/garden-eight/script.js` — one IIFE, `'use strict'`, no
  modules, no libraries.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Garden Eight — design study</title>
  <meta name="description" content="A one-page study of a quiet studio site: poster-scale serif staircase, masked word reveals, case marquees and a warm two-tone palette.">
  <meta name="theme-color" content="#1E1F1F">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 54 54'%3E%3Ccircle cx='27' cy='27' r='27' fill='%231E1F1F'/%3E%3Cpath d='M27 8C28.4 20 34 25.6 46 27C34 28.4 28.4 34 27 46C25.6 34 20 28.4 8 27C20 25.6 25.6 20 27 8Z' fill='%23DC5648'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400&family=Playfair+Display:wght@600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/garden-eight/style.css">
  <script>document.documentElement.classList.add('js', 'is-loading-a');</script>
  <script src="../../js/garden-eight/script.js" defer></script>
</head>
```

Base styles (after the tokens):

```css
*, *::before, *::after { box-sizing: border-box; }
html { background: var(--col-black); scroll-behavior: smooth; }
body { margin: 0; background: var(--col-black); color: var(--col-white); font: 400 var(--fs-body)/var(--lh-body) var(--font-sans); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
h1, h2, p, ul { margin: 0; padding: 0; }
ul { list-style: none; }
a { color: inherit; }
::selection { background: var(--col-white); color: var(--col-black); }
[data-bg="white"] ::selection { background: var(--col-black); color: var(--col-white); }
.visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Create the three files with the `<head>` above exactly.
2. Paste the `:root` token block verbatim, then the base styles; add the ≤640px token overrides at the end of the stylesheet (inside the last mobile block).
3. Write the full DOM from the skeleton with every copy-deck string; content must read correctly with CSS and JS off.
4. Build the primitives: `.clip-y`/`.t` mask word (hidden states scoped under `.js`), `.ui-link` and its variants with `.b`, `.ui-btn`, the sprite and the figure-eight mark.
5. Style the header (`.ui-name`, `.ui-menu` two-line label) and the `html[data-ov]` color rules.
6. Style the hero: `.Sd` vignette, `.description`, `.ui-budge` with ring and spark, and the `.site-title` staircase (row pitch, paddings, `._next`).
7. Style the intro (three centered lines, meta) and the cases section: `.mq` marquees, pebbles with gradients, separators, meta rows, `.hr`, view link; add `ge-marquee` and `ge-pebble`.
8. Style the about section: `.Pf-body` panel with `.media` blobs and caption, `.col-wrap` columns; add `ge-drift`.
9. Style the footer grid, the email button's three-line mask, the scroll disk and the cursor; add `rotate` and `hover` keyframes.
10. Style the menu overlay (background drop, link cascade, footer pills).
11. Add the media queries in the order given in Files, then `(hover: none)` and `(prefers-reduced-motion: reduce)`.
12. JS: bootstrapping, `boot()`, reveal observer, header-tone observer, safety timeout.
13. JS: menu (toggle, Escape, focus trap, inert, current item), placeholder links with `liftOut()`.
14. JS: cases hover classes, cursor follow, scroll disk (ring, arrow, click), copy email with live region, particle field.
15. Check every Acceptance Criteria item at 1440×900, 1024×768, 768×1024, 375×812, 320×640 and with reduced motion.

### Do not

- Do not copy text, logo artwork, images, video, models or code from the original site; the only original words are the hero line and generic UI labels.
- Do not use real case or client names (no names from the original's case list) and do not print a street address, phone number or any email other than `hello@studio.example`.
- Do not load three.js, GSAP, ScrollTrigger or any other script; do not use jsdelivr, unpkg or cdnjs (the earlier sample build loaded three.js from jsdelivr).
- Do not use Fraunces or Inter for display words; display words are Playfair Display 600 and functional text is Inter 200/400.
- Do not declare `@font-face` with the original family names (`lausanne`, `gunsan`).
- Do not use pure `#FFFFFF` or `#000000` for text or surfaces; `#000000` appears only in the vignette shadow.
- Do not put orange on bone as text, and do not use orange for any surface or button.
- Do not set the hero size with a pixel clamp such as `clamp(40px, 7.2vw, 96px)`; the hero is `min(14.93vw, 286.66px)` (15.5vw on mobile) and fills the width.
- Do not center the hero rows without their `padding-left` offsets; the staircase is the signature.
- Do not show "CLOSE" on the menu label while the menu is closed.
- Do not add sections the blueprint does not have (no clock section, no team grid, no blockquote, no chat); order is hero → intro → cases → about → footer.
- Do not animate with `left`/`top`/`width`; use `transform` and `opacity` only.
- Do not hide overflow on `html` or `body` to pass the 320px check.
- Do not remove focus outlines.
- Do not call `console.error` outside a `catch`.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 the hero background reads `rgb(30, 31, 31)` (`#1E1F1F`) and hero text `rgb(219, 214, 208)` (`#DBD6D0`).
- [ ] At 1440×900 `.site-title` computes to Playfair Display 600 at `214.99px` (±1px) with `letter-spacing: 0px`.
- [ ] At 1440×900 the three hero rows are offset to the right by `0.4em`, `1.3em` and `0` with `._next` offset `1.3em`, and the vertical distance between row baselines is `0.6em` (±0.02em).
- [ ] The `.ui-budge` ring is dashed `#DC5648` and the disc is `#1C1D1D`; the ring's computed `animation-name` is `rotate`.
- [ ] `#intro` and `#cases` backgrounds are `#DBD6D0` with `#1E1F1F` text; `#about` and the footer are `#1E1F1F`.
- [ ] Each `.thumb` is a circle of `0.53em` (≈ 114px at 1440) inside the marquee line and shows a gradient; `.l` titles are Playfair Display 600 at the same size as the hero.
- [ ] The wordmark reads "Garden EIGHT" in Inter 400 at `15px` (±0.5px) at 1440 wide.
- [ ] `.description` is Inter 200 at `15px`, line-height `24px`, at 1440 wide, top-left under the wordmark.
- [ ] Only Inter and Playfair Display are requested from Google Fonts.
- [ ] No text anywhere computes to `#DC5648`.

### Structure

- [ ] DOM order inside `main`: `#hero`, `#intro`, `#cases`, `#about`; then `footer#contact`; no other sections.
- [ ] Exactly one `h1` with `aria-label="What can we make next"` and five `.t` words with `data-d` 0–4.
- [ ] Three `.pickup-li` links, each with a `.mq` containing exactly two `.mq-t` copies.
- [ ] The menu has six links in the order Home, Cases, About, Archives, Contact, AI, plus EN and JA pills.
- [ ] No `<script src>` points outside `../../js/garden-eight/`; no `<video>`, `<audio>` or `<img>` elements exist.
- [ ] `hello@studio.example` is the only email address in the three build files, and none of the strings `garden-eight.com`, `cloudfront`, `jsdelivr` appear.
- [ ] CSS and JS paths are `../../css/garden-eight/style.css` and `../../js/garden-eight/script.js`.

### Behavior

- [ ] On load, hero words rise from below their masks one after another (≈ 50ms apart) and finish within 2.2s; the scroll disk slides in from the right.
- [ ] `html` loses `is-loading-a` and gains `is-loaded` within 3000ms even if fonts never load.
- [ ] Scrolling `#intro` into view reveals its three lines with a 50ms stagger; `.hr` grows left to right over ~1.2s.
- [ ] When the top of `#intro` passes under the header, the wordmark and menu label turn `#1E1F1F` within 100ms; they turn back to `#DBD6D0` over `#about`.
- [ ] Hovering a case row (fine pointer) pauses its marquee, sets its `.l` to opacity 1 and the other rows to 0.5, and grows the cursor bubble to full size.
- [ ] Clicking the menu toggle drops the overlay (`translateY(-101%)` → `0` over 450ms), swaps the label to CLOSE, moves focus to Home; Escape closes it and returns focus.
- [ ] Clicking the email button writes `hello@studio.example` to the clipboard (or opens a mailto link if the API is missing), shows "Copied" for 2s and announces it in `#mail-status`.
- [ ] The scroll disk's ring fills with scroll progress; with the footer in view its arrow points up and a click scrolls to the top.
- [ ] Clicking a placeholder link (`href="#"`) leaves the URL unchanged and plays the 400ms lift-out.
- [ ] No console errors when Google Fonts is blocked or `canvas.getContext('2d')` returns `null`.

### Responsive

- [ ] At 320×640 `document.documentElement.scrollWidth` is `320` with the menu closed and open.
- [ ] At 375×812 the hero is `58.125px` (15.5vw), the description spans the width under the header, and the badge is 64px at the bottom right of the hero.
- [ ] At 375×812 the footer is a 2×2 grid and the custom cursor is not displayed.
- [ ] At 768×1024 the about text columns are stacked.
- [ ] At 1440×900 the header is 90px tall (6.25vw); at 1200×800 and at 375×812 it is 60px.

### Accessibility

- [ ] The first Tab shows the skip link; Enter moves focus into `main`.
- [ ] Every interactive element shows a visible outline on `:focus-visible`.
- [ ] With `prefers-reduced-motion: reduce`, all content is visible immediately, marquees are static with a `3.125vw` indent, the badge does not rotate and the canvas does not animate.
- [ ] Every text pair listed in the Accessibility table as text computes to at least 4.5:1.
- [ ] Marquees, canvas, cursor, badge and vignette are `aria-hidden="true"`; each case link has an `aria-label` with its fictional name.

---

## Sources

- https://garden-eight.com/ (homepage HTML and Playwright DOM in the v1 dump; not re-opened for v2 — network blocked)
- Dump files cited by v1: `tools/tmp/garden-eight/playwright/homepage.html` (inline CSS with the `:root` tokens and keyframes), `html/asset_43__fcf6d0b3`, `html/404__f91fe188.html`, `js/85c6b91__55ce1346.js`, `js/a2881b3__2b366779.js`, `js/ef88170__9076b12e.js`, `js/manifest__0e32888e.js`, `fonts/*.woff2`, `models/fox__54b3ed26.gltf`, `models/lizard__86cdd8e6.gltf`, `playwright/images/*.webp`
- Original asset hosts referenced by v1 (not used by the build): the site's `/_app/`, `/assets/` and `/_api/chatApi/json/` paths, a CloudFront CDN and an S3 bucket for media
- Repository files used for v2: `websites/garden-eight/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/garden-eight/index.html`, `showcase/css/garden-eight/style.css`, `showcase/js/garden-eight/script.js` (earlier sample build, read only to find drift)
- `ge-hero.png` (repo root, 1440×1000). Its description text matches the earlier sample build's `index.html` word for word, so it is a screenshot of that build, not of the original. Values "observed in ge-hero.png" are used only where they agree with the dump-derived values (staircase offsets and pitch, wordmark position, badge and scroll-disk placement, vignette); its "CLOSE" label at rest and the flat-cut glyph bottoms are treated as sample-build defects.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; Google Fonts substitutes (Inter, Playfair Display); paste-ready tokens; page blueprint, DOM skeleton, component state tables, behaviors and copy deck; corrected bone-on-charcoal contrast to 11.44:1; wordmark recorded as "Garden EIGHT" (v1 wrote "Garden / One"); acceptance checks added.
- 2026-06-20 — Initial draft by opencode lead.
