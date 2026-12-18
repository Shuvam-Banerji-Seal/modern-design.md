# Oui Will — design.md

> A structured design specification of **https://ouiwill.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/ouiwill/` (gitignored)
> **Build target:** `showcase/html/ouiwill/index.html`, `showcase/css/ouiwill/style.css`, `showcase/js/ouiwill/script.js`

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

Oui Will is a design and brand studio that sells itself as an accelerator for founders, and its homepage is a long, almost entirely black editorial scroll built from one neutral grotesk in ultralight and light weights. The page opens with a three-line, one-word-per-line display headline that is wiped from white to black by a sliding panel while each letter flickers on at a random delay; below it come a full-bleed showreel, editorial text-and-media rows, a client wall, a white "apply" interlude, giant 300 px section titles, a staggered case-study grid, an awards count, a news list and a footer that is fixed behind the page and revealed as the content scrolls away. Decoration is reduced to three hairline motifs drawn with 1 px strokes — a 20×14 arrow that redraws itself, an underline that wipes left-to-right, and a circle that draws its own outline — plus pill buttons with a 100 px radius. Motion is the brand: per-letter "blink" reveals, line-by-line masks, parallax media, a lerped custom cursor that carries a label, and slow `cubic-bezier(0.77, 0, 0.175, 1)` panel wipes.

**Category:** Portfolio (studio / agency marketing)
**Primary surface observed:** Homepage; JSON payloads for `/home`, `/news`, `/case_study/<slug>`; prerendered `/page/<slug>` shell
**Tone:** confident, technical, editorial, quietly persuasive
**Framework detected (if any):** none — an in-house Web Components framework (28 `customElements.define` calls) with an in-house runtime atomic-CSS engine ("UtilityCSS"), on a headless WordPress JSON API

### Signature traits (must survive any rebuild)

1. **Black canvas, white type, one white interlude.** `--black` `#000000` sections with `--white` `#FFFFFF` text; exactly one light section (`#apply`) flips to black-on-white, and the fixed header flips color with it over 500 ms.
2. **Ultralight display grotesk with very tight tracking.** Display sizes in `--fw-display` (Inter 200 standing in for Plain Ultralight) at `-0.045em` to `-0.05em`; the hero headline is three one-word lines, 72 px at 1440, line-height 1, with a small `™` superscript.
3. **Per-letter blink reveal.** Every heading and label is split into `<span class="ch">` letters that switch on with the `blink` keyframes (300 ms) after a random 0–280 ms delay; hovering a link re-flickers its letters (`blink_hover`).
4. **Hero wipe.** At 1400 ms a black panel slides down over the white hero (`translateY(-100%) → 0`, 1600 ms, `--ease-out2`) while the white `mix-blend-mode: difference` headline inverts as the edge passes.
5. **Hairline arrow, underline and circle.** A 20×14 1 px arrow that draws trunk-then-head and redraws on hover; underlines that draw `scaleX(0 → 1)` then wipe out; a 66 px circle CTA whose 1 px outline draws via `stroke-dashoffset 401 → 0` (1600 ms).
6. **Pill buttons.** 100 px radius, `25px 30px` padding, 1 px ring (`--white20` on dark, `--black40` on light), arrow left of the label; hover fills the pill and inverts the text in 300 ms.
7. **Giant section titles.** `Portfolio` and `News` at 300 px (20.8333vw) centered in 800fy-tall black bands; `All work` at 144 px.
8. **Fixed footer reveal and a labelled cursor.** On desktop the footer is `position: fixed` behind `<main>`, revealed as the page ends; over media and push sections a 110 px lerped white cursor circle shows a one-word label.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the homepage's section order, layout, type, color,
  spacing, components and motion described here, with original
  placeholder copy and generated imagery (CSS gradients, text
  wordmarks).
- **Is not:** a copy of the original's text, wordmark, client logos,
  photos, videos or code, nor its WordPress data. Those are replaced
  as described in "Assets → Substitution plan for the build". Other
  routes (about, case studies, news posts, careers) are not built.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--black` | `#000000` | observed `--alias-dark` / `--alias-theme`; every section except `#apply` |
| Background (light section) | `--white` | `#FFFFFF` | observed `--alias-light`; `#apply`, menu panel, hero before the wipe |
| Background (elevated) | — | — | none; no cards or surfaces other than media |
| Text (on dark) | `--white` | `#FFFFFF` | `.is-dark` header, all dark sections |
| Text (on light) | `--black` | `#000000` | `--baseColor` |
| Text (secondary on dark) | `--white85` | `rgba(255, 255, 255, 0.85)` | renders `#D9D9D9` on black; client wordmarks, footer address lines |
| Text (muted on dark, build) | `--white60` | `rgba(255, 255, 255, 0.6)` | (spec) renders `#999999`; news dates, captions. Replaces observed `rgba(255,255,255,0.3)` (2.48:1) |
| Text (muted on light) | `--black60` | `rgba(0, 0, 0, 0.6)` | observed `.o:0.6`; renders `#666666` on white |
| Text (grey accent) | `--grey-717` | `#717171` | observed hard-coded: multiply glyph, intro paragraphs on light |
| Text (grey label) | `--grey-959` | `#959595` | observed hard-coded: sub-labels on dark |
| Border on dark | `--white20` | `rgba(255, 255, 255, 0.2)` | pill ring on dark |
| Rule on dark | `--white25` | `rgba(255, 255, 255, 0.25)` | news-row dividers, footer rules |
| Border on light | `--black40` | `rgba(0, 0, 0, 0.4)` | pill ring on light (`theme="alight"`) |
| Hairline on light | `--black20` | `rgba(0, 0, 0, 0.2)` | rules on light |
| Other observed aliases | `--black30`, `--black50`, `--grey10` | `rgba(0, 0, 0, 0.3)`, `rgba(0, 0, 0, 0.5)`, `rgba(196, 196, 196, 0.1)` | kept as tokens; `--grey10` = inner border of portrait media |
| Error (form, observed) | `--red` | `#FF0000` | `b-b:solid,1px,red` on invalid fields; no form in the sample |

Media stand-in colors (all (spec), see Substitution plan):

| Token | Value | Token | Value |
| --- | --- | --- | --- |
| `--m-ink` | `#0B0B0D` | `--m-graphite` | `#2B2B2B` |
| `--m-ash` | `#5C5C5E` | `--m-fog` | `#B8B8B4` |
| `--m-bone` | `#E8E8E8` | `--m-ember` | `#C8502D` |
| `--m-dusk` | `#3B4A6B` | `--m-moss` | `#4E5B3A` |
| `--m-sand` | `#D6C3A1` | `--m-steel` | `#7D8A96` |

- **Usage ratios (homepage scroll, 1440 wide):** black ≈ 80 %, media
  stand-ins ≈ 12 %, white text ≈ 5 %, white `#apply` section ≈ 3 % of
  the scroll height (≈ 9 % of a viewport while it passes).
- **Pairings (computed WCAG 2.x):**
  - `#FFFFFF` on `#000000` — 21.00:1 (all dark sections)
  - `#000000` on `#FFFFFF` — 21.00:1 (`#apply`, menu)
  - `#D9D9D9` (`--white85`) on `#000000` — 14.88:1
  - `#999999` (`--white60`, build) on `#000000` — 7.37:1
  - `#4D4D4D` (observed `rgba(255,255,255,0.3)`) on `#000000` — 2.48:1 (fails; not used for text in the build)
  - `#666666` (`--black60`) on `#FFFFFF` — 5.74:1
  - `#717171` on `#FFFFFF` — 4.88:1; `#717171` on `#000000` — 4.30:1 (large text only)
  - `#959595` on `#000000` — 7.01:1
  - `#FFFFFF` on `--m-graphite` `#2B2B2B` — 14.16:1 (text over the darkest media stand-ins)
  - `#000000` on `--m-bone` `#E8E8E8` — 17.14:1
- **Theme switching:** per section. Each `<section>` carries
  `data-theme="dark"` or `data-theme="light"`. The fixed header reads
  which section is under it and toggles `.is-dark` (white) vs default
  (black), `transition: color 500ms var(--ease-out)` (observed
  `tween:color,0.5s,easeOut`). No OS dark-mode switch.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display H1 (hero) | `var(--font-sans)` | `var(--fw-display)` 200 | `var(--fs-hero)` = `clamp(40px, 5vw, 96px)` | `1` | `-0.05em` |
| Giant title (`Portfolio`, `News`) | `var(--font-sans)` | 200 | `var(--fs-giant)` = `clamp(96px, 20.8333vw, 400px)` | `1.2` | `-0.045em` |
| Huge title (reel, `All work`) | `var(--font-sans)` | 200 | `var(--fs-huge)` = `clamp(56px, 10vw, 192px)` | `1.06` | `-0.045em` |
| Number (awards) | `var(--font-sans)` | 200 | `var(--fs-number)` = `clamp(80px, 12.5vw, 240px)` | `1` | `-0.045em` |
| H2 / article title / push title | `var(--font-sans)` | 200 | `var(--fs-h2)` = `clamp(36px, 5vw, 96px)` | `1.125` | `-0.045em` |
| H3 subtitle / news title / menu link | `var(--font-sans)` | 200 | `var(--fs-sub)` = `clamp(22px, 2.0833vw, 40px)` | `1.4` | `-0.015em` |
| Footer mail | `var(--font-sans)` | 200 | `var(--fs-mail)` = `clamp(28px, 3.3333vw, 64px)` | `1.5` | `-0.02em` |
| Footer nav | `var(--font-sans)` | 200 | `var(--fs-footnav)` = `clamp(18px, 1.6667vw, 32px)` | `2` | `-0.03em` |
| Body (long copy) | `var(--font-sans)` | `var(--fw-text)` 300 | `var(--fs-body)` = `clamp(16px, 1.3889vw, 26.67px)` | `2.35` | `0` |
| Body S / caption / date | `var(--font-sans)` | 300 | `var(--fs-caption)` = `clamp(14px, 1.1111vw, 21.33px)` | `1.875` | `0` |
| Label / button | `var(--font-sans)` | 300 | `var(--fs-caption)` | `1.5` | `0` |
| Wordmark (header) | `var(--font-sans)` | 300 | `var(--fs-caption)` | `1` | `0.08em` |
| Mono | — | — | — | — | N/A — no monospace |

Resolved px (desktop formulas are the observed `fx` sizes: `Nfx = N × 100vw / 1440`):

| Token | 375 px (mobile override) | 768 px | 1440 px | 1920 px |
| --- | --- | --- | --- | --- |
| `--fs-hero` | 44px (`11.7333vw`) | 40px | 72px | 96px |
| `--fs-giant` | 96px (`25.6vw`) | 160px | 300px | 400px |
| `--fs-huge` | 56px (`14.9333vw`) | 76.8px | 144px | 192px |
| `--fs-number` | 80px (`21.3333vw`) | 96px | 180px | 240px |
| `--fs-h2` | 36px (`9.6vw`), lh 1.333 | 38.4px | 72px | 96px |
| `--fs-sub` | 24px (`6.4vw`) | 22px | 30px | 40px |
| `--fs-mail` | 28px (`7.4667vw`) | 28px | 48px | 64px |
| `--fs-footnav` | 18px (`4.8vw`) | 18px | 24px | 32px |
| `--fs-body` | 18px (`4.8vw`), lh 30px (1.6667) | 16px | 20px | 26.67px |
| `--fs-caption` | 14px (`3.7333vw`) | 14px | 16px | 21.33px |

Notes:

- **Observed computed values (1440 viewport):** hero H1 `font-size: 72px`,
  `line-height: 72px`, `letter-spacing: -3.6px`, weight 300; `<sup>`
  `font-size: 25px`, `line-height: 34px`; H2 `l:-0.045em`; body `fs:20fx lh:47fx`;
  captions `fs:16fx lh:30fx`; buttons `fs:16fx lh:24fx`; mobile H2
  `fs:36fx@m lh:48fx@m`; mobile body `18fx`, `lh:30px`; mobile buttons `14fx@m`.
- **Contradiction resolved (fluid unit):** v1 records the `fx` unit
  flipping from `vw/1440` to `vw/375` only below 600 px, while the `@m`
  sizes apply up to 767 px; between 600 and 767 px that combination
  resolves mobile sizes against 1440 (a 36fx title would be 17 px). The
  build uses `clamp()` minimums for 768–1440 and switches to the
  375-based mobile sizes at `(max-width: 767px)` (spec).
- **`™` superscript:** `sup { font-size: 0.3472em; line-height: 0; vertical-align: super; margin-left: 0.08em }`
  → 25px at 1440 (observed). It follows "Momentum." on the third line.
- **text-transform:** none. The header wordmark is typed in capitals.
- **font-feature-settings:** default; `font-variant-numeric: tabular-nums`
  (spec) on the awards number and news dates.
- **text-wrap:** `balance` (spec) on every H2 and H3; default elsewhere.
- **Rendering:** `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility` (observed reset).
- **Split markup:** `<span class="ls" aria-label="Full text">` wraps
  `<span class="ch" aria-hidden="true">D</span>…`; spaces become
  `<span class="ch sp" aria-hidden="true">&nbsp;</span>`; words are
  wrapped in `<span class="w">` (`white-space: nowrap; display: inline-block`)
  so lines break only between words. `<br>` and `<sup>` inside the
  source are preserved (Behavior → Letter split).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Plain Ultralight (CSS weight 300, self-hosted woff2, licensed) | Inter | 200 | `"Inter", "Helvetica Neue", Arial, sans-serif` | neutral Swiss grotesk with open apertures and similar width; 200 matches Ultralight's hairline stems at display sizes |
