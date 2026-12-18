# Hello Monday — design.md

> A structured design specification of **https://www.hellomonday.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/hellomonday/` (gitignored)
> **Build target:** `showcase/html/hellomonday/index.html`, `showcase/css/hellomonday/style.css`, `showcase/js/hellomonday/script.js`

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

Hello Monday is a small creative studio (part of the DEPT® group) that makes digital products, brand identities and interactive experiences, and its homepage is a calm, editorial landing page rather than a dense portfolio. The page is built for prospective clients and hires: it states what the studio does in one serif word, shows three featured cases as colored tiles, pitches a product-team service on a near-black block, and closes with a cream footer of contact prompts and four offices. The design pairs a thick light-weight Clarendon-style serif with a quiet humanist sans on a white canvas crossed by faint full-height column lines. Personality comes from small hand-made touches instead of loud color: a live "days until Monday" counter with a tiny animated glyph, a falling scroll dot, a blob-shaped menu that grows out of the burger, and a paint-wipe between pages. Motion is soft and physical (TweenLite, Paper.js and sprite sheets in the original), never flashy.

**Category:** Marketing / Agency portfolio
**Primary surface observed:** Homepage (`/`) only. Sub-routes `/work`, `/services`, `/about`, `/stories`, `/product` are linked from the menu but were not captured.
**Tone:** confident, editorial, warm, lightly playful
**Framework detected (if any):** none — custom ES5 webpack bundle with a Backbone-style router and `data-module` controllers; Paper.js canvases; GSAP 1.x TweenLite.

### Signature traits (must survive any rebuild)

1. **Light slab serif display on white.** The hero word is a single Clarendon-style serif word at `--fs-hero` (80px at 1440) with `line-height: 0.8`, black `#000000` on `#FFFFFF`, left-aligned to the page gutter. Build font: Besley 400.
2. **Two-family system.** Every heading, city name and the footer emails use `--font-serif`; every label, tag, body line and menu item uses `--font-sans` (Work Sans 300/400). No third family, no bold weights.
3. **Faint full-height column lines.** A fixed `.grid-lines` overlay draws 1px `#F0F0F0` vertical lines at the edges of three equal `.col-2` columns between the `--gutter` margins; they show through the white hero and case grid and are covered by the dark splash and cream footer.
4. **Days-until-Monday counter.** A 13px sans line with a 22×22 envelope glyph sits above the hero word and states how many days remain until Monday, computed live.
5. **Three pastel case tiles.** The case grid is exactly three equal columns whose media tiles are `#AFEEEE`, `#DB7093` and `#F39096`, separated by a `5.988%` gap.
6. **Near-black product splash.** A `#191919` block with a 90px white serif title, a 16:9 media panel, a 19px light body line and a small underlined CTA.
7. **Blob menu.** The burger opens a full-viewport `#191919` menu that grows from the burger as a circle (Paper.js blob in the original); each link has a small round dot that springs in.
8. **Cream footer of questions.** `#F8F6F5` footer, right two-thirds holding five question/answer rows separated by 1px `#CACACA` hairlines, ending in a black bulge and a "back to top" label.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Scope (spec):** the homepage sections observed in the dump, in this
  order and no others: header, menu, hero, case grid, product splash,
  footer, plus the non-visual layers (grid lines, page wipe, intro).
  The cheap v1 build added a "page intro" band and a "services" marquee;
  those are NOT part of the observed homepage and MUST NOT be built.

---

## Visual Language

### Color

The palette is almost entirely neutral. Saturated color appears only on
the three case tiles and (spec) on the menu dots. All values below were
observed in the CSS bundle unless marked (spec).

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#FFFFFF` | Page, hero, case grid; `theme_color` in the web manifest |
| Background (elevated) | `--bg-cream` | `#F8F6F5` | `.Footer`, page-intro bands, services, case-grid base on inner pages |
| Background (subtle) | `--bg-subtle` | `#F4F4F4` | Light text on `.CaseAwardsComponent.Dark`; build uses it for card media fallback |
| Background (ink) | `--bg-ink` | `#191919` | `.DeepDiveSplashModule .innerContainer`; build menu panel (spec) |
| Background (ink 2) | `--bg-ink-2` | `#2A2A2A` | `.CaseContentModule.Dark`; build: 16:9 media panel inside the splash (spec) |
| Background (black) | `--bg-black` | `#000000` | Footer bulge fill, dim overlays |
| Background (grey) | `--bg-grey` | `#F0F0F0` | Case image placeholders; build: column lines (spec reuse) |
| Text (primary) | `--text-primary` | `#000000` | All body and headline text on light surfaces |
| Text (secondary) | `--text-secondary` | `#2C2D2E` | `.Footer .city` and office lines |
| Text (muted) | `--text-muted` | `#C6C5C5` | Observed on copyright/email helper text; FAILS contrast — build uses it only for non-text decoration |
| Text (muted, AA) | `--text-muted-aa` | `#6B6B6B` | (spec) replaces `#C6C5C5` for any readable muted text on white or cream |
| Text (inverse) | `--text-inverse` | `#FFFFFF` | Text on `--bg-ink` |
| Text (inverse muted) | `--text-inverse-muted` | `#B9B9B9` | Observed one-off grey; build: social links and secondary lines in the menu (spec use) |
| Accent (aqua) | `--accent-aqua` | `#AFEEEE` | Case tile 1 |
| Accent (pink) | `--accent-pink` | `#DB7093` | Case tile 2 |
| Accent (coral) | `--accent-coral` | `#F39096` | Case tile 3; build: menu link dots and countdown glyph dot (spec) |
| Accent (hover) | `--accent-hover` | `#DB7093` | (spec) dot color on hovered menu link |
| Border | `--border` | `#CACACA` | `.Footer .right .section` dividers |
| Border (mid) | `--border-mid` | `#C6C5C5` | `.section` borders on inner pages; build: card meta divider (spec) |
| Icon ink | `--icon-ink` | `#1D1F23` | Close-X `.line1`/`.line2` fill |
| Overlay dim | `--overlay-dim` | `rgba(0, 0, 0, 0.4)` | `.overlayContainer .dim` |
| Modal scrim | `--overlay-scrim` | `rgba(0, 0, 0, 0.5)` | Video.js modal; not used by the build |

**Other observed one-off hex values (not used by the build):** `#979797`,
`#DCDCDC`, `#E9E9E9`, `#868686`, `#D8D8D8`, `#D6D6D6`, `#C3C3C3`,
`#FFCC66`, `#66A8CC`, `#2B333F` (Video.js `rgba(43,51,63,.75)`),
`#202020`, `#868685`, `#999999`, `#F9F9F9`.

- **Usage ratios (typical 1440×900 viewport, spec estimate):** at the
  top of the page `--bg-base` ~90 %, `--text-primary` ~5 %, hero blobs
  (aqua/pink/coral at low opacity) ~5 %. Over the whole page: white
  ~55 %, ink ~15 %, cream ~20 %, accents ~10 % (mostly the three tiles).
- **Pairings (WCAG 2.x contrast, computed):**
  - `#000000` on `#FFFFFF` — 21.00 (all hero/case text)
  - `#000000` on `#F8F6F5` — 19.49 (footer questions, emails)
  - `#2C2D2E` on `#F8F6F5` — 12.81 (cities, office lines)
  - `#2C2D2E` on `#FFFFFF` — 13.80
  - `#FFFFFF` on `#191919` — 17.58 (splash title, body, CTA, menu links)
  - `#B9B9B9` on `#191919` — 8.96 (menu socials, splash secondary)
  - `#F39096` on `#191919` — 7.74 (menu dot; non-text)
  - `#000000` on `#AFEEEE` — 16.29 / on `#DB7093` — 6.75 / on `#F39096` — 9.24 (any text placed on tiles)
  - `#FFFFFF` on `#DB7093` — 3.11 (FAILS for body text — the build MUST NOT put white text on the pink tile)
  - `#6B6B6B` on `#F8F6F5` — 4.95; on `#FFFFFF` — 5.33 (muted AA text)
  - `#C6C5C5` on `#F8F6F5` — 1.60 (observed; FAILS — never use for text in the build)
  - `#1D1F23` on `#FFFFFF` — 16.50 (icon)
- **Theme switching:** none. There is no dark mode and no
  `prefers-color-scheme` query. Dark surfaces are section-level
  inversions (`.DeepDiveSplashModule`, `.CaseContentModule.Dark`,
  `.CaseAwardsComponent.Dark`) with white text. Each `section.module`
  carries `data-color="#ffffff"` (or similar) which the page-wipe reads;
  the build keeps `data-color` attributes (uppercase hex) for the wipe.

### Typography

Two licensed self-hosted families drive the whole look: `ClarendonBTWXX-Light`
(display serif) and `nb_internationalpro` light/regular (humanist sans).
Values below are observed computed styles at the desktop size; build
sizes are tokens (see Design Tokens).

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (hero H1) | `var(--font-serif)` (orig. ClarendonBTWXX-Light) | 400 | `var(--fs-hero)` = `clamp(3rem, 5.5556vw, 5rem)`; observed 80px | `0.8` (64/80) | `0` (normal) |
| Display (splash title) | `var(--font-serif)` | 400 | `var(--fs-splash)` = `clamp(2.75rem, 6.25vw, 5.625rem)`; observed 90px | `0.93` (84/90) | `0` |
| H2 (section) | `var(--font-serif)` | 400 | `var(--fs-h2)` = `clamp(1.75rem, 3.125vw, 2.8125rem)`; observed 45px | `1.0` | `0` |
| H3 (case title) | `var(--font-serif)` | 400 | `var(--fs-case)` = `clamp(1.375rem, 1.95vw, 1.75rem)`; observed 28px | `1.13` | `0` |
| City / email (footer) | `var(--font-serif)` | 400 | `var(--fs-city)` = `1.125rem` (18px) | `1.39` (25.02/18) | `0` |
| Lead (hero line above H1) | `var(--font-sans)` light | 300 | `var(--fs-lead)` = `clamp(1.1875rem, 1.5278vw, 1.375rem)`; 19–22px | `1.39` | `0` |
| Body L (splash body) | `var(--font-sans)` light | 300 | `var(--fs-body-l)` = `1.1875rem` (19px) | `1.39` (26.41/19) | `0` |
| Body (default) | `var(--font-sans)` regular | 400 | `var(--fs-body)` = `0.875rem` (14px) | `1.57` | `0` |
| CTA link | `var(--font-sans)` regular | 400 | `var(--fs-cta)` = `0.9375rem` (15px) | `1.29` | `0` |
| Label / menu link | `var(--font-sans)` regular | 400 | `var(--fs-label)` = `0.875rem` (14px); menu links use `var(--fs-menu)` | `1.29` (18.06/14) | `0.05em` (≈0.7px at 14px) |
| Countdown | `var(--font-sans)` regular | 400 | `var(--fs-tag)` = `0.8125rem` (13px) | `1.54` | `0.023em` (≈0.3px) |
| Case tags | `var(--font-sans)` light | 300 | `var(--fs-tag)` = `0.8125rem` (13px) | `1.54` (20.02/13) | `0` |
| Body S / caption / privacy | `var(--font-sans)` regular | 400 | `var(--fs-small)` = `0.75rem` (12px) | `1.5` | `0` |
| Wordmark | `var(--font-sans)` regular | 500 | `var(--fs-wordmark)` = `1rem` (16px) | `1.1` | `0.04em` |
| Mono | — | — | — | — | — (none observed; build uses none) |

**Resolved fluid sizes (px) at 375 / 768 / 1440 viewport widths:**

| Token | 375 | 768 | 1440 |
| --- | --- | --- | --- |
| `--fs-hero` | 48 | 48 | 80 |
| `--fs-splash` | 44 | 48 | 90 |
| `--fs-h2` | 28 | 28 | 45 |
| `--fs-case` | 22 | 22 | 28 |
| `--fs-lead` | 19 | 19 | 22 |
| `--fs-menu` | 28 | 28 | 40 |

(`--fs-menu` = `clamp(1.75rem, 2.7778vw, 2.5rem)` (spec): menu links are
14px in the original's DOM but the visible blob menu shows them large;
the build uses a large serif-free sans list — see Components → Menu.)

**Weight note.** The original serif is a single "Light" cut observed at
`font-weight: 300` and `400`. Besley's lightest Google Fonts weight is
400, so the build uses 400 everywhere the original said 300 or 400 and
MUST NOT request 300 for Besley (the v1 build did; the browser silently
synthesised it).

**Other type rules:**

- `text-transform`: none anywhere except the wordmark (`uppercase`).
- `font-feature-settings`: `"kern" 1, "liga" 1` on body (spec, browser default made explicit). Countdown digit: `font-variant-numeric: tabular-nums` (spec) so the line does not jitter when the number changes.
- `text-wrap: balance` on `.hero-word`, `.splash-title`, `.case-title` (spec); `text-wrap: pretty` on `.splash-body`.
- Hyphenation: `hyphens: manual` everywhere (spec). Never auto-hyphenate serif display lines.
- Split markup: the original animates the hero word through a sprite mask, not per-letter spans. The build wraps the hero word in one mask span (`.hero-word__mask > .hero-word__text`) and animates the whole word; no per-character spans.
- `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` on `html` (spec; light serif on white looks too heavy without it).
- Observed extra trackings in the menu `.label` class: `0.3px`, `0.7px`, `0.9px`. The build uses `0.05em` on 14px labels (≈0.7px) and `0.023em` on 13px counters (≈0.3px).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| ClarendonBTWXX-Light (self-hosted, licensed) | Besley | 400, 500 | `"Besley", Georgia, "Times New Roman", Times, serif` | Besley is a Clarendon revival: same ball terminals, bracketed slab serifs, moderate contrast and wide round bowls; x-height is close to Clarendon Light. 400 is the lightest available cut. |
| nb_internationalprolight (self-hosted, licensed) | Work Sans | 300 | `"Work Sans", "Helvetica Neue", Arial, sans-serif` | Work Sans is a grotesk with similar open apertures, large x-height and flat terminals; its 300 matches NB International Pro Light's colour on screen. |
| nb_internationalproregular (self-hosted, licensed) | Work Sans | 400, 500 | `"Work Sans", "Helvetica Neue", Arial, sans-serif` | Same family as above; 500 only for the wordmark. |
| VideoJS icon font (inlined) | — | — | — | Not needed: the build has no video player. |

