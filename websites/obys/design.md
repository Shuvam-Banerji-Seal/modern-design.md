# Obys Agency — design.md

> A structured design specification of **https://obys.agency**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/obys/` (gitignored)
> **Build target:** `showcase/html/obys/index.html`, `showcase/css/obys/style.css`, `showcase/js/obys/script.js`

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

Obys is a small, concept-driven design studio, founded in 2018, whose homepage is itself a portfolio piece: one full-viewport composition, not a scrolling marketing page. A fixed white chrome (wordmark, two-link menu, a live clock, a contact link, a centered looped emblem) sits in `mix-blend-mode: difference` over a field of nineteen project thumbnails that the visitor can re-arrange into three layouts — a vertical column, a horizontal strip and a scattered 12-column grid. The look is austere and print-like: pure black on pure white, one 400-weight typeface, 11 px metadata set like a museum wall label, no radii, no shadows, no gradients in the UI. Everything moves on one long, soft exponential ease (`cubic-bezier(.16, 1, .3, 1)`), from the black preloader with its counting percentage to the masked line reveals and the clip-path preview that opens in the middle of the screen when a project is hovered.

**Category:** Portfolio (creative studio)
**Primary surface observed:** Homepage (`/`) + About (`/about`) + 19 case-study pages (`/work/<slug>`) + custom 404
**Tone:** restrained, editorial, modernist, quietly confident
**Framework detected (if any):** none — hand-written vanilla HTML/CSS/JS bundle (`d.css`, `d.js`, one inline `<style>`), raw WebGL2 for the image layer, a JSON route manifest (`d.json?d=d`) for an in-place router

### Signature traits (must survive any rebuild)

1. **Two colors only.** `--white` `#FFFFFF` page, `--black` `#000000` text; every piece of fixed chrome is `color: #FFFFFF` + `mix-blend-mode: difference`, so it reads black on white and inverts over thumbnails.
2. **A single-viewport app frame.** At ≥ 843 px the document never scrolls: `body` is `overflow: hidden`, the chrome is fixed to the four edges, and only the showcase layer moves, on one inertial (lerped) scroll.
3. **Three showcase layouts, one switcher.** Fixed bottom-left buttons reading `Vertical,` `Horizontal,` `Grid` (trailing commas are a design element) swap `#ho-wo-0`, `#ho-wo-1`, `#ho-wo-2`; the current one is underlined.
4. **Tiny uniform type, one weight.** All UI text is `--fs-body` 1.1rem (11 px at 1440), weight 400, line-height 1.2, tracking -0.01em; hierarchy comes only from size jumps (8rem hover title) and position, never from bold.
5. **Viewport-relative rem.** `html { font-size: max(0.694444vw, 9px) }` (observed `.694444vw`; the 9 px floor is spec) so 1rem = 10 px at 1440 and every size scales with width.
6. **12-column math everywhere.** `--c: calc((100vw - (var(--m-x) * 2 + var(--g) * 11)) / 12)`; every width is `n × --c + m × --g`. A red 12-column overlay (`#g_`, red at opacity .15) is visible during the intro, then fades.
7. **Black preloader with a counting number** and a 2.5 px top bar that fills left → right over 3500 ms, then travels off; the centered emblem shrinks from 13rem to `--logo-w` as the page opens.
8. **Masked reveals and the center preview.** Every text line wipes up from `translateY(110%)` inside an `overflow: hidden` mask; hovering a project opens a fixed center preview with `clip-path: inset(50%) → inset(0%)` (800 ms) while its image settles `scale(1.15) → scale(1)` (1600 ms) and the emblem's two halves part (`translate(±137%)`).

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the homepage's app-frame layout, type, color,
  spacing, three showcase layouts, switcher, preloader, clock, hover
  preview and motion described here, with original placeholder copy
  and generated imagery (CSS gradient plates).
- **Is not:** a copy of the original's text, wordmark/emblem artwork,
  photos, WebGL code or case-study pages. Those are replaced as
  described in "Assets → Substitution plan for the build". The About
  page and the 19 case studies are NOT built.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--white` | `#FFFFFF` | `body { background-color: var(--white) }`; the only page surface |
| Background (intro) | `--black` | `#000000` | `#preloader-bg`, `#prg > div` bar fill |
| Text (primary) | `--black` | `#000000` | `body { color: var(--black) }` |
| Text (chrome) | `--white` | `#FFFFFF` | header, emblem, switcher, copyright, `#fix`; always with `mix-blend-mode: difference` → renders `#000000` on white |
| Text (muted, observed) | `--gray-observed` | `#C9C9C9` | metadata and link-hover color on About; contrast 1.66:1 on white — **not used for text in the build** |
| Text (muted, build) | `--text-muted` | `#767676` | (spec) replaces `#C9C9C9` for the category and role lines of each caption; 4.54:1 on white |
| Hairline / underline | `currentColor` | — | 1.34px solid bottom border of every underline mask |
| Hover ring | `--ring` | `rgba(0, 0, 0, 0.10)` | observed `#0000001a`, `border: .1rem solid` inset frame on a hovered plate |
| Grid overlay | `--grid-red` | `#FF0000` | observed `background: red` on the 12 overlay columns, used at opacity .15 |
| Focus ring (build) | `--focus` | `#000000` | (spec) 2px outline on plates; chrome uses `currentColor` |

Plate (thumbnail stand-in) colors — all (spec), see Substitution plan:

| Token | Value | Token | Value |
| --- | --- | --- | --- |
| `--p-stone-a` | `#D8D2C8` | `--p-stone-b` | `#8C8478` |
| `--p-pearl-a` | `#F2F2F2` | `--p-pearl-b` | `#B5B5B5` |
| `--p-pearl-c` | `#3A3A3A` | `--p-night-a` | `#1C1C1C` |
| `--p-night-b` | `#4A4A4A` | `--p-night-c` | `#9A9A9A` |
| `--p-steel-a` | `#C6CDD3` | `--p-steel-b` | `#6F7C86` |
| `--p-paper-a` | `#E9E4DA` | `--p-paper-b` | `#BFB6A6` |

- **Usage ratios (1440×900, vertical layout):** white 78 %, plates 18 %
  (all neutral, low chroma), black text/chrome 4 %, red overlay 0 %
  after the intro (the 12 columns tint ~90 % of the frame at 15 %
  opacity during the intro only).
- **Pairings (computed WCAG 2.x):**
  - `#000000` on `#FFFFFF` — 21.00:1 (all body text, chrome over white)
  - `#FFFFFF` on `#000000` — 21.00:1 (preloader count, skip link)
  - `#767676` on `#FFFFFF` — 4.54:1 (caption category/role lines, spec)
  - `#C9C9C9` on `#FFFFFF` — 1.66:1 (observed muted; fails, not used for text)
  - difference-blend chrome over darkest plate stop `#1C1C1C` renders `#E3E3E3` — 13.28:1
  - difference-blend chrome over mid plate `#8C8478` renders `#737B87` — 1.16:1 (transient; see Accessibility)
  - `#000000` on light plate stop `#D8D2C8` — 13.97:1 (reference only; plates carry no text)
- **Theme switching:** none. No dark mode, no section inversions. The
  only "inversion" is the per-pixel `mix-blend-mode: difference` of the
  fixed chrome, plus the intro moment when the chrome sits over the
  black preloader (white on black).

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (hover title) | `var(--font-sans)` | 400 | `var(--fs-display)` = `8rem` | `1` | `-0.03em` |
| H1 (preloader count) | `var(--font-sans)` | 400 | `var(--fs-h1)` = `4rem` | `1.18` | `-0.03em` |
| Wordmark | `var(--font-sans)` | 400 | `var(--fs-wordmark)` = `calc((var(--c) * 2 + var(--g) * 2) / 2.4)` | `0.74` | `-0.04em` |
| Body (all UI text) | `var(--font-sans)` | 400 | `var(--fs-body)` = `1.1rem` | `1.2` | `-0.01em` |
| Body S / caption | `var(--font-sans)` | 400 | `var(--fs-body)` = `1.1rem` | `1.2` | `-0.01em` |
| Label / button | `var(--font-sans)` | 400 | `var(--fs-body)` = `1.1rem` | `1.2` | `-0.01em` |
| Mono | — | — | — | — | N/A — no monospace on the site |

Resolved px (root font-size `max(0.694444vw, 9px)` above 842 px; fixed
`10px` at ≤ 842 px, spec):

| Token | 375 px | 768 px | 1440 px | 1920 px |
| --- | --- | --- | --- | --- |
| root `1rem` | 10px (spec override) | 10px (spec override) | 10px | 13.33px |
| `--fs-display` | 48px (mobile override `4.8rem`) | 48px | 80px | 106.67px |
| `--fs-h1` | 40px | 40px | 40px | 53.33px |
| `--fs-body` | 13px (mobile override `1.3rem`) | 13px | 11px | 14.67px |
| `--fs-wordmark` | 25.3px | 63.7px | 99.3px | 132.4px |
| `--c` (one column) | 20.42px | 52.75px | 109.17px | 145.56px |

Notes:

- **Observed values:** computed `font-size: 11px`, `line-height: 13.2px`,
  `letter-spacing: -0.11px` on almost every node; `79.9999px`,
  line-height `79.9999px`, `-2.4px` on the hover title. These match a
  1440 px viewport (1rem = 10px); v1 labelled the capture "1280 px", but
  the numbers only resolve at 1440, so 1440 is used throughout.
- **Contradiction resolved:** v1 listed "Body S / caption 0.6875rem
  (≈11px)". 0.6875rem is 6.9px at 1440, which matches nothing observed;
  the computed 11px wins, so captions use `--fs-body`.
- **text-transform:** none anywhere. Copy is sentence case; the wordmark
  is typed in capitals (`OBYS`), not transformed.
- **font-feature-settings:** `"tnum" 1` (spec) on `#header-time` and
  `#preloader-prg` so digits do not jitter while counting. Nothing else.
- **text-wrap:** `balance` (spec) on `#ho-ti`; default elsewhere.
  `hyphens: none`.
- **Split markup:** every animated line is
  `<span class="ln_"><span class="ln">text</span></span>`; `.ln_` is
  `display: block; overflow: hidden; margin: 0 -1px; padding: 0 1px`;
  `.ln` is `display: block; transform: translateY(110%)` until revealed
  (observed values: mask `overflow: hidden; margin: 0 -1px`, hidden line
  `translateY(102%)` on About and `110%` on the homepage title; the build
  uses 110% everywhere). No per-character splitting.
- **Font smoothing:** `-webkit-font-smoothing: antialiased`.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Obys (`ObysSans4.woff2`, 6,272 B, self-hosted, licensed, 400 only) | Inter Tight | 400 | `"Inter Tight", "Helvetica Neue", Arial, sans-serif` | neutral, slightly condensed neo-grotesk; large x-height that survives 11 px; tight default spacing matches the -0.01em / -0.03em tracking |

- **Contradiction resolved:** v1 calls the face "a custom serif" because
  the declared stack is `Obys, serif`, but the file is named
  `ObysSans4.woff2`. The file name is the only direct evidence of the
  design, so the build treats it as a sans. The `serif` keyword is only
  the generic fallback and MUST NOT be used.
- **Exact link (only this one):**
  `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&display=swap`
- One weight only. The build MUST NOT load or use 500/600/700 or italics.

### Spacing & radius

- **Base unit:** `1rem` (10 px at 1440). The site's own grid variables
  are the spacing system:
  - `--g: 1rem` — column gutter
  - `--m-x: 1rem` — page margin left/right
  - `--m-y: 1rem` — page margin top/bottom
  - `--c: calc((100vw - (var(--m-x) * 2 + var(--g) * 11)) / 12)` — one column
- **Column edges at 1440 (use these to check placement):** column *n*
  left edge = `m-x + (n − 1)(c + g)` = `10 + (n − 1) × 119.17` px.
  Col 1 = 10, col 2 = 129.2, col 3 = 248.3, col 4 = 367.5, col 5 = 486.7,
  col 6 = 605.8, col 7 = 725.0, col 8 = 844.2, col 9 = 963.3,
  col 10 = 1082.5, col 11 = 1201.7, col 12 = 1320.8 (right edge 1430).
