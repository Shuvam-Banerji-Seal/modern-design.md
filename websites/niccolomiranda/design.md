# Niccolò Miranda — design.md

> A structured design specification of **https://niccolomiranda.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/niccolomiranda/` (gitignored)
> **Build target:** `showcase/html/niccolomiranda/index.html`, `showcase/css/niccolomiranda/style.css`, `showcase/js/niccolomiranda/script.js`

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

Niccolò Miranda's site is the one-page portfolio of an independent art director and creative developer, designed like a printed broadsheet on kraft paper. Almost everything is set in a single ultra-condensed display face at poster sizes measured in viewport widths (the name alone is 37vw), interrupted by single letters swapped into a condensed high-contrast serif, and supported by a light editorial serif for running text. The palette is three paper-and-ink tones plus one rust red: ink `#1D1D1B`, kraft `#CDC6BE` and rust `#C03F13`, with a multiplied paper-grain texture over the whole page. A drag-to-scroll shelf of recent projects sits on an ink band under a paper navigation bar; below it, the paper sheet carries the giant name, a stacked list of roles, an ink badge circled by a hand-drawn ellipse, overlapping lined testimonial cards, award counts, a towering four-line closing headline and an e-mail marquee. Navigation and the menu are covered and revealed by a WebGL ripped-paper curtain, which is the site's motion signature.

**Category:** Portfolio
**Primary surface observed:** Homepage (`/`); the work index, about, legal and case-study routes are linked but not specified here
**Tone:** confident, editorial, crafty; poster typography, generous negative space, paper not glass
**Framework detected (if any):** Webflow (CMS + interactions, with its bundled jQuery), plus GSAP, Locomotive Scroll, a drag-slider script and an OGL-based WebGL shader module (versions are not restated in this file)

### Signature traits (must survive any rebuild)

1. Kraft paper sheet `--paper` `#CDC6BE` with ink `--ink` `#1D1D1B` type and a full-page multiplied grain layer (`.paper-grain`, opacity 0.3, `mix-blend-mode: multiply`).
2. Ultra-condensed display type at viewport scale: the name in `.hero-name` fitted to the full content width (observed 37vw / line-height 24vw), roles at 8.5vw, closing headline at 31vw and 26.4vw.
3. Single letters inside display words swapped into a condensed serif (`.fs` spans in `--font-accent`), e.g. one letter per role line, one letter per menu item.
4. Inverted ink bars carrying paper-colored display words (`.badge-word`, `.closing-shape`, `.marquee-link`) as the main "image" device.
5. Ripped-paper curtain (`#curtain` canvas) that sweeps an ink sheet with a torn, noisy edge across the viewport over 2 s with power3.inOut, on load, on menu open/close and on in-page navigation.
6. Drag shelf of projects (`.shelf`) on the ink band: free horizontal drag, 2.5× drag speed, 0.15 smoothing, starting offset −0.62 × viewport width.
7. Testimonial cards (`.t-card`) that overlap horizontally like dealt index cards: 40vw × 25vw, 2.5px ink border, 0.8vw radius, lined-paper rules and a giant serif question-mark glyph.
8. Rust `--rust` `#C03F13` only as small signals: NEW tags and the active-menu bar. Never on headlines.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery. The OGL shader curtain is replaced by a 2D-canvas torn-paper
  curtain; the butter-slider by a vanilla drag shelf.
- **Is not:** a copy of the original's text, logo, hand-drawn project
  wordmarks, portraits, stamp, paper-texture photo, or code. Those are
  replaced as described in "Assets → Substitution plan for the build".
  No library is loaded.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--ink` | `#1D1D1B` | `html`/`body` background; the shelf band; menu overlay; inverted bars. Also the default text color on paper. |
| Background (paper) | `--paper` | `#CDC6BE` | `.app` sheet, nav bar, footer, testimonial cards; text color on ink (menu titles, marquee link, badge words). |
| Background (subtle) | `--paper-hover` | `#D3CBC2` | CTA pill fill; hover fill on paper cells. |
| Background (muted) | `--paper-muted` | `#E2DEDB` | Portrait panel underlay. |
| Background (light) | `--paper-light` | `#ECE9E6` | Project thumbnail base. |
| Background (card hover) | `--card` | `#BEB5AB` | Menu title hover color; card tint. |
| Text (primary) | `--ink` | `#1D1D1B` | Body and display type on paper. |
| Text (on ink) | `--paper` | `#CDC6BE` | Text on ink surfaces. |
| Text (badge on rust) | `--paper-hi` | `#F2EEEA` (spec) | NEW tag text; replaces paper-on-rust (3.13:1) so the tag passes 4.5:1. |
| Underline | `--underline` | `rgba(0, 0, 0, 0.48)` | `text-decoration-color` on quotes and the last role line. |
| Rule (strong) | `--rule` | `rgba(29, 29, 27, 0.5)` | 1px dividers on paper, CTA pill border. |
| Rule (soft) | `--rule-soft` | `rgba(29, 29, 27, 0.3)` | Lined-paper rules inside cards (spec reuse of the observed 0.3 rule). |
| Accent | `--rust` | `#C03F13` | NEW tags, active-menu bar. |
| Scroll thumb | `--thumb` | `#69645F` | Scrollbar thumb (observed on the smooth-scroll scrollbar). |
| Card dash | `--dash` | `#333333` | Dashed inner frame of testimonial cards (observed `#333` stroke). |
| Doodle alt | `--doodle-alt` | `#96B59F` | Observed doodle color; NOT used by the build (1.32:1 on paper, nearly invisible). |
| Card shadow | `--shadow-card` | `-4px 4px 6px rgba(29, 29, 27, 0.2)` | Testimonial cards. |

Resolved v1 contradiction: v1 describes the hero name both as `#CDC6BE` on `#1D1D1B` and as black on paper. The `.app` sheet is paper and `body` color is ink, and v1's page composition says black on paper, so the name is ink `#1D1D1B` on paper `#CDC6BE`.

- **Usage ratios** (1440×900, after the shelf has scrolled away): paper 70–80 %, ink type and bars 20–28 %, rust under 1 %. On first load the top 45 % of the viewport is the ink shelf band.
- **Pairings (WCAG 2.x contrast, computed):**
  - `#1D1D1B` on `#CDC6BE` — 9.98:1 (AAA). With the 30 % multiplied grain the darkest paper reads about `#C4BDB5`, still 9.08:1.
  - `#CDC6BE` on `#1D1D1B` — 9.98:1 (AAA).
  - `#1D1D1B` on `#D3CBC2` — 10.53:1 (CTA pill).
  - `#1D1D1B` on `#E2DEDB` — 12.63:1; on `#ECE9E6` — 13.96:1 (thumbnails).
  - `#1D1D1B` on `#BEB5AB` — 8.35:1.
  - `#BEB5AB` on `#1D1D1B` — 8.35:1 (menu title hover).
  - `#C03F13` on `#CDC6BE` — 3.13:1: rust is never used for text on paper; it is a fill.
  - `#CDC6BE` on `#C03F13` — 3.13:1 (original NEW tag text, fails for its ~17px size) → build uses `#F2EEEA` on `#C03F13` — 4.59:1 (AA).
  - `#C03F13` on `#1D1D1B` — 3.19:1: the active-menu bar is decoration only.
  - `#69645F` on `#CDC6BE` — 3.46:1 (scrollbar thumb, non-text, passes the 3:1 UI threshold).
  - `rgba(0, 0, 0, 0.48)` on paper resolves to `#6B6763` — 3.32:1 (underline only, non-text).
- **Theme switching:** none. Two surfaces only: the ink band (shelf, menu) and the paper sheet (everything else). No `prefers-color-scheme` handling.

### Typography

All sizes are viewport-relative, as observed. Desktop values apply above 991 px; tablet (`max-width: 991px`) and phone (`max-width: 479px`) values follow under the table.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero name `.hero-name` | `var(--font-display)` | 400 | `var(--fs-hero)` = JS-fitted to content width (observed 37vw; CSS fallback 36vw) | `var(--lh-hero)` = 24vw | `-0.05em` |
| Hero line 1 `.hero-l1` | `var(--font-display)` | 400 | `var(--fs-hero-l1)` = 8.2vw | `var(--lh-hero-l1)` = 7.2vw (spec) | `-0.04em` |
| Hero line 2 `.hero-l2` | `var(--font-display)` | 400 | `var(--fs-hero-l2)` = 14vw | `var(--lh-hero-l2)` = 12vw (spec) | `-0.04em` |
| Role line `.role` | `var(--font-display)` | 400 | `var(--fs-role)` = 8.5vw | `var(--lh-role)` = 6.6vw | `-0.04em` |
| Badge word `.badge-word` | `var(--font-display)` | 400 | `var(--fs-badge)` = 30vw | `var(--lh-badge)` = 20vw (spec) | `-0.05em` |
| Closing lines `.closing-line` | `var(--font-display)` | 400 | `var(--fs-closing)` = 31vw | `var(--lh-closing)` = 20vw | `-0.05em` |
| Closing shape `.closing-shape` | `var(--font-display)` | 400 | `var(--fs-closing-shape)` = 26.4vw | `var(--lh-closing-shape)` = 25.4vw | `-0.045em` |
| Award number `.stat-num` | `var(--font-display)` (spec, see note) | 400 | `var(--fs-stat-num)` = 11vw (spec) | `var(--lh-stat-num)` = 6vw (spec) | `0` |
| Award label `.stat-label` | `var(--font-display)` | 400 | `var(--fs-stat-label)` = 5vw | `var(--lh-stat-label)` = 5vw | `-0.045em` |
| Award kicker `.stat-kicker` | `var(--font-body)` | 300 | `var(--fs-kicker)` = 1.7vw (spec) | `var(--lh-kicker)` = 2vw (spec) | `-0.03em` |
| Body `body`, `.lede` | `var(--font-body)` | 300 | `var(--fs-body)` = 2.15vw (spec) | `var(--lh-body)` = 2.5vw (spec) | `-0.02em` |
| Drop-cap paragraph `.has-dropcap` | `var(--font-body)` | 300 | `var(--fs-dropcap-p)` = 2.25vw | `var(--lh-dropcap-p)` = 2.7vw | `-0.02em` |
| Drop cap `::first-letter` | `var(--font-display)` | 400 | `var(--fs-dropcap)` = 7vw | `var(--lh-dropcap)` = 5vw | `0` |
| Quote `.t-quote` | `var(--font-body)` | 300 | `var(--fs-quote)` = 2.2vw (spec) | `var(--lh-quote)` = 2.8vw (spec) | `-0.02em` |
| Quote name `.t-name` | `var(--font-display)` | 400 | `var(--fs-t-name)` = 2.2vw (spec) | `var(--lh-t-name)` = 2vw (spec) | `-0.03em` |
| Quote role `.t-role` | `var(--font-body)` | 300 | `var(--fs-t-role)` = 1.4vw (spec) | `var(--lh-t-role)` = 1.3vw (spec) | `-0.01em` |
| Shelf description `.item-desc` | `var(--font-body)` | 300 | `var(--fs-item)` = 1.2vw | `var(--lh-item)` = 1.5vw | `-0.01em` |
| Shelf wordmark `.item-mark` | `var(--font-display)` | 400 | `var(--fs-item-mark)` = 2.6vw (spec) | 1 | `-0.03em` |
| Tag `.tag` (NEW) | `var(--font-display)` | 400 | `var(--fs-tag)` = 1.2vw (spec) | `var(--lh-tag)` = 1.5vw (spec) | `0.02em` (spec) |
| Hint label `.hint-title` | `var(--font-display)` | 400 | `var(--fs-hint)` = 1.5vw (spec) | 1.5vw | `0` |
| Hint text `.hint-text` | `var(--font-body)` | 300 | `var(--fs-item)` = 1.2vw | `var(--lh-item)` = 1.5vw | `-0.01em` |
| CTA label `.cta-label` | `var(--font-display)` | 400 | `var(--fs-cta)` = 6vw (spec) | `var(--lh-cta)` = 6vw (spec) | `-0.04em` |
| Marquee text `.mq-text` | `var(--font-body)` | 300 | `var(--fs-mq)` = 6vw | `var(--lh-mq)` = 8vw | `-0.04em` |
| Marquee link `.mq-link` | `var(--font-display)` | 400 | `var(--fs-mq)` = 6vw | `var(--lh-mq-link)` = 4vw (spec) | `-0.04em` |
| Nav place text `.nav-place` | `var(--font-body)` | 300 | `var(--fs-nav)` = 1.8vh (spec) | `var(--lh-nav)` = 2vh (spec) | `0` |
| Nav wordmark `.nav-mark` | `var(--font-display)` | 400 | `var(--fs-nav-mark)` = 4.2vh (spec) | 1 | `-0.02em` |
| Menu item `.menu-title` | `var(--font-display)` | 400 | `var(--fs-menu)` = 30vh | `var(--lh-menu)` = 20vh | `-0.09em` (hover `-0.03em`) |
| Footer title `.f-title` | `var(--font-display)` | 400 | `var(--fs-f-title)` = 1.6vw | `var(--lh-f-title)` = 1.3vw (spec) | `-0.03em` |
| Footer link `.f-link` | `var(--font-display)` | 400 | `var(--fs-f-link)` = 1.5vw | `var(--lh-f-link)` = 1.5vw | `0` |
| Serif accent letter `.fs` | `var(--font-accent)` | 400 | inherits (`1em`) | inherits | `-0.02em` (spec) |

Resolved px at 1440 / 768 / 375 (1vw = 14.4 / 7.68 / 3.75 px). The tablet and phone sizes in this table are all (spec): the original kept most desktop vw values at small widths, which makes body text unreadable on phones.