| Plain Light (CSS weight 400, the site's "regular") | Inter | 300 | same | Light is the site's text weight; Inter 300 keeps the thin, airy body color |
| Plain Thin (preloaded, not seen in homepage computed styles) | — | — | — | not used in the build |

- **Weight mapping (resolves a v1 ambiguity):** the original's CSS uses
  `font-weight: 300` for Ultralight and `400` for Light. The build MUST
  use `--fw-display: 200` wherever the original says 300, and
  `--fw-text: 300` wherever it says 400. No weight above 300 is used.
- **Exact link (only this one):**
  `https://fonts.googleapis.com/css2?family=Inter:wght@200;300&display=swap`

### Spacing & radius

- **Base unit:** fluid. Horizontal sizes use `--fx = 100vw / 1440`,
  vertical sizes use `--fy = 100svh / 900` (observed `fx`/`fy` units
  anchored on a 1440×900 design; `svh` is spec).
- **Page gutter:** `--gutter: clamp(24px, 7.0833vw, 136px)` (observed
  `p-x:101fx`–`104fx`; the header's `102fx` is used everywhere) → 54.4 px
  at 768, 102 px at 1440; mobile `8vw` (observed `p-x:8%@m`) → 30 px at 375.
- **Vertical tokens (observed `fy` values):**

| Token | Value | px at 900 tall | Used for |
| --- | --- | --- | --- |
| `--hero-h` | `calc(800 * var(--fy))` | 800 | hero height (mobile `85svh`, observed `85vhfix@m`) |
| `--reel-h` | `calc(990 * var(--fy))` | 990 | showreel band |
| `--title-h` | `calc(800 * var(--fy))` | 800 | giant title bands |
| `--sec-pad` | `calc(200 * var(--fy))` | 200 | article/intro padding-top and bottom |
| `--push-pad` | `calc(270 * var(--fy))` | 270 | push sections padding-top and bottom |
| `--foot-pad` | `calc(90 * var(--fy))` | 90 | footer padding-y |
| `--header-top` | `calc(102 * var(--fy))` | 102 | header top offset (mobile `calc(60 * var(--fy))`) |
| `--hero-title-top` | `calc(250 * var(--fy))` | 250 | hero H1 top (spec, from ow-hero.png reference) |
| `--hero-bottom` | `calc(80 * var(--fy))` | 80 | hero CTA row bottom offset (observed `b:80fy`) |
| `--case-min-h` | `calc(720 * var(--fy))` | 720 | case tile min height |
| `--case-stagger` | `calc(144 * var(--fy))` | 144 | right-hand half tile offset |
| `--row-gap` | `calc(195 * var(--fy))` | 195 | gap between article rows (observed `space-y:195fy`) |
| `--news-pad` | `calc(60 * var(--fy))` | 60 | news row padding-y (spec) |

- **Horizontal widths (observed `fx`):** `--w-text: calc(514 * var(--fx))`
  (article text column), `--w-intro: calc(600 * var(--fx))`,
  `--w-form: calc(620 * var(--fx))` (footer right column),
  `--w-title: calc(720 * var(--fx))`, `--w-media: calc(779 * var(--fx))`,
  `--w-h2: calc(790 * var(--fx))`, `--w-quote: calc(1022 * var(--fx))`,
  `--w-news-thumb: calc(411 * var(--fx))`, `--w-col: calc(310 * var(--fx))`.
- **Component gaps:** `--gap-btn: 15px` (arrow ↔ label, observed
  `space-x:15px`), `--gap-link: 10px` (arrow-link), `--gap-nav: calc(20 * var(--fx))`
  (footer nav), `--gap-tiles: 0` (client wall).
- **Radii:** `--radius-pill: 100px` — every pill button, the circle CTA,
  the custom cursor, the menu-toggle hit area. Everything else
  `--radius-0: 0` (media, tiles, figures).
- **Shadows:** none. `--shadow-none: none`. Elevation comes from theme
  flips and blend modes only.
- **Borders / hairlines:** `1px solid var(--white20)` pill ring on dark;
  `1px solid var(--black40)` on light; `1px solid var(--white25)` news
  and footer rules; all icon strokes 1 px.
- **Z-index layers:**

| Layer | Token | Value | Source |
| --- | --- | --- | --- |
| Footer (fixed, behind main) | `--z-footer` | 0 | spec |
| Main content | `--z-main` | 1 | spec |
| Hero headline over wipe panel | `--z-hero-text` | 2 | spec |
| Header | `--z-header` | 10 | observed `z:10` |
| Menu overlay | `--z-menu` | 20 | spec |
| Custom cursor | `--z-cursor` | 30 | spec |
| Skip link | `--z-skip` | 40 | spec |

### Iconography

- **Style:** hairline, 1 px strokes, square caps, no fills. All icons are
  inline SVG written per component (observed); no icon library.
- **Sizes:** arrow 20×14 (body, buttons, links); circle CTA 66×66
  desktop, 60×60 mobile; menu toggle 36×15; plus 15×15 (not used on the
  homepage sample).
- **Inventory for the build (written for the build, generic geometry):**

1. **Arrow** `.arw`, `viewBox="0 0 20 14"`, 20×14:

```html
<svg class="arw" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true" focusable="false">
  <path class="arw-t" d="M0 7H19" />
  <path class="arw-h" d="M13 1L19 7L13 13" />
</svg>
```

   CSS: `fill: none; stroke: currentColor; stroke-width: 1; stroke-linecap: square;`
   `.arw-t { stroke-dasharray: 19; stroke-dashoffset: 19 }`,
   `.arw-h { stroke-dasharray: 17; stroke-dashoffset: 17 }` (head path
   length 2 × 8.49 ≈ 17). Drawn = offset 0. Variants: rotate `90deg`
   (down, circle CTA), `-45deg` (up-right, social links).
2. **Circle** `.circ`, `viewBox="0 0 100 100"`:
   `<circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" stroke-dasharray="401" stroke-dashoffset="401" />`
   (observed values; the circumference is 301.6, so 401 hides it fully
   and `0` shows it fully).
3. **Menu toggle** — two `<span>` lines, not SVG (Components → Menu toggle).
4. **Favicon** (inline data URI, spec): a white 1 px ring on black,
   `viewBox="0 0 32 32"`, `<rect width="32" height="32" fill="#000000"/><circle cx="16" cy="16" r="10" fill="none" stroke="#FFFFFF" stroke-width="2"/>`.

---

## Design Tokens

```css
:root {
  /* color — observed */
  --black: #000000;
  --white: #FFFFFF;
  --grey-717: #717171;
  --grey-959: #959595;
  --red: #FF0000;
  --white85: rgba(255, 255, 255, 0.85);
  --white25: rgba(255, 255, 255, 0.25);
  --white20: rgba(255, 255, 255, 0.2);
  --black60: rgba(0, 0, 0, 0.6);
  --black50: rgba(0, 0, 0, 0.5);
  --black40: rgba(0, 0, 0, 0.4);
  --black30: rgba(0, 0, 0, 0.3);
  --black20: rgba(0, 0, 0, 0.2);
  --grey10: rgba(196, 196, 196, 0.1);
  /* color — spec */
  --white60: rgba(255, 255, 255, 0.6);
  --m-ink: #0B0B0D;
  --m-graphite: #2B2B2B;
  --m-ash: #5C5C5E;
  --m-fog: #B8B8B4;
  --m-bone: #E8E8E8;
  --m-ember: #C8502D;
  --m-dusk: #3B4A6B;
  --m-moss: #4E5B3A;
  --m-sand: #D6C3A1;
  --m-steel: #7D8A96;

  /* type */
  --font-sans: "Inter", "Helvetica Neue", Arial, sans-serif;
  --fw-display: 200;
  --fw-text: 300;
  --fs-hero: clamp(40px, 5vw, 96px);
  --fs-giant: clamp(96px, 20.8333vw, 400px);
  --fs-huge: clamp(56px, 10vw, 192px);
  --fs-number: clamp(80px, 12.5vw, 240px);
  --fs-h2: clamp(36px, 5vw, 96px);
  --fs-sub: clamp(22px, 2.0833vw, 40px);
  --fs-mail: clamp(28px, 3.3333vw, 64px);
  --fs-footnav: clamp(18px, 1.6667vw, 32px);
  --fs-body: clamp(16px, 1.3889vw, 26.67px);
  --fs-caption: clamp(14px, 1.1111vw, 21.33px);
  --lh-hero: 1;
  --lh-giant: 1.2;
  --lh-huge: 1.06;
  --lh-h2: 1.125;
  --lh-sub: 1.4;
  --lh-body: 2.35;
  --lh-caption: 1.875;
  --lh-btn: 1.5;
  --ls-hero: -0.05em;
  --ls-display: -0.045em;
  --ls-sub: -0.015em;
  --ls-nav: -0.03em;
  --ls-wordmark: 0.08em;

  /* fluid units + space */
  --fx: calc(100vw / 1440);
  --fy: calc(100svh / 900);
  --gutter: clamp(24px, 7.0833vw, 136px);
  --hero-h: calc(800 * var(--fy));
  --reel-h: calc(990 * var(--fy));
  --title-h: calc(800 * var(--fy));
  --sec-pad: calc(200 * var(--fy));
  --push-pad: calc(270 * var(--fy));
  --foot-pad: calc(90 * var(--fy));
  --header-top: calc(102 * var(--fy));
  --hero-title-top: calc(250 * var(--fy));
  --hero-bottom: calc(80 * var(--fy));
  --case-min-h: calc(720 * var(--fy));
  --case-stagger: calc(144 * var(--fy));
  --row-gap: calc(195 * var(--fy));
  --news-pad: calc(60 * var(--fy));
  --w-text: calc(514 * var(--fx));
  --w-intro: calc(600 * var(--fx));
  --w-form: calc(620 * var(--fx));
  --w-title: calc(720 * var(--fx));
  --w-media: calc(779 * var(--fx));
  --w-h2: calc(790 * var(--fx));
  --w-quote: calc(1022 * var(--fx));
  --w-news-thumb: calc(411 * var(--fx));
  --w-col: calc(310 * var(--fx));
  --gap-btn: 15px;
  --gap-link: 10px;
  --gap-nav: calc(20 * var(--fx));

  /* component sizes */
  --btn-pad-y: 25px;
  --btn-pad-x: 30px;
  --circle: 66px;
  --cursor: 110px;
  --mask-r: 215px;            /* 430px circle */
  --toggle-w: 36px;
  --toggle-h: 15px;

  /* radius, shadow, border */
  --radius-pill: 100px;
  --radius-0: 0;
  --shadow-none: none;
  --rule-dark: 1px solid var(--white25);
  --ring-dark: 1px solid var(--white20);
  --ring-light: 1px solid var(--black40);

  /* motion */
  --ease-out: cubic-bezier(0.43, 0.195, 0.02, 1);
  --ease-out2: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-out3: cubic-bezier(0.165, 0.84, 0.44, 1);
  --dur-blink: 300ms;
  --dur-btn: 300ms;
  --dur-theme: 500ms;
  --dur-arrow: 600ms;
  --dur-scale: 600ms;
  --dur-double: 700ms;
  --dur-line-out: 800ms;
  --dur-enter: 1000ms;
  --dur-line-in: 1100ms;
  --dur-panel: 1300ms;
  --dur-wipe: 1600ms;
  --dur-stroke: 1600ms;
  --dur-menu-link: 1800ms;
  --dur-fade: 2000ms;
  --blink-spread: 280ms;     /* max random per-letter delay */
  --line-stagger: 150ms;
  --lerp: 0.1;               /* read by JS */

  /* layers */
  --z-footer: 0;
  --z-main: 1;
  --z-hero-text: 2;
  --z-header: 10;
  --z-menu: 20;
  --z-cursor: 30;
  --z-skip: 40;

  /* breakpoints (desktop-first, use literally in @media):
     desktop          : default
     tablet           : (max-width: 1024px)
     mobile           : (max-width: 767px)
     mobile portrait  : (max-width: 600px)
     fine pointer     : (hover: hover) and (pointer: fine)             */
}
```

Mobile overrides (inside `@media (max-width: 767px)`):

```css
:root {
  --fx: calc(100vw / 375);
  --gutter: 8vw;
  --fs-hero: 11.7333vw;
  --fs-giant: 25.6vw;
  --fs-huge: 14.9333vw;
  --fs-number: 21.3333vw;
  --fs-h2: 9.6vw;
  --fs-sub: 6.4vw;
  --fs-mail: 7.4667vw;
  --fs-footnav: 4.8vw;
  --fs-body: 4.8vw;
  --fs-caption: 3.7333vw;
  --lh-h2: 1.3333;
  --lh-body: 1.6667;
  --hero-h: 85svh;
  --header-top: calc(60 * var(--fy));
  --circle: 60px;
}
```

---

## Layout & Grid

- **Max content width:** none — fluid. Content sits between
  `--gutter` paddings on both sides (102 px at 1440). No CSS grid on the
  original; rows are flex with `fx` widths. The build uses flex for
  rows and CSS grid only where stated (client wall, case grid).
- **Page gutter:** `--gutter` (54.4 px at 768, 102 px at 1440, 30 px at 375).
- **Grid:** none global. Row recipes:
  - Two-column editorial row: `display: flex; justify-content: space-between; align-items: center; gap: var(--gutter); padding: var(--sec-pad) var(--gutter)`;
    text column `width: var(--w-text)` (or `--w-intro` in `#intro`),
    media column `width: var(--w-media)`.
  - Client wall: `display: grid; grid-template-columns: repeat(6, 1fr)`.
  - Case grid: `display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--gutter); row-gap: var(--row-gap)`.
- **Breakpoints (desktop-first; the build MUST use these exact strings):**

| Name | Query | Source |
| --- | --- | --- |
| desktop | default | observed `--media-d` ≥ 1440 is the design base |
| tablet | `@media (max-width: 1024px)` | observed `--media-t` |
| mobile | `@media (max-width: 767px)` | observed `--media-m` / `@m` |
| mobile portrait | `@media (max-width: 600px)` | observed `--media-mp` |
| fine pointer | `@media (hover: hover) and (pointer: fine)` | spec, gates the custom cursor |

- **Vertical rhythm:** no baseline grid; sections stack with `fy`
  paddings (table above). Section backgrounds are flush; there are no
  gaps between sections.

Page flow, top to bottom (ids as in Page Blueprint):
`#header` (fixed) → `#hero` → `#reel` → `#intro` → `#clients` →
`#craft` → `#founders` → `#apply` (light) → `#portfolio-title` →
`#cases` → `#all-work` → `#awards` → `#news-title` → `#news` →
`#launch` → `#footer` (fixed behind `<main>` on desktop) and `#menu`
(overlay, hidden).

---

## Page Blueprint

### 1. Skip link (`.skip`)

- **Purpose:** keyboard bypass (build improvement; none observed).
- **Box:** `position: fixed; top: 12px; left: 12px; z-index: var(--z-skip); padding: 10px 18px; border-radius: var(--radius-pill); background: var(--white); color: var(--black); font-size: var(--fs-caption)`.
- **States:** `transform: translateY(-200%)` by default; `:focus` →
  `translateY(0)`, transition `transform var(--dur-btn) var(--ease-out)`.
- **Contents:** `<a class="skip" href="#main">` key `skip`.

### 2. Header (`#header`)

- **Purpose:** wordmark + menu toggle; flips color by section theme.
- **Box:** `position: fixed; top: 0; left: 0; width: 100%; z-index: var(--z-header); padding: var(--header-top) var(--gutter) 0; display: flex; justify-content: space-between; align-items: center; pointer-events: none; color: var(--black); transition: color var(--dur-theme) var(--ease-out)`.
  `#header.is-dark { color: var(--white) }`. Children set
  `pointer-events: auto`.
- **Contents:**
  1. `a.wm[href="#hero"][aria-label="Oui Will, home"]` → text key
     `header.wordmark` split into letters (Letter split); Wordmark role;
     left-aligned at the gutter. Two words separated by `0.4em`.
     (Reference: in `ow-hero.png` the wordmark sits at x ≈ 91 px of a
     1280 viewport, cap height ≈ 13 px — consistent with 102fx and a
     16fx caption size.)
  2. `button.toggle[aria-expanded="false"][aria-controls="menu"]`
     (Components → Menu toggle), right-aligned at the gutter, label
     key `header.menu` as `aria-label`.
- **Motion:** intro step 5 (letters blink in, toggle lines draw).
  Hover on the wordmark: letters re-blink (`blink_hover`, random delay
  30–290 ms, observed spread).
- **Responsive:** ≤ 767 px `padding-top: var(--header-top)` (60fy);
  sizes from tokens. No other change.

### 3. Hero (`#hero`, `data-theme="dark"`)

- **Purpose:** headline + contact CTA + scroll cue.
- **Box:** `position: relative; height: var(--hero-h); min-height: 560px; background: var(--white); overflow: hidden; padding: 0 var(--gutter)`.
- **Layers / contents (DOM order):**
  1. `div.hero-bg` — `position: absolute; inset: 0; background: var(--black); transform: translateY(-100%); will-change: transform` (the wipe panel).
  2. `h1.hero-t` — `position: absolute; top: var(--hero-title-top); left: var(--gutter); z-index: var(--z-hero-text); color: var(--white); mix-blend-mode: difference; margin: 0`;
     Display H1 role; three lines, keys `hero.l1`, `hero.l2`, `hero.l3`
     joined with `<br>`, then `<sup>` key `hero.tm`. Left-aligned. Each
     line is letter-split. Starts `transform: translateY(calc(-100 * var(--fy)))`
     (observed `shift-y:-100fy`; mobile `-10vh`).
  3. `div.hero-cta` — `position: absolute; left: var(--gutter); bottom: var(--hero-bottom)`:
     `a.btn.btn--dark[href="mailto:hello@studio.example"]` key `hero.cta`.
  4. `a.circle[href="#reel"]` — `position: absolute; right: var(--gutter); bottom: var(--hero-bottom); width: var(--circle); height: var(--circle)`; `aria-label` key `hero.circle`
     (Components → Circle CTA). Hidden ≤ 767 px (observed `d:none@m`).
- **Grid placement:** none; absolute positions above.
- **Decoration:** none besides the wipe.
- **Motion:** intro timeline steps 1–6 (hero wipe, H1 drop, letter
  blink, `™` fade, CTA draw, circle stroke).
- **Responsive:** ≤ 767 px: `height: 85svh`; H1 `top: 30svh`; CTA
  `bottom: 8svh`; circle hidden. ≤ 600 px: unchanged.
- **Reference:** `ow-hero.png` (a 1280×720 capture labelled in its own
  cookie card as a concept rebuild, so it is NOT treated as the
  original) agrees with the dump: black hero, wordmark top-left, toggle
  top-right, H1 in three left-aligned lines starting at ≈ 28 % of the
  viewport height, pill bottom-left and a 64 px down-arrow circle
  bottom-right sharing a baseline ≈ 64 px above the hero's bottom edge
  (80fy at 720 tall).

### 4. Showreel (`#reel`, dark)

- **Purpose:** full-bleed moving image with a centered title.
- **Box:** `position: relative; height: var(--reel-h); overflow: hidden; background: var(--black)`; `data-cursor="Play"`.
- **Contents:**
  1. `div.reel-media.media[data-parallax="0.3"]` — `position: absolute; inset: -15% 0; background: var(--media-reel)`; animated with `ow-drift` (Substitution plan).
  2. `h2.reel-t` — `position: absolute; inset: 0; display: grid; place-items: center; margin: 0; text-align: center`; Huge title role; color `--white`; key `reel.title`; letter-split.
- **Motion:** parallax 0.3 (Behavior → Parallax); title blinks in when
  the section becomes active; custom cursor shows `Play` / `Pause`.
- **Click:** toggles `.is-paused` on `.reel-media` (`animation-play-state: paused`) and swaps the cursor label (spec stand-in for play/pause).
- **Responsive:** ≤ 767 px height `70svh`; no custom cursor; a visible
  `button.reel-play` (pill, key `reel.play`) appears bottom-center to
  toggle the same state.

### 5. Intro (`#intro`, dark)

- **Purpose:** studio statement + media.
- **Box:** `display: flex; justify-content: space-between; align-items: center; gap: var(--gutter); padding: var(--sec-pad) var(--gutter); background: var(--black); color: var(--white)`.
- **Contents:**
  1. `div.intro-text` (`width: var(--w-intro)`): `h3.sub` key
     `intro.h3` (H3 subtitle role, multiline reveal); `p.body` key
     `intro.p` (Body role, color `--white85`, `margin-top: 40px`
     (spec)); `a.btn.btn--dark` key `intro.cta` (`margin-top: 48px` (spec)).
  2. `figure.intro-media.media[data-parallax="0.2"]` — `width: var(--w-media); aspect-ratio: 779 / 600; background: var(--media-2); margin: 0` (spec aspect).
- **Motion:** sub-title lines (`line_enter`), paragraph `fadein`, pill
  draw; media parallax 0.2 (observed ratio).
- **Responsive:** ≤ 1024 px: media `width: 45%`; ≤ 767 px: column
  stack, text first, media `width: 100%`, `gap: 48px`.

### 6. Client wall (`#clients`, dark)

- **Purpose:** twelve client marks.
- **Box:** `padding: 0 var(--gutter) var(--sec-pad); background: var(--black)`.
- **Contents:** `ul.logos` — `display: grid; grid-template-columns: repeat(6, 1fr); list-style: none; margin: 0; padding: 0`;
  12 `li.logo` — `aspect-ratio: 170 / 110; display: grid; place-items: center`
  (observed tile width 170 px; aspect spec), each holding a text
  wordmark `span.logo-t` (keys `client.01`–`client.12`): Caption role at
  `calc(18 * var(--fx))` min 14px, weight 300, `letter-spacing: 0.02em`,
  color `--white85`.
- **Motion:** each tile `fadein` (2000 ms) with `60ms × index` delay
  when the wall becomes active (spec stagger).
- **Responsive:** ≤ 1024 px 4 columns; ≤ 767 px 3 columns; ≤ 600 px
  2 columns.

### 7. Craft row (`#craft`, dark)

- **Purpose:** editorial claim + media (observed `<block-article>`).
- **Box:** two-column editorial row recipe; text left, media right.
- **Contents:** `div.art-text` (`width: var(--w-text)`): `h2.art-t`
  key `craft.h2` (H2 role, lh 1.125, multiline reveal); `p.body` key
  `craft.p` (`--white85`, margin-top 40px); `a.btn.btn--dark` key
  `craft.cta` (margin-top 48px). `figure.art-media.media[data-parallax="0.1"]`
  (`width: var(--w-media); aspect-ratio: 779 / 600; background: var(--media-3)`).
- **Responsive:** as `#intro`.

### 8. Founders row (`#founders`, dark)

- Same as `#craft` with `flex-direction: row-reverse` (media left,
  text right), keys `founders.h2`, `founders.p`, `founders.cta`,
  media `--media-4`, parallax 0.1. `padding-top: 0` (rows separated by
  `--row-gap` = `margin-top: var(--row-gap)` (observed `space-y:195fy`)).
- **Responsive:** ≤ 767 px stack text first (cancel row-reverse).

### 9. Apply push (`#apply`, `data-theme="light"`)

- **Purpose:** the single white interlude with one CTA.
- **Box:** `padding: var(--push-pad) var(--gutter); background: var(--white); color: var(--black); text-align: center`; `data-cursor="Jump in"` (cursor inverted: black circle, white label).
- **Contents:** `h2.push-t` key `apply.h2` (H2 role, `max-width: var(--w-quote); margin: 0 auto`);
  `a.btn.btn--light-theme` key `apply.cta` (`margin-top: 56px` (spec)).
- **Motion:** title multiline reveal; pill draw. Header flips to
  black while this section is under it.
- **Responsive:** ≤ 767 px padding `120px 8vw`.

### 10. Portfolio title (`#portfolio-title`, dark)

- **Purpose:** giant section title with a mask-cursor reveal.
- **Box:** `position: relative; height: var(--title-h); display: grid; place-items: center; overflow: hidden; background: var(--black)`.
- **Contents:**
  1. `div.mask-layer` — `position: absolute; inset: 0; background: var(--media-5); clip-path: circle(0px at var(--mx, 50%) var(--my, 50%)); transition: clip-path var(--dur-scale) var(--ease-out3)`.
     `.is-hover .mask-layer { clip-path: circle(var(--mask-r) at var(--mx) var(--my)) }`.
  2. `h2.giant` key `portfolio.title` — Giant title role, `position: relative; z-index: 1; color: var(--white); mix-blend-mode: difference; margin: 0`; letter-split.
- **Motion:** title blink on active; mask circle follows the pointer
  with lerp 0.1 (observed `<custom-cursor>` mask mode, 430 px circle).
- **Responsive:** ≤ 767 px `height: 60svh`; no mask (no hover).

### 11. Case grid (`#cases`, dark)

- **Purpose:** six selected projects in a staggered collage.
- **Box:** `padding: 0 var(--gutter) var(--sec-pad); background: var(--black)`.
- **Grid:** `display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--gutter); row-gap: var(--row-gap)`.
  Tiles 1 and 4 (`:nth-child(3n+1)`, observed indices 0, 3, 6 full
  width) `grid-column: 1 / -1`; others one column each. Tiles 3 and 6
  (the right-hand half tile of each pair) `margin-top: var(--case-stagger)`
  (spec reading of the observed `m-t:-144fy` stagger, applied as a
  downward offset so tiles never overlap).
- **Contents per tile** `article.case` (`min-height: var(--case-min-h); display: flex; flex-direction: column; gap: 24px`):
  1. `a.case-media[href="#cases"]` → `div.case-img.media` (`aspect-ratio: 16 / 9` full tiles, `4 / 5` half tiles (spec); `overflow: hidden`) → inner `div.case-fill` (`position: absolute; inset: 0; background: var(--media-N); transform: scale(1.2); transition: transform var(--dur-fade) var(--ease-out)`; `.is-active` → `scale(1.01)`, observed values).
  2. `p.case-logo` — text wordmark, key `case.N.brand`, `font-size: 22px; line-height: 22px` (observed 22 px logo height), weight 300, `letter-spacing: 0.04em`.
  3. `p.case-desc.body` key `case.N.desc` (Body role, `--white85`, `max-width: var(--w-text)`, multiline reveal).
  4. `a.alink` key `case.cta` (Components → Arrow link).
- **Responsive:** ≤ 767 px single column, all tiles `grid-column: 1 / -1`, no stagger, `row-gap: 80px`, images `4 / 5`.

### 12. All-work title (`#all-work`, dark)

- **Box:** `padding: var(--sec-pad) var(--gutter); display: grid; place-items: center; gap: 40px; background: var(--black); text-align: center`; `data-cursor="View"`.
- **Contents:** `h2.huge` key `allwork.title` (Huge title role,
  letter-split); `a.alink.alink--lg` key `allwork.cta` (`large` variant:
  `--fs-sub`, gap 30px).
- **Responsive:** padding `100px 8vw`.

### 13. Awards (`#awards`, dark)

- **Box:** `display: flex; justify-content: space-between; align-items: flex-start; gap: var(--gutter); padding: var(--sec-pad) var(--gutter); background: var(--black)`.
- **Contents:**
  1. `div.aw-left` (`width: var(--w-title)`): `p.aw-num` (Number role,
     key `awards.num`, digits as roll columns — Behavior → Roll number);
     `p.sub` key `awards.label` (H3 subtitle role, `margin-top: 24px`);
     `div.aw-mark.media[data-parallax="0.5"]` (`width: 120px; aspect-ratio: 1; margin-top: 80px; background: var(--media-mark); transform: rotate(12deg)` (spec stand-in for the trophy image)).
  2. `ul.aw-list` (`width: var(--w-form)`): six `li` rows, each
     `display: flex; justify-content: space-between; padding: 18px 0; border-bottom: var(--rule-dark)`;
     left `span.aw-count` (Caption, tabular) key `awards.N.count`, right
     `span.aw-name` (Caption, `--white85`) key `awards.N.name`; first
     row also `border-top: var(--rule-dark)`.
- **Responsive:** ≤ 767 px stacked, both widths 100 %.

### 14. News title (`#news-title`, dark)

- Same box as `#portfolio-title` without the mask layer; `h2.giant` key
  `news.title`.

### 15. News list (`#news`, dark)

- **Box:** `padding: 0 var(--gutter) var(--sec-pad); background: var(--black)`.
- **Contents:** `ol.news-list` of 3 `li.news-row`
  (`display: flex; gap: calc(60 * var(--fx)); align-items: flex-start; padding: var(--news-pad) 0; border-bottom: var(--rule-dark)`;
  first row `border-top: var(--rule-dark)`):
  1. `a.news-thumb.media` (`width: var(--w-news-thumb); flex: none; aspect-ratio: 5 / 4; background: var(--media-N)`; observed 80 % ratio → height = 0.8 × width).
  2. `div.news-text`: `time.news-date` (Caption, `--white60`, tabular, key
     `news.N.date`); `h3.news-h` (H3 subtitle role, `margin: 12px 0 24px`,
     key `news.N.title`, `max-width: var(--w-title)`); `a.alink` key `news.cta`.
- **Responsive:** ≤ 767 px rows stack: thumb 100 % width, text below.

### 16. Launch push (`#launch`, dark)

- **Box:** `position: relative; padding: var(--push-pad) var(--gutter); text-align: center; overflow: hidden; background: var(--black); color: var(--white)`; `data-cursor="Jump in"`.
- **Contents:** `div.launch-bg.media[data-parallax="0.1"]` (`position: absolute; inset: -10% 0; background: var(--media-launch); opacity: 0.55`);
  `h2.push-t` key `launch.h2` (H2 role, `position: relative`,
  `max-width: var(--w-quote); margin: 0 auto`); `a.btn.btn--white` key
  `launch.cta` (`position: relative; margin-top: 56px`).
- **Responsive:** padding `120px 8vw`.

### 17. Footer (`#footer`, dark)

- **Purpose:** contact, navigation, studios, socials, legal.
- **Box (desktop, > 767 px):** `position: fixed; left: 0; bottom: 0; width: 100%; height: 100svh; z-index: var(--z-footer); padding: var(--foot-pad) var(--gutter); background: var(--black); color: var(--white); display: flex; flex-direction: column; justify-content: space-between`
  (observed `fixed tl:0 h:100vh p-y:90fy`). `<main>` gets
  `position: relative; z-index: var(--z-main); background: var(--black); margin-bottom: 100svh`
  so the footer is revealed as main scrolls off (spec mechanism for the
  observed fixed footer). The footer has `visibility: hidden` until
  `main`'s bottom is within one viewport (Behavior → Footer reveal) so
  its links cannot be tabbed while covered.
- **Contents (top → bottom):**
  1. `div.ft-top` (`display: flex; justify-content: space-between; align-items: flex-start`):
     `a.ft-mail[href="mailto:hello@studio.example"]` (Footer mail role,
     key `footer.mail`, app-line underline); `nav[aria-label="Footer"] ul.ft-nav`
     (`width: var(--w-col)`; Footer nav role; keys `footer.nav.1`–`4`).
  2. `div.ft-mid` (`display: flex; gap: var(--gutter)`): two
     `address.ft-addr` (`width: var(--w-col)`, Caption, `font-style: normal`,
     heading line `--white`, lines `--white85`; keys `footer.addr.1.*`,
     `footer.addr.2.*`) and `div.ft-promo` (`width: var(--w-col)`;
     Caption; key `footer.promo.h`, `footer.promo.p`, `a.alink` key
     `footer.promo.cta`).
  3. `div.ft-bot` (`display: flex; justify-content: space-between; align-items: center; padding-top: 30px; border-top: var(--rule-dark)`):
     `span.ft-wm` text wordmark key `footer.wordmark` (`font-size: 22px`,
     weight 300, `letter-spacing: 0.08em`; observed logo 87 px wide);
     `ul.ft-social` of three `a.alink.alink--social` (arrow rotated
     `-45deg`, keys `footer.social.1`–`3`, `gap: var(--gap-nav)`);
     `ul.ft-legal` keys `footer.legal.1`, `footer.legal.2`, `footer.cr`
     (Caption, `--white60`).
- **Responsive:** ≤ 767 px `position: relative; height: auto; visibility: visible; padding: 80px 8vw`;
  `main { margin-bottom: 0 }`; every row stacks with `gap: 48px`.

### 18. Menu overlay (`#menu`)

- **Purpose:** full-screen navigation.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu); visibility: hidden; pointer-events: none` until open.
- **Contents:**
  1. `div.menu-backdrop` — `position: absolute; inset: 0; background: var(--black); opacity: 0`.
  2. `div.menu-panel[role="dialog"][aria-modal="true"][aria-label="Menu"]` —
     `position: absolute; inset: 0; background: var(--white); color: var(--black); transform: translateY(-103%); display: flex; justify-content: space-between; align-items: center; padding: 0 var(--gutter)`
     (observed `shift-y:-103%`).
     - `nav[aria-label="Primary"] ul.menu-list`: 6 `li` → `a.menu-a`
       (H3 subtitle size `--fs-sub`, weight 200, `line-height: 2`,
       `letter-spacing: var(--ls-nav)`; keys `menu.1`–`menu.6`).
     - `div.menu-side` (`width: var(--w-form)`): `a.menu-mail`
       (Footer mail role, key `footer.mail`), `p` promo (Caption,
       `--black60`, key `footer.promo.p`).
  3. No separate close button: the header toggle closes the menu. While
     the menu is open `#header` gets `z-index: 25` (spec, above
     `--z-menu`) so the toggle stays clickable and shows the × state.