- **Scale (tokens):** `--space-05: 0.5rem`, `--space-1: 1rem`,
  `--space-2: 2rem`, `--space-3: 3rem`, `--space-4: 4rem`,
  `--space-5: 5rem`, `--space-6: 6rem`, `--space-8: 8rem`,
  `--space-16: 16rem`. Observed rem values in the CSS were 0.5, 1, 1.1,
  1.3, 1.6, 2, 2.5, 3, 4, 4.9, 5, 5.2, 6, 8, 24.5, 25.2, 25.25.
- **Component sizes:** `--logo-size: 13rem` (observed emblem),
  `--logo-w: 6rem` (spec, emblem size after the intro; v1 names the
  variable but not its value), `--plate-h-h: 25.2rem` (spec use of the
  observed 25.2rem value: plate height in the horizontal layout),
  `--plate-v-w: calc(var(--c) * 2 + var(--g))` (spec: plate width in the
  vertical layout), `--prg-h: 2.5px`.
- **Section padding:** there are no stacked sections. Showcase scroll
  padding (spec): vertical layout `padding-block: 40svh`; grid layout
  `padding: 16rem var(--m-x) 12rem`; horizontal layout
  `padding-left: calc(var(--m-x) + 5 * (var(--c) + var(--g)))` (first
  plate's left edge on column 6) and `padding-right: 50vw`.
- **Radii:** none. Every computed `border-radius` is `0px`.
  `--radius-0: 0`. The build MUST NOT round anything.
- **Shadows:** none. Every computed `box-shadow` is `none`.
- **Borders / hairlines:** `--hairline: 1.34px` solid `currentColor`
  for every underline (observed 1.34px; it survives the vw-scaled rem
  and reads as one device pixel). Plate hover frame:
  `border: 0.1rem solid var(--ring)` on `::before`, `inset: 0.1rem`.
- **Z-index layers:**

| Layer | Token | Value | Source |
| --- | --- | --- | --- |
| Showcase content | `--z-content` | 1 | spec |
| Mode switcher (observed value) | `--z-switch` | 5 | observed `z-index: 5`; the build raises it to `--z-chrome` |
| `#fix`, `#ho-cp`, `#ho-ti`, `#ho-wo-mo` chrome | `--z-chrome` | 9990 | spec |
| Grid overlay `#g_` | `--z-grid` | 9995 | spec |
| Preloader `#preloader` | `--z-preloader` | 9996 | observed |
| Header `#header` | `--z-header` | 9997 | observed |
| Center preview `#ho-r` | `--z-preview` | 9998 | spec (observed 9998 on the About hover image) |
| Emblem `#logo`, top bar `#prg` | `--z-logo` | 9999 | observed |
| Skip link | `--z-skip` | 10000 | spec |

### Iconography

- **Style:** none. The site has no icon font and no icon set; direction
  is carried by words and commas, not arrows.
- **Library:** none (no Lucide, Phosphor, Material).
- **Sizes:** n/a.
- **Inventory for the build:** exactly two SVGs, both generic geometry
  written for the build (never traced from the original):
  1. **Emblem** `#logo svg`, `viewBox="0 0 400 400"`, two groups of six
     concentric circles, radii 18, 34, 50, 66, 82, 98:
     `#logo-l` centered at (150, 200), `#logo-r` centered at (250, 200);
     all `fill="none" stroke="currentColor" stroke-width="3"`. The two
     sets overlap in the middle and read as a looped contour emblem.
  2. **Favicon** (inline data URI, spec): one circle
     `<circle cx="16" cy="16" r="11" fill="none" stroke="#000000" stroke-width="3"/>`
     on a 32×32 viewBox.

Emblem markup (use verbatim):

```html
<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
  <g id="logo-l" fill="none" stroke="currentColor" stroke-width="3">
    <circle cx="150" cy="200" r="18"/><circle cx="150" cy="200" r="34"/>
    <circle cx="150" cy="200" r="50"/><circle cx="150" cy="200" r="66"/>
    <circle cx="150" cy="200" r="82"/><circle cx="150" cy="200" r="98"/>
  </g>
  <g id="logo-r" fill="none" stroke="currentColor" stroke-width="3">
    <circle cx="250" cy="200" r="18"/><circle cx="250" cy="200" r="34"/>
    <circle cx="250" cy="200" r="50"/><circle cx="250" cy="200" r="66"/>
    <circle cx="250" cy="200" r="82"/><circle cx="250" cy="200" r="98"/>
  </g>
</svg>
```

---

## Design Tokens

```css
:root {
  /* color — observed */
  --white: #FFFFFF;
  --black: #000000;
  --gray-observed: #C9C9C9;          /* not used for text in the build */
  --ring: rgba(0, 0, 0, 0.10);       /* observed #0000001a */
  --grid-red: #FF0000;
  /* color — spec */
  --text-muted: #767676;
  --focus: #000000;
  --p-stone-a: #D8D2C8;
  --p-stone-b: #8C8478;
  --p-pearl-a: #F2F2F2;
  --p-pearl-b: #B5B5B5;
  --p-pearl-c: #3A3A3A;
  --p-night-a: #1C1C1C;
  --p-night-b: #4A4A4A;
  --p-night-c: #9A9A9A;
  --p-steel-a: #C6CDD3;
  --p-steel-b: #6F7C86;
  --p-paper-a: #E9E4DA;
  --p-paper-b: #BFB6A6;
  --plate-1: linear-gradient(160deg, var(--p-stone-a) 0%, var(--p-stone-b) 100%);
  --plate-2: radial-gradient(circle at 30% 30%, var(--p-pearl-a) 0%, var(--p-pearl-b) 55%, var(--p-pearl-c) 100%);
  --plate-3: linear-gradient(180deg, var(--p-night-a) 0%, var(--p-night-b) 60%, var(--p-night-c) 100%);
  --plate-4: linear-gradient(135deg, var(--p-steel-a) 0%, var(--p-steel-b) 100%);
  --plate-5: conic-gradient(from 210deg at 50% 50%, var(--p-paper-a), var(--p-paper-b), var(--p-paper-a));

  /* type */
  --font-sans: "Inter Tight", "Helvetica Neue", Arial, sans-serif;
  --root-fs: max(0.694444vw, 9px);   /* applied to html; 10px at <=842 */
  --fs-display: 8rem;
  --fs-h1: 4rem;
  --fs-body: 1.1rem;
  --fs-wordmark: calc((var(--c) * 2 + var(--g) * 2) / 2.4);
  --lh-display: 1;
  --lh-h1: 1.18;
  --lh-body: 1.2;
  --lh-wordmark: 0.74;
  --ls-display: -0.03em;
  --ls-body: -0.01em;
  --ls-wordmark: -0.04em;

  /* grid + space */
  --g: 1rem;
  --m-x: 1rem;
  --m-y: 1rem;
  --c: calc((100vw - (var(--m-x) * 2 + var(--g) * 11)) / 12);
  --space-05: 0.5rem;
  --space-1: 1rem;
  --space-2: 2rem;
  --space-3: 3rem;
  --space-4: 4rem;
  --space-5: 5rem;
  --space-6: 6rem;
  --space-8: 8rem;
  --space-16: 16rem;

  /* component sizes */
  --logo-size: 13rem;
  --logo-w: 6rem;                    /* spec */
  --plate-v-w: calc(var(--c) * 2 + var(--g));
  --plate-h-h: 25.2rem;
  --plate-g-w: var(--c);
  --prg-h: 2.5px;
  --hairline: 1.34px;

  /* radius, shadow, border */
  --radius-0: 0;
  --shadow-none: none;
  --border-ring: 0.1rem solid var(--ring);

  /* motion */
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-quint: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-travel: cubic-bezier(0.76, 0, 0.2, 1);
  --ease-color: ease-out;
  --dur-color: 300ms;
  --dur-logo-color: 400ms;
  --dur-link: 600ms;
  --dur-ui: 800ms;
  --dur-1: 1000ms;
  --dur-slow: 1600ms;
  --dur-fill: 3500ms;
  --dur-travel: 1000ms;
  --stagger-chrome: 60ms;           /* spec */
  --stagger-copy: 80ms;             /* spec */
  --stagger-plate: 40ms;            /* spec */
  --lerp: 0.1;                      /* spec, read by JS */

  /* layers */
  --z-content: 1;
  --z-switch: 5;
  --z-chrome: 9990;
  --z-grid: 9995;
  --z-preloader: 9996;
  --z-header: 9997;
  --z-preview: 9998;
  --z-logo: 9999;
  --z-skip: 10000;

  /* breakpoints (desktop-first, use literally in @media):
     wide    : default (> 1300px)
     laptop  : (max-width: 1300px)
     tablet  : (max-width: 900px)
     mobile  : (max-width: 842px)   -> also switches to document scroll
     touch   : (hover: none)                                         */
}
```

Mobile overrides (inside `@media (max-width: 842px)`):

```css
html { font-size: 10px; }
:root {
  --fs-display: 4.8rem;
  --fs-body: 1.3rem;
  --plate-h-h: 18rem;
}
```

`html { font-size: var(--root-fs); }` above 842 px (a custom property
declared on `:root` is usable on `html` because they are the same
element).

---

## Layout & Grid

- **Max content width:** none — full-bleed. Content spans
  `100vw − 2 × --m-x`.
- **Page gutter:** `--m-x` = `--m-y` = 1rem at every breakpoint
  (10 px at 1440, 9–10 px elsewhere).
- **Grid:** 12 columns, gutter `--g`. In CSS grid form:
  `grid-template-columns: repeat(12, var(--c)); column-gap: var(--g);`
  Fixed chrome is positioned with `left: calc(var(--m-x) + (n − 1) * (var(--c) + var(--g)))`
  for column *n*.
- **Breakpoints (desktop-first; the build MUST use these exact strings):**

| Name | Query | Showcase grid columns | Grid row gap |
| --- | --- | --- | --- |
| wide | default | 12 | `6rem` (spec) |
| laptop | `@media (max-width: 1300px)` | 8 | `5rem` (observed) |
| tablet | `@media (max-width: 900px)` | 6 | `4rem` (observed) |
| mobile | `@media (max-width: 842px)` | 4 | `3rem` (observed) |

  Observed media rules for the grid layout:
  `@media (max-width: 1300px) { grid-template-columns: repeat(8, 1fr); gap: 5rem var(--g); }`,
  `@media (max-width: 900px) { … repeat(6, 1fr); gap: 4rem var(--g); }`,
  `@media (max-width: 842px) { … repeat(4, 1fr); gap: 3rem var(--g); }`.
  The 900 and 842 values are only 58 px apart; keep both, as observed.
- **Scroll model:** above 842 px `html, body { height: 100%; overflow: hidden }`
  and the active showcase layer is moved by JS (Behavior → Inertial
  scroller). At ≤ 842 px the document scrolls natively (spec — the
  original's mobile model was not captured).
- **Vertical rhythm:** observed `height: 100svh` on `.page_`, `.page`,
  `#ho-wo`, `#ho-wo-0`. No baseline grid; text blocks are single-size.

Page flow at ≥ 843 px (everything visible in one 100svh frame):

- top edge: `#prg` bar; top row: `#header` (wordmark cols 1–2, menu col 10,
  clock col 11, contact col 12) and `#fix` (cols 4–5);
- center: `#logo` emblem fixed at 50 % / 50 %, `#ho-r` preview behind it;
- body: `#ho-wo` showcase layer filling the viewport, showing one of
  `#ho-wo-0` (vertical), `#ho-wo-1` (horizontal), `#ho-wo-2` (grid);
- bottom row: `#ho-ti` hover title above `#ho-wo-mo` switcher
  (bottom-left), `#ho-cp` copyright (bottom-right);
- overlays: `#g_` red column overlay (intro only), `#preloader`.

At ≤ 842 px: `#header` fixed; then in document flow `#fix`, the active
layout, `#ho-cp`; `#ho-wo-mo` stays fixed bottom-left.

---

## Page Blueprint

### 1. Skip link (`.skip`)

- **Purpose:** keyboard bypass to the showcase (build improvement).
- **Box:** `position: fixed; top: var(--m-y); left: var(--m-x)`;
  `z-index: var(--z-skip)`; background `--black`; color `--white`;
  padding `0.6rem 1rem`; `--fs-body`.
- **Default:** `transform: translateY(-200%)`. **Focus:**
  `transform: translateY(0)`. Transition `transform var(--dur-color) var(--ease-expo)`.
- **Contents:** `<a class="skip" href="#ho-wo">` text key `skip`.
- **Responsive:** unchanged.

### 2. Top progress bar (`#prg`)

- **Purpose:** load progress, then a travelling line.
- **Box:** `position: fixed; top: 0; left: 0; width: 100%; height: var(--prg-h); overflow: hidden; z-index: var(--z-logo); pointer-events: none`.
- **Contents:** one child `<div>`: `width: 100%; height: 100%; background: var(--black); transform: translate3d(-100%, 0, 0)`.
  It is black over the black preloader, so it only becomes visible as
  the preloader lifts; this is observed behavior, keep it.
- **Motion:** child fill `-100% → 0%`, `--dur-fill` 3500ms `--ease-expo`
  (observed); outer `#prg` `translate3d(0,0,0) → translate3d(101%,0,0)`,
  `--dur-travel` 1000ms `--ease-travel` (observed duration and curve;
  direction spec) after the preloader lifts.
- **Responsive:** unchanged.

### 3. Preloader (`#preloader`)

- **Purpose:** cover the frame while the page "loads"; count 0 → 100.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-preloader); pointer-events: all`.
- **Contents:**
  1. `#preloader-bg` — `position: absolute; inset: 0; background: var(--black)`.
  2. `#preloader-prg` — `position: absolute; right: var(--m-x); top: 50%; transform: translateY(-50%)`;
     H1 role (`--fs-h1` 4rem, lh 1.18, -0.03em — size is spec), color
     `--white`, `mix-blend-mode: difference`, `font-feature-settings: "tnum" 1`,
     right-aligned (observed: vertically centered, right-aligned to
     `--m-x`). Text: integer 0–100, no `%` sign (observed).
- **Decoration:** none.
- **Motion:** Behavior → Preloader & intro.
- **Responsive:** unchanged; at ≤ 842 px the count is 40px.

### 4. Red column overlay (`#g_`)

- **Purpose:** exposes the 12-column grid during the intro.
- **Box:** `position: fixed; inset: 0; padding: 0 var(--m-x); z-index: var(--z-grid); pointer-events: none; opacity: 1`.
- **Contents:** `#g` — `display: flex; gap: var(--g); height: 100%`;
  12 child `<div>`s, each `flex: 1; height: 100%; background: var(--grid-red); opacity: 0.15`.
- **States:** `#g_.is-off { opacity: 0 }` with
  `transition: opacity var(--dur-1) var(--ease-expo)`.
  `#g_.is-dev` (spec, toggled by the `G` key) sets `opacity: 1` again and
  the columns to `opacity: 0.3` (observed `.g_o` value).
- **Responsive:** at ≤ 842 px hide `#g > div:nth-child(n+5)` so 4
  columns remain, matching the 4-column grid.

### 5. Center emblem (`#logo`)

- **Purpose:** the studio's mark, dead-center over everything.
- **Box:** `position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: var(--z-logo); pointer-events: none; color: var(--white); mix-blend-mode: difference`.
- **Contents:** the emblem SVG (Iconography). `#logo > svg { display: block; width: var(--logo-size); aspect-ratio: 1 }`.
- **States:** `.is-intro` (no transitions; width `--logo-size` 13rem),
  `.is-on` (width `--logo-w` 6rem), `.is-spread` (groups part).
- **Motion:** `svg` width `var(--dur-slow) var(--ease-quint)`; `#logo-l`,
  `#logo-r` `transform var(--dur-1) var(--ease-expo)`; `color var(--dur-logo-color) var(--ease-color)`.
  `.is-spread #logo-l { transform: translateX(-137%) }`,
  `.is-spread #logo-r { transform: translateX(137%) }` — set
  `transform-box: fill-box` on both groups so % refers to the group box.
  `.is-intro, .is-intro * { transition: none }`.
- **Responsive:** at ≤ 842 px `--logo-w` stays 6rem (60 px).

### 6. Header (`#header`)

- **Purpose:** wordmark, menu, clock, contact.
- **Box:** `position: fixed; top: var(--m-y); left: var(--m-x); right: var(--m-x); z-index: var(--z-header); display: flex; justify-content: space-between; align-items: flex-start; color: var(--white); mix-blend-mode: difference; pointer-events: none` (links re-enable `pointer-events: auto`).
- **Grid placement (≥ 843):** `#header-title` cols 1–2 (+ one gutter);
  `#header-right` = three cells of width `var(--c)` at cols 10, 11, 12,
  `display: flex; gap: var(--g)`; each cell left-aligned text.
- **Contents:**
  1. `a#header-title` (`href="#ho-wo"`, `aria-label="Obys, home"`) →
     `.ln_ > span.ln.wm` text key `header.wordmark`; Wordmark role; width
     `calc(var(--c) * 2 + var(--g) * 2)`; left-aligned;
     `transform-origin: 0 0`; `display: block; white-space: nowrap`.
  2. `#header-right`:
     - `nav#header-menu[aria-label="Primary"]` (width `var(--c)`): two
       `a.hm` links, keys `nav.work`, `nav.about`, separated by one
       space; Label role; each `display: inline-block; position: relative`.
       The comma after "Work" is part of the copy string (spec
       simplification of the observed `::after { content: ", " }`).
       The current link (`Work,`) has class `is-on` and
       `aria-current="page"`.
     - `#header-time` (width `var(--c)`): `<span class="tz">CET</span> <time>09:41 AM</time>`,
       keys `time.label`, `time.format`; Body role; `"tnum" 1`.
     - `#header-contact_` (width `var(--c)`): `a#header-contact.mask`
       (`href="mailto:hello@studio.example"`), key `nav.contact`.
  Each text child is wrapped in `.ln_ > .ln` for the intro reveal.
- **Decoration:** underline masks (Components → Menu link, Mask link).
- **Motion:** intro reveal (timeline step 5); `.is-shrink` on
  `#header-title`: `.wm { transform: scale(0.17) }`,
  `transition: transform var(--dur-ui) var(--ease-expo)` (observed
  `max-width` 0.8s expo from 2c+2g to 4.05rem; 4.05rem ÷ 23.83rem ≈ 0.17).
- **Responsive:** ≤ 842 px: `#header-time` `display: none`;
  `#header-right` cells `width: auto` with `gap: 1.6rem`;
  wordmark stays `--fs-wordmark` (≈25 px at 375).

### 7. Studio note (`#fix`)

- **Purpose:** two-sentence studio statement + contact line.
- **Box (≥ 843):** `position: fixed; top: var(--m-y); left: calc(var(--m-x) + 3 * (var(--c) + var(--g)))`
  (column 4, x = 367.5 px at 1440); `width: calc(var(--c) * 2 + var(--g))`
  (cols 4–5, 228.3 px); `z-index: var(--z-chrome); color: var(--white); mix-blend-mode: difference`.
  Placement on cols 4–5 is (spec): v1 records `#fix` at the top of the
  page but not its columns.
- **Contents (all Body role, left-aligned):**
  1. `p.fix-p.ln_ > span.ln` key `fix.p1` (one block mask for the whole
     paragraph, not per line).
  2. `p.fix-co.ln_ > span.ln`: `span` key `fix.label`, a space, then
     `a.mask#fix-co-em[href="mailto:hello@studio.example"]` key
     `fix.email` (Components → Mask link). `margin-top: 1.2em`.
- **Motion:** intro reveal (timeline step 6).
- **Responsive:** ≤ 842 px: `position: static; width: auto; color: var(--black); mix-blend-mode: normal; padding: 9rem var(--m-x) 3rem; max-width: 34ch`.

### 8. Showcase (`#ho-wo`)

- **Purpose:** the 19 project plates in one of three layouts.
- **Box (≥ 843):** `position: fixed; inset: 0; z-index: var(--z-content); overflow: hidden`.
  Contains three layout containers `.lay`; only the one with `.is-on`
  is `display: block` (others `display: none`, observed instant swap).
- **Box (≤ 842):** `position: static; overflow: visible`.
- **Children:** `#ho-wo-0`, `#ho-wo-1`, `#ho-wo-2` (below), each with an
  inner `.track` that JS translates.

#### 8a. Vertical layout (`#ho-wo-0`, default)

- **Box:** `.track` is a `<ul>`: `display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-5)` (spec);
  `padding: 40svh 0`; translated on Y by the inertial scroller.
- **Grid placement:** each `li.it` has `position: relative; margin-left: calc(var(--m-x) + 5 * (var(--c) + var(--g)))`
  (column 6) and width `--plate-v-w` (cols 6–7, centered on the
  viewport: left 605.8 px, right 834.2 px at 1440).
- **Contents per item:** `a.pl` (plate link) containing
  `span.pl-img` (gradient plate, `aspect-ratio: var(--ar)`, width 100 %)
  and `span.pl-cap` (caption). Caption: `position: absolute; left: calc(100% + var(--g)); top: 0; width: calc(var(--c) * 2 + var(--g))`
  (cols 8–9); line 1 `span.pl-n` (serial `01`…`19`) + space + `span.pl-t`
  name (Body, `--black`); line 2 `span.pl-me` category (Body,
  `--text-muted`); line 3 `span.pl-ro` role (Body, `--text-muted`).
- **Aspect rhythm (observed five-step cycle):** item *i* (1-based) uses
  `--ar` = `[1, 0.8, 1, 0.67, 1.5][(i − 1) % 5]` (width ÷ height).
- **Responsive (≤ 842):** `li.it` `margin: 0 auto`; width
  `calc(((100vw - 2 * var(--m-x) - 3 * var(--g)) / 4) * 2 + var(--g))`
  (≈172.5 px at 375); caption moves below: `position: static; margin-top: 0.8rem; width: auto`;
  `.track` padding `2rem 0 8rem`; `gap: 4rem`; `align-items: stretch`.

#### 8b. Horizontal layout (`#ho-wo-1`)

- **Box:** `.track` `display: flex; flex-direction: row; align-items: center; gap: var(--g); height: 100svh; width: max-content`;
  `padding-left: calc(var(--m-x) + 5 * (var(--c) + var(--g)))`; `padding-right: 50vw`;
  translated on X by the inertial scroller (wheel `deltaY` and `deltaX`
  both map to X).
- **Contents per item:** `li.it > a.pl` with `span.pl-img` of
  `height: var(--plate-h-h)` (25.2rem = 252 px at 1440), `width: auto`
  and `aspect-ratio: var(--ar)`; caption below
  (`display: block; margin-top: 0.6rem`): serial + name on one line
  (`.pl-me`, `.pl-ro` hidden in this layout).
- **Responsive (≤ 842):** `#ho-wo-1` `overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none`;
  `.track` `height: auto; padding: 2rem var(--m-x) 8rem`;
  plates `scroll-snap-align: start`; `--plate-h-h: 18rem`.

#### 8c. Grid layout (`#ho-wo-2`)

- **Box:** `.track` `display: grid; grid-template-columns: repeat(12, var(--c)); column-gap: var(--g); row-gap: var(--space-6)`;
  `padding: var(--space-16) var(--m-x) 12rem`; translated on Y.
- **Placement:** each `a.pl` sets `grid-column: var(--gc) / span 1; grid-row: var(--gr)`
  from the table below (spec placement; v1 observed per-card `--gc`/`--gr`
  variables but not their values). Plate width `var(--c)`, aspect `--ar`,
  `align-self: start`. No caption in grid mode (`.pl-cap` hidden; the
  title shows in `#ho-ti`).

| # | `--gr` | `--gc` (12) | `--gc8` | `--gc6` | `--gc4` |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 1 | 1 | 1 |
| 2 | 1 | 8 | 6 | 5 | 3 |
| 3 | 2 | 5 | 3 | 2 | 2 |
| 4 | 2 | 11 | 8 | 6 | 4 |
| 5 | 3 | 1 | 2 | 1 | 1 |
| 6 | 3 | 7 | 5 | 4 | 3 |
| 7 | 4 | 4 | 4 | 3 | 2 |
| 8 | 4 | 10 | 7 | 6 | 4 |
| 9 | 5 | 3 | 1 | 2 | 1 |
| 10 | 5 | 12 | 8 | 5 | 4 |
| 11 | 6 | 6 | 3 | 1 | 2 |
| 12 | 6 | 9 | 6 | 4 | 3 |
| 13 | 7 | 2 | 2 | 2 | 1 |
| 14 | 7 | 10 | 7 | 6 | 3 |
| 15 | 8 | 5 | 4 | 3 | 2 |
| 16 | 8 | 12 | 8 | 5 | 4 |
| 17 | 9 | 1 | 1 | 1 | 1 |
| 18 | 9 | 8 | 5 | 4 | 4 |
| 19 | 10 | 6 | 4 | 3 | 2 |

  At ≤ 1300 use `--gc8`, ≤ 900 `--gc6`, ≤ 842 `--gc4` (set all four as
  inline custom properties on each plate; the CSS picks one per
  breakpoint, e.g. `@media (max-width: 1300px) { #ho-wo-2 .pl { grid-column: var(--gc8) / span 1 } }`).
  The observed `.ho-wo-2-empty` filler cells are replaced by this
  explicit placement and MUST NOT be built.
- **Responsive:** ≤ 1300: `grid-template-columns: repeat(8, 1fr); row-gap: 5rem`;
  ≤ 900: `repeat(6, 1fr); row-gap: 4rem`; ≤ 842: `repeat(4, 1fr); row-gap: 3rem; padding: 2rem var(--m-x) 8rem`, native scroll.

### 9. Center preview (`#ho-r`)

- **Purpose:** larger view of the hovered plate, opening at the center.
- **Box:** `figure#ho-r` `position: fixed; top: 50%; left: 50%; width: var(--c); aspect-ratio: var(--ar, 0.8); margin: 0; transform: translate(-50%, -50%); z-index: var(--z-preview); pointer-events: none; overflow: hidden; clip-path: inset(50%); will-change: clip-path, transform`.
- **Contents:** `div.ho-r-img` — `position: absolute; inset: 0; background: var(--plate-bg); transform: scale(1.15); will-change: transform`.
- **States:** `#ho-r.is-on { clip-path: inset(0%) }` (`var(--dur-ui) var(--ease-expo)`);
  `#ho-r.is-on .ho-r-img { transform: scale(1) }` (`var(--dur-slow) var(--ease-expo)`).
- **Responsive:** `display: none` at ≤ 842 px and on `(hover: none)`.

### 10. Hover title (`#ho-ti`)

- **Purpose:** the hovered project's name at display size.
- **Box:** `position: fixed; left: var(--m-x); bottom: calc(var(--m-y) + 2.6rem); z-index: var(--z-chrome); color: var(--white); mix-blend-mode: difference; pointer-events: none; max-width: calc(var(--c) * 8 + var(--g) * 7)`.
- **Contents:** `p.ho-ti-me` (Body: `NN / category`) above
  `p.ho-ti-t` (Display role, `text-wrap: balance`); both wrapped
  `.ln_ > .ln`; `aria-hidden="true"` on `#ho-ti` (the plate link
  already carries the name).
- **Motion:** on hover-in, swap text then `.ln` `translateY(110%) → 0`
  (`var(--dur-ui) var(--ease-expo)`, meta 0 ms, title 60 ms delay); on
  hover-out `.ln` back to `translateY(110%)` (`400ms var(--ease-expo)`, spec).
- **Responsive:** `display: none` at ≤ 842 px and on `(hover: none)`.

### 11. Layout switcher (`#ho-wo-mo`)

- **Purpose:** choose the layout.
- **Box:** `position: fixed; left: var(--g); bottom: var(--g); z-index: var(--z-chrome)`
  (observed `z-index: 5` on the original; raised (spec) so it stays
  above the fixed showcase layer); `display: flex; gap: 0.4em; color: var(--white); mix-blend-mode: difference`.
- **Contents:** three `button.mo` (`type="button"`, `aria-pressed`),
  keys `mode.v`, `mode.h`, `mode.g`; Label role; each with an
  underline mask (Components → Layout switcher button).
- **Motion:** with `html.js`, `#ho-wo-mo` starts `opacity: 0` and gets
  `opacity: 1` at intro step 6.
- **Responsive:** unchanged position; at ≤ 842 px each button gets
  `padding: 1.4rem 0.8rem; margin: -1.4rem -0.8rem` so the tap target
  is ≥ 44 px tall (spec).

### 12. Copyright (`#ho-cp`)

- **Purpose:** rights line.
- **Box:** `footer#ho-cp` `position: fixed; right: var(--m-x); bottom: var(--m-y); z-index: var(--z-chrome); color: var(--white); mix-blend-mode: difference; text-align: right`.
- **Contents:** `p.ln_ > span.ln` key `cp.line`, Body role.
- **Responsive:** ≤ 842 px `position: static; color: var(--black); mix-blend-mode: normal; text-align: left; padding: 0 var(--m-x) 6rem`.

### DOM skeleton

```html
<body>
  <a class="skip" href="#ho-wo"></a>
  <div id="prg" aria-hidden="true"><div></div></div>
  <div id="preloader" aria-hidden="true">
    <div id="preloader-bg"></div>
    <div id="preloader-prg">0</div>
  </div>
  <div id="g_" aria-hidden="true"><div id="g"><div></div>…×12</div></div>
  <div id="logo" class="is-intro" aria-hidden="true"><svg>…</svg></div>
  <header id="header">
    <a id="header-title" href="#ho-wo" aria-label="Obys, home">
      <span class="ln_"><span class="ln wm"></span></span>
    </a>
    <div id="header-right">
      <nav id="header-menu" aria-label="Primary">
        <span class="ln_"><span class="ln">
          <a class="hm is-on" href="#ho-wo" aria-current="page"><span class="hm-t"></span></a>
          <a class="hm" href="#fix"><span class="hm-t"></span></a>
        </span></span>
      </nav>
      <div id="header-time" aria-label="">
        <span class="ln_"><span class="ln"><span class="tz"></span> <time></time></span></span>
      </div>
      <div id="header-contact_">
        <span class="ln_"><span class="ln">
          <a id="header-contact" class="mask" href="mailto:hello@studio.example"><span class="mask-t"></span><span class="l"><span></span></span></a>
        </span></span>
      </div>
    </div>
  </header>
  <main id="main">
    <section id="fix" aria-label="Studio" tabindex="-1">
      <p class="fix-p ln_"><span class="ln"></span></p>
      <p class="fix-co ln_"><span class="ln"><span></span> <a id="fix-co-em" class="mask" href="mailto:hello@studio.example"><span class="mask-t"></span><span class="l"><span></span></span></a></span></p>
    </section>
    <section id="ho-wo" aria-label="Selected work" tabindex="-1">
      <div id="ho-wo-0" class="lay is-on" data-axis="y">
        <ul class="track">
          <li class="it" style="--ar:1;--plate-bg:var(--plate-1)">
            <a class="pl" href="#ho-wo" aria-label="" data-t="" data-me="">
              <span class="pl-img"></span>
              <span class="pl-cap"><span class="pl-n"></span> <span class="pl-t"></span><span class="pl-me"></span><span class="pl-ro"></span></span>
            </a>
          </li>
          <!-- …19 items -->
        </ul>
      </div>
      <div id="ho-wo-1" class="lay" data-axis="x"><ul class="track"><!-- 19 li.it --></ul></div>
      <div id="ho-wo-2" class="lay" data-axis="y"><div class="track"><!-- 19 a.pl with --gr --gc --gc8 --gc6 --gc4 --></div></div>
    </section>
    <figure id="ho-r" aria-hidden="true"><div class="ho-r-img"></div></figure>
    <div id="ho-ti" aria-hidden="true">
      <p class="ho-ti-me ln_"><span class="ln"></span></p>
      <p class="ho-ti-t ln_"><span class="ln"></span></p>
    </div>
    <div id="ho-wo-mo" role="group" aria-label="Layout">
      <button class="mo is-on" type="button" aria-pressed="true" data-mode="0"><span class="mask-t"></span><span class="l"><span></span></span></button>
      <button class="mo" type="button" aria-pressed="false" data-mode="1"><span class="mask-t"></span><span class="l"><span></span></span></button>
      <button class="mo" type="button" aria-pressed="false" data-mode="2"><span class="mask-t"></span><span class="l"><span></span></span></button>
    </div>
  </main>
  <footer id="ho-cp"><p class="ln_"><span class="ln"></span></p></footer>
  <script src="../../js/obys/script.js" defer></script>
</body>
```

All 3 × 19 plates are written in the HTML (not generated), so the page
is complete without JS. (Acceptable alternative: write the 19 vertical
items in HTML and have JS clone them into `#ho-wo-1` and `#ho-wo-2` when
those tracks are empty — but the HTML-only version is preferred.)

---

## Components

### Mask link (`.mask` + `.l`)

The site's main link primitive: a 1.34px line that slides in from the
left under the text.

- **Anatomy:** `a.mask` (or `button.mo`) → `span.mask-t` (text) +
  `span.l` (`display: block; overflow: hidden; height: 3px; margin-top: 1px`)
  → inner `span` (`display: block; width: 100%; height: 1px; border-bottom: var(--hairline) solid currentColor; transform: translateX(-100.1%)`).
- **Sizes:** line width = text width (`a.mask` is `display: inline-block`).
- **Tokens:** `--hairline`, `--dur-link`, `--dur-ui`, `--ease-expo`.

| State | Background | Text | Border / ring | Transform (`.l > span`) | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | `translateX(-100.1%)` | `transform var(--dur-link) var(--ease-expo)` |
| Hover | none | inherit | none | `translateX(0)` | same |
| Focus-visible | none | inherit | `outline: 1px solid currentColor; outline-offset: 3px` | `translateX(0)` | same |
| Active / pressed | none | inherit | none | `translateX(0)` | same |
| Current (`.is-on`) | none | inherit | none | `translateX(0)`, stays | `var(--dur-ui) var(--ease-expo)` |

On hover-out the line slides back to the left (it reverses; observed
mask behavior).

```html
<a class="mask" href="mailto:hello@studio.example">
  <span class="mask-t">hello@studio.example</span>
  <span class="l"><span></span></span>
</a>
```

### Menu link (`#header-menu .hm`)

Observed separately: the menu underline is a `scaleX` line whose
origin flips.

- **Anatomy:** `a.hm` (`position: relative; display: inline-block`) →
  `span.hm-t` (`position: relative; display: inline-block`) with
  `::before`: `content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: var(--hairline); background: currentColor; transform: scaleX(0); transform-origin: right`.
  The comma in `Work,` is inside `.hm-t`, so the line also underlines
  the comma (accepted).

| State | Background | Text | Border / ring | Transform (`::before`) | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | `scaleX(0)`, origin right | `transform var(--dur-ui) var(--ease-quint)` |
| Hover | none | inherit | none | `scaleX(1)`, origin left | same |
| Focus-visible | none | inherit | `outline: 1px solid currentColor; outline-offset: 3px` | `scaleX(1)`, origin left | same |
| Active | none | inherit | none | `scaleX(1)` | same |
| Current (`.is-on`) | none | inherit | none | `scaleX(1)` | same |

### Plate (`a.pl`)

- **Anatomy:** `a.pl` (`display: block; position: relative; color: var(--black)`)
  → `span.pl-img` (`display: block; width: 100%; aspect-ratio: var(--ar); background: var(--plate-bg)`);
  `a.pl::before` frame; caption spans as per layout.
- **Sizes:** see Page Blueprint 8a/8b/8c.
- **Tokens:** `--ring`, `--focus`, `--ease-expo`, `--dur-ui`.
- **Reveal:** with `html.js`, plates start `opacity: 0` (observed) and
  get `.is-in` (`opacity: 1`, `transition: opacity var(--dur-ui) var(--ease-expo)`)
  when first visible (Behavior → Plate reveal).

| State | Background | Text (caption) | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `var(--plate-bg)` | `--black` / `--text-muted` | `::before` `position: absolute; inset: 0.1rem; border: var(--border-ring); opacity: 0; z-index: 1` | none | `opacity var(--dur-ui) var(--ease-expo)` |
| Hover (`.is-hv`) | same | same | `::before` `opacity: 1` | none | same; also opens `#ho-r`, spreads `#logo`, fills `#ho-ti` |
| Focus-visible | same | same | `outline: 2px solid var(--focus); outline-offset: 4px` + `::before` `opacity: 1` | none | same as hover (focus triggers the same preview) |
| Active | same | same | `::before` `opacity: 1` | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

Note: the `::before` frame's `inset` puts it over the image only when
`.pl-img` is the first box; in the vertical layout the caption is
absolutely positioned outside, so the frame matches the image. In the
horizontal layout give `::before` `bottom: calc(1.32em + 0.6rem + 0.1rem)`
so it stops above the caption.

```html
<li class="it" style="--ar:0.8;--plate-bg:var(--plate-2)">
  <a class="pl" href="#ho-wo" aria-label="Nightfield Records, music, culture, 2020"
     data-t="Nightfield Records" data-me="02 / Music, Culture">
    <span class="pl-img"></span>
    <span class="pl-cap">
      <span class="pl-n">02</span> <span class="pl-t">Nightfield Records</span>
      <span class="pl-me">Music, Culture</span>
      <span class="pl-ro">Identity, Web Design</span>
    </span>
  </a>
</li>
```

Caption children are `display: block` except `.pl-n` and `.pl-t`
(inline on line 1).

### Layout switcher button (`button.mo`)

Uses the Mask link anatomy: `span.mask-t` + `span.l > span`.
`font: inherit; letter-spacing: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer`.

| State | Background | Text | Border / ring | Transform (`.l > span`) | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | `translateX(-100.1%)` | `transform var(--dur-ui) var(--ease-expo)` |
| Hover | none | inherit | none | `translateX(0)` | same |
| Focus-visible | none | inherit | `outline: 1px solid currentColor; outline-offset: 3px` | `translateX(0)` | same |
| Active / pressed | none | inherit | none | `translateX(0)` | same |
| Current (`.is-on`, `aria-pressed="true"`) | none | inherit | none | `translateX(0)` | same |

Clicking the current button does nothing.

### Clock (`#header-time`)

- **Anatomy:** `span.tz` (`CET`) + space + `<time>` (`hh:mm AM`).
- Body role, `"tnum" 1`, no hover state, not focusable.
- `aria-label` on the wrapper: key `time.aria`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit (white + difference) | none | none | none |
| Hover / Focus / Active / Disabled | n/a (not interactive) | — | — | — | — |

### Emblem (`#logo`)

Decorative only (`aria-hidden="true"`, `pointer-events: none`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| `.is-intro` | none | white + difference | none | svg width 13rem | none |
| `.is-on` | none | same | none | svg width 6rem | width 1600ms quint |
| `.is-on.is-spread` | none | same | none | groups `translateX(∓137%)` | transform 1000ms expo |
| Hover / Focus | n/a | — | — | — | — |

### Preloader count (`#preloader-prg`)

Text node updated by JS; no interactive states.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Custom WebGL2 renderer | hand-rolled | `gl.createShader`, `gl.createProgram`, `gl.attachShader`, `gl.compileShader`, `uniformMatrix4fv`, `TRIANGLE_STRIP` in `js/d__3a9ec2c8.js`; `getContext("webgl2", { antialias: true, alpha: true })` on `canvas#gl` | draws the project images behind the DOM; two passes per frame (fill + a second pass, likely blur); no `THREE.`, `PIXI.`, `babylon` |
| requestAnimationFrame loop | native | single RAF loop class in the bundle | drives canvas and scroll |
| IntersectionObserver | native | one `IntersectionObserver` in `js/d__3a9ec2c8.js` | line reveals, plate opacity, lazy images |
| Lazy image loader | hand-rolled | `querySelector('img[data-src]')` | swaps `data-src` → `src` on intersection |
| Custom router | hand-rolled | `d.json?d=d` with `rts`, `c`, `dta` maps (`/` → `ho`, `/about` → `ab`, `/404` → `nf`, `/work/<slug>` → `wo`) | swaps `<main>` in place; no barba/swup |
| Google Analytics 4 | gtag | `googletagmanager.com/gtag/js` + 477 KB container | telemetry only; no design impact |

Not present: GSAP, Three.js, Lenis, Locomotive Scroll, Lottie, jQuery,
Tailwind, any framework.

**Build allowances:**

- The sample MUST be vanilla JS. No CDN scripts. The WebGL image layer
  is replaced by DOM plates with CSS gradients (Substitution plan); the
  inertial scroll is a ~40-line lerp (Behavior → Inertial scroller).
- No `<canvas>` is needed. The build MUST NOT add a WebGL or 2D canvas
  scene, film grain or noise (not observed).
- If `script.js` fails to run, the page must still render: plates
  visible, vertical layout shown, document scroll enabled
  (Behavior → No-JS baseline).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| — none observed — | `css/d__1bf8cefd.css` contains no `@keyframes` | — | — | — |

The original animates exclusively with `transition` declarations
toggled by classes. The build MUST do the same and MUST NOT add any
`@keyframes` rule. Full transition catalog (observed unless marked):

| Selector (build) | Property | Duration | Easing | Trigger | Source line |
| --- | --- | --- | --- | --- | --- |
| `#logo` | `color` | 400ms | `ease-out` | JS | inline style |
| `#logo > svg` | `width` | 1600ms | `--ease-quint` | `.is-on` | `d.css:22` |
| `#logo-l`, `#logo-r` | `transform` | 1000ms | `--ease-expo` | `.is-spread` | `d.css:27,29` |
| `#header-title .wm` | `transform` (was `max-width`) | 800ms | `--ease-expo` | `.is-shrink` | `d.css:47` |
| `.hm-t::before` | `transform` | 800ms | `--ease-quint` | hover / `.is-on` | `d.css:65` |
| `.mask .l > span` | `transform` | 600ms | `--ease-expo` | hover | `d.css:87` |
| `.mo .l > span` | `transform` | 800ms | `--ease-expo` | `.is-on` / hover | `d.css:99` |
| `#ho-r` | `clip-path` | 800ms | `--ease-expo` | `.is-on` | `d.css:219` |
| `#ho-r .ho-r-img` | `transform` | 1600ms | `--ease-expo` | `.is-on` | `d.css:223` |
| `#prg` | `transform` | 1000ms | `--ease-travel` | intro end | inline |
| `#prg > div` | `transform` | 3500ms | `--ease-expo` | load | inline |
| `.ln` | `transform` | 800ms | `--ease-expo` | `.is-in` on `.ln_` | (spec duration) |
| `a.pl` | `opacity` | 800ms | `--ease-expo` | `.is-in` | (spec duration) |
| `a.pl::before` | `opacity` | 800ms | `--ease-expo` | `.is-hv`, `:focus-visible` | (spec duration) |
| `#g_` | `opacity` | 1000ms | `--ease-expo` | `.is-off` | (spec) |
| `#preloader-bg` | `transform` | 1000ms | `--ease-travel` | `.is-out` | (spec) |
| `#ho-wo-mo` | `opacity` | 800ms | `--ease-expo` | `.is-in` | (spec) |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla (setTimeout + class toggles) | `intro` | `DOMContentLoaded` | preloader count, bar, emblem shrink, chrome reveal, grid fade |
| vanilla (rAF) | `count` | intro step 1 | integer 0 → 100 over 3500ms, eased |
| vanilla (rAF lerp) | `scroller` | wheel / touch / keys | inertial translate of the active `.track` |
| vanilla (class toggles) | `preview` | `pointerenter` / `focus` on `a.pl` | `#ho-r.is-on`, `#logo.is-spread`, `#ho-ti` swap |
| vanilla (setInterval 1000ms) | `clock` | load | observed 1 s update |
| IntersectionObserver | `plate-reveal` | plate enters viewport | `.is-in`, stagger by index within a batch |

**Timeline `intro`** (t = 0 at `DOMContentLoaded`; timings are (spec)
except where marked observed):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 50 | 3500 (observed) | `#prg > div` | `translate3d(-100%,0,0)` → `translate3d(0,0,0)` | `--ease-expo` | — |
| 1b | 50 | 3500 | `#preloader-prg` | text `0` → `100` (value = round(100 × ease(t))) | `easeOutQuart` in JS | — |
| 2 | 3600 | 1000 | `#preloader-bg` | `translateY(0)` → `translateY(-100%)` | `--ease-travel` | — |
| 2b | 3600 | 300 | `#preloader-prg` | `opacity 1 → 0` | `linear` | — |
| 3 | 3600 | 1600 (observed) | `#logo > svg` | width `13rem` → `6rem` (remove `.is-intro`, add `.is-on` one frame later) | `--ease-quint` | — |
| 4 | 3700 | 1000 (observed) | `#prg` | `translate3d(0,0,0)` → `translate3d(101%,0,0)` | `--ease-travel` | — |
| 5 | 3800 | 800 | `#header .ln_` | child `.ln` `translateY(110%)` → `translateY(0)` | `--ease-expo` | 60ms in DOM order (wordmark, menu, clock, contact) |
| 6 | 3900 | 800 | `#fix .ln_`, `#ho-cp .ln_`, `#ho-wo-mo` | same (`#ho-wo-mo`: opacity 0 → 1) | `--ease-expo` | 80ms |
| 7 | 4000 | 800 | visible `a.pl` | `opacity 0 → 1` | `--ease-expo` | 40ms |
| 8 | 4200 | 1000 | `#g_` | `opacity 1 → 0` (add `.is-off`) | `--ease-expo` | — |
| 9 | 4700 | — | `#preloader` | `display: none`; add `html.is-ready` | — | — |

Reveal mechanism: add `.is-in` to the `.ln_` (with
`style.transitionDelay` on its `.ln` for the stagger); CSS:
`.ln_.is-in > .ln { transform: translateY(0) }`.

`easeOutQuart(t) = 1 - Math.pow(1 - t, 4)` is the JS stand-in for the
`--ease-expo` curve when sampling the count (spec; close enough that the
number and the bar arrive together).

**Timeline `preview`** (per hover, observed durations):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 800 | `#ho-r` | `clip-path: inset(50%)` → `inset(0%)` | `--ease-expo` |
| 1b | 0 | 1600 | `#ho-r .ho-r-img` | `scale(1.15)` → `scale(1)` | `--ease-expo` |
| 2 | 0 | 1000 | `#logo-l` / `#logo-r` | `translateX(0)` → `∓137%` | `--ease-expo` |
| 3 | 0 | 800 | `#ho-ti .ho-ti-me .ln` | `translateY(110%)` → `0` | `--ease-expo` |
| 3b | 60 | 800 | `#ho-ti .ho-ti-t .ln` | same | `--ease-expo` |
| out | 0 | 800 / 1600 / 1000 / 400 | all of the above | reverse | `--ease-expo` |

### Page transitions

N/A for the one-page sample. (Observed: the in-place router swaps
`<main>` while the preloader covers the frame, then new lines reveal
via the `.ln` masks. The sample has no routes, so it is not built.)

---

## Behavior & State

### Preloader & intro

- **Elements:** `html`, `#preloader`, `#preloader-bg`, `#preloader-prg`,
  `#prg`, `#logo`, `#g_`, `#header .ln_`, `#fix .ln_`, `#ho-cp .ln_`,
  `#ho-wo-mo`, `a.pl`.
- **State:** `html.js` (set by the first line of script.js),
  `html.is-ready` (after step 9). `#logo` classes `is-intro` → `is-on`.
  `#preloader-bg.is-out`, `#g_.is-off`, `#prg.is-fill`, `#prg.is-gone`.
- **Events:** `DOMContentLoaded` → `runIntro()`.
- **Pseudo-code:**
  1. `document.documentElement.classList.add('js')` (top of script, before DOMContentLoaded).
  2. If reduced motion: set count text `100`, add every end-state class
     at once (`.is-in` on all `.ln_`, `#logo.is-on`, `#g_.is-off`,
     `#prg.is-gone`), `#preloader` `display: none`, `html.is-ready`, return.
  3. At 50ms add `#prg.is-fill` (CSS moves the child to 0) and start
     `count()`: in rAF, `t = min(1, (now - t0) / 3500)`;
     `v = 1 - Math.pow(1 - t, 4)`; write `String(Math.round(v * 100))`.
  4. Schedule steps 2–9 with `setTimeout` at the start times above.
- **Edge cases:** resize during intro: no effect. Tab hidden: timers
  still fire; acceptable. No-JS: see No-JS baseline.

### Clock

- **Elements:** `#header-time time`.
- **State:** `fmt` (an `Intl.DateTimeFormat`).
- **Events:** load → `tick()`; `setInterval(tick, 1000)` (observed 1 s).
- **Pseudo-code:**
  `fmt = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Europe/Berlin' })`;
  `tick = () => { el.textContent = fmt.format(new Date()); }` → e.g. `09:41 AM`.
- **Edge cases:** wrap creation in `try/catch`; on failure use
  `new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })`;
  never `console.error` outside `catch`.

### Layout switch

- **Elements:** `#ho-wo-mo .mo`, `#ho-wo .lay`.
- **State:** `mode` = 0 | 1 | 2 (initial 0). Classes: `.lay.is-on`,
  `.mo.is-on` + `aria-pressed`. `document.body.dataset.mode`.
- **Events:** `click` on `.mo` → `setMode(Number(btn.dataset.mode))`.
- **Pseudo-code:**
  1. If `n === mode` return.
  2. `hidePreview()`.
  3. Toggle `.is-on` on layouts and buttons; update `aria-pressed`.
  4. Reset the scroller: `track` = new layout's `.track`,
     `axis` = its `data-axis`, `target = current = 0`, recompute `max`.
  5. Remove `.is-in` from the new layout's plates and re-observe them
     so they fade in again (observed: cards still animate in after an
     instant swap).
  6. At ≤ 842 px: `document.getElementById('ho-wo').scrollIntoView({ block: 'start' })`.
- **Edge cases:** keyboard: native buttons, Enter/Space work. Reduced
  motion: plates appear without fade.

### Inertial scroller (stand-in for the WebGL scroll)

- **Elements:** the active `.lay .track`; `#header-title`.
- **State:** `target = 0`, `current = 0`, `max = 0`, `axis = 'y'|'x'`,
  `enabled = matchMedia('(min-width: 843px)').matches`, `lastTouch = null`.
- **Events:**
  - `wheel` on `window` (`{ passive: false }`): if enabled,
    `preventDefault()`; for `x` axis `target += e.deltaY + e.deltaX`;
    for `y` axis `target += e.deltaY`; clamp to `[0, max]`.
  - `keydown` (ignore when `e.target` is an input): `ArrowDown`/`ArrowRight`
    +100, `ArrowUp`/`ArrowLeft` −100, `PageDown` or `Space` +0.8 × viewport
    extent, `PageUp` −0.8 × extent, `Home` 0, `End` `max`; call
    `preventDefault()` only when enabled.
  - `touchstart`/`touchmove` (only when enabled, e.g. tablets above
    842 px): `target -= (touch − lastTouch) * 1.2` on the layout's axis.
  - `focusin` on a plate while enabled: set `target` so the plate's
    center meets the viewport center (`target += rectCenter − viewCenter`).
  - `resize` (debounced 150ms): recompute `max`, re-evaluate `enabled`;
    when switching to disabled, clear `track.style.transform`.
- **Pseudo-code (one rAF loop):**
  ```js
  function frame() {
    if (enabled) {
      current += (target - current) * (reduce ? 1 : 0.1);   // --lerp
      if (Math.abs(target - current) < 0.1) current = target;
      track.style.transform = axis === 'y'
        ? 'translate3d(0,' + (-current) + 'px,0)'
        : 'translate3d(' + (-current) + 'px,0,0)';
      header.classList.toggle('is-shrink', current > 40);
    } else {
      header.classList.toggle('is-shrink', window.scrollY > 40);
    }
    requestAnimationFrame(frame);
  }
  // max: axis y -> track.scrollHeight - innerHeight
  //      axis x -> track.scrollWidth  - innerWidth   (never below 0)
  ```
- **Edge cases:** reduced motion → no lerp. ≤ 842 px → native scroll;
  horizontal layout uses native `overflow-x`. `max` must be recomputed
  after fonts load (`document.fonts.ready.then(recompute)`).

### Plate preview (hover / focus)

- **Elements:** `a.pl`, `#ho-r`, `#ho-r .ho-r-img`, `#logo`, `#ho-ti`.
- **State:** `activePlate = null`; `canHover = matchMedia('(hover: hover) and (min-width: 843px)')`.
- **Events:** `pointerenter` (pointerType `mouse` or `pen`) and `focus`
  on `a.pl` → `showPreview(pl)`; `pointerleave` and `blur` →
  `hidePreview()`; `keydown` `Escape` → `hidePreview()`; `click` →
  `preventDefault()` (no case pages in the sample).
- **Pseudo-code:**
  1. `showPreview(pl)`: if `!canHover.matches` return. Read the parent
     `li`'s (or the plate's own) inline `--ar` and `--plate-bg`; set
     them on `#ho-r` (`style.setProperty`). Add `pl.is-hv`, `#ho-r.is-on`,
     `#logo.is-spread`. Write `pl.dataset.me` and `pl.dataset.t` into the
     two `#ho-ti .ln`; remove `.is-in` from both `.ln_`, force reflow
     (`void el.offsetWidth`), add `.is-in` (title with 60ms delay).
  2. `hidePreview()`: remove `.is-hv` from `activePlate`, `#ho-r.is-on`,
     `#logo.is-spread`, `.is-in` from `#ho-ti .ln_`; `activePlate = null`.
  3. Moving directly from plate A to plate B: call `showPreview(B)`
     immediately; the clip stays open and only the image/title swap.
- **Edge cases:** touch or ≤ 842 px: no preview, no spread (also hidden
  in CSS). Reduced motion: transitions are ~0ms. Wheel scrolling while
  hovered: keep the preview until `pointerleave`.

### Plate reveal

- **Elements:** all `a.pl`.
- **State:** `IntersectionObserver` with `root: null`,
  `rootMargin: '0px 0px -10% 0px'`, `threshold: 0.01` (spec).
- **Events:** entries visible → collect the batch; before
  `html.is-ready`, queue them until intro step 7; otherwise in the same
  callback set `pl.style.transitionDelay = (k * 40) + 'ms'` for the
  *k*-th entry of the batch, add `.is-in`, `unobserve`.
- **Edge cases:** IO uses real rects, so translated tracks work. No IO
  support → add `.is-in` to all plates.

### Grid overlay toggle (spec)

- `keydown` `g` / `G` (no modifier keys, target not an input) toggles
  `#g_.is-dev` (overlay columns at opacity 0.3). A developer aid that
  matches the observed `.g_o` class.

### About link

- `click` on `a.hm[href="#fix"]` → `preventDefault()`; `#fix.focus({ preventScroll: true })`
  at ≥ 843 px (it is always visible); at ≤ 842 px allow the default
  anchor jump.

### No-JS baseline

- `html:not(.js) body { overflow: auto }`; `html:not(.js) #ho-wo { position: static }`;
  only `#ho-wo-0` shows; `#ho-wo-mo`, `#ho-r`, `#ho-ti`, `#preloader`,
  `#prg`, `#g_` are `display: none`; `html:not(.js) .ln { transform: none }`;
  `html:not(.js) a.pl { opacity: 1 }`; `#logo` is `.is-on` size (6rem)
  via `html:not(.js) #logo svg { width: var(--logo-w) }`.

---

## Assets

The dump is small (28 files): favicons, one font, the bundle, the route
manifest and Playwright artifacts. All project imagery lives on a
separate CMS and was not downloaded.

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | none; the WebGL2 layer draws textured quads from CMS images, no `.glb`/`.gltf`/`.obj` |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Obys (`ObysSans4`) | 400 normal | woff2, 6,272 B | `https://obys.agency/font/ObysSans4.woff2` | yes; `@font-face { font-family: Obys; font-display: swap }` in the inline `<style>` |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/obys/images/favicon-96x96__0ccda334.png` | PNG | 96×96 | 1,456 B | `https://obys.agency/favicon/favicon-96x96.png?v=0` | favicon |
| `tools/tmp/obys/images/apple-touch-icon__8a90315f.png` | PNG | 180×180 | 2,955 B | `https://obys.agency/favicon/apple-touch-icon.png?v=0` | touch icon |
| `tools/tmp/obys/images/favicon__13aafc4d.ico` | ICO | multi | 15,086 B | `https://obys.agency/favicon/favicon.ico?v=0` | legacy favicon |
| (not in dump) 19 project thumbnails | WebP | various | — | `https://cms.obys.agency/uploads/<Name>_Thumbnail_<hash>.webp` | listed in `tools/tmp/obys/other/d__318815a4.json` under `dta.gl['/'].data.main` |
| (not in dump) OG image | WebP | 1200×630 | — | `https://cms.obys.agency/uploads/large_Thumbnail_Obys_5419986743.webp` | social card |

### SVGs & icons

- Inline: 1 emblem (`viewBox 0 0 400 400`, groups `#logo-l`/`#logo-r`,
  ~380 hand-drawn paths forming a looped contour motif); 1 header
  wordmark (`viewBox 0 0 251 68`, five glyph paths, `currentColor`).
- Standalone: `tools/tmp/obys/svgs/favicon__f6daf7cd.svg` (789 B,
  256×256 looped ribbon).
- No icon set.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| — | — | none observed; the site is silent |

### Substitution plan for the build

Plate recipes (spec), already in the `:root` block. Plate *i* uses
`--plate-((i − 1) % 5 + 1)`, so plates 1, 6, 11, 16 use `--plate-1`;
2, 7, 12, 17 `--plate-2`; and so on.

| Token | Recipe |
| --- | --- |
| `--plate-1` | `linear-gradient(160deg, #D8D2C8 0%, #8C8478 100%)` (stone) |
| `--plate-2` | `radial-gradient(circle at 30% 30%, #F2F2F2 0%, #B5B5B5 55%, #3A3A3A 100%)` (pearl) |
| `--plate-3` | `linear-gradient(180deg, #1C1C1C 0%, #4A4A4A 60%, #9A9A9A 100%)` (night) |
| `--plate-4` | `linear-gradient(135deg, #C6CDD3 0%, #6F7C86 100%)` (steel) |
| `--plate-5` | `conic-gradient(from 210deg at 50% 50%, #E9E4DA, #BFB6A6, #E9E4DA)` (paper) |

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| 19 project thumbnails (WebGL-drawn) | `span.pl-img` gradient plates | `background: var(--plate-bg)` where `--plate-bg` is `var(--plate-1…5)`; `aspect-ratio: var(--ar)` from the 1 / 0.8 / 1 / 0.67 / 1.5 cycle; no text inside |
| Hover preview image | `#ho-r .ho-r-img` | same `--plate-bg` as the hovered plate, `scale(1.15 → 1)` |
| Emblem (≈380 traced paths) | 12 concentric circles in two groups | markup in Iconography; stroke 3, `currentColor` |
| Header wordmark SVG | plain text `OBYS` | Wordmark role: `--font-sans` 400, `--fs-wordmark`, lh 0.74, tracking -0.04em |
| Favicon | inline SVG data URI | one 11-unit ring, stroke 3, `#000000`, 32×32 viewBox |
| Obys custom font | Inter Tight 400 | link in Font sourcing |
| WebGL2 canvas | none | DOM plates + inertial scroller |
| OG image | none | not needed for the sample |

The build MUST NOT hotlink or copy any asset from the original site
(no `obys.agency` or `cms.obys.agency` URL may appear in the build).

---

## Motion & Interaction

### Principles

- One curve dominates: `--ease-expo` `cubic-bezier(0.16, 1, 0.3, 1)`
  for reveals, clips, link lines and the preview. `--ease-quint`
  `cubic-bezier(0.19, 1, 0.22, 1)` only for the emblem width and the
  menu line. `--ease-travel` `cubic-bezier(0.76, 0, 0.2, 1)` only for the
  top bar's exit and the preloader lift.
- Duration bands: 300–400ms (color), 600–800ms (lines, small reveals,
  clip), 1000ms (emblem halves, bar travel, overlay fade), 1600ms
  (emblem width, image settle), 3500ms (load fill).
- Only `transform`, `opacity`, `clip-path`, `width` (emblem SVG) and
  `color` are animated. `will-change: transform` on `.track` and `.ln`;
  `will-change: clip-path, transform` on `#ho-r`.
- `overscroll-behavior: none` on `html, body` (observed on body).
- `-webkit-tap-highlight-color: transparent` (observed).

### Specific behaviors

- **Link hover:** Mask line `translateX(-100.1% → 0)`, 600ms expo;
  reverses on leave.
- **Menu hover:** `scaleX(0 → 1)`, origin right → left, 800ms quint.
- **Switcher:** current underline fixed; hover on others shows the line
  800ms expo.
- **Plate hover:** frame `::before` opacity 0 → 1 (800ms expo), center
  preview clip 800ms + image settle 1600ms, emblem halves ±137% 1000ms,
  hover title lines up 800ms (title +60ms).
- **Header shrink:** wordmark `scale(1 → 0.17)` 800ms expo once the
  scroller passes 40 px; back at ≤ 40 px.
- **Scroll:** lerp 0.1 per frame toward the wheel target (≈ 44 frames,
  ≈ 730ms at 60 Hz to settle within 1 %).
- **Cursor:** native. No custom cursor (not observed); `cursor: pointer`
  on plates and buttons.

### Reduced motion

Under `@media (prefers-reduced-motion: reduce)`:

- CSS: `*, *::before, *::after { transition-duration: 0.01ms !important; transition-delay: 0ms !important; }`;
  `.ln { transform: none !important }`; `a.pl { opacity: 1 !important }`;
  `#ho-r .ho-r-img { transform: none }`; `#g_ { display: none }`.
- JS: `const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;`
  → intro skipped (count shows `100`, preloader removed at once),
  scroller uses `current = target` (no lerp), preview still opens (as
  an instant state change), the emblem does not spread.
- The original's reduced-motion behavior was **Not observed** (only a
  `.mo-fd .o { opacity: 0 }` class exists); this block is (spec).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Wide | default (> 1300px) | `1rem` (10px @1440) | 12 | app frame, grid layout 12 cols, row-gap 6rem |