| Role | 1440 | 768 (≤991 values) | 375 (≤479 values) |
| --- | --- | --- | --- |
| Hero name (fallback) | 518px / lh 346px | 42vw → 323px / lh 28vw 215px | 42vw → 158px / lh 28vw 105px |
| Hero line 1 / line 2 | 118 / 202px | 10vw 77px / 16vw 123px | 10vw 38px / 16vw 60px |
| Role line | 122px / lh 95px | 10vw 77px / lh 8vw 61px | 12vw 45px / lh 10vw 38px |
| Badge word | 432px | 30vw 230px | 30vw 113px |
| Closing lines / shape | 446 / 380px | 31vw 238 / 26.4vw 203px | 31vw 116 / 26.4vw 99px |
| Award number / label / kicker | 158 / 72 / 24px | 16vw 123 / 7vw 54 / 2.6vw 20px | 18vw 68 / 8vw 30 / 4vw 15px |
| Body | 31px / lh 36px | 3.4vw 26px / lh 4vw 31px | 4.6vw 17px / lh 5.6vw 21px |
| Drop-cap paragraph / cap | 32 / 101px | 4vw 31 / 11vw 84px | 6vw 23 / 20vw 75px |
| Quote / name / role | 32 / 32 / 20px | 4vw 31 / 4vw 31 / 2.4vw 18px | 5vw 19 / 5vw 19 / 3.4vw 13px |
| Shelf description / tag | 17 / 17px | 2.6vw 20 / 2.4vw 18px | 4vw 15 / 3.4vw 13px |
| CTA label | 86px | 10vw 77px | 12vw 45px |
| Marquee text / link | 86px | 10vw 77px | 12vw 45px |
| Footer title / links | 23 / 22px | 2.6vw 20 / 2.6vw 20px | 4vw 15 / 4vw 15px |
| Nav place / wordmark (vh) | at 900 tall: 16 / 38px | at 1024 tall: 18 / 43px | at 812 tall: 15 / 34px |
| Menu item (vh) | at 900 tall: 270px / lh 180px | at 1024 tall: 307px | 812 tall: 14vh → 114px (phone override) |

Notes:

- `text-transform: uppercase` on `.menu-title`, `.cta-label`, `.mq-link`, `.f-title`, `.hint-title`, `.tag`, `.stat-label` is NOT applied (Title Case as typed). Body, quotes and roles are lowercase/sentence case as typed in the Copy deck.
- `font-feature-settings: "ss03"` was used on the drop cap with Canopee's stylistic set. Anton has no `ss03`; the build omits it.
- Award numbers: v1 records a `Germgoth` family with no `@font-face`, so the original renders a fallback face there. The build uses `--font-display` (spec) so the numbers match the poster type.
- Resolved v1 contradiction: the award label (`.m-title`) is listed as both 3vw/3vw and 5vw/5vw; this spec keeps 5vw/5vw so the labels hold up beside 11vw numbers.
- Sizes marked (spec) in the table above were not recorded by v1 and are decisions of this file; all other sizes, line-heights and trackings are observed.
- `text-wrap: balance` on `.role`, `.t-quote` (spec). No hyphenation. `.fs` spans are plain markup, not JS splitting.
- Smoothing: `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` (spec).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Canopee (400, self-hosted) | Anton | 400 | `"Anton", "Arial Narrow", Impact, sans-serif` | Ultra-condensed, heavy, tall x-height grotesque with lowercase; at 8–37vw it reproduces the poster density of Canopee. Canopee's stylistic alternates are lost. |
| Domaine Display Condensed | Instrument Serif | 400 | `"Instrument Serif", "Times New Roman", Times, serif` | Narrow, high-contrast display serif; sits inside Anton words without widening them. Only 400 exists, which suits single accent letters. |
| Editorial New (300, 500) | Newsreader | 300, 500 (optical size 6–72) | `"Newsreader", Georgia, "Times New Roman", serif` | Sharp transitional serif with a true Light weight and similar contrast; optical sizing keeps the 86px marquee line crisp. |
| Germgoth (declared, never loaded) | — (uses Anton) | — | — | See note above. |

Exact `<link>` tags the build MUST use:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif&family=Newsreader:opsz,wght@6..72,300;6..72,500&display=swap">
```

### Spacing & radius

- **Base unit:** none in px; the original spaces everything in `vw` (and the nav/menu in `vh`). The build keeps that.
- **Scale** (token: value — where used):
  - `--sp-0-2: 0.2vw` — NEW tag radius.
  - `--sp-0-5: 0.5vw` — marquee link top padding, tag padding-block.
  - `--sp-0-8: 0.8vw` — marquee link side/bottom padding, card radius.
  - `--sp-1: 1vw` — hero name side padding, tag padding-inline (spec).
  - `--sp-1-5: 1.5vw` — gap between avatar circle and name in cards (spec).
  - `--sp-2: 2vw` — page gutter (`.app`, `.footer`, `.marquee` padding-inline), footer bottom padding, marquee cell gap.
  - `--sp-2-5: 2.5vw` — card padding-top.
  - `--sp-3: 3vw` — grid column gap, card side/bottom padding, shelf item gap, footer top padding, stats bottom padding.
  - `--sp-3-5: 3.5vw` — stats top padding.
  - `--sp-3-7: 3.7vw` — lined-paper rule spacing inside cards.
  - `--sp-4: 4vw` — grid row gap.
  - `--sp-4-5: 4.5vw` — hero name top padding.
  - `--sp-8: 8vw` — space between major grid areas (spec).
- **Section padding:** `.app` `padding: 0 var(--sp-2) var(--sp-8)`; footer `padding: var(--sp-3) var(--sp-2) var(--sp-2)`; shelf band `padding-top: 15vh; padding-bottom: var(--sp-4)`.
- **Radii:** `--r-tag: 0.2vw` (NEW tag), `--r-card: 0.8vw` (testimonial cards), `--r-pill: 50%` (CTA ellipse, avatar circles), `--r-thumb: 10px` (scrollbar thumb). Everything else square.
- **Shadows:** `--shadow-card: -4px 4px 6px rgba(29, 29, 27, 0.2)` on cards (observed). No other shadows.
- **Borders / hairlines:**
  - `--bd-ink: 1px solid var(--ink)` — thumbnail frames, marquee top/bottom, avatar circles.
  - `--bd-card: 2.5px solid var(--ink)` — testimonial cards (observed `#000`, unified to ink (spec)).
  - `--bd-rule: 1px solid var(--rule)` — CTA pill border, nav bottom edge (spec), stats top rule (spec).
  - Card dashed frame: SVG rect stroked `#333333` with a dashed pattern (observed); dash `11 11`, offset 30 and corner radius are (spec).
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-base` | 1 | `.app`, footer |
| `--z-card-1` … `--z-card-4` | 1–4 | testimonial cards (later card on top); hovered card 10 |
| `--z-shelf` | 2 | shelf band |
| `--z-menu` | 997 (spec) | menu overlay |
| `--z-grain` | 998 | paper grain layer (observed) |
| `--z-nav` | 999 | nav (spec) |
| `--z-curtain` | 1000 (spec) | torn-paper curtain canvas |
| `--z-skip` | 1001 (spec) | skip link |

### Iconography

- **Style:** hand-drawn strokes (ellipse doodle, long arrow) and typographic glyphs (the serif question mark); no icon library.
- **Library:** none.
- **Sizes:** CTA arrow 10vw wide; card glyph 9vw wide; avatar circles 3vw; hamburger bars 2rem × 2px.
- **Inventory for the build** (all `aria-hidden="true"`, written for the build):

| Icon | Class | viewBox | Rendered size | Markup |
| --- | --- | --- | --- | --- |
| Long arrow | `.cta-arrow` | `0 0 123 38` | 10vw wide | `<path d="M2 21 C 30 17, 70 15, 114 19 M 98 6 L 116 19 L 99 33" fill="none" stroke="#1D1D1B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` |
| Doodle ellipse | `.doodle` | `0 0 500 146` | 104 % of the badge width | `<ellipse cx="250" cy="72.9" rx="242.4" ry="68.5" fill="none" stroke="#1D1D1B" stroke-width="2" stroke-miterlimit="10" pathLength="1100"/>` (viewBox and dash length observed; ellipse geometry spec) |
| Question glyph | `.t-glyph` | none | 9vw wide | a `<span>` with the character `?` set in `--font-accent` at 14vw, color `--ink`, `opacity: 0.9` (spec; the original was a 130×314 SVG glyph) |
| Card dashed frame | `.t-dash` | `0 0 100 100`, `preserveAspectRatio="none"` | fills the card inner box | `<rect x="1" y="1" width="98" height="98" rx="1.6" fill="none" stroke="#333333" stroke-width="1" stroke-dasharray="11 11" stroke-dashoffset="30" vector-effect="non-scaling-stroke"/>` |
| Hamburger | `.burger` | none (two spans) | 2rem × 2px bars (observed), 0.5rem apart (spec) | Components → Hamburger |
| Stamp | `.stamp` | `0 0 120 120` | 11vw | Substitution plan |

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --ink: #1D1D1B;
  --paper: #CDC6BE;
  --paper-hover: #D3CBC2;
  --paper-muted: #E2DEDB;
  --paper-light: #ECE9E6;
  --paper-hi: #F2EEEA;
  --card: #BEB5AB;
  --rust: #C03F13;
  --thumb: #69645F;
  --dash: #333333;
  --doodle-alt: #96B59F;
  --underline: rgba(0, 0, 0, 0.48);
  --rule: rgba(29, 29, 27, 0.5);
  --rule-soft: rgba(29, 29, 27, 0.3);
  --shadow-card: -4px 4px 6px rgba(29, 29, 27, 0.2);

  /* ---------- type families ---------- */
  --font-display: "Anton", "Arial Narrow", Impact, sans-serif;
  --font-accent: "Instrument Serif", "Times New Roman", Times, serif;
  --font-body: "Newsreader", Georgia, "Times New Roman", serif;

  /* ---------- type sizes: desktop (> 991px) ---------- */
  --fs-hero: 36vw;            --lh-hero: 24vw;
  --fs-hero-l1: 8.2vw;        --lh-hero-l1: 7.2vw;
  --fs-hero-l2: 14vw;         --lh-hero-l2: 12vw;
  --fs-role: 8.5vw;           --lh-role: 6.6vw;
  --fs-badge: 30vw;           --lh-badge: 20vw;
  --fs-closing: 31vw;         --lh-closing: 20vw;
  --fs-closing-shape: 26.4vw; --lh-closing-shape: 25.4vw;
  --fs-stat-num: 11vw;        --lh-stat-num: 6vw;
  --fs-stat-label: 5vw;       --lh-stat-label: 5vw;
  --fs-kicker: 1.7vw;         --lh-kicker: 2vw;
  --fs-body: 2.15vw;          --lh-body: 2.5vw;
  --fs-dropcap-p: 2.25vw;     --lh-dropcap-p: 2.7vw;
  --fs-dropcap: 7vw;          --lh-dropcap: 5vw;
  --fs-quote: 2.2vw;          --lh-quote: 2.8vw;
  --fs-t-name: 2.2vw;         --lh-t-name: 2vw;
  --fs-t-role: 1.4vw;         --lh-t-role: 1.3vw;
  --fs-item: 1.2vw;           --lh-item: 1.5vw;
  --fs-item-mark: 2.6vw;
  --fs-tag: 1.2vw;            --lh-tag: 1.5vw;
  --fs-hint: 1.5vw;
  --fs-cta: 6vw;              --lh-cta: 6vw;
  --fs-mq: 6vw;               --lh-mq: 8vw;   --lh-mq-link: 4vw;
  --fs-nav: 1.8vh;            --lh-nav: 2vh;
  --fs-nav-mark: 4.2vh;
  --fs-menu: 30vh;            --lh-menu: 20vh;
  --fs-f-title: 1.6vw;        --lh-f-title: 1.3vw;
  --fs-f-link: 1.5vw;         --lh-f-link: 1.5vw;
  --tr-hero: -0.05em;
  --tr-display: -0.04em;
  --tr-shape: -0.045em;
  --tr-body: -0.02em;
  --tr-menu: -0.09em;
  --tr-menu-hover: -0.03em;

  /* ---------- type sizes: tablet (<= 991px) ---------- */
  --fs-hero-t: 42vw;          --lh-hero-t: 28vw;
  --fs-hero-l1-t: 10vw;       --fs-hero-l2-t: 16vw;
  --fs-role-t: 10vw;          --lh-role-t: 8vw;
  --fs-stat-num-t: 16vw;      --fs-stat-label-t: 7vw;   --fs-kicker-t: 2.6vw;
  --fs-body-t: 3.4vw;         --lh-body-t: 4vw;
  --fs-dropcap-p-t: 4vw;      --lh-dropcap-p-t: 5vw;
  --fs-dropcap-t: 11vw;       --lh-dropcap-t: 8.4vw;
  --fs-quote-t: 4vw;          --lh-quote-t: 5vw;
  --fs-t-role-t: 2.4vw;
  --fs-item-t: 2.6vw;         --lh-item-t: 3vw;
  --fs-item-mark-t: 5.4vw;
  --fs-tag-t: 2.4vw;
  --fs-cta-t: 10vw;
  --fs-mq-t: 10vw;
  --fs-small-t: 2.6vw;

  /* ---------- type sizes: phone (<= 479px) ---------- */
  --fs-role-m: 12vw;          --lh-role-m: 10vw;
  --fs-stat-num-m: 18vw;      --fs-stat-label-m: 8vw;   --fs-kicker-m: 4vw;
  --fs-body-m: 4.6vw;         --lh-body-m: 5.6vw;
  --fs-dropcap-p-m: 6vw;      --lh-dropcap-p-m: 7.5vw;
  --fs-dropcap-m: 20vw;       --lh-dropcap-m: 17vw;
  --fs-quote-m: 5vw;          --lh-quote-m: 6.4vw;
  --fs-t-role-m: 3.4vw;
  --fs-item-m: 4vw;           --lh-item-m: 5vw;
  --fs-item-mark-m: 8vw;
  --fs-tag-m: 3.4vw;
  --fs-cta-m: 12vw;
  --fs-mq-m: 12vw;
  --fs-small-m: 4vw;
  --fs-menu-m: 14vh;          --lh-menu-m: 11vh;

  /* ---------- space (vw) ---------- */
  --sp-0-2: 0.2vw;
  --sp-0-5: 0.5vw;
  --sp-0-8: 0.8vw;
  --sp-1: 1vw;
  --sp-1-5: 1.5vw;
  --sp-2: 2vw;
  --sp-2-5: 2.5vw;
  --sp-3: 3vw;
  --sp-3-5: 3.5vw;
  --sp-3-7: 3.7vw;
  --sp-4: 4vw;
  --sp-4-5: 4.5vw;
  --sp-8: 8vw;
  --sp-m-gutter: 5vw;

  /* ---------- layout ---------- */
  --vh: 1vh;                                   /* JS sets innerHeight * 0.01 px */
  --nav-h: calc(var(--vh) * 10.8);
  --shelf-pad-top: 15vh;
  --item-w: 29vw;
  --thumb-w: 28vw;
  --thumb-h: 11vw;
  --card-w: 40vw;
  --card-h: 25vw;
  --card-shift-2: -22vw;
  --card-shift-3: -43vw;
  --card-shift-4: -65vw;
  --cta-h: 13vw;
  --mq-h: 11vw;
  --portrait-h: 40vw;
  --nav-mark-w: 19vh;

  /* ---------- radius, borders ---------- */
  --r-tag: 0.2vw;
  --r-card: 0.8vw;
  --r-pill: 50%;
  --r-thumb: 10px;
  --bd-ink: 1px solid var(--ink);
  --bd-card: 2.5px solid var(--ink);
  --bd-rule: 1px solid var(--rule);
  --focus-ring: 2px solid var(--rust);

  /* ---------- motion ---------- */
  --ease-nav: cubic-bezier(0.65, 0, 0.35, 1);       /* also power3.inOut stand-in */
  --ease-doodle: cubic-bezier(0.785, 0.135, 0.15, 0.86);
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-menu: ease-in-out;
  --dur-curtain: 2000ms;
  --dur-curtain-menu: 1200ms;
  --dur-nav: 400ms;
  --dur-fade: 600ms;
  --dur-doodle: 600ms;
  --dur-menu-hover: 300ms;
  --dur-hover: 200ms;
  --dur-card: 400ms;
  --dur-marquee: 4s;
  --shelf-smooth: 0.15;
  --shelf-drag: 2.5;
  --shelf-start: -0.62;

  /* ---------- layers ---------- */
  --z-base: 1;
  --z-shelf: 2;
  --z-card-hover: 10;
  --z-menu: 997;
  --z-grain: 998;
  --z-nav: 999;
  --z-curtain: 1000;
  --z-skip: 1001;
}