- **Motion:** Behavior → Menu.
- **Responsive:** ≤ 767 px `.menu-panel` stacks (`flex-direction: column; justify-content: center; align-items: flex-start; gap: 48px`); links `font-size: 9.6vw; line-height: 1.5`.

### 19. Custom cursor (`#cursor`)

- `div#cursor[aria-hidden="true"]` > `span.cursor-l` — Components →
  Custom cursor. Only rendered/active under the fine-pointer query.

### DOM skeleton

```html
<body>
  <a class="skip" href="#main"></a>
  <header id="header">
    <a class="wm" href="#hero" aria-label="Oui Will, home"><span class="ls"></span></a>
    <button class="toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="">
      <span class="tg-l tg-l1"><i></i><i></i></span>
      <span class="tg-l tg-l2"><i></i><i></i></span>
    </button>
  </header>
  <div id="menu" aria-hidden="true">
    <div class="menu-backdrop"></div>
    <div class="menu-panel" role="dialog" aria-modal="true" aria-label="Menu">
      <nav aria-label="Primary"><ul class="menu-list"><li><a class="menu-a" href="#hero"></a></li><!-- ×6 --></ul></nav>
      <div class="menu-side"><a class="menu-mail uline" href="mailto:hello@studio.example"></a><p></p></div>
    </div>
  </div>
  <main id="main">
    <section id="hero" data-theme="dark">
      <div class="hero-bg"></div>
      <h1 class="hero-t"><span class="ls"></span><br><span class="ls"></span><br><span class="ls"></span><sup>™</sup></h1>
      <div class="hero-cta"><a class="btn btn--dark" href="mailto:hello@studio.example">…</a></div>
      <a class="circle" href="#reel" aria-label=""><svg class="circ">…</svg><svg class="arw arw--down">…</svg></a>
    </section>
    <section id="reel" data-theme="dark" data-cursor="Play">
      <div class="reel-media media" data-parallax="0.3"></div>
      <h2 class="reel-t"><span class="ls"></span></h2>
      <button class="btn btn--dark reel-play" type="button">…</button>
    </section>
    <section id="intro" data-theme="dark">
      <div class="intro-text"><h3 class="sub ml"></h3><p class="body fade"></p><a class="btn btn--dark" href="#footer">…</a></div>
      <figure class="intro-media media" data-parallax="0.2"></figure>
    </section>
    <section id="clients" data-theme="dark" aria-label="Clients"><ul class="logos"><li class="logo"><span class="logo-t"></span></li><!-- ×12 --></ul></section>
    <section id="craft" data-theme="dark" class="art">…</section>
    <section id="founders" data-theme="dark" class="art art--rev">…</section>
    <section id="apply" data-theme="light" data-cursor="Jump in"><h2 class="push-t ml"></h2><a class="btn btn--light-theme" href="#apply">…</a></section>
    <section id="portfolio-title" data-theme="dark"><div class="mask-layer"></div><h2 class="giant"><span class="ls"></span></h2></section>
    <section id="cases" data-theme="dark" aria-label="Selected projects">
      <article class="case case--full">
        <a class="case-media" href="#cases" aria-label=""><div class="case-img media"><div class="case-fill"></div></div></a>
        <p class="case-logo"></p><p class="case-desc body ml"></p><a class="alink" href="#cases">…</a>
      </article>
      <!-- ×6 -->
    </section>
    <section id="all-work" data-theme="dark" data-cursor="View"><h2 class="huge"><span class="ls"></span></h2><a class="alink alink--lg" href="#cases">…</a></section>
    <section id="awards" data-theme="dark">
      <div class="aw-left"><p class="aw-num" aria-label="45+"></p><p class="sub"></p><div class="aw-mark media" data-parallax="0.5"></div></div>
      <ul class="aw-list"><li><span class="aw-count"></span><span class="aw-name"></span></li><!-- ×6 --></ul>
    </section>
    <section id="news-title" data-theme="dark"><h2 class="giant"><span class="ls"></span></h2></section>
    <section id="news" data-theme="dark" aria-label="Latest news">
      <ol class="news-list"><li class="news-row"><a class="news-thumb media" href="#news" aria-label=""></a><div class="news-text"><time class="news-date"></time><h3 class="news-h"></h3><a class="alink" href="#news">…</a></div></li><!-- ×3 --></ol>
    </section>
    <section id="launch" data-theme="dark" data-cursor="Jump in"><div class="launch-bg media" data-parallax="0.1"></div><h2 class="push-t ml"></h2><a class="btn btn--white" href="#launch">…</a></section>
  </main>
  <footer id="footer" data-theme="dark">
    <div class="ft-top"><a class="ft-mail uline" href="mailto:hello@studio.example"></a><nav aria-label="Footer"><ul class="ft-nav">…×4</ul></nav></div>
    <div class="ft-mid"><address class="ft-addr"></address><address class="ft-addr"></address><div class="ft-promo"></div></div>
    <div class="ft-bot"><span class="ft-wm"></span><ul class="ft-social">…×3</ul><ul class="ft-legal">…×3</ul></div>
  </footer>
  <div id="cursor" aria-hidden="true"><span class="cursor-l"></span></div>
  <script src="../../js/ouiwill/script.js" defer></script>
</body>
```