| Laptop | `@media (max-width: 1300px)` | `1rem` (9.03px @1300, 9px floor below 1296) | 12 chrome / 8 grid layout | grid uses `--gc8`, row-gap 5rem |
| Tablet | `@media (max-width: 900px)` | `1rem` (9px) | 12 chrome / 6 grid layout | grid uses `--gc6`, row-gap 4rem |
| Mobile | `@media (max-width: 842px)` | `10px` | 4 | document scroll; root 10px; chrome reflows (below) |
| Touch | `@media (hover: none)` | — | — | no preview, no hover title, no frame |

Per section at ≤ 842 px:

- `#header`: clock hidden; wordmark ≈ 25 px; menu + contact right with
  1.6rem gap; still fixed with difference blend.
- `#fix`: static, black text, below the header (`padding-top: 9rem`).
- Vertical layout: centered 2-of-4-column plates (≈172.5 px at 375),
  caption under each plate.
- Horizontal layout: native horizontal swipe, plates 180 px tall,
  `scroll-snap-type: x proximity`.
- Grid layout: 4 columns (`--gc4`), row-gap 3rem.
- `#ho-r`, `#ho-ti`: hidden. `#logo`: stays centered and fixed (60 px),
  never spreads.
- `#ho-wo-mo`: fixed bottom-left with ≥ 44 px tap targets.
- `#ho-cp`: static at the end of the flow.

