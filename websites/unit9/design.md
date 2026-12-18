# UNIT9 — design.md

> A structured design specification of **https://unit9.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/unit9/` (gitignored)
> **Build target:** `showcase/html/unit9/index.html`, `showcase/css/unit9/style.css`, `showcase/js/unit9/script.js`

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

UNIT9 is a production studio whose website works as a portfolio
storefront for film, digital, games, VR/AR, experiential and real-time
VFX projects. The audience is brands, agencies and prospective
collaborators who want to see finished work fast, so the homepage has no
headline at all: a full-bleed, muted, looping showreel fills the
viewport, a wordmark sits in the middle, and six category tiles line the
bottom edge. Navigation lives in a 240 px black drawer opened by a fixed
hamburger in the top-left corner, and opening it pushes the whole page
240 px to the right. The work index is a dense grid of identical 462×258
thumbnails under a charcoal filter bar and a white heading strip. Chrome
is kept small, grey and condensed (Oswald), body text is a bookish serif
(PT Serif), and one slow ease-out curve drives nearly every transition.

**Category:** Portfolio (production company)
**Primary surface observed:** Homepage (immersive reel) + `/work`
(filterable case-study grid) + newsletter modal + cookie consent banner
**Tone:** confident, dark, gallery-like, motion-forward; chrome defers to
the work
**Framework detected (if any):** none — WordPress 4.8.28 custom theme
with jQuery 1.12.4, GSAP/TweenMax 1.19.0, Isotope 1.10.4, History.js

### Signature traits (must survive any rebuild)

1. A full-viewport black home stage (`--bg-base: #000000`) with a
   moving, muted reel behind everything and no headline copy; the build
   uses a 2D `<canvas>` reel (see Behavior → Showreel canvas).
2. Six equal category tiles (`width: 16.666%`) along the bottom 20 % of
   the home stage, labels in uppercase 24 px sans (`--font-label`)
   that fade in with a 200 ms stagger and scale to `1.1` on hover.
3. A fixed 55×54 px hamburger (`#menu-trigger`, three 23×3 px bars on
   `rgba(0, 0, 0, 0.5)`) in the top-left corner that morphs into an ×.
4. A 240 px black side drawer with `#232323` hairlines that slides in
   from the left while the page content shifts right by exactly 240 px,
   both over `0.6s cubic-bezier(0.165, 0.84, 0.44, 1)` (`--ease-u9`).
5. Two type voices only: Oswald 400 uppercase with wide tracking for
   every label, tab and button; PT Serif for reading text.
6. The work index: a 55 px `#202020` filter bar, a 55 px white heading
   strip with grey underline chips, then a flush grid of 462∶258
   thumbnails whose titles appear centred on hover.
7. Tonal elevation instead of shadows: `#000000` → `#1A1A1A` →
   `#202020`; the only shadows are a 16 px text glow and the cookie
   banner's top shadow.
8. A light cookie banner (`#F8F9FA`) fixed to the bottom edge as the
   single light surface over an otherwise all-dark page.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the home stage, drawer, work index, footer, newsletter
  modal, loader and cookie banner described here, with original
  placeholder copy and generated imagery.
- **Is not:** a copy of the original's text, logo artwork, award
  graphic, thumbnails, showreel video, sprite sheet or scripts. Those are
  replaced as described in "Assets → Substitution plan for the build".
  The category pages, case-study heroes, directors, reels, about, jobs
  and contact routes are not built; links to them are in-page anchors.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#000000` | Home stage, drawer, work grid area, page body |
| Background (elevated) | `--bg-elevated` | `#1A1A1A` | Footer, newsletter modal, open filter tab (spec) |
| Background (subtle) | `--bg-subtle` | `#202020` | Filter bar `.filter`, drawer search form |
| Background (light strip) | `--bg-strip` | `#FFFFFF` | `.work-heading-content` strip |
| Hairline (dark) | `--line-dark` | `#232323` | Drawer item borders, tile dividers on mobile |
| Text (primary) | `--text-primary` | `#FFFFFF` | Wordmark, active drawer item, card titles, modal heading |
| Text (secondary, observed) | `--text-secondary-obs` | `#5D5D5D` | Inactive drawer items on the original; NOT used for text in the build (3.19:1 on black) |
| Text (muted, observed) | `--text-muted-obs` | `#797979` | Footer copy, filter items, chips on the original; build keeps it for underlines and input borders only |
| Text (muted, build) | `--text-muted` | `#8C8C8C` | (spec) replaces `#5D5D5D` / `#797979` for every grey text on dark surfaces |
| Text (on light, muted) | `--text-on-light-muted` | `#6B6B6B` | (spec) chips on the white strip (5.33:1) |
| Text (on light) | `--text-on-light` | `#000000` | Strip title, cookie grayscale button text |
| Accent | `--accent` | `#FFFFFF` | Active states, CTA borders on hover, submit button |
| Accent (hover) | `--accent-hover` | `#BEBEBE` | Submit button hover background |
| Border (light) | `--border-light` | `#E4E4E4` | Hairlines on light surfaces (cookie options divider, spec) |
| Cookie surface | `--cookie-bg` | `#F8F9FA` | `#cookie-consent-banner` |
| Cookie ink | `--cookie-ink` | `#110000` | Accept-all background, outline button text, banner text (spec) |
| Cookie outline fill | `--cookie-outline` | `#EDEDED` | Accept-selection button |
| Cookie grey fill | `--cookie-grey` | `#DFE1E5` | Reject-all button |
| Trigger scrim | `--scrim-trigger` | `rgba(0, 0, 0, 0.5)` | `#menu-trigger` background |
| Loader scrim | `--scrim-loader` | `rgba(0, 0, 0, 0.6)` | `.loader` box |
| Modal scrim | `--scrim-modal` | `rgba(0, 0, 0, 0.7)` | `.newsletter-wrapper-popup` |
| Card overlay | `--scrim-card` | `rgba(0, 0, 0, 0.6)` | (spec) `.tab-wrap` on hover |
| CTA border (rest) | `--cta-border` | `rgba(255, 255, 255, 0.4)` | Load-more button, reel toggle ring (spec reuse of hero CTA) |

- **Usage ratios** (1440×900, top of page): black stage ≈ 92 %, white
  wordmark and labels ≈ 5 %, the reel's own colours ≈ the rest. Work
  index viewport: thumbnails ≈ 75 %, `#202020` bar + white strip ≈ 12 %,
  black gaps and the end row ≈ 13 %. Footer viewport: `#1A1A1A` ≈ 95 %.
- **Pairings (WCAG 2.x, computed):**

| Text | Background | Ratio | Verdict / use |
| --- | --- | --- | --- |
| `#FFFFFF` | `#000000` | 21.00:1 | AAA — wordmark, active drawer item |
| `#FFFFFF` | `#1A1A1A` | 17.40:1 | AAA — modal heading, footer heading |
| `#FFFFFF` | `#202020` | 16.29:1 | AAA — open filter item |
| `#8C8C8C` | `#000000` | 6.25:1 | AA — inactive drawer items (spec) |
| `#8C8C8C` | `#1A1A1A` | 5.18:1 | AA — footer copy, modal sub-line (spec) |
| `#8C8C8C` | `#202020` | 4.85:1 | AA — filter items at rest (spec) |
| `#000000` | `#FFFFFF` | 21.00:1 | AAA — strip title |
| `#6B6B6B` | `#FFFFFF` | 5.33:1 | AA — strip chips (spec) |
| `#000000` | `#BEBEBE` | 11.30:1 | AAA — submit button hover |
| `#FFFFFF` | `#666666` | 5.74:1 | AA — worst case card title and director: `--scrim-card` over a pure white thumbnail |
| `#110000` | `#F8F9FA` | 19.46:1 | AAA — cookie text |
| `#FFFFFF` | `#110000` | 20.51:1 | AAA — accept-all button |
| `#110000` | `#EDEDED` | 17.52:1 | AAA — accept-selection button |
| `#000000` | `#DFE1E5` | 16.04:1 | AAA — reject-all button |
| `#797979` | `#1A1A1A` | 4.00:1 | Original footer pairing — fails AA (v1 said 4.86) |
| `#797979` | `#202020` | 3.74:1 | Original filter pairing — fails AA (v1 said 4.0) |
| `#5D5D5D` | `#000000` | 3.19:1 | Original drawer pairing — fails AA (v1 said 4.10) |

- **Theme switching:** none. Dark is the only mode; there is no
  `prefers-color-scheme` branch. The white `.work-heading-content` strip
  and the light cookie banner are fixed local inversions, not themes.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Wordmark (home h1) | `var(--font-display)` | 400 | `clamp(4.5rem, 1.6rem + 12.4vw, 12rem)` (spec) | `1` | `0.02em` |
| Intro line (home) | `var(--font-display)` | 400 | `0.875rem` (14px) | `1.71429` (24px) | `0.1em` |
| Home tile label | `var(--font-label)` | 400 | `24px` | `16px` | `0` |
| Drawer item | `var(--font-display)` | 400 | `1rem` (16px) | `20px` | `0.05em` (spec) |
| Filter item | `var(--font-display)` | 400 | `0.875rem` (14px) | `54px` | `0.1em` (spec) |
| Filter option | `var(--font-body)` | 400 | `1rem` (16px) | `32px` (spec) | `0` |
| Strip title (h2) | `var(--font-display)` | 400 | `0.875rem` (14px) | `26px` | `0.1em` |
| Strip chip | `var(--font-display)` | 400 | `0.75rem` (12px) | `2.16667em` (26px) | `0.05em` (spec) |
| Card title | `var(--font-display)` | 400 | `1.25rem` (20px) (spec) | `1.2` | `0.02em` (spec) |
| Card director | `var(--font-body)` | 400 italic | `0.875rem` (14px) | `1.4` (spec) | `0` |
| Modal / footer heading | `var(--font-display)` | 400 | `1.25em` (20px) | `1.2em` (24px) | `0` |
| Modal / footer sub-line | `var(--font-body)` | 400 | `0.875em` (14px) | `1.4` (spec) | `0` |
| Body L (modal paragraph) | `var(--font-body)` | 400 | `1.125em` (18px) | `1.38889em` (25px) | `0` |
| Body | `var(--font-body)` | 400 | `16px` | `1.5` (spec; root observed 16px/16px) | `0` |
| Button / submit | `var(--font-display)` | 400 | `14px` | `1.71429` (24px) | `1px` |
| Load-more label | `var(--font-display)` | 400 | `0.875em` (14px) | `1.71429em` (24px) | `0.075em` |
| Footer legal | `var(--font-body)` | 400 | `0.75em` (12px) | `1.33333em` (16px) | `0` |
| Cookie heading (h2 in build) | `var(--font-body)` | 400 | `24.5px` | `29.75px` | `0` |
| Cookie body / button | `var(--font-body)` | 400 | `14px` | `16px` (body), `20px` (button, spec) | `0` |

`clamp()` resolution for the wordmark (spec): 375 px → 72.10 px;
768 px → 120.83 px; 1440 px → 192 px (capped at `12rem`).

- **text-transform:** uppercase on the wordmark, intro line, tile labels,
  drawer items (spec), filter items, strip title, strip chips, card
  titles (spec), buttons, load-more label. Sentence case everywhere else.
  Source HTML keeps sentence/title case; CSS uppercases.
- **font-variant-numeric:** `tabular-nums` on the strip's project count
  (spec) so the count does not jitter while it animates.
- **text-wrap:** `balance` on the modal heading and card titles (spec);
  `pretty` on paragraphs (spec). No hyphenation.
- **Split markup:** none on the original. The build splits nothing.
- **Smoothing:** `-webkit-font-smoothing: antialiased` on `body` (dark
  UI; spec).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Oswald (Google Fonts, observed) | Oswald | 400 | `"Oswald", Helvetica, Arial, sans-serif` | Same family; only 400 is ever used |
| PT Serif (Google Fonts, observed) | PT Serif | 400, 400 italic, 700 | `"PT Serif", Georgia, "Times New Roman", serif` | Same family |
| Droid Sans (Adobe Typekit kit, home tile labels) | Open Sans | 400 | `"Open Sans", "Droid Sans", Helvetica, Arial, sans-serif` | Open Sans is the direct successor of Droid Sans by the same designer; near-identical proportions |
| Poppins (imported by custom CSS, unused) | — | — | — | Dead code on the original; MUST NOT be loaded |

The build MUST use exactly this `<link>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400&family=Oswald:wght@400&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap">
```

### Spacing & radius

- **Base unit:** 2px grid with 4px as the common step (observed values
  are all even except the 15 / 17 px paddings carried over below).
- **Scale (tokens):** `--space-4: 4px`, `--space-8: 8px`,
  `--space-10: 10px`, `--space-12: 12px`, `--space-15: 15px`,
  `--space-16: 16px`, `--space-17: 17px`, `--space-18: 18px`,
  `--space-20: 20px`, `--space-26: 26px`, `--space-30: 30px`,
  `--space-40: 40px`, `--space-54: 54px`, `--space-60: 60px`,
  `--space-90: 90px`, `--space-110: 110px`, `--space-136: 136px`.
- **Gutter:** `--gutter: 83px` (observed strip padding-left/right) at
  ≥1001 px; `40px` at ≤1000 px (spec); `20px` at ≤660 px (spec). The
  filter bar, filter tab and strip all use `--gutter` so their text
  lines up.
- **Section padding:** home stage 0 (full bleed); work grid 0 (flush);
  end row `--space-60` top / bottom (spec); footer `136px 0 90px`
  (observed), `90px 0 60px` at ≤660 px (spec).
- **Radii:** `--radius-0: 0` everywhere by default; `--radius-ring: 20px`
  (loader ring), `--radius-round: 17px` (circular read-more/reel toggle,
  spec reuse), `--radius-cookie: 4px` (cookie buttons). No other radius.
- **Shadows:** `--shadow-text: 0 0 16px rgba(0, 0, 0, 0.15)` on the
  wordmark and intro line; `--shadow-cookie: 0 -2px 10px 0 rgba(0, 0, 0, 0.1)`
  on the banner; `--shadow-cookie-btn: 0 -2px 5px rgba(0, 0, 0, 0.2)` on
  cookie button hover. Nothing else casts a shadow.
- **Borders / hairlines:** `1px solid var(--line-dark)` on drawer items
  (top and bottom, `margin-bottom: -1px` to collapse doubles) and the
  drawer's right edge; `1px solid transparent` → `#FFFFFF` under filter
  items; `1px solid transparent` → `#797979` under strip chips;
  `1px solid #797979` under newsletter inputs (spec); `2px solid
  var(--cta-border)` → `#FFFFFF` on the load-more button.