Exact head tags (MUST be used verbatim):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Besley:wght@400;500&family=Work+Sans:wght@300;400;500&display=swap" rel="stylesheet">
```

The original sans stack ends in Georgia/Times (a serif fallback for a
sans face). The build does NOT copy that quirk: if Work Sans fails, text
must fall back to Helvetica Neue/Arial, not to a serif.

### Spacing & radius

- **Base unit:** 8px (observed values are mostly multiples of 8, with a
  few raw values: 49px, 63px, 63.4375px, 70.3125px, 71px, 77px).
- **Scale (tokens):** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 16px`,
  `--space-4: 24px`, `--space-5: 32px`, `--space-6: 48px`,
  `--space-7: 64px`, `--space-8: 80px`, `--space-9: 120px` (spec),
  `--space-10: 160px` (spec).
- **Observed one-off spacings kept as tokens:** `--pad-71: 71px` (case
  grid padding-bottom and footer padding-top), `--splash-pad-top: 49px`,
  `--splash-pad-x: 63.4375px`, `--splash-pad-bottom: 63px`.
- **Page gutter:** `--gutter: 4.88281vw`. At 1440 this resolves to the
  observed `70.3125px`; at 375 it is 18.3px; the open menu also uses
  `4.88281%`. Minimum (spec): `max(18px, 4.88281vw)`.
- **Section padding (top / bottom):**

| Section | ≥1024 | 768–1023 | <768 |
| --- | --- | --- | --- |
| `#hero` | `--space-9` / `--space-8` (80, observed margin-bottom) | `--space-9` / `--space-7` | 104px / `--space-6` |
| `#work` | `0` / `--pad-71` (observed) | `0` / `--space-7` | `0` / `--space-6` |
| `#product` outer | `--space-8` / `--space-9` | `--space-7` / `--space-8` | `--space-6` / `--space-7` |
| `#product` inner | `49px 63.4375px 63px` (observed) | `--space-6 --space-5 --space-6` | `--space-5 --space-4 --space-5` |
| `footer` | `--pad-71` / `--space-5` | `--space-7` / `--space-5` | `--space-6` / `--space-4` |

- **Radii:** `--radius-none: 0` (default everywhere: tiles, splash,
  media panels are square); `--radius-sm: 2px` (Video.js controls; build:
  focus ring corners only); `--radius-pill: 25px` (observed pill; build:
  not used); `--radius-round: 50%` (countdown circle, scroll dot, menu
  dots, burger hit area).
- **Shadows:** one observed production shadow, `--shadow-media:
  0 32px 64px 0 rgba(0, 0, 0, 0.4)`, on
  `.CaseContentModule .grid .Desktop .imageContainer` (inner pages).
  The homepage sections observed have NO shadow. The build uses
  `--shadow-media` only on the hovered case tile (spec) and MUST NOT
  put it on the product splash (the v1 build did).
- **Borders / hairlines:** `--hairline: 1px solid #CACACA` between footer
  rows; `--grid-line: 1px solid #F0F0F0` (spec) for column lines;
  otherwise borderless.
- **Z-index layers:**

| Layer | Token | Value |
| --- | --- | --- |
| Column lines overlay | `--z-grid` | 0 |
| Page content (`main`, `footer`) | `--z-content` | 1 |
| Header logo | `--z-header` | 40 |
| Menu overlay | `--z-menu` | 50 |
| Burger / close button (above menu) | `--z-burger` | 60 |
| Page wipe | `--z-wipe` | 70 |
| Intro overlay | `--z-intro` | 80 |
| Skip link | `--z-skip` | 100 |

### Iconography

- **Style:** filled single-color shapes, hand-drawn feel, no outline
  icon set. No icon library (no Lucide/Phosphor/Heroicons).
- **Sizes:** burger 17×10, close 34×34 (drawn at 18×18 inside a 44×44
  hit area in the build), countdown glyph 22×22, play/pause bars 19×15,
  scroll dot 8×8, menu dot 8×8 (spec), CTA arrow none.
- **Logo:** the original is a 17-path SVG wordmark (`viewBox="0 0 1076 610"`,
  rendered 68×39) in stacked rows. The build MUST NOT trace or redraw
  it; it uses a plain text wordmark (see Components → Wordmark).
- **Inventory for the build (all written for the build, simple geometry):**

| Icon | Class | viewBox | Build SVG body | Fill / stroke |
| --- | --- | --- | --- | --- |
| Burger (asymmetric, observed 16/16/12 bars at y 0/4/8) | `.burger__icon` | `0 0 17 10` | `<rect x="0" y="0" width="16" height="1.5"/><rect x="0" y="4.25" width="16" height="1.5"/><rect x="0" y="8.5" width="12" height="1.5"/>` | `fill="currentColor"` |
| Close X | `.burger__close` | `0 0 18 18` | `<path d="M1 1 L17 17 M17 1 L1 17"/>` | `stroke="currentColor" stroke-width="1.5" stroke-linecap="square" fill="none"` |
| Countdown glyph (envelope + dot) | `.countdown__icon` | `0 0 22 22` | `<rect x="1.5" y="4.5" width="19" height="13" fill="#FFFFFF" stroke="#000000" stroke-width="1"/><path d="M2 5.5 L11 12 L20 5.5" fill="none" stroke="#000000" stroke-width="1"/><circle cx="17.5" cy="16.5" r="3.5" fill="#F39096"/>` | as written |
| Play/pause bars (3 bars, last shorter) | `.media-toggle__icon` | `0 0 19 15` | playing: `<rect x="0" y="0" width="16" height="2" /><rect x="0" y="6.5" width="16" height="2"/><rect x="0" y="13" width="10" height="2"/>`; paused: same but bars 2 and 3 `width="10"` and `width="16"` swapped (spec) | `fill="currentColor"` |
| Footer bulge | `.footer__bulge` | `0 0 1440 56` | `<path d="M0,56 C360,56 480,0 720,0 C960,0 1080,56 1440,56 Z"/>` | `fill="#000000"`, `preserveAspectRatio="none"` |

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --bg-base: #FFFFFF;
  --bg-cream: #F8F6F5;
  --bg-subtle: #F4F4F4;
  --bg-ink: #191919;
  --bg-ink-2: #2A2A2A;
  --bg-black: #000000;
  --bg-grey: #F0F0F0;
  --text-primary: #000000;
  --text-secondary: #2C2D2E;
  --text-muted: #C6C5C5;          /* decoration only: fails contrast */
  --text-muted-aa: #6B6B6B;       /* (spec) readable muted text */
  --text-inverse: #FFFFFF;
  --text-inverse-muted: #B9B9B9;
  --accent-aqua: #AFEEEE;
  --accent-pink: #DB7093;
  --accent-coral: #F39096;
  --accent-hover: #DB7093;
  --border: #CACACA;
  --border-mid: #C6C5C5;
  --icon-ink: #1D1F23;
  --overlay-dim: rgba(0, 0, 0, 0.4);
  --overlay-scrim: rgba(0, 0, 0, 0.5);

  /* ---------- type ---------- */
  --font-serif: "Besley", Georgia, "Times New Roman", Times, serif;
  --font-sans: "Work Sans", "Helvetica Neue", Arial, sans-serif;
  --fs-hero: clamp(3rem, 5.5556vw, 5rem);          /* 48 / 48 / 80 */
  --fs-splash: clamp(2.75rem, 6.25vw, 5.625rem);   /* 44 / 48 / 90 */
  --fs-h2: clamp(1.75rem, 3.125vw, 2.8125rem);     /* 28 / 28 / 45 */
  --fs-case: clamp(1.375rem, 1.95vw, 1.75rem);     /* 22 / 22 / 28 */
  --fs-menu: clamp(1.75rem, 2.7778vw, 2.5rem);     /* 28 / 28 / 40 */
  --fs-lead: clamp(1.1875rem, 1.5278vw, 1.375rem); /* 19 / 19 / 22 */
  --fs-body-l: 1.1875rem;   /* 19px */
  --fs-city: 1.125rem;      /* 18px */
  --fs-wordmark: 1rem;      /* 16px */
  --fs-cta: 0.9375rem;      /* 15px */
  --fs-body: 0.875rem;      /* 14px */
  --fs-label: 0.875rem;     /* 14px */
  --fs-tag: 0.8125rem;      /* 13px */
  --fs-small: 0.75rem;      /* 12px */
  --lh-hero: 0.8;
  --lh-splash: 0.93;
  --lh-head: 1.13;
  --lh-text: 1.39;
  --lh-body: 1.57;
  --lh-label: 1.29;
  --ls-label: 0.05em;
  --ls-count: 0.023em;
  --ls-wordmark: 0.04em;

  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 48px;
  --space-7: 64px;
  --space-8: 80px;
  --space-9: 120px;
  --space-10: 160px;
  --pad-71: 71px;
  --splash-pad-top: 49px;
  --splash-pad-x: 63.4375px;
  --splash-pad-bottom: 63px;
  --gutter: max(18px, 4.88281vw);
  --col-gap: 5.988%;
  --header-h: 104px;

  /* ---------- radius, border, shadow ---------- */
  --radius-none: 0;
  --radius-sm: 2px;
  --radius-pill: 25px;
  --radius-round: 50%;
  --hairline: 1px solid #CACACA;
  --grid-line: 1px solid #F0F0F0;
  --shadow-media: 0 32px 64px 0 rgba(0, 0, 0, 0.4);
  --focus-ring: 2px solid currentColor;
  --focus-offset: 4px;

  /* ---------- motion ---------- */
  --ease-ui: cubic-bezier(0.25, 0.46, 0.45, 0.94);   /* observed (Video.js controls) */
  --ease-out: cubic-bezier(0.215, 0.61, 0.355, 1);   /* (spec) ≈ Power2.easeOut */
  --ease-out-strong: cubic-bezier(0.165, 0.84, 0.44, 1); /* (spec) ≈ Power3.easeOut */
  --ease-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);   /* (spec) */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);      /* (spec) dot spring */
  --dur-1: 200ms;
  --dur-2: 300ms;
  --dur-3: 500ms;
  --dur-4: 700ms;
  --dur-5: 1000ms;
  --dur-word: 2800ms;      /* (spec) hero word hold time */

  /* ---------- layers ---------- */
  --z-grid: 0;
  --z-content: 1;
  --z-header: 40;
  --z-menu: 50;
  --z-burger: 60;
  --z-wipe: 70;
  --z-intro: 80;
  --z-skip: 100;
}

/* Breakpoints (mobile-first, min-width), cannot be custom properties:
   --bp-md:  @media (min-width: 768px)
   --bp-lg:  @media (min-width: 1024px)
   --bp-xl:  @media (min-width: 1440px)
   short desktop: @media (min-width: 1024px) and (max-height: 769px)  */
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. Inner width is always
  `100vw - 2 × --gutter`. Above 1440 the gutter keeps growing with
  `4.88281vw` (observed percentage system); nothing is capped.
- **Page gutter:** `--gutter` = `max(18px, 4.88281vw)` → 18.3px at 375,
  37.5px at 768, 50px at 1024, 70.3px at 1440.
- **Grid:** the original has a six-column base (`.col-1` × 6 in the
  `.DebugGrid`) and lays content in three `.col-2` columns. Case-grid
  columns are `29.3413173724%` wide with `5.988%` gaps
  (3 × 29.3413 + 2 × 5.988 = 100). Build rule:

```css
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--col-gap);           /* 5.988% of the inner width */
}
.grid-6 {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  column-gap: var(--col-gap);
}
```

  At <768 `.grid-3` becomes `grid-template-columns: 1fr` with
  `row-gap: var(--space-6)`. `.grid-6` becomes 2 columns.
- **Column lines:** `.grid-lines` is `position: fixed; inset: 0
  var(--gutter); display: grid` with the same columns as `.grid-3`;
  each `.grid-lines__col` has `border-left: var(--grid-line)` and the
  last also `border-right: var(--grid-line)`. Because of the 5.988 %
  gap this draws six lines at ≥768 (left and right edge of each column).
  At <768 (spec) it shows two columns with no gap: three lines (left,
  middle, right).
- **Breakpoints (observed min-width system):** 412, 640, 768, 769, 900,
  1024, 1025, 1440, 1850, 2550 px, plus `min-height: 770` checks. The
  build is **mobile-first** and uses only these four queries:

| Name | Query | Use |
| --- | --- | --- |
| base | (none) | 320–767 |
| md | `@media (min-width: 768px)` | tablet, 3-col grid starts |
| lg | `@media (min-width: 1024px)` | desktop paddings, footer 2+4 split |
| xl | `@media (min-width: 1440px)` | large desktop (sizes reach their clamp max) |
| short | `@media (min-width: 1024px) and (max-height: 769px)` | hero min-height drops to 640px |