**320 px rule:** at 320×568 nothing may overflow horizontally
(`document.documentElement.scrollWidth === 320`). The horizontal strip
scrolls inside its own `overflow-x: auto` box; `body` has
`overflow-x: hidden` at ≤ 842 px. Header menu + contact must fit:
`Work, About` and `Contact` at 13 px ≈ 120 px together plus the 26 px
wordmark.

**Touch:** `@media (hover: none)` — no preview, no frame `::before`, no
hover title; mask lines show only for `.is-on`; plates are plain links
(tap gives focus only, as the sample has no case pages). Above 842 px on
touch devices the scroller handles `touchmove`.

---

## Content & Voice

- **Tone:** museum wall label. Declarative, unhurried, no superlatives,
  no exclamation marks, no sales language.
- **Sentence length:** statement sentences of 15–25 words; labels of
  1–3 words.
- **Capitalization:** sentence case; proper nouns capitalised; the
  wordmark is typed capitals.
- **Punctuation:** trailing commas join inline lists of controls
  (`Work,` `About`; `Vertical,` `Horizontal,` `Grid`) — keep exactly.
  Labels end with a colon (`Contact:`). No full stop on single-word
  controls. Slashes separate metadata fields (`02 / Music, Culture`).
- **CTA vocabulary:** one CTA only, a contact link. No "start a project".
- **Numbers:** numerals, two-digit serials `01`–`19`, years in full.