/* Breakpoints (desktop-first, max-width, as observed):
   tablet  @media (max-width: 991px)   no curtain on navigation, 1-col grid
   phone   @media (max-width: 479px)   phone type scale
   short   @media (max-width: 1440px)  menu height uses calc(var(--vh) * 100)
   The build also uses @media (hover: hover) and (prefers-reduced-motion: reduce). */
```

---

## Layout & Grid

- **Max content width:** none; full-bleed `100vw`. All horizontal measures are `vw`.
- **Page gutter:** `--sp-2` (2vw = 28.8px at 1440) on desktop; `--sp-m-gutter` (5vw) at ≤991 (spec; v1 gives no tablet/phone gutter, 2vw is too tight on phones).
- **Grid:** `.h-grid` on `.app`: `display: grid; grid-template-columns: 1fr 1fr 1fr; column-gap: var(--sp-3); row-gap: var(--sp-4);` with named areas (observed):

```css
.h-grid {
  grid-template-areas:
    "Area-4  Area-4  Area-4"
    "Area-2  Area-3  Area-3"
    "Area    Area    Area"
    "Area-5  Area-5  Area-6"
    "Area-11 Area-11 Area-11"
    "Area-9  Area-9  Area-10"
    "Area-8  Area-8  Area-8";
}
```

  Column width at 1440: (1440 − 2×28.8 − 2×43.2) / 3 = 432 px. At ≤991 the grid becomes one column (`grid-template-columns: 1fr; grid-template-areas: "Area-4" "Area-2" "Area-3" "Area" "Area-5" "Area-6" "Area-11" "Area-9" "Area-10" "Area-8";`) (spec).
- **Area mapping** (this spec's reading of the observed areas, in DOM order): Area-4 = hero name; Area-2 = hero line 1; Area-3 = hero line 2; Area = portrait + roles + drop-cap paragraph; Area-5 = badge with doodle; Area-6 = stamp + tagline; Area-11 = testimonial cards; Area-9 = featured upcoming card; Area-10 = featured tip; Area-8 = awards row + closing headline.
- **Breakpoints:** desktop-first; the build MUST write desktop styles first and add `@media (max-width: 991px)` then `@media (max-width: 479px)` blocks, matching the observed queries.

| Name | Media query | Used for |
| --- | --- | --- |
| desktop | none (> 991px) | 3-col grid, all vw desktop sizes, curtain on navigation |
| short screens | `@media (max-width: 1440px)` | menu height switches to `calc(var(--vh) * 100)` (observed) |
| tablet | `@media (max-width: 991px)` | 1-col grid, tablet type tokens, gutter 5vw, no curtain on in-page navigation (observed: no curtain ≤991), cards stack |
| phone | `@media (max-width: 479px)` | phone type tokens (spec), drop cap 20vw/17vw (spec), menu 14vh (spec) |

- **Vertical rhythm:** none fixed; areas are separated by `row-gap: var(--sp-4)` plus the per-area paddings in Page Blueprint. Very tight display line-heights (0.65–0.8) make words overlap neighbours by design.

Page flow, top to bottom: `#curtain` (overlay) → `#site-nav` (fixed) → `#menu` (overlay) → `#shelf` (ink band with the drag shelf and the CTA pill) → `main.app#top` with `#hero` (Area-4/2/3) → `#about` (Area) → `#badge` (Area-5/6) → `#voices` (Area-11) → `#next` (Area-9/10) → `#awards` (Area-8) → `footer#contact` (marquee + info). Plus `.paper-grain` (fixed overlay) and `.skip-link`.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass (absent in the original).
- **Box:** `position: fixed; top: 1vh; left: var(--sp-2); z-index: var(--z-skip); transform: translateY(-300%)`; `:focus-visible` → `transform: none`.
- **Contents:** `<a class="skip-link" href="#top">` text `skip.label`; `--font-body` 500, 16px; background `--ink`, color `--paper`, padding `8px 12px`.

### 1. Curtain overlay (`#curtain`)

- **Purpose:** the torn-paper transition layer (stand-in for the two OGL canvases).
- **Box:** `<canvas id="curtain" aria-hidden="true">`, `position: fixed; inset: 0; width: 100vw; height: calc(var(--vh) * 100); z-index: var(--z-curtain); pointer-events: none; display: block`.
- **Motion:** `curtain-intro` on load; `curtain-in` / `curtain-out` for menu and navigation (Behavior & State → Torn-paper curtain).
- **Responsive:** same at all widths; at ≤991 only the intro and the menu use it (in-page links jump without it, observed).

### 2. Paper grain (`.paper-grain`)

- **Purpose:** multiplied paper texture over everything.
- **Box:** `<div class="paper-grain" aria-hidden="true">`, `position: fixed; inset: 0; z-index: var(--z-grain); pointer-events: none; opacity: 0.3; mix-blend-mode: multiply; background-image: var(--grain-url)` (recipe in Substitution plan); `background-size: 260px 260px`.
- **Note:** the original placed it inside the app with `z-index: 998`; placing it fixed over the whole page (spec) keeps the grain on the nav, shelf and menu too.

### 3. Navigation (`#site-nav`)

- **Purpose:** paper bar with place line, wordmark, menu trigger.
- **Box:** `<nav class="nav" id="site-nav" aria-label="Primary">`, `position: fixed; top: 0; left: 0; width: 100%; height: var(--nav-h); z-index: var(--z-nav); background: var(--paper); border-bottom: var(--bd-rule)` (border is (spec)). Inner `.nav-inner` `height: 100%; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 0 var(--sp-2)`.
- **Contents:**
  1. `.nav-left` (col 1, `justify-self: start`): `<p class="nav-place">` text `nav.place`, Nav place role, color `--ink`.
  2. `<a class="nav-mark" href="#top" aria-label="Niccolò Miranda, home">` (col 2, centered, `width: var(--nav-mark-w); display: flex; justify-content: center; align-items: center; gap: 1vh`): `<span class="nav-seal" aria-hidden="true">` (circle `4.6vh` square, `border: 2px solid var(--ink); border-radius: 50%; display: grid; place-items: center;` containing the letter `nav.seal` in `--font-display` 2.8vh) + `<span>` text `nav.mark` in the Nav wordmark role. Text only; MUST NOT reproduce the original SVG logo.
  3. `.nav-right` (col 3, `justify-self: end`): `<button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Open menu">` (Components → Hamburger).