- **Z-index layers:** `--z-wrapper: 1` (page content), `--z-strip: 5`
  (sticky strip, spec), `--z-footer: 3`, `--z-closer: 7`,
  `--z-trigger: 8`, `--z-drawer: 9` (spec; observed drawer sits under
  the trigger), `--z-loader: 100`, `--z-modal: 100` (later in DOM than
  the loader), `--z-cookie: 1000`, `--z-skip: 2000` (spec).

### Iconography

- **Style:** filled, monochrome white glyphs from one SVG sprite
  (`viewBox="370 58 1920 1080"`, `<g fill="#FFFFFF">`), positioned with
  negative `background-position`; brand logotypes for each division and
  six social glyphs live in the same sprite.
- **Library:** custom sprite (not Lucide / Phosphor / Heroicons).
- **Sizes:** 44×44 close and footer social icons, 50×50 modal social
  icons, 22–26 px utility icons.
- **Inventory for the build** (inline SVG, `fill="currentColor"` unless
  stated, every icon `aria-hidden="true"`; simple geometry only — the
  build MUST NOT trace the original sprite or any brand logo):

| Icon | Where | viewBox | Path / shapes for the build |
| --- | --- | --- | --- |
| Hamburger | `#menu-trigger` | — | Three `<span>` bars, 23×3 px, 4 px apart (CSS, not SVG) |
| Search | drawer form button | `0 0 24 24` | `<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/>` + `<path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>` |
| Close | modal `.newsletter-close` | `0 0 44 44` | `<path d="M14 14 30 30M30 14 14 30" stroke="currentColor" stroke-width="2" fill="none"/>` |
| Filter drop | after each filter item label | `0 0 10 6` | `<path d="M0 0h10L5 6z"/>` |
| Pause | `.reel-toggle` | `0 0 24 24` | `<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>` |
| Play | `.reel-toggle` | `0 0 24 24` | `<path d="M8 5v14l11-7z"/>` |
| Arrow down | load-more button | `0 0 24 24` | `<path d="M12 5v13M6 12l6 6 6-6" stroke="currentColor" stroke-width="2" fill="none"/>` |
| Social (×5) | footer + modal | — | No glyphs: 44×44 square with a two-letter Oswald label (copy keys `social.*`), see Components |
| Footer mark | `.footer-icon` | `0 0 44 44` | `<rect x="1" y="1" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2"/>` + Oswald text "U9" 16px centred (spec) |

---

## Design Tokens

```css
:root {
  /* color — surfaces */
  --bg-base: #000000;
  --bg-elevated: #1A1A1A;
  --bg-subtle: #202020;
  --bg-strip: #FFFFFF;
  --line-dark: #232323;
  /* color — text */
  --text-primary: #FFFFFF;
  --text-secondary-obs: #5D5D5D;   /* observed; not for text */
  --text-muted-obs: #797979;       /* observed; underlines + borders */
  --text-muted: #8C8C8C;           /* (spec) grey text on dark */
  --text-on-light: #000000;
  --text-on-light-muted: #6B6B6B;  /* (spec) chips on white strip */
  --accent: #FFFFFF;
  --accent-hover: #BEBEBE;
  --border-light: #E4E4E4;
  /* color — cookie banner */
  --cookie-bg: #F8F9FA;
  --cookie-ink: #110000;
  --cookie-outline: #EDEDED;
  --cookie-grey: #DFE1E5;
  /* color — scrims */
  --scrim-trigger: rgba(0, 0, 0, 0.5);
  --scrim-loader: rgba(0, 0, 0, 0.6);
  --scrim-modal: rgba(0, 0, 0, 0.7);
  --scrim-card: rgba(0, 0, 0, 0.6);
  --cta-border: rgba(255, 255, 255, 0.4);
  --tile-divider: rgba(255, 255, 255, 0.12);   /* (spec) mobile tiles */

  /* type */
  --font-display: "Oswald", Helvetica, Arial, sans-serif;
  --font-body: "PT Serif", Georgia, "Times New Roman", serif;
  --font-label: "Open Sans", "Droid Sans", Helvetica, Arial, sans-serif;
  --fs-wordmark: clamp(4.5rem, 1.6rem + 12.4vw, 12rem);
  --fs-tile: 24px;
  --fs-tile-mobile: 20px;
  --fs-body-l: 1.125rem;
  --fs-body: 1rem;
  --fs-label: 0.875rem;
  --fs-chip: 0.75rem;
  --fs-card: 1.25rem;
  --fs-heading-s: 1.25rem;
  --fs-legal: 0.75rem;
  --fs-cookie-h: 24.5px;
  --fs-cookie: 14px;
  --track-label: 0.1em;
  --track-cta: 0.075em;
  --track-drawer: 0.05em;

  /* space */
  --space-4: 4px;
  --space-8: 8px;
  --space-10: 10px;
  --space-12: 12px;
  --space-15: 15px;
  --space-16: 16px;
  --space-17: 17px;
  --space-18: 18px;
  --space-20: 20px;
  --space-26: 26px;
  --space-30: 30px;
  --space-40: 40px;
  --space-54: 54px;
  --space-60: 60px;
  --space-90: 90px;
  --space-110: 110px;
  --space-136: 136px;
  --gutter: 83px;                /* 40px ≤1000, 20px ≤660 */

  /* sizes */
  --drawer-w: 240px;
  --bar-h: 55px;                 /* filter bar and strip */
  --trigger-w: 55px;
  --trigger-h: 54px;
  --tile-band: 20%;
  --thumb-ratio: 462 / 258;
  --loader-size: 80px;
  --icon-hit: 44px;

  /* radius, shadow */
  --radius-0: 0;
  --radius-ring: 20px;
  --radius-round: 17px;
  --radius-cookie: 4px;
  --shadow-text: 0 0 16px rgba(0, 0, 0, 0.15);
  --shadow-cookie: 0 -2px 10px 0 rgba(0, 0, 0, 0.1);
  --shadow-cookie-btn: 0 -2px 5px rgba(0, 0, 0, 0.2);

  /* motion */
  --ease-u9: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-quad-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);  /* GSAP Quad.easeOut */
  --ease-linear: linear;
  --dur-micro: 300ms;
  --dur-ui: 400ms;
  --dur-shift: 600ms;
  --dur-tab-open: 800ms;
  --dur-fade-in: 1000ms;
  --dur-label-in: 2000ms;
  --dur-spin: 1200ms;
  --dur-scene: 4000ms;           /* (spec) reel scene length */
  --dur-xfade: 800ms;            /* (spec) reel crossfade */
  --delay-visibility: 400ms;
  --stagger-tile: 200ms;
  --stagger-card: 60ms;          /* (spec) */

  /* layers */
  --z-wrapper: 1;
  --z-footer: 3;
  --z-strip: 5;
  --z-closer: 7;
  --z-trigger: 8;
  --z-drawer: 9;
  --z-loader: 100;
  --z-modal: 100;
  --z-cookie: 1000;
  --z-skip: 2000;
}

/* Breakpoints (desktop-first, max-width):
   1600px, 1000px, 780px, 660px, 480px
   plus (hover: none) for touch and (prefers-reduced-motion: reduce). */
```

---

## Layout & Grid

- **Max content width:** none — every block is full-bleed. Inner text
  rows are inset by `--gutter`; the footer centres its content in a
  `max-width: 900px` column (spec).
- **Page gutter:** `83px` ≥1001 px; `40px` ≤1000 px (spec); `20px`
  ≤660 px (spec).
- **Home stage:** `position: relative; height: 100vh; height: 100svh;
  min-height: 480px (spec); overflow: hidden`. Children are absolutely
  positioned: canvas (inset 0), title (centred), tile band (bottom 20 %).
- **Work grid:** `display: grid; gap: 0` (spec, flush tiles).
  `grid-template-columns`:
  - ≥1601 px: `repeat(4, 1fr)` (spec)
  - 1001–1600 px: `repeat(3, 1fr)` (spec; 3 × 480 px ≈ the observed
    462 px tile at 1440 px)
  - 661–1000 px: `repeat(2, 1fr)` (spec)
  - ≤660 px: `1fr` (spec)
  Every cell keeps `aspect-ratio: 462 / 258`.
- **Breakpoints:** desktop-first. The build MUST write the base styles
  for desktop and override with these queries only:
  - `@media (max-width: 1600px)` — grid 4 → 3 columns.
  - `@media (max-width: 1000px)` — gutter 40 px; grid 2 columns; filter
    options 2 CSS columns.
  - `@media (max-width: 780px)` — home tiles become a vertical stack;
    intro line hidden.
  - `@media (max-width: 660px)` — gutter 20 px; grid 1 column; trigger
    padding `15px 12px`; footer and modal stack to one column.
  - `@media (max-width: 480px)` — cookie buttons stack full width;
    filter items shrink tracking to `0.05em`.
  (Observed on the original: max-width 1600 / 1000 / 780 / 767 / 660 /
  480 plus min-width 661 / 768 / 781 / 1000 / 1001 / 1600. The build
  keeps the five max-width steps above and drops the duplicates.)
- **Vertical rhythm:** 4 px; every component height is a multiple of
  2 px (55 px bars are the observed exception).
- **Fixed / sticky surfaces:** `#menu-trigger` (fixed top-left),
  `.header-nav` drawer (fixed left), `.menu-closer` (fixed, from
  `left: 240px`), `.loader` (fixed centre), `.work-heading-content`
  (sticky `top: 0` inside `#work`, spec), cookie banner (fixed bottom),
  modal scrim (fixed inset 0).

Page flow, top to bottom: `#skip` link → fixed chrome (`#menu-trigger`,
`#site-nav`, `.menu-closer`) → `.wrapper-inner` containing `main#content`
with `#home` (home stage) and `#work` (filter bar, filter tab, strip,
grid, end row), then `footer#footer` → overlays outside the wrapper:
`.loader`, `#newsletter` modal, `#cookie-consent-banner`.

---

## Page Blueprint

### 1. Fixed chrome (`#menu-trigger`, `#site-nav`)

- **Purpose:** the only navigation: a hamburger that opens a 240 px
  drawer.
- **Box:** trigger `position: fixed; top: 0; left: 0; z-index:
  var(--z-trigger)`; content box 23×18 px, padding `18px 16px` → hit
  area 55×54 px; background `--scrim-trigger`. Drawer `position: fixed;
  top: 0; left: 0; bottom: 0; width: var(--drawer-w); background:
  var(--bg-base); border-right: 1px solid var(--line-dark);
  overflow-y: auto; z-index: var(--z-drawer)`; closed transform
  `translate3d(-240px, 0, 0)`, `visibility: hidden`. The drawer starts
  at `top: 54px` so the trigger never covers the search form (spec).
- **Grid placement:** none (fixed).
- **Contents (drawer, in order):**
  1. `form.header-form[role=search]` — 240×54 px, `--bg-subtle`;
     `button.header-search-btn` 40×54 at left (search icon, colour
     `--text-muted`), `input[type=search]` 200×54 at right, transparent
     background, `--font-body` 16px, colour `--text-primary`,
     placeholder colour `--text-muted`, label copy `nav.search`.
  2. `ul#site-menu` — seven `li.menu-division > a > span` (copy
     `nav.division.*`), then eight plain `li > a` (copy `nav.page.*`).
     Each `a`: block, padding `17px 40px`, borders top and bottom
     `1px solid var(--line-dark)`, `margin-bottom: -1px`, role Drawer
     item, colour `--text-muted`; current item `.is-active` and
     `aria-current="page"` → `--text-primary`.
  3. A 30 px spacer `li.menu-gap` between divisions and pages (spec).
- **Decoration:** hairlines only.
- **Motion:** drawer slide and trigger morph (Animations → T2).
- **Responsive:** identical at every width; drawer stays 240 px; at
  ≤660 px trigger padding `15px 12px` (hit area 47×48 — still wrapped by
  a 48×48 minimum via `min-width/min-height`, spec).

### 2. Home stage (`#home`)

- **Purpose:** the first impression: a moving reel, a wordmark, six
  doors into the work.
- **Box:** `section#home.home`, `height: 100svh` (fallback `100vh`),
  `min-height: 480px` (spec), `background: var(--bg-base)`,
  `position: relative`, `overflow: hidden`.
- **Grid placement:** absolute layers, identical at every breakpoint
  except the tile band (see Responsive).
- **Contents:**
  1. `canvas.home-video` — `position: absolute; inset: 0; width: 100%;
     height: 100%`, `aria-hidden="true"`; the showreel stand-in
     (Behavior → Showreel canvas).
  2. `div.home-grain` — absolute inset 0, a CSS noise overlay
     (Substitution plan), `pointer-events: none`, `opacity: 0.06`.
  3. `h1.home-title` — absolute, `left: 50%; top: 50%; width: 90%;
     margin-top: -90px; transform: translate3d(-50%, -50%, 0)`,
     `text-align: center`, `text-shadow: var(--shadow-text)`. Holds:
     - `span.home-title__intro` — role Intro line, `--text-primary`,
       copy `home.intro`, `opacity: 0`, animation `fadeIn 1s 0.5s
       forwards, remove 1s 2.5s forwards` (the stand-in for the
       desktop title graphic that appears then leaves).
     - `span.home-title__mark` — role Wordmark, `--text-primary`, copy
       `home.wordmark`, `display: block`, `opacity: 0`, animation
       `fadeIn 1s 3.5s forwards` (spec; the mark stays).
     The `h1` text for assistive tech is the wordmark only: the intro
     span carries `aria-hidden="true"`.
  4. `ul.home-menu` — `position: absolute; left: 0; bottom: 0;
     width: 100%; height: var(--tile-band); display: flex; margin: 0;
     padding: 0; list-style: none`. Six `li` (`flex: 0 0 16.666%`),
     each holding `a.home-menu-link.home-logo.home-<key>` (block, full
     height, `position: relative`) with `span.home-logo-icon` (role
     Home tile label, `--text-primary`, `position: absolute; top: 85%;
     left: 0; right: 0; text-align: center`, `opacity: 0`, animation
     `fadeIn 2s <delay> forwards` with delays 2.0 / 2.2 / 2.4 / 2.6 /
     2.8 / 3.0 s). Keys and copy: `films`, `digital`, `games`, `vr`,
     `experiential`, `vfx` (copy `home.tile.*`).
  5. `button.reel-toggle` (spec, accessibility) — absolute, `right:
     20px; top: 20px`, 34×34 px, `border-radius: var(--radius-round)`,
     `border: 2px solid var(--cta-border)`, transparent, icon 16 px
     white; `aria-pressed="false"`, label copy `home.pause` /
     `home.play`.