- **Vertical rhythm:** no baseline grid in the original; spacing is
  raw pixel margins. The build uses only the `--space-*` and observed
  one-off tokens above.

**Page flow, top to bottom:** `.skip-link` → `.grid-lines` (fixed,
behind) → `header.site-header` (wordmark left, burger right) →
`nav#menu` (hidden overlay) → `div.page-wipe` (hidden) → `main#main`
containing `#hero`, `#work`, `#product` → `footer#contact` →
`div.intro` (load overlay, removed after use).

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard users jump to `#main`.
- **Box:** `position: absolute; left: var(--gutter); top: -100px;`
  `z-index: var(--z-skip)`; on `:focus` `top: var(--space-3)`.
- **Contents:** `<a class="skip-link" href="#main">` — `--fs-label`
  sans 400, `--text-inverse` on `--bg-ink`, padding `--space-2 --space-3`,
  copy `a11y.skip`.

### 1. Column lines (`.grid-lines`)

- **Purpose:** the faint structural lines that read through white
  sections (signature trait 3).
- **Box:** `position: fixed; top: 0; bottom: 0; left: var(--gutter);
  right: var(--gutter); z-index: var(--z-grid); pointer-events: none;`
  `aria-hidden="true"`.
- **Grid placement:** three `div.grid-lines__col` in `.grid-3` geometry
  (≥768); two columns, `column-gap: 0` (<768).
- **Decoration:** `border-left: var(--grid-line)` on every column;
  `border-right: var(--grid-line)` on the last.
- **Motion:** none. Lines are static.
- **Responsive:** see placement. Never visible over `#product .splash`
  or the footer because those have opaque backgrounds and sit at
  `--z-content`.

### 2. Header (`header.site-header`)

- **Purpose:** wordmark and menu trigger.
- **Box:** `position: absolute; top: 0; left: 0; right: 0;`
  `height: var(--header-h)` (104px, spec); padding
  `var(--space-5) var(--gutter) 0` (32px top); `z-index: var(--z-header)`;
  transparent background. The header scrolls away with the page
  (observed: `.logo` is absolutely positioned at the top-left).
- **Contents:**
  1. `a.wordmark` (href `#top`, `aria-label` from `a11y.home`) —
     two stacked `span.wordmark__line` reading `brand.line1` and
     `brand.line2`, `--font-sans` 500, `--fs-wordmark`, `line-height 1.1`,
     `letter-spacing: var(--ls-wordmark)`, uppercase, `--text-primary`,
     left-aligned at `--gutter`. Starts at `opacity: 0` and fades in
     during the intro (motion `logo-fade`).
  2. `button.burger` — see Components → Burger. It is NOT inside the
     header's flow: it is `position: fixed; top: var(--space-4);
     right: calc(var(--gutter) - 13px)` (spec, so the 17px icon's right
     edge aligns to the gutter inside a 44px hit area),
     `z-index: var(--z-burger)`.
- **Responsive:** identical at all widths; burger visible at all widths
  (spec: the original's menu is reachable only through the burger).

### 3. Menu overlay (`nav#menu.menu`)

- **Purpose:** full-screen navigation (Work, Services, About, Stories,
  Product) plus three text social links.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu);`
  `background: var(--bg-ink); color: var(--text-inverse);`
  `padding: var(--space-9) var(--gutter) var(--space-6);` overflow-y auto.
  Hidden state: `visibility: hidden; clip-path: circle(0px at var(--mx) var(--my));`
  where `--mx/--my` are the burger's center (set by JS). Open state
  (`.menu.is-open`): `visibility: visible; clip-path: circle(150vmax at var(--mx) var(--my));`
  `transition: clip-path var(--dur-4) var(--ease-in-out), visibility 0s`.
- **Grid placement:**
  - ≥1024: `.grid-6`; `.menu__left` spans columns 1–2,
    `.menu__right` spans columns 4–6. Both top-aligned at
    `calc(50vh - 160px)` (spec) via `align-content: center` on the nav.
  - 768–1023: `.menu__left` columns 1–3, `.menu__right` 4–6.
  - <768: single column, `.menu__left` above `.menu__right`, gap
    `--space-6`.
- **Contents (in order):**
  1. `.menu__left > p.menu__wordmark` — same two-line wordmark as the
     header (`--text-inverse`), `aria-hidden="true"`.
  2. `.menu__left > p.menu__tagline` — `--font-sans` 300, `--fs-body-l`,
     `--lh-text`, `--text-inverse`, max-width 28ch, copy `menu.tagline`,
     margin-top `--space-4`.
  3. `.menu__right > ul.menu__list` — five `li > a.menu__link`, each
     `display: flex; align-items: center; gap: var(--space-4);`
     `padding: var(--space-2) 0;` holding `span.menu__dot` (8×8,
     `--radius-round`, `--accent-coral`) and `span.menu__label`
     (`--font-sans` 400, `--fs-menu`, line-height 1.2, `--text-inverse`).
     Copy keys `nav.work` … `nav.product`. Hrefs: `#work`, `#work`,
     `#product`, `#contact`, `#product` (in-page targets, spec).
  4. `.menu__right > ul.menu__social` — three inline `a` text links,
     `--fs-small` sans 400, `--text-inverse-muted`, gap `--space-5`,
     margin-top `--space-6`; copy `nav.social1..3`; `href="#"` with
     `aria-disabled="true"` (spec: no external links in the sample).
- **Decoration:** none besides the dots.
- **Motion:** `menu-open` timeline (JS-driven animations), dots
  `hm-dot-in` with stagger.
- **Responsive:** see placement; at <768 `--fs-menu` resolves to 28px.

### 4. Page wipe (`div.page-wipe`)

- **Purpose:** stand-in for the Paper.js `PageWipe` canvas: a color
  curtain that covers the screen when an in-page link is followed.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-wipe);`
  `pointer-events: none; background: var(--wipe-color, #FFFFFF);`
  `clip-path: circle(0px at var(--wx, 50%) var(--wy, 50%));`
  `aria-hidden="true"`.
- **Motion:** `page-wipe` timeline (see Behavior & State).

### 5. Hero (`section#hero.hero`, `data-color="#FFFFFF"`)

- **Purpose:** above-the-fold statement: counter, ambient animation,
  one-line lead and one serif word.
- **Box:** `position: relative; min-height: 100svh;` (`100vh` fallback),
  `padding: calc(var(--header-h) + var(--space-3)) var(--gutter) var(--space-8);`
  `display: grid; grid-template-rows: auto 1fr auto;`
  `background: transparent` (white body shows through so the column
  lines are visible); overflow hidden.
- **Grid placement:**
  - Row 1: `.countdown` — left-aligned at the gutter (column 1 start).
  - Row 2: `.hero__media` — the ambient animation. ≥768: it spans
    columns 2–3 of `.grid-3` (`grid-column: 2 / 4` inside an inner
    `.grid-3` wrapper), `align-self: center`, `aspect-ratio: 16 / 10`
    (spec). <768: full inner width, `aspect-ratio: 4 / 3`, margin
    `--space-6 0 --space-4`.
  - Row 3: `.hero__headline` — bottom-left, column 1 start, max-width
    none (the word may extend over column 2).
- **Contents:**
  1. `p.countdown` — inline-flex, gap `--space-3`, `align-items: center`.
     Children: `svg.countdown__icon` (22×22, see Iconography),
     `span.countdown__text` (`--font-sans` 400, `--fs-tag`,
     `letter-spacing: var(--ls-count)`, `--text-primary`,
     `font-variant-numeric: tabular-nums`) — text is built by JS from
     `hero.count.many` / `hero.count.one` / `hero.count.zero`.
     No-JS fallback text: `hero.count.fallback`.
  2. `div.hero__media` (`aria-hidden="true"`) — three
     `span.blob` children (`.blob--a`, `.blob--b`, `.blob--c`) on a
     transparent background; recipe in Assets → Substitution plan.
     Animation `hm-drift-a/b/c`.
  3. `div.hero__headline`:
     - `p.hero__lead` — `--font-sans` 300, `--fs-lead`, `--lh-text`,
       `--text-primary`, copy `hero.lead`, margin-bottom `--space-3`.
       The original marks this line up as an `h3`; the build uses `p`
       (it is not a section heading).
     - `h1.hero__word` — `--font-serif` 400, `--fs-hero`,
       `line-height: var(--lh-hero)`, `padding-bottom: 0.12em` (so
       descenders are not clipped by the mask), `--text-primary`,
       left-aligned. Markup:
       `<h1 class="hero__word"><span class="visually-hidden">{hero.h1.sr}</span><span class="hero__mask" aria-hidden="true"><span class="hero__text">{hero.word.1}</span></span></h1>`.
       Words rotate through `hero.word.1..4` (spec, see Behavior).
  4. `div.scroll-dot` (`aria-hidden="true"`) — 8×8 black circle,
     `position: absolute; right: calc(var(--gutter) - 4px); bottom: var(--space-8);`
     animated by `hm-scroll-dot`. Hidden (`opacity: 0`) once
     `window.scrollY > 40`.
- **Decoration:** column lines visible behind everything.
- **Motion:** `intro` timeline (lead fade, word rise), `hero-word`
  rotator, blobs drift, scroll dot loop.
- **Responsive:**
  - <768: `.hero__media` full width; `--fs-hero` 48px; scroll dot at
    `right: 8px; bottom: var(--space-6)`.
  - short desktop (`max-height: 769px`): `min-height: 640px`.

### 6. Case grid (`section#work.cases`, `data-color="#FFFFFF"`)

- **Purpose:** three featured projects and a link to all work.
- **Box:** `position: relative; padding: 0 var(--gutter) var(--pad-71);`
  transparent background (column lines visible), `z-index: var(--z-content)`.
- **Grid placement:** `ul.cases__grid.grid-3` — one `li.case` per
  column at ≥768; stacked single column at <768 with
  `row-gap: var(--space-6)`.
- **Contents:**
  1. `h2.visually-hidden` — copy `work.heading` (the original has no
     visible heading here; the hidden h2 keeps the outline valid).
  2. Three `li.case` → `a.case__link` (block, `href="#work"`):
     - `div.case__media` — `aspect-ratio: 4 / 5` (spec),
       background `--accent-aqua` / `--accent-pink` / `--accent-coral`
       for cards 1/2/3, `position: relative; overflow: hidden`,
       holds an inline SVG illustration (`.case__art`, recipe in
       Substitution plan) and `span.case__eye` (hover eye, hidden by
       default).
     - `p.case__tags` — `--font-sans` 300, `--fs-tag`, `line-height 1.54`,
       `--text-primary`, margin-top `--space-4`; copy `case.N.tags`.
     - `h3.case__title` — `--font-serif` 400, `--fs-case`,
       `--lh-head`, `--text-primary`, margin-top `--space-2`,
       max-width 18ch; copy `case.N.title`.
  3. `div.cases__spacer` — height `--space-6`.
  4. `p.cases__all` → `a.text-link` — `--font-sans` 400, `--fs-cta`,
     `--text-primary`, left-aligned on column 1 (NOT centered); copy
     `work.all`; underline component (see Components → Text link).
- **Decoration:** none; tiles are flat colour, square corners.
- **Motion:** `reveal` (stagger 120ms per card); hover lift + eye.
- **Responsive:** <768 stacked; tags and title unchanged sizes
  except `--fs-case` 22px.

### 7. Product splash (`section#product.splash`, `data-color="#191919"`)

- **Purpose:** the product-team service pitch on a near-black block.
- **Box (outer):** `padding: var(--space-8) var(--gutter) var(--space-9);`
  transparent (column lines show either side of the block on desktop).
- **Box (inner `.splash__inner`):** `background: var(--bg-ink);`
  `color: var(--text-inverse);`
  `padding: var(--splash-pad-top) var(--splash-pad-x) var(--splash-pad-bottom);`
  `position: relative; z-index: var(--z-content);` no shadow, square.
- **Grid placement (inside `.splash__inner`, `.grid-6` at ≥1024):**
  - `h2.splash__title`: columns 1–4.
  - `.splash__media`: columns 1–6 (full inner width), row 2.
  - `.splash__toggle`: column 1, row 3.
  - `p.splash__body`: columns 1–3, row 4.
  - `p.splash__cta`: column 1–2, row 5.
  - 768–1023: title columns 1–6; body columns 1–4.
  - <768: everything single column.
- **Contents:**
  1. `h2.splash__title` — `--font-serif` 400, `--fs-splash`,
     `--lh-splash`, `--text-inverse`, left-aligned, max-width 12ch;
     copy `splash.title` (two lines at 1440).
  2. `div.splash__spacer` — height `--space-6`.
  3. `div.splash__media` — `aspect-ratio: 16 / 9` (observed 56.25 %
     padding-top), background `--bg-ink-2`, overflow hidden,
     `aria-hidden="true"`; contains three `span.orb` (recipe in
     Substitution plan) animated by `hm-orb-float`.
  4. `button.splash__toggle` (play/pause) — see Components →
     Media toggle; margin-top `--space-3`.
  5. `p.splash__body` — `--font-sans` 300, `--fs-body-l`, `--lh-text`,
     `--text-inverse`, margin-top `--space-5`, max-width 34ch;
     copy `splash.body`.
  6. `p.splash__cta > a.text-link.text-link--inverse` — `--fs-cta`,
     `--text-inverse`, margin-top `--space-5`; copy `splash.cta`.
- **Decoration:** none.
- **Motion:** `reveal` on the inner block; orbs float; toggle pauses.
- **Responsive:** inner padding per Spacing table; title 44px at 375.

### 8. Footer (`footer#contact.footer`, `data-color="#F8F6F5"`)

- **Purpose:** contact prompts, jobs, offices, back-to-top, legal.
- **Box:** `background: var(--bg-cream);`
  `padding: var(--pad-71) var(--gutter) 0; position: relative;`
  `z-index: var(--z-content);` color `--text-primary`.
- **Grid placement (`.footer__grid.grid-6`):**
  - ≥1024: `.footer__left` columns 1–2 (holds a visually-hidden
    `h2` only — observed left column is an empty lazy-load spacer);
    `.footer__right` columns 3–6.
  - <1024: `.footer__left` hidden visually (h2 stays for SR);
    `.footer__right` columns 1–6 / full width.
- **Contents of `.footer__right` (five `div.footer__row`, each
  `padding: var(--space-4) 0; border-top: var(--hairline);` the last
  also `border-bottom: var(--hairline)`):**
  1. `p.footer__ask` (`--font-sans` 400, `--fs-label`, `--text-primary`)
     copy `footer.q1` + `a.footer__mail` (`--font-serif` 400,
     `--fs-city`, `--lh-text`, `--text-primary`, href
     `mailto:` + `footer.a1`) copy `footer.a1`.
  2. same with `footer.q2` / `footer.a2`.
  3. same with `footer.q3` / `footer.a3` (href `#contact`).
  4. same with `footer.q4` / `footer.a4` (href `#contact`).
  5. `footer.q5` + `ul.offices` — ≥768 `display: grid;
     grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: var(--space-4);`
     <768 2 columns, row-gap `--space-4`. Each `li.office` holds
     `p.office__city` (`--font-serif` 400, `--fs-city`, `--text-secondary`)
     and `p.office__lines` (`--font-sans` 300, `--fs-tag`, line-height
     1.54, `--text-secondary`), copy `footer.office.N.city` /
     `.lines`. Office cells are plain text, not links (spec).
  Each row at ≥768 is a 2-column grid: ask in the first 1/3,
  answer in the remaining 2/3 (`grid-template-columns: 1fr 2fr`),
  baseline-aligned. <768 stacked with `--space-2` gap.
- **Bottom bar (`.footer__bottom`):** `position: relative;`
  `margin-top: var(--space-8); padding: var(--space-4) 0 var(--space-5);`
  `display: flex; justify-content: space-between; align-items: flex-end;`
  - `svg.footer__bulge` — absolutely positioned at the bottom edge,
    `left: calc(-1 * var(--gutter)); width: 100vw; height: 56px;`
    `transform-origin: 50% 100%; transform: scaleY(0);` grows on
    back-to-top hover/focus (`bulge-grow`).
  - `button.back-to-top` — `--font-sans` 400, `--fs-label`,
    `--text-primary`, copy `footer.top`; contains `span.back-to-top__label`
    that starts at `translateY(32px); opacity: 0` and slides in when the
    footer is revealed (observed `matrix(1,0,0,1,0,32)` → identity).
  - `p.footer__legal` — `--fs-small`, `--text-muted-aa`; copy
    `footer.legal` + `a` copy `footer.privacy` (href `#`).
- **Responsive:** see placement.

### 9. Intro overlay (`div.intro`)

- **Purpose:** the one-time load veil (observed `.Intro` with title +
  body, opacity 0 by default). The build uses it as the load cover.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-intro);`
  `background: var(--bg-base); display: grid; place-content: center start;`
  `padding: 0 var(--gutter);` `aria-hidden="true"`.
- **Contents:** `p.intro__title` (`--font-serif` 400, `--fs-h2`,
  copy `intro.title`), `p.intro__body` (`--font-sans` 300,
  `--fs-body-l`, max-width 32ch, copy `intro.body`).
- **Motion:** `intro` timeline step 1–2; after it ends the element gets
  `hidden`.
- **No-JS:** `html:not(.js) .intro { display: none; }`.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <div class="grid-lines" aria-hidden="true">
    <div class="grid-lines__col"></div><div class="grid-lines__col"></div><div class="grid-lines__col"></div>
  </div>
  <header class="site-header" id="top">
    <a class="wordmark" href="#top" aria-label="">
      <span class="wordmark__line"></span><span class="wordmark__line"></span>
    </a>
  </header>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="">
    <svg class="burger__icon" viewBox="0 0 17 10"></svg>
    <svg class="burger__close" viewBox="0 0 18 18"></svg>
  </button>
  <nav class="menu" id="menu" aria-label="" hidden>
    <div class="menu__grid grid-6">
      <div class="menu__left">
        <p class="menu__wordmark" aria-hidden="true"><span></span><span></span></p>
        <p class="menu__tagline"></p>
      </div>
      <div class="menu__right">
        <ul class="menu__list">
          <li><a class="menu__link" href="#work"><span class="menu__dot"></span><span class="menu__label"></span></a></li>
          <!-- ×5 -->
        </ul>
        <ul class="menu__social"><li><a href="#" aria-disabled="true"></a></li><!-- ×3 --></ul>
      </div>
    </div>
  </nav>
  <div class="page-wipe" aria-hidden="true"></div>
  <main id="main">
    <section class="hero" id="hero" data-color="#FFFFFF" aria-labelledby="hero-title">
      <p class="countdown"><svg class="countdown__icon"></svg><span class="countdown__text"></span></p>
      <div class="hero__stage grid-3"><div class="hero__media" aria-hidden="true">
        <span class="blob blob--a"></span><span class="blob blob--b"></span><span class="blob blob--c"></span>
      </div></div>
      <div class="hero__headline">
        <p class="hero__lead"></p>
        <h1 class="hero__word" id="hero-title"><span class="visually-hidden"></span><span class="hero__mask" aria-hidden="true"><span class="hero__text"></span></span></h1>
      </div>
      <div class="scroll-dot" aria-hidden="true"></div>
    </section>
    <section class="cases" id="work" data-color="#FFFFFF" aria-labelledby="work-title">
      <h2 class="visually-hidden" id="work-title"></h2>
      <ul class="cases__grid grid-3">
        <li class="case case--aqua reveal"><a class="case__link" href="#work">
          <div class="case__media"><svg class="case__art"></svg><span class="case__eye"><span class="case__pupil"></span></span></div>
          <p class="case__tags"></p><h3 class="case__title"></h3>
        </a></li>
        <!-- .case--pink, .case--coral -->
      </ul>
      <div class="cases__spacer"></div>
      <p class="cases__all"><a class="text-link" href="#work"></a></p>
    </section>
    <section class="splash" id="product" data-color="#191919" aria-labelledby="splash-title">
      <div class="splash__inner grid-6 reveal">
        <h2 class="splash__title" id="splash-title"></h2>
        <div class="splash__media" aria-hidden="true"><span class="orb orb--a"></span><span class="orb orb--b"></span><span class="orb orb--c"></span></div>
        <button class="splash__toggle" type="button" aria-pressed="false" aria-label=""><svg class="media-toggle__icon"></svg></button>
        <p class="splash__body"></p>
        <p class="splash__cta"><a class="text-link text-link--inverse" href="#product"></a></p>
      </div>
    </section>
  </main>
  <footer class="footer" id="contact" data-color="#F8F6F5">
    <div class="footer__grid grid-6">
      <div class="footer__left"><h2 class="visually-hidden"></h2></div>
      <div class="footer__right">
        <div class="footer__row"><p class="footer__ask"></p><a class="footer__mail" href="mailto:"></a></div>
        <!-- ×4 -->
        <div class="footer__row"><p class="footer__ask"></p><ul class="offices"><li class="office"><p class="office__city"></p><p class="office__lines"></p></li><!-- ×4 --></ul></div>
      </div>
    </div>
    <div class="footer__bottom">
      <svg class="footer__bulge" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true"></svg>
      <button class="back-to-top" type="button"><span class="back-to-top__label"></span></button>
      <p class="footer__legal"><span></span> <a href="#"></a></p>
    </div>
  </footer>
  <div class="intro" aria-hidden="true"><p class="intro__title"></p><p class="intro__body"></p></div>
  <script src="../../js/hellomonday/script.js" defer></script>
</body>
```