- **Decoration:** grain via the overlay.
- **Motion:** nav does NOT hide on scroll (the original's hide-on-scroll code is disabled). On navigation clicks, `.nav-place`, `.nav-mark` and `.burger` fade to opacity 0 over `--dur-fade` `--ease-expo-out` while the curtain runs, then back to 1.
- **Responsive:** same layout everywhere; at ≤479 `.nav-place` font-size `max(11px, 1.8vh)`.

### 4. Menu overlay (`#menu`)

- **Purpose:** three huge route titles on ink.
- **Box:** `<div class="menu" id="menu" hidden>`; when shown: `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--ink); padding: calc(var(--nav-h) + 4vh) var(--sp-2) 4vh; display: flex; flex-direction: column; justify-content: center; height: 100vh` (≤1440: `height: calc(var(--vh) * 100)`).
- **Contents:** `<ul class="menu-list">` (`display: flex; flex-direction: column; gap: 0`) with three `<li><a class="menu-link" href="…">`:
  - `<span class="m-active" aria-hidden="true">` — rust bar `height: 1.5vh; width: 100%; background: var(--rust); transform: scaleX(0); transform-origin: left; transition: transform var(--dur-menu-hover) var(--ease-menu)`; `.menu-link[aria-current="page"] .m-active { transform: scaleX(1); }`. Positioned `display: block; margin-bottom: 1vh` above the title, width equal to the title (`width: fit-content` on the link).
  - `<span class="menu-title">` Menu item role, color `--paper`, with one `.fs` letter per title (Copy deck `menu.1..3`).
- **Motion:** opened/closed behind the curtain (Behavior → Menu). Title hover: `letter-spacing: var(--tr-menu) → var(--tr-menu-hover)`, `color: var(--paper) → var(--card)`, both `var(--dur-menu-hover) var(--ease-menu)`.
- **Responsive:** ≤479 titles use `--fs-menu-m` / `--lh-menu-m`.

### 5. Shelf band (`#shelf`)

- **Purpose:** ink band with the drag shelf of seven projects and the all-work CTA.
- **Box:** `<header class="shelf-band" id="shelf" aria-label="Recent projects">`, `position: relative; z-index: var(--z-shelf); background: var(--ink); color: var(--paper); padding: var(--shelf-pad-top) 0 var(--sp-4); overflow: hidden`.
- **Contents:**
  1. `<p class="hint">` `padding: 0 var(--sp-2); display: flex; align-items: baseline; gap: var(--sp-1); margin-bottom: var(--sp-2)`: `<span class="hint-title">` text `shelf.hint.title` (Hint label role, `--paper`), `<span class="hint-text">` text `shelf.hint.text` (Hint text role, `--paper`, `opacity: 0.8`).
  2. `<div class="shelf" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Project shelf">` — `position: relative; width: 100%; cursor: grab; touch-action: pan-y; user-select: none;` (`.is-dragging` → `cursor: grabbing`). Inside `<ul class="shelf-track">` — `display: flex; gap: var(--sp-3); padding: 0 var(--sp-2); width: max-content; will-change: transform; transform: translate3d(Xpx, 0, 0)`.
  3. Seven `<li class="item">` (`width: var(--item-w); flex: 0 0 var(--item-w)`), each:
     - `<a class="item-link" href="#next" draggable="false">` →
       - `<div class="item-frame">` `width: var(--thumb-w); height: var(--thumb-h); border: 1px solid var(--paper); overflow: hidden; position: relative;` containing `<div class="item-thumb item-thumb--N" role="img" aria-label="{shelf.N.alt}">` (`position: absolute; inset: 0`, recipe N) and `<span class="item-mark">` text `shelf.N.title` (Shelf wordmark role, `--ink`, `position: absolute; inset: 0; display: grid; place-items: center; text-align: center; padding: 0 var(--sp-1)`).
       - `<div class="item-meta">` `display: flex; align-items: center; gap: var(--sp-1); margin-top: var(--sp-1)`: optional `<span class="tag">` text `shelf.tag` (items 1, 3, 6 only), then `<p class="item-desc">` text `shelf.N.desc`, color `--paper`.
  4. `<a class="cta" href="#next">` — the ellipse pill (Components → CTA pill), `margin: var(--sp-4) var(--sp-2) 0; display: block`.
- **Decoration:** paper grain overlay (multiply over ink is barely visible, as intended).
- **Motion:** drag with smoothing (Behavior → Drag shelf); initial offset `−0.62 × innerWidth` clamped.
- **Responsive:** ≤991: `--item-w: 62vw; --thumb-w: 61vw; --thumb-h: 24vw` (spec, keeps the observed ~2.5:1 thumb ratio), hint and descriptions use tablet tokens; ≤479: `--item-w: 80vw; --thumb-w: 79vw; --thumb-h: 32vw` (spec).

### 6. Paper sheet (`main.app#top`)

- **Purpose:** the paper surface holding the editorial grid.
- **Box:** `<main class="app h-grid" id="top" tabindex="-1">`, `position: relative; z-index: var(--z-base); background: var(--paper); color: var(--ink); padding: 0 var(--sp-2) var(--sp-8);` grid as in Layout & Grid.

### 7. Hero (`#hero`, Area-4 / Area-2 / Area-3)

- **Purpose:** the name at full width, then two role words.
- **Box:** no wrapper section; three grid children with `id`s on the first. (`<section>` wrapper is not used because it would break the grid; the `h1` is the landmark anchor.)
- **Contents:**
  1. `<h1 class="hero-name" id="hero" style="grid-area: Area-4">` text `hero.name`, Hero name role, color `--ink`, `text-align: left; white-space: nowrap; padding: var(--sp-4-5) var(--sp-1) var(--sp-1); overflow: hidden` (padding spec) (font-size fitted by JS, Behavior → Fit text).
  2. `<p class="hero-l1" style="grid-area: Area-2">` text `hero.l1`, Hero line 1 role, `align-self: end; margin-top: -2vw` (spec, lets the line tuck under the name like the original's tight stack).
  3. `<p class="hero-l2" style="grid-area: Area-3">` text `hero.l2`, Hero line 2 role, `justify-self: end; text-align: right; margin-top: -2vw` (spec).
- **Decoration:** none.
- **Motion:** none beyond the intro curtain.
- **Responsive:** ≤991 all three stack in one column; `hero-l2` stays right-aligned; name uses `--fs-hero-t` fallback and JS fit.

### 8. About (`#about`, Area)

- **Purpose:** portrait panel, stacked role lines and a drop-cap paragraph.
- **Box:** `<section class="about" id="about" style="grid-area: Area" aria-labelledby="about-title">`, `display: grid; grid-template-columns: 1fr 2fr; column-gap: var(--sp-3); padding-top: var(--sp-4)`.
- **Contents:**
  1. `<figure class="portrait" role="img" aria-label="{about.portrait.alt}">` (col 1): `height: var(--portrait-h); border: var(--bd-ink); background: var(--paper-muted); position: relative; overflow: hidden;` containing the generated portrait SVG (Substitution plan).
  2. `<div class="roles">` (col 2) `display: flex; flex-direction: column; gap: var(--sp-1)`:
     - `<h2 class="visually-hidden" id="about-title">` text `about.title`.
     - Four `<p class="role">` with texts `about.role.1..4`, Role line role, color `--ink`; each contains exactly one `.fs` letter as marked in the Copy deck. The fourth has `text-decoration: underline; text-decoration-color: var(--underline); text-decoration-thickness: 0.5px; text-underline-offset: 0.3vw`.
     - `<p class="has-dropcap">` text `about.lede`, Drop-cap paragraph role, `max-width: 48vw; margin-top: var(--sp-3)`.
- **Decoration:** drop cap: `::first-letter { float: left; font-family: var(--font-display); font-size: var(--fs-dropcap); line-height: var(--lh-dropcap); margin: 0.7vw 1vw 1vw 0; padding: 0.75vw 0.4vw 0.5vw 0.5vw; background: var(--ink); color: var(--paper); }` (size, line-height and colors observed; margins and padding spec).
- **Responsive:** ≤991 one column: portrait `height: 70vw`, roles below; ≤479 drop cap uses `--fs-dropcap-m`/`--lh-dropcap-m`, padding `1.5vw 0.8vw 0.5vw 1vw` (spec).

### 9. Badge (`#badge`, Area-5 / Area-6)

- **Purpose:** an ink bar word circled by a hand-drawn ellipse, plus stamp and tagline.
- **Contents:**
  1. `<div class="badge-wrap" id="badge" style="grid-area: Area-5">` `position: relative; align-self: center; justify-self: start; padding: 3vw 4vw` (room for the ellipse):
     - `<h2 class="badge-word">` text `badge.word`, Badge word role, `display: inline-block; background: var(--ink); color: var(--paper); padding: 2vw 2vw 0.3vw 1vw` (spec).
     - `<svg class="doodle" viewBox="0 0 500 146" aria-hidden="true">` `position: absolute; left: -2%; top: 50%; width: 104%; transform: translateY(-50%) rotate(-4deg); overflow: visible; pointer-events: none`; the ellipse has `stroke-dasharray: 1100; stroke-dashoffset: 1100; transition: stroke-dashoffset var(--dur-doodle) var(--ease-doodle)`.
  2. `<div class="badge-side" style="grid-area: Area-6">` `align-self: end; display: flex; flex-direction: column; gap: var(--sp-2)`: `<svg class="stamp">` (11vw square) and `<p class="badge-tag">` text `badge.tagline` (Body role).
- **Motion:** `.badge-wrap:hover .doodle ellipse, .badge-wrap:focus-within .doodle ellipse { stroke-dashoffset: 0; }` (observed draw-on hover). Touch: the ellipse is drawn when the badge first enters the viewport (spec).
- **Responsive:** ≤991 one column, badge word keeps 30vw, side block left-aligned below.

### 10. Voices (`#voices`, Area-11)

- **Purpose:** four overlapping testimonial cards.
- **Box:** `<section class="voices" id="voices" style="grid-area: Area-11" aria-labelledby="voices-title">`; `<h2 class="visually-hidden" id="voices-title">` text `voices.title`; `<div class="cards">` `display: flex; align-items: flex-start; padding: var(--sp-4) 0`.
- **Contents:** four `<figure class="t-card t-card--N">` (Components → Testimonial card), widths `var(--card-w)`, heights `var(--card-h)`; cards 2–4 are shifted with `transform: translateX(var(--card-shift-N))` and `z-index: N` so each overlaps the previous one (observed `translate(-22vw / -43vw / -65vw)`).
- **Motion:** card hover lift (spec): hovered card `z-index: var(--z-card-hover); transform: translateX(var(--card-shift-N)) translateY(-1vw)`, `transition: transform var(--dur-card) var(--ease-nav)`.
- **Responsive:** ≤991 cards stack vertically: `flex-direction: column; gap: var(--sp-4)`; `transform: none`; `width: 100%; height: auto; min-height: 60vw`; quote and names use tablet tokens.

### 11. Up next (`#next`, Area-9 / Area-10)

- **Purpose:** featured upcoming project card with a status line and a tip.
- **Contents:**
  1. `<article class="next-card" id="next" style="grid-area: Area-9">`:
     - `<p class="next-status" aria-label="{next.status.label}">` `display: flex; align-items: center; gap: var(--sp-1); margin-bottom: var(--sp-2)`: five segments `next.status.parts` in `--font-display` 3vw, each followed (except the last) by `<span class="next-bar" aria-hidden="true">` `width: 3vw; height: 1px; background: var(--ink)` (spec).
     - `<a class="next-frame" href="#next">` `display: block; height: 30vw; border: var(--bd-ink); overflow: hidden; position: relative;` with `<div class="next-thumb" role="img" aria-label="{next.alt}">` (recipe) and `<span class="item-mark">` text `next.title` at 6vw.
     - `<p class="next-desc">` text `next.desc` (Body role), `margin-top: var(--sp-2)`.
  2. `<p class="next-tip" style="grid-area: Area-10">` `align-self: end; display: flex; gap: var(--sp-1); align-items: baseline`: `<span class="hint-title">` text `next.tip.title` (ink), `<span class="hint-text">` text `next.tip.text` (ink).
- **Motion:** frame hover: `.next-thumb` `transform: scale(1.03)` over `--dur-card` `--ease-nav` (spec, stands in for the IX2 transform hooks).
- **Responsive:** ≤991 frame height 50vw; tip below the card.

### 12. Awards and closing (`#awards`, Area-8)

- **Purpose:** four award counts and the four-line closing headline.
- **Box:** `<section class="awards" id="awards" style="grid-area: Area-8" aria-labelledby="awards-title">`.
- **Contents:**
  1. `<h2 class="visually-hidden" id="awards-title">` text `awards.title`.
  2. `<ul class="stats">` `display: flex; justify-content: space-between; padding: var(--sp-3-5) 0 var(--sp-3); border-top: var(--bd-rule)`. Four `<li class="stat">`: `<p class="stat-kicker">` (`awards.N.kicker`), `<p class="stat-label">` (`awards.N.label`), `<p class="stat-num">` (`awards.N.num`), all color `--ink`.
  3. `<h2 class="closing" aria-label="{closing.label}">` `display: flex; flex-direction: column; align-items: center; margin-top: var(--sp-8)`: three `<span class="closing-line" aria-hidden="true">` (`closing.1..3`, Closing lines role, centered) and one `<span class="closing-shape" aria-hidden="true">` (`closing.4`): `display: block; width: 100%; text-align: center; background: var(--ink); color: var(--paper); padding: var(--sp-2) var(--sp-2) 0.3vw var(--sp-1)` (spec), Closing shape role.
- **Motion:** none (no count-up; the original shows static numbers).
- **Responsive:** ≤991 stats wrap to a 2×2 grid (`display: grid; grid-template-columns: 1fr 1fr; row-gap: var(--sp-4)`); closing sizes stay in vw.

### 13. Footer (`footer#contact`)

- **Purpose:** e-mail marquee and site info.
- **Box:** `<footer class="footer" id="contact">`, `position: relative; z-index: var(--z-base); background: var(--paper); padding: var(--sp-3) var(--sp-2) var(--sp-2)`.
- **Contents:**
  1. `<div class="marquee">` `height: var(--mq-h); border-top: var(--bd-ink); border-bottom: var(--bd-ink); overflow: hidden; display: flex; align-items: center;` → `<div class="mq-inner">` (`display: flex; width: max-content; animation: mq-scroll var(--dur-marquee) linear infinite`) with **four** identical `.mq-cell` (`display: flex; align-items: center; gap: var(--sp-2); padding-right: var(--sp-2)`): `<span class="mq-text">` text `footer.mq.text` (ink) + `<a class="mq-link" href="mailto:hello@studio.example">` → `<span>` text `footer.mq.link` (background `--ink`, color `--paper`, padding `var(--sp-0-5) var(--sp-0-8) var(--sp-0-8)`). Cells 2–4 have `aria-hidden="true"` and their links `tabindex="-1"`.
  2. `<div class="f-info">` `display: flex; justify-content: space-between; align-items: baseline; margin-top: var(--sp-2)`: `<p class="f-title">` text `footer.title`; `<a class="f-link" href="#top">` text `footer.legal`; `<ul class="f-socials">` (`display: flex; gap: var(--sp-1); align-items: baseline`) with four `.f-link` (`footer.social.*`) separated by `<li aria-hidden="true" class="f-dot">·</li>` (`--font-display` 3vw, `line-height: 1.5vw`).
- **Motion:** marquee loop; pause on hover and on focus-within.
- **Responsive:** ≤991 `--mq-h: 18vw` (spec), text sizes use `--fs-mq-t`; `.f-info` wraps (`flex-wrap: wrap; row-gap: var(--sp-2)`), footer text uses `--fs-small-t`/`--fs-small-m`.

### DOM skeleton

```html
<body class="index">
  <a class="skip-link" href="#top"></a>
  <canvas id="curtain" aria-hidden="true"></canvas>
  <div class="paper-grain" aria-hidden="true"></div>

  <nav class="nav" id="site-nav" aria-label="Primary">
    <div class="nav-inner">
      <div class="nav-left"><p class="nav-place"></p></div>
      <a class="nav-mark" href="#top" aria-label="Niccolò Miranda, home">
        <span class="nav-seal" aria-hidden="true"></span><span class="nav-word"></span>
      </a>
      <div class="nav-right">
        <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu">
          <span class="burger-bar burger-bar--up"></span><span class="burger-bar burger-bar--down"></span>
        </button>
      </div>
    </div>
  </nav>

  <div class="menu" id="menu" hidden>
    <ul class="menu-list">
      <li><a class="menu-link" href="#top" aria-current="page"><span class="m-active" aria-hidden="true"></span><span class="menu-title"></span></a></li>
      <li><a class="menu-link" href="#shelf"><span class="m-active" aria-hidden="true"></span><span class="menu-title"></span></a></li>
      <li><a class="menu-link" href="#about"><span class="m-active" aria-hidden="true"></span><span class="menu-title"></span></a></li>
    </ul>
  </div>

  <header class="shelf-band" id="shelf" aria-label="Recent projects">
    <p class="hint"><span class="hint-title"></span><span class="hint-text"></span></p>
    <div class="shelf" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Project shelf">
      <ul class="shelf-track">
        <li class="item">
          <a class="item-link" href="#next" draggable="false">
            <div class="item-frame"><div class="item-thumb item-thumb--1" role="img"></div><span class="item-mark"></span></div>
            <div class="item-meta"><span class="tag"></span><p class="item-desc"></p></div>
          </a>
        </li>
        <!-- items 2–7 (tags only on items 1, 3, 6) -->
      </ul>
    </div>
    <a class="cta" href="#next">
      <svg class="cta-arrow" viewBox="0 0 123 38" aria-hidden="true"></svg>
      <span class="cta-label"></span>
    </a>
  </header>

  <main class="app h-grid" id="top" tabindex="-1">
    <h1 class="hero-name" id="hero"></h1>
    <p class="hero-l1"></p>
    <p class="hero-l2"></p>

    <section class="about" id="about" aria-labelledby="about-title">
      <figure class="portrait" role="img"><svg viewBox="0 0 300 400" aria-hidden="true"></svg></figure>
      <div class="roles">
        <h2 class="visually-hidden" id="about-title"></h2>
        <p class="role"></p><p class="role"></p><p class="role"></p><p class="role role--underline"></p>
        <p class="has-dropcap"></p>
      </div>
    </section>

    <div class="badge-wrap" id="badge">
      <h2 class="badge-word"></h2>
      <svg class="doodle" viewBox="0 0 500 146" aria-hidden="true"><ellipse/></svg>
    </div>
    <div class="badge-side"><svg class="stamp" viewBox="0 0 120 120" aria-hidden="true"></svg><p class="badge-tag"></p></div>

    <section class="voices" id="voices" aria-labelledby="voices-title">
      <h2 class="visually-hidden" id="voices-title"></h2>
      <div class="cards">
        <figure class="t-card t-card--1"><!-- see Components → Testimonial card --></figure>
        <figure class="t-card t-card--2"></figure>
        <figure class="t-card t-card--3"></figure>
        <figure class="t-card t-card--4"></figure>
      </div>
    </section>

    <article class="next-card" id="next">
      <p class="next-status"></p>
      <a class="next-frame" href="#next"><div class="next-thumb" role="img"></div><span class="item-mark"></span></a>
      <p class="next-desc"></p>
    </article>
    <p class="next-tip"><span class="hint-title"></span><span class="hint-text"></span></p>

    <section class="awards" id="awards" aria-labelledby="awards-title">
      <h2 class="visually-hidden" id="awards-title"></h2>
      <ul class="stats"><li class="stat"><p class="stat-kicker"></p><p class="stat-label"></p><p class="stat-num"></p></li><!-- × 4 --></ul>
      <h2 class="closing"><span class="closing-line"></span><span class="closing-line"></span><span class="closing-line"></span><span class="closing-shape"></span></h2>
    </section>
  </main>

  <footer class="footer" id="contact">
    <div class="marquee"><div class="mq-inner"><div class="mq-cell"><span class="mq-text"></span><a class="mq-link" href="mailto:hello@studio.example"><span></span></a></div><!-- × 4, cells 2–4 aria-hidden --></div></div>
    <div class="f-info">
      <p class="f-title"></p>
      <a class="f-link" href="#top"></a>
      <ul class="f-socials"><!-- 4 × li > a.f-link, separated by li.f-dot --></ul>
    </div>
  </footer>

  <script src="../../js/niccolomiranda/script.js" defer></script>
</body>
```

Grid placement is set in CSS by class (`.hero-name { grid-area: Area-4; }` etc.), not inline; the inline `style` attributes shown in the blueprint above are for reading only.

---

## Components

Every interactive component below lists its states. "Touch" describes what replaces hover on devices without hover (`@media (hover: none)`). All transitions are disabled under `prefers-reduced-motion: reduce` (Accessibility).

### Hamburger (`.burger`)

- **Anatomy:** `<button class="burger">` 4vh × 4vh hit area (min 44 × 44 px), transparent background, no border; two `.burger-bar` spans `position: absolute; left: 50%; width: 2rem; height: 2px; background: var(--ink); margin-left: -1rem; transition: transform var(--dur-nav) var(--ease-nav), background-color var(--dur-nav) var(--ease-nav)`; `--up` at `top: calc(50% - 0.25rem)`, `--down` at `top: calc(50% + 0.25rem)`.
- **Open state:** when `aria-expanded="true"`, bars become a cross: `--up` `transform: translateY(0.25rem) rotate(45deg)`, `--down` `transform: translateY(-0.25rem) rotate(-45deg)` (spec; v1 records two bars only).

| State | Visual | Trigger |
| --- | --- | --- |
| default | two ink bars, 0.5rem apart | — |
| hover | bars move apart to 0.7rem gap (`--up` `translateY(-0.1rem)`, `--down` `translateY(0.1rem)`) (spec) | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 4px` | keyboard focus |
| active | `transform: scale(0.94)` on the button | pointer down |
| open (current) | cross; `aria-label="Close menu"` | menu open |
| disabled | `pointer-events: none` while a curtain runs (`body.is-transitioning`) | curtain playing |

### Menu link (`.menu-link`)

- **Anatomy:** block link, `width: fit-content`; `.m-active` rust bar (1.5vh tall) above `.menu-title`; title holds exactly one `.fs` serif letter.

| State | Visual | Trigger |
| --- | --- | --- |
| default | paper title, tracking `-0.09em`, bar `scaleX(0)` | — |
| hover | tracking `-0.03em`, color `--card` `#BEB5AB`, 300ms ease-in-out (observed) | pointer over |
| focus-visible | same as hover + `outline: var(--focus-ring); outline-offset: 0.6vh` | keyboard focus |
| active | `opacity: 0.85` | pointer down |
| current | `aria-current="page"`: bar `scaleX(1)` in rust | link of the current section (the first link on load) |

### Shelf item (`.item`)

- **Anatomy:** frame (thumbnail recipe + centered display wordmark) above a meta row (optional NEW tag + one-line description).
- **Dimensions:** item 29vw, frame 28vw × 11vw (observed thumbnail size), gap 3vw (observed).

| State | Visual | Trigger |
| --- | --- | --- |
| default | frame border 1px `--paper`; thumb at `scale(1)` | — |
| hover | thumb `transform: scale(1.04)`, 400ms `--ease-nav`; wordmark unchanged (spec) | pointer over, not while dragging |
| focus-visible | `outline: var(--focus-ring); outline-offset: 4px` on `.item-link`; JS scrolls the item fully into view | Tab |
| active | none (a press that moved > 6 px is a drag and cancels the click) | pointer down |
| disabled | n/a | — |

- **Touch:** no hover; tap opens the link only when the finger moved ≤ 6 px.

### NEW tag (`.tag`)

- **Anatomy:** `<span class="tag">` text `shelf.tag`; `background: var(--rust); color: var(--paper-hi); border-radius: var(--r-tag); padding: var(--sp-0-5) var(--sp-1) 0.3vw; font: 400 var(--fs-tag)/var(--lh-tag) var(--font-display)`.
- **States:** static; no interaction. Contrast 4.59:1 (see Color).

### CTA pill (`.cta`)

- **Anatomy:** `<a class="cta">` `position: relative; display: block; height: var(--cta-h); width: 52vw (spec); margin-left: 22vw (spec, leaves room for the arrow); border-radius: var(--r-pill); background: var(--paper-hover); border: var(--bd-rule); color: var(--ink); display: flex; align-items: center; justify-content: center;` `.cta-label` text `footer`-style display (CTA label role). `.cta-arrow` `position: absolute; left: -17.8vw; top: 50%; width: 10vw; transform: translateY(-50%)` with its stroke in `--paper` (the arrow sits on the ink band) (spec).
- **Observed:** height 13vw, `border-radius: 50%`, fill `#D3CBC2`, the long arrow 10vw wide at `left: -17.8vw`.

| State | Visual | Trigger |
| --- | --- | --- |
| default | pill as above; arrow at rest | — |
| hover | arrow `transform: translate(1.5vw, -50%)`; pill background `--paper` (spec) — 400ms `--ease-nav` | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 6px` | keyboard focus |
| active | pill `transform: scale(0.98)` | pointer down |
| disabled | n/a | — |

- **Responsive:** ≤991 width 70vw, margin-left 22vw, arrow 14vw at `left: -18vw`; ≤479 `--cta-h: 22vw`, width 66vw, margin-left 28vw, arrow 20vw at `left: -24vw` (all spec).

### Portrait panel (`.portrait`)

- **Anatomy:** bordered figure, `--paper-muted` underlay, generated SVG person silhouette (Substitution plan) set `width: 100%; height: 100%; object-fit` via `preserveAspectRatio="xMidYMax slice"`.
- **States:** static. No hover.

### Role line (`.role`)

- **Anatomy:** `<p class="role">` display text with one `<span class="fs">` serif letter. The fourth line is underlined with `--underline` (observed underline color on the role list).
- **States:** static text.

### Drop cap (`.has-dropcap::first-letter`)

- **Anatomy:** first letter floated left, display face, ink box with paper letter (see Page Blueprint §8). The first letter of `about.lede` MUST be a capital Latin letter so `::first-letter` catches it.

### Badge with doodle (`.badge-wrap`)

- **Anatomy:** ink bar word + absolutely positioned SVG ellipse; the wrapper has `tabindex="0"` only so keyboard users can trigger the same draw (spec); `aria-hidden` stays on the SVG.

| State | Visual | Trigger |
| --- | --- | --- |
| default | ellipse hidden (`stroke-dashoffset: 1100`) | — |
| hover | ellipse draws to 0 over 600ms `cubic-bezier(.785,.135,.15,.86)` (observed) | pointer over |
| focus-visible | same draw + `outline: var(--focus-ring); outline-offset: 4px` | keyboard focus |
| active | none | — |
| drawn (touch) | `.is-drawn` holds `stroke-dashoffset: 0` | badge first ≥ 50 % in view on `(hover: none)` |

### Stamp (`.stamp`)

- **Anatomy:** 11vw circular rubber-stamp SVG drawn by the build (Substitution plan), rotated `-12deg`, `opacity: 0.85`, ink strokes. Static.

### Testimonial card (`.t-card`)

- **Anatomy:**

```html
<figure class="t-card t-card--1">
  <svg class="t-dash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect/></svg>
  <span class="t-glyph" aria-hidden="true">?</span>
  <blockquote class="t-quote"><p></p></blockquote>
  <figcaption class="t-cap">
    <span class="t-avatar" aria-hidden="true"></span>
    <span class="t-who"><span class="t-name"></span><span class="t-role"></span></span>
  </figcaption>
</figure>
```

- **Box:** `position: relative; flex: 0 0 var(--card-w); width: var(--card-w); height: var(--card-h); background: var(--paper); border: var(--bd-card); border-radius: var(--r-card); box-shadow: var(--shadow-card); padding: var(--sp-2-5) var(--sp-3) var(--sp-3); overflow: hidden;` lined paper: `background-image: repeating-linear-gradient(to bottom, transparent 0, transparent calc(var(--sp-3-7) - 1px), var(--rule-soft) calc(var(--sp-3-7) - 1px), var(--rule-soft) var(--sp-3-7)); background-position: 0 var(--sp-2-5)` (spec recipe for the observed lined-paper card).
- **Parts:** `.t-dash` `position: absolute; inset: 0.8vw; width: calc(100% - 1.6vw); height: calc(100% - 1.6vw)`; `.t-glyph` `position: absolute; right: 2vw; top: 50%; transform: translateY(-50%); font: 400 14vw/1 var(--font-accent); color: var(--ink); opacity: 0.9`; `.t-quote` Quote role, `max-width: 26vw; text-decoration: underline; text-decoration-color: var(--underline); text-underline-offset: 0.5vw` (underline observed on quotes); `.t-cap` `position: absolute; left: var(--sp-3); bottom: var(--sp-3); display: flex; gap: var(--sp-1-5); align-items: center`; `.t-avatar` 3vw circle, `border: var(--bd-ink); background: var(--paper-muted)` with the person's initial in `--font-display` 1.6vw centered; `.t-name` Quote name role; `.t-role` Quote role role, `display: block`.
- **Stacking:** `.t-card--2 { transform: translateX(-22vw); z-index: 2; }`, `--3` `-43vw` z 3, `--4` `-65vw` z 4 (observed offsets); `.t-card--1` z 1. Because each card is 40vw and the shifts accumulate, the row spans 40 + 3 × 40 − 65 = 95vw.

| State | Visual | Trigger |
| --- | --- | --- |
| default | dealt stack, later card on top | — |
| hover | hovered card `z-index: 10`, lifts `translateY(-1vw)` keeping its X shift, 400ms `--ease-nav` (spec) | pointer over |
| focus-visible | card has `tabindex="0"`; same as hover + `outline: var(--focus-ring); outline-offset: 4px` | Tab |
| active | none | — |
| disabled | n/a | — |

- **Touch / ≤991:** no overlap; cards stack in a column at full width, no hover lift.

### Up-next card (`.next-card`)

- **Anatomy:** status line with bars, bordered frame with thumbnail recipe and wordmark, body paragraph.

| State | Visual | Trigger |
| --- | --- | --- |
| default | thumb `scale(1)` | — |
| hover | thumb `scale(1.03)` 400ms `--ease-nav` (spec) | pointer over frame |
| focus-visible | `outline: var(--focus-ring); outline-offset: 4px` on `.next-frame` | Tab |
| active | thumb `scale(1.01)` | pointer down |

### Award stat (`.stat`)

- **Anatomy:** kicker (body serif, small), label (display 5vw), number (display 11vw). Numbers are static text; no count-up (the original shows fixed numbers).

### Marquee (`.marquee`, `.mq-link`)

- **Anatomy:** see Page Blueprint §13.

| State | Visual | Trigger |
| --- | --- | --- |
| default | strip scrolls left continuously | — |
| hover (strip) | `animation-play-state: paused` (observed pause on hover) | pointer over `.marquee` |
| hover (link) | link span background `--rust`, text `--paper-hi` (4.59:1) (spec) | pointer over `.mq-link` |
| focus-visible | strip paused; `outline: var(--focus-ring); outline-offset: 4px` on the link | Tab |
| active | link span `transform: translateY(1px)` | pointer down |

### Footer link (`.f-link`)

| State | Visual | Trigger |
| --- | --- | --- |
| default | ink, no underline | — |
| hover | `text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.3vw` | pointer over |
| focus-visible | underline + `outline: var(--focus-ring); outline-offset: 3px` | Tab |
| active | `opacity: 0.7` | pointer down |
| current | n/a | — |

### Nav wordmark (`.nav-mark`)

| State | Visual | Trigger |
| --- | --- | --- |
| default | seal + word in ink | — |
| hover | seal rotates `-12deg` over 400ms `--ease-nav` (spec) | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 4px` | Tab |
| active | `opacity: 0.8` | pointer down |

### Skip link (`.skip-link`)

| State | Visual | Trigger |
| --- | --- | --- |
| default | off-screen (`translateY(-300%)`) | — |
| focus-visible | visible top-left, ink box, paper text, `outline: var(--focus-ring)` | first Tab |

### Not built (documented for completeness)

- Webflow's default form input and button styles exist in the original's stylesheet but no form is on the homepage; the build has no form.
- Case-study components (full-bleed galleries, next-project links) belong to other routes and are not built.
- The original shows a full-screen "rotate your device" blocker in landscape phones; the build MUST NOT include it.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Webflow runtime (with bundled jQuery) | not restated here | Webflow markup and runtime script in the dump | Drives page interactions. Build: not used. |
| GSAP | not restated here | global `gsap` used by the curtain and nav fades | Build: not used; durations and eases are reproduced with CSS transitions and a `requestAnimationFrame` tween. |
| Locomotive Scroll | not restated here | smooth-scroll wrapper and custom scrollbar | Build: not used. Native scrolling; scrollbar color styled with CSS. |
| Drag slider script | not restated here | shelf drag with smoothing 0.15 and drag speed 2.5 | Build: vanilla `pointer` events + lerp (Behavior & State → Drag shelf). |
| OGL (WebGL) custom shaders | not restated here | two full-screen canvases for the paper curtain | Build: 2D canvas stand-in (Behavior & State → Torn-paper curtain). |

The build MUST load no library and no external script. `script.js` is one IIFE in strict mode, roughly 250–400 lines, with these modules in this order:

1. `setVh()` — writes `--vh` from `innerHeight * 0.01` on load and resize.
2. `fitHero()` — fits the hero name to the content width.
3. `Curtain` — canvas setup, `play(direction, duration)` returning a Promise.
4. `intro()` — plays the opening lift.
5. `Menu` — open/close with curtain, focus trap, Escape.
6. `Shelf` — drag, lerp, bounds, keyboard.
7. `inPageLinks()` — curtain-wrapped anchor navigation on desktop.
8. `observeDoodle()` — draws the badge ellipse on touch devices.
9. `marqueeFocus()` — pauses the marquee on focus.

### Timeline: page load (`intro`)

1. `t = 0` — HTML parsed; `body` has class `is-loading`; the curtain canvas is filled solid `--ink` by an inline CSS background on `#curtain` (`background: var(--ink)`) so there is no paper flash.
2. `t = 0` — `setVh()`, `fitHero()`; `document.fonts.ready` awaited (max 1500 ms timeout) and `fitHero()` called again.
3. `t ≈ fonts ready` — canvas sized for devicePixelRatio (max 2); inline background removed; first frame drawn full ink.
4. `t + 0 → t + 2000 ms` — `Curtain.play('out', 2000)`: the ink sheet with the torn edge lifts off the page upward, eased power3.inOut (observed duration and ease).
5. `t + 2000 ms` — `body.is-loading` removed; curtain canvas cleared and set `visibility: hidden`.
6. No scroll lock: the page is scrollable during the intro (spec; the original locked scrolling for about 5 s).
7. Reduced motion: steps 3–5 collapse into an immediate clear; no animation.

### Timeline: menu open

1. Click `.burger` (or Enter/Space). Ignore if `body.is-transitioning`.
2. Add `body.is-transitioning`; set `aria-expanded="true"`, label "Close menu".
3. `0 → 600 ms` (expo out) — `.nav-place` and `.nav-mark` fade to opacity 0; the burger stays.
4. `0 → 1200 ms` — `Curtain.play('in', 1200)`: ink rises from the bottom with the torn edge leading, until it covers the screen (spec duration 1200 ms for the menu, so it is not slower than reading; page transitions keep 2000 ms).
5. `1200 ms` — `#menu` `hidden` removed; curtain cleared instantly (the menu is the same ink). Nav background switches to `--ink` and burger bars to `--paper` via `body.menu-open`.
6. `1200 → 1700 ms` — menu titles fade up: each `.menu-link` from `opacity: 0; transform: translateY(4vh)` to rest, 500 ms `--ease-expo-out`, staggered 80 ms.
7. Focus moves to the first `.menu-link`; `body.is-transitioning` removed.

### Timeline: menu close

1. Click `.burger`, press Escape, or activate a menu link.
2. `0 → 300 ms` — menu titles fade out (opacity only).
3. `300 ms` — curtain drawn full ink, `#menu` gets `hidden`, `body.menu-open` removed.
4. `300 → 1500 ms` — `Curtain.play('out', 1200)`: the ink lifts upward, uncovering the page.
5. For a menu link: before step 4, `scrollTo` the target instantly (`behavior: 'auto'`), so the page revealed is the destination.
6. `1500 ms` — nav place and wordmark fade back in (600 ms); focus returns to the burger (close) or to the target section heading (link).

### Timeline: in-page link (desktop > 991 px)

1. Click on `a[href^="#"]` that is not the skip link, the burger or a shelf item that was dragged.
2. `preventDefault()`; `Curtain.play('in', 1000)` (spec: half of 2000 ms each way so a full transition is 2000 ms, matching the observed total).
3. Instant `scrollTo` target top minus `--nav-h`.
4. `Curtain.play('out', 1000)`; then focus the target (`tabindex="-1"` added if needed).
5. ≤ 991 px or reduced motion: native jump (`scrollIntoView`), no curtain (observed: no curtain at tablet and below).

---

## Animations (Catalog)

| Name | Trigger | Duration | Easing | Properties | Notes |
| --- | --- | --- | --- | --- | --- |
| curtain-intro | load | 2000 ms | power3.inOut (`--ease-nav` approximates) | canvas fill | torn ink sheet lifts off |
| curtain-in / out (menu) | burger | 1200 ms (spec) | power3.inOut | canvas fill | |
| curtain-in / out (links) | in-page link, desktop | 1000 + 1000 ms (spec split of observed 2000 ms) | power3.inOut | canvas fill | |
| nav-fade | curtain start/end | 600 ms | expo out | opacity | place line and wordmark |
| menu-hover | pointer over menu title | 300 ms | ease-in-out | letter-spacing, color | observed |
| menu-items-in | menu opened | 500 ms, stagger 80 ms | expo out | opacity, translateY | spec |
| m-active | current link | 300 ms | ease-in-out | transform scaleX | |
| doodle-draw | badge hover / in view | 600 ms | `cubic-bezier(.785,.135,.15,.86)` | stroke-dashoffset 1100 → 0 | observed |
| mq-scroll | always | 4 s | linear, infinite | transform translateX 0 → -25 % | see keyframes |
| shelf-lerp | drag / wheel / keys | per frame | lerp 0.15 | transform translateX | observed |
| thumb-zoom | item/next hover | 400 ms | `--ease-nav` | transform scale | spec |
| card-lift | card hover | 400 ms | `--ease-nav` | transform translateY | spec |
| cta-arrow | CTA hover | 400 ms | `--ease-nav` | transform translateX | spec |
| burger-cross | menu state | 400 ms | `--ease-nav` | transform | spec |
| grain-shift | always | 1 s steps(6) infinite | steps | background-position | spec, subtle film-grain jitter |

### CSS @keyframes

```css
/* Marquee: four identical cells, so one cell = 25 % of the inner width.
   The original used a 300 % inner box moved to -30 %, which jumps at the loop
   point; -25 % of four equal cells loops seamlessly (spec fix). */
@keyframes mq-scroll {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-25%, 0, 0); }
}

/* Paper grain jitter (spec). Small steps so the grain never visibly slides. */
@keyframes grain-shift {
  0%   { background-position: 0 0; }
  17%  { background-position: -38px 21px; }
  33%  { background-position: 27px -44px; }
  50%  { background-position: -61px -13px; }
  67%  { background-position: 12px 52px; }
  83%  { background-position: 47px -29px; }
  100% { background-position: 0 0; }
}

/* Menu items entering (spec). Applied with animation-delay: calc(var(--i) * 80ms). */
@keyframes menu-item-in {
  from { opacity: 0; transform: translate3d(0, 4vh, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

/* Doodle draw for touch devices (same values as the hover transition). */
@keyframes doodle-draw {
  from { stroke-dashoffset: 1100; }
  to   { stroke-dashoffset: 0; }
}

/* Skip link reveal is a transition, not a keyframe. */
```

Usage:

```css
.mq-inner { animation: mq-scroll var(--dur-marquee) linear infinite; }
.marquee:hover .mq-inner,
.marquee:focus-within .mq-inner { animation-play-state: paused; }
.paper-grain { animation: grain-shift 1s steps(6) infinite; }
.menu.is-open .menu-link { animation: menu-item-in 500ms var(--ease-expo-out) both; animation-delay: calc(var(--i) * 80ms); }
.badge-wrap.is-drawn .doodle ellipse { animation: doodle-draw var(--dur-doodle) var(--ease-doodle) forwards; }
```

### JS-driven animations

1. **Torn-paper curtain** — 2D canvas, rAF loop, `power3.inOut` progress function `p < 0.5 ? 4p³ : 1 − (−2p + 2)³ / 2`. Edge shape described in Behavior & State.
2. **Shelf lerp** — rAF loop: `current += (target − current) * 0.15`; writes `transform` only when `|target − current| > 0.1`; loop stops when settled and restarts on input.
3. **Hero fit** — not an animation; runs on load, `document.fonts.ready` and resize (debounced 150 ms).
4. **Menu stagger** — CSS animation started by adding `.is-open`; JS sets `--i` on each link.

---

## Behavior & State

### Torn-paper curtain (`Curtain`)

- **Elements:** `#curtain` canvas; `body` classes `is-loading`, `is-transitioning`, `menu-open`.
- **State:** `{ running: false, dir: 'in' | 'out', start: 0, dur: 2000, seed: number }`; an edge profile array `edge[]` of `cols = ceil(width / 6)` offsets regenerated per play.
- **Edge profile:** for each column `i`: `edge[i] = (noise(i * 0.08 + seed) * 0.6 + noise(i * 0.31 + seed * 2) * 0.3 + (rand() − 0.5) * 0.1) * tear`, where `tear = 0.06 × height` and `noise` is a 1D value noise with smoothstep interpolation over a 256-entry random table. This gives a ragged paper tear with large waves and small fibres.
- **Drawing (`in`, ink rises):** `y0 = height × (1 − ease(p) × 1.15)`. Fill ink below the polyline `(i × 6, y0 + edge[i])`. Then stroke the same polyline with `rgba(205, 198, 190, 0.35)` 1.5 px to suggest the torn white fibre edge (spec).
- **Drawing (`out`, ink lifts off upward):** `y0 = height × (1 − ease(p) × 1.15)`; fill ink ABOVE the polyline (from top to edge). At `p = 0` the edge is below the screen (full cover); at `p = 1` it is above (clear).
- **Events:** none of its own; called by `intro`, `Menu`, `inPageLinks`.
- **Pseudo-code:**

```js
play(dir, dur) {
  if (reduced) { this.fill(dir === 'in'); return Promise.resolve(); }
  return new Promise(res => {
    this.seed = Math.random() * 100; this.makeEdge();
    canvas.style.visibility = 'visible';
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      this.draw(dir, ease(p));
      if (p < 1) requestAnimationFrame(step);
      else { if (dir === 'out') this.clear(); res(); }
    };
    requestAnimationFrame(step);
  });
}
```

- **Edge cases:** resize during a play → resize canvas and regenerate the edge, keep `p`; `devicePixelRatio` capped at 2; if `getContext('2d')` returns null, all plays resolve immediately and `#curtain` is hidden (static fallback); a second call while running waits for the first Promise.

### Drag shelf (`Shelf`)

- **Elements:** `.shelf` (viewport), `.shelf-track` (moves), `.item-link`.
- **State:** `target`, `current`, `min` (= `shelf.clientWidth − track.scrollWidth`, ≤ 0), `max = 0`, `dragging`, `startX`, `startTarget`, `moved`.
- **Initial:** `target = current = clamp(-0.62 × innerWidth, min, max)` (observed starting offset), so the shelf opens part-way along.
- **Events:**
  - `pointerdown` on `.shelf` (primary button only): `dragging = true; startX = e.clientX; startTarget = target; moved = 0;` `setPointerCapture`; add `.is-dragging`.
  - `pointermove`: if dragging, `dx = e.clientX − startX; moved = max(moved, |dx|); target = clamp(startTarget + dx × 2.5, min, max)` (observed drag speed 2.5).
  - `pointerup` / `pointercancel`: `dragging = false`; remove `.is-dragging`.
  - `click` on `.item-link` (capture): if `moved > 6`, `preventDefault()`.
  - `wheel` on `.shelf` with `|deltaX| > |deltaY|`: `target = clamp(target − deltaX, min, max)`; `preventDefault()` only in that case so vertical page scroll is never blocked.
  - `keydown` on `.shelf` (focused): ArrowRight → `target −= item width + gap`; ArrowLeft → `+=`; Home → `max`; End → `min`.
  - `focusin` on an `.item-link`: set `target` so that item is fully visible.
  - `resize`: recompute `min`, clamp `target`.
- **Loop:** `current += (target − current) × 0.15` (observed smoothing); `track.style.transform = translate3d(current px, 0, 0)`.
- **Edge cases:** touch uses `touch-action: pan-y`, so vertical swipes scroll the page; horizontal swipes drag. Reduced motion: smoothing factor 1 (instant). No JS: `.shelf` gets `overflow-x: auto` by default and JS sets `overflow: hidden` only after init (progressive enhancement).

### Menu (`Menu`)

- **Elements:** `.burger`, `#menu`, `.menu-link`.
- **State:** `open: boolean`, `lastFocus`.
- **Events:** burger click toggles; `keydown` Escape on `document` closes when open; Tab/Shift+Tab inside the open menu cycle between the burger and the three links (focus trap); menu link click → close with navigation.
- **Pseudo-code:**

```js
async function openMenu() {
  if (busy()) return; lock();
  burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu');
  fadeNav(0);
  await Curtain.play('in', 1200);
  menu.hidden = false; menu.classList.add('is-open'); document.body.classList.add('menu-open');
  Curtain.clear(); links[0].focus(); unlock();
}
```

- **Edge cases:** at ≤991 the curtain still plays for the menu (the original disabled the WebGL curtain on small screens; the 2D stand-in is cheap enough, spec) unless reduced motion; while open, `document.body.style.overflow = 'hidden'`; resize while open keeps it open.

### Hero fit (`fitHero`)

- **Elements:** `.hero-name`.
- **Logic:** set `font-size: 100px`, measure `scrollWidth` with `white-space: nowrap`, compute `size = 100 × (available / measured)` where `available = clientWidth − padding`; clamp to `[0.2 × innerWidth, 0.42 × innerWidth]`; set `style.fontSize` in px and `lineHeight = size × 0.66` px (observed ratio 24/37 ≈ 0.65, rounded to 0.66 (spec)).
- **Edge cases:** runs after fonts load; if fonts fail, the fallback Arial Narrow is measured instead, which still fits.

### In-page links (`inPageLinks`)

- See Timelines. Ignored when `event.defaultPrevented`, modifier keys pressed, or `matchMedia('(max-width: 991px)')` matches.

### Doodle on touch (`observeDoodle`)

- `IntersectionObserver` with `threshold: 0.5` on `.badge-wrap` when `matchMedia('(hover: none)')` matches; on first intersection add `.is-drawn` and disconnect. Without IntersectionObserver: add `.is-drawn` immediately.

### Marquee focus (`marqueeFocus`)

- CSS `:focus-within` handles pausing; JS only sets `tabindex="-1"` on duplicate links (cells 2–4) at init as a guard if the HTML missed it.

---

## Assets

### Inventory (original)

| Asset | Type | Where used | Notes |
| --- | --- | --- | --- |
| Canopee, Domaine Display Condensed, Editorial New | self-hosted web fonts | all type | licensed faces; replaced by Google Fonts (Typography) |
| Paper texture | raster image | multiplied over the page at 0.3 opacity | replaced by an SVG noise data URI |
| Project thumbnails (7 on the shelf, 1 up-next) | raster images with hand-lettered project wordmarks | `.item-frame`, `.next-frame` | replaced by CSS recipes + text wordmarks |
| Portrait | photo cut-out on a muted panel | `.portrait` | replaced by a generated SVG figure |
| Hand-drawn ellipse | inline SVG | badge | geometry re-drawn by the build |
| Long arrow | inline SVG | CTA | re-drawn by the build |
| Stamp | SVG | badge side | replaced by an original circular stamp |
| Question-mark glyph | SVG | testimonial cards | replaced by a serif `?` character |
| Logo / signature | SVG | nav | replaced by a plain-text wordmark with a letter seal |
| Testimonial avatars | small photos | cards | replaced by initials in circles |
| WebGL curtain | OGL shaders + noise | transitions | replaced by a 2D canvas (Behavior & State) |

### Substitution plan for the build

The build MUST NOT hotlink, download, trace or copy any original asset. Everything below is generated in CSS, inline SVG or canvas.

1. **Paper grain** — define once in `:root` (spec):

```css
:root {
  --grain-url: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.11 0 0 0 0 0.11 0 0 0 0 0.10 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
```

   Applied to `.paper-grain` at `opacity: 0.3; mix-blend-mode: multiply`.

2. **Shelf thumbnails** — seven background recipes (spec), each under a centered display wordmark in `--ink`:

| Class | Background | Wordmark text key |
| --- | --- | --- |
| `.item-thumb--1` | `linear-gradient(135deg, #ECE9E6 0 48%, #BEB5AB 48% 100%)` | `shelf.1.title` |
| `.item-thumb--2` | `radial-gradient(circle at 30% 40%, #E2DEDB 0 22%, transparent 23%), #D3CBC2` | `shelf.2.title` |
| `.item-thumb--3` | `repeating-linear-gradient(90deg, #ECE9E6 0 2vw, #E2DEDB 2vw 4vw)` | `shelf.3.title` |
| `.item-thumb--4` | `linear-gradient(180deg, #CDC6BE 0 70%, #C03F13 70% 74%, #CDC6BE 74% 100%)` | `shelf.4.title` |
| `.item-thumb--5` | `conic-gradient(from 90deg at 70% 50%, #BEB5AB 0 25%, #ECE9E6 25% 100%)` | `shelf.5.title` |
| `.item-thumb--6` | `repeating-radial-gradient(circle at 80% 120%, #E2DEDB 0 1vw, #D3CBC2 1vw 2vw)` | `shelf.6.title` |
| `.item-thumb--7` | `linear-gradient(90deg, #ECE9E6 0 33%, #D3CBC2 33% 66%, #BEB5AB 66% 100%)` | `shelf.7.title` |
| `.next-thumb` | `linear-gradient(160deg, #ECE9E6 0 40%, #E2DEDB 40% 80%, #BEB5AB 80% 100%)` | `next.title` |

   Every recipe keeps ink text above 8:1 (lightest #ECE9E6 13.96:1, darkest #BEB5AB 8.35:1). The thin rust band in `--4` sits away from the wordmark's center line.

3. **Portrait** — inline SVG, `viewBox="0 0 300 400"`, `preserveAspectRatio="xMidYMax slice"` (spec): background none (the figure's underlay `--paper-muted` shows), a shoulders path `M40 400 C 50 300, 110 270, 150 270 C 190 270, 250 300, 260 400 Z` filled `#1D1D1B`, a head `ellipse cx="150" cy="190" rx="58" ry="70"` filled `#BEB5AB` with a 2px `#1D1D1B` stroke, and a hair cap `path d="M92 180 C 92 110, 208 110, 208 180 C 190 150, 120 140, 92 180 Z"` filled `#1D1D1B`. No facial features. `role="img"` on the figure with the alt from the Copy deck.

4. **Stamp** — inline SVG `viewBox="0 0 120 120"` (spec): two circles (`r="56"` and `r="44"`, stroke `#1D1D1B`, width 2 and 1, fill none), a `<path id="stampArc" d="M60 60 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"/>` with `<text>` on `<textPath href="#stampArc">` in `--font-display` 11px, letter-spacing 2, text `stamp.text`, and a centered star `<polygon points="60,44 64,56 77,56 66,63 70,76 60,68 50,76 54,63 43,56 56,56" fill="#1D1D1B"/>`.

5. **Doodle ellipse, long arrow, dashed frame** — inline SVG as listed under Iconography.

6. **Avatars** — `.t-avatar` circles with the first letter of the fictional name.

7. **Wordmark** — text `nav.mark` beside a letter seal; never an image.

8. **Curtain** — `<canvas>` drawn by `script.js`; static fallback is no curtain at all (content is always visible without JS).

---

## Motion & Interaction

- **Character:** slow, papery and deliberate on transitions (2 s curtain, power3.inOut), quick and light on hovers (200–400 ms), and continuous only in two places: the marquee and the grain jitter.
- **Scroll:** native. No smooth-scroll library, no scroll hijack, no scroll lock during the intro. `html { scroll-behavior: auto; }` because the curtain handles in-page jumps; under reduced motion and on ≤991 the native jump is used.
- **Scrollbar:** `html { scrollbar-color: var(--thumb) var(--ink); scrollbar-width: thin; }` and `::-webkit-scrollbar { width: 8px; } ::-webkit-scrollbar-track { background: var(--ink); } ::-webkit-scrollbar-thumb { background: var(--thumb); border-radius: var(--r-thumb); }` (thumb color observed).
- **Cursor:** default system cursors; `grab` / `grabbing` on the shelf. No custom cursor.
- **Hover map:** menu titles (tracking + color), shelf thumbs (zoom), CTA (arrow push), badge (ellipse draw), cards (lift), up-next thumb (zoom), marquee (pause), marquee link (rust fill), footer links (underline), nav wordmark (seal tilt), burger (bars spread).
- **Touch equivalents:** shelf drag by swipe; badge ellipse drawn on first view; cards stacked with no hover; marquee keeps running (no hover); links act on tap.
- **Keyboard:** Tab order follows DOM; shelf scrolls by arrow keys when focused and to each focused item; Escape closes the menu; Enter/Space on the burger.
- **Reduced motion** (`@media (prefers-reduced-motion: reduce)`): curtain off (instant), marquee and grain animation `animation: none`, shelf smoothing instant, doodle shown drawn, all transitions `transition-duration: 0.01ms`.

---

## Responsive Behavior

| Breakpoint | Media query | Changes |
| --- | --- | --- |
| Desktop | none (> 991px) | 3-col grid; overlapping cards; curtain on menu and in-page links; desktop type tokens |
| Short desktop | `@media (max-width: 1440px)` | `.menu { height: calc(var(--vh) * 100); }` |
| Tablet | `@media (max-width: 991px)` | 1-col grid; gutter `--sp-m-gutter`; tablet type tokens; shelf items 62vw; cards stacked; stats 2×2; marquee 18vw tall; footer info wraps; in-page links jump without curtain |
| Phone | `@media (max-width: 479px)` | phone type tokens; shelf items 80vw; CTA 22vw tall; menu titles 14vh; drop cap 20vw/17vw |
| Hover-less | `@media (hover: none)` | no hover transforms; doodle drawn on view |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` | see Motion & Interaction |

- **320 px rule:** at 320 × 568 the page MUST NOT scroll horizontally. Guards: `body { overflow-x: clip; }` (spec) plus the hero fit clamp (max 42vw), `white-space: nowrap` only on the hero name and the marquee (both inside `overflow: hidden` boxes), cards `transform: none` below 991, shelf `overflow: hidden`, closing lines at 31vw fit because each closing word is ≤ 6 letters (Anton ≈ 0.45em per letter → ≈ 84vw).
- **Height:** nav and menu sizes use `--vh`, so landscape phones (e.g. 812 × 375) get a 40 px nav and 52 px menu titles; the menu list scrolls (`overflow-y: auto`) if it does not fit.
- **Images:** none raster; all recipes scale with vw.
- **Font loading:** `display=swap`; `fitHero()` reruns after `document.fonts.ready`.

---

## Content & Voice

- **Voice:** first person singular, dry, a little playful; short declaratives; craft vocabulary (paper, sketch, sheet, stack, shelf).
- **Casing:** Title Case for display words; sentence case for paragraphs and quotes; no all-caps transforms.
- **Punctuation habits:** em dash in the marquee, copyright sign glued to the name in the footer, middle dots between social links.
- **Length:** display lines 1–2 words; descriptions one line (≤ 60 characters); quotes ≤ 25 words; lede 40–60 words.
- **Names:** every client, project and person below is fictional. The only real name is the studio wordmark `Miranda` / `Niccolò Miranda`.

### Copy deck for the build

All copy below is original to this spec. Use it verbatim.

| Key | Text |
| --- | --- |
| `skip.label` | Skip to content |
| `nav.place` | Somewhere, EU — 12:00 local |
| `nav.seal` | N |
| `nav.mark` | Miranda |
| `menu.1` | Ind`[e]`x (serif letter in brackets; brackets not rendered) |
| `menu.2` | Sh`[e]`lf |
| `menu.3` | Pr`[o]`file |
| `shelf.hint.title` | Psst |
| `shelf.hint.text` | Drag the shelf sideways, there is more on it. |
| `shelf.tag` | New |
| `shelf.1.title` / `.desc` / `.alt` | Ferro & Fig / Menus and a booking site for a fig-obsessed bistro / Cream and taupe split panel behind the Ferro & Fig wordmark |
| `shelf.2.title` / `.desc` / `.alt` | Atlas Ledger / Annual report that reads like a travel diary / Pale circle on a sand panel behind the Atlas Ledger wordmark |
| `shelf.3.title` / `.desc` / `.alt` | Quiet Harbor / Record label site with a vinyl shelf / Soft vertical stripes behind the Quiet Harbor wordmark |
| `shelf.4.title` / `.desc` / `.alt` | Moth Gallery / Night-only gallery, printed invites to web / Kraft panel with a thin rust band behind the Moth Gallery wordmark |
| `shelf.5.title` / `.desc` / `.alt` | Okra Supply / Seed shop with a planting calendar / Quartered sand and cream panel behind the Okra Supply wordmark |
| `shelf.6.title` / `.desc` / `.alt` | Northlight / Optician launch with a type-led lookbook / Rippled rings behind the Northlight wordmark |
| `shelf.7.title` / `.desc` / `.alt` | Paper Moon / Small press catalogue and shop / Three paper tones in columns behind the Paper Moon wordmark |
| `cta.label` | See the whole shelf |
| `hero.name` | Miranda |
| `hero.l1` | Solo |
| `hero.l2` | Studio |
| `about.title` | About the studio |
| `about.portrait.alt` | Illustrated silhouette of the designer on a pale panel |
| `about.role.1` | Art Dire`[c]`tion |
| `about.role.2` | Interf`[a]`ces |
| `about.role.3` | Creat`[i]`ve Code |
| `about.role.4` | Odd Typ`[e]` Jobs |
| `about.lede` | Every project starts as a stack of paper sketches and ends as a site that still feels made by hand. I work alone, with a small circle of trusted collaborators, for people who care about the details nobody asks for. |
| `badge.word` | Site |
| `badge.tagline` | Built by hand, one sheet at a time. |
| `stamp.text` | HAND MADE · PAPER FIRST · HAND MADE · PAPER FIRST · |
| `voices.title` | Kind words |
| `voices.1` | It felt like working with a printer from another century who also writes code. / Odile Brandt / Founder, Ferro & Fig |
| `voices.2` | Our report finally got read, cover to cover, by people outside finance. / Tomás Reyes / Head of Brand, Atlas Ledger |
| `voices.3` | Calm, precise and stubborn about the right things. / Priya Anand / Curator, Moth Gallery |
| `voices.4` | The shelf idea came from one sketch on a napkin and it stuck. / Jun Park / Producer, Quiet Harbor |
| `next.status.label` | Coming soon to the shelf |
| `next.status.parts` | Com · ing · soon · to · shelf |
| `next.title` | Vellum Type Co. |
| `next.alt` | Layered paper tones behind the Vellum Type Co. wordmark |
| `next.desc` | A type foundry site where every specimen is set on a different paper stock. |
| `next.tip.title` | Tip |
| `next.tip.text` | Open the menu to see the paper curtain. |
| `awards.title` | Recognition |
| `awards.1` | kicker: Jury picks / label: Day Picks / num: 12 |
| `awards.2` | kicker: Peer votes / label: Mentions / num: 27 |
| `awards.3` | kicker: In print / label: Features / num: 9 |
| `awards.4` | kicker: On stage / label: Talks / num: 4 |
| `closing.label` | The detail-driven maker |
| `closing.1` / `.2` / `.3` / `.4` | The / Detail / Driven / Maker (the fourth sits on the ink bar) |
| `footer.mq.text` | Got a project in mind — |
| `footer.mq.link` | Write Me |
| `footer.email` | hello@studio.example (href only) |
| `footer.title` | Miranda©2026 |
| `footer.legal` | Legal notes |
| `footer.social` | Instagram · Behance · Read.cv · Vimeo (all `href="#contact"`) |

Bracketed letters (`[e]`) become `<span class="fs">e</span>`; the brackets are not rendered.

---

## Information Architecture

- **Single page**, anchors only: `#top` (sheet / hero), `#shelf`, `#about`, `#badge`, `#voices`, `#next`, `#awards`, `#contact`.
- **Primary nav:** the menu overlay with three links (`#top` Index, `#shelf` Shelf, `#about` Profile). The wordmark links to `#top`.
- **Secondary:** CTA and shelf items link to `#next`; footer legal link to `#top`; e-mail via `mailto:hello@studio.example`.
- **Heading outline:** `h1` hero name → `h2` About the studio (visually hidden) → `h2` badge word → `h2` Kind words (hidden) → `h2` Recognition (hidden) → `h2` closing headline. Shelf items and the up-next card use no headings (their wordmarks are spans) so the outline stays short (spec).
- **Landmarks:** `nav` (Primary), `header` (Recent projects, inside body so it is a banner landmark), `main`, `footer` (contentinfo).

---

## Accessibility

- **Contrast (computed, WCAG 2.x):** ink on paper 9.98:1; paper on ink 9.98:1; ink on `#D3CBC2` 10.53:1; ink on `#E2DEDB` 12.63:1; ink on `#ECE9E6` 13.96:1; ink on `#BEB5AB` 8.35:1; `#BEB5AB` on ink 8.35:1; `#F2EEEA` on rust 4.59:1 (NEW tag, marquee link hover). Not used for text: rust on paper 3.13:1, rust on ink 3.19:1, `#96B59F` on paper 1.32:1. Shelf descriptions at `opacity: 1` on ink (9.98:1); the hint text at `opacity: 0.8` resolves to about `#AAA49D` on ink — 6.84:1.
- **Focus-visible:** `:focus-visible { outline: 2px solid var(--rust); outline-offset: 4px; }` everywhere (rust ≥ 3:1 against both surfaces, meeting the non-text contrast rule); `:focus:not(:focus-visible) { outline: none; }`.
- **Skip link:** first focusable element, targets `main#top` (`tabindex="-1"`).
- **Landmarks:** see Information Architecture; `aria-label` on `nav` and `header`.
- **Menu:** `aria-expanded` + `aria-controls` on the burger; label switches Open/Close; `hidden` attribute when closed so links leave the tab order; focus moves to the first link on open and back to the burger on close; Tab is trapped between the burger and the links while open; Escape closes.
- **Shelf:** `tabindex="0"`, `role="region"`, `aria-roledescription="carousel"`, labelled; arrow keys, Home, End; each focused item scrolls into view; drag never steals a click shorter than 6 px.
- **Decorative layers:** curtain, grain, doodle, arrow, stamp, glyphs `aria-hidden="true"`. Thumbnails and portrait are `role="img"` with `aria-label`.
- **Display words:** the closing headline is read once from `aria-label` on the `h2`, its four visual spans are `aria-hidden`. The `.fs` serif spans do not split words, so screen readers read whole words.
- **Marquee:** duplicates `aria-hidden` with `tabindex="-1"` links; pauses on hover and focus; stops under reduced motion (WCAG 2.2.2 pause).
- **Reduced motion:** honored as listed in Motion & Interaction.
- **Language:** `<html lang="en">`.
- **Touch targets:** burger, menu links, CTA, footer links ≥ 44 × 44 px at all widths (footer links get `padding-block: 12px` at ≤991).
- **Zoom:** text sizes in vw do not grow with browser zoom; to allow 200 % zoom, body-level roles use `max(<px floor>, <vw>)`: body `max(15px, …)`, item description `max(13px, …)`, quote role `max(12px, …)`, footer `max(12px, …)`, kicker `max(12px, …)`, tag `max(11px, …)` (spec).

---

## Build Specification

### Files

| Path | Content |
| --- | --- |
| `showcase/html/niccolomiranda/index.html` | full markup, ≥ 100 lines |
| `showcase/css/niccolomiranda/style.css` | tokens, layout, components, keyframes, media queries, ≥ 300 lines |
| `showcase/js/niccolomiranda/script.js` | curtain, menu, shelf, fit, observers, ≥ 100 lines |

### Head

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Miranda — Solo Studio</title>
  <meta name="description" content="Sample one-page portfolio built from a design.md specification.">
  <meta name="theme-color" content="#1D1D1B">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif&family=Newsreader:opsz,wght@6..72,300;6..72,500&display=swap">
  <link rel="stylesheet" href="../../css/niccolomiranda/style.css">
</head>
```

The script tag sits at the end of `body`: `<script src="../../js/niccolomiranda/script.js" defer></script>`.

### Test constraints (`tests/run-tests.js`)

- Exactly the three files above exist; HTML starts with `<!DOCTYPE html>` and has a `<title>`.
- HTML references `../../css/niccolomiranda/style.css` and `../../js/niccolomiranda/script.js`.
- CSS contains at least three colors, at least one `@media`, at least one `@keyframes`, and a font reference (the families above).
- HTML contains `<main>` and at least one `<section>` (`#about`, `#voices`, `#awards`).
- `node --check script.js` passes; no `console.error` outside a `catch` block.
- Minimum lengths: HTML 100, CSS 300, JS 100 lines.

### Build order

1. Write `index.html` head and the DOM skeleton from Page Blueprint with all copy from the Copy deck.
2. In `style.css`, paste the `:root` tokens from Design Tokens plus `--grain-url`.
3. Add base rules: reset, `html`/`body` ink background, `.app` paper sheet, type roles as classes, `.fs`, `.visually-hidden`, skip link, scrollbar, focus-visible.
4. Build the nav bar and the hamburger with its states.
5. Build the shelf band: hint, track, items with thumbnail recipes and wordmarks, NEW tags, CTA pill with arrow.
6. Build the paper grid with named areas; hero name, line 1, line 2.
7. Build About: portrait SVG, role lines, drop cap.
8. Build badge with doodle and stamp; the hover draw.
9. Build the testimonial cards with dashed frames, lined paper, glyphs and the overlap offsets.
10. Build up-next card and tip; awards row; closing headline with the ink bar.
11. Build the footer marquee (four cells) and info row; add `@keyframes` and the hover/focus pause.
12. Add the menu overlay styles and the paper grain layer.
13. Add `@media (max-width: 1440px)`, `(max-width: 991px)`, `(max-width: 479px)`, `(hover: none)` and `(prefers-reduced-motion: reduce)` blocks.
14. Write `script.js` in module order (JavaScript & Libraries), starting with `setVh`, `fitHero` and the shelf, then the curtain, intro, menu and in-page links.
15. Check every Acceptance Criteria item at 1440 × 900, 768 × 1024 and 320 × 568; run `node tests/run-tests.js`.

### Do not

- Do not load GSAP, Three.js, OGL, Locomotive Scroll, jQuery or any CDN script; the previous sample build loaded GSAP and Three.js from a CDN.
- Do not use Playfair Display or any font other than Anton, Instrument Serif and Newsreader.
- Do not use real client or project names from the original shelf or from the previous build; use the fictional names in the Copy deck.
- Do not name a real city or street in the nav or footer; use `nav.place`.
- Do not animate the award numbers (no count-up from 0); they are static text.
- Do not color any headline letter rust, and do not add an exclamation mark after a role word; rust is only for the NEW tag, the active-menu bar, the marquee link hover and the focus ring.
- Do not center the hero name; it is left-aligned and fitted to the content width.
- Do not add a tagline, credit line or extra text under the menu titles.
- Do not use `hello@example.com`; the only e-mail is `hello@studio.example`.
- Do not start the shelf at `innerWidth × 0.62 / 2.5`; the start offset is `-0.62 × innerWidth`, clamped to the track bounds.
- Do not lock scrolling during the intro, and do not hide the nav on scroll.
- Do not add a rotate-your-device blocker.
- Do not draw or trace the original logo, portrait, stamp or hand-lettered wordmarks.
- Do not use lowercase hex values or colors outside the token list.
- Do not set paper text on rust (3.13:1); use `--paper-hi`.

---

## Acceptance Criteria

### Visual

- [ ] The page background behind the sheet is `#1D1D1B` and the sheet, nav and footer are `#CDC6BE`.
- [ ] A grain texture covers the whole viewport at 30 % opacity with multiply blending and does not block clicks.
- [ ] The hero name is set in Anton, left-aligned, and spans the content width within ±2 % at 1440 px.
- [ ] Each role line contains exactly one letter in Instrument Serif.
- [ ] The badge word is paper on an ink bar, and an ink ellipse draws around it on hover in about 600 ms.
- [ ] Four testimonial cards overlap at desktop widths with offsets of -22vw, -43vw and -65vw, each with a 2.5px ink border, 0.8vw radius, lined paper and a large serif question mark.
- [ ] The NEW tags are rust with `#F2EEEA` text and 0.2vw radius.
- [ ] The closing headline shows four stacked words and the last one sits on a full-width ink bar.
- [ ] Rust appears nowhere except NEW tags, the active-menu bar, the marquee link hover and focus rings.
- [ ] All hex values in `style.css` are uppercase and come from the token list.

### Structure

- [ ] The DOM order is skip link, curtain, grain, nav, menu, shelf header, main, footer.
- [ ] `main` uses a 3-column grid with the named areas listed in Layout & Grid at widths above 991 px.
- [ ] There is exactly one `h1` (the hero name).
- [ ] The shelf contains seven items, and items 1, 3 and 6 carry a NEW tag.
- [ ] The marquee has four identical cells, and cells 2–4 are `aria-hidden`.
- [ ] All copy matches the Copy deck and no real client, project, city or e-mail appears.
- [ ] No external script is loaded, and the only external stylesheet is Google Fonts.

### Behavior

- [ ] On load an ink sheet with a torn edge lifts off the page over about 2 s, and the page is scrollable during it.
- [ ] Clicking the burger covers the screen with the curtain, then shows the menu on ink with three titles; the burger becomes a cross.
- [ ] Hovering a menu title widens its tracking from -0.09em to -0.03em and changes its color to `#BEB5AB` in 300 ms.
- [ ] Escape closes the menu and returns focus to the burger.
- [ ] Dragging the shelf moves it about 2.5 × the pointer distance with smoothing and stops at both ends.
- [ ] A drag longer than 6 px does not follow the item link; a short click does.
- [ ] The shelf opens part-way along (offset of -0.62 × viewport width, clamped).
- [ ] The marquee loops seamlessly every 4 s and pauses on hover and on keyboard focus.
- [ ] Desktop in-page links run the curtain in, jump and run it out; at 991 px and below they jump without a curtain.
- [ ] Award numbers are static (no count-up).

### Responsive

- [ ] At 320 × 568 there is no horizontal scrollbar.
- [ ] At 991 px and below the grid is one column, and the cards stack without overlap.
- [ ] At 479 px and below body text is at least 15 px and the drop cap uses 20vw.
- [ ] On touch devices the badge ellipse is drawn when the badge enters the viewport.
- [ ] Menu titles fit the viewport height in landscape phones (scrolling the list if needed).

### Accessibility

- [ ] The skip link appears on first Tab and moves focus to `main`.
- [ ] Every interactive element shows a 2px rust focus outline on keyboard focus.
- [ ] The burger exposes `aria-expanded` and `aria-controls="menu"`, and focus is trapped in the open menu.
- [ ] The shelf is focusable and scrolls with ArrowLeft, ArrowRight, Home and End.
- [ ] With `prefers-reduced-motion: reduce` there is no curtain, no marquee movement and no grain animation.
- [ ] All decorative SVGs and canvases have `aria-hidden="true"`, and thumbnails and the portrait have accessible names.
- [ ] Text contrast is at least 4.5:1 everywhere (NEW tag 4.59:1, all ink/paper pairs ≥ 8:1).

---

## Sources

- `websites/niccolomiranda/design.md` v1 — the primary source of every value not marked (spec). v1 was compiled from the source dump `tools/tmp/niccolomiranda/` (gitignored, not present in this checkout).
- Previous sample build `showcase/html/niccolomiranda/index.html`, `showcase/css/niccolomiranda/style.css`, `showcase/js/niccolomiranda/script.js` — read only to find drift; every drift item became a Do-not rule.
- Repo-root screenshots `miranda-hero.png`, `miranda-menu.png`, `miranda-v2-hero.png`, `miranda-v2-stats.png`, `miranda-v2-artisan.png`, `miranda-v2-footer.png` — these show earlier sample builds, not the original site, so no visual value in this file was taken from them.
- `tests/run-tests.js` — build constraints.
- `template/design.md` — section format.
- Contrast ratios computed with the WCAG 2.x relative-luminance formula.
- The original site (https://niccolomiranda.com) was not reachable while writing v2.

---

## Changelog

- **v2 — 2026-12-18 (design.md-gen v2):** rewrote to the v2 template. Added full `:root` tokens with tablet and phone sets, Google Fonts substitutes with exact link, Page Blueprint with DOM skeleton, component state tables, keyframes, JS timelines, Behavior & State pseudo-code, 2D-canvas stand-in for the WebGL curtain, Assets substitution plan, original Copy deck with fictional names, computed contrast ratios, Build Specification and 39 acceptance checks. Resolved contradictions: hero name color (ink on paper), award label size (5vw), marquee loop distance (-25 % of four cells instead of the observed jumpy -30 %). Added `--paper-hi` for text on rust. Marked every decision not recorded in v1 as (spec).
- **v1:** first observed specification from the source dump.