- **Decoration:** the grain overlay; no gradients over the reel.
- **Motion:** T1 intro, reel loop T8, tile hover scale; drawer push
  shifts this whole stage 240 px right.
- **Responsive:** ≤780 px: `.home-title` moves to `top: 12%` of the
  stage (`margin-top: 0`), intro span `display: none`, mark animation
  `fadeIn 1s 0.5s forwards`; `ul.home-menu` becomes `flex-direction:
  column; height: 75.96%` (6 × 12.66 %, observed), each `li` `flex: 1
  1 0`, `border-top: 1px solid var(--tile-divider)`; labels `top: 50%;
  transform: translateY(-50%)`, size `--fs-tile-mobile`.

### 3. Work index (`#work`)

- **Purpose:** the portfolio: filter, then scan a flush wall of
  thumbnails.
- **Box:** `section#work.work`, `background: var(--bg-base)`,
  `position: relative`, padding 0.
- **Contents:**
  1. `div.work-heading` — wrapper whose height grows with the open tab.
     - `nav.filter[aria-label]` — `height: var(--bar-h)`,
       `background: var(--bg-subtle)`, `padding: 0 var(--gutter)`,
       `white-space: nowrap`, `overflow-x: auto` (spec, scrolls on
       narrow screens). Three `button.filter-item` (copy
       `filter.division`, `filter.director`, `filter.kind`), each
       inline-block, `height: 54px`, `padding: 0 20px` (spec; first
       item `padding-left: 0`), role Filter item, colour `--text-muted`,
       `border-bottom: 1px solid transparent`, trailing filter-drop icon
       (10×6, `margin-left: 8px`, rotates 180° when open, spec);
       `aria-expanded`, `aria-controls="filter-tab"`.
     - `div#filter-tab.filter-tab` — `height: 0; overflow: hidden;
       background: var(--bg-elevated)`; inner `div.filter-tab-inner`
       padding `30px var(--gutter) 40px` holding one
       `ul.filter-tab-list` per facet (only the open facet's list is
       `display: block`). List: `columns: 4 180px` (spec), each
       `li > button.filter-option` role Filter option, colour
       `--text-muted`, `aria-pressed`, first option is the facet's
       "All" value (copy `filter.all`).
  2. `div.work-heading-content` — `position: sticky; top: 0;
     z-index: var(--z-strip)` (spec), `background: var(--bg-strip)`,
     `padding: 15px var(--gutter) 14px`, `height: var(--bar-h)`
     box-sizing border-box, `display: flex; align-items: center;
     gap: 24px` (spec), `white-space: nowrap; overflow: hidden;
     text-overflow: ellipsis`. Holds `h2.work-heading-title` (role Strip
     title, `--text-on-light`, copy `work.title`), `ul.work-heading-active`
     (chips, role Strip chip) and, pushed right with `margin-left: auto`,
     `p.work-count` with `span.work-count__n` + `span.work-count__label`
     (copy `work.count`), role Strip chip, colour
     `--text-on-light-muted`.
  3. `ul.work-list` — the grid (Layout & Grid). Each `li.work-card`
     holds a card (Components → Work card). 12 cards are in the HTML
     at load; 12 more come from JS (Behavior → Load more).
  4. `div.work-end` — `padding: var(--space-60) var(--gutter)`,
     `text-align: center`. Holds `button.load-more` (copy
     `work.more`) and `p.work-empty` (copy `work.empty`, `hidden` until
     a filter matches nothing) and `p.work-done` (copy `work.done`,
     `hidden` until all cards are in). A `div.infinite-sentinel`
     (1 px, `aria-hidden`) sits just above it.
- **Decoration:** none; tonal steps only.
- **Motion:** T3 tab open/close, T4 filter apply, T5 load more, card
  hover; count animates with `moveNumber` / `moveText`.
- **Responsive:** grid columns per Layout & Grid; ≤1000 px filter list
  `columns: 2`; ≤660 px strip hides `ul.work-heading-active` (chips move
  into the tab as pressed options only) and keeps title + count.

### 4. Footer (`#footer`)

- **Purpose:** newsletter, social, legal.
- **Box:** `footer#footer.footer`, `position: relative; z-index:
  var(--z-footer)`, `background: var(--bg-elevated)`, colour
  `--text-muted`, `padding: 136px 0 90px`, inner `div.footer-inner`
  `max-width: 900px; margin: 0 auto; padding: 0 var(--gutter)` (spec).
- **Contents:**
  1. `div.footer-newsletter-cols` — two columns `1fr 1fr`, `gap: 40px`
     (spec), `margin-bottom: 54px`. Left column `text-align: right`:
     `h2.footer-newsletter-title` (role Modal / footer heading,
     `--text-primary`, copy `nl.title`), `p` (role sub-line, copy
     `nl.sub`). Right column: `form.js-newsletter` (Components →
     Newsletter form), ids suffixed `-footer`.
  2. `ul.footer-social` — five 44×44 squares in a centred row, `gap:
     12px` (spec), `margin-bottom: 110px`.
  3. `div.footer-icon` — 44×44 footer mark, centred.
  4. `p.footer-legal` — `padding-top: 60px`, centred, role Footer
     legal; four items separated by ` · ` (spec): copy `legal.privacy`,
     `legal.copyright`, `legal.terms`, `legal.statement`; links are
     `href="#footer"` placeholders.
- **Motion:** none (links fade colour over `--dur-micro`).
- **Responsive:** ≤660 px: padding `90px 0 60px`, newsletter columns
  stack, left column `text-align: left`, social `margin-bottom: 100px`.

### 5. Newsletter modal (`#newsletter`)

- **Purpose:** a one-time nudge to subscribe.
- **Box:** `div#newsletter.newsletter-wrapper-popup` fixed inset 0,
  `background: var(--scrim-modal)`, `z-index: var(--z-modal)`,
  `hidden` by default. Inside, `div.newsletter-popup[role=dialog]
  [aria-modal=true][aria-labelledby=nl-heading]` — `position: absolute;
  left: 50%; top: 50%; transform: translate(-50%, -50%)`,
  `background: var(--bg-elevated)`, colour `--text-muted`,
  `width: 50%; min-width: 500px; max-width: 650px`, padding `54px 40px
  40px` (spec).
- **Contents:** `button.newsletter-close` 44×44 top-right (close icon,
  `--text-primary`, copy `nl.close`); `div.newsletter-cols` (same
  two-column pattern as the footer, heading id `nl-heading`); `ul.
  newsletter-footer-social` with five 50×50 squares, centred,
  `margin-top: 40px` (spec).
- **Motion:** T6.
- **Responsive:** ≤660 px: `min-width: 0; width: calc(100% - 40px)`,
  columns stack, padding `54px 20px 30px`.

### 6. Loader (`.loader`)

- **Purpose:** feedback while cards load.
- **Box:** fixed, `left: 50%; top: 50%; width: 80px; height: 80px;
  margin: -40px 0 0 -40px; background: var(--scrim-loader);
  z-index: var(--z-loader)`, `visibility: hidden; opacity: 0`.
- **Contents:** `div.loader-spin` (15×30, `position: absolute; right:
  40px; top: 25px; overflow: hidden`) → `span` 22×22 ring `border: 4px
  solid #FFFFFF; border-radius: var(--radius-ring)`, `box-sizing:
  border-box`, `transform-origin: 100% 50%`, animation `loader 1.2s
  linear infinite paused`.
- **Motion:** shown by `body.is-loading-content` (opacity `0.3s linear
  0.4s`, spinner `running`).

### 7. Cookie banner (`#cookie-consent-banner`)

- **Purpose:** consent choice on first visit.
- **Box:** `section#cookie-consent-banner[aria-labelledby]` fixed
  `left: 0; right: 0; bottom: 0`, `background: var(--cookie-bg)`,
  colour `--cookie-ink`, `box-shadow: var(--shadow-cookie)`,
  `padding: 15px`, `text-align: center`, `font-size: 14px`,
  `z-index: var(--z-cookie)`, `hidden` until JS shows it.
- **Contents:** `h2#cookie-title` (role Cookie heading, copy
  `cookie.title`, margin `0 0 8px`); `p` (copy `cookie.body`, margin
  `0 auto 10px`, `max-width: 720px`); `div.cookie-consent-options`
  (`display: flex; justify-content: center; flex-wrap: wrap;
  margin-bottom: 10px`) with four `label` (each `margin: 0 10px`,
  wrapping an `input[type=checkbox]`): Necessary (checked, disabled),
  Analytics (checked), Preferences (checked), Marketing (unchecked) —
  copy `cookie.opt.*`; `div.cookie-consent-actions` (flex, centred,
  `gap: 10px`, spec) with three buttons (Components → Cookie button):
  Reject all, Accept selection, Accept all (copy `cookie.btn.*`).
- **Motion:** T7.
- **Responsive:** ≤480 px: buttons `flex: 1 1 100%`.

#### DOM skeleton

```html
<body class="is-top">
  <a class="skip-link" href="#work"></a>
  <a id="menu-trigger" href="#site-nav" role="button" aria-controls="site-nav" aria-expanded="false">
    <span class="bar"></span><span class="bar"></span><span class="bar"></span>
    <span class="visually-hidden"></span>
  </a>
  <nav id="site-nav" class="header-nav" aria-label="">
    <form class="header-form" role="search">
      <button class="header-search-btn" type="submit"><svg></svg><span class="visually-hidden"></span></button>
      <label class="visually-hidden" for="site-search"></label>
      <input id="site-search" type="search" name="q">
    </form>
    <ul id="site-menu">
      <li class="menu-division"><a href="#work" data-division="films"><span></span></a></li>
      <!-- digital, games, vr, experiential, vfx, presents -->
      <li class="menu-gap" aria-hidden="true"></li>
      <li class="is-active"><a href="#home" aria-current="page"></a></li>
      <!-- work, directors, reels, attractions, about, jobs, contact -->
    </ul>
  </nav>
  <div class="menu-closer" aria-hidden="true"></div>

  <div class="wrapper-inner">
    <main id="content">
      <section id="home" class="home" aria-label="">
        <canvas class="home-video" aria-hidden="true"></canvas>
        <div class="home-grain" aria-hidden="true"></div>
        <h1 class="home-title">
          <span class="home-title__intro" aria-hidden="true"></span>
          <span class="home-title__mark"></span>
        </h1>
        <button class="reel-toggle" type="button" aria-pressed="false"><svg></svg><span class="visually-hidden"></span></button>
        <ul class="home-menu">
          <li><a class="home-menu-link home-logo home-films" href="#work" data-division="films"><span class="home-logo-icon"></span></a></li>
          <!-- digital, games, vr, experiential, vfx -->
        </ul>
      </section>

      <section id="work" class="work" aria-labelledby="work-title">
        <div class="work-heading">
          <nav class="filter" aria-label="">
            <button class="filter-item" type="button" data-facet="division" aria-expanded="false" aria-controls="filter-tab"><span></span><svg></svg></button>
            <!-- director, kind -->
          </nav>
          <div id="filter-tab" class="filter-tab">
            <div class="filter-tab-inner">
              <ul class="filter-tab-list" data-facet="division">
                <li><button class="filter-option" type="button" data-value="all" aria-pressed="true"></button></li>
              </ul>
              <!-- director list, kind list -->
            </div>
          </div>
        </div>
        <div class="work-heading-content">
          <h2 id="work-title" class="work-heading-title"></h2>
          <ul class="work-heading-active"></ul>
          <p class="work-count" aria-live="polite"><span class="work-count__n"></span> <span class="work-count__label"></span></p>
        </div>
        <ul class="work-list">
          <li class="work-card is-loading" data-division="" data-director="" data-kind="">
            <a href="#work">
              <div class="work-thumb" aria-hidden="true"></div>
              <div class="tab-wrap"><div class="tab"><div class="tab-cell">
                <span class="work-list-title"></span>
                <span class="work-list-name"></span>
              </div></div></div>
            </a>
          </li>
          <!-- 11 more -->
        </ul>
        <div class="infinite-sentinel" aria-hidden="true"></div>
        <div class="work-end">
          <button class="load-more" type="button"><span></span><svg></svg></button>
          <p class="work-empty" hidden></p>
          <p class="work-done" hidden></p>
        </div>
      </section>
    </main>

    <footer id="footer" class="footer">
      <div class="footer-inner">
        <div class="footer-newsletter-cols">
          <div class="newsletter-col newsletter-col--copy"><h2></h2><p></p></div>
          <div class="newsletter-col"><form class="js-newsletter" novalidate></form></div>
        </div>
        <ul class="footer-social"><li><a href="#footer"><span aria-hidden="true"></span><span class="visually-hidden"></span></a></li></ul>
        <div class="footer-icon"><svg></svg></div>
        <p class="footer-legal"></p>
      </div>
    </footer>
  </div>

  <div class="loader" aria-hidden="true"><div class="loader-spin"><span></span></div></div>

  <div id="newsletter" class="newsletter-wrapper-popup" hidden>
    <div class="newsletter-popup" role="dialog" aria-modal="true" aria-labelledby="nl-heading">
      <button class="newsletter-close" type="button"><svg></svg><span class="visually-hidden"></span></button>
      <div class="newsletter-cols">
        <div class="newsletter-col newsletter-col--copy"><h2 id="nl-heading"></h2><p></p></div>
        <div class="newsletter-col"><form class="js-newsletter" novalidate></form></div>
      </div>
      <ul class="newsletter-footer-social"></ul>
    </div>
  </div>

  <section id="cookie-consent-banner" aria-labelledby="cookie-title" hidden>
    <h2 id="cookie-title"></h2>
    <p></p>
    <div class="cookie-consent-options"><label><input type="checkbox" name="necessary" checked disabled> <span></span></label></div>
    <div class="cookie-consent-actions">
      <button class="cookie-consent-button btn-grayscale" type="button" data-consent="reject"></button>
      <button class="cookie-consent-button btn-outline" type="button" data-consent="selection"></button>
      <button class="cookie-consent-button btn-success" type="button" data-consent="all"></button>
    </div>
  </section>
</body>
```

Newsletter form markup (used twice, ids suffixed `-footer` / `-modal`):

```html
<form class="js-newsletter" novalidate>
  <label class="visually-hidden" for="nl-email-footer"></label>
  <input id="nl-email-footer" type="email" name="email" autocomplete="email" required>
  <button class="footer-newsletter-submit" type="submit"></button>
  <p class="nl-msg" role="status" aria-live="polite"></p>
</form>
```

---