---

## Components

### Wordmark (`a.wordmark`)

- **Purpose:** studio name, home link. Replaces the original 17-path
  SVG logo with live text (never an SVG `<text>` inside a fixed
  viewBox — the v1 build did that and the second line was clipped to
  "MONDA" at every width).
- **Anatomy:** `a.wordmark > span.wordmark__line × 2` (`display: block`).
- **Size:** `--fs-wordmark` (16px), line-height 1.1 → block ≈ 68×36px,
  matching the observed 68×39 footprint. `white-space: nowrap`.
- **Tokens:** `--font-sans` 500, uppercase, `--ls-wordmark`,
  `--text-primary` (header) / `--text-inverse` (menu).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | none | `opacity var(--dur-3) var(--ease-out)` |
| Hover | none | `--text-primary` | none | none | — (no hover state observed) |
| Focus-visible | none | `--text-primary` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | none | none |
| Active / pressed | none | `--text-primary` | none | `translateY(1px)` (spec) | `transform 100ms linear` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Burger (`button.burger`)

- **Purpose:** opens/closes `#menu`.
- **Anatomy:** `button.burger > svg.burger__icon + svg.burger__close`.
- **Size:** hit area 44×44 (`display: grid; place-items: center;`),
  burger icon 17×10, close icon 18×18. Border none, background none,
  `border-radius: var(--radius-round)`.
- **Color:** `color: #FFFFFF` with `mix-blend-mode: difference` (spec)
  so the icon reads black on white surfaces and white on the dark
  splash/menu without JS. When the menu is open the close icon is
  white on `--bg-ink`.
- **Swap:** closed → `.burger__icon` visible, `.burger__close`
  `opacity: 0; transform: rotate(-45deg) scale(0.6)`. Open
  (`[aria-expanded="true"]`) → icon `opacity: 0; transform: scaleX(0)`,
  close `opacity: 1; transform: none`. Transition
  `opacity var(--dur-2) var(--ease-out), transform var(--dur-2) var(--ease-out)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#FFFFFF` + difference blend | none | none | as above |
| Hover | none | same | none | `.burger__icon rect:last-child` widens 12 → 16 (spec; `transform: scaleX(1.333)`, origin left) | `transform var(--dur-1) var(--ease-ui)` |
| Focus-visible | none | same | `outline: 2px solid #FFFFFF; outline-offset: 2px` (blend makes it read on both surfaces) | none | none |
| Active / pressed | none | same | none | `scale(0.92)` | `transform 100ms linear` |
| Open (current) | none | white on ink | none | icons swapped | as above |

### Menu link (`a.menu__link`)

- **Anatomy:** `a.menu__link > span.menu__dot + span.menu__label`.
- **Sizes:** dot 8×8, gap `--space-4`, label `--fs-menu`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-inverse` | none | dot `scale(1)` | `transform var(--dur-1) var(--ease-ui), color var(--dur-1)` |
| Hover | none | `--text-inverse` | none | dot `scale(1.75)`, dot color `--accent-hover`; label `translateX(6px)` | same |
| Focus-visible | none | `--text-inverse` | `outline: 2px solid #FFFFFF; outline-offset: 6px` | same as hover | same |
| Active / pressed | none | `--text-inverse-muted` | none | label `translateX(4px)` | 100ms |
| Current (`aria-current="true"`, spec: the link of the section in view when menu opened) | none | `--text-inverse` | none | dot `scale(1.75)` | — |

### Text link (`a.text-link`)

- **Purpose:** "View all"-type and CTA links (observed
  `.DeepDiveSplashModule .cta a:after { display: block }`).
- **Anatomy:** inline-block `a` with `::after` underline:
  `content: ""; display: block; height: 1px; background: currentColor;`
  `margin-top: 4px; transform: scaleX(1); transform-origin: left;`
- **Sizes:** `--fs-cta`, line-height `--lh-label`, padding-bottom 2px.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` (inverse variant `--text-inverse`) | `::after` 1px line full width | `::after scaleX(1)` | `transform var(--dur-3) var(--ease-out-strong)` |
| Hover | none | same | line | `::after` animates `scaleX(1) → scaleX(0)` with origin right, then back to 1 with origin left (keyframes `hm-underline`, 600ms) | keyframes |
| Focus-visible | none | same | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | as hover | — |
| Active / pressed | none | `--text-muted-aa` (inverse: `--text-inverse-muted`) | line | none | 100ms |
| Disabled | n/a | n/a | n/a | n/a | n/a |

### Case card (`li.case`)

- **Anatomy:** `li.case > a.case__link > (div.case__media > svg.case__art + span.case__eye > span.case__pupil) + p.case__tags + h3.case__title`.
- **Sizes:** media `aspect-ratio: 4 / 5`; eye 40×40 circle
  (`--bg-base`, 1px `#000000` border) at `top: var(--space-3); right: var(--space-3)`;
  pupil 14×14 `#000000` circle centered.