---

## Components

### Pill button (`a.btn`, `button.btn`)

Observed `<arrow-button>` / `<arrow-submit>`.

- **Anatomy:** `a.btn` (`position: relative; display: inline-flex; align-items: center; gap: var(--gap-btn); padding: var(--btn-pad-y) var(--btn-pad-x); border-radius: var(--radius-pill); font-size: var(--fs-caption); line-height: var(--lh-btn); font-weight: var(--fw-text); isolation: isolate; overflow: hidden`)
  → `span.btn-fill` (`position: absolute; inset: 0; border-radius: inherit; z-index: -1; transform: scaleY(0); transform-origin: bottom`)
  → `span.btn-ring` (`position: absolute; inset: 0; border-radius: inherit; border: var(--ring-dark)`)
  → `svg.arw` (20×14) → `span.btn-l.ls` (label, letter-split).
- **Sizes:** height = 1.5 × font + 50 px → 74 px at 1440, 71 px at 768
  (14 px font → 71 px), 71 px at 375. Width = content.
- **Variants:**

| Variant | Use | Text | Ring | Fill on hover | Text on hover |
| --- | --- | --- | --- | --- | --- |
| `.btn--dark` | on dark (observed `theme="dark"`) | `--white` | `--white20` | `--white` | `--black` |
| `.btn--light-theme` | on light (observed `theme="alight"`) | `--black` | `--black40` | `--black` | `--white` |
| `.btn--white` | white pill on dark (observed `theme="light"`) | `--black` on `--white` fill (fill at `scaleY(1)` by default) | none | `--black` (fill scales to 0) | `--white`, ring `--white20` |

- **States (`.btn--dark`; other variants mirror per table):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | 1px `--white20` | fill `scaleY(0)` | — |
| Hover | fill `#FFFFFF` (`scaleY(1)`) | `#000000` | ring `opacity: 0` | arrow redraws; label letters `blink_hover` | `transform var(--dur-btn) var(--ease-out)`, `color var(--dur-btn) var(--ease-out)` |
| Focus-visible | as hover | as hover | `outline: 2px solid #FFFFFF; outline-offset: 3px` | as hover | same |
| Active / pressed | fill `#FFFFFF` | `#000000` | none | `scale(0.98)` (spec) | 120ms |
| Disabled (`[aria-disabled="true"]`, observed sending state) | transparent | inherit | 1px ring | none; `opacity: 0.5; pointer-events: none` | — |

- **Entry animation** (observed formula, delay `d` per instance):
  ring `fadein` at `d`; arrow trunk draws at `d`, head at `d + 400ms`
  (600 ms each); label letters blink at `d + 700ms` + random 0–280 ms.

```html
<a class="btn btn--dark" href="mailto:hello@studio.example">
  <span class="btn-fill" aria-hidden="true"></span>
  <span class="btn-ring" aria-hidden="true"></span>
  <svg class="arw" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true" focusable="false"><path class="arw-t" d="M0 7H19"/><path class="arw-h" d="M13 1L19 7L13 13"/></svg>
  <span class="btn-l ls" aria-label="Say hello"></span>
</a>
```

### Arrow link (`a.alink`)

Observed `<arrow-link>`.