## Components

### Hamburger trigger (`#menu-trigger`)

Anatomy: `a#menu-trigger[role=button]` with three `span.bar`
(`display: block; width: 23px; height: 3px; background:
var(--text-primary); margin-top: 4px` except the first), and a
visually hidden label (copy `nav.open` / `nav.close`). Transform
transition `transform var(--dur-shift) var(--ease-u9)` on each bar.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--scrim-trigger` | bars `#FFFFFF` | none | bars at rest | — |
| Hover (closed) | `--scrim-trigger` | bars `#FFFFFF` | none | bar 1 `translate3d(0, -2px, 0)`, bar 3 `translate3d(0, 2px, 0)` | `0.6s var(--ease-u9)` |
| Focus-visible | `--scrim-trigger` | bars `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: -4px` | as default | none |
| Active / open (`body.is-menu-open`) | `--scrim-trigger` | bars `#FFFFFF` | none | bar 1 `translate3d(0, 7px, 0) rotate(45deg)`; bar 2 `scaleX(0.1)`, `opacity: 0`; bar 3 `translate3d(0, -7px, 0) rotate(-45deg)` | `0.6s var(--ease-u9)` |
| Disabled / current | n/a | | | | |

### Drawer item (`#site-menu a`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-base` | `--text-muted` | top/bottom `1px solid var(--line-dark)` | none | `color 0.3s var(--ease-u9)` |
| Hover | `--bg-base` | `#FFFFFF` | same | none | same |
| Focus-visible | `--bg-base` | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: -2px` | none | none |
| Active / pressed | `--bg-base` | `#FFFFFF` | same | none | none |
| Current (`.is-active`) | `--bg-base` | `#FFFFFF` | same | none | — |

### Home tile (`.home-menu-link`)

The whole tile is the link (full band height, 16.666 % wide). The label
is the only visible element; the scale applies to `.home-logo-icon`
(spec: scaling the full-height link would overflow the stage).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` label | none | `scale(1)` | `transform 0.6s var(--ease-u9)` |
| Hover | transparent | `#FFFFFF` | none | label `scale(1.1, 1.1)` | same |
| Focus-visible | transparent | `#FFFFFF` | label gets `outline: 2px solid #FFFFFF; outline-offset: 6px` | `scale(1.1, 1.1)` | same |
| Active / pressed | transparent | `#FFFFFF` | none | `scale(1.05)` (spec) | `0.15s` |
| Disabled / current | n/a | | | | |

### Reel toggle (`.reel-toggle`, spec)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (playing) | transparent | pause icon `#FFFFFF` at `opacity: 0.6` | `2px solid var(--cta-border)` | none | `all 0.3s var(--ease-u9)` |
| Hover | transparent | `opacity: 1` | `2px solid #FFFFFF` | none | same |
| Focus-visible | transparent | `opacity: 1` | `2px solid #FFFFFF` + `outline: 2px solid #FFFFFF; outline-offset: 3px` | none | none |
| Active / pressed (`aria-pressed=true`, paused) | transparent | play icon | `2px solid #FFFFFF` | none | same |
| Disabled | n/a | | | | |

### Filter item (`.filter-item`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent on `--bg-subtle` | `--text-muted` | `border-bottom: 1px solid transparent` | icon `rotate(0)` | `color 0.3s var(--ease-u9), border-color 0.6s var(--ease-u9)` |
| Hover | same | `#FFFFFF` | same | none | same |
| Focus-visible | same | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: -2px` | none | none |
| Active / open (`aria-expanded=true`) | same | `#FFFFFF` | `border-bottom-color: #FFFFFF` | icon `rotate(180deg)` | icon `transform 0.4s var(--ease-u9)` |
| Has selection (`.has-value`) | same | `#FFFFFF` | transparent | none | — |

### Filter option (`.filter-option`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-muted` | none | none | `color 0.3s var(--ease-u9)` |
| Hover | transparent | `#FFFFFF` | none | none | same |
| Focus-visible | transparent | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: 2px` | none | none |
| Active / pressed (`aria-pressed=true`) | transparent | `#FFFFFF` | `text-decoration: underline; text-underline-offset: 4px` (spec) | none | — |
| Disabled (no matching work) | transparent | `--text-muted` at `opacity: 0.4` | none | none | — |

### Strip chip (`.work-heading-active a`)

Each chip is a `button` inside `li`; pressing it clears that facet.
The default chip shown when nothing is filtered is copy `work.chip.all`
and is not a button.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-on-light-muted` | `border-bottom: 1px solid transparent` | none | `border-color 0.6s var(--ease-u9)` |
| Hover | transparent | `--text-on-light` | `border-bottom-color: #797979` | none | same |
| Focus-visible | transparent | `--text-on-light` | `outline: 2px solid #000000; outline-offset: 2px` | none | none |
| Active / current (`.is-active`) | transparent | `--text-on-light` | `border-bottom-color: #797979` | none | — |
| Disabled | n/a | | | | |

### Work card (`.work-card`)

Anatomy: `li.work-card > a` (block, `position: relative; overflow:
hidden; aspect-ratio: 462 / 258`) → `div.work-thumb` (absolute inset 0,
generated gradient, `transition: transform 0.6s var(--ease-u9)`) +
`div.tab-wrap` (absolute inset 0, `background: var(--scrim-card)`,
`opacity: 0`, `transition: opacity 0.3s var(--ease-u9)`) → `div.tab`
(`display: table; width: 100%; height: 100%`) → `div.tab-cell`
(`display: table-cell; vertical-align: middle; text-align: center;
padding: 0 24px`) → `span.work-list-title` (block, role Card title,
`#FFFFFF`) + `span.work-list-name` (block, role Card director,
`#FFFFFF`, `margin-top: 6px`; spec — `#BEBEBE` would fall to 3.09:1 on the
worst-case overlay).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Loading (`.is-loading`) | thumb hidden | hidden | none | card `opacity: 0` | — |
| Default | gradient thumb | overlay `opacity: 0` | none | thumb `scale(1)` | card `opacity 0.6s var(--ease-u9)` |
| Hover | gradient + `--scrim-card` | title and director `#FFFFFF`, visible | none | thumb `scale(1.05)` (spec) | overlay `0.3s`, thumb `0.6s var(--ease-u9)` |
| Focus-visible | as hover | as hover | `outline: 2px solid #FFFFFF; outline-offset: -4px` | as hover | as hover |
| Active / pressed | as hover | as hover | none | thumb `scale(1.02)` | `0.15s` |
| Filtered out (`.is-hidden`) | — | — | — | `display: none` after fade | `opacity 0.3s` then hide |

Touch (`@media (hover: none)`): overlay always visible with
`background: linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%,
rgba(0, 0, 0, 0) 60%)`, `.tab-cell` `vertical-align: bottom;
text-align: left; padding: 0 16px 14px` (spec).

### Load-more button (`.load-more`)

Observed basis: the case-study hero CTA (`padding: 10px 26px; border:
2px solid rgba(255, 255, 255, 0.4); width: 150px; uppercase`), reused
here (spec). Width `auto`, `min-width: 150px`, label + 16 px arrow,
`gap: 8px`, colour `#FFFFFF`, `background: transparent`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | `2px solid var(--cta-border)` | arrow `translateY(0)` | `all 0.3s var(--ease-u9)` |
| Hover | transparent | `#FFFFFF` | `2px solid #FFFFFF` | arrow `translateY(3px)` | same |
| Focus-visible | transparent | `#FFFFFF` | `2px solid #FFFFFF` + `outline: 2px solid #FFFFFF; outline-offset: 3px` | none | none |
| Active / pressed | `rgba(255, 255, 255, 0.08)` | `#FFFFFF` | `2px solid #FFFFFF` | none | `0.15s` |
| Disabled (`aria-busy=true`) | transparent | `#FFFFFF` at `opacity: 0.4` | `2px solid var(--cta-border)` | none | — |

### Newsletter form (`.js-newsletter`)

Input: `background: transparent; border: 0; border-bottom: 1px solid
#797979; height: 44px; width: 100%; color: #FFFFFF; font: 16px
var(--font-body); padding: 0 2px` (spec). Placeholder copy
`nl.placeholder`, colour `--text-muted`. Submit:
`.footer-newsletter-submit` `margin-top: 16px`, `height: 40px`,
`padding: 0 26px`, role Button, `background: #FFFFFF; color: #000000;
border: 0`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Input default | transparent | `#FFFFFF` | bottom `1px solid #797979` | none | `border-color 0.3s var(--ease-u9)` |
| Input focus-visible | transparent | `#FFFFFF` | bottom `1px solid #FFFFFF` + `outline: 2px solid #FFFFFF; outline-offset: 4px` | none | same |
| Input invalid (`aria-invalid=true`) | transparent | `#FFFFFF` | bottom `1px solid #FFFFFF`, message shown | none | — |
| Submit default | `#FFFFFF` | `#000000` | none | none | `background 0.6s var(--ease-u9)` |
| Submit hover | `#BEBEBE` | `#000000` | none | none | same |
| Submit focus-visible | `#FFFFFF` | `#000000` | `outline: 2px solid #FFFFFF; outline-offset: 3px` | none | none |
| Submit active | `#BEBEBE` | `#000000` | none | `translateY(1px)` (spec) | `0.1s` |
| Submit disabled (sent) | `#BEBEBE` | `#000000` at `opacity: 0.6` | none | none | — |

### Social square (`.footer-social a`, `.newsletter-footer-social a`)

44×44 (footer) or 50×50 (modal), `display: grid; place-items: center`,
`border: 1px solid var(--line-dark)` (spec), two-letter label (copy
`social.*`) in Oswald 12px, `letter-spacing: 0.05em`, colour
`--text-muted`, plus a visually hidden full name.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-muted` | `1px solid var(--line-dark)` | none | `all 0.3s linear` |
| Hover | transparent | `#FFFFFF` | `1px solid #797979` | none | same |
| Focus-visible | transparent | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: 2px` | none | none |
| Active / pressed | transparent | `#FFFFFF` | same | `opacity: 0.6` | same |
| Disabled | n/a | | | | |

### Modal close (`.newsletter-close`)

44×44, absolute `top: 8px; right: 8px`, transparent, icon `#FFFFFF`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#FFFFFF` | none | `rotate(0)` | `transform 0.3s var(--ease-u9)` |
| Hover | transparent | `#FFFFFF` | none | `rotate(90deg)` | same |
| Focus-visible | transparent | `#FFFFFF` | `outline: 2px solid #FFFFFF; outline-offset: -2px` | `rotate(90deg)` | same |
| Active / pressed | transparent | `#FFFFFF` | none | `rotate(90deg) scale(0.92)` | `0.1s` |
| Disabled | n/a | | | | |

### Cookie button (`.cookie-consent-button`)

Shared: `border: 0; border-radius: var(--radius-cookie); padding: 8px
16px; font: 14px/20px var(--font-body); cursor: pointer; margin: 0`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default `.btn-success` | `#110000` | `#FFFFFF` | none | none | `box-shadow 0.3s var(--ease-u9)` |
| Default `.btn-outline` | `#EDEDED` | `#110000` | none | none | same |
| Default `.btn-grayscale` | `#DFE1E5` | `#000000` | none | none | same |
| Hover (all) | unchanged | unchanged | `box-shadow: var(--shadow-cookie-btn)` | none | same |
| Focus-visible (all) | unchanged | unchanged | `outline: 2px solid #110000; outline-offset: 2px` | none | none |
| Active / pressed (all) | unchanged | unchanged | none | `opacity: 0.5` | none |
| Disabled | n/a | | | | |

Cookie checkbox: native `input[type=checkbox]` with `accent-color:
#110000` (spec), 16×16, `margin-right: 6px`; label text 14px
`--cookie-ink`; disabled Necessary at `opacity: 0.6`.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| jQuery | 1.12.4 (+ 1.10.2 from Google CDN) | banner comment; second `<script>` from ajax.googleapis.com | Two versions coexist |
| jQuery Migrate | 1.4.1 | `ver=1.4.1` script tag | WordPress default |
| Modernizr | 2.8.2 | `m="2.8.2"`; feature classes on `<html>` | Gates drawer animation on `csstransforms3d` |
| matchMedia polyfill | legacy | `matchMedia(` in the bundle | Used by the hero parallax |
| GSAP / TweenMax | 1.19.0 | `version="1.19.0"` in the bundle | Filter tab height tweens (`Quad.easeOut`), hero parallax |
| Slick | 1.6.0 | `version:"1.6.0"` | Reels / carousels (not on the observed surfaces) |
| Isotope | 1.10.4 | `version:"1.10.4"` | Lays out and filters `.work-list` |
| jScrollPane | unknown | `.jspContainer` / `.jspPane` in rendered drawer | Custom drawer scrollbar |
| History.js | unknown | `Site.PushStates.changePath` / `setTitle` | pushState routing home → category |
| FastClick | 1.x | many references | Removes tap delay |
| Swipe | 1.x | `a.fn.Swipe=` | Touch swipe |
| infinite-scroll | 2.x | many references | Paginates `/work` |
| jquery.dotdotdot | 1.3.7 | `version:"1.3.7"` | Truncates copy |
| WordPress core | 4.8.28 | `ver=4.8.28`; Yoast SEO 4.3 | CMS |
| Google Tag Manager / GA4 | — | container + gtag in head | Consent mode updated by the cookie banner |

**Build allowances:** none (spec). The sample MUST be vanilla JS in one
IIFE and MUST NOT load jQuery, GSAP, Isotope, Slick or any analytics
script. Replacements:

| Original | Build replacement |
| --- | --- |
| TweenLite height tween, `Quad.easeOut` | CSS `transition: height 0.8s var(--ease-quad-out)` with JS-measured target heights |
| Isotope filter + layout | CSS grid + `hidden` toggling with a 300 ms opacity fade |
| History.js pushState | `history.pushState` with a hash URL (Behavior → Tile and drawer navigation) |
| jScrollPane | native `overflow-y: auto` with `scrollbar-width: thin; scrollbar-color: #5D5D5D transparent` (spec) |
| `<video>` reel | 2D canvas reel (Behavior → Showreel canvas) |
| infinite-scroll | `IntersectionObserver` + a visible button (Behavior → Load more) |
| FastClick / Swipe | not needed |