- **Tokens:** tile bg `--accent-aqua|pink|coral`; text `--text-primary`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | tile color | `--text-primary` | none | media `translateY(0)`; eye `scale(0)` | `transform var(--dur-3) var(--ease-out-strong), box-shadow var(--dur-3) var(--ease-out)` |
| Hover (pointer: fine only) | tile color | same | none | media `translateY(-8px)`, `box-shadow: var(--shadow-media)` at 40 % (spec: `0 32px 64px 0 rgba(0, 0, 0, 0.16)`); art `scale(1.04)`; eye `scale(1)`, pupil follows pointer (±6px) | same |
| Focus-visible | tile color | same | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` on `a.case__link` | same as hover minus pupil tracking (pupil centered) | same |
| Active / pressed | tile color | same | none | media `translateY(-4px)` | 100ms |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Countdown chip (`p.countdown`)

- Anatomy and tokens in Page Blueprint §5. Static except the number
  (JS) and the glyph dot, which pulses with `hm-dot-pulse` (spec stand-in
  for the observed `face_all` sprite sequence).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | glyph dot `scale(1)` | — |
| Hover / focus / active / disabled | not interactive | — | — | — | — |

### Media toggle (`button.splash__toggle`)

- **Purpose:** pause/play the splash orbs (observed `.play-pause`
  sprite, 19×15 three-bar icon).
- **Anatomy:** `button > svg.media-toggle__icon` (19×15) in a 44×44
  hit area, `color: var(--text-inverse)`, background none.
- **Labels:** `aria-label` from `splash.pause` / `splash.play`;
  `aria-pressed="true"` when paused.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (playing) | none | `--text-inverse` | none | bars 16/16/10 | `width var(--dur-2) var(--ease-ui)` on rects |
| Hover | none | `--text-inverse` | none | bar 3 → 16 wide | same |
| Focus-visible | none | same | `outline: 2px solid #FFFFFF; outline-offset: 2px` | none | — |
| Active / pressed | none | `--text-inverse-muted` | none | `scale(0.94)` | 100ms |
| Paused (current) | none | `--text-inverse` | none | bars 10/16/16 (spec) | same |

### Back-to-top (`button.back-to-top`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | label `translateY(0)` after reveal | `transform var(--dur-3) var(--ease-out-strong)` |
| Hover | none | `--text-primary` | none | label `translateY(-4px)`; `.footer__bulge` `scaleY(1)` | bulge `transform var(--dur-3) var(--ease-out-strong)` |
| Focus-visible | none | same | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | as hover | — |
| Active / pressed | none | `--text-muted-aa` | none | `translateY(-2px)` | 100ms |
| Disabled | n/a | n/a | n/a | n/a | n/a |

### Footer row (`div.footer__row`)

- 1px `--hairline` top border, `--space-4` vertical padding, grid
  `1fr 2fr` at ≥768. Email links use the Text link hover but without
  the `::after` line at rest: rest `text-decoration: none`; hover
  `text-decoration: underline; text-underline-offset: 4px;
  text-decoration-thickness: 1px` (spec).

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| GSAP (TweenLite) | 1.20.x family | `TweenLite.selector` in `js/main-e03077acdb__16097497.js` | In-page tweens (headline, logo, dots, back-to-top) |
| GSAP ScrollToPlugin | 1.x | `ScrollToPlugin` symbol in bundle | Tweened scroll for menu/footer links |
| Paper.js | 0.12.x family | `PaperScope` constructor + `canvas class="paper-view-0"` | `PageWipe`, `BackgroundRenderer`, `MainMenu` blob, intro morph |
| Video.js | 7.x family | `vjs-*` classes in JS + CSS, `@font-face VideoJS` | Player skin for hero and DeepDive videos |
| TexturePacker sprite runtime (in-house `SpriteSheet`) | not visible | `SpriteSheet` ctor + TexturePacker JSON (`frames[].frame/spriteSourceSize/sourceSize`) | `.dot2`, `menu_blob_init`, `menu_blob_init_black`, `scroll-dot`, `play-pause`, `behind_eye`, `face_all` |
| Plausible analytics | latest | `https://plausible.io/js/script.js`, `data-domain` attribute | Page views |
| Cloudflare Insights beacon | hashed path | `static.cloudflareinsights.com/beacon.min.js/…` | Performance beacon |
| IntersectionObserver | native | `new IntersectionObserver(` ×12 | Scroll reveals, lazy images |
| MutationObserver | native | `new MutationObserver(` ×2 | Canvas resize / DOM mutation |
| Worker / OffscreenCanvas | native | `new Worker(` ×2, `new OffscreenCanvas(` ×1 | Canvas offload |
| Proxy | ES2015 | `new Proxy(` ×2 | State store |
| Acorn | 0.6.1 / 0.8.11 | `acorn` parse calls | Runtime template parsing |

**Not detected:** React, Vue, Svelte, Angular, jQuery, AOS, Barba.js,
Turbolinks, Swup, Framer Motion, Lottie, Three.js, D3. No
`pushState`/`replaceState` surfaced by static analysis.

**Build allowances:**

- The sample MUST be vanilla JS with **no external libraries** (spec).
  Every signature motion here (word mask, blob menu, wipe, drift, dot
  springs) is reproducible with CSS transitions, `@keyframes`,
  `clip-path` and the Web Animations API (`element.animate`).
- MUST NOT load GSAP, Paper.js, Video.js, Plausible or the Cloudflare
  beacon. (The v1 build loaded GSAP 3.12.5 + ScrollToPlugin and called
  `gsap.to(window, { scrollTo })`; that is replaced by
  `window.scrollTo({ top, behavior })`.)
- If JS fails entirely the page MUST render fully: intro hidden
  (`html:not(.js) .intro { display: none }`), wordmark, countdown, hero
  lead and `hero.word.1` visible at their end state, every `.reveal`
  visible, the burger hidden (`html:not(.js) .burger { display: none }`)
  because the menu cannot open without JS, and the footer complete.
  Countdown shows `hero.count.fallback`. All "hidden start states"
  (opacity 0, translateY, clip-path) MUST be scoped under `html.js`.

---

## Animations (Catalog)

### CSS @keyframes

Observed: only three `@keyframes` exist in the bundle, all from the
Video.js skin; every other motion in the original is JS-driven.

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `vjs-spinner-fade` | `css/bundle-2bdea8b598__d5b30ef8.css` (single minified line) | 1s | `linear` | Video.js loading spinner (not built) |
| `vjs-spinner-show` | same | 0.8s | `ease-out` | Video.js spinner (not built) |
| `vjs-spinner-spin` | same | 1.1s | `linear infinite` | Video.js spinner (not built) |
| `hm-drift-a` | (spec) build CSS | 14s | `ease-in-out`, infinite alternate | load (hero blob A) |
| `hm-drift-b` | (spec) | 17s | `ease-in-out`, infinite alternate | load (blob B) |
| `hm-drift-c` | (spec) | 20s | `ease-in-out`, infinite alternate | load (blob C) |
| `hm-orb-float` | (spec) | 9s | `ease-in-out`, infinite alternate | splash orbs (delays 0 / -3s / -6s) |
| `hm-scroll-dot` | (spec; stand-in for the 30-frame `scroll-dot` sprite, ~1s) | 1200ms | `cubic-bezier(0.55, 0, 0.45, 1)` infinite | load |
| `hm-dot-pulse` | (spec; stand-in for `face_all` sprite) | 2400ms | `ease-in-out` infinite | load (countdown dot) |
| `hm-dot-in` | (spec; observed start `matrix(0.5,0,0,0.5,0,0)`, opacity 0) | 500ms | `var(--ease-spring)` | menu open, staggered |
| `hm-underline` | (spec) | 600ms | `var(--ease-out-strong)` | text-link hover |

```css
/* (spec) all bodies written for the build */
@keyframes hm-drift-a {
  0%   { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(12%, 8%, 0) scale(1.15); }
}
@keyframes hm-drift-b {
  0%   { transform: translate3d(0, 0, 0) scale(1.1); }
  100% { transform: translate3d(-14%, -6%, 0) scale(0.92); }
}
@keyframes hm-drift-c {
  0%   { transform: translate3d(0, 0, 0) scale(0.95); }
  100% { transform: translate3d(-6%, 12%, 0) scale(1.12); }
}
@keyframes hm-orb-float {
  0%   { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(0, -10%, 0); }
}
@keyframes hm-scroll-dot {
  0%   { transform: translateY(-44px) scale(0.5); opacity: 0; }
  20%  { opacity: 1; }
  70%  { transform: translateY(0) scale(1); opacity: 1; }
  85%  { transform: translateY(0) scale(1.15, 0.85); }
  100% { transform: translateY(0) scale(1); opacity: 0; }
}
@keyframes hm-dot-pulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.25); }
}
@keyframes hm-dot-in {
  0%   { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
@keyframes hm-underline {
  0%   { transform: scaleX(1); transform-origin: right; }
  49%  { transform: scaleX(0); transform-origin: right; }
  50%  { transform: scaleX(0); transform-origin: left; }
  100% { transform: scaleX(1); transform-origin: left; }
}
```

### JS-driven animations

Observed in the original (inferred from inline state + bundle symbols):

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| TweenLite | headline intro — `headline h1` opacity 0 → 1, transform → identity | `TemplateLayer` ready | Hero text reveal |
| TweenLite | logo fade — `.logo` opacity 0 → 1 | intro morph complete | Wordmark reveal |
| Sprite player | `face_all` — 7 sequences (`AdultToBaby`, `BabyToTeen`, `DownUp`, `LtoR`, `RtoL`, `TeenToAdult`, `UpDown`), ~30 frames each, 80×80 source | countdown render | Glyph beside the day count |
| TweenLite | `dotContainer` — `matrix(0.5,0,0,0.5)` → identity, opacity 0 → 1 | menu open | Link dots spring in |
| TweenLite | back-to-top — `matrix(1,0,0,1,0,32)` → identity | scroll into footer | Label slides up 32px |
| Sprite + Paper.js | `menu_blob_init` (~30 frames, 27×66) + bezier blob | menu open / close (black variant on close) | Blob grows from burger |
| TweenLite + ScrollToPlugin | tweened scroll | link click | Scroll to target |
| Paper.js | `PageWipe` paint in outgoing `data-color` | route change | ~600–800ms curtain |
| Paper.js | `BackgroundRenderer` | rAF loop | Ambient background paint |
| Sprite player | `scroll-dot` (8×8 frames, 80×80 source, ~30 frames ≈ 1s) | hero | Falling dot at right edge |
| Sprite player | `play-pause` (3 frames) | video toggle | Bar icon swap |
| Sprite player | `behind_eye` (~6 frames) | case card hover | Eye looks around |
| CSS transition | `opacity .2s/.3s/.5s/1s` on `.imageContainer img.lazyloaded` | lazyload | Image reveal |
| CSS transition | `opacity .5s` on `body:not(.touch) .FeaturedCollaborationsModule .desktop .entry:hover` | hover (inner page) | Rest opacity .2 → 1 |

Build timelines (spec; all via CSS classes + `element.animate`):

**`intro` (on `DOMContentLoaded` → `document.fonts.ready` or 1200ms, whichever first):**

| Step | Start ms | Dur ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 400 | `.intro__title, .intro__body` | opacity 0 → 1; translateY(16px) → 0 | `--ease-out` | 120ms |
| 2 | 900 | 700 | `.intro` | `clip-path: inset(0 0 0 0)` → `inset(0 0 100% 0)` | `--ease-in-out` | — |
| 3 | 1200 | 500 | `.wordmark` | opacity 0 → 1 | `--ease-out` | — |
| 4 | 1250 | 500 | `.countdown` | opacity 0 → 1; translateY(8px) → 0 | `--ease-out` | — |
| 5 | 1350 | 600 | `.hero__lead` | opacity 0 → 1; translateY(12px) → 0 | `--ease-out-strong` | — |
| 6 | 1450 | 800 | `.hero__text` | translateY(105%) → 0 (inside `.hero__mask { overflow: hidden }`) | `--ease-out-strong` | — |
| 7 | 1600 | 1000 | `.hero__media` | opacity 0 → 1; scale(0.96) → 1 | `--ease-out` | — |
| 8 | 2400 | — | `html` | add `.is-loaded`; set `.intro[hidden]` | — | — |

**`hero-word` rotator (spec; starts at step 8, loops):** every
`--dur-word` (2800ms): `.hero__text` translateY(0) → translateY(-105%),
400ms `--ease-in-out`; swap text to next of `hero.word.1..4`; set
translateY(105%) instantly; animate → 0, 600ms `--ease-out-strong`.

**`menu-open`:**

| Step | Start ms | Dur ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 0 | `.menu` | remove `hidden`; set `--mx`,`--my` to burger center | — | — |
| 2 | 16 (next frame) | 700 | `.menu` | `clip-path: circle(0px at mx my)` → `circle(150vmax at mx my)` | `--ease-in-out` | — |
| 3 | 250 | 500 | `.menu__left > *` | opacity 0 → 1; translateY(16px) → 0 | `--ease-out` | 80ms |
| 4 | 300 | 500 | `.menu__dot` | `hm-dot-in` | `--ease-spring` | 60ms |
| 5 | 320 | 500 | `.menu__label` | opacity 0 → 1; translateX(-12px) → 0 | `--ease-out-strong` | 60ms |
| 6 | 600 | 400 | `.menu__social` | opacity 0 → 1 | `--ease-out` | — |

**`menu-close`:** labels/dots fade to 0 over 200ms (no stagger), then
`.menu` clip-path → `circle(0px at mx my)` 500ms `--ease-in-out`, then
`hidden` set on `transitionend`.

**`page-wipe` (in-page link from menu or footer):**

| Step | Start ms | Dur ms | Selector | Property from → to | Easing |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 0 | `.page-wipe` | `--wipe-color` = target section `data-color`; `--wx/--wy` = click point | — |
| 2 | 0 | 450 | `.page-wipe` | `clip-path: circle(0px …)` → `circle(150vmax …)` | `--ease-in-out` |
| 3 | 450 | 0 | `window` | `scrollTo({ top: target.offsetTop, behavior: "instant" })`; close menu without animation | — |
| 4 | 500 | 450 | `.page-wipe` | `clip-path: inset(0 0 0 0)` → `inset(100% 0 0 0)` | `--ease-in-out` |

