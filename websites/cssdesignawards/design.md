# CSS Design Awards — design.md

> A structured design specification of **https://www.cssdesignawards.com/**,
> written so a human or agent can reconstruct its look-and-feel without
> seeing the original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/cssdesignawards/` (gitignored)
> **Build target:** `showcase/html/cssdesignawards/index.html`, `showcase/css/cssdesignawards/style.css`, `showcase/js/cssdesignawards/script.js`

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

CSS Design Awards is a long-running curated gallery that names one "website of the day" each weekday and lists the latest nominees and past winners on its homepage. The design is a quiet editorial frame around other people's work: a warm alabaster page `#F1EFE9`, near-black `#282828` type in a single family (Open Sans) set mostly in heavy uppercase with very wide em-based letter-spacing, and one soft lavender accent `#D4C6E6` that appears as a highlighter bar behind call-to-action labels. The top of the page is a magazine-like spread: a spaced-out date strap, a large shadowed screenshot of the winning site, a circular badge, title and maker credit, and an ivory "score shelf" with judge avatars, three circular score rings and a judges' average. Below it, two centered headings introduce a three-column grid of site cards whose dark overlay reveals meta and a call to action on hover. Motion is minimal and CSS-only: fades, a rising underline, a tooltip lift and a slow sponsor cross-fade.

**Category:** Gallery / awards index
**Primary surface observed:** Homepage (`/`) only
**Tone:** editorial, restrained, warm, low-saturation; the featured screenshots carry all the color
**Framework detected (if any):** none — server-rendered HTML with hand-written CSS, jQuery and a custom-forms plugin; no SPA framework, no animation library, no WebGL

### Signature traits (must survive any rebuild)

1. Warm alabaster page `--bg-base` `#F1EFE9` with near-black `--ink` `#282828` text; no pure white surfaces and no dark mode.
2. One family, Open Sans, with hierarchy from weight (400–800), uppercase and em-based tracking up to `0.4em` (`.cust-btn`, `.home-wotd__date`, section headings).
3. Lavender highlighter CTA (`.cust-btn::before`): an 80 px `#D4C6E6` block behind the end of the label that shrinks into a 25 %-height underline on hover.
4. Website-of-the-day spread (`.home-wotd`): date strap, 740 px screenshot with a soft 35 px shadow, circular 120 px badge, uppercase title, and an ivory `--bg-score` `#E2DED1` shelf the screenshot overlaps.
5. Score rings (`.vote__circle`): 50 px rings in `#C1BDB3` with an ink arc proportional to the score, a trophy icon inside and a "+" that turns violet `#9F67F7` on hover.
6. Site cards (`.single-project`): 360 px screenshots whose `rgba(40, 40, 40, 0.92)` overlay fades and settles from `scale(1.02)` on hover, uppercase titles with a fade-out edge, and a row of trophy score chips.
7. Fixed header that "erases" content beneath it with a page-colored glow (`box-shadow: 0 0 15px 20px #F1EFE9`) and a 3-second sponsor cross-fade in its center.
8. No keyframe theatre: no scroll reveals, no parallax, no page transitions.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy, fictional site
  names and generated screenshot stand-ins.
- **Is not:** a copy of the original's text, logo, badge, sponsor logos,
  judge photos, featured-site screenshots or code. Those are replaced as
  described in "Assets → Substitution plan for the build". No library
  is loaded.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Page background | `--bg-base` | `#F1EFE9` | body, header bar, card title fade, go-to-top button |
| Panel | `--bg-subtle` | `#E7E5DD` | dark footer variant, filter drawer (not built), modal veil base |
| Score shelf | `--bg-score` | `#E2DED1` | `.home-wotd__scores` |
| Ring base | `--bg-vote` | `#C1BDB3` | `.vote__circle` base, check icon |
| Card overlay | `--bg-overlay` | `rgba(40, 40, 40, 0.92)` | `.single-project__thumbnail__overlay` |
| Modal veil | `--bg-modal` | `rgba(231, 229, 221, 0.95)` | menu and search modals |
| Tooltip | `--bg-tooltip` | `#282828` | judge tooltip |
| Text on tooltip | `--text-on-inverse` | `#F7F5F2` | |
| Text (primary) | `--ink` | `#282828` | all body, nav, titles, CTAs |
| Text (secondary, observed) | `--text-secondary` | `#8D8C8C` | score numbers in the original — fails contrast, see below |
| Text (secondary, build) | `--text-secondary-aa` | `#636262` (spec) | replaces `#8D8C8C` for text: 5.29:1 on base, 4.52:1 on the shelf |
| Text (muted) | `--text-muted` | `#737475` | search input underline (non-text) |
| Placeholder (observed) | `--text-placeholder` | `#BAB9B9` | 1.55:1 on the modal — not used |
| Placeholder (build) | `--text-placeholder-aa` | `#666563` (spec) | 4.62:1 on the modal veil |
| Active filter (observed) | `--text-filter` | `#7B7979` | filter drawer only (not built) |
| Text on overlay | `--text-overlay` | `#E5E0D5` | card overlay meta and CTA |
| Text (alt body) | `--text-alt` | `#3F3D3E` | one-off body variant; used for the WOTD description in the build (spec) |
| Border / fade | `--border-subtle` | `#DCD8CE` | gradient fades, hairline under the menu list (spec) |
| Accent (CTA bar) | `--accent` | `#D4C6E6` | `.cust-btn::before` |
| Accent (hover) | `--accent-hover` | `#9F67F7` | vote "+" hover (graphic only) |
| Focus ring | `--focus` | `#5F4BB6` (spec) | 5.76:1 on base, 4.92:1 on the shelf; a darker step of the lavender family |
| Trophy (active) | `--icon-active` | `#000000` | awarded score chip and ring icon |
| Trophy (inactive) | `--icon-inactive` | `#A19D96` | inactive score chip |
| Social icons | `--icon-social` | `#080808` | footer icons |
| Header glow | `--glow` | `0 0 15px 20px #F1EFE9` | header self-shadow |

Legacy link colors (`#305C99`, `#007BB6`, `#00CDFF`) exist in the stylesheet but are not used on the homepage; the build MUST NOT use them.

- **Usage ratios** (1440×900, top of page): base 70 %, shelf 12 %, screenshot 15 % (all its own colors), ink type 3 %, lavender under 1 %.
- **Pairings (WCAG 2.x, computed for this file):**
  - `#282828` on `#F1EFE9` — 12.82:1.
  - `#282828` on `#E2DED1` — 10.95:1; on `#E7E5DD` — 11.69:1; on `#D4C6E6` — 9.14:1 (CTA text over the bar); on `#C1BDB3` — 7.86:1.
  - `#F7F5F2` on `#282828` — 13.55:1.
  - `#E5E0D5` on the 92 % overlay — 8.77:1 in the worst case (the overlay over a pure white screenshot composites to `#393939`) and about 11.2:1 over dark screenshots.
  - `#8D8C8C` on `#F1EFE9` — 2.92:1, on `#E2DED1` — 2.49:1 → fails; the build uses `#636262` (5.29:1 / 4.52:1).
  - `#737475` on `#F1EFE9` — 4.07:1 (underline, non-text ≥ 3:1).
  - `#9F67F7` on `#F1EFE9` — 3.17:1; on the ring center `#E2DED1` — 2.71:1 → the "+" hover also scales to full size and the ring gains a focus outline, so color is never the only signal.
  - `#A19D96` on `#F1EFE9` — 2.35:1: the inactive trophy is paired with its text label, so state is also given by the label's `aria-label` (Accessibility).
  - `#5F4BB6` focus ring — 5.76:1 on base, 4.92:1 on the shelf, 5.25:1 on the modal veil.
  - v1 listed 13.4, 3.4, 10.7, 4.6 and 3.8:1 for these pairs; those figures were not reproducible and are replaced by the computed values above.
- **Theme switching:** none. A `.dark` footer variant exists but is not used on the homepage.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| WOTD date strap `.home-wotd__date` | `var(--font-sans)` | 700 | `var(--fs-12)` 12px | 1.2em (14.4px) | `0.4em` |
| WOTD title `.home-wotd__title` | `var(--font-sans)` | 800 | `var(--fs-18)` 18px | 1.3em (23.4px) | `0.075em` |
| WOTD maker `.home-wotd__subtitle` | `var(--font-sans)` | 400 | `var(--fs-13)` 13px | 1.2em | `0.075em` |
| WOTD country `.home-wotd__meta` | `var(--font-sans)` | 400 | `var(--fs-12)` 12px | 1.6em | `0.075em` |
| WOTD description `.home-wotd__desc p` | `var(--font-sans)` italic | 500 | `var(--fs-12)` 12px | 1.55em | `0.075em` |
| Section heading `.home-projects h2` | `var(--font-sans)` | 800 | `var(--fs-14)` 14px | 14px | `0.4em` |
| Card title `.single-project__title` | `var(--font-sans)` | 800 | `var(--fs-14)` 14px | 1.3em | `0.065em` |
| Card score chip `.sp__single-score` | `var(--font-sans)` | 600 | `var(--fs-10)` 10px | 10px | `0.075em` |
| Card overlay meta `.single-project__meta` | `var(--font-sans)` | 600 (spec) | `var(--fs-10)` 10px | 10px (spec) | `0.075em` (spec) |
| Card overlay CTA `.sp__view-info` | `var(--font-sans)` | 700 | `var(--fs-14)` 14px | 14px (spec) | `0.4em` |
| Vote category `.vote__cat` | `var(--font-sans)` | 700 | `var(--fs-11)` 11px | 16px | `0.35em` |
| Vote score `.vote__score` | `var(--font-sans)` | 700 | `var(--fs-14)` 14px | 16px | `0.35em` |
| Vote score small | `var(--font-sans)` | 700 | `var(--fs-11)` 11px | 16px | `0.35em` |
| Judges' average `.vote__summary span` | `var(--font-sans)` | 800 | `var(--fs-24)` 24px | 24px | `0.075em` |
| CTA small `.cust-btn` (header) | `var(--font-sans)` | 800 | `var(--fs-12)` 12px | 12px | `0.4em` |
| CTA large `.cust-btn--large` (menu, more) | `var(--font-sans)` | 800 | `var(--fs-16)` 16px | 16px | `0.4em` |
| Menu add-on `.special-button` | `var(--font-sans)` | 500 | `var(--fs-16)` 16px | 16px | `0.4em` |
| Body default | `var(--font-sans)` | 400 | `var(--fs-16)` 16px | 1 | `normal` |
| Body L `.text-l` (promo copy) | `var(--font-sans)` | 400 | `var(--fs-14)` 14px | 21px | `0.075em` |
| Modal close `.modal__close` | `var(--font-sans)` | 400 | `var(--fs-30)` 30px (search 40px) | 60px (search 1em) | `normal` |
| Search input | `var(--font-sans)` | 400 | `var(--fs-30)` 30px | `normal` | `0.075em` |
| Footer text | `var(--font-sans)` | 700 | `var(--fs-14)` 14px | 14px | `normal` (spec `0.075em` on the tagline cell) |
| Judge tooltip name | `var(--font-sans)` | 800 | `var(--fs-13)` 13px | 13px | `normal` |
| Judge tooltip role | `var(--font-sans)` | 600 | `var(--fs-9)` 9px | 9px | `normal` |
| Judge tooltip scores | `var(--font-sans)` | 600 | `var(--fs-11)` 11px | 11px | `normal` |
| Wordmark `.header__site-logo` | `var(--font-sans)` | 800 | `var(--fs-16)` 16px (spec) | 1 | `0.075em` (spec) |
| Sponsor slide wordmark `.slide-mark` | `var(--font-sans)` | 800 | `var(--fs-12)` 12px (spec) | 1 | `0.4em` (spec) |

Notes:

- `text-transform: uppercase` on: date strap, WOTD title, WOTD country, section headings, card titles, card overlay meta and CTA, vote categories, CTAs (`.cust-btn`, `.special-button`), score chips, footer tagline. Copy in the deck is written in sentence case and transformed by CSS.
- Italic only in the WOTD description (`<em>`).
- `body { line-height: 1; -webkit-font-smoothing: antialiased; }` (observed); `*, ::before, ::after { box-sizing: border-box; }` (observed).
- Em-based tracking scales with size: 12px CTA → 4.8px, 16px CTA → 6.4px. Uppercase labels with `0.4em` tracking have a trailing space after the last letter; the CTA's right padding absorbs it.
- `font-weight: 500` is used in two roles, but the original stylesheet requested only 400/600/700/800, so browsers rendered 400 there. The build loads 500 so the intended weight shows (spec).
- Text below 12px (9–11px tooltip, chips, vote labels) is observed; the build keeps it but never below 9px.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Open Sans (Google Fonts, 400/400i/600/700/800) | Open Sans (same) | 400, 500, 600, 700, 800; italic 400, 500 | `"Open Sans", "Helvetica Neue", Arial, sans-serif` | Same family; no substitution needed. 500 is added so the two 500-weight roles render as designed. |

Exact `<link>` tags the build MUST use:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap">
```

### Spacing & radius

- **Base unit:** none declared; raw px. Most frequent values: 20px, 30px, 5px, 15px, 8px, 60px (observed counts 21/14/11/9/6/6). The build uses the token scale below.
- **Scale** (token: value — where used):
  - `--sp-3: 3px` — search input padding-block, tooltip arrow offset.
  - `--sp-5: 5px` — CTA padding-block, CTA bar bottom offset.
  - `--sp-8: 8px` — chip gaps.
  - `--sp-10: 10px` — CTA arrow gap, card score-chip gap.
  - `--sp-12: 12px` — tooltip padding-inline, tooltip offset.
  - `--sp-15: 15px` — tooltip padding-block.
  - `--sp-20: 20px` — container padding, go-to-top right offset.
  - `--sp-24: 24px` — CTA right padding (small).
  - `--sp-25: 25px` — card overlay inset, monogram bottom margin.
  - `--sp-27: 27px` — card thumbnail bottom margin.
  - `--sp-30: 30px` — CTA right padding (large), menu list gap (spec).
  - `--sp-34: 34px` — score shelf top padding.
  - `--sp-35: 35px` — footer padding-block.
  - `--sp-40: 40px` — section margins (spec use).
  - `--sp-43: 43px` / `--sp-54: 54px` / `--sp-70: 70px` — score shelf bottom padding (top / bottom / sides).
  - `--sp-60: 60px` — WOTD padding-top and margin-bottom, projects list side padding, gallery margin-bottom.
  - `--sp-65: 65px` — card row gap (tablet, spec).
  - `--sp-76: 76px` — promo margin-top.
  - `--sp-102: 102px` — card row gap (desktop).
- **Section padding:** `.home-wotd` `padding-top: 60px; margin-bottom: 60px`; `.home-projects` `margin-bottom: 60px` (spec reuse); `.promo-sect` `margin-top: 76px; margin-bottom: 60px`; modal content `padding: 19vh 20px 60px`.
- **Radii:** `--r-round: 50%` (rings, avatars, badge, summary ring), `--r-chip: 25px` (search submit area, drawer chips; not used by the build), `--r-tooltip: 3px`, `--r-pill: 41px` (menu add-on submit container), `--r-5: 5px` (one-off; build uses it on the promo banner (spec)).
- **Shadows:**
  - `--shadow-shot: 10px 15px 35px -5px rgba(0, 0, 0, 0.25)` — WOTD screenshot; collapses to `none` on hover (0.2s ease-in-out).
  - `--shadow-tooltip: 0 3px 13px 0 rgba(9, 10, 10, 0.35)`.
  - `--glow: 0 0 15px 20px #F1EFE9` — fixed header.
  - `0 3px 15px rgba(0, 0, 0, 0.35)` — legacy, not used.
- **Borders / hairlines:** vote bar `0.08em solid var(--ink)`; ring inner ivory ring `0.08em`; search input `border-bottom: 1px solid var(--text-muted)`; hamburger stripes 2px ink; no card borders.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-thumb` | 1 | WOTD screenshot over the shelf (observed) |
| `--z-overlay-link` | 2 | card full-size link (observed) |
| `--z-overlay-icon` | 3 | card source-link icon (observed) |
| `--z-header` | 10 | fixed header (observed) |
| `--z-top-btn` | 10 | go-to-top wrapper (observed) |
| `--z-tooltip` | 20 (spec) | judge tooltip above neighbours |
| `--z-modal` | 100 (spec) | menu and search modals |
| `--z-skip` | 200 (spec) | skip link |

### Iconography

- **Style:** flat, single-color, small; each icon a standalone file in the original. The build draws its own icons as an inline SVG `<symbol>` sprite with `fill`/`stroke="currentColor"` (spec).
- **Library:** none.
- **Sizes:** 12–22px inline; 45px go-to-top; 120px badge.

| Icon | Symbol id | viewBox | Rendered size | Color | Use | Build markup (spec) |
| --- | --- | --- | --- | --- | --- | --- |
| Search | `ico-search` | `0 0 18 18` | 18×18 | `--ink` | search trigger | `<circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11.6 11.6 L16.5 16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>` |
| External link | `ico-link` | `0 0 20 20` | 20×20 | `#E5E0D5` | card overlay source link | `<path d="M8 4H4v12h12v-4 M11 3h6v6 M17 3l-8 8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>` |
| Arrow right | `ico-arrow` | `0 0 23 8` | 22×6 (CTA), 22×10 (overlay) | `currentColor` | CTA suffix, overlay CTA | `<path d="M0 4h21 M18 1l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.2"/>` |
| Arrow box | `ico-top` | `0 0 44 44` | 45×45 | `#000000` stroke | go to top | `<rect x="0.5" y="0.5" width="43" height="43" fill="none" stroke="currentColor"/><path d="M22 30V14 M16 20l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.2"/>` |
| Trophy | `ico-trophy` | `0 0 17 15` | 12×11 chips, 17×15 rings | `#000000` / `#A19D96` | score chips, rings | `<path d="M4 1h9v2h3v2c0 2-1.5 3.4-3.4 3.6A4.6 4.6 0 0 1 9.5 11v1.5H12V14H5v-1.5h2.5V11A4.6 4.6 0 0 1 4.4 8.6C2.5 8.4 1 7 1 5V3h3V1z"/>` |
| Check | `ico-check` | `0 0 24 24` | fills the ring center | `#C1BDB3` on ink | voted ring | `<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` |
| Social 1–4 | `ico-soc-1..4` | `0 0 20 20` | 20×20 | `#080808` | footer | four generic glyphs: a circle with a dot (`<circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="2.5"/>`), a rounded square with a play triangle, two overlapping squares, a speech bubble — never third-party brand logos |

- **Icon hover (social):** the visible icon scales to `1.5` and fades to `0` over 0.3s ease, revealing an identical icon underneath (observed effect; the build stacks two copies of the SVG).

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --bg-base: #F1EFE9;
  --bg-subtle: #E7E5DD;
  --bg-score: #E2DED1;
  --bg-vote: #C1BDB3;
  --bg-overlay: rgba(40, 40, 40, 0.92);
  --bg-modal: rgba(231, 229, 221, 0.95);
  --bg-tooltip: #282828;
  --text-on-inverse: #F7F5F2;
  --ink: #282828;
  --text-secondary: #8D8C8C;          /* observed; not used for text */
  --text-secondary-aa: #636262;
  --text-muted: #737475;
  --text-placeholder: #BAB9B9;        /* observed; not used */
  --text-placeholder-aa: #666563;
  --text-filter: #7B7979;             /* observed; filters not built */
  --text-overlay: #E5E0D5;
  --text-alt: #3F3D3E;
  --border-subtle: #DCD8CE;
  --accent: #D4C6E6;
  --accent-hover: #9F67F7;
  --focus: #5F4BB6;
  --icon-active: #000000;
  --icon-inactive: #A19D96;
  --icon-social: #080808;

  /* ---------- type ---------- */
  --font-sans: "Open Sans", "Helvetica Neue", Arial, sans-serif;
  --fs-9: 9px;
  --fs-10: 10px;
  --fs-11: 11px;
  --fs-12: 12px;
  --fs-13: 13px;
  --fs-14: 14px;
  --fs-16: 16px;
  --fs-18: 18px;
  --fs-24: 24px;
  --fs-30: 30px;
  --fs-40: 40px;
  --tr-wide: 0.4em;
  --tr-vote: 0.35em;
  --tr-base: 0.075em;
  --tr-card: 0.065em;

  /* ---------- space ---------- */
  --sp-3: 3px;
  --sp-5: 5px;
  --sp-8: 8px;
  --sp-10: 10px;
  --sp-12: 12px;
  --sp-15: 15px;
  --sp-20: 20px;
  --sp-24: 24px;
  --sp-25: 25px;
  --sp-27: 27px;
  --sp-30: 30px;
  --sp-34: 34px;
  --sp-35: 35px;
  --sp-40: 40px;
  --sp-43: 43px;
  --sp-54: 54px;
  --sp-60: 60px;
  --sp-65: 65px;
  --sp-70: 70px;
  --sp-76: 76px;
  --sp-102: 102px;

  /* ---------- layout ---------- */
  --container: 1280px;
  --gutter: 20px;
  --header-h: 109px;
  --footer-h: 93px;
  --footer-h-m: 122px;
  --wotd-indent: 10.37%;
  --wotd-thumb-w: 66.582%;
  --wotd-side-w: 33.418%;
  --wotd-side-pad: 6.9%;
  --wotd-scores-w: 77.379%;
  --card-w: 360px;
  --card-ratio: 4 / 3;               /* spec */
  --shot-ratio: 740 / 552;           /* spec, from the 740px width and ~1.34 ratio */
  --list-pad: 60px;
  --ring: 50px;
  --monogram: 120px;
  --slider-w: 150px;
  --slider-h: 75px;
  --avatar: 40px;
  --cta-bar-w: 80px;
  --cta-bar-w-hover: 90px;

  /* ---------- radius & shadow ---------- */
  --r-round: 50%;
  --r-chip: 25px;
  --r-tooltip: 3px;
  --r-pill: 41px;
  --r-5: 5px;
  --shadow-shot: 10px 15px 35px -5px rgba(0, 0, 0, 0.25);
  --shadow-tooltip: 0 3px 13px 0 rgba(9, 10, 10, 0.35);
  --glow: 0 0 15px 20px #F1EFE9;
  --focus-ring: 2px solid var(--focus);

  /* ---------- motion ---------- */
  --dur-micro: 0.2s;
  --dur-small: 0.3s;
  --dur-medium: 0.4s;
  --dur-slide: 1s;
  --slide-interval: 3000ms;
  --modal-close-delay: 250ms;
  --modal-content-delay: 150ms;
  --scroll-restore-delay: 550ms;
  --ease: ease;
  --ease-io: ease-in-out;

  /* ---------- layers ---------- */
  --z-thumb: 1;
  --z-overlay-link: 2;
  --z-overlay-icon: 3;
  --z-header: 10;
  --z-top-btn: 10;
  --z-tooltip: 20;
  --z-modal: 100;
  --z-skip: 200;
}

/* Breakpoints (desktop-first, as observed):
   @media (max-width: 1399px)  container fluid; go-to-top hidden
   @media (max-width: 1279px)  cards drop list padding (spec mapping)
   @media (max-width: 767px)   2-column cards, WOTD stacks, header compact (spec mapping)
   @media (max-width: 600px)   1-column cards (spec; observed rule is (max-width:600px) and (min-width:440px))
   @media (max-width: 415px)   menu links 12px, compact logo
   Also: (hover: none), (prefers-reduced-motion: reduce). */
```

---

## Layout & Grid

- **Max content width:** `.container { width: 1280px; margin: 0 auto; padding: 0 20px; }` (observed); at `(max-width: 1399px)` `width: 100%` (observed).
- **Page frame:** fixed header (109px) + `#page` with `padding-top: var(--header-h)` (JS measures the header) and `padding-bottom: var(--footer-h)`, `min-height: 100vh`; the footer is `position: absolute; bottom: 0` inside `body { position: relative; }` (observed).
- **WOTD spread geometry at 1280** (content width 1240; `.home-wotd__wrapper { padding-left: 10.37% }` → 128.6px, leaving 1111px):