With no external scripts there is no load-failure path; every
behavior MUST degrade to a fully readable static page with JS off
(see each behavior's no-JS note).

---

## Animations (Catalog)

### CSS @keyframes

All observed keyframes live in the single-line bundle
`tools/tmp/unit9/css/style__e7d8afbe.css` (no line numbers; one line).

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `loader` | `css/style__e7d8afbe.css:1` | 1.2s | `linear`, infinite | `body.is-loading-content` (paused otherwise) |
| `hero-next` | `css/style__e7d8afbe.css:1` | 0.6s | `ease` | case-study hero chevron hover — not used by the sample |
| `fadeIn` | `css/style__e7d8afbe.css:1` | 1s / 2s | `ease` | home intro, wordmark, tile labels |
| `remove` | `css/style__e7d8afbe.css:1` | 1s | `ease` | home intro leaves (after `fadeIn`) |
| `moveNumber` | `css/style__e7d8afbe.css:1` | 0.3s (spec; v1 inferred) | `ease` | build: project count number changes |
| `moveText` | `css/style__e7d8afbe.css:1` | 0.3s (spec) | `ease` | build: project count label changes |
| `cookieIn` | (spec) | 0.6s | `var(--ease-u9)` | cookie banner first show |

```css
@keyframes loader {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* observed; kept for completeness — the sample does not use it */
@keyframes hero-next {
  0%   { transform: translate3d(0, 0, 0); }
  49%  { opacity: 1; transform: translate3d(0, 50px, 0); }
  50%  { opacity: 0; transform: translate3d(0, 50px, 0); }
  51%  { opacity: 0; transform: translate3d(0, -50px, 0); }
  52%  { opacity: 1; transform: translate3d(0, -50px, 0); }
  100% { transform: translate3d(0, 0, 0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes remove {
  from { opacity: 1; }
  to   { opacity: 0; }
}

@keyframes moveNumber {
  from { transform: translateY(15px); opacity: 0; }
  to   { transform: translateY(1px);  opacity: 1; }
}

@keyframes moveText {
  from { transform: translateY(-15px); opacity: 0; }
  to   { transform: translateY(0);     opacity: 1; }
}

/* (spec) */
@keyframes cookieIn {
  from { transform: translate3d(0, 100%, 0); }
  to   { transform: translate3d(0, 0, 0); }
}
```

Observed transition shorthands (all with vendor prefixes on the
original; the build writes unprefixed):

- `transform .6s var(--ease-u9)` — drawer, page shift, tile labels,
  hamburger bars.
- `all .6s var(--ease-u9), visibility 0s linear .4s` — drawer
  visibility (see T2 for the build's ordering).
- `all .3s var(--ease-u9)` — link and button hovers.
- `all .3s linear` — social icon hover fades.
- `background .6s var(--ease-u9)` — newsletter submit.
- `opacity .4s ease, visibility 0s linear .4s` — strip navigation reveal.
- `border-color .6s var(--ease-u9)` — strip chips.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla (CSS classes) | T1 `home-intro` | DOMContentLoaded | Pure CSS delays; JS only sets `animation-finished` |
| vanilla (CSS classes) | T2 `drawer` | trigger click, closer click, Escape | Class `body.is-menu-open` |
| vanilla (height transition) | T3 `filter-tab` | filter item click | Replaces TweenLite `Quad.easeOut` |
| vanilla | T4 `filter-apply` | option / chip / tile click | Replaces Isotope filter |
| vanilla + IO | T5 `load-more` | sentinel intersect or button | Replaces infinite-scroll |
| vanilla | T6 `newsletter` | timer, Escape, scrim, close | — |
| vanilla | T7 `cookie` | first visit | — |
| canvas rAF | T8 `reel` | always (unless paused / reduced motion) | Replaces `<video>` |

**T1 home-intro** (times from first paint; desktop):
1. 0 ms — body has `is-top`; intro, mark and labels at `opacity: 0`.
2. 500 ms, 1000 ms, `ease` — `.home-title__intro` opacity 0 → 1
   (`fadeIn`).
3. 2000 ms, 2000 ms, `ease`, stagger 200 ms — `.home-logo-icon`
   1…6 opacity 0 → 1 (`fadeIn`; delays 2.0, 2.2, 2.4, 2.6, 2.8, 3.0 s).
4. 2500 ms, 1000 ms, `ease` — intro opacity 1 → 0 (`remove`).
5. 3500 ms, 1000 ms, `ease` — `.home-title__mark` opacity 0 → 1
   (`fadeIn`, spec).
6. 4500 ms — JS adds `body.animation-finished` and stores
   `sessionStorage['u9.intro'] = '1'`.
≤780 px: step 2 and 4 skipped (intro hidden); step 5 starts at 500 ms.
Return visit in the same session: JS adds `animation-finished` before
first paint (inline-free: script runs at end of body; CSS sets
`.animation-finished .home-title__intro { display: none }` and
`.animation-finished .home-title__mark, .animation-finished
.home-logo-icon { animation: none; opacity: 1 }`).

**T2 drawer open** (class `body.is-menu-open` added at 0 ms):
1. 0 ms, 0 ms — `#site-nav` `visibility: visible` (immediate; spec,
   see note).
2. 0 ms, 600 ms, `--ease-u9` — `#site-nav` `translate3d(-240px,0,0)` →
   `translate3d(0,0,0)`.
3. 0 ms, 600 ms, `--ease-u9` — `.wrapper-inner` `translate3d(0,0,0)` →
   `translate3d(240px,0,0)`.
4. 0 ms, 600 ms, `--ease-u9` — hamburger bars morph to ×.
5. 0 ms — `.menu-closer` `display: block`.
6. 600 ms — focus moves to the first drawer link.
**Drawer close:** same three transforms reversed over 600 ms; drawer
`visibility: hidden` applied with `transition: visibility 0s linear
0.6s` so it stays visible while sliding out; `.menu-closer` hidden at
0 ms; focus returns to `#menu-trigger`.
Note: the original delays visibility by 0.4 s on open too, which hides
the drawer for most of its slide; the build shows it immediately
(spec).

**T3 filter-tab open** (facet button click):
1. 0 ms — set `aria-expanded=true` on the button; show the facet's
   list; measure `h = .filter-tab-inner.offsetHeight`.
2. 0 ms, 800 ms, `--ease-quad-out` — `.filter-tab` height `0` →
   `h px`.
3. 200 ms, 400 ms, `--ease-u9` — option list opacity 0 → 1 (spec,
   mirror of the observed close).
4. 800 ms — set height to `auto` (so resizing reflows).
**Close:** 1. 0 ms, 400 ms, delay 200 ms — list opacity 1 → 0
(observed `delay: .2, opacity: 0`); 2. 0 ms, 800 ms,
`--ease-quad-out` — height `h px` → `0` (set px first, force reflow,
then 0); 3. on `transitionend` hide the list and set
`aria-expanded=false`. Switching facet while open: crossfade lists
(300 ms) and tween height old → new over 400 ms.

**T4 filter-apply:**
1. 0 ms, 300 ms, `--ease-u9` — cards that will hide: opacity 1 → 0.
2. 300 ms — set `hidden` on them; remove `hidden` from cards that will
   show (still `opacity: 0`).
3. 300 ms, 600 ms, `--ease-u9`, stagger 60 ms (max 12 steps, then
   all at once) — showing cards opacity 0 → 1.
4. 300 ms — count number replays `moveNumber` 0.3s; label replays
   `moveText` 0.3s.

**T5 load-more:**
1. 0 ms — body adds `is-loading-content`; button `aria-busy=true`.
2. 400 ms, 300 ms, linear — loader box opacity 0 → 1 (observed delay).
3. 700 ms — append next 6 cards with `.is-loading`.
4. 700 ms + n × 60 ms, 600 ms, `--ease-u9` — each new card opacity
   0 → 1 (remove `.is-loading`).
5. 700 ms — body removes `is-loading-content`; loader fades out 300 ms.

**T6 newsletter open / close:**
1. open 0 ms — remove `hidden`; next frame add `.is-open`.
2. 0 ms, 400 ms, `--ease-u9` — scrim opacity 0 → 1.
3. 100 ms, 600 ms, `--ease-u9` — popup `translate(-50%, -46%)` →
   `translate(-50%, -50%)`, opacity 0 → 1 (spec).
4. close: remove `.is-open`; 400 ms reverse; then set `hidden`.

**T7 cookie:** 1200 ms after load (spec) remove `hidden`, run
`cookieIn` 600 ms `--ease-u9`; on choice: 0 ms, 600 ms — `translate3d
(0, 100%, 0)`, then `hidden`.

**T8 reel:** 6 scenes × 4000 ms, crossfade 800 ms, endless loop; see
Behavior → Showreel canvas.

### Page transitions

N/A for the one-page sample. The original swaps category pages with
History.js pushState and no crossfade; the build reproduces only the
URL change (hash) and in-page scroll (Behavior → Tile and drawer
navigation).

---

## Behavior & State

### Global state and classes

- **Elements:** `document.body`, `.wrapper-inner`, `#site-nav`.
- **State:** `body` classes `is-top` (initial), `is-scrolled` (scrollY >
  54, spec), `is-menu-open`, `is-loading-content`,
  `animation-finished`, `is-reduced-motion` (mirrors the media query).
  JS object `state = { menuOpen: false, facet: null, filters:
  { division: 'all', director: 'all', kind: 'all' }, loaded: 12,
  total: 24, reelPaused: false }`.
- **No-JS fallback:** `<html class="no-js">` replaced with `js` by the
  first line of the script; under `.no-js` the intro elements and tile
  labels have `opacity: 1; animation: none`, all 12 HTML cards are
  visible, the filter bar is hidden, and the drawer is shown as a
  static list after the footer via `:target` on `#site-nav` (spec).

### Home intro

- **Elements:** `.home-title__intro`, `.home-title__mark`,
  `.home-logo-icon`.
- **State:** `sessionStorage['u9.intro']`.
- **Events:** DOMContentLoaded → if stored or reduced motion, add
  `animation-finished` at once; else `setTimeout(add, 4500)`.
- **Pseudo-code:**
  1. `seen = safeGet('u9.intro') === '1'`.
  2. if `seen || reduce` → `body.classList.add('animation-finished')`.
  3. else `setTimeout(() => { body.classList.add('animation-finished');
     safeSet('u9.intro', '1'); }, 4500)`.
- **Edge cases:** storage blocked → wrap in try/catch, treat as not
  seen; resize across 780 px during the intro → nothing special (CSS
  handles it).

### Menu open / close

- **Elements:** `#menu-trigger`, `#site-nav`, `.menu-closer`,
  `.wrapper-inner`, `#site-menu a`.
- **State:** `state.menuOpen`; `body.is-menu-open`; trigger
  `aria-expanded`; visually hidden label swaps `nav.open` ↔ `nav.close`;
  `#site-nav` gets `inert` when closed (spec; fallback `tabindex=-1`
  on links when `inert` is unsupported).
- **Events:**
  - `click #menu-trigger` → `preventDefault`; `toggleMenu()`.
  - `click .menu-closer` → `closeMenu()`.
  - `keydown Escape` (document) → if open, `closeMenu()`; if the modal
    is open, it wins (close modal only).
  - `keydown Tab` inside drawer → trap: last link + Tab → trigger;
    trigger + Shift+Tab → last link.
  - `click #site-menu a` → `closeMenu()` then follow the anchor (see
    navigation).
- **Pseudo-code (`setMenu(open)`):**
  1. `state.menuOpen = open`.
  2. `body.classList.toggle('is-menu-open', open)`.
  3. trigger `aria-expanded = String(open)`; label text swap.
  4. `nav.inert = !open`.
  5. if open → after 600 ms (0 if reduced) focus first link; else focus
     trigger.
- **Edge cases:** resize while open → keep open; scroll while open →
  allowed (no scroll lock, observed behaviour pushes not covers);
  reduced motion → transitions 0.01 ms; no-JS → `href="#site-nav"`
  jumps to the drawer, which `:target` reveals.

### Showreel canvas

- **Elements:** `canvas.home-video`, `.reel-toggle`.
- **State:** `scene` (0–5), `t0` (scene start), `paused`, `dpr =
  Math.min(devicePixelRatio, 1.5)`, `visible` (IntersectionObserver on
  `#home`, threshold 0), document visibility.
- **Scenes (spec; one per division, 4000 ms each, all colours final):**

| # | Division | Background | Motif | Motion |
| --- | --- | --- | --- | --- |
| 0 | films | vertical gradient `#0B1E24` → `#000000` | horizontal flare bar 40 % wide, 6 px tall at 48 % height, `#FFB36B` alpha 0.35 with 60 px blur (draw 8 stacked rects with decreasing alpha) | bar x from −40 % to 100 % over the scene, ease linear |
| 1 | digital | `#05060A` | grid of 24 × 14 dots, radius 2 px, `#FFFFFF` | alpha = 0.15 + 0.6 × max(0, sin(col × 0.5 + row × 0.3 − t × 3)) |
| 2 | games | radial `#1A0B2E` centre → `#0A0014` edge | wireframe cube, edge `min(w, h) × 0.32`, stroke `#7CF5FF` 1.5 px | rotate Y at 0.6 rad/s, X at 0.35 rad/s, perspective divide `z + 3` |
| 3 | vr | radial `#101018` → `#000000` | concentric rings, stroke `#FFFFFF` alpha 0.2, 1 px | 8 rings, radius = ((t × 60 + i × 80) mod 640) px, alpha fades with radius |
| 4 | experiential | `#140806` | 40 bokeh discs radius 20–70 px, fills `#FF5A36` / `#FFC24B` alpha 0.25 | drift upward 12 px/s with horizontal sine sway 20 px |
| 5 | vfx | `#000000` | 300 particles 2 px, `#9EF0FF` | fountain from bottom centre: vy −(220…380) px/s, gravity 260 px/s², respawn when below the canvas |

  Random values come from `mulberry32(9)` (spec) so every load is
  identical.
- **Events:** `resize` (debounced 150 ms) → size canvas to
  `clientWidth × dpr`, `clientHeight × dpr`, `ctx.setTransform(dpr, 0,
  0, dpr, 0, 0)`; `visibilitychange` / IO → pause loop when hidden;
  `click .reel-toggle` → toggle `paused`, `aria-pressed`, icon and
  label.
- **Pseudo-code (`frame(now)`):**
  1. if `paused || !visible` → stop requesting frames.
  2. `elapsed = now - t0`; if `elapsed >= 4000` → `scene = (scene + 1)
     % 6; t0 = now; elapsed = 0`.
  3. draw scene `scene` at `alpha = 1`.
  4. if `elapsed > 3200` → `globalAlpha = (elapsed - 3200) / 800`, draw
     scene `(scene + 1) % 6` at its local time 0…800 ms, reset alpha.
  5. `requestAnimationFrame(frame)`.
- **Edge cases:** reduced motion → draw scene 0 at t = 1.5 s once,
  never loop, hide nothing, and set the toggle to the paused state with
  `aria-pressed="true"`; `getContext('2d')` null → leave the canvas
  black and add `.home.no-canvas` which shows `background:
  radial-gradient(ellipse at 50% 40%, #1A1A1A 0%, #000000 70%)`;
  drawer open → reel keeps running (it moves with the page).

### Tile and drawer navigation

- **Elements:** `.home-menu-link[data-division]`,
  `#site-menu a[data-division]`.
- **Events:** click → `preventDefault` → `applyFilter('division', key)`
  → `history.pushState({ division: key }, '', '#work-' + key)` →
  `document.title = copy('meta.title.division', key)` → scroll to
  `#work` (`behavior: smooth`, `auto` under reduced motion) → focus
  `#work-title` (`tabindex=-1`). `popstate` → read `location.hash`;
  `#work-<key>` restores that division, anything else restores `all`.
  On load, a `#work-<key>` hash applies that filter without scrolling
  animation.
- **Edge cases:** `presents` (drawer only) has no cards → filter shows
  `work.empty`; pages links (`#home`, `#work`, `#footer`) are plain
  anchors.

### Filters

- **Elements:** `.filter-item[data-facet]`, `#filter-tab`,
  `.filter-tab-list[data-facet]`, `.filter-option[data-value]`,
  `.work-heading-active`, `.work-count`.
- **State:** `state.facet` (open facet or null), `state.filters`.
  Option lists are built by JS from the card data (directors sorted
  A–Z; kinds in copy-deck order; divisions in tile order + presents).
- **Events:**
  - `click .filter-item` → if `state.facet === facet` close tab; else
    open/switch (T3).
  - `click .filter-option` → `applyFilter(facet, value)`; close tab.
  - `click .work-heading-active button` → `applyFilter(facet, 'all')`.
  - `click` outside `.work-heading` while open → close tab.
  - `keydown Escape` while tab open → close tab, focus its button.
- **Pseudo-code (`applyFilter(facet, value)`):**
  1. `state.filters[facet] = value`.
  2. update `aria-pressed` in that facet's list; toggle `.has-value`
     on the facet button.
  3. `match = card => ['division','director','kind'].every(f =>
     state.filters[f] === 'all' || card.dataset[f] === state.filters[f])`.
  4. run T4 over loaded cards; `n = count(match)`.
  5. render chips: one chip per non-`all` facet (label = option text);
     if none, the static `work.chip.all` chip.
  6. count text: `n` + (`n === 1` ? `work.count.one` :
     `work.count.many`); `work-empty` shown when `n === 0`.
  7. if more cards remain to load, keep the load-more row visible.
- **Edge cases:** filters apply to cards appended later (T5 checks
  `match` before revealing); resize while the tab is open → height is
  `auto` after the transition so nothing clips; touch → no hover
  dependence.

### Load more

- **Elements:** `.infinite-sentinel`, `.load-more`, `.loader`.
- **State:** `state.loaded` (12), `state.total` (24), `busy`.
- **Events:** IO on sentinel (`rootMargin: '0px 0px 400px 0px'`,
  threshold 0) → `loadNext()`; `click .load-more` → `loadNext()`.
- **Pseudo-code (`loadNext()`):**
  1. if `busy || state.loaded >= state.total` → return.
  2. `busy = true`; T5 steps 1–2.
  3. after 700 ms (spec; simulated latency): build the next 6 cards
     from the `CARDS` array in JS (same markup as HTML cards), append,
     `state.loaded += 6`.
  4. reveal those that `match` (T5 step 4); hidden ones get `hidden`.
  5. update the count; if `state.loaded >= state.total` → disconnect
     IO, hide `.load-more`, show `work.done`.
  6. `busy = false`; T5 step 5.
- **Edge cases:** IO unsupported → button only; reduced motion → no
  fades, loader still shows for 700 ms; the sentinel only auto-loads
  once per user scroll (auto-load at most 1 batch until the user
  scrolls again, spec) so the footer stays reachable.

### Newsletter modal and forms

- **Elements:** `#newsletter`, `.newsletter-close`, `.js-newsletter`.
- **State:** `sessionStorage['u9.nl']`; `lastFocus`.
- **Events:**
  - Auto-open (spec): 8000 ms after load, once per session, only if the
    cookie banner is hidden and the drawer is closed; otherwise retry
    when the banner closes (+3000 ms). Never auto-open under 660 px.
  - `click .newsletter-close`, `click` on the scrim (target ===
    wrapper), `keydown Escape` → close.
  - Focus trap inside `.newsletter-popup` while open; on open focus the
    email input; on close restore `lastFocus`.
  - `submit .js-newsletter` → `preventDefault`; trim value; if empty →
    `nl.error.empty`; if not `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` →
    `nl.error.invalid`; set `aria-invalid`, message in `.nl-msg`, focus
    input. Else disable submit, message `nl.success`, reset input,
    store `u9.nl = '1'`, and close the modal after 1600 ms if the form
    was inside it. No network request.
- **Edge cases:** body scroll locked (`overflow: hidden` on `html`)
  while open; reduced motion → no transforms, opacity only 0.01 ms.

### Cookie consent

- **Elements:** `#cookie-consent-banner`, its checkboxes and buttons.
- **State:** `localStorage['consentMode']` JSON `{ necessary: true,
  analytics, preferences, marketing }` (observed key and shape).
- **Events:** load → if no stored value, show after 1200 ms (T7).
  `click [data-consent=all]` → all true; `selection` → read the
  checkboxes; `reject` → all false except necessary. Then store, hide
  (T7), and move focus to `#home` skip target if focus was inside the
  banner (spec).
- **Pseudo-code:** `save(mode) { try { localStorage.setItem
  ('consentMode', JSON.stringify(mode)); } catch (e) {} hide(); }`.
- **Edge cases:** storage blocked → banner shows every load but still
  hides on choice; nothing is ever sent anywhere (no gtag call); the
  banner does not trap focus and is placed last in DOM order.

### Resize and touch

- **Events:** `resize` (150 ms debounce) → canvas size; if the tab is
  open and its height is px, re-measure.
- **Touch:** detected with `matchMedia('(hover: none)')`; affects only
  CSS (card overlay always visible, tile label no scale). Tap targets
  ≥44×44 (trigger, toggle, close, social, chips have `padding: 9px 0`
  inside the 55 px strip, spec).

---

## Assets

Inventory from the v1 dump manifest (`tools/tmp/unit9/`, captured
2026-06-20; the dump is not present in this checkout, so values are
carried from v1). None of these files may be copied into the build.

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | None in the dump; the immersive effect is a `<video>`, not WebGL |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Oswald | 400 | woff2 (5 subsets) | Google Fonts | No — CDN; mirror `playwright/fonts/TK3_WkUHHAIjg75cFRf3bXL8LICs1_FvsUZiZQ__545ba9d2.woff2` |
| PT Serif | 400, 700, 400 italic, 700 italic | woff2 | Google Fonts | No — CDN; mirror `playwright/fonts/EJRVQgYoZZY2vCFuvAFWzr8__ec8ef22a.woff2` |
| Droid Sans | 400, 700 | woff2, woff, otf | Adobe Typekit kit `rgb0ivf` | No — Typekit CDN |
| Poppins | 300, 400, 500, 700 | — | Google Fonts `@import` in custom CSS | No — declared, unused |

### Images

49 files in `tools/tmp/unit9/images/` plus the mobile hero logo in
`playwright/images/`. Every work thumbnail is a 462×258 raster.

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/adage_2__623c3cc7.png` | PNG | ≈1280 wide | 121 819 B | `/wp-content/themes/unit9/images/adage_2.png` | Desktop `.home-title` graphic (appears then leaves) |
| `playwright/images/UNIT9-Website-Hero-2023__d686de67.png` | PNG | — | — | CloudFront `UNIT9-Website-Hero-2023.png` | Mobile `.home-title` logo swap via CSS `content:` |
| `images/CASE-Study-462x258__16ff5043.png` | PNG | 462×258 | 133 681 B | `/wp-content/uploads/CASE-Study-462x258.png` | Work thumb |
| `images/coca-cola-fresco-header-462x258__75d066f1.png` | PNG | 462×258 | 266 569 B | `/wp-content/uploads/…` | Work thumb |
| `images/DBC_WASHAWAY_4-462x258__4ec255d3.png` | PNG | 462×258 | 122 901 B | `/wp-content/uploads/…` | Work thumb |
| `images/do_act_on_ckd_19_graded-…-462x258__602bd5c1.png` | PNG | 462×258 | 189 068 B | `/wp-content/uploads/…` | Work thumb |
| `images/Dove-Header-Darker-462x258__75aa5eeb.png` | PNG | 462×258 | 75 535 B | `/wp-content/uploads/…` | Work thumb |
| `images/facebookshareable-20-462x258__7d95a0e1.png` | PNG | 462×258 | 181 080 B | `/wp-content/uploads/…` | Work thumb |
| `images/five_12-462x258__bf52a1e7.jpeg` | JPEG | 462×258 | 41 057 B | `/wp-content/uploads/…` | Work thumb |
| `images/Footer-5-462x258__44c23508.png` | PNG | 462×258 | 127 238 B | `/wp-content/uploads/…` | Work thumb |
| `images/Frame1_PegasusRelay_1-1-462x258__924743b8.jpg` | JPEG | 462×258 | 15 709 B | `/wp-content/uploads/…` | Work thumb |
| `images/Header-{3,5,9,10,11}-462x258__*.png` (5 files) | PNG | 462×258 | 146–217 KB | `/wp-content/uploads/…` | Work thumbs |
| `images/header_new_large-1-462x258__a8cef15e.png` | PNG | 462×258 | 186 964 B | `/wp-content/uploads/…` | Work thumb |
| `images/header-updated-462x258__b1a0f407.png` | PNG | 462×258 | 199 628 B | `/wp-content/uploads/…` | Work thumb |
| `images/Hero-26-462x258__bd0ddf5c.png`, `Hero-462x258__d3386d04.jpeg`, `Hero_SKY_UP_1-462x258__ab240e60.jpeg` | PNG/JPEG | 462×258 | — | `/wp-content/uploads/…` | Work thumbs |
| `images/lego-x-pharrell-…-462x258__e8946ab6.png` | PNG | 462×258 | — | `/wp-content/uploads/…` | Work thumb |
| `images/mtv-active-minds-…-462x258__8aaedbf1.jpg`, `nike-win-on-air-…-462x258__7d9c58bf.jpg`, `syky-apple-vision-pro-…-462x258__c124f038.jpg` | JPEG | 462×258 | — | `/wp-content/uploads/…` | Work thumbs |
| `images/unit9_royal_mint_013-462x258__b8cac5ec.png`, `vizio-watch-us-ad-…-462x258__e666239f.jpeg`, `stok-cold-brew-…-462x258__09b9e55f.jpeg` | PNG/JPEG | 462×258 | — | `/wp-content/uploads/…` | Work thumbs |
| `images/Screenshot-2024-*-462x258__*.png`, `screenshot-202*-462x258__*.png`, `screen-shot-2024-01-24-…-462x258__2a123132.png`, `zrzut-ekranu-2024-*-462x258__*.png` (9 files) | PNG | 462×258 | — | `/wp-content/uploads/…` | Work thumbs |
| `images/9image__9cdda9fe.png` | PNG | — | 18 571 B | `/wp-content/uploads/9image.png` | `/work` OG image |
| `images/favicon__6fd182ed.ico`, `favicon-96x96__9199dd64.png` | ICO/PNG | 16/32, 96×96 | 12 014 B / 9 377 B | theme `images/` | Favicons |
| `images/apple-touch-icon*__*.png` (5 files) | PNG | 57–180 px | 3–6 KB | theme `images/` | iOS icons |
| `images/360-icon__f1252b13.png`, `notice-icon__4f41a014.png` | PNG | small | 2 162 B / — | theme `images/` | UI hints |
| `images/android_market__9e95ff77.png`, `ios_app_store__49a69bbf.png` | PNG | badges | 577 B / — | theme `images/` | Store badges |

### SVGs & icons

- Inline SVGs in the original HTML: 0.
- Standalone SVGs (7): `svgs/sprite__2951922b.svg` (44 233 B; all
  division logotypes, social glyphs and UI icons, `viewBox="370 58 1920
  1080"`, fill `#FFFFFF`); `unit9_logo__93eef13b.svg` (3 631 B, footer
  logo via `<img>`); `unit9-technology-big__099128be.svg`;
  `unit9-technology-black__aebeded9.svg`; `google-plus__21147a7d.svg`;
  `google-plus-black__db4a748f.svg`; `linkedin-black__8d786466.svg`.
- Icon system: `.icon-<name>` classes using the sprite as a
  background with per-icon `background-position`; `is-active`,
  `is-black`, `is-gray` variants shift the position.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (remote) `V6_UNIT9-HOMEPAGE-REEL-2.mp4` on CloudFront | MP4 H.264 | Home reel; `muted loop`, sized 1600×900 with `margin-left: -80px` (cover) |
| (remote) `V6_-UNIT9-HOME-REEL.webm` on CloudFront | WebM VP9 | Same reel |
| — | audio | None |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Home reel video (MP4/WebM) | `<canvas>` showreel | 6 scenes × 4 s, 800 ms crossfade (Behavior → Showreel canvas); fallback `radial-gradient(ellipse at 50% 40%, #1A1A1A 0%, #000000 70%)` |
| Film texture of the reel | CSS grain overlay | `.home-grain { background-image: url("data:image/svg+xml,…feTurbulence baseFrequency='0.9' numOctaves='2'…"); background-size: 160px; opacity: 0.06; mix-blend-mode: screen }` (spec; SVG written for the build) |
| Desktop title graphic (`adage_2.png`) | Intro text line | `span.home-title__intro`, role Intro line, copy `home.intro` |
| Wordmark / mobile hero logo PNG | Plain text | `span.home-title__mark`, Oswald 400, `--fs-wordmark`, uppercase, `0.02em`; copy `home.wordmark` |
| Division logotypes in sprite | Text labels | Open Sans 400 24 px uppercase (tiles), Oswald (drawer) |
| Social glyphs in sprite | Two-letter squares | Components → Social square; copy `social.*` |
| Footer logo SVG | Square + "U9" | Iconography → Footer mark |
| UI icons (search, close, drop) | Inline SVG | Iconography inventory |
| 462×258 work thumbnails | Generated gradient panels | `.work-thumb { background: radial-gradient(circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 45%), linear-gradient(var(--ga), var(--c1) 0%, var(--c2) 100%) }`, values per card from the palette table below |
| Favicons | Inline data-URI SVG | Black square with white "9" in Arial 18px (spec) |
| Store badges, 360 icon, notice icon | Not built | — |

Thumbnail palette (spec; card *i* uses row `i mod 12`; cards 13–24 add
180° to the angle and swap `--gx`):

| Row | `--c1` | `--c2` | `--ga` | `--gx` / `--gy` |
| --- | --- | --- | --- | --- |
| 0 | `#2B1D14` | `#C9773A` | 135deg | 30% / 30% |
| 1 | `#0E2433` | `#3FA7C9` | 160deg | 70% / 25% |
| 2 | `#1B1B1B` | `#6E6E6E` | 120deg | 50% / 40% |
| 3 | `#2A0E1F` | `#D94E7A` | 200deg | 25% / 60% |
| 4 | `#0F2A1D` | `#4FBF7F` | 145deg | 65% / 35% |
| 5 | `#14142E` | `#6C63FF` | 110deg | 40% / 20% |
| 6 | `#2E2410` | `#E8C547` | 175deg | 75% / 55% |
| 7 | `#101C24` | `#9FB8C8` | 130deg | 35% / 70% |
| 8 | `#2B0F0F` | `#E2452F` | 150deg | 55% / 30% |
| 9 | `#0B0B0B` | `#3A3A3A` | 190deg | 20% / 45% |
| 10 | `#1A2A2E` | `#7FD1C7` | 125deg | 60% / 65% |
| 11 | `#241A30` | `#B58CE0` | 165deg | 45% / 25% |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- One signature curve, `--ease-u9` (`cubic-bezier(0.165, 0.84, 0.44,
  1)`), for every transform and most colour changes.
- Three durations: `--dur-micro` 300 ms (hovers), `--dur-ui` 400 ms
  (small UI, fades), `--dur-shift` 600 ms (drawer, page shift, tile
  scale, card reveal). Long fades (1–2 s) only in the home intro.
- `linear` only for opacity-only fades of icons and the loader.
- Transform and opacity only — never animate `top` / `left` / `width`;
  the single exception is the filter tab's `height`, as on the original.
- Motion is choreographed on entry (intro) and on user action; nothing
  reveals on scroll.

### Specific behaviors

- **Link hover:** colour `--text-muted` → `#FFFFFF`, 300 ms
  `--ease-u9`; no underline (strip chips use the 1 px underline).
- **Tile hover:** label `scale(1.1)` 600 ms `--ease-u9`.
- **Hamburger hover:** outer bars spread ±2 px, 600 ms.
- **Drawer:** 240 px slide + 240 px page push, 600 ms.
- **Filter tab:** height 800 ms `--ease-quad-out`; contents fade 400 ms.
- **Card hover:** overlay opacity 0 → 1 300 ms; thumb `scale(1.05)`
  600 ms (spec).
- **Buttons:** cookie buttons gain `--shadow-cookie-btn` on hover and
  drop to `opacity: 0.5` on press; submit background `#FFFFFF` →
  `#BEBEBE` over 600 ms.
- **Close icon:** rotates 90° on hover, 300 ms.
- **Count change:** number `moveNumber`, label `moveText`, 300 ms.
- **Cursor:** native; `cursor: pointer` on every interactive element.
- **Scroll effects:** none in the sample (the original's GSAP parallax
  belongs to case-study heroes, which are not built).

### Reduced motion

Under `@media (prefers-reduced-motion: reduce)` (the original has no
such branch; the build adds it):

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
    scroll-behavior: auto !important;
  }
  .home-title__intro { display: none; }
  .home-title__mark, .home-logo-icon { opacity: 1; }
  .loader-spin span { animation: none; border-right-color: transparent; }
}
```

JS: `const reduce = matchMedia('(prefers-reduced-motion: reduce)')`;
when `reduce.matches` → reel draws one still frame and the toggle shows
paused; intro marked finished at once; scrolls use `behavior: 'auto'`;
focus moves without waiting 600 ms. Listen for `change` and re-apply.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Wide | default (≥1601) | 83px | 4 | Base styles |
| Desktop | `(max-width: 1600px)` | 83px | 3 | Grid 3 columns |
| Tablet | `(max-width: 1000px)` | 40px | 2 | Grid 2 columns; filter options `columns: 2`; modal `width: 70%` |
| Large phone | `(max-width: 780px)` | 40px | 2 | Home tiles stack vertically (6 × 12.66 %); intro hidden; title at 12 % |
| Phone | `(max-width: 660px)` | 20px | 1 | Grid 1 column; trigger padding `15px 12px`; strip chips hidden; footer and modal single column; footer padding `90px 0 60px`; newsletter never auto-opens |
| Small phone | `(max-width: 480px)` | 20px | 1 | Cookie buttons full width; filter item tracking `0.05em`, padding `0 14px` |

Per section:

- **Chrome:** trigger and drawer identical at every width; drawer
  `overflow-y: auto` so the 15 items scroll on short screens.
- **Home:** stage always fills the viewport (`100svh`, `min-height:
  480px`); tile band horizontal → vertical at 780 px; wordmark scales
  with `--fs-wordmark` (72 px at 375 px).
- **Work:** filter bar scrolls horizontally if the three items do not
  fit (`overflow-x: auto; scrollbar-width: none`); strip keeps title +
  count only under 660 px; grid columns as above.
- **Footer / modal:** two columns → one under 660 px.
- **320 px rule:** at 320×568 nothing overflows horizontally:
  wordmark resolves to 72 px ("UNIT9" ≈ 190 px wide), tiles stack,
  the strip ellipsises, cards are 320 px wide (179 px tall), the modal
  is `calc(100% - 40px)`, cookie buttons wrap. `html, body {
  overflow-x: hidden }` is NOT allowed as a fix; widths must fit.
- **Touch (`hover: none`):** card titles always visible on a bottom
  gradient; tile labels do not scale; hamburger spread disabled; all
  targets ≥44×44 px; the drawer closes on tap outside (closer) and on
  link tap.

---

## Content & Voice

- **Tone:** confident and understated; the work does the talking. The
  homepage has no headline sentence; chrome labels are single nouns.
- **Sentence length:** short; the only longer copy is the cookie notice
  and the newsletter sub-line.
- **Capitalization:** labels set in sentence/title case in source and
  uppercased by CSS; paragraphs in sentence case.
- **Punctuation:** plain; middle dots as separators in legal lines;
  no exclamation marks except one in the newsletter success line
  (spec, playful register of the original nudge).
- **CTA vocabulary:** one or two words — sign up, load more, accept,
  reject. No sales language; nothing to buy.

### Copy deck for the build

All strings are original to the build. Division and page names are
generic category words.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | UNIT9 — Production studio (sample) | 34 |
| `meta.title.division` | `<title>` after a filter | {Division} — UNIT9 (sample) | — |
| `meta.description` | `<meta name=description>` | Sample rebuild of a production studio portfolio: reel, categories and a filterable work index. | 96 |
| `skip` | `.skip-link` | Skip to work | 12 |
| `nav.label` | `#site-nav aria-label` | Site | 4 |
| `nav.open` / `nav.close` | trigger hidden label | Open menu / Close menu | 9 / 10 |
| `nav.search` | search label + placeholder | Search the studio | 17 |
| `nav.division.films` | drawer | Films | 5 |
| `nav.division.digital` | drawer | Digital | 7 |
| `nav.division.games` | drawer | Games | 5 |
| `nav.division.vr` | drawer | VR / AR | 7 |
| `nav.division.experiential` | drawer | Experiential | 12 |
| `nav.division.vfx` | drawer | Real-time VFX | 13 |
| `nav.division.presents` | drawer | Originals | 9 |
| `nav.page.*` | drawer | Home · Work · Directors · Reels · Attractions · About · Jobs · Contact | — |
| `home.label` | `#home aria-label` | Showreel | 8 |
| `home.intro` | intro line | Film · Digital · Games · VR · Live · Real-time | 46 |
| `home.wordmark` | `h1` mark | UNIT9 | 5 |
| `home.tile.films` | tile | Films | 5 |
| `home.tile.digital` | tile | Digital | 7 |
| `home.tile.games` | tile | Games | 5 |
| `home.tile.vr` | tile | VR / AR | 7 |
| `home.tile.experiential` | tile | Live | 4 |
| `home.tile.vfx` | tile | Real-time | 9 |
| `home.pause` / `home.play` | reel toggle label | Pause reel / Play reel | 10 / 9 |
| `filter.label` | `nav.filter aria-label` | Filter work | 11 |
| `filter.division` | filter item | Division | 8 |
| `filter.director` | filter item | Director | 8 |
| `filter.kind` | filter item | Type | 4 |
| `filter.all` | first option | All | 3 |
| `work.title` | strip `h2` | Work | 4 |
| `work.chip.all` | default chip | Everything | 10 |
| `work.count.one` / `work.count.many` | count label | project / projects | 7 / 8 |
| `work.more` | load-more | More work | 9 |
| `work.empty` | empty row | Nothing here yet. Try another filter. | 37 |
| `work.done` | end row | That's the lot for now. | 23 |
| `nl.title` | footer + modal `h2` | Want the next one first? | 24 |
| `nl.sub` | sub-line | One short letter, a few times a year. | 37 |
| `nl.label` | input label | Email address | 13 |
| `nl.placeholder` | input placeholder | E-mail | 6 |
| `nl.submit` | submit | Sign up | 7 |
| `nl.close` | close label | Close newsletter | 16 |
| `nl.error.empty` | message | Add your email address first. | 29 |
| `nl.error.invalid` | message | That address looks incomplete. | 30 |
| `nl.success` | message | You're in! Watch your inbox. | 28 |
| `social.fb` / `social.x` / `social.ig` / `social.in` / `social.yt` | squares (label · hidden name) | Fb · Facebook / X · X / Ig · Instagram / In · LinkedIn / Yt · YouTube | — |
| `legal.privacy` | footer | Privacy | 7 |
| `legal.copyright` | footer | © 2026 Sample studio rebuild | 28 |
| `legal.terms` | footer | Terms of use | 12 |
| `legal.statement` | footer | Ethics statement | 16 |
| `legal.contact` | footer, after legal row | hello@studio.example | 20 |
| `cookie.title` | banner `h2` | Cookie settings | 15 |
| `cookie.body` | banner `p` | This sample stores your choice in your own browser and sends nothing anywhere. Pick what you're happy with. | 107 |
| `cookie.opt.necessary` … `marketing` | labels | Necessary · Analytics · Preferences · Marketing | — |
| `cookie.btn.reject` / `selection` / `all` | buttons | Reject all / Accept selection / Accept all | 10 / 16 / 10 |