**`reveal`:** `.reveal` → `opacity: 0; transform: translateY(40px)`;
on intersect add `.is-in` → `opacity: 1; transform: none` with
`transition: opacity var(--dur-4) var(--ease-out), transform var(--dur-5) var(--ease-out-strong)`;
stagger via inline `style="--i: N"` and `transition-delay: calc(var(--i) * 120ms)`.

**`back-to-top-in`:** when the footer is 25 % visible,
`.back-to-top__label` translateY(32px) → 0, opacity 0 → 1, 700ms
`--ease-out-strong`.

### Page transitions

Original: Paper.js paints a path in the outgoing module's `data-color`
over ~600–800ms, swaps `#TemplateLayer`, then retracts. No transition
on first paint. The build is one page: the transition is reproduced as
the in-page `page-wipe` timeline above, used only for menu links and
footer links that target an in-page section.

---

## Behavior & State

### Boot

- **Elements:** `html`, `.intro`.
- **State:** `html.js` added by the first line of `script.js`
  (`document.documentElement.classList.add("js")`); `reduced =
  matchMedia("(prefers-reduced-motion: reduce)").matches`.
- **Events:** `DOMContentLoaded` → `boot()`.
- **Pseudo-code:**
  1. Add `html.js`.
  2. Read `reduced`; listen for `change` on the media query and update.
  3. Run `initCountdown()`, `initMenu()`, `initReveal()`, `initCases()`,
     `initSplashToggle()`, `initFooter()`, `initScrollDot()`.
  4. Wait for `Promise.race([document.fonts.ready, wait(1200)])`.
  5. If `reduced`: set every intro target to its end state, hide
     `.intro`, add `html.is-loaded`, do not start the rotator. Else run
     the `intro` timeline, then `startRotator()`.
- **Edge cases:** CSS for `html:not(.js)`: `.intro {display:none}`,
  `.wordmark, .countdown, .hero__lead, .hero__media {opacity:1}`,
  `.hero__text {transform:none}`, `.reveal {opacity:1; transform:none}`.
  All `try/catch`-wrapped; errors are swallowed with
  `console.warn` (no `console.error` outside `catch`).

### Countdown

- **Elements:** `.countdown__text`.
- **State:** `days` (number).
- **Pseudo-code:**
  1. `const d = new Date().getDay();` (0 Sunday … 6 Saturday).
  2. `days = (8 - d) % 7;` (Monday → 0, Tuesday → 6, Sunday → 1).
  3. Text: `days === 0` → `hero.count.zero`; `days === 1` →
     `hero.count.one`; else `hero.count.many` with `{n}` replaced.
  4. Re-run at local midnight (`setTimeout` to next midnight, then every 24h).
- **Edge cases:** no-JS shows `hero.count.fallback`.

### Hero word rotator

- **Elements:** `.hero__text`, `.hero__word .visually-hidden`.
- **State:** `index = 0`, `timer`.
- **Pseudo-code:** see timeline `hero-word`. The visually hidden span
  holds `hero.h1.sr` permanently, so screen readers hear one stable
  heading; the animated span is `aria-hidden`.
- **Edge cases:** pause the timer when `document.hidden`; stop entirely
  under reduced motion (first word stays); on resize nothing changes.

### Menu open / close

- **Elements:** `.burger`, `#menu`, `.menu__link`, `body`.
- **State:** `isOpen = false`; classes `.menu.is-open`,
  `body.is-menu-open` (`overflow: hidden`); `aria-expanded` on burger;
  `aria-label` swaps `a11y.menuOpen` ↔ `a11y.menuClose`.
- **Events:**
  - `click .burger` → toggle.
  - `keydown Escape` (document) while open → close, focus burger.
  - `keydown Tab` inside menu → focus trap cycling between burger and
    the menu's focusables (burger is outside `#menu` but above it).
  - `click .menu__link` → `preventDefault`, run `page-wipe` to the
    href target, close menu instantly under the wipe.
- **Pseudo-code (open):** compute burger rect center → set `--mx/--my`
  on `#menu`; remove `hidden`; force reflow; add `.is-open`; run
  `menu-open` steps 3–6; after 300ms focus first `.menu__link`; set
  `inert` on `main` and `footer`.
- **Pseudo-code (close):** reverse; remove `inert`; on `transitionend`
  of `clip-path` set `hidden`.
- **Edge cases:** resize while open → recompute `--mx/--my`; reduced
  motion → no clip-path transition (instant show/hide, opacity
  200ms); touch: same as click.

### Page wipe

- **Elements:** `.page-wipe`, any `a[href^="#"][data-wipe]` (menu links,
  `.cases__all a`, `.splash__cta a`, footer `#contact` links).
- **Pseudo-code:** on click: `e.preventDefault()`; `target =
  document.querySelector(href)`; if none, return; set
  `--wipe-color` from `target.dataset.color || "#FFFFFF"`, `--wx/--wy`
  from `e.clientX/Y` (keyboard: element center); run timeline; after
  step 3 move focus to the target (`tabindex="-1"` then `.focus({preventScroll:true})`).
- **Edge cases:** reduced motion → skip the wipe, plain
  `scrollTo({behavior:"auto"})`; ignore clicks while a wipe runs
  (`busy` flag).

### Scroll reveal

- **Elements:** `.reveal`.
- **Pseudo-code:** `IntersectionObserver(cb, { threshold: 0.15,
  rootMargin: "0px 0px -10% 0px" })`; on intersect add `.is-in` and
  unobserve.
- **Edge cases:** no IO support or reduced motion → add `.is-in` to all
  immediately.

### Scroll dot

- **Elements:** `.scroll-dot`.
- **Pseudo-code:** passive `scroll` listener (rAF-throttled): toggle
  `.is-hidden` (opacity 0, 300ms) when `scrollY > 40`.
- **Edge cases:** reduced motion → no animation, dot static at rest.

### Case eye

- **Elements:** `.case__link`, `.case__pupil`.
- **Pseudo-code:** only when `matchMedia("(hover: hover) and (pointer: fine)")`:
  on `pointermove` over a card, compute vector from eye center to
  pointer, normalise, multiply by 6px, set pupil `transform:
  translate(x, y)`; on `pointerleave` reset to `translate(0,0)`.
- **Edge cases:** touch → eye never shows; reduced motion → eye shows
  on hover but pupil stays centered.

### Splash media toggle

- **Elements:** `.splash__toggle`, `.splash__media`.
- **State:** `paused = false` (true initially under reduced motion).
- **Pseudo-code:** click → `paused = !paused`; toggle
  `.splash__media.is-paused` (`animation-play-state: paused` on `.orb`);
  set `aria-pressed`, swap `aria-label`, swap icon bar widths.

### Footer back-to-top and bulge

- **Elements:** `.back-to-top`, `.footer__bulge`, `.back-to-top__label`.
- **Pseudo-code:** IO on `footer` (threshold 0.25) adds
  `.footer.is-in` (label slides in). Hover/focus on `.back-to-top`
  toggles `.footer.is-bulging` (bulge `scaleY(1)`). Click →
  `window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })`,
  then focus `.wordmark`.

### Window resize

- Debounced 150ms: recompute menu `--mx/--my` if open. Nothing else
  depends on JS measurements.

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | None. All canvas content is 2D (Paper.js paths and TexturePacker sprite frames). |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| `ClarendonBTWXX-Light` (display serif) | one cut (used at 300/400) | woff2 38 KB / woff 37 KB / ttf 71 KB / eot 28 KB | `https://www.hellomonday.com/assets/fonts/383D05_0_0.{ext}` | yes |
| `nb_internationalprolight` | 400 (light cut) | woff2 40 KB / woff 56 KB / ttf 140 KB / eot 140 KB | `…/assets/fonts/nb_international_pro_light-webfont.{ext}` | yes |
| `nb_internationalproregular` | 400 | woff2 40 KB / woff 56 KB / ttf 138 KB / eot 46 KB | `…/assets/fonts/nb_international_pro_regular-webfont.{ext}` | yes |
| `VideoJS` (icon font) | 400 | woff, base64 in CSS | `data:application/font-woff;base64,…` | inlined |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/hellomonday/images/hello_monday_default_meta__b6743e1b.jpg` | JPEG | not measured (1200×630 assumed) | 85,274 B | `…/assets/images/icons/hello_monday_default_meta.jpg` | OG / Twitter card |
| `tools/tmp/hellomonday/images/favicon-32x32_0__8684b158.png` | PNG | 32×32 | 2,367 B | `…/favicon-32x32_0.png` | Favicon |
| `tools/tmp/hellomonday/images/menu_blob_init__f9e4291c.png` | PNG sprite | 27×~1500 (1 col, ~30 frames) | 2,120 B | `…/assets/spritesheets/menu_blob_init.png` | Menu blob morph |
| `tools/tmp/hellomonday/images/scroll-dot__70c0fe21.png` | PNG sprite | 8×~1900 (1 col, ~30 frames) | 3,588 B | `…/assets/spritesheets/scroll-dot.png` | Falling scroll dot |

Sprite metadata (TexturePacker JSON) in `tools/tmp/hellomonday/other/`:

| File | Frames | Frame / source size | Role |
| --- | --- | --- | --- |
| `face_all__615f3540.json` | 7 sequences × ~30 | 80×80 source | Countdown glyph face (`AdultToBaby`, `BabyToTeen`, `DownUp`, `LtoR`, `RtoL`, `TeenToAdult`, `UpDown`) |
| `menu_blob_init__31875546.json` | ~30 | 27×66 | White blob, menu open |
| `menu_blob_init_black__ec300dd0.json` | ~30 | 27×66 | Black blob, menu close |
| `scroll-dot__4be599ca.json` | ~30 | 8×8 frame, 80×80 source | Scroll dot |
| `dot2__e54b193c.json` | ~30 | — | Companion dot |
| `play-pause__2c862c9b.json` | 3 | 19×15 | Play/pause bars |
| `behind_eye__85a82296.json` | ~6 | — | Case-card hover eye |

### SVGs & icons

- Inline SVGs in the HTML: logo wordmark (17 paths, `viewBox="0 0 1076 610"`,
  68×39, in `.logo` and `.staticLogo`); burger (17×10, bars 16/16/12);
  close X (34×34, `.line1` + `.line2`, fill `#1D1F23`); countdown glyph
  (22×22, white fill, 0.4 black stroke); footer bulge (path
  `M0,55 C107.57,55 …`, fill `#000000`, 0px tall at rest); menu
  scribble burger (19×15, 3 paths, white); close bulge
  (`M0,0 C0,250 0,250 0,500 Z`).
- Standalone SVG files: none (`svgs/` empty).
- Icon system: hand-authored, single fill, no library.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (remote) `…/assets/video/animations/hm-hero-initial-non-retina.mp4` | MP4 H.264 | Hero `<video loop muted autoplay playsinline preload="auto">` in `.HeroModule .animationContainer` |
| (remote) Contentful-hosted `…/Stabilized_2.mp4` | MP4 H.264 | DeepDive `<video loop muted autoplay>`, 16:9 (`padding-top: 56.25%`) |

Other: `site__aed25ff5.webmanifest` — `theme_color: #ffffff`,
`background_color: #ffffff`, `display: standalone`.

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Logo wordmark SVG (header + menu) | Text wordmark | Two `span` lines `brand.line1` / `brand.line2`, `--font-sans` 500, 16px, line-height 1.1, `letter-spacing: 0.04em`, uppercase, `white-space: nowrap`. No SVG, no tracing. |
| Hero looping video (`.animationContainer`) | Three blurred CSS blobs in `.hero__media` | Container `position: relative; overflow: visible`. Each `.blob` `position: absolute; border-radius: 50%; filter: blur(40px); mix-blend-mode: multiply; will-change: transform;` `.blob--a`: `width: 46%; aspect-ratio: 1; left: 0%; top: 10%; background: radial-gradient(circle at 40% 40%, #AFEEEE 0%, rgba(175, 238, 238, 0) 70%); animation: hm-drift-a 14s var(--ease-in-out) infinite alternate;` `.blob--b`: `width: 54%; aspect-ratio: 1; left: 30%; top: 25%; background: radial-gradient(circle at 50% 50%, #DB7093 0%, rgba(219, 112, 147, 0) 68%); opacity: 0.75; animation: hm-drift-b 17s … infinite alternate;` `.blob--c`: `width: 40%; aspect-ratio: 1; left: 58%; top: 0%; background: radial-gradient(circle at 50% 50%, #F39096 0%, rgba(243, 144, 150, 0) 70%); opacity: 0.6; animation: hm-drift-c 20s … infinite alternate;` |
| DeepDive 16:9 video | Three soft orbs on `--bg-ink-2` | `.splash__media { background: #2A2A2A; position: relative; overflow: hidden; aspect-ratio: 16 / 9; }` `.orb { position: absolute; border-radius: 50%; filter: blur(6px); animation: hm-orb-float 9s var(--ease-in-out) infinite alternate; }` `.orb--a`: `width: 34%; aspect-ratio: 1; left: 8%; top: 12%; background: radial-gradient(circle at 35% 35%, #AFEEEE 0%, #5F8F8F 45%, rgba(42, 42, 42, 0) 72%);` `.orb--b`: `width: 18%; aspect-ratio: 1; left: 42%; top: 34%; background: radial-gradient(circle, #979797 0%, rgba(42, 42, 42, 0) 70%); animation-delay: -3s;` `.orb--c`: `width: 30%; aspect-ratio: 1; left: 58%; top: 20%; background: radial-gradient(circle at 40% 40%, #DB7093 0%, #8A4A5E 45%, rgba(42, 42, 42, 0) 72%); animation-delay: -6s;` |
| Case cover images (3) | Inline SVG geometric art on the tile color | `svg.case__art viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"`, `width:100%; height:100%`. Card 1 (aqua): `<circle cx="200" cy="230" r="120" fill="#FFFFFF"/><circle cx="200" cy="230" r="52" fill="#191919"/><circle cx="218" cy="212" r="16" fill="#FFFFFF"/>`. Card 2 (pink): `<path d="M60 400 Q200 80 340 400 Z" fill="#FFFFFF"/><circle cx="200" cy="300" r="34" fill="#191919"/>`. Card 3 (coral): `<rect x="90" y="100" width="220" height="300" fill="#FFFFFF"/><rect x="120" y="140" width="110" height="16" fill="#191919"/><rect x="120" y="176" width="160" height="16" fill="#191919" opacity="0.5"/><circle cx="270" cy="350" r="26" fill="#191919"/>`. All `aria-hidden="true"`. |
| `face_all` countdown sprite | Static envelope SVG with pulsing coral dot | See Iconography; dot `animation: hm-dot-pulse 2400ms ease-in-out infinite; transform-origin: 17.5px 16.5px; transform-box: view-box`. |
| `scroll-dot` sprite | 8×8 CSS circle | `width: 8px; height: 8px; border-radius: 50%; background: #000000; animation: hm-scroll-dot 1200ms cubic-bezier(0.55, 0, 0.45, 1) infinite;` |
| `menu_blob_init` sprite + Paper.js blob | `clip-path: circle()` reveal on `#menu` | See Behavior → Menu. |
| `PageWipe` Paper.js canvas | `.page-wipe` div with `clip-path` | See Behavior → Page wipe. |
| `BackgroundRenderer` canvas | none | Omitted (no visible content in the dump); white body background. |
| `behind_eye` sprite | `.case__eye` CSS eye | 40×40 white circle, 1px `#000000` border, 14×14 black pupil; see Components → Case card. |
| `play-pause` sprite | SVG three bars | See Iconography. |
| Favicon | Inline SVG data URI | `data:image/svg+xml,` + `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='14' fill='%23F39096'/></svg>` (URL-encode `#`). |
| OG image | none | Not needed for the sample. |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- **Soft, physical, unhurried.** Default easing `--ease-out-strong` for
  entrances, `--ease-in-out` for covers (menu, wipe, intro), `--ease-ui`
  for small UI hovers (observed curve).