| Box | Rule | Width at 1280 |
| --- | --- | --- |
| Thumbnail column | `width: 66.582%` | 740px (matches the screenshot's 740px width) |
| Side column | `width: 33.418%; padding-left: 6.9%` | 371px (content 294px) |
| Score shelf | `width: 77.379%; margin-left: auto` | 860px, starting 251px from the wrapper's left |
| Overlap | thumbnail `margin-bottom: -<shelf top height>px` (JS) | screenshot covers the shelf's left 489px for the height of the shelf's top band |

- **Resolved v1 contradiction:** v1 says the screenshot "bleeds up under" the shelf but also gives the thumbnail `z-index: 1`. With `z-index: 1` the screenshot paints over the shelf, which also matches the hover effect (the shadow collapses so the shot sits flat on the shelf). This spec keeps the screenshot on top. Because the screenshot then hides the left 489px of the shelf's top band, the band's content (description and judges) MUST start to the right of the screenshot: `.home-wotd__scores__top { padding-left: calc(var(--overlap) + 40px); }` with `--overlap` set by the same JS measurement (spec).
- **Cards grid:** `.projects__list { display: flex; flex-flow: row wrap; justify-content: space-between; padding: 0 var(--list-pad); }`; cards `width: var(--card-w)`; at 1280 the 1120px list holds three 360px cards with 20px gaps. Row gap `margin-bottom: var(--sp-102)` on each card (observed 102px; 65px is also observed and used at ≤767 (spec)).
- **Breakpoints** (desktop-first max-width, as observed; mapping of behaviours partly spec):

| Name | Media query | Changes |
| --- | --- | --- |
| xl | none (≥ 1400px) | container 1280px; three cards per row; go-to-top shown |
| lg | `@media (max-width: 1399px)` | container `width: 100%`; go-to-top hidden (observed) |
| md | `@media (max-width: 1279px)` | list padding `0`; cards `width: calc(33.333% - 20px)` (spec) |
| tablet | `@media (max-width: 767px)` | header slider hidden, header height 80px (spec); WOTD stacks (spec); cards `width: calc(50% - 10px)`, row gap 65px (spec); footer height 122px, cells stack, tagline hidden (observed `.mobile-hidden`) |
| phone | `@media (max-width: 600px)` | cards `width: 100%` (spec; the observed rule was `(max-width:600px) and (min-width:440px)`) |
| xs | `@media (max-width: 415px)` | menu links 12px (observed); wordmark 14px (spec); modal close 24px (spec) |

  Other observed queries — `(max-width:639px) and (min-width:601px)`, `(max-width:600px) and (min-width:440px)` — only reset padding on the judges page and are not needed for the homepage.
- **Vertical rhythm:** section spacing by margins (60px / 76px), not dividers.

Page flow, top to bottom: `.skip-link` → `header.main` (fixed) → `#page` (`main`) containing `section.home-wotd` → `section.home-projects#nominees` → `section.home-projects#winners` → `div.promo-sect` → `footer.main` (absolute) → `.smsc-button-wrapper` (go to top) → `.modal#modal-menu` and `.modal#modal-search` (fixed, hidden).

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Box:** `position: fixed; top: 8px; left: 8px; z-index: var(--z-skip); transform: translateY(-200%); background: var(--ink); color: var(--bg-base); padding: 10px 14px; font: 700 12px/1 var(--font-sans); letter-spacing: var(--tr-wide); text-transform: uppercase;` `:focus-visible` → `transform: none`.
- **Contents:** `<a class="skip-link" href="#page">` text `skip.label`.

### 1. Header (`header.main`)

- **Purpose:** wordmark, sponsor slot, menu/search/submit.
- **Box:** `<header class="main">` → `<div class="header__main-wrapper">` `position: fixed; top: 0; left: 0; width: 100%; z-index: var(--z-header); background: var(--bg-base); box-shadow: var(--glow);` → `.container.header__inner` `height: var(--header-h); display: flex; align-items: center; justify-content: space-between;` (height (spec) to the observed ≈109px total).
- **Contents (3 flex cells):**
  1. `<a class="header__site-logo" href="#page">` — plain-text wordmark `brand.wordmark`, Wordmark role, `--ink`. No image, no monogram.
  2. `<div class="header__fade-slider" aria-label="Sponsors" role="region">` `position: relative; width: var(--slider-w); height: var(--slider-h);` with three `<a class="header__fade-slider__slide">` each `position: absolute; top: 50%; left: 50%; transform: translate3d(-50%, -50%, 0); visibility: hidden; opacity: 0; transition: all var(--dur-slide) var(--ease);` — `.active` → `visibility: visible; opacity: 1`. Each slide holds a `<span class="slide-mark">` with text `sponsor.N` (Sponsor slide role) in a generated sponsor tile (Substitution plan). Slides 2 and 3 have `tabindex="-1"` while hidden (JS toggles).
  3. `<div class="header__side-elements">` `display: flex; align-items: center; gap: 30px (spec)`: `<button class="menu-hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="modal-menu" data-modal-open="menu">`, `<button class="search-trigger" aria-label="Open search" aria-expanded="false" aria-controls="modal-search" data-modal-open="search">` with `ico-search`, `<a class="cust-btn" href="#footer">` text `header.cta`.
- **Motion:** sponsor cross-fade every 3 s (Behavior & State).
- **Responsive:** ≤767 header inner height 80px (spec) and the slider `display: none`; ≤415 wordmark 14px.

### 2. Menu modal (`#modal-menu`)

- **Box:** `<div class="modal header-modal-menu" id="modal-menu" role="dialog" aria-modal="true" aria-label="Menu">` `position: fixed; inset: 0; width: 100%; height: 100vh; z-index: var(--z-modal); background: var(--bg-modal); overflow: hidden; visibility: hidden; opacity: 0; transition: visibility var(--dur-small) var(--ease-io), opacity var(--dur-small) var(--ease-io); transition-delay: var(--modal-close-delay);` `.active` → `visibility: visible; opacity: 1; transition-delay: 0s`.
- **Content:** `.modal__content` `display: flex; flex-direction: column; align-items: center; padding: 19vh 20px 60px; opacity: 0; transform: translate3d(0, 5px, 0);` and when the modal is active the `modal-rise` keyframe plays (400ms ease-in-out, 150ms delay) (Animations).
  - `<button class="modal__close" aria-label="Close menu">` text `×` — 30px/60px, `transform: scaleY(0.7)`, `position: absolute; left: 50%; margin-left: -30px; top: 74px; width: 60px; height: 60px; background: none; border: 0; color: var(--ink)` (observed geometry).
  - `<ul class="header__main-menu__list">` `display: flex; flex-direction: column; align-items: center; gap: 30px (spec)` with eight `<li><a class="cust-btn cust-btn--large">` (`menu.1..8`).
  - `<ul class="header__main-menu__add-on">` `margin-top: 50px; padding-top: 30px; border-top: 1px solid var(--border-subtle); display: flex; gap: 40px` (spec) with two `<a class="special-button">` (`menu.addon.1..2`).
- **Responsive:** ≤415 menu links 12px (observed); gap 20px (spec).

### 3. Search modal (`#modal-search`)

- **Box:** same modal shell, `aria-label="Search"`.
- **Content:** `<form class="header-modal-search" role="search" action="#page">` `display: flex; align-items: flex-end; gap: 20px; width: 100%; max-width: 433px` → `<label class="visually-hidden" for="q">` (`search.label`), `<input type="search" id="q" name="q" placeholder="{search.placeholder}" autocomplete="off">` `flex: 1; max-width: 373px; border: 0; border-bottom: 1px solid var(--text-muted); background: transparent; padding: 3px 0; font: 400 30px var(--font-sans); letter-spacing: var(--tr-base); color: var(--ink);` placeholder color `--text-placeholder-aa`; `<button class="modal__close modal__close--search" type="button" aria-label="Close search">` text `×` at 40px/1em, static position (spec).
- **Behavior:** focus moves to the input on open (observed autofocus); submit is prevented and shows `search.empty` below the input (spec; no search backend).

### 4. Website of the day (`section.home-wotd`)

- **Purpose:** the featured winner spread.
- **Box:** `<section class="home-wotd" aria-labelledby="wotd-date">` `padding-top: var(--sp-60); margin-bottom: var(--sp-60);` → `.container` → `.home-wotd__wrapper` `padding-left: var(--wotd-indent)`.
- **Contents:**
  1. `<h1 class="home-wotd__date" id="wotd-date">` text `wotd.date`, date-strap role, `margin-bottom: 1.5em`.
  2. `.home-wotd__middle` `display: flex; align-items: flex-start;`
     - `<figure class="home-wotd__thumbnail">` `width: var(--wotd-thumb-w); position: relative; z-index: var(--z-thumb); margin: 0; margin-bottom: calc(-1 * var(--shelf-top-h, 176px));` (176px is the observed default; JS overwrites) → `<a href="#winners" class="wotd-link">` `display: block; position: relative;` → `<div class="shot shot--hero" role="img" aria-label="{wotd.alt}">` (`aspect-ratio: var(--shot-ratio); box-shadow: var(--shadow-shot); transition: box-shadow var(--dur-micro) var(--ease-io)`) + `::after` wash `position: absolute; inset: 0; background: #000000; opacity: 0; transition: opacity var(--dur-micro) var(--ease-io)`.
     - `<div class="home-wotd__side">` `width: var(--wotd-side-w); padding-left: var(--wotd-side-pad);`: `<svg class="home-wotd__monogram">` 120px (`margin: 0 0 25px 14px`, Substitution plan), `<h2 class="home-wotd__title">` text `wotd.title` (with overflow fade, see Card title), `<p class="home-wotd__subtitle">` text `wotd.by` + `<a href="#winners">` `wotd.maker`, `<p class="home-wotd__meta">` text `wotd.country`.
  3. `<div class="home-wotd__scores">` `width: var(--wotd-scores-w); margin-left: auto; background: var(--bg-score);`
     - `.home-wotd__scores__top` `display: flex; flex-direction: column; align-items: flex-start; gap: 20px (spec); padding: var(--sp-34) var(--sp-70) 30px calc(var(--overlap, 489px) + 40px);` → `<div class="home-wotd__desc"><p><em>` text `wotd.desc` (`max-width: 300px`, `--text-alt`), then `<ul class="home-wotd__judges" aria-label="Judges">` (`display: flex; gap: 8px`) with six `<li><figure class="single-judge" tabindex="0">` (Components → Judge avatar).
     - `<ul class="home-wotd__scores__bottom">` `display: flex; justify-content: space-between; align-items: flex-start; padding: var(--sp-43) var(--sp-70) var(--sp-54);` with three `li.vote__item` and one `li.vote__summary-item` (Components → Score ring, Judges' average).
- **Decoration:** screenshot shadow; shelf flat color.
- **Motion:** hover on the screenshot: shadow → `none`, wash → `opacity: 0.1` (0.2s ease-in-out).
- **Responsive:** ≤767 (spec): wrapper padding-left 0; middle `flex-direction: column`; thumbnail `width: 100%; margin-bottom: 0`; side `width: 100%; padding: 25px 0 30px; display: grid; grid-template-columns: 90px 1fr; column-gap: 20px; align-items: center` with the monogram at 90px in column 1 spanning three rows; shelf `width: 100%`; shelf top `padding: 30px 20px 10px`; shelf bottom `padding: 30px 20px 40px; flex-wrap: wrap; row-gap: 30px` with each item `flex: 0 0 50%`.

### 5. Shortlist (`section.home-projects#nominees`)

- **Box:** `<section class="home-projects" id="nominees" aria-labelledby="nominees-h">` `margin-bottom: var(--sp-60)` → `.container`.
- **Contents:**
  1. `<h2 id="nominees-h" class="projects-head">` `text-align: center; margin-bottom: 60px (spec)` → `<a class="cust-btn cust-btn--arrow" href="#nominees">` text `nominees.heading` + `<svg class="cta-arrow"><use href="#ico-arrow"/></svg>` (section-heading role: 14px / 800 / 0.4em).
  2. `<div class="projects__list">` with three `<article class="single-project">` (Components → Site card) using `nominees.1..3`, category `card.cat.nominee`, overlay CTA `card.cta.nominee`.
- **Responsive:** per Layout & Grid.

### 6. Recent winners (`section.home-projects#winners`)

- Same structure as §5 with heading `winners.heading`, nine cards `winners.1..9` (category `card.cat.winner`, overlay CTA `card.cta.winner`, a fourth chip with the jury average), then `<div class="projects-more">` `text-align: center; margin-top: -40px (spec)` → `<a class="cust-btn cust-btn--large" href="#winners">` text `winners.more`.
- Every card, nominee or winner, keeps the top-right source-link icon (observed on the card overlay).

### 7. Promo (`div.promo-sect`)

- **Box:** `<div class="promo-sect">` `margin: var(--sp-76) 0 var(--sp-60);` → `.container` → `<a class="promo-banner" href="#winners">` `display: grid; grid-template-columns: 150px 1fr auto; align-items: center; column-gap: 30px; width: 716px; max-width: 100%; height: 150px; margin: 0 auto; padding: 0 40px; background: var(--bg-score); border-radius: var(--r-5);` (716×150 observed; contents spec).
- **Contents:** a 110px circle `.promo-ring` (`border: 2px solid var(--ink); border-radius: 50%; display: grid; place-items: center;` holding `promo.month` 12px/800/0.4em); `.promo-copy` with `promo.kicker` (12px/700/0.4em uppercase) and `promo.title` (18px/800/0.075em uppercase); `.cust-btn` text `promo.cta` (small CTA).
- **Responsive:** ≤767 `grid-template-columns: 90px 1fr; height: auto; padding: 25px 20px; row-gap: 15px;` ring 80px; CTA spans both columns.

### 8. Footer (`footer.main.light#footer`)

- **Box:** `<footer class="main light" id="footer">` `position: absolute; bottom: 0; left: 0; width: 100%; height: var(--footer-h);` → `.container.footer__inner` `height: 100%; display: flex; align-items: center; justify-content: space-between; padding: var(--sp-35) var(--sp-20);`.
- **Contents:** `<p class="footer__copy">` (`footer.copy`, footer role), `<ul class="social-icons" aria-label="Social channels">` (four `<li><a href="#footer" aria-label="{footer.social.N}">` each holding two stacked copies of `ico-soc-N`; `margin: 0 1.2em`), `<p class="footer__tagline mobile-hidden">` (`footer.tagline`, uppercase, `letter-spacing: var(--tr-base)`).
- **Responsive:** ≤767 height 122px; `flex-direction: column; justify-content: center; gap: 18px`; social margins `0 0.6em`; tagline hidden (observed).

### 9. Go to top (`.smsc-button-wrapper`)

- **Box:** `<div class="smsc-button-wrapper">` `position: relative; z-index: var(--z-top-btn);` placed right before the footer inside `body` → `<a class="smsc-button" href="#page" aria-label="{top.label}">` `position: absolute; bottom: calc(100% + 60px); right: 20px; width: 45px; height: 45px; background: var(--bg-base); color: #000000; display: grid; place-items: center;` containing `ico-top` at 45px. The wrapper sits at the footer's top edge: `.smsc-button-wrapper { position: absolute; left: 0; right: 0; bottom: var(--footer-h); }` (spec, so `bottom: calc(100% + 60px)` resolves against a zero-height box at the footer).
- **Responsive:** `display: none` at `(max-width: 1399px)` (observed).

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#page"></a>
  <svg class="sprite" aria-hidden="true" focusable="false"><!-- symbols: ico-search, ico-link, ico-arrow, ico-top, ico-trophy, ico-check, ico-soc-1..4 --></svg>

  <header class="main">
    <div class="header__main-wrapper">
      <div class="container header__inner">
        <a class="header__site-logo" href="#page"></a>
        <div class="header__fade-slider" role="region" aria-label="Sponsors">
          <a class="header__fade-slider__slide active" href="#footer"><span class="slide-mark"></span></a>
          <a class="header__fade-slider__slide" href="#footer" tabindex="-1"><span class="slide-mark"></span></a>
          <a class="header__fade-slider__slide" href="#footer" tabindex="-1"><span class="slide-mark"></span></a>
        </div>
        <div class="header__side-elements">
          <button class="menu-hamburger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="modal-menu" data-modal-open="menu"></button>
          <button class="search-trigger" type="button" aria-label="Open search" aria-expanded="false" aria-controls="modal-search" data-modal-open="search"><svg width="18" height="18" aria-hidden="true"><use href="#ico-search"/></svg></button>
          <a class="cust-btn" href="#footer"></a>
        </div>
      </div>
    </div>
  </header>

  <main id="page" tabindex="-1">
    <section class="home-wotd" aria-labelledby="wotd-date">
      <div class="container"><div class="home-wotd__wrapper">
        <h1 class="home-wotd__date" id="wotd-date"></h1>
        <div class="home-wotd__middle">
          <figure class="home-wotd__thumbnail"><a class="wotd-link" href="#winners"><div class="shot shot--hero" role="img"></div></a></figure>
          <div class="home-wotd__side">
            <svg class="home-wotd__monogram" viewBox="0 0 120 120" aria-hidden="true"></svg>
            <h2 class="home-wotd__title"></h2>
            <p class="home-wotd__subtitle"><a href="#winners"></a></p>
            <p class="home-wotd__meta"></p>
          </div>
        </div>
        <div class="home-wotd__scores">
          <div class="home-wotd__scores__top">
            <div class="home-wotd__desc"><p><em></em></p></div>
            <ul class="home-wotd__judges" aria-label="Judges"><!-- 6 × li > figure.single-judge --></ul>
          </div>
          <ul class="home-wotd__scores__bottom"><!-- 3 × li.vote__item + li.vote__summary-item --></ul>
        </div>
      </div></div>
    </section>

    <section class="home-projects" id="nominees" aria-labelledby="nominees-h">
      <div class="container">
        <h2 class="projects-head" id="nominees-h"><a class="cust-btn cust-btn--arrow" href="#nominees"></a></h2>
        <div class="projects__list"><!-- 3 × article.single-project --></div>
      </div>
    </section>

    <section class="home-projects" id="winners" aria-labelledby="winners-h">
      <div class="container">
        <h2 class="projects-head" id="winners-h"><a class="cust-btn cust-btn--arrow" href="#winners"></a></h2>
        <div class="projects__list"><!-- 9 × article.single-project --></div>
        <div class="projects-more"><a class="cust-btn cust-btn--large" href="#winners"></a></div>
      </div>
    </section>

    <div class="promo-sect"><div class="container"><a class="promo-banner" href="#winners"></a></div></div>
  </main>

  <div class="smsc-button-wrapper"><a class="smsc-button" href="#page"></a></div>
  <footer class="main light" id="footer">
    <div class="container footer__inner">
      <p class="footer__copy"></p>
      <ul class="social-icons" aria-label="Social channels"><!-- 4 × li > a --></ul>
      <p class="footer__tagline mobile-hidden"></p>
    </div>
  </footer>

  <div class="modal header-modal-menu" id="modal-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <div class="modal__content">
      <button class="modal__close" type="button" aria-label="Close menu">×</button>
      <ul class="header__main-menu__list"><!-- 8 × li > a.cust-btn.cust-btn--large --></ul>
      <ul class="header__main-menu__add-on"><!-- 2 × li > a.special-button --></ul>
    </div>
  </div>
  <div class="modal header-modal-search" id="modal-search" role="dialog" aria-modal="true" aria-label="Search" hidden>
    <div class="modal__content">
      <form class="header-modal-search" role="search" action="#page"><label class="visually-hidden" for="q"></label><input type="search" id="q" name="q"><button class="modal__close modal__close--search" type="button" aria-label="Close search">×</button></form>
      <p class="search-empty" aria-live="polite"></p>
    </div>
  </div>

  <script src="../../js/cssdesignawards/script.js" defer></script>
</body>
```

The modals carry `hidden` in the HTML so they are inert without JS; JS removes `hidden` before adding `.active` and restores it after the close transition.

---

## Components

All transitions listed here are removed under `prefers-reduced-motion: reduce` (Accessibility). "Touch" describes the replacement for hover on `(hover: none)` devices.

### CTA (`.cust-btn`)

- **Anatomy:** `display: inline-block; position: relative; z-index: 0; padding: 5px 24px 5px 0; color: var(--ink); font: 800 12px/12px var(--font-sans); letter-spacing: var(--tr-wide); text-transform: uppercase; text-decoration: none;` plus `::before { content: ""; position: absolute; right: 0; bottom: -5px; width: var(--cta-bar-w); height: 125%; background: var(--accent); z-index: -1; transition: all var(--dur-small) var(--ease); }` (observed).
- **Variants:** `--large` (16px/16px, right padding 30px, hover bar width 90px — observed); `--arrow` (adds an inline `svg.cta-arrow` 22×6 at `right: -12px; top: 50%; margin-top: -3px; position: absolute` — observed geometry, drawn as an inline SVG instead of a background image (spec)).

| State | Visual | Trigger |
| --- | --- | --- |
| default | lavender block 80px wide, 125 % of the label height, sitting under the end of the label | — |
| hover | block shrinks to `height: 25%` and widens to 75px (small) / 90px (large) — a highlighter underline rising into the letters, 0.3s ease (observed); link opacity stays 1 (the global 0.8 hover is overridden for CTAs (spec)) | pointer over |
| focus-visible | same as hover + `outline: var(--focus-ring); outline-offset: 4px` | keyboard focus |
| active | `transform: translateY(1px)` (spec) | pointer down |
| disabled | n/a (no disabled CTA on the page) | — |
| current | menu link for the current section: block held at hover shape (spec) | `aria-current="page"` |

- **Touch:** the default block shape stays; no hover.

### Special button (`.special-button`)

- **Anatomy:** menu add-on links, 16px/500/0.4em uppercase, no bar; the first one sits in a `border: 1px solid var(--ink); border-radius: var(--r-pill); padding: 14px 26px` pill (observed radius 41px; border and padding spec).

| State | Visual | Trigger |
| --- | --- | --- |
| default | ink text (pill for the first item) | — |
| hover | `opacity: 0.8` (global link hover, observed) | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 4px` | keyboard |
| active | `opacity: 0.6` | pointer down |

### Hamburger (`.menu-hamburger`)

- **Anatomy:** `<button>` 24px wide × 16px tall content inside a 44×44 hit area (padding 14px 10px (spec)), background none; stripes: `border-top: 2px solid var(--ink); border-bottom: 2px solid var(--ink);` on an inner span and an `::after` 2px rule centered (observed three-stripe construction).

| State | Visual | Trigger |
| --- | --- | --- |
| default | three 2px ink stripes, 24px wide | — |
| hover | `opacity: 0.8` | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 2px` | keyboard |
| active | `transform: scale(0.94)` (spec) | pointer down |
| expanded | `aria-expanded="true"` while the menu is open (the modal covers it; no visual change) | menu open |

### Search trigger (`.search-trigger`)

- `<button>` 44×44 with `ico-search` 18px centered, `color: var(--ink)`. States as the hamburger.

### Sponsor slider (`.header__fade-slider`)

- **Anatomy:** 150×75 box, three absolutely centered slides; only `.active` visible. Each slide is a generated sponsor tile (Substitution plan).

| State | Visual | Trigger |
| --- | --- | --- |
| default | one slide visible; cross-fade to the next every 3 s over 1 s ease | timer |
| hover | timer paused; active slide `opacity: 0.8` | pointer over (spec) |
| focus-visible | timer paused; `outline: var(--focus-ring); outline-offset: 2px` on the slide link | keyboard (spec) |
| paused | no rotation | `prefers-reduced-motion`, hidden tab |

### Modal close (`.modal__close`)

| State | Visual | Trigger |
| --- | --- | --- |
| default | `×` 30px, scaleY 0.7 | — |
| hover | `opacity: 0.6` (spec) | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 2px` (the original removed outlines here; the build restores them) | keyboard |
| active | `transform: scaleY(0.7) scale(0.92)` | pointer down |

### Judge avatar and tooltip (`.single-judge`)

- **Anatomy:**

```html
<figure class="single-judge" tabindex="0" aria-describedby="judge-1-tip">
  <span class="judge-avatar" aria-hidden="true">AB</span>
  <figcaption class="single-judge__tooltip" id="judge-1-tip" role="tooltip">
    <span class="single-judge__name"></span>
    <span class="single-judge__role"></span>
    <span class="single-judge__scores"></span>
  </figcaption>
</figure>
```

- **Avatar:** `width: var(--avatar); height: var(--avatar); border-radius: var(--r-round); display: grid; place-items: center; background: var(--av); color: var(--ink); font: 700 12px/1 var(--font-sans); letter-spacing: 0.05em;` — initials on one of six muted tints (Substitution plan). Observed avatars are 40×40 round photos.
- **Tooltip:** `position: absolute; bottom: calc(100% + 12px); left: 50%; width: max-content; max-width: 200px; transform: translate3d(-50%, -10px, 0); visibility: hidden; opacity: 0; background: var(--bg-tooltip); color: var(--text-on-inverse); border-radius: var(--r-tooltip); box-shadow: var(--shadow-tooltip); padding: 15px 12px; display: flex; flex-direction: column; gap: 6px; z-index: var(--z-tooltip); transition: all var(--dur-small) var(--ease);` with `::after` a 9px-wide downward triangle (`border: 4.5px solid transparent; border-top-color: var(--bg-tooltip); position: absolute; top: 100%; left: 50%; margin-left: -4.5px`) (observed). Position (above, centered) is (spec); the observed motion is `translate3d(0, -10px, 0) → 0`, which the build applies on top of the centering translate.

| State | Visual | Trigger |
| --- | --- | --- |
| default | avatar only | — |
| hover | tooltip `visibility: visible; opacity: 1; transform: translate3d(-50%, 0, 0)` over 0.3s ease | pointer over |
| focus-visible | tooltip shown as on hover + `outline: var(--focus-ring); outline-offset: 2px` on the avatar | keyboard |
| active | tooltip stays | tap (touch toggles `.is-open`, spec) |
| dismissed | tooltip hidden | Escape while focused (spec) |

### Score ring (`.vote__item`)

- **Anatomy:**

```html
<li class="vote__item">
  <div class="vote__circle" style="--score: 88" role="img" aria-label="{vote.N.aria}">
    <span class="vote__circle__icon"><svg width="17" height="15" aria-hidden="true"><use href="#ico-trophy"/></svg></span>
    <button class="vote__circle__button" type="button" aria-pressed="false" aria-label="{vote.N.button}"></button>
  </div>
  <span class="vote__cat"></span>
  <span class="vote__score">8.8<small>/10</small></span>
</li>
```

- **Ring (spec technique for the observed look):** `.vote__circle { font-size: var(--ring); width: 1em; height: 1em; position: relative; border-radius: var(--r-round); background: conic-gradient(var(--ink) calc(var(--score) * 1%), var(--bg-vote) 0); }` plus `::after { content: ""; position: absolute; inset: 0.08em; border-radius: 50%; background: var(--bg-score); }` so the arc reads as an `0.08em` ink stroke over a `#C1BDB3` ring, filled clockwise from 12 o'clock to `score × 3.6deg` (observed: `data-count` 0–100 × 3.6deg). Icon: `.vote__circle__icon` `position: absolute; inset: 0; display: grid; place-items: center; z-index: 1; color: var(--icon-active);` trophy at `opacity: 0.4`, `1` when `.is-solid` (score ≥ 80, spec).
- **Button:** `.vote__circle__button` `position: absolute; inset: 0; z-index: 2; border-radius: 50%; background: none; border: 0; cursor: pointer;` with `::before` and `::after` bars `3px × 16px`, centered, `background: var(--ink); transform: scale(0.6); opacity: 0; transition: background-color var(--dur-small) var(--ease-io), transform var(--dur-small) var(--ease-io), opacity var(--dur-small) var(--ease-io);` — `::after` rotated 90deg to form a "+" (observed bar size and hover tint).
- **Labels:** `.vote__cat` under the ring (11px/700/0.35em uppercase, `margin-top: 14px; display: block`); `.vote__score` 14px/700/0.35em in `--text-secondary-aa`, `small` 11px.
- **Layout of an item:** `display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 120px` (spec).

| State | Visual | Trigger |
| --- | --- | --- |
| default | ring with ink arc; trophy visible; "+" hidden | — |
| hover | trophy fades to 0; "+" bars scale to 1, opacity 1 and tint `#9F67F7`, 0.3s ease-in-out (observed tint) | pointer over the ring |
| focus-visible | as hover + `outline: var(--focus-ring); outline-offset: 3px` on the button | keyboard |
| active | bars `scale(0.9)` | pointer down |
| voted (disabled) | `.vote__item.voted`: inner disc shows `ico-check` in `--bg-vote` on ink (spec colors: disc `--ink`, check `#C1BDB3`), "+" bars `rotate(180deg)` and `opacity: 0`, button `aria-pressed="true"` and `disabled` | click |

### Judges' average (`.vote__summary-item`)

- **Anatomy:** `<li class="vote__summary-item">` → `<span class="vote__summary">` a 70px circle (spec) `border: 2px solid var(--ink); border-radius: 50%; display: grid; place-items: center;` holding `<span>` `vote.summary.value` (24px/800/0.075em); below it `.vote__cat` `vote.summary.label`; separated from the rings by `border-left: 1px solid var(--border-subtle); padding-left: 40px` (spec). Static.

### Site card (`.single-project`)

- **Anatomy:**

```html
<article class="single-project">
  <div class="single-project__thumbnail">
    <div class="shot shot--N" role="img" aria-label="{card.alt}"></div>
    <div class="single-project__thumbnail__overlay">
      <p class="single-project__meta"><span class="sp__meta__category"></span><span class="sp__meta__date"></span></p>
      <a class="sp__project-link" href="#…" aria-label="{card.source}"><svg width="20" height="20" aria-hidden="true"><use href="#ico-link"/></svg></a>
      <a class="sp__full-size-link" href="#…" aria-label="{card.open}"></a>
      <span class="sp__view-info" aria-hidden="true"><svg class="cta-arrow" width="22" height="10"><use href="#ico-arrow"/></svg></span>
    </div>
  </div>
  <h3 class="single-project__title"></h3>
  <p class="single-project__scores"><!-- 3–4 × span.sp__single-score --></p>
</article>
```

- **Box:** `width: var(--card-w); margin-bottom: var(--sp-102);`. Thumbnail `position: relative; margin-bottom: var(--sp-27); overflow: hidden;` with `.shot` `aspect-ratio: var(--card-ratio)`.
- **Overlay:** `position: absolute; inset: 0; background: var(--bg-overlay); opacity: 0; transform: scale(1.02); transition: all var(--dur-small) var(--ease); display: flex; align-items: center; justify-content: center; pointer-events: none;` (observed). Meta `position: absolute; top: 25px; left: 25px; color: var(--text-overlay);` with `.sp__meta__date::before { content: "|"; margin: 0 8px; }` (observed pipe). Source link `position: absolute; top: 25px; right: 25px; z-index: var(--z-overlay-icon); color: var(--text-overlay); pointer-events: all;` hover `opacity: 0.7`. Full-size link `position: absolute; inset: 0; z-index: var(--z-overlay-link); pointer-events: all;`. CTA `.sp__view-info` 14px/700/0.4em uppercase `color: var(--text-overlay); display: inline-flex; align-items: center; gap: 10px; z-index: 1;` (text from `card.cta.*`, arrow 22×10).
- **Title:** `.single-project__title` 14px/800/0.065em uppercase, `white-space: nowrap; overflow: hidden; position: relative; margin-bottom: 12px (spec)`; `::after { content: ""; position: absolute; top: 0; right: 0; width: 40px; height: 100%; background: linear-gradient(to left, #F1EFE9, rgba(241, 239, 233, 0)); opacity: 0; transition: opacity var(--dur-small) var(--ease-io); }` and `.is-overflowing::after { opacity: 1; }` (observed fade; class set by JS (spec)). The full title is also in the full-size link's `aria-label`.
- **Score chips:** `.single-project__scores { display: flex; gap: 10px; align-items: center; }`; each `.sp__single-score` 10px/600/0.075em uppercase with a trailing 12×11 trophy (`margin-left: 4px`), trophy color `--icon-inactive`, `.active` → `--icon-active`. Winner cards add `.sp__single-score--jury` text `card.jury` + value, preceded by `::before { content: "|"; margin-right: 10px; }`.

| State | Visual | Trigger |
| --- | --- | --- |
| default | screenshot; overlay hidden | — |
| hover | overlay `opacity: 1; transform: scale(1)` over 0.3s ease | pointer over the thumbnail |
| focus-visible | overlay shown (via `:focus-within`) + `outline: var(--focus-ring); outline-offset: 3px` on the focused link | keyboard |
| active | full-size link `opacity: 0.95` | pointer down |
| disabled | n/a | — |

- **Touch:** overlay hidden; the title row shows the category and date as a small line above the title (`.single-project__meta--touch`, spec) so the information is not hover-only; tap goes to the full-size link.

### WOTD screenshot hover (`.home-wotd__thumbnail`)

| State | Visual | Trigger |
| --- | --- | --- |
| default | shadow `--shadow-shot`; wash 0 | — |
| hover | shadow `none`; wash `opacity: 0.1`, 0.2s ease-in-out (observed) | pointer over |
| focus-visible | as hover + `outline: var(--focus-ring); outline-offset: 4px` | keyboard |
| active | wash `opacity: 0.15` | pointer down |

### Social icon (`.social-icons a`)

- **Anatomy:** `display: block; position: relative; width: 20px; height: 20px; color: var(--icon-social);` two stacked SVG copies: `.soc-under` (static) and `.soc-over` (`position: absolute; inset: 0; transition: all var(--dur-small) var(--ease);`).

| State | Visual | Trigger |
| --- | --- | --- |
| default | one icon visible | — |
| hover | `.soc-over` `transform: scale(1.5); opacity: 0` revealing `.soc-under` (observed dissolve) | pointer over |
| focus-visible | same + `outline: var(--focus-ring); outline-offset: 4px` | keyboard |
| active | `.soc-under` `transform: scale(0.92)` | pointer down |

### Go-to-top (`.smsc-button`)

| State | Visual | Trigger |
| --- | --- | --- |
| default | 45px outlined square arrow on page color | — |
| hover | `opacity: 0.8` | pointer over |
| focus-visible | `outline: var(--focus-ring); outline-offset: 3px` | keyboard |
| active | `transform: translateY(1px)` | pointer down |

### Text link (global `a`)

- `color: inherit; text-decoration: none; transition: opacity var(--dur-micro) var(--ease-io);` `:hover { opacity: 0.8; }` (observed). The maker link in the WOTD side has `border-bottom: 1px solid currentColor` (spec) so it reads as a link without hover.

### Not built (documented for completeness)

- Filters bar and drawer (`.filters`, `.filters__drawers`, "+"/"−" triggers, height accordion 0.3s): used on listing pages; the homepage layout in v1 does not include it. The build MUST NOT add a filters bar under the header.
- Custom form widgets (select, checkbox, file) from the forms plugin: used on submit/contact pages.
- Judge-page grid and blog filters.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| jQuery | 3.2.1 | vendor file name and header comment in the dump | DOM ready, events, header height, modal toggle, slider, drawers. Build: not used. |
| JavaScript Custom Forms (JCF) | 1.2.3 | file headers | Customizes select/checkbox/file inputs; no such inputs on the homepage. Build: not used. |
| JCF Select / Checkbox / File modules | 1.2.3 | file headers | Not used on the homepage. Build: not used. |
| Site script | n/a (≈5.5 KB minified) | `script.min.js` | Controllers: Drawer, Forms, Header (page offset + sponsor fade), WOTD overlap, Modal. Build: re-implemented in vanilla JS. |

No animation, scroll or 3D library is present (a search of all JS for common animation libraries found none). The build MUST load no script other than its own `script.js`, written as one strict-mode IIFE of about 200–300 lines with these modules:

1. `Header` — measures the header and writes `#page` padding-top; re-measures on resize.
2. `Slider` — sponsor cross-fade every 3000 ms; pauses on hover/focus, hidden tab and reduced motion.
3. `Overlap` — measures the shelf's top band and the geometry overlap; sets `--shelf-top-h` and `--overlap` on `.home-wotd`.
4. `Modal` — open/close for menu and search with scroll lock, focus trap, Escape, focus return.
5. `Votes` — "+" button toggles the voted state.
6. `TitleFade` — marks overflowing titles.
7. `Tooltips` — touch toggle and Escape for judge tooltips.
8. `SearchForm` — prevents submit and shows the empty-result line.

### Timeline: page load

1. `DOMContentLoaded` — `Header.measure()` sets `#page { padding-top: <header height>px }` (observed behaviour).
2. Same tick — `Overlap.measure()`; `TitleFade.check()`; `Slider.start()` (unless reduced motion).
3. `document.fonts.ready` — re-run `Header.measure()`, `Overlap.measure()` and `TitleFade.check()` because Open Sans changes text widths.
4. `resize` (debounced 150 ms) — the same three measurements.
5. Nothing animates on load: no intro, no reveal (observed).

### Timeline: open a modal (menu or search)

1. Click on `[data-modal-open]`; remember the trigger and `scrollY`.
2. Lock scroll: `body.no-scroll { position: fixed; left: 0; right: 0; top: -<scrollY>px; }` (observed `position: fixed` lock; the `top` offset keeps the page from jumping (spec)).
3. Remove `hidden`, force reflow, add `.active` → veil fades in over 0.3s ease-in-out with no delay.
4. `+150 ms` → content plays `modal-rise` (opacity 0 → 1, translateY 5px → 0) over 400 ms ease-in-out.
5. Set trigger `aria-expanded="true"`; move focus to the first menu link (menu) or the input (search) after 350 ms (spec).

### Timeline: close a modal

1. Click on `.modal__close`, press Escape, or click the veil outside `.modal__content` (spec).
2. Remove `.active` → veil waits 250 ms (`transition-delay`), then fades over 0.3s; content fades with it.
3. `+550 ms` → unlock scroll, restore `scrollY` (observed 550 ms timeout), add `hidden`, set trigger `aria-expanded="false"`, return focus to the trigger.
4. For a menu link to an in-page anchor: close first, then after step 3 scroll to the anchor and focus its heading.

### Timeline: sponsor slider

1. `t = 0` — slide 1 `.active`.
2. Every 3000 ms — remove `.active` from the current slide, add it to the next (wrap to the first) → CSS cross-fade 1s ease (observed).
3. Hover or focus inside the slider, `document.hidden`, or reduced motion → interval cleared; resume on leave/blur/visible.

---

## Animations (Catalog)

The original has no `@keyframes` (observed: zero in every stylesheet); all motion is transitions. The build adds two small keyframes (spec) because the build test requires one, and both reproduce observed transition values exactly.

| Name | Trigger | Duration | Easing | Properties | Source |
| --- | --- | --- | --- | --- | --- |
| link-fade | hover on `a` | 0.2s | ease-in-out | opacity → 0.8 | observed |
| shot-hover | hover on WOTD screenshot | 0.2s | ease-in-out | box-shadow → none; wash opacity → 0.1 | observed |
| title-fade | title overflow | 0.3s | ease-in-out | opacity of the edge gradient | observed |
| overlay-reveal | hover on card thumbnail | 0.3s | ease | opacity 0 → 1; scale 1.02 → 1 | observed |
| source-link | hover on card source icon | 0.3s | ease | opacity → 0.7 | observed |
| cta-bar | hover on `.cust-btn` | 0.3s | ease | height 125 % → 25 %; width 80 → 75/90px | observed |
| modal-veil | open / close | 0.3s, close delay 250ms | ease-in-out | visibility, opacity | observed |
| modal-rise | modal open | 0.4s, delay 150ms | ease-in-out | opacity; translateY 5px → 0 | observed values, keyframe form (spec) |
| sponsor-xfade | every 3s | 1s | ease | visibility, opacity | observed |
| tooltip-lift | hover/focus on judge | 0.3s | ease | visibility, opacity, translateY -10px → 0 | observed |
| vote-plus | hover on ring | 0.3s | ease-in-out | scale 0.6 → 1; color → `#9F67F7` | observed |
| vote-check | vote click | 0.3s | ease-in-out | scale 0.6 → 1 of the check | spec |
| social-dissolve | hover on social icon | 0.3s | ease | scale 1 → 1.5; opacity → 0 | observed |

### CSS @keyframes

```css
/* Modal content entry: the observed transition (opacity + 5px rise, 0.4s
   ease-in-out, 150ms after the veil) written as a keyframe so it replays
   on every open. */
@keyframes modal-rise {
  from { opacity: 0; transform: translate3d(0, 5px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

/* Check mark appearing inside a voted ring (spec). */
@keyframes vote-check {
  from { opacity: 0; transform: scale(0.6); }
  to   { opacity: 1; transform: scale(1); }
}
```

Usage:

```css
.modal.active .modal__content { animation: modal-rise var(--dur-medium) var(--ease-io) var(--modal-content-delay) both; }
.vote__item.voted .vote__check { animation: vote-check var(--dur-small) var(--ease-io) both; }
@media (prefers-reduced-motion: reduce) {
  .modal.active .modal__content, .vote__item.voted .vote__check { animation: none; opacity: 1; transform: none; }
}
```

### JS-driven animations

- None that tween values. JS only swaps classes (slider `.active`, modal `.active`, `.voted`, `.is-overflowing`) and writes measured sizes; CSS performs every transition. The build MUST NOT tween score numbers or ring arcs.

---

## Behavior & State

### Header offset (`Header`)

- **Elements:** `.header__main-wrapper`, `#page`.
- **State:** `height` (px).
- **Logic:** `page.style.paddingTop = wrapper.offsetHeight + 'px'`.
- **Edge cases:** runs on load, fonts ready and resize; if the header is taller (wrapped wordmark at 320px), the page follows.

### Sponsor slider (`Slider`)

- **Elements:** `.header__fade-slider__slide` (3).
- **State:** `index` (0–2), `timer`, `paused`.
- **Events:** `mouseenter`/`mouseleave`, `focusin`/`focusout` on the slider; `visibilitychange`.
- **Pseudo-code:**

```js
function next() {
  slides[index].classList.remove('active'); slides[index].tabIndex = -1;
  index = (index + 1) % slides.length;
  slides[index].classList.add('active'); slides[index].removeAttribute('tabindex');
}
function start() { if (!reduced && !timer) timer = setInterval(next, 3000); }
function stop() { clearInterval(timer); timer = null; }
```

- **Edge cases:** hidden at ≤767 (no timer runs while `getComputedStyle(slider).display === 'none'`); reduced motion: slide 1 only.

### WOTD overlap (`Overlap`)

- **Elements:** `.home-wotd`, `.home-wotd__thumbnail`, `.home-wotd__scores`, `.home-wotd__scores__top`.
- **State:** `--shelf-top-h`, `--overlap` (CSS custom properties on `.home-wotd`).
- **Logic:**

```js
function measure() {
  if (matchMedia('(max-width: 767px)').matches) { wotd.style.removeProperty('--shelf-top-h'); wotd.style.removeProperty('--overlap'); return; }
  const thumb = thumbEl.getBoundingClientRect(), shelf = shelfEl.getBoundingClientRect();
  wotd.style.setProperty('--overlap', Math.max(0, Math.round(thumb.right - shelf.left)) + 'px');
  wotd.style.setProperty('--shelf-top-h', topEl.offsetHeight + 'px');
}
```

- **Order:** set `--overlap` first (it changes the band's padding and so its height), then measure the band height. Run twice on load if the band height changed.
- **Edge cases:** the band must never be shorter than the part of the screenshot that overlaps it; observed default 176px is the CSS fallback.

### Modals (`Modal`)

- **Elements:** `[data-modal-open]`, `.modal`, `.modal__close`, `.modal__content`.
- **State:** `openModal` (element or null), `trigger`, `scrollY`, `closing` (bool).
- **Events:** trigger click; close click; Escape on `document`; click on the veil (target is the modal itself); Tab/Shift+Tab trap inside the open modal (first and last focusable elements cycle).
- **Edge cases:** opening search while the menu is open closes the menu first (spec); double clicks ignored while `closing`; resizing while open is fine (modal is `inset: 0`); without JS the modals stay `hidden` and the triggers do nothing harmful (`type="button"`).

### Votes (`Votes`)

- **Elements:** `.vote__circle__button`.
- **State:** per item `voted` (bool), kept in memory only (no storage, spec).
- **Events:** `click` → if not voted: add `.voted` to the item, set `aria-pressed="true"`, `disabled`, update `aria-label` to `vote.done`; announce `vote.done` in a polite live region `#vote-status` (visually hidden, spec).
- **Edge cases:** the ring arc and numbers do not change (no fake tally); keyboard Enter/Space work through the native button.

### Title fade (`TitleFade`)

- **Elements:** `.single-project__title`, `.home-wotd__title`.
- **Logic:** `el.classList.toggle('is-overflowing', el.scrollWidth > el.clientWidth + 1)`.

### Tooltips (`Tooltips`)

- **Elements:** `.single-judge`.
- **Events:** on `(hover: none)`: `click` toggles `.is-open` on that judge and closes others; `keydown` Escape on a focused judge adds `.is-dismissed` until blur; `focusout` removes both.
- **CSS:** `.single-judge:hover .single-judge__tooltip, .single-judge:focus-visible .single-judge__tooltip, .single-judge.is-open .single-judge__tooltip` show; `.is-dismissed` hides.
- **Edge cases:** the first and last avatars' tooltips must stay inside the viewport at 320px: JS checks the tooltip rect after showing and adds `.tip-left` / `.tip-right` (`left: 0; transform: translateY(0)` / `right: 0; left: auto`) when it would overflow (spec).

### Search form (`SearchForm`)

- `submit` → `preventDefault()`; write `search.empty` (with the query inserted) into `.search-empty`. Empty query: write nothing.

---

## Assets

### Inventory (original)

| Asset | Type | Where used | Notes |
| --- | --- | --- | --- |
| Open Sans | Google Fonts web font | all text | loaded the same way by the build |
| Wordmark | SVG, 164×25 | header | replaced by plain text |
| Website-of-the-day monogram | SVG, 120×120 | WOTD side | replaced by an original generic badge |
| Featured-site screenshots (1 large at 740px, 12 cards at ≈360px) | JPG | WOTD and cards | other studios' work; replaced by CSS stand-ins |
| Judge photos (6, 40×40) | JPG | score shelf | replaced by initials |
| Sponsor logos (3) | SVG, 150×100 | header slider | replaced by fictional text tiles |
| Promo banner | JPG, 716×150 | promo section | replaced by a CSS banner |
| UI icons (search, link, arrows, arrow box, trophy light/dark, check) | standalone SVG | throughout | redrawn as an inline sprite |
| Social icons (4) | standalone SVG | footer | replaced by generic glyphs |
| Favicons | ICO/PNG | head | replaced by an inline SVG data-URI favicon (spec) |

### Substitution plan for the build

The build MUST NOT hotlink, download, trace or copy any original asset, and MUST NOT show real featured sites or real people.

1. **Screenshot stand-ins** — one template on `.shot`, colored by four custom properties per site (spec):

```css
.shot {
  display: block;
  width: 100%;
  background:
    linear-gradient(var(--c) 0 0) 7% 9% / 18% 2.6% no-repeat,     /* logo line */
    linear-gradient(var(--c) 0 0) 93% 9% / 22% 2.6% no-repeat,    /* nav line */
    linear-gradient(var(--c) 0 0) 7% 40% / 46% 10% no-repeat,     /* headline block */
    linear-gradient(var(--c) 0 0) 7% 55% / 32% 3% no-repeat,      /* sub line */
    linear-gradient(var(--b) 0 0) 7% 66% / 14% 5% no-repeat,      /* button */
    radial-gradient(circle at 74% 58%, var(--b) 0 21%, transparent 21.5%),
    linear-gradient(160deg, var(--a) 0%, var(--a2) 100%);
}
```

| Class | `--a` | `--a2` | `--b` | `--c` | Site (fictional) |
| --- | --- | --- | --- | --- | --- |
| `.shot--hero` | `#1E2430` | `#2C3A4F` | `#E8B44C` | `#F1EFE9` | Lantern Atlas |
| `.shot--n1` | `#0F3B36` | `#1F5C52` | `#9FD8C3` | `#F1EFE9` | Kelp Studio |
| `.shot--n2` | `#E9DFD0` | `#D8C7AE` | `#8A5A3B` | `#2B2622` | Driftwood Press |
| `.shot--n3` | `#DCE7F2` | `#B9CBE0` | `#3C5A99` | `#1F2A44` | Ondine |
| `.shot--w1` | `#F4F0E6` | `#E8DFCC` | `#D9472B` | `#1B1B1B` | Paper Comet |
| `.shot--w2` | `#111111` | `#2A2A2A` | `#F2F2F2` | `#F2F2F2` | Halden Rowe — Portfolio |
| `.shot--w3` | `#FFF4D6` | `#FFE29A` | `#1F6FEB` | `#1C1C1C` | Brightwell |
| `.shot--w4` | `#3B1F1A` | `#5A2E25` | `#E9C9A8` | `#F4E9DC` | Marrow & Co. |
| `.shot--w5` | `#0B2540` | `#14406B` | `#7FD1E8` | `#EAF6FA` | Tidewater |
| `.shot--w6` | `#EDEDF4` | `#D5D5E8` | `#6B4EFF` | `#121225` | Quanta Labs |
| `.shot--w7` | `#E6EBDD` | `#CBD5B8` | `#4A6B2F` | `#20281A` | Fieldnote |
| `.shot--w8` | `#F7F7F7` | `#E4E4E4` | `#111111` | `#111111` | Oriel Sato |
| `.shot--w9` | `#2A1838` | `#47265E` | `#F5A3C7` | `#F7EAF2` | Nine Bells |

   These are the only saturated colors on the page, as in the original where the screenshots carry all the color.

2. **Badge (monogram stand-in)** — inline SVG `viewBox="0 0 120 120"` (spec): `<circle cx="60" cy="60" r="57" fill="none" stroke="#282828" stroke-width="2.5"/>`, `<circle cx="60" cy="60" r="46" fill="none" stroke="#282828" stroke-width="1"/>`, a `<path id="badgeArc" d="M60 60 m-51 0 a51 51 0 1 1 102 0"/>` (not rendered) with `<text font-family="Open Sans" font-weight="700" font-size="7.5" letter-spacing="2.6" fill="#282828"><textPath href="#badgeArc" startOffset="50%" text-anchor="middle">` `badge.arc` `</textPath></text>`, a centered day number `badge.day` (`x="60" y="66"`, 30px, weight 800, `text-anchor="middle"`) and month `badge.month` (`y="82"`, 9px, weight 700, letter-spacing 3). No studio initials, no copy of the original monogram.
3. **Judge avatars** — 40px circles with initials; tints `--av`: `#CBC2B2`, `#B8C4C9`, `#C9B9C2`, `#BFC9B4`, `#C4BFB2`, `#B2BCC4` (ink on these: 8.35, 8.27, 7.86, 8.59, 8.03, 7.64:1).
4. **Sponsor tiles** — 150×75 links with a centered `.slide-mark`: tile 1 plain ink text; tile 2 `border: 1px solid var(--ink); border-radius: 999px; padding: 8px 14px`; tile 3 `background: var(--accent); padding: 10px 14px`. Texts `sponsor.1..3`.
5. **Promo banner** — the CSS banner in Page Blueprint §7.
6. **Icons** — inline sprite (Iconography).
7. **Favicon** — `<link rel="icon" href="data:image/svg+xml,…">` with a 32px `#F1EFE9` circle, 2px `#282828` ring and nothing else (spec).
8. **Wordmark** — text `brand.wordmark` in the Wordmark role.

---

## Motion & Interaction

- **Principles:** quiet and functional. Motion acknowledges hover and opens/closes overlays; nothing moves on scroll and nothing moves on load (observed).
- **Easing:** `ease-in-out` for fades; `ease` for overlay scale, tooltip lift, CTA bar and slider.
- **Durations:** 0.2s micro (link opacity, screenshot), 0.3s small (overlay, tooltip, CTA bar, "+"), 0.4s medium (modal content), 1s slow (sponsor cross-fade), 3s slider interval.
- **Scroll:** native, no smooth scrolling library; `html { scroll-behavior: smooth; }` only when `prefers-reduced-motion: no-preference` (spec) so the go-to-top and in-page links glide; `scroll-padding-top: var(--header-h)` so anchors clear the fixed header (spec).
- **Hover map:** all links (opacity 0.8), CTAs (bar), WOTD screenshot (shadow drop + wash), cards (overlay), card source icon (opacity 0.7), judges (tooltip), rings ("+"), social icons (dissolve), slider (pause).
- **Touch equivalents:** card category and date shown under the thumbnail; tooltips open on tap; "+" shown statically at 60 % scale inside each ring on `(hover: none)` (spec) so voting is discoverable; CTA bar keeps its default shape.
- **Keyboard:** every hover state is mirrored by `:focus-visible` or `:focus-within`; Escape closes modals and dismisses tooltips; Tab is trapped in open modals.
- **Reduced motion:** all transitions to `0.01ms`, both keyframes off, slider frozen on slide 1, smooth scrolling off.

---

## Responsive Behavior

| Breakpoint | Media query | Changes |
| --- | --- | --- |
| xl | none | 1280px container; WOTD spread as measured; 3 cards per row at 360px |
| lg | `@media (max-width: 1399px)` | `.container { width: 100%; }`; go-to-top hidden |
| md | `@media (max-width: 1279px)` | `.projects__list { padding: 0; }`; cards `width: calc(33.333% - 20px)`; WOTD keeps its percentages |
| tablet | `@media (max-width: 767px)` | header 80px, slider hidden; WOTD stacks (§4 responsive); cards `calc(50% - 10px)`, row gap 65px; promo two-column; footer 122px, stacked, tagline hidden |
| phone | `@media (max-width: 600px)` | cards `width: 100%`; section headings 12px (spec); vote items two per row |
| xs | `@media (max-width: 415px)` | menu links 12px; wordmark 14px; search input 22px (spec); modal close 24px |
| touch | `@media (hover: none)` | touch meta line on cards; static "+"; tap tooltips |
| motion | `@media (prefers-reduced-motion: reduce)` | see Motion & Interaction |

- **320 px rule:** at 320 × 568 the page MUST NOT scroll horizontally. Guards: `.container` fluid with 20px padding; WOTD stacked with all widths 100 %; the judges row (6 × 40px + 5 × 8px = 280px) fits the 280px content width exactly, so it gets `flex-wrap: wrap` as a safety net; tooltips clamp to the viewport (Behavior & State); card titles `nowrap` inside `overflow: hidden`; the search input `max-width: 100%`; `body { overflow-x: clip; }` (spec).
- **Header height** changes at 767px; `Header.measure()` keeps the page offset right.
- **Images:** none raster; stand-ins scale with `aspect-ratio`.

---

## Content & Voice

- **Voice:** curatorial and terse: short uppercase labels, abbreviations for score criteria, dates written as year-month-day straps, one short italic pitch per featured site in the maker's own voice.
- **Casing:** most UI text is uppercase via CSS; site titles keep their own casing in the source and are uppercased by CSS in cards and the WOTD title.
- **Punctuation:** em dash in site titles ("Name — Portfolio"), pipes between meta items, "/10" after scores.
- **Length:** labels 1–3 words; titles ≤ 4 words; the italic pitch about 14 words.
- **Names:** the brand name may appear as the plain-text wordmark and in the footer. Every featured site, maker, judge and sponsor below is fictional. Only the score abbreviations and the word "Awarded" are kept from the original.

### Copy deck for the build

All copy below is original to this spec unless marked observed. Use it verbatim.

| Key | Text |
| --- | --- |
| `skip.label` | Skip to content |
| `brand.wordmark` | CSS Design Awards |
| `header.cta` | Enter a site |
| `sponsor.1` / `.2` / `.3` | Northframe / Halftype Co. / Your brand here |
| `menu.1` … `menu.8` | Front page · Shortlist · Hall of fame · About the awards · The jury · Journal · Get in touch · Rules & privacy (hrefs: `#page`, `#nominees`, `#winners`, `#page`, `#wotd-date`, `#winners`, `#footer`, `#footer`) |
| `menu.addon.1` / `.2` | Enter a site / Jury login |
| `search.label` | Search the gallery |
| `search.placeholder` | Search the gallery |
| `search.empty` | No sites match “{q}” in this sample gallery. |
| `wotd.date` | Awarded 2026 Dec 18 |
| `wotd.title` | Lantern Atlas |
| `wotd.by` | by |
| `wotd.maker` | Mira Okonkwo |
| `wotd.country` | Portugal |
| `wotd.desc` | A night-sky travel journal where every chapter unfolds like a folded paper map. |
| `wotd.alt` | Preview of Lantern Atlas: dark blue page with a gold moon and a large headline |
| `badge.arc` | SITE OF THE DAY |
| `badge.day` / `badge.month` | 18 / DEC |
| `judge.1` … `judge.6` | Ada Brennan, Creative Director · Kofi Mensah, UX Lead · Lena Vogt, Type Designer · Rui Tanaka, Front-end Engineer · Sara Lindqvist, Art Director · Omar Haddad, Studio Founder |
| `judge.N.scores` | UI 8.6 \| UX 8.2 \| INN 8.9 · UI 8.4 \| UX 8.8 \| INN 8.5 · UI 9.0 \| UX 8.1 \| INN 8.7 · UI 8.7 \| UX 8.6 \| INN 9.1 · UI 8.9 \| UX 8.3 \| INN 8.8 · UI 8.2 \| UX 8.5 \| INN 8.6 |
| `vote.1..3.cat` | UI / UX / INN (observed abbreviations) |
| `vote.1..3.value` | 86 → 8.6/10 · 82 → 8.2/10 · 89 → 8.9/10 (`--score` 86, 82, 89) |
| `vote.N.aria` | Community score for user interface: 8.6 out of 10 (and the same pattern for user experience 8.2, innovation 8.9) |
| `vote.N.button` | Add your vote for user interface (user experience, innovation) |
| `vote.done` | Thanks, your vote is noted for this visit. |
| `vote.summary.value` / `.label` | 8.57 / Jury average |
| `nominees.heading` | Fresh on the shortlist |
| `winners.heading` | Recent days |
| `winners.more` | Load the archive |
| `card.cat.nominee` / `card.cat.winner` | Shortlisted / Day pick |
| `card.cta.nominee` / `card.cta.winner` | Rate / Open |
| `card.jury` | Jury |
| `card.source` | Open {site} in a new tab (sample link) |
| `card.open` | {site}: details |
| `card.alt` | Preview of {site} |
| `nominees.1..3` | Kelp Studio (Dec 18; chips UI●, UX●, INN○) · Driftwood Press (Dec 18; UI●, UX●, INN●) · Ondine (Dec 18; UI●, UX○, INN○) |
| `winners.1..9` | Paper Comet (Dec 17, Jury 8.31) · Halden Rowe — Portfolio (Dec 16, 8.12) · Brightwell (Dec 15, 7.98) · Marrow & Co. (Dec 12, 8.05) · Tidewater (Dec 11, 8.44) · Quanta Labs (Dec 10, 7.87) · Fieldnote (Dec 9, 8.20) · Oriel Sato (Dec 8, 8.36) · Nine Bells (Dec 5, 8.09); all three chips active |
| `promo.month` | Nov |
| `promo.kicker` | Site of the month |
| `promo.title` | November roundup |
| `promo.cta` | Read the picks |
| `footer.copy` | CSS Design Awards © 2026 — sample build |
| `footer.social.1..4` | Photo feed · Video channel · Professional network · Updates |
| `footer.tagline` | Look closer. Build better. |
| `top.label` | Back to top |

● = `.active` chip (black trophy), ○ = inactive chip (light trophy). All card links point to the section they sit in (`#nominees` / `#winners`); source links point to `#footer` (no external URLs).

---

## Information Architecture

- **Single page with anchors:** `#page` (main), `#wotd-date` (WOTD heading), `#nominees`, `#winners`, `#footer`.
- **Primary navigation:** the menu modal (eight links + two add-ons). In the original these go to separate pages (nominees list, winners archive, about, judges, blog, contact, terms, submit, jury login); in the build they map to the anchors above.
- **Utility:** search modal; header CTA; go-to-top.
- **Heading outline:** `h1` date strap → `h2` WOTD title → `h2` Fresh on the shortlist → `h3` × 3 card titles → `h2` Recent days → `h3` × 9 card titles. (The original used `h1` for the date and `h3`/`h4` for the WOTD title and maker; the build uses `h2` + `p` to keep the outline without skipped levels (spec).)
- **Landmarks:** `header` (banner), `main`, `footer` (contentinfo), `form[role=search]` inside the search dialog; the sponsor slider is a labelled region.

---

## Accessibility

- **Contrast (computed):** ink on base 12.82:1; on shelf 10.95:1; on panel 11.69:1; on lavender bar 9.14:1; tooltip text 13.55:1; overlay text ≥ 8.77:1; secondary text `#636262` 5.29:1 on base and 4.52:1 on the shelf; WOTD description `#3F3D3E` 8.01:1 on the shelf; placeholder `#666563` 4.62:1 on the modal veil; avatar initials ≥ 7.64:1. Non-text: search underline 4.07:1; focus ring `#5F4BB6` ≥ 4.92:1 on every surface; inactive trophy 2.35:1 is decorative (the chip text carries the label, and each chip has `aria-label` "UI: awarded" / "UI: not awarded").
- **Focus-visible:** `:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }` on every interactive element. The original removed outlines on the filters, modal close and vote button; the build MUST NOT.
- **Skip link:** first focusable element; targets `main#page` (`tabindex="-1"`).
- **Landmarks:** see Information Architecture; sections have `aria-labelledby`.
- **Modals:** `role="dialog"`, `aria-modal="true"`, labelled; triggers expose `aria-expanded` and `aria-controls`; focus moves in on open, is trapped, and returns to the trigger on close; Escape closes; the page behind is `inert` while a modal is open (spec).
- **Tooltips:** reachable by keyboard (focusable figure, `aria-describedby`), dismissible with Escape, hoverable (pointer can move onto the tooltip without it closing: the figure's hover area includes the tooltip) — WCAG 1.4.13.
- **Cards:** the overlay's information (category, date) is also present as visually hidden text inside the full-size link's label; on touch it is visible.
- **Votes:** native buttons with `aria-pressed`; result announced in a polite live region.
- **Slider:** auto-rotation pauses on hover/focus and is off under reduced motion (WCAG 2.2.2); hidden slides are removed from the tab order.
- **Text size:** 9–11px labels are kept from the original but use uppercase with wide tracking; the build sets them in px so browser zoom still scales them.
- **Reduced motion:** honored as in Motion & Interaction.
- **Language:** `<html lang="en">`.
- **Touch targets:** header buttons, modal close, rings, social links and go-to-top are at least 44 × 44 px (social links get 12px padding (spec)).

---

## Build Specification

### Files

| Path | Content |
| --- | --- |
| `showcase/html/cssdesignawards/index.html` | markup with sprite and all copy, ≥ 100 lines |
| `showcase/css/cssdesignawards/style.css` | tokens, base, components, keyframes, media queries, ≥ 300 lines |
| `showcase/js/cssdesignawards/script.js` | header offset, slider, overlap, modals, votes, title fade, tooltips, search, ≥ 100 lines |

### Head

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CSS Design Awards — Sample Gallery</title>
  <meta name="description" content="Sample awards-gallery homepage built from a design.md specification, with fictional sites and judges.">
  <meta name="theme-color" content="#F1EFE9">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%23F1EFE9'/%3E%3Ccircle cx='16' cy='16' r='11' fill='none' stroke='%23282828' stroke-width='2'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap">
  <link rel="stylesheet" href="../../css/cssdesignawards/style.css">
</head>
```

The script tag closes the body: `<script src="../../js/cssdesignawards/script.js" defer></script>`.

### Test constraints (`tests/run-tests.js`)

- Exactly the three files above; HTML starts with `<!DOCTYPE html>` and has a `<title>`.
- HTML references `../../css/cssdesignawards/style.css` and `../../js/cssdesignawards/script.js`.
- CSS has at least three colors, at least one `@media`, at least one `@keyframes` (`modal-rise`, `vote-check`) and a font reference (Open Sans).
- HTML has `<main>` and `<section>` elements.
- `node --check` passes on the script; no `console.error` outside a `catch`.
- Minimum lengths: HTML 100, CSS 300, JS 100 lines.

### Build order

1. Write the head, the icon sprite and the DOM skeleton with every string from the Copy deck.
2. Paste the `:root` tokens; add reset (`box-sizing`, list/heading reset), body type (`line-height: 1`, antialiasing), `.container`, `.visually-hidden`, skip link, global link hover and focus-visible.
3. Build the fixed header: wordmark, sponsor tiles, hamburger, search button, small CTA with the lavender bar.
4. Build `.cust-btn` with both variants and the arrow; check the hover bar shape.
5. Build the WOTD spread: date strap, screenshot stand-in with shadow and wash, side column with badge SVG, title, maker, country.
6. Build the score shelf: top band (description + judges with tooltips), bottom band (three conic rings with icons and "+" buttons, judges' average).
7. Build the card component (screenshot stand-in, overlay, meta, source icon, full-size link, CTA, title fade, chips) and the two card sections with headings and the archive button.
8. Build the promo banner, the footer (absolute, 93px) and the go-to-top button.
9. Build both modals (veil, close button, menu list, add-ons, search form) and the two `@keyframes`.
10. Add the media queries in this order: 1399, 1279, 767, 600, 415, `(hover: none)`, `(prefers-reduced-motion: reduce)`.
11. Write `script.js`: Header, Overlap, TitleFade first; then Slider; then Modal; then Votes, Tooltips, SearchForm.
12. Verify at 1440 × 900, 1280 × 800, 768 × 1024, 375 × 812 and 320 × 568 against every Acceptance Criteria item; run `node tests/run-tests.js`.

### Do not

- Do not load jQuery, JCF or any external script.
- Do not add scroll-reveal animations, card entry animations, pulsing "+" signs, bobbing arrows or a shimmering promo banner; the previous sample build had all five and the original has none.
- Do not tween the ring arcs or the score numbers on click; voting only swaps to the check state.
- Do not use real featured-site names, maker names, judge names or sponsor brands; the previous build used the original's real site and maker names.
- Do not draw the original wordmark or monogram, or any letters arranged like them; use the plain-text wordmark and the generic badge.
- Do not use the original footer tagline or any other original sentence; use the Copy deck.
- Do not add a filters bar (All / Nominees / Winners) under the header.
- Do not let the WOTD screenshot cover the shelf's description or judges; the top band's left padding follows the measured overlap.
- Do not use `#8D8C8C` or `#BAB9B9` for text; use `#636262` and `#666563`.
- Do not remove focus outlines anywhere.
- Do not use the legacy blues (`#305C99`, `#007BB6`, `#00CDFF`) or any color outside the token list and the screenshot recipes.
- Do not link to external sites; every link is an in-page anchor or `#footer`.
- Do not write lowercase hex values.

---

## Acceptance Criteria

### Visual

- [ ] The page background is `#F1EFE9` and all body text is `#282828` in Open Sans.
- [ ] The date strap, section headings and CTAs are uppercase with `0.4em` letter-spacing.
- [ ] Every CTA has an 80px lavender `#D4C6E6` block behind the end of its label that becomes a 25 %-height underline on hover.
- [ ] The WOTD screenshot is 740px wide at a 1280px container, has a `10px 15px 35px -5px` shadow, and overlaps the left part of the `#E2DED1` shelf.
- [ ] The shelf's description and judges sit fully to the right of the screenshot.
- [ ] Each score ring is 50px, `#C1BDB3`, with an ink arc proportional to its score and a trophy in the center.
- [ ] Cards are 360px wide in three columns at 1440px, with 102px between rows.
- [ ] The card overlay is `rgba(40, 40, 40, 0.92)` with `#E5E0D5` text.
- [ ] Inactive trophy chips are `#A19D96` and active ones `#000000`.
- [ ] The fixed header hides content scrolling beneath it with a page-colored glow.

### Structure

- [ ] DOM order: skip link, header, main (WOTD, nominees, winners, promo), go-to-top, footer, menu modal, search modal.
- [ ] There is one `h1` (the date strap); card titles are `h3`.
- [ ] The nominees section has three cards and the winners section nine cards plus an archive button.
- [ ] The judges row has six initial avatars, each with a tooltip containing a name, a role and three scores.
- [ ] No original site, maker, judge, sponsor or sentence appears; all copy matches the Copy deck.
- [ ] No external script loads; no external link exists.

### Behavior

- [ ] The sponsor slot cross-fades to the next tile every 3 s over 1 s and pauses on hover and focus.
- [ ] Hovering a card fades the overlay in from `scale(1.02)` to `scale(1)` in 0.3s.
- [ ] Hovering the WOTD screenshot removes its shadow and darkens it slightly.
- [ ] Hovering a judge avatar lifts its tooltip from 10px below its rest position in 0.3s.
- [ ] Hovering a ring shows a violet "+" and clicking it switches the ring to a check, disables it and announces the vote.
- [ ] The menu modal fades in on an ivory veil, its content rises 5px after 150ms, and scroll is locked while it is open.
- [ ] Closing a modal restores the previous scroll position and returns focus to its trigger.
- [ ] Overflowing card titles show a 40px fade at the right edge.
- [ ] Nothing animates on page load or on scroll.

### Responsive

- [ ] At 320 × 568 there is no horizontal scrollbar.
- [ ] At 767px and below the WOTD spread stacks, the sponsor slot is hidden and cards are two per row.
- [ ] At 600px and below cards are one per row.
- [ ] At 1399px and below the go-to-top button is hidden.
- [ ] On touch devices card category and date are visible without hover.

### Accessibility

- [ ] The skip link is the first focusable element and moves focus to `main`.
- [ ] Every interactive element shows a 2px `#5F4BB6` focus outline.
- [ ] Modals trap focus, close with Escape and expose `aria-expanded` on their triggers.
- [ ] Judge tooltips open on keyboard focus and close with Escape.
- [ ] All text meets 4.5:1 (secondary text `#636262`, placeholder `#666563`).
- [ ] With reduced motion, the slider is frozen and modal content appears without movement.

---

## Sources

- `websites/cssdesignawards/design.md` v1 (2026-06-20) — primary source of every value not marked (spec); compiled from the source dump `tools/tmp/cssdesignawards/` (gitignored, not present in this checkout).
- Previous sample build `showcase/html/cssdesignawards/index.html`, `showcase/css/cssdesignawards/style.css`, `showcase/js/cssdesignawards/script.js` — read only to find drift; each drift item became a Do-not rule.
- Repo-root screenshots `cssda-top.png`, `cssda-hero.png`, `cssda-desktop-top.png`, `cssda-cards.png`, `cssda-hover.png`, `cssda-menu.png`, `cssda-mobile.png`, `cssda-footer.png` — these show earlier sample builds (fictional sponsor tiles, generated screenshots), not the original; they informed only the overlap contradiction (two builds stacked the shelf and the screenshot in opposite orders).
- `tests/run-tests.js` — build constraints.
- `template/design.md` — section format.
- Contrast ratios computed with the WCAG 2.x relative-luminance formula.
- The original site (https://www.cssdesignawards.com/) was not reachable while writing v2.

---

## Changelog

- **v2 — 2026-12-18 (design.md-gen v2):** rewrote to the v2 template. Added full `:root` tokens, font link with the missing 500 weight, measured WOTD geometry, Page Blueprint with DOM skeleton, component state tables, the two keyframes the build needs, JS timelines and pseudo-code, screenshot stand-in recipes, original Copy deck with fictional sites and judges, recomputed contrast ratios with AA replacements for `#8D8C8C` and `#BAB9B9`, restored focus outlines, Build Specification and 36 acceptance checks. Resolved the screenshot/shelf stacking contradiction (screenshot on top, shelf content offset). Removed the list of real featured-site URLs from Sources.
- **v1 — 2026-06-20:** initial observed specification from the source dump (homepage only).