Directors (fictional): Mara Velt, Ode Kasprzak, Lio Fenwick, Tamsin
Rhee, Joaquim Brandt, Nell Arkwright. Kinds (in this order):
Campaign, Installation, App, Game, Film, Live event.

Cards (`CARDS` array; 1–12 in HTML, 13–24 appended by JS; all names
fictional):

| # | Title | Director | Division | Kind |
| --- | --- | --- | --- | --- |
| 1 | Tidewater Lanterns | Mara Velt | experiential | Installation |
| 2 | Paper Comet | Lio Fenwick | films | Film |
| 3 | Night Shift Arcade | Ode Kasprzak | games | Game |
| 4 | Orchard Signal | Tamsin Rhee | digital | App |
| 5 | Glass Harbour | Joaquim Brandt | vr | Installation |
| 6 | Velvet Thunder | Nell Arkwright | vfx | Campaign |
| 7 | The Quiet Relay | Mara Velt | films | Campaign |
| 8 | Fieldnotes Live | Tamsin Rhee | experiential | Live event |
| 9 | Copper Bloom | Lio Fenwick | digital | Campaign |
| 10 | Low Orbit Picnic | Joaquim Brandt | vr | App |
| 11 | Static Choir | Ode Kasprzak | vfx | Film |
| 12 | Marble Run Derby | Nell Arkwright | games | Live event |
| 13 | Saltglass | Mara Velt | digital | Installation |
| 14 | Hollow Mountain | Lio Fenwick | films | Film |
| 15 | Pocket Weather | Tamsin Rhee | digital | App |
| 16 | Second Sun | Joaquim Brandt | vfx | Campaign |
| 17 | Tin Parade | Nell Arkwright | experiential | Live event |
| 18 | Kite Theory | Ode Kasprzak | games | Game |
| 19 | Deep Field Diner | Mara Velt | vr | Installation |
| 20 | Rust & Velvet | Lio Fenwick | films | Campaign |
| 21 | Moth Radio | Tamsin Rhee | vfx | Film |
| 22 | Brick Lantern | Joaquim Brandt | experiential | Installation |
| 23 | Lucky Static | Ode Kasprzak | digital | Campaign |
| 24 | North Window | Nell Arkwright | games | App |