### Copy deck for the build

Project data (all names fictional). Serial = row number, zero-padded.

| Key | Where | Text (name · category · role · year) | Chars (name) |
| --- | --- | --- | --- |
| `p01` | plate 1 | Halden Atelier · Architecture, Interiors · Creative Direction, Web Design/Dev · 2019 | 14 |
| `p02` | plate 2 | Nightfield Records · Music, Culture · Identity, Web Design · 2020 | 18 |
| `p03` | plate 3 | Corvo Textiles · Fashion, Materials · Art Direction, Web Dev · 2020 | 14 |
| `p04` | plate 4 | Mira Solenne · Photography · Portfolio Design/Dev · 2021 | 12 |
| `p05` | plate 5 | Lumen Collective · Lighting, Product · Brand, Web Design/Dev · 2021 | 16 |
| `p06` | plate 6 | Ostrava Type Lab · Typography, Education · Editorial Design · 2022 | 16 |
| `p07` | plate 7 | Veld & Co. · Furniture · Creative Direction, Web Design/Dev · 2022 | 10 |
| `p08` | plate 8 | Kestrel Bio · Biotechnology · Identity, Web Design · 2023 | 11 |
| `p09` | plate 9 | Paper Harbour · Publishing · Book Design · 2023 | 13 |
| `p10` | plate 10 | Arno Feld · Photography · Exhibition Site · 2023 | 9 |
| `p11` | plate 11 | Glasshouse Wines · Food, Drink · Packaging, Web · 2024 | 16 |
| `p12` | plate 12 | Northline Motors · Automotive · Campaign Site · 2024 | 16 |
| `p13` | plate 13 | Siltworks · Ceramics · E-commerce Design/Dev · 2024 | 9 |
| `p14` | plate 14 | Field Notes on Form · Education Series · Editorial, Motion · 2024 | 19 |
| `p15` | plate 15 | Tessera Labs · Research, AI · Identity, Web Design/Dev · 2025 | 12 |
| `p16` | plate 16 | Hollow Pine · Hospitality · Brand, Web Design · 2025 | 11 |
| `p17` | plate 17 | Aster Lamp · Product, Lighting · Product Page · 2025 | 10 |
| `p18` | plate 18 | Measure & Margin · Self-initiated · Book, Web · 2025 | 16 |
| `p19` | plate 19 | Ilse Varga · Photography Archive · Archive Design/Dev · 2026 | 10 |