- **Durations:** `--dur-1` 200ms micro (hover, dot), `--dur-2` 300ms
  icon swaps, `--dur-3` 500ms small reveals, `--dur-4` 700ms covers
  (menu, intro), `--dur-5` 1000ms large reveals. Observed ranges: 200ms
  micro, 300–500ms overlays, 600–800ms wipe/intro.
- **Motion is mostly opacity + transform + clip-path.** Never animate
  `width`, `top` or `left` on large elements (exception: 19px toggle
  bars).
- **Type moves as a block.** The hero word rises through a mask; no
  letter-by-letter scrambles, no typewriter effects.

### Specific behaviors

| Interaction | Property | From → to | Duration | Easing |
| --- | --- | --- | --- | --- |
| Text-link hover | `::after` scaleX | 1 → 0 (origin right) → 1 (origin left) | 600ms | `--ease-out-strong` |
| Menu link hover | dot scale; label translateX | 1 → 1.75; 0 → 6px | 200ms | `--ease-ui` |
| Case hover | media translateY; shadow | 0 → -8px; none → `0 32px 64px 0 rgba(0,0,0,0.16)` | 500ms | `--ease-out-strong` |
| Case hover art | scale | 1 → 1.04 | 500ms | `--ease-out-strong` |
| Case eye | scale; pupil translate | 0 → 1; follows pointer ±6px | 300ms; 120ms | `--ease-spring`; linear |
| Burger hover | last bar scaleX | 1 → 1.333 | 200ms | `--ease-ui` |
| Button press (all buttons) | scale | 1 → 0.92–0.94 | 100ms | linear |
| Reveal on scroll | opacity; translateY | 0 → 1; 40px → 0 | 700ms; 1000ms | `--ease-out`; `--ease-out-strong` |
| Back-to-top label | translateY; opacity | 32px → 0; 0 → 1 | 700ms | `--ease-out-strong` |
| Footer bulge | scaleY | 0 → 1 | 500ms | `--ease-out-strong` |
| Scroll dot | keyframes `hm-scroll-dot` | — | 1200ms loop | `cubic-bezier(0.55, 0, 0.45, 1)` |
| Menu cover | clip-path circle radius | 0 → 150vmax | 700ms open / 500ms close | `--ease-in-out` |
| Page wipe | clip-path circle, then inset | 0 → 150vmax; inset 0 → 100% top | 450 + 450ms | `--ease-in-out` |

Cursor: default system cursor (no custom cursor observed). `cursor:
pointer` on links and buttons only.

### Reduced motion

`@media (prefers-reduced-motion: reduce)`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    scroll-behavior: auto !important;
  }
  .blob, .orb, .scroll-dot, .countdown__icon circle { animation: none !important; }
  .reveal { opacity: 1; transform: none; }
  .intro { display: none; }
  .hero__text { transform: none; }
}
```

JS: `reduced` flag (see Boot) skips the intro timeline, never starts
the rotator, skips the page wipe, opens/closes the menu instantly, and
starts the splash in the paused state (`aria-pressed="true"`). The
original has no reduced-motion handling; the build adds it.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Base (mobile) | default (no query) | `max(18px, 4.88281vw)` → 18.3px at 375 | 1 content column; column lines 2 cols | Hero media full width 4:3; cases stacked; splash single column; footer rows stacked; offices 2-up |
| Tablet | `@media (min-width: 768px)` | 37.5px at 768 | `.grid-3` 3 cols, `.grid-6` 6 cols | Column lines 3 cols; cases 3-up; hero media columns 2–3; footer rows `1fr 2fr`; offices 4-up |
| Desktop | `@media (min-width: 1024px)` | 50px at 1024 | 3 / 6 | Splash inner padding `49px 63.4375px 63px`; footer left 1–2 / right 3–6; menu left 1–2 / right 4–6 |
| Large | `@media (min-width: 1440px)` | 70.3px at 1440 | 3 / 6 | Fluid sizes reach their max (hero 80px, splash 90px) |
| Short desktop | `@media (min-width: 1024px) and (max-height: 769px)` | — | — | Hero `min-height: 640px` |

Per section:

- **Header:** unchanged; wordmark 16px at all widths.
- **Menu:** <768 single column, labels 28px; ≥768 two blocks.
- **Hero:** <768 countdown → media (4:3, margin `48px 0 24px`) → lead →
  word; ≥768 media sits in columns 2–3 between counter and headline.
- **Cases:** <768 stacked, `row-gap: 48px`; ≥768 3-up.
- **Splash:** inner padding 32/24/32 (<768), 48/32/48 (768–1023),
  observed 49/63.4375/63 (≥1024).
- **Footer:** <768 rows stacked, offices 2-up; ≥768 row grid `1fr 2fr`,
  offices 4-up; ≥1024 left/right split.
- **320px rule:** at 320×640 nothing may overflow horizontally
  (`document.documentElement.scrollWidth === 320`). Requirements: hero
  word `overflow-wrap: anywhere` is NOT allowed (it would break the
  word); instead every `hero.word.*` copy entry is ≤ 11 characters so
  it fits 320 − 2×18 = 284px at 48px Besley. Emails use
  `overflow-wrap: anywhere`. Blobs are inside `.hero` which has
  `overflow: hidden`. `.footer__bulge` width is `100vw` inside a parent
  with `overflow: hidden`.
- **Touch:** `@media (hover: none)` — no case hover lift, no eye; case
  tiles show at rest. Menu link hover state is shown on `:active`
  instead. Text-link underline stays static.

---

## Content & Voice

- **Tone:** warm, confident, a little whimsical; first-person plural
  ("we"), never corporate.
- **Sentence length:** short. The hero is a short lead line plus one
  noun; the splash body is one sentence of ~20 words; footer prompts are
  2–4 word questions.
- **Capitalization:** sentence case for body and headings; title-ish
  single words in the menu; the wordmark is uppercase.
- **Punctuation:** ellipsis character `…` (no spaces) at the end of the
  hero lead; parenthetical asides allowed; questions end in `?`; no
  exclamation marks.
- **CTA vocabulary:** plain verbs, low emphasis ("see", "find out",
  "go back") — never "Get started", never shouting.
- **Signature quirk:** the counter phrase "days until Monday" is a
  design element and is kept verbatim (3 quoted words).

### Copy deck for the build

All strings original for the build; client and project names fictional.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Hello Monday — sample homepage | 30 |
| `meta.description` | meta description | A study build of an editorial studio homepage: serif headline, three case tiles, a product pitch and a cream contact footer. | 125 |
| `a11y.skip` | `.skip-link` | Skip to content | 15 |
| `a11y.home` | `.wordmark` aria-label | Hello Monday, back to top | 25 |
| `a11y.menuOpen` | `.burger` aria-label (closed) | Open menu | 9 |
| `a11y.menuClose` | `.burger` aria-label (open) | Close menu | 10 |
| `a11y.nav` | `#menu` aria-label | Main | 4 |
| `brand.line1` | wordmark line 1 | Hello | 5 |
| `brand.line2` | wordmark line 2 | Monday | 6 |
| `menu.tagline` | `.menu__tagline` | A small team that makes careful, cheerful things for screens. | 61 |
| `nav.work` | menu link 1 | Work | 4 |
| `nav.services` | menu link 2 | Services | 8 |
| `nav.about` | menu link 3 | About | 5 |
| `nav.stories` | menu link 4 | Stories | 7 |
| `nav.product` | menu link 5 | Product | 7 |
| `nav.social1` | social 1 | Instagram | 9 |
| `nav.social2` | social 2 | LinkedIn | 8 |
| `nav.social3` | social 3 | Newsletter | 10 |
| `hero.count.many` | `.countdown__text` | {n} days until Monday | 21 |
| `hero.count.one` | `.countdown__text` | 1 day until Monday | 18 |
| `hero.count.zero` | `.countdown__text` | It is Monday. Coffee first. | 27 |
| `hero.count.fallback` | no-JS text | A few days until Monday | 23 |
| `hero.lead` | `.hero__lead` | We build useful (and slightly odd)… | 35 |
| `hero.word.1` | `.hero__text` | Products | 8 |
| `hero.word.2` | `.hero__text` | Identities | 10 |
| `hero.word.3` | `.hero__text` | Playthings | 10 |
| `hero.word.4` | `.hero__text` | Campaigns | 9 |
| `hero.h1.sr` | `.hero__word .visually-hidden` | We build products, identities, playthings and campaigns | 55 |
| `work.heading` | hidden h2 in `#work` | Selected work | 13 |
| `case.1.tags` | card 1 tags | Identity · Motion · Web | 23 |
| `case.1.title` | card 1 title | A bakery that only opens at night | 33 |
| `case.2.tags` | card 2 tags | Product · App | 13 |
| `case.2.title` | card 2 title | Weather reports for very small gardens | 38 |
| `case.3.tags` | card 3 tags | Campaign · Installation | 23 |
| `case.3.title` | card 3 title | A museum of lost umbrellas | 26 |
| `work.all` | `.cases__all a` | See every project | 17 |
| `splash.title` | `.splash__title` | A second engine for product teams. | 34 |
| `splash.body` | `.splash__body` | We join your team for a season, test the risky ideas first and leave behind something that actually ships. | 107 |
| `splash.cta` | `.splash__cta a` | Find out how | 12 |
| `splash.pause` | toggle aria-label (playing) | Pause animation | 15 |
| `splash.play` | toggle aria-label (paused) | Play animation | 14 |
| `footer.heading` | hidden h2 in footer | Contact | 7 |
| `footer.q1` | row 1 ask | Have a project? | 15 |
| `footer.a1` | row 1 answer (mailto) | projects@studio.example | 23 |
| `footer.q2` | row 2 ask | Just saying hello? | 18 |
| `footer.a2` | row 2 answer (mailto) | hello@studio.example | 20 |
| `footer.q3` | row 3 ask | Looking for a job? | 18 |
| `footer.a3` | row 3 answer | See open roles | 14 |
| `footer.q4` | row 4 ask | Still studying? | 15 |
| `footer.a4` | row 4 answer | Ask about internships | 21 |
| `footer.q5` | row 5 ask | Where we work | 13 |
| `footer.office.1.city` | office 1 | Port Avery | 10 |
| `footer.office.1.lines` | office 1 | 12 Example Street, Floor 3 · +00 000 000 001 | 44 |
| `footer.office.2.city` | office 2 | Elmstead | 8 |
| `footer.office.2.lines` | office 2 | 4 Sample Quay · +00 000 000 002 | 31 |
| `footer.office.3.city` | office 3 | Ostrand | 7 |
| `footer.office.3.lines` | office 3 | 20 Placeholder Square · +00 000 000 003 | 39 |
| `footer.office.4.city` | office 4 | Kanaalstad | 10 |
| `footer.office.4.lines` | office 4 | 66 Fictional Canal · +00 000 000 004 | 36 |
| `footer.top` | `.back-to-top__label` | Back up | 7 |
| `footer.legal` | legal line | © 2026 Sample build, not affiliated. | 36 |
| `footer.privacy` | legal link | Privacy | 7 |
| `intro.title` | `.intro__title` | Hello. | 6 |
| `intro.body` | `.intro__body` | Warming up the pencils. | 23 |