The brand name appears only as the plain-text wordmark and in
`<title>`; no original copy, taglines, client names or project names are
used.

---

## Information Architecture

Routes observed on the original (from v1): `/` (reel + tiles),
`/films`, `/digital`, `/games`, `/vr`, `/experiential`,
`/real-time-vfx`, `/presents` (category indexes with hero + grid),
`/work` and `/work/all` (filterable index; facets director, division,
kind embedded as JSON), `/directors`, `/reels`, `/attractions`,
`/about`, `/jobs`, `/contact`, `/cookie-policy`, three legal PDFs, and a
newsletter endpoint.

The sample is one page that represents `/` followed by `/work`:

| Original route | In the sample |
| --- | --- |
| `/` | `#home` |
| `/work`, `/work/all` | `#work` with all filters `all` |
| `/<division>` | `#work-<division>` (division filter applied, Behavior → Tile and drawer navigation) |
| `/presents` | `#work-presents` (empty state) |
| `/directors`, `/reels`, `/attractions`, `/about`, `/jobs`, `/contact` | `href="#footer"` placeholders (spec) |
| Legal PDFs, cookie policy | `href="#footer"` placeholders |
| Social profiles | `href="#footer"` placeholders |

---

## Accessibility

- **Color contrast:** see the pairings table in Visual Language → Color.
  Every text pairing in the build is ≥4.5:1; the original's
  `#5D5D5D` / `#797979` greys fail on their dark backgrounds
  (3.19–4.00:1), so the build uses `#8C8C8C` on dark and `#6B6B6B` on
  the white strip. Non-text: the `rgba(255, 255, 255, 0.4)` button ring
  on black is 3.66:1 effective (it blends to `#666666`) — passes the 3:1
  non-text requirement.