Each `pNN` maps to: `.pl-n` = `NN`; `.pl-t` = name; `.pl-me` =
category; `.pl-ro` = role; `aria-label` = `<name>, <category lower-cased>, <year>`;
`data-t` = name; `data-me` = `NN / <category>`.

Interface strings:

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `header.wordmark` | `#header-title .wm` | OBYS | 4 |
| `nav.work` | `#header-menu a:nth-child(1) .hm-t` | Work, | 5 |
| `nav.about` | `#header-menu a:nth-child(2) .hm-t` | About | 5 |
| `time.label` | `#header-time .tz` | CET | 3 |
| `time.format` | `#header-time time` | 09:41 AM (live) | 8 |
| `time.aria` | `#header-time[aria-label]` | Studio time, Central European | 29 |
| `nav.contact` | `#header-contact .mask-t` | Contact | 7 |
| `fix.p1` | `#fix .fix-p .ln` | We are a small studio for people who care how a thing is made as much as how it looks. Every commission is treated as a study, and each one earns its place in the archive. | 172 |
| `fix.label` | `#fix .fix-co .ln > span` | Contact: | 8 |
| `fix.email` | `#fix-co-em .mask-t` | hello@studio.example | 20 |
| `mode.v` | `.mo[data-mode="0"] .mask-t` | Vertical, | 9 |
| `mode.h` | `.mo[data-mode="1"] .mask-t` | Horizontal, | 11 |
| `mode.g` | `.mo[data-mode="2"] .mask-t` | Grid | 4 |
| `cp.line` | `#ho-cp .ln` | ©2026 Obys. Sample study, rights reserved. | 42 |
| `skip` | `.skip` | Skip to work | 12 |
| `meta.title` | `<title>` | Obys — Design Studio (sample build) | 35 |
| `meta.description` | `<meta name="description">` | Sample rebuild of a minimal studio portfolio: three showcase layouts, a counting preloader and masked reveals. | 110 |