- **Anatomy:** `a.alink` (`display: inline-flex; align-items: center; gap: var(--gap-link); font-size: var(--fs-caption); line-height: 1`) → `svg.arw` → `span.ls` label.
- **Variants:** `.alink--lg` (`font-size: var(--fs-sub); gap: 30px`,
  observed `large=true` `fs:24fx` — the build uses `--fs-sub` (30fx) for
  one fewer token, spec); `.alink--social` (arrow `rotate(-45deg)`,
  observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | social arrow `rotate(-45deg)` | — |
| Hover | none | inherit | none | arrow redraws; social arrow `rotate(0)`; label `blink_hover` | `transform var(--dur-arrow) var(--ease-out3)` |
| Focus-visible | none | inherit | `outline: 2px solid currentColor; outline-offset: 4px` | as hover | same |
| Active | none | inherit | none | none | — |
| Disabled | n/a | — | — | — | — |

### Arrow icon (`svg.arw`)

Observed `<app-arrow>` (three 1 px strips, two stacked instances). Build
simplification (spec): one SVG with two paths drawn by
`stroke-dashoffset`.

- **Draw-in:** `.arw.is-drawn .arw-t { stroke-dashoffset: 0; transition: stroke-dashoffset var(--dur-arrow) var(--ease-out2) }`,
  `.arw.is-drawn .arw-h { stroke-dashoffset: 0; transition: stroke-dashoffset var(--dur-arrow) var(--ease-out3) 400ms }` (observed: trunk at d, head at d + 0.4 s, 0.6 s each).
- **Redraw on parent hover:** `a:hover .arw path { animation: ow-redraw var(--dur-arrow) var(--ease-out2) both }`, head with `animation-delay: 150ms` (spec).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (undrawn) | none | `currentColor` | — | offsets 19 / 17 | — |
| Drawn (`.is-drawn`) | none | `currentColor` | — | offsets 0 | 600ms, head +400ms |
| Parent hover | none | `currentColor` | — | `ow-redraw` replay | 600ms |
| Focus / Active / Disabled | inherits parent | — | — | — | — |

### Underline (`.uline`)

Observed `<app-line>`: draw `scaleX(0 → 1)` from the left on hover, wipe
out to the right on leave.

- **Anatomy:** `.uline { position: relative }` + `::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0.25em; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right }`.

| State | Background | Text | Border / ring | Transform (`::after`) | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | none | `scaleX(0)`, origin right | `transform var(--dur-line-out) var(--ease-out2)` |
| Hover | none | inherit | none | `scaleX(1)`, origin left | `transform var(--dur-line-in) var(--ease-out2)` |
| Focus-visible | none | inherit | `outline: 2px solid currentColor; outline-offset: 4px` | `scaleX(1)` | same |
| Active | none | inherit | none | `scaleX(1)` | — |
| Current | n/a | — | — | — | — |

### Circle CTA (`a.circle`)

Observed `<circle-button>`.

- **Anatomy:** `a.circle` (`display: grid; place-items: center; border-radius: var(--radius-pill); color: var(--white)`) → `svg.circ` (`position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg)` so the stroke starts at 12 o'clock (spec)) + `svg.arw.arw--down` (`transform: rotate(90deg)`).
- **Entry:** `.circle.is-drawn .circ circle { stroke-dashoffset: 0; transition: stroke-dashoffset var(--dur-stroke) var(--ease-out3) }` (observed 401 → 0, 1.6 s), arrow draws at +400 ms.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | drawn 1px circle | arrow `rotate(90deg)` | — |
| Hover | transparent | `#FFFFFF` | circle stays | arrow `translateY(4px) rotate(90deg)` (spec) | `transform var(--dur-btn) var(--ease-out)` |
| Focus-visible | transparent | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: 4px` | as hover | same |
| Active | transparent | `#FFFFFF` | — | `scale(0.96)` | 120ms |
| Disabled | n/a | — | — | — | — |

Click: smooth-scrolls to `#reel` (`behavior: 'smooth'`, or `auto` under
reduced motion).

### Menu toggle (`button.toggle`)

Observed: 36×15, two 1 px lines, each two overlapping strips; hover
re-draws (`burger_line1_start` / `_end`, 1.3 s); open state becomes ×
(`burger_close_line1/2`, 0.3 s).

- **Anatomy:** `button.toggle` (`position: relative; width: var(--toggle-w); height: var(--toggle-h); padding: 0; border: 0; background: none; color: inherit; cursor: pointer`) plus an invisible hit area `::before { content: ""; position: absolute; inset: -14px -4px; }` (≥ 44 px, spec).
  Lines `.tg-l` (`position: absolute; left: 0; width: 100%; height: 1px; overflow: hidden`): `.tg-l1 { top: 2px }`, `.tg-l2 { bottom: 2px }` (11 px apart; matches `ow-hero.png`).
  Each line holds two `<i>` strips (`position: absolute; inset: 0; background: currentColor`): `i:first-child` static, `i:last-child` with `transform: translateX(-101%)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit (header color) | — | strip 1 `scaleX(1)`, strip 2 off-left | — |
| Hover | none | inherit | — | strip 1 runs `burger_line1_end` (wipes out right), strip 2 runs `burger_line1_start` (draws in from left); line 2 delayed 100ms | `var(--dur-panel) var(--ease-out2)` |
| Focus-visible | none | inherit | `outline: 2px solid currentColor; outline-offset: 6px` | as hover | — |
| Open (`aria-expanded="true"`) | none | `#000000` (over white panel) | — | `.tg-l1 { top: 7px; transform: rotate(45deg) }`, `.tg-l2 { bottom: 7px; transform: rotate(-45deg) }` | `burger_close_line1/2`, 300ms `--ease-out` |
| Active | none | inherit | — | none | — |

### Menu link (`a.menu-a`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#000000` | none | entry from `translateY(calc(-100 * var(--fy)))`, `opacity: 0` | — |
| Open | none | `#000000` | none | `translateY(0)`, `opacity: 1` | `transform var(--dur-menu-link) var(--ease-out)` with per-item delay |
| Sibling hovered (`.menu-list:hover a:not(:hover)`) | none | `opacity: 0.4` | none | — | `opacity 500ms var(--ease-out)` (observed) |
| Focus-visible | none | `#000000` | `outline: 2px solid #000000; outline-offset: 4px` | — | — |
| Current (`aria-current="page"`, Home) | none | `#000000` | none | stays at opacity 1 | — |

### Custom cursor (`#cursor`)

Observed `<cursor-wrapper>` / `<custom-cursor>`: damped lerp (0.1), a
110 px circle that scales in over 0.6 s `easeOut3` and carries a label.

- **Anatomy:** `#cursor { position: fixed; left: 0; top: 0; width: var(--cursor); height: var(--cursor); margin: calc(var(--cursor) / -2) 0 0 calc(var(--cursor) / -2); border-radius: var(--radius-pill); background: var(--white); color: var(--black); display: grid; place-items: center; pointer-events: none; z-index: var(--z-cursor); transform: translate3d(var(--cx), var(--cy), 0) scale(0); transition: transform var(--dur-scale) var(--ease-out3) }`
  — the scale transition must not fight the lerped translate: JS writes
  `transform` every frame including the current scale value (Behavior →
  Custom cursor), and CSS transitions only apply to the `.cursor-l`
  label opacity. Label: Caption role, `font-weight: 300`.
- **Inverted** (`#cursor.is-light`, over `data-theme="light"`): `background: var(--black); color: var(--white)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden (outside zones) | `#FFFFFF` | `#000000` | none | scale 0 | scale lerp toward 0 |
| Over `[data-cursor]` | `#FFFFFF` (`#000000` on light) | label | none | scale 1 | scale lerp toward 1 (≈ 600 ms feel) |
| Pressed (mousedown in zone) | same | same | none | scale 0.9 (spec) | — |
| Focus / Disabled | n/a | — | — | — | — |

### Case tile (`article.case`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (not yet active) | media gradient | `#FFFFFF` / `--white85` | none | `.case-fill` `scale(1.2)` | — |
| Active (in view) | same | same | none | `.case-fill` `scale(1.01)` | `transform 2000ms var(--ease-out)` |
| Hover on `.case-media` | same | same | none | `.case-fill` `scale(1.05)` (spec) | `transform var(--dur-enter) var(--ease-out3)` |
| Focus-visible (`.case-media`) | same | — | `outline: 2px solid #FFFFFF; outline-offset: 4px` | as hover | same |
| Active / pressed | same | — | — | — | — |

### News row (`li.news-row`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#000000` | title `#FFFFFF`, date `--white60` | bottom rule `--white25` | thumb fill `scale(1)` | — |
| Hover (row) | same | same | same | thumb fill `scale(1.05)`; arrow redraw | `transform var(--dur-enter) var(--ease-out3)` |
| Focus-visible (links) | same | same | `outline: 2px solid #FFFFFF; outline-offset: 4px` | — | — |
| Active / Disabled | n/a | — | — | — | — |

### Letter split (`.ls`)

Not interactive; see Behavior → Letter split. States: letters
`opacity: 0` → `.is-in` runs `blink` (300 ms) per letter with a random
delay; hover on the closest link runs `blink_hover`.

### Multiline reveal (`.ml`)

Observed `<core-multiline>`: each measured line wraps in a mask and
animates `line_enter` (translateY(100%) rotate(3deg) opacity 0 → 0/0/1)
with `150ms × index` delay. See Behavior → Multiline.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| UtilityCSS (in-house atomic CSS) | in-house | header comment in `js/index__2e1ba3ae.js:1-15`; class syntax `variant:prop:value@media` | parses class attributes at runtime and injects CSS; MutationObserver-driven |
| Custom Elements v1 framework | in-house | 28 `customElements.define(...)` calls; `class X extends Component extends HTMLElement` | lifecycle `created/attached/ready/update/resize/render/afterRender/detached` |
| `<scroll-manager>` / `<scroll-object>` | in-house | `js/index__2e1ba3ae.js:1301-1689` | rAF scroll driver; `is-active` when within 0.9 × viewport; parallax/scale/fade; theme overlap → header `is-dark` |
| `<letter-split>` | in-house | `js/index__2e1ba3ae.js:2374-2583` | per-letter spans with random 0–0.28 s delays |
| `<core-multiline>` | in-house | `js/index__2e1ba3ae.js:2585-2884` | measured line masks, `line_enter` |
| `<cursor-wrapper>` / `<custom-cursor>` | in-house | `js/index__2e1ba3ae.js:2872-3009` | lerp 0.1, label/mask/media modes |
| `<roll-number>` | in-house | `js/index__2e1ba3ae.js:1691-1760` | per-digit 10-position cylinder |
| CubicBezier solver | port of WebKit `UnitBezier.h` | `js/index__2e1ba3ae.js:1484-1554` | easing for scroll-driven scale/fade |
| IntersectionObserver | native | `js/index__2e1ba3ae.js:5764` | lazy `<video data-src>` / images |
| MutationObserver | native | `js/index__2e1ba3ae.js:720` | UtilityCSS |
| XMLHttpRequest + `history.pushState` | native | `js/index__2e1ba3ae.js:5633, 5651, 5827` | headless WordPress JSON, client routing |
| Vimeo player (iframe) | hosted | `player.vimeo.com/video/…` in `block-video` render | alternative showreel mode |

Not present (searched): React, Vue, Next, Astro, Tailwind, jQuery,
GSAP, Three.js, Lottie, Framer Motion, ScrollTrigger, Barba, Swup,
WebGL.

**Build allowances:**

- Vanilla JS only. The build MUST NOT load any CDN script. Everything
  above is re-implemented in ~400 lines: letter split, multiline,
  section activation (IntersectionObserver), parallax (one rAF loop),
  header theme, menu, cursor, roll number, footer reveal.
- If `script.js` fails, the page must still read top to bottom: all
  text visible (no `opacity: 0` unless `html.js` is set), hero shown in
  its final black state, menu reachable as a plain anchor list is NOT
  required (the toggle simply does nothing), footer static.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `letter_enter` | `css/styles__c134c95a.css:288-295` | 1000ms | `--ease-out` | wordmark letters |
| `letter_leave` | `css/styles__c134c95a.css:296` | 0 (empty) | — | not built |
| `blink` | `css/styles__c134c95a.css:299-306` | 300ms | `--ease-out` | per-letter reveal |
| `blink_hover` | `css/styles__c134c95a.css:309-316` | 300ms | `--ease-out` | link hover flicker |
| `double_blink` | `css/styles__c134c95a.css:319-332` | 700ms | `--ease-out` | emphasized labels (`.btn--white`) |
| `fadein` | `css/styles__c134c95a.css:346-349` | 2000ms | `--ease-out` | `.is-active .fade` |
| `fadeout` | `css/styles__c134c95a.css:350-353` | 0 → 2000ms | `--ease-out` | not built |
| `scaleXIn` | `css/styles__c134c95a.css:375-378` | 1800ms | `--ease-out` | footer link underline in |
| `scaleXOut` | `css/styles__c134c95a.css:379-382` | 1000ms | `--ease-out` | footer link underline out |
| `burger_line1_start` | `css/styles__c134c95a.css:386-389` | 1300ms | `--ease-out2` | toggle hover strip in |
| `burger_line1_end` | `css/styles__c134c95a.css:390-393` | 1300ms | `--ease-out2` | toggle hover strip out |
| `burger_line1_start_leave` | `css/styles__c134c95a.css:394-397` | 800ms | `--ease-out2` | toggle reset |
| `slow_line_start` / `slow_line_start2` | `css/styles__c134c95a.css:400-407` | 600 / 700ms | `--ease-out2` | push-section underline (not built) |
| `burger_line2_start` / `burger_line2_end` | `css/styles__c134c95a.css:410-417` | 1300ms | `--ease-out2` | second toggle line |
| `burger_close_line1` / `burger_close_line2` | `css/styles__c134c95a.css:419-428` | 300ms | `--ease-out` | toggle → × |
| `underline_start` / `underline_end` | `css/styles__c134c95a.css:431-438` | 0 | — | reserved, not built |
| `line_enter` | `js/index__2e1ba3ae.js:2618-2621` (component style) | 2000ms | `--ease-out` | multiline reveal |
| `ow-redraw` | (spec) | 600ms | `--ease-out2` | arrow redraw on hover |
| `ow-drift` | (spec) | 18000ms | `linear` | media stand-in motion |

Bodies the build MUST use (names and durations observed; bodies are
(spec) unless noted — the dump records names, durations and triggers,
not every body):

```css
@keyframes blink {            /* (spec body) */
  0%   { opacity: 0; }
  30%  { opacity: 1; }
  55%  { opacity: 0.15; }
  100% { opacity: 1; }
}
@keyframes blink_hover {      /* (spec body) */
  0%   { opacity: 1; }
  25%  { opacity: 0.1; }
  55%  { opacity: 1; }
  75%  { opacity: 0.35; }
  100% { opacity: 1; }
}
@keyframes double_blink {     /* (spec body) */
  0%   { opacity: 0; }
  15%  { opacity: 1; }
  30%  { opacity: 0.1; }
  50%  { opacity: 1; }
  70%  { opacity: 0.2; }
  100% { opacity: 1; }
}
@keyframes letter_enter {     /* (spec body) */
  from { opacity: 0; transform: translateY(40%); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadein {           /* observed name; body spec */
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes scaleXIn {
  from { transform: scaleX(0); transform-origin: left; }
  to   { transform: scaleX(1); transform-origin: left; }
}
@keyframes scaleXOut {
  from { transform: scaleX(1); transform-origin: right; }
  to   { transform: scaleX(0); transform-origin: right; }
}
@keyframes burger_line1_start {
  from { transform: translateX(-101%); }
  to   { transform: translateX(0); }
}
@keyframes burger_line1_end {
  from { transform: translateX(0); }
  to   { transform: translateX(101%); }
}
@keyframes burger_line1_start_leave {
  from { transform: translateX(0); }
  to   { transform: translateX(0); }
}
@keyframes burger_close_line1 {
  from { transform: translateY(0) rotate(0deg); }
  to   { transform: translateY(5px) rotate(45deg); }
}
@keyframes burger_close_line2 {
  from { transform: translateY(0) rotate(0deg); }
  to   { transform: translateY(-5px) rotate(-45deg); }
}
@keyframes line_enter {       /* observed motion: 100% down, 3deg, fade in */
  from { opacity: 0; transform: translateY(100%) rotate(3deg); }
  to   { opacity: 1; transform: translateY(0) rotate(0deg); }
}
@keyframes ow-redraw {        /* (spec) used on .arw paths, set --len per path */
  0%   { stroke-dashoffset: 0; }
  45%  { stroke-dashoffset: calc(var(--len) * -1); }
  46%  { stroke-dashoffset: var(--len); }
  100% { stroke-dashoffset: 0; }
}
@keyframes ow-drift {         /* (spec) media stand-ins */
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

Set `--len: 19` on `.arw-t` and `--len: 17` on `.arw-h`.
`burger_close_line1/2` are applied with `animation-fill-mode: forwards`
on open; on close the class is removed (instant reset is acceptable).

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla (setTimeout + classes) | `intro` | `DOMContentLoaded` | hero wipe, H1 drop, letter blink, header, CTA, circle |
| vanilla (IntersectionObserver) | `activate` | section/element enters (`rootMargin: '0px 0px -10% 0px'`) | adds `.is-active` (observed 0.9 × viewport rule) |
| vanilla (rAF) | `parallax` | scroll | `translateY` by ratio |
| vanilla (rAF) | `cursor` | pointermove | lerp 0.1, scale toward 0/1 |
| vanilla (classes + delays) | `menu-open` / `menu-close` | toggle click / Escape | backdrop, panel, cascade |
| vanilla (CSS transition on digit columns) | `roll-number` | `#awards` active | digits spin into place |
| vanilla (rAF read) | `header-theme` | scroll | color flip 500ms |

**Timeline `intro`** (t = 0 at `DOMContentLoaded`; observed values are
marked, the rest are (spec)):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | — | `html` | add `.js`; `#hero .hero-bg` at `translateY(-100%)`, H1 letters `opacity: 0`, header `opacity: 0` | — | — |
| 1 | 1400 (observed) | 1600 (observed) | `.hero-bg` | `translateY(-100%)` → `translateY(0)` | `--ease-out2` | — |
| 2 | 1400 (observed) | 1600 (observed) | `.hero-t` | `translateY(calc(-100 * var(--fy)))` → `translateY(0)` | `--ease-out2` | — |
| 3 | 1400 | 300 per letter (observed) | `.hero-t .ch` | `blink` | `--ease-out` | random 0–280ms per letter (observed) |
| 4 | 2400 | 600 | `.hero-t sup` | `opacity 0 → 1` | `--ease-out` | — |
| 5 | 2600 | 300 + 1300 | `#header` | `opacity 0 → 1` (300ms); wordmark letters `blink`; toggle strips `burger_line1_start` (1300ms) | `--ease-out` / `--ease-out2` | letters random 0–280ms |
| 6 | 2800 | 600–2000 | `.hero-cta .btn` | pill entry (`d = 2800`): ring `fadein`, arrow draw, label blink at `d + 700` | per component | — |
| 7 | 3000 | 1600 (observed) | `.circle .circ circle` | `stroke-dashoffset 401 → 0` | `--ease-out3` | arrow +400ms |
| 8 | 3200 | — | `html` | add `.is-ready`; activation observer starts | — | — |

**Timeline `menu-open`** (observed):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 1300 | `.menu-backdrop` | `opacity 0 → 1` | `--ease-out2` | — |
| 2 | 0 | 1300 | `.menu-panel` | `translateY(-103%) → translateY(0)` | `--ease-out2` | — |
| 3 | 0 | 300 | `.toggle` lines | → × (`burger_close_line1/2`) | `--ease-out` | — |
| 4 | per item | 1800 | `.menu-a` (item *i* of *n* = 6, 0-based) | `translateY(calc(-100 * var(--fy)))`, `opacity 0` → `0`, `1` | `--ease-out` | delay `200 + (n − i) × 100` ms → item 0 at 800ms, item 5 at 300ms (bottom item first) |
| 5 | 600 | 1000 | `.menu-side` | `opacity 0 → 1` | `--ease-out` | — |

**Timeline `menu-close`** (spec): panel `translateY(0) → translateY(-103%)`
900ms `--ease-out2`; backdrop `opacity 1 → 0` 900ms; links reset
instantly after 900ms; `visibility: hidden` at 900ms.

### Page transitions

N/A for the one-page sample. Observed: internal link → `<app-loader>`
(black backdrop + white panel, 1.3 s `easeOut2`), 1.9 s buffer, then
`history.pushState`, scroll to 0, XHR fetch and re-render. Not built;
all sample links are in-page anchors.

---

## Behavior & State

### Intro

- **Elements:** `html`, `.hero-bg`, `.hero-t`, `.hero-t .ch`, `.hero-t sup`,
  `#header`, `.hero-cta .btn`, `.circle`.
- **State:** `html.js` (first line of script), `html.is-ready` (step 8).
  Classes: `#hero.is-wiped`, `.ls.is-in`, `#header.is-in`, `.btn.is-in`,
  `.circle.is-drawn`.
- **Events:** `DOMContentLoaded` → `intro()`.
- **Pseudo-code:**
  1. `split()` all `.ls` (Letter split) before anything animates.
  2. If reduced motion: add every end-state class, skip timers, set
     `html.is-ready`, start observers; return.
  3. `setTimeout(() => hero.classList.add('is-wiped'), 1400)` — CSS
     moves `.hero-bg` and `.hero-t`; same time `reveal(h1.ls)`.
  4. Steps 4–8 with `setTimeout` at the table's start times.
- **Edge cases:** if the user scrolls before 1400 ms, continue the
  timeline unchanged. No-JS: `html:not(.js) .hero-bg { transform: none }`,
  `html:not(.js) .ch { opacity: 1 }`, header visible, circle drawn
  (`stroke-dashoffset: 0`), arrows drawn.

### Letter split

- **Elements:** every `.ls` (headings, labels, wordmark).
- **State:** source text from the element's `aria-label` (set in HTML)
  or its `textContent`; `.ch` spans.
- **Pseudo-code:**
  1. `text = el.getAttribute('aria-label') || el.textContent`; ensure
     `aria-label` is set to `text`.
  2. Clear; for each word: `<span class="w">`; for each char:
     `<span class="ch" aria-hidden="true">c</span>`; between words a
     `<span class="ch sp" aria-hidden="true"> </span>` (`white-space: pre`).
  3. For each `.ch`: `style.setProperty('--d', Math.round(Math.random() * 280) + 'ms')`.
  4. `reveal(el, base = 0)`: set `--base: <base>ms`, add `.is-in`.
     CSS: `html.js .ch { opacity: 0 }`,
     `.is-in .ch { animation: blink var(--dur-blink) var(--ease-out) calc(var(--base, 0ms) + var(--d)) both }`.
  5. Hover replay: on `pointerenter` of the closest `a, button`, remove
     and re-add class `.is-hv` on its `.ls` (force reflow between);
     CSS `.is-hv .ch { animation: blink_hover var(--dur-blink) var(--ease-out) var(--d) both }`.
- **Edge cases:** headings containing `<br>`/`<sup>`: split each text
  node separately; keep elements. Reduced motion: `.ch { opacity: 1; animation: none }`.
  Resize: nothing to do (no measurements).

### Section activation (scroll reveals)

- **Elements:** `[data-theme]` sections and their `.ls`, `.ml`, `.fade`,
  `.btn`, `.alink`, `.circle`, `.case`, `.logo`.
- **State:** `IntersectionObserver({ rootMargin: '0px 0px -10% 0px', threshold: 0 })`
  (spec translation of observed "active within 0.9 × viewport").
- **Events:** element enters → add `.is-active`; run `reveal()` on its
  `.ls` children with `base` 0, multiline on `.ml`, draw arrows
  (`.arw.is-drawn`) with 200ms base, pills `.is-in`; `unobserve`
  (one-shot; the original re-plays on scroll-back — not built).
- **Edge cases:** elements already in view at `html.is-ready` activate
  immediately. No IO support: activate all.

### Multiline

- **Elements:** `.ml` (sub-titles, push titles, article titles,
  case descriptions).
- **Pseudo-code:** after `document.fonts.ready`: wrap words in spans,
  read each word's `offsetTop`, group into lines, rebuild as
  `<span class="ml-m"><span class="ml-l" style="--i:N">line text</span></span>`
  (`.ml-m { display: block; overflow: hidden }`, `.ml-l { display: block }`).
  On `.is-active`: `.ml-l { animation: line_enter var(--dur-fade) var(--ease-out) calc(var(--i) * 150ms) both }` (observed 0.15 s × index).
- **Edge cases:** on resize (debounced 200ms, width change only)
  rebuild lines and leave them visible (no re-animation). Reduced
  motion: no animation. No JS: plain text.

### Parallax

- **Elements:** `[data-parallax]`.
- **State:** per element `ratio = Number(el.dataset.parallax)`.
- **Pseudo-code (one rAF loop, desktop only):**
  ```js
  const rect = section.getBoundingClientRect();
  const center = rect.top + rect.height / 2 - innerHeight / 2;
  el.style.transform = 'translate3d(0,' + (-center * ratio).toFixed(2) + 'px,0)';
  ```
  Only update elements whose section intersects the viewport.
- **Edge cases:** disabled ≤ 767 px (observed: parallax only when not
  mobile) and under reduced motion (transform cleared).

### Header theme

- **Elements:** `#header`, all `[data-theme]` sections and the footer.
- **Pseudo-code (on scroll, rAF-throttled):** probe `y = header.getBoundingClientRect().top + 8`;
  find the section whose rect contains `y` (`document.elementsFromPoint`
  is not used; loop over cached sections); `header.classList.toggle('is-dark', section.dataset.theme === 'dark')`.
  While the menu is open, force light-theme colors (black on white).
- **Edge cases:** during the intro the hero is white until 1400 ms but
  the header is hidden until 2600 ms, so it starts `.is-dark`.

### Menu

- **Elements:** `button.toggle`, `#menu`, `.menu-backdrop`, `.menu-panel`,
  `.menu-a`, `.menu-side`.
- **State:** `open = false`. Classes `#menu.is-open`, `html.menu-open`
  (`overflow: hidden` on `html`), `aria-expanded`, `#menu[aria-hidden]`.
- **Events:** toggle `click` → `open ? close() : openMenu()`;
  `keydown Escape` → `close()`; `.menu-a` click → `close()` then let
  the anchor scroll (call `scrollIntoView` after 900 ms close); focus
  trap on `Tab`/`Shift+Tab` between the toggle and the last focusable
  in the panel.
- **Pseudo-code:**
  1. `openMenu()`: `menu.style.visibility = 'visible'`; set item delays
     `200 + (6 − i) × 100` ms; add `.is-open` (CSS runs the open
     timeline); `aria-expanded="true"`; `aria-hidden="false"`; after
     300ms focus the first `.menu-a`.
  2. `close()`: remove `.is-open`, add `.is-closing`; after 900ms remove
     `.is-closing`, `visibility: hidden`; return focus to the toggle.
- **Edge cases:** reduced motion: instant show/hide. Resize while open:
  no change. No-JS: toggle inert; anchors in the footer still work.

### Custom cursor

- **Elements:** `#cursor`, `.cursor-l`, all `[data-cursor]`, `#portfolio-title`.
- **State:** `x, y` (target), `cx, cy` (current), `s` (scale, current),
  `sTarget` (0 or 1), `label`. Enabled only if
  `matchMedia('(hover: hover) and (pointer: fine)').matches` and not
  reduced motion; otherwise `#cursor { display: none }`.
- **Events:** `pointermove` on `window` → `x, y`; `pointerenter`
  `[data-cursor]` → `sTarget = 1`, `label = el.dataset.cursor`,
  `is-light` if `el.dataset.theme === 'light'`; `pointerleave` →
  `sTarget = 0`; `#portfolio-title` `pointermove` → set `--mx`, `--my`
  (lerped) and `.is-hover`.
- **Pseudo-code (rAF):**
  ```js
  cx += (x - cx) * 0.1; cy += (y - cy) * 0.1; s += (sTarget - s) * 0.15;
  cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) scale(' + s.toFixed(3) + ')';
  ```
- **Edge cases:** native cursor stays visible (`cursor: none` is NOT
  used — spec, for accessibility). Window blur → `sTarget = 0`.

### Roll number

- **Elements:** `.aw-num` (`aria-label="45+"`).
- **Pseudo-code:** for each digit render
  `<span class="rn"><span class="rn-c" style="--t:4">0<br>1<br>…<br>9</span></span>`
  (`.rn { display: inline-block; height: 1em; overflow: hidden; line-height: 1 }`);
  the `+` stays plain. On `.is-active`: `.rn-c { transform: translateY(calc(var(--t) * -1em)); transition: transform var(--dur-wipe) var(--ease-out3) }`,
  second digit delayed 150ms (spec stand-in for the observed cylinder).
- **Edge cases:** reduced motion → final position immediately.

### Footer reveal

- **Elements:** `#footer`, `main`.
- **Pseudo-code (desktop only):** on scroll,
  `visible = main.getBoundingClientRect().bottom < innerHeight + 1`;
  toggle `#footer.is-visible` (`visibility: visible`). Links inside are
  focusable only when visible.
- **Edge cases:** ≤ 767 px footer is static (always visible).
  Keyboard users reaching the end of `main` tab into the footer once it
  is visible; the skip link targets `#main`.

### Reel play/pause stand-in

- `click` on `#reel` (or `.reel-play` on touch) toggles
  `.reel-media.is-paused` and the cursor label between key `cursor.play`
  and `cursor.pause`; `aria-pressed` on `.reel-play`.

---

## Assets

Inventory from `manifest.json` (33 files, 8.06 MB, captured by
Playwright; the live fetch returned a challenge page).

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | none; flat images and looping videos only |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Plain Light | CSS 400 | woff2 | `tools/tmp/ouiwill/playwright/fonts/Plain-Light__44b0ffa1.woff2` | yes (preloaded) |
| Plain Ultralight | CSS 300 | woff2 | `tools/tmp/ouiwill/playwright/fonts/Plain-Ultralight__c408d716.woff2` | yes |
| Plain Thin | — | woff2 | `tools/tmp/ouiwill/playwright/fonts/Plain-Thin__6f0847ed.woff2` | yes (preloaded) |

CSS reference: `playwright/css/styles__c134c95a.css:70-78`.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/ouiwill/playwright/images/reel__11e3e44f.jpg` | JPG | 1920×1080 | 1.5 MB | `…/wp-content/uploads/2021/04/reel.jpg` | showreel poster |
| `tools/tmp/ouiwill/playwright/images/reel-32x22__b2a47650.jpg` | JPG | 32×22 | 0.6 KB | `…/2021/04/reel-32x22.jpg` | LQIP |
| `tools/tmp/ouiwill/playwright/images/oura-thumb-32x32__a08341cf.jpg` | JPG | 32×32 | 0.8 KB | `…/2021/04/oura-thumb-32x32.jpg` | LQIP of a case tile |
| 12 client-logo JPGs (`rivian`, `hyperframe`, `rappi`, `list-across`, `pinch`, `connect-homes`, `nexbank`, `moxion`, `kanarys`, `oura`, `ov-loop`, `unpsun`) | JPG | ~170 px wide tiles | 35–97 KB each | `…/wp-content/uploads/2022/04/<name>.jpg` | client wall |
| (not in dump) case thumbnails, push background, awards trophy, news thumbnails | JPG/PNG/JPEG | — | — | `…/wp-content/uploads/…` | referenced in the DOM only |

### SVGs & icons

- Standalone: `tools/tmp/ouiwill/playwright/svgs/ow__a6818ac6.svg` —
  footer logo, `viewBox="0 0 88 22"`, one fill path.
- Inline (≈140): the arrow (`viewBox 0 0 20 14`), the circle
  (`viewBox 0 0 100 100`, `r="48"`), and per-glyph wordmark SVGs
  (`viewBox 0 0 60 15`, one per letter, ~11 copies).
- Brand wordmark SVGs for case tiles referenced but not downloaded.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `tools/tmp/ouiwill/playwright/media/reel_nico_1__e684798b.mp4` | MP4, 2.2 MB | showreel loop, `muted playsinline loop autoplay preload="none"`, `object-fit: cover` |
| `tools/tmp/ouiwill/playwright/media/oui-will-showreel-preview_1__e684798b.mp4` | MP4, 2.0 MB | cursor-media preview for the all-work title |
| (not in dump) `Section01-1.mp4`, `Section02-1.mp4`, `Section03.mp4` | MP4 | lazy `data-src` videos in the editorial rows |

No audio anywhere.

### Substitution plan for the build

Media stand-in recipes (spec). Define on `:root` in the CSS; every
`.media` element also gets `background-size: 200% 200%` and
`animation: ow-drift 18s linear infinite` (paused under reduced motion).

| Token | Recipe |
| --- | --- |
| `--media-reel` | `radial-gradient(120% 90% at 20% 30%, var(--m-ember) 0%, transparent 55%), radial-gradient(90% 80% at 80% 70%, var(--m-dusk) 0%, transparent 60%), linear-gradient(135deg, var(--m-ink) 0%, var(--m-graphite) 100%)` |
| `--media-2` | `linear-gradient(160deg, var(--m-fog) 0%, var(--m-ash) 55%, var(--m-ink) 100%)` |
| `--media-3` | `radial-gradient(80% 80% at 70% 30%, var(--m-sand) 0%, transparent 60%), linear-gradient(180deg, var(--m-graphite) 0%, var(--m-ink) 100%)` |
| `--media-4` | `linear-gradient(135deg, var(--m-moss) 0%, var(--m-graphite) 60%, var(--m-ink) 100%)` |
| `--media-5` | `radial-gradient(60% 60% at 50% 50%, var(--m-bone) 0%, var(--m-steel) 45%, var(--m-ink) 100%)` |
| `--media-6` | `linear-gradient(200deg, var(--m-dusk) 0%, var(--m-ink) 100%)` |
| `--media-7` | `linear-gradient(120deg, var(--m-sand) 0%, var(--m-ember) 100%)` |
| `--media-mark` | `linear-gradient(135deg, var(--m-bone) 0%, var(--m-fog) 50%, var(--m-ash) 100%)` |
| `--media-launch` | `radial-gradient(100% 120% at 50% 100%, var(--m-dusk) 0%, var(--m-ink) 70%)` |

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Showreel video + poster | `.reel-media` | `--media-reel`, drift animation, parallax 0.3 |
| Intro / article videos (3) | `.intro-media`, `.art-media` | `--media-2`, `--media-3`, `--media-4`, aspect `779 / 600` |
| 12 client-logo JPGs | text wordmarks | `.logo-t`, keys `client.01`–`12`, `--white85`, 18fx |
| 6 case thumbnails | `.case-fill` | tiles 1–6 use `--media-5`, `--media-3`, `--media-7`, `--media-6`, `--media-2`, `--media-4` |
| Case brand logo SVGs | text wordmarks | `.case-logo` 22px, weight 300, tracking 0.04em |
| Portfolio mask reveal media | `.mask-layer` | `--media-5` |
| Awards trophy PNG | `.aw-mark` | `--media-mark`, 120×120, `rotate(12deg)` |
| 3 news thumbnails | `.news-thumb` | `--media-6`, `--media-7`, `--media-3`, aspect `5 / 4` |
| Launch push background | `.launch-bg` | `--media-launch` at opacity 0.55 |
| Header 9-glyph wordmark SVG | text `OUI WILL` letter-split | Wordmark role |
| Footer `ow.svg` | text `OUI WILL` | 22px, weight 300, tracking 0.08em |
| Plain font family | Inter 200/300 | link in Font sourcing |
| Favicon | inline SVG data URI | Iconography item 4 |

The build MUST NOT hotlink or copy any asset from the original site (no
`ouiwill.com`, `wp-content` or `vimeo.com` URL).

---

## Motion & Interaction

### Principles

- Three curves: `--ease-out` `cubic-bezier(0.43, 0.195, 0.02, 1)` for
  fades, blinks, line reveals and color; `--ease-out2`
  `cubic-bezier(0.77, 0, 0.175, 1)` for panels, wipes and toggle
  strips; `--ease-out3` `cubic-bezier(0.165, 0.84, 0.44, 1)` for circles,
  scale and cursor.
- Durations: 300ms (blink, button fill), 500ms (header color),
  600ms (arrow draw, cursor scale), 1000ms (letter enter), 1300ms
  (panels), 1600ms (hero wipe, circle stroke), 1800ms (menu links,
  underline in), 2000ms (fade, line reveal, case image settle).
- Letters flicker; blocks slide; nothing bounces.
- Animated properties: `opacity`, `transform`, `stroke-dashoffset`,
  `clip-path`, `color`, `background-position` (media drift only).

### Specific behaviors

- **Link hover:** letters `blink_hover` (300ms, random 0–280ms), arrow
  redraw (600ms), underline draw `scaleX(0 → 1)` 1100ms `--ease-out2`
  and wipe-out 800ms on leave.
- **Pill hover:** fill `scaleY(0 → 1)` from the bottom (spec direction)
  300ms `--ease-out`; text inverts; ring fades out.
- **Circle hover:** arrow nudges 4px down (spec).
- **Section reveal:** headings blink in; multiline lines rise 100% with
  a 3° tilt over 2000ms, 150ms apart; paragraphs `fadein` 2000ms.
- **Case tile reveal:** image `scale(1.2 → 1.01)` over 2000ms.
- **Parallax:** ratios 0.1 (articles, launch), 0.2 (intro), 0.3 (reel),
  0.5 (awards mark) — observed ratio set.
- **Cursor:** lerp 0.1 position, scale toward 1 at 0.15 per frame
  (≈ 600ms), label one word.
- **Header:** color 500ms on theme change; never hides on scroll
  (not observed).

### Reduced motion

The original ships no reduced-motion handling (its reset comments the
rule out, `css/styles__c134c95a.css:131-137`). The build does better:

- CSS `@media (prefers-reduced-motion: reduce)`:
  `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; animation-delay: 0ms !important; transition-delay: 0ms !important; }`;
  `.ch { opacity: 1 !important }`; `.media { animation: none }`;
  `.hero-bg { transform: none }`; `.circ circle { stroke-dashoffset: 0 }`;
  `.arw path { stroke-dashoffset: 0 }`.
- JS: `reduce = matchMedia('(prefers-reduced-motion: reduce)').matches`
  → intro jumps to its end state, parallax and custom cursor disabled,
  menu opens/closes instantly, smooth scrolling off, roll number final.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default | `7.0833vw` (102px @1440) | flex rows; logos 6; cases 2 | full motion, cursor, fixed footer |
| Tablet | `@media (max-width: 1024px)` | `clamp` min applies (≈ 72px @1024) | logos 4; cases 2 | editorial media 45 % wide |
| Mobile | `@media (max-width: 767px)` | `8vw` (30px @375) | logos 3; cases 1 | 375-based type; stacked rows; static footer; no parallax/cursor; circle hidden |
| Mobile portrait | `@media (max-width: 600px)` | `8vw` | logos 2 | news rows stack (already); pills full width (`width: 100%; justify-content: center`) |

Per section at ≤ 767 px: header top padding 60fy; hero 85svh, H1
44px at 375 (3 lines), pill bottom-left, circle hidden; reel 70svh with
a visible play pill; intro, craft, founders stack text-first; client
wall 3 (≤ 600: 2) columns; apply padding 120px 8vw; giant titles 96px
in 60svh bands; cases single column, no stagger; awards stacked; news
rows stacked; launch padding 120px 8vw; footer static; menu links
stacked at 36px.

**320 px rule:** at 320×568 `document.documentElement.scrollWidth`
MUST equal 320. Watch: `Portfolio` at `25.6vw` = 82px fits
(≈ 300 px wide at -0.045em); pills wrap their label to one line
(`white-space: nowrap`) and become full width ≤ 600 px; the footer mail
(`7.4667vw` = 24px) MUST use `overflow-wrap: anywhere`; the client
wall uses `minmax(0, 1fr)`.

**Touch:** `(hover: none)` → no custom cursor, no mask reveal, no
`blink_hover`; pills keep the `:active` fill; the reel uses the visible
play pill; menu toggle hit area ≥ 44 px.

---

## Content & Voice

- **Tone:** confident and commercial, but restrained: the studio talks
  about value, speed and founders without hype words or exclamation
  marks.
- **Sentence length:** headlines 4–12 words; paragraphs two or three
  sentences of 15–25 words.
- **Capitalization:** sentence case for headlines and body; title case
  for proper names; the header wordmark typed in capitals.
- **Punctuation:** one-word headline lines each end with a full stop;
  a superscript `™` closes the hero; curly apostrophes; no full stop on
  button labels.
- **CTA vocabulary:** two- or three-word verb phrases; an arrow always
  precedes the label (drawn, never typed as `→`).
- **Numbers:** numerals; counts written `18×`; dates `Mar 12, 2026`.

### Copy deck for the build

All names are fictional. Original copy is not reused.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Oui Will — Design and Brand Studio (sample build) | 49 |
| `meta.description` | meta description | Sample rebuild of a black, type-led studio homepage: letter-blink reveals, hairline arrows and a fixed footer reveal. | 117 |
| `skip` | `.skip` | Skip to content | 15 |
| `header.wordmark` | `.wm` | OUI WILL | 8 |
| `header.menu` | `.toggle[aria-label]` | Open menu / Close menu | 9–10 |
| `hero.l1` | H1 line 1 | Design. | 7 |
| `hero.l2` | H1 line 2 | Brand. | 6 |
| `hero.l3` | H1 line 3 | Momentum. | 9 |
| `hero.tm` | `sup` | ™ | 1 |
| `hero.cta` | hero pill | Say hello | 9 |
| `hero.circle` | `.circle[aria-label]` | Scroll to the reel | 18 |
| `reel.title` | `.reel-t` | Watch the reel | 14 |
| `reel.play` | `.reel-play` | Play reel | 9 |
| `cursor.play` | cursor label | Play | 4 |
| `cursor.pause` | cursor label | Pause | 5 |
| `intro.h3` | `#intro .sub` | Twelve years of building brands and products that move markets, side by side with founders who would rather ship than wait. | 125 |
| `intro.p` | `#intro .body` | We join your team from the first sketch to launch day and after. Strategy, identity, product and the site that carries them are designed as one system, so every piece pulls the same way. | 186 |
| `intro.cta` | `#intro .btn` | About the studio | 16 |
| `client.01`–`client.12` | `.logo-t` | Northvale · Kiln & Co · Lumastack · Harbor Pay · Fennic · Quarry Labs · Ottoline · Brightwell · Cassia Health · Meridian Grid · Parcelwise · Tidewater | 6–13 each |
| `craft.h2` | `#craft .art-t` | Design that earns its place on the balance sheet. | 49 |
| `craft.p` | `#craft .body` | Good craft is not decoration. It shortens sales cycles, lifts conversion and gives investors a story they can repeat in a single sentence. | 139 |
| `craft.cta` | `#craft .btn` | Services | 8 |
| `founders.h2` | `#founders .art-t` | Building things people are glad exist. | 38 |
| `founders.p` | `#founders .body` | We pick partners who care about the people on the other side of the screen, then work shoulder to shoulder until the product feels inevitable. | 141 |
| `founders.cta` | `#founders .btn` | Our approach | 12 |
| `apply.h2` | `#apply .push-t` | Applications are open for the next Launch Program cohort. | 57 |
| `apply.cta` | `#apply .btn` | Apply now | 9 |
| `cursor.go` | `data-cursor` on `#apply`, `#launch` | Jump in | 7 |
| `portfolio.title` | `#portfolio-title h2` | Portfolio | 9 |
| `case.1.brand` / `case.1.desc` | tile 1 (full) | NORTHVALE / An electric work-truck brand built for long roads and short charging stops. | 9 / 84 |
| `case.2.brand` / `case.2.desc` | tile 2 | HARBOR PAY / A payments card for gig workers, from first sketch to the app store. | 10 / 72 |
| `case.3.brand` / `case.3.desc` | tile 3 | CASSIA / A sleep-tracking ring and the companion app that explains it kindly. | 6 / 72 |
| `case.4.brand` / `case.4.desc` | tile 4 (full) | MERIDIAN GRID / Portable clean power for film sets, festivals and building sites. | 13 / 67 |
| `case.5.brand` / `case.5.desc` | tile 5 | PARCELWISE / A logistics dashboard that turned a spreadsheet habit into a product. | 10 / 73 |
| `case.6.brand` / `case.6.desc` | tile 6 | FENNIC / Prefab homes sold online, configured in an afternoon. | 6 / 51 |
| `case.cta` | `.case .alink` | View case | 9 |
| `allwork.title` | `#all-work h2` | All work | 8 |
| `allwork.cta` | `#all-work .alink` | Browse every project | 20 |
| `cursor.view` | `data-cursor` on `#all-work` | View | 4 |
| `awards.num` | `.aw-num` | 45+ | 3 |
| `awards.label` | `#awards .sub` | Recognitions for craft, from juries around the world. | 53 |
| `awards.1.count` / `.name` | row 1 | 18× / Site of the Day — Interactive Annual | 3 / 38 |
| `awards.2.count` / `.name` | row 2 | 07× / Honourable Mention — Web Craft Guild | 3 / 38 |
| `awards.3.count` / `.name` | row 3 | 05× / Developer Award — Pixel Society | 3 / 33 |
| `awards.4.count` / `.name` | row 4 | 04× / Mobile Excellence — Screen Prize | 3 / 34 |
| `awards.5.count` / `.name` | row 5 | 06× / Identity Award — Type and Mark | 3 / 32 |
| `awards.6.count` / `.name` | row 6 | 05× / Jury seats — various | 3 / 21 |
| `news.title` | `#news-title h2` | News | 4 |
| `news.1.date` / `.title` | row 1 | Mar 12, 2026 / Notes from a week of prototyping with a hardware team | 12 / 52 |
| `news.2.date` / `.title` | row 2 | Feb 03, 2026 / Why our launch decks now start with the product, not the logo | 12 / 61 |
| `news.3.date` / `.title` | row 3 | Jan 15, 2026 / Six founders, four months: what the last cohort shipped | 12 / 55 |
| `news.cta` | `.news-row .alink` | Read post | 9 |
| `launch.h2` | `#launch .push-t` | Our planning app for small studios is now in open beta. | 55 |
| `launch.cta` | `#launch .btn` | Take a look | 11 |
| `footer.mail` | `.ft-mail`, `.menu-mail` | hello@studio.example | 20 |
| `footer.nav.1`–`4` | `.ft-nav` | Portfolio · News · Careers · Contact | 4–9 |
| `footer.addr.1.h` / `.l1` / `.l2` | address 1 | San Diego / 100 Example Avenue, Floor 2 / San Diego, CA 00000 | 9 / 31 / 19 |
| `footer.addr.2.h` / `.l1` / `.l2` | address 2 | Paris / 10 Rue de l'Exemple / 75000 Paris | 5 / 19 / 11 |
| `footer.promo.h` | `.ft-promo` heading | The Launch Program | 18 |
| `footer.promo.p` | `.ft-promo p`, `.menu-side p` | A four-month sprint pairing a few early founders with our senior team, from first sketch to public launch. | 107 |
| `footer.promo.cta` | `.ft-promo .alink` | Learn more | 10 |
| `footer.social.1`–`3` | `.ft-social` | Twitter · Instagram · LinkedIn | 7–9 |
| `footer.legal.1`, `footer.legal.2` | `.ft-legal` | Terms · Privacy | 5–7 |
| `footer.cr` | `.ft-legal` | © 2026 Oui Will, sample build | 29 |
| `footer.wordmark` | `.ft-wm` | OUI WILL | 8 |
| `menu.1`–`menu.6` | `.menu-a` | Home · About · Portfolio · News · Careers · Contact | 4–9 |

---

## Information Architecture

Observed routes: `/` (and alias `/home`), `/about`, `/portfolio`,
`/case_study/<slug>`, `/news`, `/news/<slug>`, `/careers`, `/contact`,
`/terms`, `/privacy-policy`, `/404`; an external accelerator
application page linked from the apply CTA.

The sample is the homepage only. Link behavior in the sample:

| Link | Target |
| --- | --- |
| Menu Home / footer wordmark / header wordmark | `#hero` |
| Menu About | `#intro` |
| Menu Portfolio / footer Portfolio | `#portfolio-title` |
| Menu News / footer News | `#news-title` |
| Menu Careers / footer Careers | `#apply` |
| Menu Contact / footer Contact | `#footer` (desktop: scroll to the end) |
| Pills, arrow links, case links, news links | the nearest in-page section (`#footer`, `#cases`, `#news`, `#apply`, `#launch`) |
| Mail links | `mailto:hello@studio.example` |
| Social and legal links | `href="#footer"` with `aria-label` "(sample link)" suffix |

No link leaves the page.

---

## Accessibility

- **Color contrast (computed):**

| Text | Background | Ratio | Where |
| --- | --- | --- | --- |
| `#FFFFFF` | `#000000` | 21.00:1 | all dark-section text |
| `#000000` | `#FFFFFF` | 21.00:1 | `#apply`, menu, white pill |
| `#D9D9D9` (`--white85`) | `#000000` | 14.88:1 | paragraphs, logos, addresses |
| `#999999` (`--white60`) | `#000000` | 7.37:1 | dates, legal line |
| `#666666` (`--black60`) | `#FFFFFF` | 5.74:1 | menu promo |
| `#FFFFFF` | `#2B2B2B` | 14.16:1 | titles over the darkest media stand-ins |
| `#4D4D4D` (observed 30 % white) | `#000000` | 2.48:1 | NOT used (v1 estimated ~4.5:1; the computed value fails) |

- **Focus indicators:** the original removes outlines on `button, input, a`.
  The build MUST use `:focus-visible { outline: 2px solid currentColor; outline-offset: 4px }`
  on all links and buttons (pills `outline-offset: 3px`), and never
  `outline: none` without a replacement.
- **Keyboard:** order = skip → wordmark → menu toggle → hero pill →
  circle → reel play (touch only; on desktop `#reel` gets
  `tabindex="0"` with `role="button"` and `aria-pressed`, Enter/Space
  toggles) → section CTAs in DOM order → footer (when visible).
  Menu: toggle is a real `<button>` with `aria-expanded`; on open focus
  moves to the first link; `Tab` is trapped inside toggle + panel;
  `Escape` closes and returns focus to the toggle (the original's menu
  was not keyboard-operable; the build fixes it).
- **Landmarks:** `<header id="header">`, `<nav aria-label="Primary">`
  (menu), `<main id="main">`, sections with `aria-label` where they have
  no heading (`#clients`, `#cases`, `#news`), `<footer id="footer">`
  with `<nav aria-label="Footer">`.
- **Letter-split text:** the container keeps the full string in
  `aria-label` and every `.ch` is `aria-hidden="true"`, so screen
  readers read words, not letters.
- **Motion:** see Reduced motion; the custom cursor never replaces the
  native cursor.
- **Alt text:** media stand-ins are CSS backgrounds with no content;
  links that wrap only media (`.case-media`, `.news-thumb`) carry an
  `aria-label` naming the project or post. Decorative SVGs have
  `aria-hidden="true"` and `focusable="false"`.
- **Shortfalls fixed:** no skip link → skip link; outlines removed →
  visible focus; 2.48:1 dates → 7.37:1; menu not keyboard-operable →
  focus-trapped dialog with Escape; no reduced motion → full support.

---

## Build Specification

### Files

- `showcase/html/ouiwill/index.html` — links `../../css/ouiwill/style.css`
  and `../../js/ouiwill/script.js` (two levels up, exactly).
- `showcase/css/ouiwill/style.css` — tokens, mobile token overrides,
  reset/base, keyframes, components (pill, arrow link, arrow, underline,
  circle, toggle, cursor, letter split, multiline), sections in Page
  Blueprint order, media queries (1024, 767, 600, fine pointer), reduced
  motion, no-JS rules.
- `showcase/js/ouiwill/script.js` — one IIFE, `'use strict'`, no modules.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Oui Will — Design and Brand Studio (sample build)</title>
  <meta name="description" content="Sample rebuild of a black, type-led studio homepage: letter-blink reveals, hairline arrows and a fixed footer reveal.">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23000000'/%3E%3Ccircle cx='16' cy='16' r='10' fill='none' stroke='%23FFFFFF' stroke-width='2'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300&display=swap">
  <link rel="stylesheet" href="../../css/ouiwill/style.css">
</head>
```

`<script src="../../js/ouiwill/script.js" defer></script>` before
`</body>`. `body { background: var(--black); color: var(--white) }`.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every copy-deck string
   (letter-split containers carry the text in `aria-label` AND as text).
2. Paste `:root` tokens, mobile overrides and media stand-in recipes.
3. Reset/base: Inter 300 body, black background, antialiasing,
   `scroll-behavior: smooth` only when motion is allowed.
4. Components: pill (3 variants), arrow, arrow link, underline,
   circle CTA, menu toggle — with every state from the tables.
5. Header (fixed, theme colors) and hero (wipe panel, H1 three lines +
   `™`, CTA row, circle).
6. Sections 4–16 in order, with exact paddings, widths and grids.
7. Footer: fixed reveal on desktop (`main` margin-bottom 100svh),
   static on mobile.
8. Menu overlay markup + CSS states; custom cursor element.
9. Keyframes (`blink`, `blink_hover`, `double_blink`, `letter_enter`,
   `fadein`, `scaleXIn`, `scaleXOut`, toggle keyframes, `line_enter`,
   `ow-redraw`, `ow-drift`).
10. JS: `html.js`, letter split, intro timeline.
11. JS: activation observer, multiline, parallax loop, header theme.
12. JS: menu (open/close, focus trap, Escape), custom cursor + mask,
    roll number, footer reveal, reel toggle.
13. Media queries 1024 / 767 / 600 / fine pointer; check 320 px.
14. Reduced motion (CSS + JS) and no-JS rules; run the Acceptance
    Criteria at 1440×900, 1024×768, 768×1024, 375×812, 320×568.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site; no `ouiwill.com`, `wp-content` or `vimeo` URL; no real
  client names; use `hello@studio.example`.
- Do not set the hero headline on one line or center it vertically (the
  first sample build used `Digital.&nbsp;Brand.&nbsp;Accelerator.` on one
  line in a vertically centered flex box). It is three left-aligned
  one-word lines starting at `--hero-title-top`, with the CTA row pinned
  `--hero-bottom` above the hero's bottom edge.
- Do not reuse the original's hero tagline; use the copy deck.
- Do not use weights above 300 or any font other than Inter (the first
  build used Hanken Grotesk at 400 for body; body is Inter 300).
- Do not use `clamp(44px, 5vw, 72px)`-style caps that stop the hero at
  72px; sizes keep scaling to 96px at 1920 per the tokens.
- Do not make any section other than `#apply` light, and do not forget
  the header color flip over it.
- Do not type arrows as `→`; draw the 20×14 SVG.
- Do not hide the native cursor or show the custom cursor on touch.
- Do not use `rgba(255,255,255,0.3)` for any text.
- Do not let the fixed footer's links be focusable while covered.
- Do not add a cookie banner, a preloader screen, shadows, radii other
  than 100px pills, or colored UI accents (color lives only in media
  stand-ins).
- Do not remove focus outlines.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 after the intro, `#hero` shows a black panel (`.hero-bg` at `translateY(0)`), and `.hero-t` computes `font-size: 72px`, `line-height: 72px`, `letter-spacing: -3.6px`, `font-weight: 200`, family starting with "Inter".
- [ ] `.hero-t` renders exactly three lines (`Design.` / `Brand.` / `Momentum.`) left-aligned at x = 102px, top at ≈ 250px, with a 25px `sup` after the third line.
- [ ] At 1440×900 the hero pill's bottom edge and the 66×66 circle's bottom edge both sit 80px above the hero's bottom; the circle's right edge is 102px from the viewport's right.
- [ ] The pill `.hero-cta .btn` has `border-radius: 100px`, `padding: 25px 30px`, a 1px `rgba(255, 255, 255, 0.2)` ring and a 20×14 arrow left of the label with a 15px gap.
- [ ] `#portfolio-title h2` and `#news-title h2` compute `font-size: 300px` at 1440 and are centered in an 800px-tall band.
- [ ] `#apply` is the only section with `background-color: rgb(255, 255, 255)`; while it is under the header, `#header` computes `color: rgb(0, 0, 0)`.
- [ ] Body paragraphs compute 20px / 47px (line-height 2.35) Inter 300 at 1440, color `rgba(255, 255, 255, 0.85)`.
- [ ] News dates compute `color: rgba(255, 255, 255, 0.6)`; no text uses 0.3 alpha white.
- [ ] No element has a `box-shadow` other than `none`; the only non-zero radius is 100px.

### Structure

- [ ] `main` contains, in order, sections with ids `hero`, `reel`, `intro`, `clients`, `craft`, `founders`, `apply`, `portfolio-title`, `cases`, `all-work`, `awards`, `news-title`, `news`, `launch`; `footer#footer` follows `main`.
- [ ] `#clients .logos` has 12 items; `#cases` has 6 `article.case`; `#news .news-list` has 3 rows; `#awards .aw-list` has 6 rows.
- [ ] Every `.ls` element has an `aria-label` equal to its full text, and every `.ch` is `aria-hidden="true"`.
- [ ] No build file contains `ouiwill.com`, `wp-content`, `vimeo`, or any client name from the original's logo wall.
- [ ] The header wordmark is text (`OUI WILL`), not an image or traced SVG.

### Behavior

- [ ] At 1400 ms after load `.hero-bg` starts sliding down and reaches `translateY(0)` by ≈ 3000 ms; the H1 letters blink in with different delays (no two adjacent letters share the same `--d` in most cases).
- [ ] The circle outline draws (`stroke-dashoffset` 401 → 0) over 1.6 s starting ≈ 3000 ms.
- [ ] Hovering a pill fills it white and turns its label black within 300 ms; the arrow redraws.
- [ ] Scrolling `#intro` into view fades its paragraph in and raises the subtitle lines one by one, 150 ms apart.
- [ ] Clicking the menu toggle opens `#menu` (panel slides from `translateY(-103%)` to 0 over 1.3 s); the bottom link (`Contact`) appears before the top link (`Home`); Escape closes it and focus returns to the toggle.
- [ ] With a mouse, entering `#reel` scales in a 110px white cursor circle reading `Play` that trails the pointer; clicking toggles the label to `Pause`.
- [ ] Moving the pointer over `#portfolio-title` reveals a 430px gradient circle under the title.
- [ ] At 1440 wide, scrolling to the end reveals `#footer` (fixed) as `main` scrolls away; before that, the footer links are not reachable by Tab.
- [ ] `#awards .aw-num` digits roll into `45` with a static `+` when the section enters.

### Responsive

- [ ] At 768×1024, `.hero-t` computes 40px and body text 16px; editorial rows remain two columns.
- [ ] At 375×812, `.hero-t` computes 44px, `#portfolio-title h2` 96px, `--gutter` resolves to 30px, rows are stacked, the circle CTA is hidden and the footer is static.
- [ ] At 375×812 the custom cursor is `display: none` and `.reel-play` is visible.
- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320.
- [ ] At 600px width the client wall shows 2 columns and pills are full width.

### Accessibility

- [ ] The first Tab focuses `.skip` (visible white pill at top-left) linking to `#main`.
- [ ] Every link and button shows a 2px `:focus-visible` outline in the current text color; none sets `outline: none` without a replacement.
- [ ] `button.toggle` toggles `aria-expanded` and `aria-label` (`Open menu` / `Close menu`); the open menu traps Tab.
- [ ] Every text pairing used is ≥ 4.5:1 (lowest: 5.74:1 for `#666666` on white).
- [ ] With `prefers-reduced-motion: reduce`, the hero is black immediately, all letters are visible, no parallax runs, the custom cursor is off and the menu opens instantly.
- [ ] With JS disabled, all text is visible, the hero shows white text on black, and the footer is reachable at the end of the page.

---

## Sources

- Rendered homepage DOM — `tools/tmp/ouiwill/playwright/homepage.html`
- Screenshots — `tools/tmp/ouiwill/playwright/homepage-fullpage.png`, `tools/tmp/ouiwill/playwright/homepage.png`
- Computed styles (246 elements) — `tools/tmp/ouiwill/playwright/computed-styles.json`
- CSS bundle — `tools/tmp/ouiwill/playwright/css/styles__c134c95a.css`
- JS bundle — `tools/tmp/ouiwill/playwright/js/index__2e1ba3ae.js`
- Footer logo — `tools/tmp/ouiwill/playwright/svgs/ow__a6818ac6.svg`
- JSON payloads — `tools/tmp/ouiwill/playwright/other/global__e240ae17`, `home__792820b3`, `news__935457b7`, `case_study__4f16209e`
- Manifest — `tools/tmp/ouiwill/manifest.json`; prerendered shell `tools/tmp/ouiwill/html/asset_32__3b99e054`
- Media — `tools/tmp/ouiwill/playwright/media/reel_nico_1__e684798b.mp4`, `oui-will-showreel-preview_1__e684798b.mp4`
- Live site — https://www.ouiwill.com/ (direct fetch returned a challenge page; the Playwright capture is the primary source)
- API base — https://www.ouiwill.com/wp-json/headless/v1
- Uploads — https://www.ouiwill.com/wp-content/uploads/ (reel, section videos, logos, `ow.svg`)
- OG image — https://www.ouiwill.com/assets/images/og-image.jpeg
- Repository files used for v2: `websites/ouiwill/design.md` (v1),
  `template/design.md`, `tests/run-tests.js`, repo-root `ow-hero.png`
  (1280×720; its own cookie card calls it a concept rebuild, so it was
  used only to corroborate layout already in the dump), and
  `showcase/html/ouiwill/index.html`, `showcase/css/ouiwill/style.css`,
  `showcase/js/ouiwill/script.js` (drift check only).

---

## Changelog

- 2026-06-20 — Initial draft by MiniMax-M3 from the Playwright dump.
- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready format; full
  token block with clamp() type scale and `fx`/`fy` units; Inter 200/300
  substitute with an explicit Plain weight mapping; contradictions
  resolved (menu cascade is bottom-first per the observed delay formula;
  30 % white dates fail contrast at 2.48:1 and are raised to 60 %;
  mobile unit flip moved from 600 to 767 px); hero wipe interpreted as a
  black panel over a white hero; page blueprint for 17 regions + DOM
  skeleton; keyframe bodies; behaviors for letter split, multiline,
  parallax, header theme, menu, cursor, roll number, footer reveal;
  copy deck rewritten with fictional clients and contacts; Do-not list
  targets the first build's one-line centered hero, Hanken Grotesk 400
  body and real contact address.