- **Focus indicators:** `:focus-visible { outline: 2px solid #FFFFFF;
  outline-offset: 2px }` on dark surfaces; `outline-color: #000000` on
  the white strip; `#110000` inside the cookie banner; inset offsets
  where the element is flush with a viewport edge (trigger, cards,
  drawer items). `:focus:not(:focus-visible) { outline: none }`. The
  original relied on browser defaults.
- **Keyboard:** order = skip link → trigger → (drawer when open) →
  reel toggle → six tiles → filter items → (tab options when open) →
  chips → cards → load-more → footer form → social → legal → cookie
  banner (last). Escape closes, in priority: modal, filter tab,
  drawer. Drawer and modal trap focus while open and restore it on
  close. Skip link `.skip-link` is visually hidden until focused, then
  `position: fixed; left: 70px; top: 10px; z-index: var(--z-skip);
  background: #FFFFFF; color: #000000; padding: 10px 16px`, Oswald 14px
  uppercase (the original had none).
- **Landmarks:** `nav#site-nav[aria-label]`, `main#content`,
  `section#home[aria-label]`, `section#work[aria-labelledby]`,
  `nav.filter[aria-label]`, `footer#footer`, cookie
  `section[aria-labelledby]`, modal `role=dialog aria-modal=true
  aria-labelledby` (the original's modal had no dialog semantics).
- **Motion:** reduced-motion branch above; the reel has a pause button
  (the original's autoplaying reel had none — WCAG 2.2.2).
- **Alt text:** thumbnails are CSS backgrounds with `aria-hidden`; the
  card link's accessible name is its title + director text. Decorative
  SVGs `aria-hidden="true" focusable="false"`; social squares carry a
  visually hidden full name; the canvas and grain are `aria-hidden`.
- **Forms:** real `<label>` for each input (the original used only a
  placeholder); errors via `aria-invalid` + `role=status` message;
  cookie checkboxes wrapped in labels (observed).
- **Live regions:** `.work-count` is `aria-live="polite"`, so filter
  results are announced; load-more announces through the same count.
- **Language and title:** `<html lang="en">`, unique `<title>`.

---

## Build Specification

### Files

- `showcase/html/unit9/index.html` — links `../../css/unit9/style.css`
  and `../../js/unit9/script.js` (two levels up, exactly).
- `showcase/css/unit9/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/unit9/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>UNIT9 — Production studio (sample)</title>
  <meta name="description" content="Sample rebuild of a production studio portfolio: reel, categories and a filterable work index.">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23000000'/%3E%3Ctext x='16' y='23' text-anchor='middle' font-family='Arial' font-size='18' fill='%23FFFFFF'%3E9%3C/text%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400&family=Oswald:wght@400&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap">
  <link rel="stylesheet" href="../../css/unit9/style.css">
  <script src="../../js/unit9/script.js" defer></script>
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

1. Write `index.html` from the DOM skeleton with every copy-deck string
   and the 12 HTML cards (data attributes from the card table).
2. Paste the `:root` block; base styles: `box-sizing: border-box`,
   `html { font-size: 16px; background: #000000 }`, `body { margin: 0;
   font: 16px/1.5 var(--font-body); color: #FFFFFF; background:
   var(--bg-base) }`, `.visually-hidden`, `.skip-link`, focus styles.
3. Build the fixed chrome: trigger bars and states, drawer, search form,
   menu items, closer, `.wrapper-inner` transform transition.
4. Build `#home`: stage box, canvas + grain layers, title with intro
   and mark, tile band, reel toggle, intro animations with exact delays.
5. Build `#work`: filter bar, filter tab (height 0), sticky white strip
   with title, chips and count, grid with breakpoints, card anatomy and
   gradient thumbnails, end row.
6. Build the footer, the newsletter modal (hidden) and the social
   squares; then the loader and the cookie banner.
7. Add the keyframes catalog and the media queries (1600 / 1000 / 780 /
   660 / 480, `hover: none`, reduced motion).
8. JS: IIFE skeleton, `no-js` → `js`, safe storage helpers, `state`,
   `CARDS` array (24 entries), reduced-motion listener.
9. JS: menu open/close with focus trap, Escape and `inert`.
10. JS: showreel canvas — sizing, six scenes, crossfade loop, pause
    toggle, visibility/IO pausing, reduced-motion still, no-canvas
    fallback.
11. JS: filters (build option lists, T3 tab tween, T4 apply, chips,
    count with `moveNumber` / `moveText`), tile/drawer navigation with
    `pushState` and `popstate`.
12. JS: load more (IO + button, loader, 700 ms, 6 per batch, done
    state).
13. JS: intro `animation-finished`, newsletter auto-open + forms,
    cookie consent with `consentMode`.
14. Verify at 1440, 1024, 768, 375 and 320 px, keyboard-only, and with
    reduced motion; run `node tests/run-tests.js`.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not invent page sections: there is no "studio", "about",
  "services", "clients" or "contact" section on this page (the cheap
  build added two); the page is home stage → work index → footer, plus
  overlays.
- Do not add a top navigation bar, a header logo or a sticky header;
  the only chrome is the top-left hamburger.
- Do not make the drawer overlay the page; the content MUST shift right
  240 px in step with it.
- Do not use any font other than Oswald, PT Serif and Open Sans; do not
  load Poppins; do not use bold Oswald (only 400 exists here).
- Do not round corners (only the loader ring, reel toggle and cookie
  buttons are rounded) and do not add drop shadows to cards, drawer or
  footer; elevation is tonal.
- Do not put gaps, borders or captions under the thumbnails; the grid
  is flush and titles live in the hover overlay.
- Do not centre the strip title or chips; they start at the 83 px
  gutter in line with the filter items.
- Do not use `#5D5D5D` or `#797979` as text colours on dark surfaces;
  use `--text-muted` `#8C8C8C`.
- Do not use any easing other than `--ease-u9`, `--ease-quad-out` and
  `linear`; no bounce, no spring.
- Do not add scroll-triggered reveals, parallax or a custom cursor.
- Do not make tiles change the reel or navigate away; they filter the
  work index and scroll to it.
- Do not load jQuery, GSAP, Isotope, Three.js or analytics; do not call
  any network endpoint from the forms or the cookie banner.
- Do not use real client, director or project names, real social
  handles, real addresses, emails or phone numbers.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `#home` is exactly 900 px tall, background
      `rgb(0, 0, 0)`, and the canvas covers it edge to edge.
- [ ] At 1440×900, `.home-menu` is 180 px tall at the bottom of
      `#home` and holds six links each 240 px wide (16.666 %).
- [ ] Tile labels compute to Open Sans 400, 24px, uppercase,
      `rgb(255, 255, 255)`.
- [ ] After 4.5 s, `.home-title__mark` shows "UNIT9" in Oswald 400 at
      192px (1440 wide), uppercase, centred, with opacity 1, and the
      intro line has opacity 0.
- [ ] `#menu-trigger` is fixed at (0, 0), 55×54 px, background
      `rgba(0, 0, 0, 0.5)`, with three 23×3 px white bars.
- [ ] `.filter` is 55 px tall with background `rgb(32, 32, 32)`; the
      strip below is 55 px tall with background `rgb(255, 255, 255)`.
- [ ] Strip title and the first filter item both start 83 px from the
      left edge at 1440 px.
- [ ] Every `.work-card a` has aspect ratio 462∶258 (±1 px) and the
      grid has 0 px gaps; at 1440 px there are 3 columns.
- [ ] The footer background computes to `rgb(26, 26, 26)` with
      `padding-top: 136px`.
- [ ] No element other than `#cookie-consent-banner` and its buttons
      has a `box-shadow`; `border-radius` is 0 on cards, drawer,
      filter, strip and modal.

### Structure

- [ ] The HTML links exactly `../../css/unit9/style.css` and
      `../../js/unit9/script.js`, loads only the Google Fonts URL given
      in Head, and no other external resource.
- [ ] The DOM contains, in order: `.skip-link`, `#menu-trigger`,
      `#site-nav`, `.menu-closer`, `.wrapper-inner` > `main#content` >
      `#home`, `#work`, then `footer#footer`, then `.loader`,
      `#newsletter`, `#cookie-consent-banner`.
- [ ] `main` contains exactly two `section` elements (`#home`, `#work`).
- [ ] The drawer lists 7 division links then 8 page links; the
      homepage shows 6 tiles (no "Originals" tile).
- [ ] 12 `.work-card` elements exist in the HTML source; none uses an
      `<img>` or any remote URL.
- [ ] `node --check showcase/js/unit9/script.js` passes and
      `node tests/run-tests.js` reports unit9 as passing.

### Behavior

- [ ] Clicking `#menu-trigger` slides `#site-nav` from x = −240 to 0
      and `.wrapper-inner` from 0 to 240 px over 600 ms, morphs the
      bars into an ×, and sets `aria-expanded="true"`.
- [ ] With the drawer open, clicking right of it, pressing Escape, or
      pressing the trigger closes it and returns focus to the trigger.
- [ ] Clicking the "Games" tile sets the URL hash to `#work-games`,
      scrolls to `#work`, shows only games cards and a "Games" chip,
      and the count reads "2 projects" before loading more and
      "4 projects" once all 24 are loaded.
- [ ] Browser Back after a tile click restores all cards.
- [ ] Clicking "Director" opens `#filter-tab` by animating its height
      over ~800 ms; Escape closes it and focus returns to the button.
- [ ] Choosing two facets combines them (AND); clearing a chip removes
      only that facet; zero matches shows the empty message.
- [ ] Scrolling to the end, or pressing "More work", shows the 80×80
      loader and appends 6 cards per batch until 24 are present, then
      shows the done line and hides the button.
- [ ] The reel cycles through six visibly different scenes (≈4 s each)
      and the pause button stops and restarts it.
- [ ] On first visit the cookie banner slides up after ~1.2 s; each of
      the three buttons hides it and writes `consentMode` to
      `localStorage`; it does not reappear on reload.
- [ ] Submitting an empty or malformed email shows an inline message
      and `aria-invalid="true"`; a valid one shows the success line and
      makes no network request.

### Responsive

- [ ] At 375×812, tiles stack vertically in the lower 76 % of `#home`,
      the wordmark is 72 px, and the grid has 1 column.
- [ ] At 768 px the grid has 2 columns and the filter options use 2
      CSS columns.
- [ ] At 320×568 no element causes horizontal scrolling
      (`document.documentElement.scrollWidth === 320`).
- [ ] With `(hover: none)` emulated, card titles are visible without
      hover on a bottom gradient.

### Accessibility

- [ ] Every text/background pair in the page measures ≥4.5:1; inactive
      drawer items compute to `rgb(140, 140, 140)`.
- [ ] Tab from page load reaches the skip link first; activating it
      moves focus into `#work`.
- [ ] Every interactive element shows a 2 px focus outline under
      keyboard focus (white on dark, black on the strip, `#110000` in
      the cookie banner).
- [ ] The modal has `role="dialog"`, `aria-modal="true"`, traps focus,
      closes on Escape and returns focus to the previously focused
      element.
- [ ] With `prefers-reduced-motion: reduce`, the reel is a still frame
      with the toggle in the paused state, the wordmark and labels are
      visible immediately, and the drawer opens without a slide.
- [ ] Both newsletter inputs have an associated `<label>`; the filter
      result count is announced via `aria-live="polite"`.

---

## Sources

Dump and repository files used:

- `tools/tmp/unit9/` (dump, 2026-06-20; not present in this checkout,
  facts carried from v1): `playwright/homepage.html` (467-line rendered
  DOM), `html/work__0ae779a5`, `css/style__e7d8afbe.css` (119 177 B,
  single line), `css/rgb0ivf__457b94c0.css`,
  `css/google-analytics__6bc17f16.css`,
  `playwright/css/css__f392901e`, `js/scripts.min__6eeab81b.js`,
  `js/jquery__2bf61f8e.js`, `js/head__5d79c30f.js`, `images/`,
  `svgs/`, `playwright/fonts/`, computed-styles JSON (43 entries).
- `websites/unit9/design.md` v1 (2026-06-20) — primary source.
- `showcase/html/unit9/index.html`, `showcase/css/unit9/style.css`,
  `showcase/js/unit9/script.js` — cheap build, checked for drift only.
- `template/design.md`, `tests/run-tests.js`.
- No repo-root screenshot exists for this site.

URLs recorded in the v1 dump (not re-opened for v2; network blocked):

- https://unit9.com/
- https://unit9.com/work
- https://unit9.com/films
- https://unit9.com/digital
- https://unit9.com/games
- https://unit9.com/vr
- https://unit9.com/experiential
- https://unit9.com/real-time-vfx
- https://unit9.com/presents
- https://unit9.com/directors
- https://unit9.com/reels
- https://unit9.com/attractions
- https://unit9.com/about
- https://unit9.com/jobs
- https://unit9.com/contact
- https://unit9.com/cookie-policy
- https://unit9.com/wp-json/
- https://fonts.googleapis.com/css?family=PT+Serif:400,700,400italic,700italic|Oswald
- https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;700&display=swap
- https://use.typekit.net/rgb0ivf.css
- https://ajax.googleapis.com/ajax/libs/jquery/1.10.2/jquery.min.js
- https://www.googletagmanager.com/gtm.js (container) and gtag.js (GA4)
- https://d2z8nyy70yf33i.cloudfront.net/wp-content/uploads/ (reel MP4 /
  WebM, mobile hero logo)

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2 from the v1 file (the
  dump is no longer in the checkout). Added Signature traits, full
  tokens, Page Blueprint and DOM skeleton, state tables, timelines
  T1–T8, Behavior & State, substitution plan, copy deck, responsive
  table, Build Specification and Acceptance Criteria. Corrected v1
  contrast figures (`#FFFFFF`/`#1A1A1A` 17.40 not 19.4;
  `#797979`/`#1A1A1A` 4.00 not 4.86; `#5D5D5D`/`#000000` 3.19 not
  4.10; `#797979`/`#202020` 3.74 not 4.0) and replaced failing greys
  with `#8C8C8C` / `#6B6B6B` for text. Resolved v1 contradictions:
  the home title intro (appears then leaves) and the persistent mark
  are now two layers; the drawer shows immediately on open instead of
  after a 0.4 s visibility delay; the newsletter modal auto-opens once
  per session after 8 s (spec) instead of "immediately / hidden";
  Droid Sans (no longer on Google Fonts) maps to Open Sans; the canvas
  reel, grid column counts, card overlay and load-more batch size are
  (spec).
- 2026-06-20 — Initial draft by opencode from the `tools/tmp/unit9/`
  dump.