---

## Information Architecture

Observed routes (from the `d.json?d=d` manifest):

- `/` — homepage (this sample).
- `/about` — studio page: manifesto, services, awards, press, socials,
  founder names with hover portraits. Not built.
- `/work/<slug>` — 19 case studies (full-height layout with back link,
  info column, image stack). Not built.
- `/404` — centered `404` on white. Not built.

Header navigation exposes only Work and About; contact is a mailto
link. In the sample:

- `Work,` → `#ho-wo` (current page, `aria-current="page"`).
- `About` → `#fix` (the studio note is the homepage's "about" content;
  see Behavior → About link).
- `Contact` and the `#fix` email → `mailto:hello@studio.example`.
- Plates → `href="#ho-wo"`, click prevented (no case pages).

---

## Accessibility

- **Color contrast (computed):**

| Text | Background | Ratio | Where |
| --- | --- | --- | --- |
| `#000000` | `#FFFFFF` | 21.00:1 | captions, mobile `#fix`, chrome over white (difference renders black) |
| `#767676` | `#FFFFFF` | 4.54:1 | caption category and role lines (spec) |
| `#FFFFFF` | `#000000` | 21.00:1 | preloader count, skip link |
| `#E3E3E3` (difference result) | `#1C1C1C` | 13.28:1 | chrome passing over the darkest plate stop |
| `#737B87` (difference result) | `#8C8478` | 1.16:1 | chrome passing over a mid plate — transient |
| `#C9C9C9` | `#FFFFFF` | 1.66:1 | observed muted text — NOT used for text in the build |

  The difference blend can drop below 4.5:1 while a plate passes under
  chrome text. Mitigation (spec): in the vertical layout plates live in
  columns 6–9 only, never under the header text (cols 1–2, 10–12) or
  `#fix` (cols 4–5); the blend is accepted in the grid and horizontal
  layouts as the signature, and every chrome item has a plain-text
  accessible name.
- **Focus indicators:** `:focus-visible` on chrome links/buttons:
  `outline: 1px solid currentColor; outline-offset: 3px` (white +
  difference → black on white); on plates `outline: 2px solid var(--focus); outline-offset: 4px`.
  The original removes outlines on `button, input, textarea`
  (`outline: 0`); the build MUST NOT remove outlines anywhere.
- **Keyboard:** order = skip link → wordmark → Work → About → Contact →
  `#fix` email → 19 plates of the active layout → 3 switcher buttons.
  Inactive layouts are `display: none`, so their plates are not
  tabbable. Focusing a plate scrolls it to center and opens the
  preview. No menu or dialog exists, so no focus trap is needed;
  `Escape` (spec) closes an open preview.