---

## Information Architecture

| Route | Purpose | Observed? | Sample behavior |
| --- | --- | --- | --- |
| `/` | Homepage | yes | the sample page |
| `/work` | Case studies | linked only | menu "Work" → `#work` (page wipe) |
| `/services` | Services | linked only | menu "Services" → `#work` |
| `/about` | Studio overview | linked only | menu "About" → `#product` |
| `/stories` | Editorial | linked only | menu "Stories" → `#contact` |
| `/product` | Product-team offer (the splash pitch) | linked only | menu "Product" → `#product` |
| External | social profiles, DEPT® privacy policy, four map links | linked only | `href="#"` with `aria-disabled="true"`; no external URLs in the sample |

The footer's four office links point to map listings for each studio
address line in the original; the sample shows fictional office text
with no links.

---

## Accessibility

- **Color contrast (computed, WCAG 2.x):**

| Text | Background | Ratio | Passes |
| --- | --- | --- | --- |
| `#000000` | `#FFFFFF` | 21.00 | AAA |
| `#000000` | `#F8F6F5` | 19.49 | AAA |
| `#2C2D2E` | `#F8F6F5` | 12.81 | AAA |
| `#FFFFFF` | `#191919` | 17.58 | AAA |
| `#B9B9B9` | `#191919` | 8.96 | AAA |
| `#000000` | `#AFEEEE` | 16.29 | AAA |
| `#000000` | `#DB7093` | 6.75 | AA (AAA large) |
| `#000000` | `#F39096` | 9.24 | AAA |
| `#6B6B6B` | `#F8F6F5` | 4.95 | AA |
| `#6B6B6B` | `#FFFFFF` | 5.33 | AA |
| `#C6C5C5` | `#F8F6F5` | 1.60 | FAIL — original's helper text; build never uses it for text |
| `#FFFFFF` | `#DB7093` | 3.11 | FAIL for body — never used |

- **Focus indicators:** global rule
  `:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }`
  and `:focus:not(:focus-visible) { outline: none; }`. On dark surfaces
  `currentColor` is white. The burger uses `outline: 2px solid #FFFFFF;
  outline-offset: 2px` with its difference blend. The original styles
  no focus state; the build does.
- **Keyboard:** tab order = skip link → wordmark → burger → hero (no
  focusables) → case links ×3 → "see every project" → splash toggle →
  splash CTA → footer mail links → footer text links → back-to-top →
  privacy. Menu open: focus moves to first menu link; Tab cycles
  burger ↔ menu links ↔ socials (trap); Escape closes and returns
  focus to the burger; `main` and `footer` get `inert` while open.
- **Landmarks:** `header` (banner), `nav#menu` (`aria-label="Main"`),
  `main#main`, three `section`s each `aria-labelledby` its heading,
  `footer` (contentinfo). One `h1` (hero), `h2` for each section
  (two visually hidden), `h3` for case titles.
- **Live text:** the countdown is not a live region (it changes once a
  day).
- **Motion:** see Reduced motion. The rotator pauses when the tab is
  hidden. The splash has a visible pause control (WCAG 2.2.2).
- **Alt text:** all generated art and blobs are decorative
  (`aria-hidden="true"`); no `<img>` elements are used.
- **Target size:** burger, toggle and back-to-top hit areas ≥ 44×44.
- **Original shortfalls fixed:** no ARIA, no focus styles, no
  reduced motion, `#C6C5C5` helper text at 1.60:1, menu without focus
  handling, canvases without fallbacks.

---

## Build Specification

### Files

- `showcase/html/hellomonday/index.html` — links `../../css/hellomonday/style.css`
  and `../../js/hellomonday/script.js` (two levels up, exactly).
- `showcase/css/hellomonday/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/hellomonday/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hello Monday — sample homepage</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23F39096'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Besley:wght@400;500&family=Work+Sans:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/hellomonday/style.css">
  <script src="../../js/hellomonday/script.js" defer></script>
</head>
```

No CDN scripts.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton, filling every string from
   the Copy deck by key; add `data-color` (uppercase hex) on sections and
   `data-wipe` on in-page links.
2. Paste the `:root` block from Design Tokens verbatim at the top of
   `style.css`.
3. Base: box-sizing reset, `html` smoothing, `body { margin: 0;
   background: var(--bg-base); color: var(--text-primary);
   font: 400 var(--fs-body)/var(--lh-body) var(--font-sans); }`,
   `.visually-hidden`, `.skip-link`, global `:focus-visible`.
4. Layout utilities `.grid-3`, `.grid-6` and the fixed `.grid-lines`
   overlay; confirm six lines at 1440 and three at 375.
5. Header wordmark and fixed burger (difference blend).
6. Hero: countdown, media blobs, headline with mask; check the 80px
   word sits bottom-left on the gutter at 1440×900.
7. Case grid: three tiles with SVG art, tags, titles, "see every
   project" link left-aligned.
8. Product splash with orbs, toggle, body, CTA.
9. Footer: hairline rows, offices grid, bottom bar, bulge.
10. Menu overlay markup + styles (hidden), then intro overlay and
    page-wipe div.
11. `@keyframes` block from the catalog; component state styles.
12. Media queries (mobile-first, four queries) and the
    `prefers-reduced-motion` block.
13. `script.js`: boot, countdown, intro timeline, rotator, menu
    (focus trap, Escape, inert), page wipe, reveals, scroll dot, case
    eye, splash toggle, footer. Wrap each init in `try { } catch (e) {
    console.warn(e); }`.
14. Test at 320, 375, 768, 1024, 1440 widths and with reduced motion;
    run `node --check` and the repo tests.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not render the wordmark as SVG `<text>` in a fixed viewBox (the v1
  build clipped "MONDAY"); use HTML text.
- Do not add sections the original homepage does not have (no intro
  band under the hero, no services marquee, no testimonials).
- Do not center any heading. Hero word, splash title, case titles and
  footer content are left-aligned to columns.
- Do not request Besley 300 (not on Google Fonts); do not use a serif
  fallback for the sans stack.
- Do not load GSAP, Paper.js, Video.js or any CDN script; no external
  URLs except Google Fonts.
- Do not add a drop shadow to the product splash; `--shadow-media` is
  only for the hovered case tile.
- Do not use `#C6C5C5` for readable text; use `--text-muted-aa`.
- Do not put real office addresses, emails, phone numbers, social URLs
  or the parent agency's links in the page; use the Copy deck.
- Do not use rounded corners on tiles, splash or media (radius 0).
- Do not bold anything: max weight is 500 and only on the wordmark.
- Do not let the hero blobs bleed out of `#hero` (overflow hidden) or
  over the footer.
- Do not make the menu a slide-in drawer; it is a full-viewport circle
  reveal from the burger.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `.hero__word` computes to Besley 400, 80px, line-height 64px, color `rgb(0, 0, 0)`, and its left edge is at x = 70px (±1).
- [ ] At 1440×900, `body` background is `rgb(255, 255, 255)` and six 1px `#F0F0F0` vertical lines are visible across the hero.
- [ ] `.hero__lead` computes to Work Sans 300, 22px at 1440 and 19px at 375.
- [ ] `.countdown__text` is 13px Work Sans 400 and reads "N days until Monday" with N equal to `(8 - new Date().getDay()) % 7` (or the one/zero variants).
- [ ] The three `.case__media` tiles have backgrounds `#AFEEEE`, `#DB7093`, `#F39096` in that order, square corners, aspect ratio 4:5.
- [ ] `.case__title` is Besley 400, 28px at 1440; `.case__tags` Work Sans 300, 13px.
- [ ] `.splash__inner` background is `rgb(25, 25, 25)`, padding `49px 63.4375px 63px` at ≥1024, and has no box-shadow.
- [ ] `.splash__title` is Besley 400, 90px, line-height ≈ 83.7px, white, left-aligned.
- [ ] `.splash__media` has aspect ratio 16:9 and background `#2A2A2A`.
- [ ] Footer background is `rgb(248, 246, 245)`; each `.footer__row` has a 1px `rgb(202, 202, 202)` top border.
- [ ] `.office__city` is Besley 18px in `#2C2D2E`.
- [ ] No element on the page uses `font-weight` above 500.

### Structure

- [ ] The page has exactly one `h1`, and `main` contains exactly three `section` elements with ids `hero`, `work`, `product`, in that order.
- [ ] The wordmark is two HTML `span`s (no `<svg>` inside `.wordmark`) and the full word "Monday" is visible at 320, 768 and 1440.
- [ ] `#menu` contains exactly five `.menu__link` and three social links.
- [ ] `ul.cases__grid` contains exactly three `li.case`.
- [ ] `.footer__right` contains exactly five `.footer__row`; the last holds four `.office`.
- [ ] No `<img>`, `<video>` or external URL other than `fonts.googleapis.com` / `fonts.gstatic.com` appears in the HTML.
- [ ] HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines, `node --check showcase/js/hellomonday/script.js` exits 0.

### Behavior

- [ ] Clicking `.burger` reveals `#menu` as a growing circle from the burger in ~700ms; `aria-expanded` becomes `"true"` and focus lands on the first menu link.
- [ ] Pressing Escape with the menu open closes it and focus returns to `.burger`.
- [ ] Clicking menu "Product" covers the screen in `#191919`, lands with `#product` at the top of the viewport, then uncovers.
- [ ] The hero word rotates through four words, one change every ~2.8s, sliding up inside a mask, and stops when the tab is hidden.
- [ ] Hovering a case card (mouse) lifts the tile 8px and shows the eye whose pupil follows the pointer.
- [ ] `.splash__toggle` pauses and resumes the orbs and flips `aria-pressed`.
- [ ] `.scroll-dot` loops while `scrollY ≤ 40` and fades out after.
- [ ] `.back-to-top` scrolls to the top and its hover grows the black bulge.
- [ ] With JS disabled, the wordmark, hero, cases, splash and footer are all visible and the intro is not shown.
- [ ] The console shows no errors on load at any width.

### Responsive

- [ ] At 320×640, `document.documentElement.scrollWidth` equals 320.
- [ ] At 375, cases stack in one column with 48px between cards and the hero media is full-width 4:3.
- [ ] At 768, cases are three columns with a 5.988 % gap and footer offices are four columns.
- [ ] At 1024 and above, footer content starts on grid column 3 (left two columns empty).
- [ ] On a touch device (`hover: none`), case tiles never lift or show the eye.

### Accessibility

- [ ] Every interactive element shows a 2px outline offset 4px (burger: 2px) on keyboard focus.
- [ ] The skip link becomes visible on first Tab and moves focus to `#main`.
- [ ] With `prefers-reduced-motion: reduce`, no blob, orb, scroll-dot or rotator animation runs, the intro is skipped and the menu opens instantly.
- [ ] Every text/background pair on the page is ≥ 4.5:1 (no `#C6C5C5` text).
- [ ] While the menu is open, `main` and `footer` are `inert` and Tab cannot leave the menu + burger.

---

## Sources

- Homepage — https://www.hellomonday.com/ (via the dump; not re-opened for v2, network blocked)
- Bundle CSS — https://www.hellomonday.com/build/css/bundle-2bdea8b598.css
- Bundle JS — https://www.hellomonday.com/build/js/main-e03077acdb.js
- Plausible script and Cloudflare beacon (detected in HTML)
- Sprite sheets — `…/assets/spritesheets/{face_all,menu_blob_init,menu_blob_init_black,scroll-dot,dot2,play-pause,behind_eye}.json`
- Font files — `…/assets/fonts/{383D05_0_0,nb_international_pro_light-webfont,nb_international_pro_regular-webfont}.{eot,woff,woff2,ttf}`
- Web manifest — https://www.hellomonday.com/site.webmanifest
- Social profiles, the parent agency privacy page and four map listings (linked from the footer; URLs omitted here because they encode street addresses)
- Dump files: `tools/tmp/hellomonday/playwright/homepage.html`,
  `tools/tmp/hellomonday/playwright/computed-styles.json`,
  `tools/tmp/hellomonday/css/bundle-2bdea8b598__d5b30ef8.css` (151,730 B),
  `tools/tmp/hellomonday/js/main-e03077acdb__16097497.js` (1,743,079 B),
  `tools/tmp/hellomonday/manifest.json`, sprite JSON files in
  `tools/tmp/hellomonday/other/`, `site__aed25ff5.webmanifest`.
- Repository files used for v2: `websites/hellomonday/design.md` (v1),
  `template/design.md`, `tests/run-tests.js`,
  `showcase/html/hellomonday/index.html`, `showcase/css/hellomonday/style.css`,
  `showcase/js/hellomonday/script.js` (v1 build, read for drift only),
  `hm-hero.png`, `hm-menu.png`, `hm-deepdive.png`, `hm-mobile.png`.
  Note: the four `hm-*.png` screenshots show the v1 sample build (its
  placeholder copy is visible), not the original site, so no facts
  were taken from them; they were used only to spot drift (clipped SVG
  wordmark, added shadow on the splash).

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure,
  full token block, Google Fonts substitutes (Besley, Work Sans), page
  blueprint with DOM skeleton, component state tables, build timelines,
  substitution recipes, original copy deck, computed contrast,
  acceptance criteria. Resolved: v1 listed the serif at both 300 and 400
  — the build uses 400 (only cut available); v1's sans fallback stack
  ended in serif faces — the build uses a sans fallback; v1's quoted
  intro copy, real addresses and emails removed.
- 2026-06-20 — Initial draft by opencode agent, based on the
  `tools/tmp/hellomonday/` dump scraped 2026-06-19T20:00:18Z.