- **Landmarks:** `<header id="header">`, `<nav aria-label="Primary">`,
  `<main id="main">`, `<section aria-label="Studio">`,
  `<section aria-label="Selected work">`, `<footer id="ho-cp">`
  (the original had no footer element; the build adds one).
- **Motion:** see Reduced motion.
- **Alt text:** plates have no `<img>`; the link's `aria-label` names
  the project. Emblem, overlay, preview, hover title, preloader and
  progress bar are `aria-hidden="true"`.
- **Live region:** none; the preloader is decorative and short.
- **Tap highlight:** kept transparent (observed) because focus and
  `:active` states give feedback.
- **Shortfalls fixed:** muted `#C9C9C9` text → `#767676`; no skip link
  → skip link; no footer landmark → `footer`; 11 px text → 13 px at
  ≤ 842 px; `outline: 0` → visible focus rings.

---

## Build Specification

### Files

- `showcase/html/obys/index.html` — links `../../css/obys/style.css`
  and `../../js/obys/script.js` (two levels up, exactly).
- `showcase/css/obys/style.css` — tokens first, then reset/base,
  layout, components, sections (in Page Blueprint order), utilities,
  media queries (1300, 900, 842, `hover: none`), reduced motion,
  no-JS rules.
- `showcase/js/obys/script.js` — one IIFE, `'use strict'`, no modules,
  no dependencies.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Obys — Design Studio (sample build)</title>
  <meta name="description" content="Sample rebuild of a minimal studio portfolio: three showcase layouts, a counting preloader and masked reveals.">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='11' fill='none' stroke='%23000000' stroke-width='3'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&display=swap">
  <link rel="stylesheet" href="../../css/obys/style.css">
</head>
```

`<script src="../../js/obys/script.js" defer></script>` at the end of
`<body>`. No other scripts.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with all copy-deck strings
   and all 19 plates in each of the three layouts (inline `--ar`,
   `--plate-bg`, and in the grid `--gr`, `--gc`, `--gc8`, `--gc6`, `--gc4`).
2. Paste the `:root` token block; add `html { font-size: var(--root-fs) }`
   and the mobile override block.
3. Base: reset, `body` font/size/line-height/tracking, `overflow: hidden`
   on `html, body` above 842 px, `overscroll-behavior: none`.
4. Fixed chrome: `#header`, `#fix`, `#ho-wo-mo`, `#ho-cp` with the
   difference blend and exact column positions.
5. Emblem `#logo` with its three states; `#g_` overlay; `#prg`;
   `#preloader`.
6. Showcase layouts 8a/8b/8c and the plate component with its states.
7. Mask link and menu link primitives; `.ln_`/`.ln` reveal CSS.
8. `#ho-r` preview and `#ho-ti` hover title.
9. Media queries 1300 / 900 / 842 and `(hover: none)`; verify 320 px.
10. JS: `html.js`, intro timeline with the count, clock.
11. JS: inertial scroller, layout switch, plate reveal observer.
12. JS: preview on hover/focus, Escape, About link, `G` overlay toggle.
13. Reduced-motion CSS + JS paths; no-JS baseline rules.
14. Run the Acceptance Criteria at 1440×900, 1024×768, 768×1024,
    375×812 and 320×568.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site; no `obys.agency` or `cms.obys.agency` URLs.
- Do not use a serif font (the first sample build used Instrument
  Serif). Use Inter Tight 400 only; no bold anywhere, no italics.
- Do not turn the homepage into a long scrolling page with stacked
  sections (hero, about, footer, giant footer wordmark). Above 842 px it
  is one 100svh frame.
- Do not add a hero headline or tagline H1; the largest text is the
  8rem hover title, and it appears only on hover/focus.
- Do not add film grain, noise, a canvas/WebGL scene, a custom cursor,
  a "Scroll" cue, shadows, radii or colored accents.
- Do not use the real studio email or any real address; use
  `hello@studio.example`.
- Do not center the header items; the wordmark is left at column 1, the
  three right items sit on columns 10–12, each one column wide.
- Do not drop the trailing commas in `Work,` `Vertical,` `Horizontal,`.
- Do not use `#C9C9C9` for any text.
- Do not add `@keyframes`; use transitions toggled by classes.
- Do not build the `.ho-wo-2-empty` filler cells; use the placement table.
- Do not let `#ho-r` or `#ho-ti` appear on touch or at ≤ 842 px.
- Do not remove focus outlines.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 after the intro, `body` computes `background-color: rgb(255, 255, 255)` and `color: rgb(0, 0, 0)`.
- [ ] At 1440×900, `#header-time` computes `font-family` starting with "Inter Tight", `font-size: 11px`, `font-weight: 400`, `line-height: 13.2px`, `letter-spacing: -0.11px`.
- [ ] At 1440×900, `html` computes `font-size: 10px`; at 1920×1080 it computes `13.3333px`.
- [ ] At 1440×900, `#header`, `#fix`, `#ho-wo-mo`, `#ho-cp` and `#logo` all compute `mix-blend-mode: difference` and `color: rgb(255, 255, 255)`.
- [ ] No element on the page computes a non-zero `border-radius` or a `box-shadow` other than `none`.
- [ ] The only font weight in computed styles is 400.
- [ ] Hovering a plate at 1440×900 makes `#ho-ti .ho-ti-t` show the plate's name at `font-size: 80px`, `letter-spacing: -2.4px`, left edge at x = 10 px.
- [ ] After the intro, `#logo > svg` computes `width: 60px` at 1440 (6rem); while the preloader was visible it was `130px` (13rem).
- [ ] During the preloader, `#g_` shows 12 red columns (`rgb(255, 0, 0)` at opacity 0.15); after the intro `#g_` computes `opacity: 0`.
- [ ] Caption category lines (`.pl-me`) compute `color: rgb(118, 118, 118)`.

### Structure

- [ ] The HTML contains exactly one `header`, one `nav[aria-label="Primary"]`, one `main`, one `footer`, and `section#fix`, `section#ho-wo`.
- [ ] `#ho-wo-0 .track`, `#ho-wo-1 .track` and `#ho-wo-2 .track` each contain 19 `a.pl`.
- [ ] In `#ho-wo-0`, plate 4 has `--ar: 0.67` and plate 5 has `--ar: 1.5` (cycle 1, 0.8, 1, 0.67, 1.5).
- [ ] At 1440×900 in grid layout, plate 1 occupies grid column 2 row 1 and plate 4 occupies column 11 row 2.
- [ ] At 1440×900 in vertical layout, the first plate's left edge is at x ≈ 605.8 px and its width ≈ 228.3 px.
- [ ] The copy-deck strings appear exactly; the email is `hello@studio.example`; no `obys.agency` string appears in any build file.
- [ ] The three switcher buttons read `Vertical,` `Horizontal,` `Grid` in that order.
- [ ] The CSS contains no `@keyframes` rule.

### Behavior

- [ ] On load, `#preloader-prg` counts from 0 to 100 in about 3.5 s, and `#preloader` computes `display: none` by 5 s.
- [ ] `#header-time time` shows `hh:mm AM|PM` for Europe/Berlin and updates within 1 s of a minute change.
- [ ] Clicking `Horizontal,` hides `#ho-wo-0`, shows `#ho-wo-1`, sets that button `aria-pressed="true"` and keeps its underline at `translateX(0)`.
- [ ] At 1440×900, a wheel delta of +500 moves `#ho-wo-0 .track` to `translate3d(0px, -500px, 0px)` after settling, with eased intermediate frames.
- [ ] In the horizontal layout, wheel `deltaY` moves the strip along X.
- [ ] Scrolling the showcase more than 40 px adds `.is-shrink` to `#header-title`, scaling `.wm` to 0.17.
- [ ] Hovering a plate adds `#ho-r.is-on` (clip-path `inset(0%)` after 800 ms) and `#logo.is-spread`; leaving removes both.
- [ ] Tabbing to a plate opens the same preview; pressing Escape closes it.
- [ ] Pressing `G` toggles `#g_.is-dev`.
- [ ] With JS disabled, the vertical layout is visible, plates are opaque, the document scrolls and no preloader covers the page.

### Responsive

- [ ] At 1300×800 the grid layout has 8 columns and `row-gap` computes 5rem (≈45.1px with the 9.03px root).
- [ ] At 900×800 the grid layout has 6 columns; at 842×800 it has 4 columns with `row-gap: 30px`.
- [ ] At 375×812, `html` computes `font-size: 10px`, body text is 13px, `#header-time` is hidden, and the document scrolls vertically.
- [ ] At 375×812 in the vertical layout, plates are centered and ≈172 px wide with captions below them.
- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320 in all three layouts.
- [ ] On a `(hover: none)` device, `#ho-r` and `#ho-ti` compute `display: none`.

### Accessibility

- [ ] The first Tab press focuses `.skip`, which becomes visible at the top-left and moves focus to `#ho-wo` when activated.
- [ ] Every link and button shows a visible `:focus-visible` outline (1px chrome / 2px plates); no rule sets `outline: 0` or `outline: none`.
- [ ] Each plate link has an `aria-label` of the form "<name>, <category>, <year>".
- [ ] Emblem, overlay, preloader, progress bar, preview and hover title all have `aria-hidden="true"`.
- [ ] With `prefers-reduced-motion: reduce`, the page is usable immediately (no preloader delay), no `.ln` is transformed, and the scroller moves without easing.
- [ ] Every text pairing used outside the difference blend is ≥ 4.5:1 (21.00 and 4.54).

---

## Sources

- Homepage — https://obys.agency/
- About — https://obys.agency/about
- 404 — https://obys.agency/404
- Representative case study — https://obys.agency/work/makhno
- Case-study slugs (19): `makhno`, `source-unknown`, `autex`,
  `odins-crow`, `olga-prudka`, `yulia`, `the-ways-we-work-miro`,
  `design-education-series`, `obys-design-books`, `eminente`, `abetka`,
  `black-sheep`, `salience-labs`, `ai-modernism-of-kharkiv`,
  `glyphic-biotechnologies`, `porsche-taycan`, `ayocin-atmos-lamp`,
  `grids`, `peter-lindbergh`
- Font — https://obys.agency/font/ObysSans4.woff2
- Stylesheet — https://obys.agency/css/d.css?mod9hgsf
- Script — https://obys.agency/js/d.js?mod9hgsf
- Route/content manifest — https://obys.agency/d.json?d=d
- Favicons — https://obys.agency/favicon/favicon.svg?v=0,
  https://obys.agency/favicon/favicon-96x96.png?v=0,
  https://obys.agency/favicon/apple-touch-icon.png?v=0,
  https://obys.agency/favicon/favicon.ico?v=0,
  https://obys.agency/favicon/site.webmanifest?v=0
- Analytics — https://www.googletagmanager.com/gtag/js
- CMS thumbnails — https://cms.obys.agency/uploads/ (19 WebP files, not downloaded)
- Dump paths: `tools/tmp/obys/manifest.json`,
  `tools/tmp/obys/css/d__1bf8cefd.css`, `tools/tmp/obys/js/d__3a9ec2c8.js`,
  `tools/tmp/obys/other/d__318815a4.json`,
  `tools/tmp/obys/playwright/computed-styles.json`,
  `tools/tmp/obys/svgs/favicon__f6daf7cd.svg`
- Repository files used for v2: `websites/obys/design.md` (v1),
  `template/design.md`, `showcase/html/obys/index.html`,
  `showcase/css/obys/style.css`, `showcase/js/obys/script.js` (drift
  check only), `tests/run-tests.js`. No repo-root screenshot exists for
  this site.

---

## Changelog

- 2026-06-19 — Initial draft by design.md_gen (obys sub-agent).
- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready format; tokens
  block; Inter Tight substitute (resolved serif-vs-sans contradiction in
  favour of the `ObysSans4` file name); caption size resolved to 1.1rem;
  capture viewport resolved to 1440; page blueprint with column math,
  grid placement table and DOM skeleton; intro and preview timelines;
  inertial scroller stand-in for WebGL; muted text raised to `#767676`;
  copy deck rewritten with fictional projects; real email and founder
  names removed; Do-not list targets the serif font, long-scroll page,
  hero headline and grain of the first sample build.
