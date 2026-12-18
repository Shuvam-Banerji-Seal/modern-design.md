# makemepulse — design.md

> A structured design specification of **https://makemepulse.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/makemepulse/` (gitignored)
> **Build target:** `showcase/html/makemepulse/index.html`, `showcase/css/makemepulse/style.css`, `showcase/js/makemepulse/script.js`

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

makemepulse is the homepage of a Paris- and London-based digital creative studio that builds web platforms, immersive WebGL pieces, XR installations and branded games, and runs a games spin-off called makemeplay. The page is the studio's shop window: a black, film-grain hero carrying a huge light-weight three-word headline flanked by two tiny underlined captions, a white case-study grid whose cards ride up over the bottom of the hero, a showreel block, a violet clip-path "we make games too" module, two discovery blocks (what we do / who we are), a dark news feed, a warm-cream newsletter block and a dark footer. The design is editorial and near-monochrome: black `#000000`, ink `#0F0F0F`, white and warm cream `#F1EDE7`, with one electric violet `#896FFF` kept for the spin-off module, the third logo dot and glows. Sections alternate dark and light, and the fixed header flips its text color to match whatever section sits under it. Motion is quiet and precise: frame-multiple durations (166 / 333 / 666 ms), underline rules that scale in from one side, a clip-path reveal, and a pulsing white hero dot.

**Category:** Portfolio (creative-studio marketing site)
**Primary surface observed:** Homepage (`playwright/homepage.html`, `homepage.png`, `homepage-fullpage.png`, `computed-styles.json`); other routes known only from route chunk names.
**Tone:** confident, design-literate, lightly playful, short sentences.
**Framework detected (if any):** Nuxt 2.6.11 (Vue 2) with Prismic slices, Locomotive Scroll 4, GSAP 3, lottie-web 5.7.0.

### Signature traits (must survive any rebuild)

1. Black-with-grain hero (`--color-black` + `--noise-dark` tile) carrying a three-word headline in the light display face (`--font-display`, weight 300, 105px at 1440) set left-aligned and wrapping across two lines, never centered.
2. Two 13px hero captions (`.hero-caption`) sitting between the headline words, each with a 1px `<u>` rule that scales in from the side nearest its neighbouring word (`transform-origin: 100% 50%` left caption, `0% 50%` right caption).
3. The white pulsing dot (`.dot--hero`, `#FFFFFF` fill, violet glow `--glow-violet`) that ends the last headline word.
4. The logo lockup: lowercase wordmark followed by three dots, two in the current text color and the third in `--color-violet` `#896FFF`.
5. White case-study grid (`#work`) whose first card overlaps the bottom 15rem of the hero on ≥1024px (`margin-top: -15rem`), with per-card color tokens (`--card-color`: beige `#CAC0A8`, charcoal, forest `#4C7036`).
6. The violet games module (`#games`) revealed by a `clip-path` transition from an inset rectangle to full-bleed over 1000ms `--ease-inout`, holding a giant 700-weight centered title in black.
7. Alternating dark / light sections with a fixed header whose text and logo dots flip color in 166ms linear as the section under it changes theme.
8. Frame-multiple motion vocabulary: 166ms theme swap, 333ms image reveal, 666ms loader, 667ms cursor follow, 1000ms clip-path; floating-label form fields at 150ms `--ease-micro`.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Is not:** a WebGL piece. The homepage render contains no `<canvas>`;
  Three.js code exists only in a payload chunk for other routes. The
  build has no canvas and no particle field.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base, dark) | `--color-black` | `#000000` | Hero, showreel, who-we-are, news, footer; always under `--noise-dark` grain |
| Background (base, light) | `--color-white` | `#FFFFFF` | Case-study grid `#work` |
| Background (subtle, warm) | `--color-cream` | `#F1EDE7` | What-we-do, newsletter; always under `--noise-light` grain |
| Background (accent module) | `--color-violet` | `#896FFF` | Games module `#games` only |
| Text (primary on light) | `--color-ink` | `#0F0F0F` | `rgb(15,15,15)`, body text on white and cream |
| Text (primary on dark) | `--color-white` | `#FFFFFF` | Via `.theme-dark` |
| Text (secondary on light) | `--color-gray` | `#444444` | `rgb(68,68,68)`, captions, helper text |
| Text (secondary on dark) | `--color-gray-light` | `#A3A3A3` | (spec) muted text on black; v1 has no observed dark-muted value |
| Accent | `--color-violet` | `#896FFF` | `rgb(137,111,255)`; third logo dot, games module, glows, focus ring (spec) |
| Accent (hover) | `--color-violet-deep` | `#6B4FF0` | (spec) gradient stop and pressed state; not observed |
| Accent wash | `--color-violet-wash` | `rgba(137,111,255,0.05)` | Very low-alpha tinted background |
| Card color 1 | `--card-beige` | `#CAC0A8` | Observed per-card `--color-primary` (fashion case study) |
| Card color 2 | `--card-charcoal` | `#2E2A26` | (spec) second card's color was not captured |
| Card color 3 | `--card-forest` | `#4C7036` | Observed per-card `--color-primary` (fast-food game case study) |
| Border | `--color-line` | `#BCBEC0` | `rgb(188,190,192)`, form-field underline, dividers on light |
| Border (on dark) | `--color-line-dark` | `rgba(255,255,255,0.16)` | (spec) dividers on dark sections |
| Footer rule | `--color-gray-700` | `#333333` | (spec) value for the observed `bg-gray-700` utility |
| Error / required | `--color-error` | `#EA6161` | 4×4px required-field dot |
| Scrim | `--color-scrim` | `rgba(0,0,0,0.85)` | Modal backdrop (not used in the sample) |
| Header fade (light) | `--header-fade-light` | `linear-gradient(180deg, #FFFFFF 0, rgba(255,255,255,0) 100%)` | Behind sticky header over light sections |
| Header fade (dark) | `--header-fade-dark` | `linear-gradient(180deg, #000000 0, rgba(0,0,0,0) 100%)` | Behind sticky header over dark sections |
| Hero top fade | `--hero-top-fade` | `linear-gradient(180deg, rgba(15,15,15,0.4), rgba(15,15,15,0))` | 150px, < 1024px only |

- **Usage ratios** (typical 1440×900 viewport while scrolling the page):
  black 50 %, white 20 %, cream 15 %, ink/white text 8 %, violet 5 %
  (only while `#games` is on screen, otherwise < 1 %), card colors 2 %.
- **Pairings** (WCAG 2.x, computed):

| Text | Background | Ratio | Allowed use |
| --- | --- | --- | --- |
| `#FFFFFF` | `#000000` | 21.00 | all text on dark |
| `#0F0F0F` | `#FFFFFF` | 19.17 | all text on white |
| `#0F0F0F` | `#F1EDE7` | 16.44 | all text on cream |
| `#444444` | `#FFFFFF` | 9.74 | secondary text on white |
| `#444444` | `#F1EDE7` | 8.35 | secondary text on cream |
| `#A3A3A3` | `#000000` | 8.33 | secondary text on dark |
| `#000000` | `#896FFF` | 5.78 | all text in `#games` |
| `#896FFF` | `#000000` | 5.78 | violet text on black (labels only) |
| `#0F0F0F` | `#CAC0A8` | 10.60 | text on beige panels |
| `#FFFFFF` | `#4C7036` | 5.71 | text on forest panels |
| `#BCBEC0` | `#000000` | 11.26 | hairline labels on dark |
| `#896FFF` | `#FFFFFF` | 3.63 | NOT for text (non-text accents only) |
| `#CAC0A8` | `#FFFFFF` | 1.81 | NOT for text (see Accessibility) |
| `#EA6161` | `#FFFFFF` | 3.29 | non-text dot only |

  v1 listed 19.95:1 and 4.0:1 for two of these; the recomputed values
  above (19.17, 3.63) replace them.

- **Theme switching:** there is no light/dark toggle. Each section
  carries `theme-dark` or `theme-light`; the class sets `--fg`,
  `--fg-muted`, `--rule` (see Design Tokens). The header reads the theme
  of the section under its vertical midpoint and copies it onto
  `#site-header` (`.theme-dark` / `.theme-light`), transitioning `color`
  and `fill` in `--dur-166` linear.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero word (`.hero-word`) ≥1024px | `var(--font-display)` | 300 | `var(--fs-hero-lg)` = `clamp(6.5625rem, 6.5625vw, 8.25rem)` | `var(--lh-hero-lg)` = `clamp(8rem, 8vw, 10.057rem)` | `0` |
| Hero word < 1024px | `var(--font-display)` | 300 | `var(--fs-hero)` = `clamp(3.5rem, 15vw, 5.5rem)` (spec) | `1` (spec) | `0` |
| Games title (`.title`) | `var(--font-body)` | 700 | `var(--fs-title)`: 46px → 60px → 120px → 160px → 200px | `0.8` | `0` |
| Link big (`.link-big`) | `var(--font-display)` | 300 | `var(--fs-link-big)`: 36px (spec) → 60px ≥1024px | 64px at 60px; 40px at 36px (spec) | `-0.01em` (-0.6px at 60px) |
| Drawer nav link | `var(--font-display)` | 300 | `2.25rem` (36px) | `2.5rem` (40px) | `-0.01em` |
| Title medium (`.title-medium`) | `var(--font-body)` | 400 | `2.25rem` (36px); 28px < 768px (spec) | 48px; 36px < 768px (spec) | `-0.01em` |
| Title small L (`.title-small--l`) | `var(--font-body)` | 300 | `1.75rem` (28px) | 40px | `-0.01em` |
| Title small (`.title-small`) | `var(--font-body)` | 300 | `1.125rem` (18px) | 24px | `-0.01em` |
| Body | `var(--font-body)` | 400 | `1rem` (16px) | 24px | `0` |
| Paragraph medium (`.p-medium`) | `var(--font-body)` | 400 | `0.9375rem` (15px) | 24px | `-0.01em` |
| Hero caption (`.hero-caption`) | `var(--font-body)` | 400 | `0.8125rem` (13px) | `1` | `0` |
| Games paragraph (`.games__text`) | `var(--font-body)` | 400 | `0.75rem` (12px) | 16px (spec) | `0.02em` (spec) |
| Paragraph small (`.p-small`) | `var(--font-body)` | 400 | `0.6875rem` (11px) | 16px | `0` |
| Paragraph xsmall (`.p-xsmall`) | `var(--font-body)` | 300 | `0.6875rem` (11px) | 16px | `0` |
| Cap small / label (`.cap-small`) | `var(--font-body)` | 700 | `0.625rem` (10px) | 8px (observed; single-line only) | `0.04em` (spec) |
| Date (`time.news-card__date`) | `var(--font-body)` | 400 | `0.625rem` (10px) | 8px | `-0.01em` |
| Nav link desktop (`.nav-link`) | `var(--font-body)` | 400 | `0.9375rem` (15px) (spec) | 24px | `-0.01em` |
| Form input / label | `var(--font-body)` | 400 | 15px; 18px ≥1024px | 24px | `0` |
| Button label (`.cta__label`) | `var(--font-body)` | 500 | `0.9375rem` (15px) | 24px | `0` |

Resolved sizes of the fluid tokens:

| Token | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| `--fs-hero` (used < 1024px) | 56.25px (15vw) | 88px (cap 5.5rem) | n/a |
| `--fs-hero-lg` (used ≥ 1024px) | n/a | n/a | 105px (min 6.5625rem; 6.5625vw = 94.5px) |
| `--lh-hero-lg` | n/a | n/a | 128px (min 8rem; 8vw = 115.2px) |
| `--fs-title` (stepped, not fluid) | 46px | 60px (≥640) | 160px (≥1280); 120px at 1024–1279; 200px ≥1600 |
| `--fs-link-big` (stepped) | 36px | 36px | 60px |

- **Contradiction resolved:** v1 lists the hero size as
  `clamp(6.5625rem, 6.5625vw, 8.25rem)` "falling back to 105px on
  mobile". 105px words overflow a 375px viewport, so the observed clamp
  applies only at ≥1024px and the spec token `--fs-hero` covers smaller
  screens.
- **Contradiction resolved:** v1 calls the drawer nav "a giant serif
  word"; Beatrice Display is a sans-serif. The build uses the sans
  substitute.
- **text-transform:** uppercase on `.cap-small`, `.games__text`,
  `time`. Everything else is sentence case as written in the Copy deck.
  Brand wordmark is lowercase.
- **font-feature-settings:** none observed. Use
  `font-variant-numeric: tabular-nums` on `time` (spec).
- **text-wrap:** `balance` on `.title`, `.link-big`, `.news-card__title`
  (spec); `pretty` on body paragraphs (spec).
- **Hyphenation:** `hyphens: manual` everywhere (spec).
- **Split markup:** each hero word is its own element
  (`.hero-word > .hero-word__mask > .hero-word__inner`) so it can rise
  out of a mask. No per-character splitting.
- **Smoothing:** `-webkit-font-smoothing: antialiased` on `body` (spec;
  the light display weight needs it on dark grounds).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Beatrice Display Light (Sharp Type via Adobe, self-hosted, licensed; only the 300 cut is loaded) | Plus Jakarta Sans | 300 | `"Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif` | Open, slightly wide grotesk with a true light weight; similar round bowls and large x-height to Beatrice's display cut at 105px |
| Biotif (self-hosted, licensed; 300, 400, 400 italic, 500, 700) | DM Sans | 300, 400, 500, 700, 400 italic | `"DM Sans", "Helvetica Neue", Arial, sans-serif` | Low-contrast geometric grotesk with the same weight range including a 700 that holds up at 200px for the games title |

The build MUST use exactly this `<link>` (and the two preconnects
before it):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,400&family=Plus+Jakarta+Sans:wght@300&display=swap" rel="stylesheet">
```

No other family may appear in the CSS. Do not load Bricolage Grotesque,
Hanken Grotesk, Inter or any serif.

### Spacing & radius

- **Base unit:** 4px. The site's utility names encode px directly
  (`py-72`, `py-144`, `p-20`), so tokens are named by their px value.
- **Scale:** `--s-4: 4px`, `--s-8: 8px`, `--s-10: 10px`, `--s-16: 16px`,
  `--s-20: 20px`, `--s-24: 24px`, `--s-32: 32px`, `--s-40: 40px`,
  `--s-56: 56px`, `--s-64: 64px`, `--s-72: 72px`, `--s-80: 80px`,
  `--s-104: 104px`, `--s-120: 120px`, `--s-144: 144px`, `--s-160: 160px`.
  No other spacing value may appear except the observed rem values
  listed in Page Blueprint (15rem overlap, 36rem/47rem hero heights,
  8rem strips, 30rem newsletter art).
- **Section padding (top / bottom):**

| Section | < 1024px | ≥ 1024px |
| --- | --- | --- |
| `#hero` | top `--s-120` (spec), bottom 2rem (<768) / 3.5rem (768–1023) | top `--s-144` (spec), bottom 7rem |
| `#work` | `--s-72` / `--s-72` | 0 (overlap) / `--s-144` |
| `#showreel` | `--s-40` / `--s-40` | `--s-160` / `--s-24` |
| `#games` | `--s-104` / `--s-104` | `--s-160` / `--s-160` |
| `#what-we-do` | `--s-80` / `--s-80` | `--s-120` / `--s-120` (spec) |
| `#who-we-are` | `--s-80` / `--s-80` | `--s-120` / `--s-120` |
| `#news` | `--s-72` / `--s-80` | `--s-144` / `--s-144` |
| `#newsletter` | `--s-80` / `--s-80` | `--s-144` / `--s-144` |
| `#contact` (footer) | `--s-72` / `--s-40` | `--s-120` / `--s-40` |

  Left/right padding comes from `.container` (see Layout & Grid), never
  from sections.
- **Radii:** `--radius-0: 0` (all cards, images, buttons by default),
  `--radius-md: 10px` (news images, showreel poster, image masks),
  `--radius-full: 9999px` (dots, play button, cursor, image-trail pills,
  required-field dot).
- **Shadows:**
  - `--shadow-float: 10px 10px 20px 0 rgba(0,0,0,0.03)` — cursor
    backdrop and floating embeds.
  - `--glow-violet: 0 0 128px 0 rgba(137,111,255,0.5), 0 0 64px 0 rgba(137,111,255,0.5)`
    — hero dot on dark.
  - `--glow-white: 0 0 128px 0 rgba(255,255,255,0.5), 0 0 64px 0 rgba(255,255,255,0.5)`
    — dot variant on light sections.
- **Borders / hairlines:** `1px solid var(--color-line)` under form
  inputs on light; `1px solid var(--color-line-dark)` between news cards
  and footer columns on dark (spec); footer bottom rule `1px` tall block
  in `--color-gray-700`.
- **Z-index layers:**

| Token | Value | Element |
| --- | --- | --- |
| `--z-noise` | 0 | `::before` grain layers |
| `--z-content` | 1 | section content |
| `--z-overlap` | 2 | `#work` (rides over hero) |
| `--z-header` | 50 | `#site-header` |
| `--z-drawer` | 55 | mobile nav drawer |
| `--z-cursor` | 60 | `.cursor-type` |
| `--z-loader` | 100 | `#loader` |
| `--z-skip` | 110 | `.skip-link` |

### Iconography

- **Style:** outline, 2px stroke, round caps and joins, `currentColor`;
  the play icon and pause bars are filled.
- **Library:** custom `<symbol>` sprite (`i-arrow`, `i-drag`,
  `i-filters`, `i-handle`, `i-pause`, `i-play`, `i-submit`) plus Lottie
  for anything that moves. No icon library.
- **Sizes:** 20px inline (`.icon` at `font-size: 1.25rem`), 64px CTA
  arrow frame (`.cta__arrow`), play glyph 32px inside a 72px (mobile) /
  128px (≥1024px) round button.
- **Inventory for the build** (inline sprite at the top of `<body>`,
  `aria-hidden="true"`, `style="display:none"`; each drawn for the build,
  simple geometry):

| id | viewBox | Markup | Used in |
| --- | --- | --- | --- |
| `i-arrow` | `0 0 22 20` | `<path d="M1 10h19M13 3l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` | `.cta__arrow`, footer links, news cards |
| `i-play` | `0 0 128 128` | `<path d="M48 36v56l44-28z" fill="currentColor"/>` | `.player__btn--play`, cursor |
| `i-pause` | `0 0 20 20` | `<rect x="4" y="3" width="4" height="14" fill="currentColor"/><rect x="12" y="3" width="4" height="14" fill="currentColor"/>` | `.player__btn--pause` |
| `i-submit` | `0 0 80 80` | `<path d="M10 40 70 12 52 68 40 46Z M40 46 70 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` | `.btn-submit` (rotated `-10deg`) |
| `i-plus` | `0 0 12 12` | drawn with CSS, not SVG: two 1px bars (see Footer accordion) | footer accordion |
| `i-burger` | n/a | two 1px × 24px CSS bars, 8px apart | `.burger` |

- The logo is NOT an SVG in the build: it is the text wordmark plus
  three CSS dots (see Components → Logo).

---

## Design Tokens

```css
:root {
  /* color */
  --color-black: #000000;
  --color-ink: #0F0F0F;
  --color-white: #FFFFFF;
  --color-gray: #444444;
  --color-gray-light: #A3A3A3;   /* (spec) */
  --color-gray-700: #333333;     /* (spec) */
  --color-cream: #F1EDE7;
  --color-violet: #896FFF;
  --color-violet-deep: #6B4FF0;  /* (spec) */
  --color-violet-soft: #B7A6FF;  /* (spec) gradient stop */
  --color-violet-wash: rgba(137, 111, 255, 0.05);
  --card-beige: #CAC0A8;
  --card-charcoal: #2E2A26;      /* (spec) */
  --card-forest: #4C7036;
  --color-line: #BCBEC0;
  --color-line-dark: rgba(255, 255, 255, 0.16); /* (spec) */
  --color-error: #EA6161;
  --color-scrim: rgba(0, 0, 0, 0.85);

  /* theme slots (overridden by .theme-dark / .theme-light) */
  --fg: var(--color-ink);
  --fg-muted: var(--color-gray);
  --rule: var(--color-line);
  --dot: var(--color-ink);

  /* gradients & textures */
  --header-fade-light: linear-gradient(180deg, #FFFFFF 0, rgba(255, 255, 255, 0) 100%);
  --header-fade-dark: linear-gradient(180deg, #000000 0, rgba(0, 0, 0, 0) 100%);
  --hero-top-fade: linear-gradient(180deg, rgba(15, 15, 15, 0.4), rgba(15, 15, 15, 0));
  --noise-dark: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
  --noise-light: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");

  /* type */
  --font-display: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif;
  --font-body: "DM Sans", "Helvetica Neue", Arial, sans-serif;
  --fs-hero: clamp(3.5rem, 15vw, 5.5rem);                /* (spec) < 1024px */
  --fs-hero-lg: clamp(6.5625rem, 6.5625vw, 8.25rem);     /* ≥ 1024px */
  --lh-hero-lg: clamp(8rem, 8vw, 10.057rem);             /* ≥ 1024px */
  --fs-title: 2.875rem;        /* 46px; 3.75rem ≥640, 7.5rem ≥1024, 10rem ≥1280, 12.5rem ≥1600 */
  --fs-link-big: 2.25rem;      /* 36px (spec); 3.75rem ≥1024 */
  --lh-link-big: 2.5rem;       /* 40px (spec); 4rem ≥1024 */
  --fs-nav-drawer: 2.25rem;
  --lh-nav-drawer: 2.5rem;
  --fs-title-medium: 2.25rem;  /* 1.75rem < 768 (spec) */
  --lh-title-medium: 3rem;     /* 2.25rem < 768 (spec) */
  --fs-title-small-l: 1.75rem;
  --lh-title-small-l: 2.5rem;
  --fs-title-small: 1.125rem;
  --lh-title-small: 1.5rem;
  --fs-body: 1rem;
  --lh-body: 1.5rem;
  --fs-p-medium: 0.9375rem;
  --fs-caption: 0.8125rem;
  --fs-games-text: 0.75rem;
  --fs-p-small: 0.6875rem;
  --lh-p-small: 1rem;
  --fs-cap: 0.625rem;
  --lh-cap: 0.5rem;
  --tracking-tight: -0.01em;
  --tracking-cap: 0.04em;      /* (spec) */

  /* space */
  --s-4: 4px;
  --s-8: 8px;
  --s-10: 10px;
  --s-16: 16px;
  --s-20: 20px;
  --s-24: 24px;
  --s-32: 32px;
  --s-40: 40px;
  --s-56: 56px;
  --s-64: 64px;
  --s-72: 72px;
  --s-80: 80px;
  --s-104: 104px;
  --s-120: 120px;
  --s-144: 144px;
  --s-160: 160px;
  --container-margin: 20px;    /* (spec) 40px ≥768, 72px ≥1024 (observed) */
  --header-h: 64px;            /* (spec) */
  --overlap: 15rem;            /* #work rides over the hero, ≥1024 */

  /* radius, shadow */
  --radius-0: 0;
  --radius-md: 10px;
  --radius-full: 9999px;
  --shadow-float: 10px 10px 20px 0 rgba(0, 0, 0, 0.03);
  --glow-violet: 0 0 128px 0 rgba(137, 111, 255, 0.5), 0 0 64px 0 rgba(137, 111, 255, 0.5);
  --glow-white: 0 0 128px 0 rgba(255, 255, 255, 0.5), 0 0 64px 0 rgba(255, 255, 255, 0.5);
  --focus-ring: 0 0 0 2px var(--color-black), 0 0 0 4px var(--color-violet); /* (spec) */

  /* motion */
  --ease-micro: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-inout: cubic-bezier(0.66, 0, 0.34, 1);
  --ease-expo: cubic-bezier(0.26, 1, 0.48, 1);
  --ease-cursor: cubic-bezier(0.4, 0.8, 0.74, 1);
  --ease-spin-t: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-spin-s: cubic-bezier(0.48, 0.04, 0.52, 0.96);
  --dur-50: 50ms;
  --dur-150: 150ms;
  --dur-166: 166ms;
  --dur-333: 333ms;
  --dur-500: 500ms;
  --dur-666: 666ms;
  --dur-667: 667ms;
  --dur-800: 800ms;
  --dur-1000: 1000ms;

  /* layers */
  --z-noise: 0;
  --z-content: 1;
  --z-overlap: 2;
  --z-header: 50;
  --z-drawer: 55;
  --z-cursor: 60;
  --z-loader: 100;
  --z-skip: 110;

  /* breakpoints (mobile-first, min-width; cannot be variables):
     sm  @media (min-width: 640px)
     md  @media (min-width: 768px)
     lg  @media (min-width: 1024px)
     xl  @media (min-width: 1280px)
     2xl @media (min-width: 1600px) */
}

.theme-dark {
  --fg: var(--color-white);
  --fg-muted: var(--color-gray-light);
  --rule: var(--color-line-dark);
  --dot: var(--color-white);
  color: var(--fg);
}
.theme-light {
  --fg: var(--color-ink);
  --fg-muted: var(--color-gray);
  --rule: var(--color-line);
  --dot: var(--color-ink);
  color: var(--fg);
}
.theme-violet {
  --fg: var(--color-black);
  --fg-muted: var(--color-black);
  --rule: rgba(0, 0, 0, 0.24);
  --dot: var(--color-black);
  color: var(--fg);
}
```

Token overrides per breakpoint (put these right after `:root`):

```css
@media (min-width: 640px)  { :root { --fs-title: 3.75rem; } }
@media (min-width: 768px)  { :root { --container-margin: 40px; --header-h: 72px; } }
@media (min-width: 1024px) { :root { --container-margin: 72px; --fs-title: 7.5rem; --fs-link-big: 3.75rem; --lh-link-big: 4rem; --header-h: 80px; } }
@media (min-width: 1280px) { :root { --fs-title: 10rem; } }
@media (min-width: 1600px) { :root { --fs-title: 12.5rem; } }
@media (max-width: 767px)  { :root { --fs-title-medium: 1.75rem; --lh-title-medium: 2.25rem; } }
```

---

## Layout & Grid

- **Max content width:** none — full-bleed sections; content sits in
  `.container` with fixed side margins (no max-width cap; observed
  `margin: 0 72px` at desktop).
- **Page gutter (`.container` margin-inline):** 20px < 768px (spec),
  40px 768–1023px (spec), 72px ≥ 1024px (observed).
- **Grid:** the site uses a bespoke 18-column grid (`col-2/18`,
  `lg:col-start-2 lg:col-span-16`), a 14-column grid in the newsletter
  and footer, and a 5-column footer at ≥1024px. The build implements
  them as CSS grid:

```css
.grid-18 { display: grid; grid-template-columns: repeat(18, minmax(0, 1fr)); column-gap: 0; }
.grid-14 { display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); column-gap: 0; }
@media (min-width: 1024px) {
  .grid-18--gap { column-gap: calc((100vw - 2 * var(--container-margin)) / 18); }      /* 1/18 */
}
@media (min-width: 1280px) {
  .grid-18--gap { column-gap: calc((100vw - 2 * var(--container-margin)) / 9); }       /* 2/18 */
}
```

  Column numbers in Page Blueprint use `grid-column: <start> / span <n>`
  on this grid. At 1440px one 18-column track is
  `(1440 - 144) / 18 = 72px`.
- **Breakpoints:** mobile-first. The build MUST write base styles for
  mobile and add `min-width` queries only.

| Name | px | Media query |
| --- | --- | --- |
| sm | 640 | `@media (min-width: 640px)` |
| md | 768 | `@media (min-width: 768px)` |
| lg | 1024 | `@media (min-width: 1024px)` |
| xl | 1280 | `@media (min-width: 1280px)` |
| 2xl | 1600 | `@media (min-width: 1600px)` |

  `1024px` is the main switch: drawer nav ↔ inline nav, hero overlap,
  two-column cards, 5-column footer.
- **Vertical rhythm:** no baseline grid; each section owns its padding
  (table in Spacing & radius). Sections butt directly against each
  other; no margins between sections.
- **Sticky elements:** `#site-header` is `position: fixed; top: 0` and
  `top: 20px` at ≥1024px (observed `lg:top-20`). `.cursor-type` is
  `position: fixed` and moved by JS.

Page flow, top to bottom: `#loader` (overlay, removed after intro) →
`#site-header` (fixed) → `#hero` (dark) → `#work` (white, overlaps hero
on lg) → `#showreel` (dark) → `#games` (violet, clip reveal) →
`#what-we-do` (cream) → `#who-we-are` (dark) → `#news` (dark) →
`#newsletter` (cream) → `#contact` footer (dark).

Note: `#who-we-are` and `#news` are both dark and adjacent. Keep a
`1px` `--color-line-dark` top border on `#news .container` (spec) so the
two read as separate blocks.

---
## Page Blueprint

Every section uses `.container { margin-inline: var(--container-margin); position: relative; z-index: var(--z-content); }`.
Every dark section has class `theme-dark noise noise--dark`; every cream
section `theme-light noise noise--light`. `.noise` is:

```css
.noise { position: relative; isolation: isolate; }
.noise::before { content: ""; position: absolute; inset: 0; z-index: var(--z-noise); pointer-events: none; background-repeat: repeat; background-size: 180px 180px; }
.noise--dark { background-color: var(--color-black); }
.noise--dark::before { background-image: var(--noise-dark); }
.noise--light { background-color: var(--color-cream); }
.noise--light::before { background-image: var(--noise-light); }
```

### 0. Loader (`#loader`)

- **Purpose:** short branded intro while fonts load; observed
  `spinner-translate` / `spinner-scale` keyframes.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader);`
  background `--color-black` with `.noise--dark`; flex, centered.
- **Contents:** `.loader__dots` — three `<i>` dots, each 10px circle
  (`--radius-full`), 8px apart; dots 1–2 `--color-white`, dot 3
  `--color-violet`. `aria-hidden="true"`.
- **Motion:** each dot runs `spinner-translate` (666ms `--ease-spin-t`
  infinite alternate) and its inner `::after` runs `spinner-scale` (333ms
  `--ease-spin-s` infinite alternate); dot delays 0 / 111ms / 222ms
  (spec). On `html.is-loaded` the loader fades `opacity 1 → 0` over
  `--dur-500` `--ease-inout` then gets `visibility: hidden`.
- **Responsive:** identical at all widths.

### 1. Header (`#site-header`)

- **Purpose:** brand + primary navigation; flips theme with the section
  under it.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index:
  var(--z-header); height: var(--header-h);` (64 / 72 / 80px). At ≥1024px
  `top: 20px`. Background transparent. Pseudo `::before` holds the fade
  gradient (`--header-fade-dark` when `.theme-dark`, `--header-fade-light`
  when `.theme-light`), `height: 160%`, `opacity: 0`,
  `transform: translateY(-20px)`; on `.is-sticky` it goes to
  `opacity: 1; transform: none` over `--dur-500` `--ease-inout`.
- **Grid:** `.header__bar { display: grid; grid-template-columns: auto 1fr; grid-template-areas: "brand nav"; align-items: center; height: 100%; margin-inline: var(--container-margin); }`.
- **Contents:**
  1. `a.header__brand` (grid-area brand) → `.logo` (see Components →
     Logo), font-size `1.0625rem` (17px), padding `--s-20` 0. `href="#hero"`.
  2. `nav.header__nav#primary-nav` (grid-area nav, `justify-self: end`)
     `aria-label="Primary"` → `ul.nav-list` of 5 `li > a.nav-link`
     (copy keys `nav.work`, `nav.wwd`, `nav.wwa`, `nav.news`,
     `nav.contact`) pointing to `#work`, `#what-we-do`, `#who-we-are`,
     `#news`, `#contact`. Desktop gap `--s-40` (spec).
  3. `button.burger#nav-toggle` (< 1024px only) `aria-controls="primary-nav"`
     `aria-expanded="false"`, label from `nav.toggle`.
- **Color:** text `var(--fg)`; logo dots 1–2 `var(--dot)`, dot 3
  `--color-violet` always. `color` and `background-color` of the dots
  transition `--dur-166 linear`.
- **Motion:** `header-in` (catalog) on load; theme swap; sticky fade.
- **Responsive:** < 1024px the nav becomes the drawer (Components →
  Drawer nav); burger visible; `.nav-list` hidden until open.

### 2. Hero (`#hero`)

- **Purpose:** state the studio in three words.
- **Box:** `theme-dark noise noise--dark`; `display: flex;
  flex-direction: column; justify-content: flex-start;` 
  - < 1024px: `min-height: 30rem` (spec), `max-height: 36rem`,
    `height: 100svh`; padding `--s-120` top (spec), `2rem` bottom
    (<768) / `3.5rem` (768–1023).
  - ≥ 1024px: `height: 100svh; max-height: 47rem; min-height: 40rem`
    (spec min); padding-top `--s-144` (spec), padding-bottom `7rem`.
  - ≥ 1600px: `max-height: 100vh; height: 48vw`.
  - `::after` top fade 150px `--hero-top-fade`, `display: none` at ≥1024px.
- **Grid placement:** `.hero__headline.container` is a flex row,
  `flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
  column-gap: var(--s-24); row-gap: 0;` (spec arrangement; the observed
  markup is one flex row of three words and two captions). Order of
  children (DOM order = visual order):
  1. `.hero-word` "word1"
  2. `.hero-caption.hero-caption--left`
  3. `.hero-word` "word2"
  4. `.hero-word.hero-word--last` "word3" + `.dot.dot--hero`
  5. `.hero-caption.hero-caption--right`
  At 1440 this wraps to: line 1 = word1, left caption, word2; line 2 =
  word3 + dot at the left edge, right caption at the far right.
  The whole block is left-aligned to the container's left edge (x = 72px
  at 1440). It is NOT centered.
- **Contents:**
  - `h1.sr-only` — copy `hero.h1_sr` (the visual words are
    `aria-hidden="true"`; this mirrors the observed sr-only H1).
  - `.hero-word` (×3, `span`): Typography "Hero word"; color
    `--color-white`; `white-space: nowrap`. Inner markup
    `<span class="hero-word__mask"><span class="hero-word__inner">…</span></span>`;
    mask `display: inline-block; overflow: hidden; padding-bottom:
    0.08em` (keeps descenders). Copy keys `hero.word1`, `hero.word2`,
    `hero.word3`.
  - `.hero-caption` (×2, `p`): 13px / line-height 1, color
    `--color-white`, `max-width: 11rem` (spec), `margin-bottom: 0.9em`
    so its baseline sits near the words' x-height (spec). Left caption
    `text-align: right`; right caption `text-align: left`. Contains
    text + `<u class="rule" aria-hidden="true"></u>`: `display: block;
    height: 1px; margin-top: var(--s-8); background: currentColor;
    transform: scaleX(0)`; origin `100% 50%` (left caption) /
    `0% 50%` (right caption). Copy keys `hero.caption_left`,
    `hero.caption_right`.
  - `.dot.dot--hero` (`i`, `aria-hidden`): see Components → Dot.
- **Decoration:** grain only. No canvas, no video, no gradient other
  than the < 1024 top fade.
- **Motion:** `hero-intro` timeline (JS-driven animations) after the
  loader; `dot-stretch` keyframe on the dot forever.
- **Responsive:**
  - < 640px: captions are hidden from the flex flow and stacked under
    the words: `.hero-caption { order: 10; flex-basis: 100%; text-align:
    left; max-width: 16rem; margin-top: var(--s-16); }` for both; right
    caption's rule origin stays `0% 50%`, left caption's switches to
    `0% 50%`. Words stack one per line (each `flex-basis: 100%`).
  - 640–1023px: words at `--fs-hero`, captions inline as on desktop
    but `max-width: 9rem`.
  - ≥ 1024px: as described.
  - At 320px: `--fs-hero` resolves to 56px (clamp min 3.5rem); the
    longest word (8 chars) is ≈ 250px wide; container is 280px. Must
    not overflow.

### 3. Case studies (`#work`)

- **Purpose:** three featured case-study cards.
- **Box:** `theme-light`, background `--color-white`, `position:
  relative; z-index: var(--z-overlap);` padding `--s-72` top/bottom
  (< 1024). At ≥ 1024px: `margin-top: calc(var(--overlap) * -1);`
  padding-top 0, padding-bottom `--s-144`, and the white background
  starts at the first card's image top: `background: linear-gradient(
  180deg, rgba(255,255,255,0) 0, rgba(255,255,255,0) var(--overlap),
  #FFFFFF var(--overlap))` (spec; achieves the "cards fly up into the
  hero" overlap without covering the headline).
- **Grid placement (≥ 1024px, on `.grid-18.grid-18--gap`):**
  - Card 1 (`.card.is-highlight`): `grid-column: 2 / span 16`.
  - Card 2: `grid-column: 2 / span 8`; `margin-top: var(--s-144)`.
  - Card 3: `grid-column: 10 / span 8`; `margin-top: calc(var(--s-144) * 2)` (stagger, spec).
  - Row gap `--s-104`.
  At 768–1023px: single column, `grid-column: 1 / -1`, cards
  `max-width: 640px`. < 768px: single column full width.
- **Contents (each `article.card`):** see Components → Case-study card.
  Copy keys `work.card1.*`, `work.card2.*`, `work.card3.*`. Card color
  via inline `style="--card-color: var(--card-beige)"` etc.
- **Decoration:** none beyond card image panels.
- **Motion:** `cards-in` timeline on first intersection of `#work`;
  `.card__baseline` slide-in; image `image-reveal` on intersection.
- **Responsive:** overlap and stagger only at ≥ 1024px. Below, normal
  flow, cards stacked with `--s-72` gap.

### 4. Showreel (`#showreel`)

- **Purpose:** studio reel block, with a custom play cursor.
- **Box:** `theme-dark noise noise--dark`; padding `--s-40` top/bottom
  (< 1024), `--s-160` top / `--s-24` bottom (≥ 1024).
- **Grid placement:** `.player` spans `grid-column: 1 / -1` on mobile;
  at ≥ 1024px `grid-column: 2 / span 16` of `.grid-18`.
- **Contents:**
  1. `p.cap-small.showreel__label` — copy `reel.label`, color
     `var(--fg-muted)`, margin-bottom `--s-16`.
  2. `div.player[data-cursor="video"]` — `position: relative;
     aspect-ratio: 1600 / 752; border-radius: var(--radius-md);
     overflow: hidden;` contains `.player__poster` (generated poster,
     see Substitution plan), `button.player__btn.player__btn--play`
     (`aria-label` from `reel.play`) and `button.player__btn--pause`
     (`hidden` until playing), and `.player__progress` (2px bar at the
     bottom, `--color-white`, `transform: scaleX(0)`, origin left).
  3. `p.p-medium.showreel__meta` — copy `reel.meta`, color
     `var(--fg-muted)`, margin-top `--s-16`, `text-align: right`.
- **Motion:** custom cursor (`.cursor-type--video`) over `.player` on
  fine pointers; `reel-pan` keyframe on the poster while `.is-playing`;
  progress bar `scaleX 0 → 1` over 20s linear while playing (spec).
- **Responsive:** play button 72px (`4.5rem`) < 1024, 128px (`8rem`)
  ≥ 1024. On touch, the play button is the only control (no cursor).

### 5. Games (`#games`)

- **Purpose:** promote the studio's games spin-off.
- **Box:** `theme-violet`. The outer `section` is `position: relative;
  background: transparent` and carries two 8rem pseudo strips that take
  the colors of its neighbours (observed `.has-top-color` /
  `.has-bottom-color` mechanism): `::before` `top: 0; height: 8rem;
  background: var(--color-black)` (the module above, `#showreel`, is
  black) and `::after` `bottom: 0; height: 8rem; background:
  var(--color-cream)` (the module below, `#what-we-do`, is cream). Both
  `left: 0; right: 0; position: absolute; z-index: var(--z-noise)`.
  Between the strips the section background is `--color-black` for the
  top half and `--color-cream` for the bottom half (`background:
  linear-gradient(180deg, #000000 0 50%, #F1EDE7 50% 100%)`, spec) so
  the area around the closed clip is never empty.
  Inner `.games__clip` (`position: relative; z-index: var(--z-content)`)
  carries the violet art
  `background: radial-gradient(circle at 28% 30%, #B7A6FF 0%, #896FFF 45%, #6B4FF0 100%);`
  and the clip-path: `clip-path: var(--path-origin)` →
  `var(--path-destination)` with `--path-origin: inset(8rem 12% 8rem 12%)`
  (spec values; the variable names are observed) and
  `--path-destination: inset(0 0 0 0)`, `transition: clip-path
  var(--dur-1000) var(--ease-inout)`. Padding inside the clip
  `--s-104` (< 1024) / `--s-160` (≥ 1024).
- **Grid placement (`.grid-18` inside `.container`):**
  - `.games__wordmark` (`grid-column: 1 / -1`, centered).
  - `h2.title` `grid-column: 1 / -1`, `text-align: center`.
  - `.games__text` mobile `grid-column: 2 / span 16`; ≥1024
    `grid-column: 3 / span 3` (observed `lg:col-start-3 lg:col-span-3`).
  - `.cta` mobile `grid-column: 2 / span 16`, margin-top `--s-32`;
    ≥1024 `grid-column: 13 / span 4`, `justify-self: end`, aligned to
    the text's top row.
- **Contents:**
  1. `p.games__wordmark` — copy `games.wordmark` set in `--font-body`
     500, 20px, lowercase, followed by three black dots (`.logo__dots`,
     all three `--color-black`, observed for the spin-off lockup),
     margin-bottom `--s-40`, centered.
  2. `h2.title` — copy `games.title`, Typography "Games title", color
     `--color-black`, `margin-bottom: 60px` (observed), `text-wrap:
     balance`.
  3. `p.games__text` — copy `games.text`, 12px uppercase, color
     `--color-black`.
  4. `a.cta` → `.cta__label` (copy `games.cta`) + `.cta__arrow`
     (64×64 frame with `i-arrow` 20px rotated `-45deg`, pointing top
     right; observed 15° Lottie tilt is replaced by the static -45°
     "external" angle, spec). `href="#games"` (placeholder; the original
     links off-site, the sample does not).
- **Decoration:** radial violet gradient; no image.
- **Motion:** `games-clip` (Behavior & State) — `.is-revealed` added
  at 35 % visibility; title rises `translateY(40px) → 0`, opacity
  `0 → 1`, `--dur-800` `--ease-expo`, 200ms after the clip starts.
- **Responsive:** title 46 / 60 / 120 / 160 / 200px per breakpoint
  (token `--fs-title`); clip origin inset reduces to
  `inset(4rem 6% 4rem 6%)` < 1024 (spec).

### 6. What we do (`#what-we-do`)

- **Purpose:** discovery link to the capabilities page.
- **Box:** `theme-light noise noise--light`; padding `--s-80` (< 1024)
  / `--s-120` (≥ 1024).
- **Grid placement (`.grid-18`):**
  - < 1024: image `grid-column: 1 / -1`; text below, `grid-column: 1 / -1`.
  - ≥ 1024: `.discover__media` `grid-column: 2 / span 7`;
    `.discover__text` `grid-column: 10 / span 8`,
    `align-self: end`, `min-height: 8.5rem`.
- **Contents:**
  1. `figure.discover__media` — generated panel,
     `aspect-ratio: 336 / 216` (< 1024) → `400 / 280` (≥ 1024) (v1
     ratios read as height/width pairs of landscape crops; see note),
     radius `--radius-0`.
  2. `.discover__text`:
     - `p.cap-small` — copy `wwd.eyebrow`, color `var(--fg-muted)`,
       margin-bottom `--s-16`.
     - `h2 > a.link-big` — copy `wwd.title`, Typography "Link big",
       `href="#what-we-do"`. `a::after { content:""; position:
       absolute; inset: 0; }` on the `.discover` wrapper (which is
       `position: relative`) so the whole block is clickable
       (observed).
     - `p.p-medium` — copy `wwd.body`, color `var(--fg-muted)`,
       `max-width: 28rem`, margin-top `--s-24`.
- **Motion:** link underline rule (`.rule` inside `.link-big`) scales
  from origin `0% 50%` on hover; media `image-reveal` on intersection.
- **Note on aspect ratios:** v1 wrote `--aspect-ratio: 216/336`; the
  observed cover images are landscape (3200×1504), so the build reads
  these as height/width and sets `aspect-ratio: 336 / 216`.

### 7. Who we are (`#who-we-are`)

- **Purpose:** discovery link to the studio page, with the image trail.
- **Box:** `theme-dark noise noise--dark`; padding `--s-80` (< 1024)
  / `--s-120` (≥ 1024).
- **Grid placement (`.grid-18`):** mirrored from `#what-we-do`:
  ≥1024 `.discover__text` `grid-column: 2 / span 7`,
  `min-height: 20.5rem`, `align-self: start`; `.discover__media`
  `grid-column: 10 / span 8`, `aspect-ratio: 720 / 536`.
  Below the pair, `.image-trail` spans `grid-column: 1 / -1`,
  margin-top `--s-80`.
- **Contents:** same as section 6 with copy keys `wwa.eyebrow`,
  `wwa.title`, `wwa.body`; then `ul.image-trail` with 8 `li.trail__item`
  (spec count; the original has 16 frames, 15 captured): each is a pill
  `aspect-ratio: 16 / 9` at `width: clamp(96px, 11vw, 168px)`,
  `border-radius: var(--radius-full)`, `overflow: hidden`, background
  from the trail gradients (Substitution plan), `aria-hidden="true"`.
  The list is a flex row, `gap: var(--s-16)`, `flex-wrap: nowrap`,
  `overflow-x: auto` with hidden scrollbar on < 768px.
- **Motion:** trail items start `opacity: 0; transform: translateY(24px)
  scale(0.9)` and reveal in sequence (`trail-in`, stagger `--dur-50`)
  when the list is 30 % visible (observed behavior: hidden then revealed
  in sequence on scroll; placement in this section is spec).
- **Responsive:** < 768px the trail scrolls horizontally inside the
  container; it MUST NOT widen the page.

### 8. News (`#news`)

- **Purpose:** three latest news items.
- **Box:** `theme-dark noise noise--dark`; padding `--s-72` top /
  `--s-80` bottom (< 1024), `--s-144` both (≥ 1024). `.container`
  gets `border-top: 1px solid var(--rule); padding-top: var(--s-40)`.
- **Grid placement:** header row: `h2.title-medium` (copy `news.title`)
  left and `a.cta` (copy `news.cta`) right, `display: flex;
  justify-content: space-between; align-items: end;` margin-bottom
  `--s-56`. Cards in `.news-list`: `display: grid;
  grid-template-columns: 1fr` (< 768), `repeat(2, 1fr)` (768–1023,
  third card spans 2), `repeat(3, 1fr)` (≥ 1024); gap `--s-40` (< 1024)
  / `--s-24` col + `--s-56` row (≥ 1024).
- **Contents:** 3 × `article.news-card` (Components → News card), copy
  keys `news.item1.*` … `news.item3.*`.
- **Motion:** cards `fade-rise` on intersection (stagger 100ms spec);
  image scale on hover.
- **Responsive:** as grid above.

### 9. Newsletter (`#newsletter`)

- **Purpose:** collect an email (sample form, no network).
- **Box:** `theme-light noise noise--light`; padding `--s-80` (< 1024)
  / `--s-144` (≥ 1024); `overflow: hidden`.
- **Decoration:** `.newsletter__art` absolutely positioned, `height:
  30rem`, `width: 30rem`, `right: -6rem`, `top: 50%`,
  `transform: translateY(-50%)`, `z-index: var(--z-noise)`,
  `pointer-events: none`, generated blobs (Substitution plan),
  `opacity: 0.9`. Hidden < 768px.
- **Grid placement (`.grid-14`):**
  - `h2.title-small.title-small--l` (copy `newsletter.title`):
    `grid-column: 2 / span 12`; ≥1024 `grid-column: 3 / span 10`.
  - `form.newsletter-form`: `grid-column: 2 / span 12`; ≥1024
    `grid-column: 3 / span 6`; margin-top `--s-40`.
  - `p.p-xsmall.newsletter__legal` (copy `newsletter.legal`) under the
    form, same columns, margin-top `--s-16`, color `var(--fg-muted)`.
- **Contents:** see Components → Form field and Submit button. The form
  has one email field (label `newsletter.label`) and `.btn-submit`
  (`aria-label` from `newsletter.submit`). A live region
  `p.newsletter-form__response[aria-live="polite"]` shows
  `newsletter.ok` or `newsletter.error`.
- **Motion:** floating label; response `slide-fade` (200ms).
- **Responsive:** as above; at 320px the input and button sit on one
  row (input `flex: 1 1 auto; min-width: 0`).

### 10. Footer (`#contact`)

- **Purpose:** offices, business contacts, social links, legal line.
- **Box:** `footer.site-footer.theme-dark.noise.noise--dark`; padding
  `--s-72` top / `--s-40` bottom (< 1024), `--s-120` top / `--s-40`
  bottom (≥ 1024).
- **Grid placement:** `.footer__top` is `.grid-14` < 1024 (each column
  `grid-column: 1 / -1`) and `display: grid; grid-template-columns:
  repeat(5, minmax(0, 1fr)); column-gap: var(--s-24)` at ≥ 1024.
  Five columns in order: Offices, Business, Say hi, Contact,
  Follow us.
- **Contents per column (`section.footer-col`, `aria-labelledby`):**
  - `h3.footer-col__title > button.footer-col__toggle` (< 1024;
    accordion, `aria-expanded`) / plain text (≥ 1024; the button is
    `disabled` and styled as text, spec) — `.cap-small`, color
    `var(--fg-muted)`. Copy keys `footer.offices.title`,
    `footer.business.title`, `footer.hi.title`, `footer.contact.title`,
    `footer.follow.title`.
  - `.footer-col__body` — Offices: two `p.p-xsmall` blocks (city + one
    fictional address line each: `footer.offices.city1`,
    `footer.offices.addr1`, `footer.offices.city2`,
    `footer.offices.addr2`). Business: 3 `a` email links
    (`footer.business.mail1..3`). Say hi: one `a.p-medium` email
    (`footer.hi.mail`). Contact: one `p.p-xsmall` (`footer.contact.text`)
    + `a.cta` (`footer.contact.cta`). Follow us: `ul.socials` of 4
    links (`footer.follow.s1..s4`), flex column, `row-gap: 16px`
    (< 1024) / `50px` (≥ 1024 the list becomes a row, `column-gap:
    50px`, observed).
- **Bottom bar `.footer__bottom`:** margin-top `--s-80`;
  `hr.footer__rule` (1px, `--color-gray-700`, `transform-origin: 0 50%`,
  animated `scaleX(0 → 1)` on reveal; observed `scale(4,1)` stretch is
  replaced by a full-width line, spec); then a flex row
  `justify-content: space-between; align-items: center; flex-wrap: wrap;
  gap: var(--s-16)` with `p.p-small` copyright (`footer.legal`),
  `.logo__dots` (logogram: 3 dots, 2 white + 1 violet, 12px dots), and
  `p.p-small` tagline (`footer.tagline`).
- **Motion:** accordion open/close (instant height swap + `+`→`−`);
  socials hover opacity `1 → 0.5` in 150ms ease-in-out (observed).
- **Responsive:** < 1024 every column is an accordion (closed by
  default except Offices, spec); ≥ 1024 all open, toggles inert.

### DOM skeleton

```html
<body>
  <svg class="sprite" aria-hidden="true" style="display:none"> symbols: i-arrow i-play i-pause i-submit </svg>
  <a class="skip-link" href="#main"></a>
  <div id="loader" aria-hidden="true"><span class="loader__dots"><i></i><i></i><i></i></span></div>
  <header id="site-header" class="site-header theme-dark">
    <div class="header__bar">
      <a class="header__brand" href="#hero"><span class="logo"><span class="logo__word"></span><span class="logo__dots"><i></i><i></i><i class="is-violet"></i></span></span></a>
      <nav id="primary-nav" class="header__nav" aria-label="Primary">
        <ul class="nav-list"><li><a class="nav-link" href="#work"><span></span><u class="rule"></u></a></li> ×5</ul>
      </nav>
      <button id="nav-toggle" class="burger" aria-expanded="false" aria-controls="primary-nav"><span class="burger__bar"></span><span class="burger__bar"></span><span class="sr-only"></span></button>
    </div>
  </header>
  <main id="main">
    <section id="hero" class="hero theme-dark noise noise--dark" aria-labelledby="hero-title">
      <h1 id="hero-title" class="sr-only"></h1>
      <div class="hero__headline container" aria-hidden="true">
        <span class="hero-word"><span class="hero-word__mask"><span class="hero-word__inner"></span></span></span>
        <p class="hero-caption hero-caption--left"><span></span><u class="rule"></u></p>
        <span class="hero-word"> … </span>
        <span class="hero-word hero-word--last"> … <i class="dot dot--hero"></i></span>
        <p class="hero-caption hero-caption--right"><span></span><u class="rule"></u></p>
      </div>
    </section>
    <section id="work" class="work theme-light" aria-labelledby="work-title">
      <h2 id="work-title" class="sr-only"></h2>
      <div class="container grid-18 grid-18--gap work__grid">
        <article class="card is-highlight" style="--card-color: var(--card-beige)"> (Components → Case-study card) </article>
        <article class="card" style="--card-color: var(--card-charcoal)"></article>
        <article class="card" style="--card-color: var(--card-forest)"></article>
      </div>
    </section>
    <section id="showreel" class="showreel theme-dark noise noise--dark" aria-labelledby="reel-title">
      <div class="container grid-18">
        <div class="showreel__inner">
          <p id="reel-title" class="cap-small showreel__label"></p>
          <div class="player" data-cursor="video">
            <div class="player__poster" aria-hidden="true"></div>
            <button class="player__btn player__btn--play"></button>
            <button class="player__btn player__btn--pause" hidden></button>
            <span class="player__progress" aria-hidden="true"></span>
          </div>
          <p class="p-medium showreel__meta"></p>
        </div>
      </div>
    </section>
    <section id="games" class="games theme-violet" aria-labelledby="games-title">
      <div class="games__clip">
        <div class="container grid-18">
          <p class="games__wordmark"><span></span><span class="logo__dots"><i></i><i></i><i></i></span></p>
          <h2 id="games-title" class="title"></h2>
          <p class="games__text"></p>
          <a class="cta" href="#games"><span class="cta__label"></span><span class="cta__arrow"><svg class="icon"><use href="#i-arrow"/></svg></span></a>
        </div>
      </div>
    </section>
    <section id="what-we-do" class="discover discover--wwd theme-light noise noise--light" aria-labelledby="wwd-title">
      <div class="container grid-18 discover__grid">
        <figure class="discover__media" aria-hidden="true"></figure>
        <div class="discover__text">
          <p class="cap-small"></p>
          <h2 id="wwd-title"><a class="link-big" href="#what-we-do"><span></span><u class="rule"></u></a></h2>
          <p class="p-medium"></p>
        </div>
      </div>
    </section>
    <section id="who-we-are" class="discover discover--wwa theme-dark noise noise--dark" aria-labelledby="wwa-title">
      <div class="container grid-18 discover__grid">
        <div class="discover__text"> (same as above, id wwa-title) </div>
        <figure class="discover__media" aria-hidden="true"></figure>
        <ul class="image-trail" aria-hidden="true"><li class="trail__item"></li> ×8</ul>
      </div>
    </section>
    <section id="news" class="news theme-dark noise noise--dark" aria-labelledby="news-title">
      <div class="container">
        <div class="news__head"><h2 id="news-title" class="title-medium"></h2><a class="cta" href="#news"></a></div>
        <div class="news-list"><article class="news-card"></article> ×3</div>
      </div>
    </section>
    <section id="newsletter" class="newsletter theme-light noise noise--light" aria-labelledby="nl-title">
      <div class="newsletter__art" aria-hidden="true"></div>
      <div class="container grid-14">
        <h2 id="nl-title" class="title-small title-small--l"></h2>
        <form class="newsletter-form" novalidate>
          <div class="form-field"><label for="nl-email"><span></span></label><input id="nl-email" type="email" name="email" autocomplete="email" required></div>
          <button class="btn-submit" type="submit"><svg class="icon icon-submit"><use href="#i-submit"/></svg></button>
          <p class="newsletter-form__response" aria-live="polite"></p>
        </form>
        <p class="p-xsmall newsletter__legal"></p>
      </div>
    </section>
  </main>
  <footer id="contact" class="site-footer theme-dark noise noise--dark">
    <div class="container">
      <div class="footer__top">
        <section class="footer-col" aria-labelledby="f-offices"><h3 class="footer-col__title" id="f-offices"><button class="footer-col__toggle" aria-expanded="true" aria-controls="f-offices-body"></button></h3><div class="footer-col__body" id="f-offices-body"></div></section>
        (×5: offices, business, hi, contact, follow)
      </div>
      <div class="footer__bottom"><hr class="footer__rule"><div class="footer__legal"><p class="p-small"></p><span class="logo__dots"><i></i><i></i><i class="is-violet"></i></span><p class="p-small"></p></div></div>
    </div>
  </footer>
  <div class="cursor-type" aria-hidden="true"><span class="cursor-type__backdrop"></span><svg class="cursor-type__glyph"><use href="#i-play"/></svg></div>
</body>
```

---

## Components

### Logo (`.logo`)

- **Anatomy:** `span.logo > span.logo__word + span.logo__dots > i ×3`.
- **Wordmark:** text from `brand.wordmark` ("makemepulse", the studio's
  own name as plain text), `--font-body` 700, 17px (`1.0625rem`),
  `letter-spacing: -0.02em` (spec), lowercase, color `var(--fg)`.
- **Dots:** `display: inline-flex; gap: 0.18em; margin-left: 0.22em;
  vertical-align: baseline;` each `i` is `width: 0.3em; height: 0.3em;
  border-radius: var(--radius-full);` dots 1–2 `background: var(--dot)`,
  dot 3 (`.is-violet`) `background: var(--color-violet)`.
- **Variants:** header (wordmark + dots), footer logogram (dots only,
  12px each, gap 6px), games lockup (spin-off word + 3 black dots).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `var(--fg)` | none | none | `color var(--dur-166) linear` |
| Hover | none | `var(--fg)` | none | dot 3 `translateY(-0.15em)` | `transform var(--dur-333) var(--ease-expo)` |
| Focus-visible | none | `var(--fg)` | `--focus-ring`, radius 2px | none | none |
| Active / pressed | none | `var(--fg)` | none | dot 3 `translateY(0)` | 0 |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Nav link (`.nav-link`)

- **Anatomy:** `a.nav-link > span + u.rule`.
- **Desktop (≥ 1024):** 15px DM Sans 400, color `var(--fg)`, padding
  `--s-8` 0. `.rule` is `position: absolute; left: 0; right: 0;
  bottom: 2px; height: 1px; background: currentColor; transform:
  scaleX(0); transform-origin: 100% 50%;`.
- **Drawer (< 1024):** Typography "Drawer nav link" (36/40px, display
  300), color `--color-white` on black drawer.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `var(--fg)` | none | `.rule` scaleX(0), origin right | — |
| Hover | none | `var(--fg)` | none | `.rule` scaleX(1), origin left | `transform var(--dur-333) var(--ease-expo)` |
| Focus-visible | none | `var(--fg)` | `--focus-ring` | `.rule` scaleX(1) | same |
| Active / pressed | none | `var(--fg-muted)` | none | none | 0 |
| Current (`aria-current="true"` on the link whose section is in view) | none | `var(--fg)` | none | `.rule` scaleX(1) permanently | same |

### Burger (`.burger`)

- 44×44px button, transparent, two bars `.burger__bar` (24×1px,
  `background: var(--fg)`) at y = 18px and 26px (spec). Visible < 1024.
- Open state (`aria-expanded="true"`): bars rotate to an X (bar 1
  `translateY(4px) rotate(45deg)`, bar 2 `translateY(-4px)
  rotate(-45deg)`), `--dur-333` `--ease-inout`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | bars `var(--fg)` | none | bars flat | — |
| Hover | transparent | bars `var(--fg)` | none | bar 2 width 16px (spec) | `width var(--dur-166) linear` |
| Focus-visible | transparent | — | `--focus-ring` | — | — |
| Active / pressed | transparent | — | none | `scale(0.94)` | `--dur-150` |
| Open | transparent | bars `--color-white` | none | X | `--dur-333 --ease-inout` |

### Drawer nav (`#primary-nav` < 1024)

- `position: fixed; inset: 0; z-index: var(--z-drawer);
  background: var(--color-black)` + grain; padding
  `calc(var(--header-h) + var(--s-40)) var(--container-margin)
  var(--s-40)`. `transform: translate3d(100%,0,0)` closed →
  `translate3d(0,0,0)` open, `--dur-666` `--ease-inout` (observed slide
  from the right; duration spec). `visibility: hidden` when closed
  (after the transition).
- `.nav-list` is a column, `gap: var(--s-16)`, links in drawer style;
  each `li` fades/rises in with 50ms stagger after open (spec).
- While open: header gets `.theme-dark`, `body` gets
  `overflow: hidden`.

### Cursor (`.cursor-type`)

- **Anatomy:** `div.cursor-type > span.cursor-type__backdrop + svg.cursor-type__glyph`.
- `position: fixed; top: 0; left: 0; z-index: var(--z-cursor);
  width: 8rem; height: 8rem;` (4rem < 1024; never shown on touch);
  `pointer-events: none; transform: translate3d(x, y, 0)
  translate(-50%, -50%) scale(0);`.
- Backdrop: `position: absolute; inset: 0; border-radius:
  var(--radius-full); background: var(--color-violet); box-shadow:
  var(--shadow-float);`. Glyph: `i-play` 40% of the box, centered,
  `color: var(--color-black)`.
- Follow: JS sets the translate every pointermove; CSS
  `transition: transform var(--dur-667) var(--ease-cursor)` gives the
  observed trailing lag.
- **States:** hidden (`scale(0)`) → over `[data-cursor="video"]`
  (`.is-visible`, `scale(1)`) → while playing the glyph switches to
  pause bars (two 8%-wide rects, spec). Over the `.player__btn` the
  cursor stays visible and the system cursor is `none` inside
  `.player` on fine pointers only.

### Dot (`.dot`)

- `.dot--hero`: `display: inline-block; width: 0.2em; height: 0.2em;
  margin-left: 0.08em; vertical-align: 0.02em; border-radius:
  var(--radius-full); background: var(--color-white); box-shadow:
  var(--glow-violet); transform-origin: 0% 50%;` (observed white shape
  with violet glow; origin `0% 50%` observed). Animation `dot-stretch`
  (catalog).
- `.dot--bounce` (spec use: after `news.title`): `width: 0.22em;
  height: 0.22em; background: var(--dot)`, animation `dot-bounce`.
- On light sections use `box-shadow: var(--glow-white)` (observed
  inverse) — only relevant if a dot is placed on cream; the sample
  places none there.

### Case-study card (`.card`)

- **Anatomy:**

```html
<article class="card is-highlight" style="--card-color: var(--card-beige)">
  <a class="card__link" href="#work">
    <p class="card__caption cap-small"><span class="card__chip"></span><span>Case study</span></p>
    <div class="card__media"><div class="card__art card__art--1"></div></div>
    <div class="card__legend">
      <h3 class="card__title"></h3>
      <p class="card__baseline p-small"></p>
    </div>
  </a>
</article>
```

- **Grid areas:** < 1024 `.card__link { display: grid;
  grid-template-areas: "caption" "media" "legend"; row-gap:
  var(--s-16); }`. ≥ 1024 `grid-template-columns: 4fr 2fr;
  grid-template-areas: "media media" "legend caption"; column-gap:
  var(--s-40); row-gap: var(--s-24);` with `.card__caption`
  `justify-self: start; padding-left: var(--s-40)` (observed
  `lg:pl-40`).
- **Media:** `aspect-ratio: 336 / 208` (< 1024), `480 / 304`
  (≥ 1024), `.is-highlight` `1120 / 624` (≥ 1024). `overflow: hidden;
  border-radius: var(--radius-0); background: var(--card-color);`.
  `.card__art` fills it (generated gradient; Substitution plan) and
  starts at `transform: scale(1.08)` → `scale(1)` on reveal
  (`--dur-333`… see image-reveal).
- **Caption:** `.cap-small`, color `--color-gray`, `max-width: 5/14 of
  the card` (`max-width: 36%`) < 1024 → none ≥ 1024. `.card__chip` is
  an 8×8px square of `var(--card-color)` with `margin-right: 8px`
  (spec: replaces the original's colored caption text, which fails
  contrast on beige).
- **Title:** `h3.card__title` — Typography "Title medium", color
  `--color-ink`.
- **Baseline:** `p.card__baseline.p-small`, color `--color-gray`,
  margin-top `--s-8`; starts `transform: translateX(-40px); opacity: 0`
  and slides to `none; opacity: 1` on reveal (observed values).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `var(--card-color)` media | title `--color-ink` | none | art `scale(1)` | — |
| Hover (fine pointer) | same | title `--color-ink`, `.card__title` underline rule scaleX(1) | none | art `scale(1.04)` | `transform var(--dur-666) var(--ease-expo)` |
| Focus-visible (on `.card__link`) | same | same as hover | `--focus-ring` around the media (`outline` offset 4px) | art `scale(1.04)` | same |
| Active / pressed | same | same | none | art `scale(1.02)` | `--dur-150` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### CTA link (`.cta`)

- **Anatomy:** `a.cta > span.cta__label + span.cta__arrow > svg.icon`.
- `display: inline-flex; align-items: center; gap: var(--s-16);`
  label 15px DM Sans 500 with a `u.rule` under it; arrow frame
  `width: 64px; height: 64px; display: grid; place-items: center;`
  (observed 64×64 frame) with the 20px `i-arrow` inside.
- In `#games` the arrow is rotated `-45deg` and colored black.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `var(--fg)` | none | arrow `translateX(0)` | — |
| Hover | none | `var(--fg)` | none | arrow `translateX(8px)` (games: `translate(6px,-6px)`); label rule scaleX(1) | `transform var(--dur-333) var(--ease-expo)` |
| Focus-visible | none | `var(--fg)` | `--focus-ring` | as hover | same |
| Active / pressed | none | `var(--fg-muted)` | none | arrow `translateX(4px)` | `--dur-150` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Link big (`.link-big`)

- `position: static` inside a `position: relative` `.discover`; text in
  Typography "Link big", color `var(--fg)`; `.rule` 2px tall (spec),
  `bottom: -6px`, scaleX(0) origin `0% 50%`.
- `::after` overlay makes the whole `.discover` block the hit area
  (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `var(--fg)` | none | rule scaleX(0) | — |
| Hover (anywhere on `.discover`) | none | `var(--fg)` | none | rule scaleX(1); media art scale(1.04) | `transform var(--dur-666) var(--ease-expo)` |
| Focus-visible | none | `var(--fg)` | `--focus-ring` on the link text | rule scaleX(1) | same |
| Active / pressed | none | `var(--fg-muted)` | none | — | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Player buttons (`.player__btn`)

- `position: absolute; left: 50%; top: 50%; translate: -50% -50%;
  width: 4.5rem; height: 4.5rem;` (8rem ≥ 1024) `border-radius:
  var(--radius-full); background: var(--color-white); color:
  var(--color-black); border: 0;` glyph 40% size.
- On fine pointers with the custom cursor active, the button is
  visually hidden (`opacity: 0`) but stays focusable and clickable
  (the cursor shows the play state); on focus-visible it reappears.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--color-white` | glyph `--color-black` | none | `scale(1)` | — |
| Hover | `--color-violet` | glyph `--color-black` | none | `scale(1.06)` | `--dur-333 --ease-expo` |
| Focus-visible | `--color-white` | glyph `--color-black` | `--focus-ring`, `opacity: 1` | `scale(1.06)` | same |
| Active / pressed | `--color-violet-deep` | glyph `--color-white` | none | `scale(0.96)` | `--dur-150` |
| Playing | pause button shown, play button `hidden` | — | — | — | — |

### News card (`.news-card`)

```html
<article class="news-card">
  <a class="news-card__link" href="#news">
    <div class="news-card__media"><div class="news-card__art news-card__art--1"></div></div>
    <time class="news-card__date" datetime="2026-11-04"></time>
    <h3 class="news-card__title"></h3>
    <p class="news-card__excerpt p-medium"></p>
  </a>
</article>
```

- Media: `aspect-ratio: 4 / 3` (spec), `border-radius: var(--radius-md)`,
  `overflow: hidden`, margin-bottom `--s-16`.
- Date: 10px / 8px, uppercase, `--color-gray-light`, padding-top
  `0.0875rem`, padding-bottom `0.4125rem`, margin-bottom `0.5rem`
  (observed values).
- Title: Typography "Title small" at 18px/24px but weight 400 (spec),
  color `var(--fg)`, `text-wrap: balance`.
- Excerpt: 15px/24px, `var(--fg-muted)`, margin-top `--s-8`, clamp to 3
  lines (`-webkit-line-clamp: 3`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | title `var(--fg)` | none | art `scale(1)` | — |
| Hover | none | title `var(--fg)` with `text-decoration: underline 1px; text-underline-offset: 4px` | none | art `scale(1.05)` | `transform var(--dur-666) var(--ease-expo)` |
| Focus-visible | none | same as hover | `--focus-ring`, radius `--radius-md` | same | same |
| Active / pressed | none | `var(--fg-muted)` | none | art `scale(1.02)` | `--dur-150` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Form field (`.form-field`)

- **Anatomy:** `div.form-field > label > span` + `input`. The wrapper is
  `display: grid;` and both children sit in `grid-area: 1 / 1`
  (observed), so the label overlays the input.
- Input: `appearance: none; background: transparent; border: 0;
  border-bottom: 1px solid var(--rule); border-radius: 0; padding:
  var(--s-16) 0 var(--s-8); font: 400 15px/24px var(--font-body);`
  (18px ≥ 1024); color `var(--fg)`; width 100%.
- Label: same font size, color `var(--fg-muted)`, `align-self: end;
  padding-bottom: var(--s-8); pointer-events: none;
  transform-origin: 0 100%;`.
- Active (`.is-active` when focused or non-empty): label
  `transform: translate3d(0, -1.5rem, 0) scale(0.778)` (0.733 at
  ≥ 1024) over `--dur-150` `--ease-micro` (observed values).
- Required marker: `label::before` 4×4px, `--color-error`,
  `border-radius: var(--radius-full)`, `display: inline-block;
  margin-right: 6px; vertical-align: middle; transform: scale(0)` →
  `scale(1)` when `.is-active` (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | label `var(--fg-muted)` | bottom `1px var(--rule)` | label none | — |
| Hover | transparent | label `var(--fg)` | bottom `1px var(--fg)` | none | `border-color var(--dur-150) var(--ease-micro)` |
| Focus-visible / active | transparent | input `var(--fg)` | bottom `2px var(--color-violet)` (spec) | label up + scaled; dot scale(1) | `--dur-150 --ease-micro` |
| Invalid (after submit) | transparent | response text `--color-ink` | bottom `2px var(--color-error)` | none | same |
| Disabled | transparent | `var(--fg-muted)` at 50 % opacity | dashed bottom | none | — |

### Submit button (`.btn-submit`)

- 56×56px (spec), transparent, `color: var(--fg)`, icon `i-submit`
  32×32px rotated `-10deg` (v1 gives both 45° and -10°; -10° from the
  sprite note is kept).
- Sits to the right of the field: `.newsletter-form { display: flex;
  align-items: end; gap: var(--s-16); }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `var(--fg)` | none | icon `rotate(-10deg)` | — |
| Hover | transparent | `--color-violet-deep` | none | icon `rotate(-10deg) translate(4px,-4px)` | `transform var(--dur-333) var(--ease-expo)` |
| Focus-visible | transparent | same | `--focus-ring`, radius `--radius-full` | as hover | same |
| Active / pressed | transparent | same | none | icon `rotate(-10deg) translate(10px,-10px)` then reset | `--dur-150` |
| Disabled (sending) | transparent | 40 % opacity | none | none | — |

### Footer accordion (`.footer-col`)

- Toggle: full-width button, flex `space-between`, `.cap-small` text,
  padding `--s-16` 0, `border-top: 1px solid var(--rule)`. Plus/minus
  icon `.footer-col__icon` 12×12px drawn with two backgrounds:
  `background: linear-gradient(currentColor, currentColor) center / 12px 1px no-repeat, linear-gradient(currentColor, currentColor) center / 1px 12px no-repeat;`
  When `aria-expanded="true"` the vertical bar is removed
  (`background-size: 12px 1px, 0 0`). Observed mechanism; instant swap.
- Body: `hidden` attribute toggled; `padding-bottom: var(--s-24)`.
- ≥ 1024: toggles get `disabled`, icon `display: none`, bodies always
  shown, no border.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (closed) | transparent | `var(--fg-muted)` | top `1px var(--rule)` | icon `+` | — |
| Hover | transparent | `var(--fg)` | same | none | `color var(--dur-150) ease-in-out` |
| Focus-visible | transparent | `var(--fg)` | `--focus-ring` | none | — |
| Open | transparent | `var(--fg)` | same | icon `−` | instant |
| Disabled (≥ 1024) | transparent | `var(--fg-muted)` | none | no icon | — |

### Social link (`.socials a`)

- 15px DM Sans 400, `var(--fg)`. Hover: `opacity: 0.5` over `0.15s
  ease-in-out` (observed); focus-visible: opacity 1 + focus ring;
  active: opacity 0.35. No disabled/current state.

### Skip link (`.skip-link`)

- `position: fixed; left: var(--s-16); top: -100px; z-index:
  var(--z-skip); background: var(--color-violet); color:
  var(--color-black); padding: var(--s-10) var(--s-16); font: 500
  15px/24px var(--font-body);` → `top: var(--s-16)` on `:focus`.
  Transition `top var(--dur-150) var(--ease-micro)`.

---
## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Nuxt 2 | 2.6.11 | `_nuxt/runtime.*.js`, `_nuxt/app.*.js`, `_nuxt/pages/<route>.*.js`, `.nuxt-progress` style; version string in `js/app.904f04b__2c2122f8.js` | SSR/SPA hybrid with route code-splitting; static build id `1780466551` |
| Vue 2 | 2.x | `data-v-…` scope attributes, `<transition mode="out-in">`, `v-show` output | Page transitions and `slide-fade` form messages |
| GSAP | 3.x | `js/app.5581699__d4d7299c.js` defines `quad.*`, `cubic.inOut`; `gsap.timeline().from(r,{opacity:0,…})` | Intro and card reveals; `gsap-hidden` class strategy |
| Locomotive Scroll | 4.x | `js/4.d2ff13f__600504a4.js`, `data-scroll-container`, `data-scroll-section-inview`, `.c-scrollbar` | Smooth scroll, in-view events, custom scrollbar |
| lottie-web | 5.7.0 | `version:"5.7.0"` in `vendors~app.a75f3d4__46c04598.js`; `.lottie-container` nodes | Dots, CTA arrows, play cursor |
| Three.js | not visible (v1 guessed 0.160+) | `new THREE.` patterns in `payload__f4e0a32a.js` | Not used on the homepage render (no `<canvas>`) |
| Prismic | `@prismic/client` (version not visible) | `slice_type` tree in `payload__f4e0a32a.js`; `images.prismic.io/makemepulse/…` | Headless CMS; every homepage section is a slice |
| Cookiebot | bc-v4 | `playwright/html/bc-v4.min__8b9385b8.html` | Consent banner (not in the sample) |
| Google Tag Manager | container id present | inline `dataLayer.push({"gtm.js"…})` | Analytics (not in the sample) |
| YouTube IFrame API | not visible | `www-widgetapi__49b721c7.js`, `player_api` | Showreel playback (not in the sample) |

Utility class names (`lg:col-start-2`, `py-144`, `bg-black-noise`,
`text-primary`) are the studio's own compiled utilities, not stock
Tailwind (no Tailwind chunk or config in the dump).

**Build allowances:**

- The sample loads **no** JavaScript library. No GSAP, no Locomotive
  Scroll, no Lottie, no Three.js, no YouTube API. Every signature
  motion here is reproducible with CSS transitions, CSS keyframes,
  `IntersectionObserver` and `requestAnimationFrame`.
- Native scrolling only (no smooth-scroll hijacking, no custom
  scrollbar). `html { scroll-behavior: smooth; }` is allowed and is
  removed under reduced motion.
- Without JS the page MUST render fully: all `.js-hide` initial states
  are scoped under `html.js` (set by an inline
  `<script>document.documentElement.classList.add('js')</script>` in
  `<head>`), so with JS off every element is visible and static, the
  loader is not shown (`html:not(.js) #loader { display: none; }`),
  the footer accordions are open and the drawer nav is a plain list
  under the header.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `spinner-translate` | `playwright/homepage.html` (inline `<style>`) | 666ms | `cubic-bezier(.76,0,.24,1)` infinite alternate | loader visible |
| `spinner-scale` | `playwright/homepage.html` (inline `<style>`) | 333ms | `cubic-bezier(.48,.04,.52,.96)` infinite alternate | loader visible |
| `dot-stretch` | (spec; stands in for the `dot--hero` Lottie) | 1332ms | `--ease-spin-t` infinite | always |
| `dot-bounce` | (spec; stands in for `dot--bounce` Lottie) | 666ms | `--ease-spin-s` infinite alternate | always |
| `reel-pan` | (spec; poster motion while "playing") | 12000ms | linear infinite alternate | `.player.is-playing` |
| `header-in` | (spec) | 666ms | `--ease-expo` | `html.is-loaded` |

Only the first two names are observed; their bodies were not captured
in v1 and are written for the build (spec):

```css
@keyframes spinner-translate {
  from { transform: translateY(-6px); }
  to   { transform: translateY(6px); }
}
@keyframes spinner-scale {
  from { transform: scale(1); }
  to   { transform: scale(0.6); }
}
@keyframes dot-stretch {            /* (spec) white dot stretches right then snaps back, origin 0% 50% */
  0%, 40%  { transform: scaleX(1); }
  60%      { transform: scaleX(2.4); }
  80%, 100%{ transform: scaleX(1); }
}
@keyframes dot-bounce {             /* (spec) */
  from { transform: translateY(0); }
  to   { transform: translateY(-0.18em); }
}
@keyframes reel-pan {               /* (spec) */
  from { background-position: 0% 50%; }
  to   { background-position: 100% 50%; }
}
@keyframes header-in {              /* (spec) */
  from { opacity: 0; transform: translateY(-16px); }
  to   { opacity: 1; transform: none; }
}
```

Usage:

```css
.loader__dots i { animation: spinner-translate var(--dur-666) var(--ease-spin-t) infinite alternate; }
.loader__dots i:nth-child(2) { animation-delay: 111ms; }
.loader__dots i:nth-child(3) { animation-delay: 222ms; background: var(--color-violet); }
.loader__dots i::after { content: ""; display: block; width: 100%; height: 100%; border-radius: inherit; background: inherit; animation: spinner-scale var(--dur-333) var(--ease-spin-s) infinite alternate; }
.dot--hero { animation: dot-stretch 1332ms var(--ease-spin-t) infinite; }
.player.is-playing .player__poster { animation: reel-pan 12s linear infinite alternate; }
html.js.is-loaded .header__bar { animation: header-in var(--dur-666) var(--ease-expo) both; }
```

Observed CSS transitions the build reproduces:

| Property | Selector (build) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `clip-path` | `.games__clip` | 1000ms | `--ease-inout` | `.is-revealed` |
| `opacity` | `.games__clip` background art | 800ms | `--ease-expo` | `.is-revealed` |
| `opacity`, `transform` | `.site-header::before` | 500ms | `--ease-inout` | `.is-sticky` |
| `color`, `fill`, `background-color` | `.site-header`, logo dots | 166ms | linear | theme swap |
| `transform` | `.cursor-type` | 667ms | `--ease-cursor` | pointermove |
| `opacity` | `.socials a` | 150ms | ease-in-out | hover |
| `transform`, `opacity` | `.form-field label`, `label::before` | 150ms | `--ease-micro` | `.is-active` |
| `transform`, `opacity` | `.reveal-img` children | 333ms | `--ease-expo` | in view |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla (was GSAP) | `hero-intro` | loader end | words rise out of masks, captions' rules scale in |
| vanilla (was GSAP) | `cards-in` | `#work` 15 % visible | first 8 cards (here 3): opacity 0 → 1, 167ms each, 50ms stagger (observed `duration: fn(10), stagger: fn(3)` read as 10 and 3 frames at 60fps) |
| vanilla (was GSAP) | `underline-in` | element 50 % visible | `.rule` scaleX(0 → 1) |
| vanilla (was GSAP) | `baseline-in` | card visible | `translateX(-40px) → 0`, opacity 0 → 1 |
| vanilla (was Lottie) | cursor follow | pointermove over `[data-cursor]` | position set per frame |
| vanilla | `games-clip` | `#games` 35 % visible | adds `.is-revealed` |
| vanilla | `trail-in` | `.image-trail` 30 % visible | stagger 50ms |

Step lists (all times relative to the trigger; easing tokens from
Design Tokens):

**`hero-intro`** (starts when `#loader` begins fading, i.e. at
`html.is-loaded`):

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 500ms | `#loader` | opacity 1 → 0, then `visibility: hidden` | `--ease-inout` | — |
| 150ms | 800ms | `.hero-word__inner` | `transform: translateY(105%) → translateY(0)` | `--ease-expo` | 100ms (word order) |
| 150ms | 800ms | `.hero-word__inner` | opacity 0 → 1 (first 40 % of the duration only, i.e. 320ms) | linear | 100ms |
| 450ms | 666ms | `.hero-caption span` | opacity 0 → 1, `translateY(8px) → 0` | `--ease-expo` | 120ms |
| 700ms | 800ms | `.hero-caption .rule` | `scaleX(0) → scaleX(1)` (origins per caption) | `--ease-expo` | 120ms |
| 950ms | 333ms | `.dot--hero` | `scale(0) → scale(1)` then `dot-stretch` loop begins | `--ease-expo` | — |
| 0 | 666ms | `.header__bar` | `header-in` keyframe | `--ease-expo` | — |

Implementation: set the "from" state via `html.js .hero-word__inner {…}`
CSS; at `is-loaded` add `.is-in` to `#hero`; the "to" state and the
delays live in CSS (`transition-delay: calc(150ms + var(--i) * 100ms)`
with `--i` set inline per word: 0, 1, 2).

**`cards-in`** (on `#work` intersection, threshold 0.15, once):

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 167ms | `.card` | opacity 0 → 1 | `--ease-micro` | 50ms |
| 0 | 666ms | `.card__art` | `scale(1.08) → scale(1)` | `--ease-expo` | 50ms |
| 200ms | 666ms | `.card__baseline` | `translateX(-40px) → 0`, opacity 0 → 1 | `--ease-expo` | 50ms |

**`underline-in`**: every `.rule` inside `[data-underline-in]`
(`.hero-caption`, `.footer__rule`) gets `.is-in` at 50 % visibility;
CSS transitions `transform var(--dur-800) var(--ease-expo)`.

**`trail-in`**:

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 666ms | `.trail__item` | opacity 0 → 1, `translateY(24px) scale(0.9) → none` | `--ease-expo` | 50ms (8 items → last starts at 350ms) |

**`games-clip`**:

| Start | Duration | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 1000ms | `.games__clip` | `clip-path: var(--path-origin) → var(--path-destination)` | `--ease-inout` | — |
| 200ms | 800ms | `#games .title` | opacity 0 → 1, `translateY(40px) → 0` | `--ease-expo` | — |
| 400ms | 666ms | `.games__text`, `#games .cta` | opacity 0 → 1, `translateY(16px) → 0` | `--ease-expo` | 100ms |

### Page transitions

N/A for the one-page sample. Observed on the original: Vue `<transition mode="out-in" appear>` with `css: false`; the enter hook runs `cards-in` on the first 8 `.module--grid .card` elements. The sample's nav links are in-page anchors with native smooth scroll.

---

## Behavior & State

### Boot and loader

- **Elements:** `html`, `#loader`, `#hero`.
- **State:** `html.js` (inline head script), `html.is-loaded` (added by
  script.js), `#hero.is-in`.
- **Events:** `DOMContentLoaded` → start; `document.fonts.ready` OR a
  1200ms timeout, whichever first, and never before 600ms (spec
  minimum so the loader is seen) → add `is-loaded`, add `#hero.is-in`;
  `transitionend` on `#loader` → set `hidden`.
- **Pseudo-code:**
  1. `const t0 = performance.now();`
  2. `Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(1200)])`
  3. `.then(() => wait(Math.max(0, 600 - (performance.now() - t0))))`
  4. `.then(() => { html.classList.add('is-loaded'); hero.classList.add('is-in'); })`
  5. On loader `transitionend` (or after 600ms fallback) → `loader.hidden = true`.
- **Edge cases:** reduced motion → skip the minimum wait, add both
  classes immediately, loader hidden at once. No JS → loader never
  shown, hero words visible.

### Header theme and sticky state

- **Elements:** `#site-header`, all `main > section` and `footer` with a
  `theme-*` class.
- **State:** `currentTheme` ('dark' initially, hero is dark);
  `#site-header.is-sticky` when `scrollY > 40` (spec);
  `#site-header.theme-dark | .theme-light | .theme-violet`.
- **Events:** `scroll` (passive, rAF-throttled) and `resize` → compute.
- **Pseudo-code:**
  1. `const probeY = header.offsetHeight / 2 + header.getBoundingClientRect().top;`
  2. Find the first themed section whose `getBoundingClientRect()`
     has `top <= probeY && bottom > probeY`.
  3. Read its theme from its class list; if different from
     `currentTheme`, swap the header's theme class.
  4. Toggle `is-sticky` on `scrollY > 40`.
  5. If the drawer is open, force `theme-dark` and skip steps 2–3.
- **Edge cases:** the violet `#games` maps to `.theme-violet` (black
  text) only once `.is-revealed`; before that use the theme of the
  strip color under the probe (dark). Resize recomputes. Reduced motion
  keeps the swap but sets the 166ms transition to 0.

### Drawer nav (< 1024px)

- **Elements:** `#nav-toggle`, `#primary-nav`, `.nav-link`, `body`.
- **State:** `isOpen = false`; `#primary-nav.is-open`;
  `#nav-toggle[aria-expanded]`; `body.is-locked` (`overflow: hidden`).
- **Events:**
  - toggle `click` → open/close.
  - `keydown Escape` while open → close, focus returns to the toggle.
  - `keydown Tab` while open → trap focus between the first link and
    the toggle (the toggle stays visible above the drawer:
    `#nav-toggle { position: relative; z-index: calc(var(--z-drawer) + 1); }`).
  - `.nav-link` `click` → close, then the anchor scrolls.
  - `matchMedia('(min-width: 1024px)')` `change` to true → force close
    and remove `is-locked`.
- **Pseudo-code:** `open(): isOpen = true; nav.classList.add('is-open'); toggle.setAttribute('aria-expanded','true'); body.classList.add('is-locked'); nav.querySelector('a').focus();`
  `close(): reverse; toggle.focus()` (only when closed via Escape or
  toggle).
- **Edge cases:** at ≥ 1024 the nav is always visible and these
  handlers no-op. No JS: `html:not(.js) .header__nav` is a static
  wrapped list under the brand (no drawer, no burger:
  `html:not(.js) .burger { display: none; }`).

### Scroll reveals

- **Elements:** `[data-reveal]` (cards, discover media, news cards,
  games), `[data-underline-in]`, `.image-trail`.
- **State:** each element gets `.is-in` once.
- **Events:** one `IntersectionObserver` per threshold group:
  - `{ threshold: 0.15, rootMargin: '0px 0px -10% 0px' }` → `#work`
    (applies `cards-in` by adding `.is-in` to `#work`; CSS staggers by
    `--i`).
  - `{ threshold: 0.3 }` → `.discover__media`, `.news-card`,
    `.image-trail`.
  - `{ threshold: 0.35 }` → `#games` (adds `.is-revealed`).
  - `{ threshold: 0.5 }` → `[data-underline-in]`.
  Unobserve after first hit.
- **Edge cases:** no `IntersectionObserver` → add all classes at once.
  Reduced motion → add all classes at once and CSS transitions are 0.

### Custom cursor

- **Elements:** `.cursor-type`, `[data-cursor="video"]` (`.player`).
- **State:** `x, y` (last pointer coords), `visible = false`,
  `playing` (mirrors player).
- **Events:** `pointermove` on `window` → store coords and, inside rAF,
  set `cursor.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%) scale(' + (visible ? 1 : 0) + ')'`.
  `pointerenter` / `pointerleave` on `.player` → `visible = true/false`.
- **Pseudo-code:** only initialise when
  `matchMedia('(hover: hover) and (pointer: fine)').matches`; otherwise
  leave the element `hidden`. Inside `.player` set `cursor: none`
  (class `.player.has-cursor`).
- **Edge cases:** touch / coarse pointer → no custom cursor, the white
  play button is visible. Keyboard users → the button is focusable and
  visible on `:focus-visible`. Reduced motion → keep the cursor but
  set its transition to 0 (it tracks exactly).

### Showreel player (no media)

- **Elements:** `.player`, `.player__btn--play`, `.player__btn--pause`,
  `.player__progress`, `.cursor-type`.
- **State:** `playing = false`; `.player.is-playing`.
- **Events:** play `click` (or click anywhere on `.player`) → playing
  true: add class, hide play button (`hidden`), show pause button and
  move focus to it, start progress transition (`transform: scaleX(1)`
  over 20s linear). Pause `click` → reverse, progress freezes at its
  computed value (read `getComputedStyle(..).transform` and set it
  inline, then remove the transition). When progress completes
  (`transitionend`) → reset to paused at scaleX(0).
- **Edge cases:** reduced motion → no `reel-pan`; progress still runs
  (it is information, not decoration). No video is loaded, embedded
  or linked.

### Games clip reveal

- **Elements:** `#games`, `.games__clip`.
- **State:** `#games.is-revealed`.
- **Events:** intersection at 0.35 → add class (once).
- **CSS:** `.games__clip { clip-path: var(--path-origin); transition:
  clip-path var(--dur-1000) var(--ease-inout); }`
  `#games.is-revealed .games__clip { clip-path: var(--path-destination); }`.
- **Edge cases:** reduced motion or no JS → `clip-path:
  var(--path-destination)` from the start (observed: the reduced state
  is the fully visible destination). Browsers without `clip-path`
  support simply show the full block.

### Newsletter form

- **Elements:** `.newsletter-form`, `#nl-email`, `.form-field`,
  `.newsletter-form__response`.
- **State:** `.form-field.is-active` when focused or value non-empty;
  `.newsletter-form.is-sent`.
- **Events:** `focus` → add `is-active`; `blur` → remove if empty;
  `input` → mirror value into `data-value` on `.form-field`;
  `submit` → `preventDefault()`; validate with
  `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`; invalid → `aria-invalid="true"`,
  response = `newsletter.error`; valid → response =
  `newsletter.ok`, reset field, `is-sent` for 4000ms.
- **Edge cases:** no network request is ever made. Response text
  appears with `slide-fade`: opacity 0 → 1, `translateY(6px) → 0`,
  200ms `--ease-micro`.

### Footer accordions

- **Elements:** `.footer-col__toggle`, `.footer-col__body`.
- **State:** per column `aria-expanded`; Offices open by default
  (spec), others closed, below 1024px only.
- **Events:** toggle `click` → flip `aria-expanded`, toggle `hidden` on
  the body. `matchMedia('(min-width: 1024px)')` true → set all
  `aria-expanded="true"`, remove `hidden`, set `disabled` on toggles;
  false → re-enable and restore the stored states.
- **Edge cases:** no JS → all bodies visible (bodies are not `hidden`
  in the HTML; JS adds `hidden` on init for closed columns).

### Current-section nav highlight

- **Elements:** `.nav-link`, target sections.
- **State:** `aria-current="true"` on at most one link.
- **Events:** IntersectionObserver `{ rootMargin: '-45% 0px -50% 0px' }`
  on `#work`, `#what-we-do`, `#who-we-are`, `#news`, `#contact`; the
  intersecting one sets its link current.
- **Edge cases:** none current while in `#hero`.

---
## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| (none) | — | — | — | No model files in the dump. Three.js code ships in `payload__f4e0a32a.js` for other routes or the games platform; the homepage render has no canvas. |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Biotif | 300, 400, 400 italic, 500, 700 | woff2 + woff (10 files) | `/_nuxt/fonts/3B2986_{1,4,5,6,E}_0.*` (1 = 700, 4 = 300, 5 = 500, 6 = 400, E = 400 italic) | yes (`playwright/fonts/`) |
| Beatrice Display | 300 (Light) only | woff2 + woff (2 files) | `/_nuxt/fonts/BeatriceDisplay-Light.*` | yes (`playwright/fonts/`) |

No Google Fonts or Adobe Fonts requests on the original. The build uses
the Google substitutes in Typography → Font sourcing.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `playwright/images/black-noise.e7f3cd7__30ba39f9.png` | PNG | tiled | 18109 B | `/_nuxt/img/black-noise.e7f3cd7.png` | dark grain, hero/footer/showreel/news |
| `playwright/images/gray-light-noise.a2fc79b__ec471f73.png` | PNG | tiled | 16622 B | `/_nuxt/img/gray-light-noise.a2fc79b.png` | light grain, cream modules |
| `playwright/images/makemeplay-background@2x.540abac__02aa03e8.webp` | WebP | responsive | 16048 B | `/_nuxt/img/makemeplay-background@2x.540abac.webp` | abstract art behind the games module |
| `playwright/images/mmp-newsletter.133311e__fd37e116.webp` | WebP | decorative, 30rem tall | 80210 B | `/_nuxt/img/mmp-newsletter.133311e.webp` | newsletter illustration |
| `playwright/images/07747809-…_mmp-home-showreel-cover__6f0b6208.jpg` | JPG | 1600×752 | 33123 B | `images.prismic.io/makemepulse/…showreel-cover.jpg` | showreel poster |
| `playwright/images/aXJV_AIvOtkhB08i_cover-image__{8212d6ca,791049c4}.jpg` | JPG | 3200×1504 crop | 94–116 KB | `images.prismic.io/makemepulse/aXJV…_cover-image.jpg` | case card 1 (fashion), two DPR variants |
| `playwright/images/ah8S4weQX7-eWk52_cover-image__{c84c8bb7,33a29e97}.jpg` | JPG | 3200×1504 crop | 64 KB | `images.prismic.io/makemepulse/ah8S…_cover-image.jpg` | case card 2 (memorial XR), two variants |
| `playwright/images/agQ8SaYofJOwHK4L_mmp-case-mcdo-rostifall-01__{abcca3d9,18c9e7ce}.png` | PNG | 1600×752 | 39066 B | `images.prismic.io/makemepulse/agQ8…rostifall-01.png` | case card 3 (food game), two variants |
| `playwright/images/*_Project+trail_{01..14,16}__*.png` | PNG | 989×555 crop (01) | 4–26 KB each | `images.prismic.io/makemepulse/…_Project+trail_NN.png` | 15 image-trail frames (frame 15 missing from the dump) |

### SVGs & icons

- Inline in the homepage HTML: header logotype (`viewBox 0 0 179 26`),
  footer logogram (three dots, `0 0 160 40`), spin-off lockup
  (`0 0 160 40`), about 5 Lottie-rendered SVGs (hero dot
  `0 0 144 32`, CTA arrow `0 0 128 128`, play cursor `0 0 128 128`,
  bounce dots).
- Standalone: `playwright/svgs/38c273ecec09fa88e3b671814ecc44c0__83b02b3b.svg`
  (7-symbol sprite: `i-arrow` 22×20, `i-drag` 23×20, `i-filters` 16×7,
  `i-handle` 20×20, `i-pause` 20×20, `i-play` 128×128, `i-submit`
  80×80) and `d98f5128ee4d35631eb90a41c3a5a3f4__6ce43360.svg` (128×128
  arrow, stroke width 2).
- No icon library dependency.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (none) | — | Showreel plays through the YouTube IFrame API; no media file captured. A background `<video>` rule exists in module CSS for other routes. |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Black grain PNG | Inline SVG noise | `background-color: #000000; ::before { background-image: var(--noise-dark); background-size: 180px 180px; }` (feTurbulence 0.85, 2 octaves, white at 7 % alpha) |
| Light grain PNG | Inline SVG noise | `background-color: #F1EDE7; ::before { background-image: var(--noise-light); background-size: 180px 180px; }` (black at 6 % alpha) |
| Header logotype SVG | Text wordmark + CSS dots | `brand.wordmark` in DM Sans 700, 17px, tracking -0.02em, lowercase; three `i` dots 0.3em, gap 0.18em, third `#896FFF` |
| Footer logogram SVG | CSS dots | three 12px circles, gap 6px: `#FFFFFF`, `#FFFFFF`, `#896FFF` |
| Spin-off lockup SVG | Text + CSS dots | `games.wordmark` DM Sans 500 20px lowercase + three `#000000` dots 6px |
| Hero dot Lottie | CSS dot | 0.2em circle `#FFFFFF`, `box-shadow: var(--glow-violet)`, `dot-stretch` keyframe, origin `0% 50%` |
| CTA arrow Lottie | Sprite `i-arrow` | 20px in a 64×64 grid cell; `rotate(-45deg)` in `#games` |
| Play cursor Lottie | `.cursor-type` | 128px (64px < 1024) violet `#896FFF` circle with black `i-play` at 40 % |
| Case card 1 cover (fashion) | Gradient panel | `.card__art--1 { background: radial-gradient(ellipse at 70% 35%, rgba(255,255,255,0.55) 0, rgba(255,255,255,0) 40%), linear-gradient(135deg, #CAC0A8 0%, #E6DFD0 55%, #A89C80 100%); }` |
| Case card 2 cover (memorial XR) | Gradient panel | `.card__art--2 { background: radial-gradient(circle at 68% 42%, rgba(255,214,150,0.55) 0, rgba(255,214,150,0) 28%), linear-gradient(160deg, #2E2A26 0%, #4A4239 60%, #0F0F0F 100%); }` |
| Case card 3 cover (food game) | Gradient panel | `.card__art--3 { background: radial-gradient(circle at 30% 70%, #F2C14E 0, #F2C14E 12%, rgba(242,193,78,0) 12.5%), linear-gradient(150deg, #6E9150 0%, #4C7036 50%, #2F4722 100%); }` |
| Showreel poster | Gradient panel + grain | `.player__poster { position: absolute; inset: 0; background: linear-gradient(120deg, #0F0F0F 0%, #2A2240 45%, #896FFF 100%); background-size: 160% 100%; }` plus `::after` with `var(--noise-dark)` |
| Games background art | Radial gradient | `radial-gradient(circle at 28% 30%, #B7A6FF 0%, #896FFF 45%, #6B4FF0 100%)` on `.games__clip` |
| What-we-do image | Gradient panel | `linear-gradient(135deg, #F1EDE7 0%, #CAC0A8 100%)` with a centered 38 %-wide `#0F0F0F` circle drawn by `radial-gradient(circle at 50% 50%, #0F0F0F 0, #0F0F0F 19%, rgba(15,15,15,0) 19.5%)` layered on top |
| Who-we-are image | Gradient panel | `radial-gradient(circle at 75% 30%, rgba(137,111,255,0.6) 0, rgba(137,111,255,0) 45%), linear-gradient(200deg, #444444 0%, #0F0F0F 100%)` |
| Image-trail frames (16) | 8 gradient pills | items 1–8 cycle: `#CAC0A8→#F1EDE7`, `#4C7036→#2F4722`, `#896FFF→#6B4FF0`, `#2E2A26→#0F0F0F`, `#F2C14E→#CAC0A8`, `#444444→#000000`, `#B7A6FF→#F1EDE7`, `#4C7036→#CAC0A8`, each `linear-gradient(135deg, A 0%, B 100%)` |
| News images (3) | Gradient panels | 1: `linear-gradient(135deg, #2A2240 0%, #896FFF 100%)`; 2: `linear-gradient(135deg, #CAC0A8 0%, #F1EDE7 100%)`; 3: `linear-gradient(135deg, #0F0F0F 0%, #4C7036 100%)`; each with `var(--noise-dark)` overlay at 100 % |
| Newsletter illustration | CSS blobs | `.newsletter__art { background: radial-gradient(circle at 35% 40%, #896FFF 0, #896FFF 22%, rgba(137,111,255,0) 22.5%), radial-gradient(circle at 62% 58%, #CAC0A8 0, #CAC0A8 30%, rgba(202,192,168,0) 30.5%); }` |
| Favicon | Data URI | `<link rel="icon" href="data:,">` (no favicon file) |

The build MUST NOT hotlink or copy any asset from the original site
(no `images.prismic.io` URLs, no `/_nuxt/` paths, no YouTube embed).

---

## Motion & Interaction

### Principles

- Easing vocabulary: `--ease-micro` (form, 150ms), `--ease-inout`
  (header fade 500ms, clip 1000ms, drawer 666ms), `--ease-expo`
  (reveals and hovers, 333–800ms), `--ease-cursor` (667ms follow),
  `--ease-spin-t` / `--ease-spin-s` (loader and dot).
- Durations are multiples of one 60fps frame (16.67ms): 166, 333,
  666/667, plus 150, 500, 800, 1000. Do not use 200/300/400ms except
  where stated (response `slide-fade` 200ms is observed).
- Motion is reveal-once: nothing re-animates when scrolling back up.
- Transforms and opacity only (plus `clip-path` on `#games`); never
  animate `width`, `height`, `top` or `left` (except the skip link).

### Specific behaviors

- **Header on scroll:** `::before` fade 500ms `--ease-inout`,
  `translateY(-20px) → 0`, opacity `0 → 1` when `.is-sticky`; text and
  dots recolor in 166ms linear on theme change.
- **Underline rules (`.rule`):** 1px (2px on `.link-big`), scaleX
  0 → 1; hover in from the left (`transform-origin: 0 50%`), hover out
  to the right (`transform-origin: 100% 50%`), 333ms `--ease-expo`.
  Scroll-in rules (hero captions, footer rule) 800ms `--ease-expo`.
- **Hero words:** rise 105 % → 0 inside masks, 800ms, 100ms stagger.
- **Image reveal:** `.card__art`, `.discover__media > *`,
  `.news-card__art` start `scale(1.08)` and settle to `scale(1)` over
  666ms `--ease-expo` when their parent gets `.is-in`; the parent fades
  0 → 1 over 333ms.
- **Hover zoom:** media `scale(1.04–1.05)` over 666ms `--ease-expo` on
  fine pointers only (`@media (hover: hover)`).
- **Games clip:** inset → full over 1000ms `--ease-inout` at 35 %
  visibility.
- **Form focus:** label up `-1.5rem` + scale 0.778 / 0.733, red dot
  scale 0 → 1, 150ms `--ease-micro`.
- **Cursor:** follows with a 667ms `--ease-cursor` lag; scales 0 → 1
  on enter of `.player`.
- **Socials:** opacity 1 → 0.5, 150ms ease-in-out.
- **Burger:** bars to X in 333ms `--ease-inout`; drawer slides from the
  right 666ms `--ease-inout`.

### Reduced motion

- Original: no `prefers-reduced-motion` handling observed.
- Build, CSS:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
  .dot--hero, .loader__dots i, .loader__dots i::after { animation: none !important; }
  .games__clip { clip-path: none !important; }
  html.js .hero-word__inner, html.js .card, html.js .card__baseline,
  html.js .trail__item, html.js .news-card, html.js #games .title { opacity: 1 !important; transform: none !important; }
  .cursor-type { transition: none !important; }
}
```

- Build, JS: `const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;`
  when true: no minimum loader time, all reveal classes added at boot,
  `reel-pan` not started, cursor tracks without easing. Listen for
  `change` and apply the same at runtime.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (base) | none (base styles) | 20px | 18 / 14 grids, most items full span | drawer nav; words stack; cards single column; footer accordions |
| sm | `@media (min-width: 640px)` | 20px | same | hero words inline with captions (9rem); games title 60px |
| md | `@media (min-width: 768px)` | 40px | same | header 72px; news 2 columns; newsletter art visible; title-medium 36px |
| lg | `@media (min-width: 1024px)` | 72px | 18-col with 1/18 gap | inline nav, header `top: 20px`, hero overlap, 2-col cards, discover side-by-side, 5-col footer, news 3 columns, games title 120px |
| xl | `@media (min-width: 1280px)` | 72px | 18-col with 2/18 gap on `#work` | games title 160px |
| 2xl | `@media (min-width: 1600px)` | 72px | same | hero `height: 48vw; max-height: 100vh`; games title 200px |

Per section:

- **Header:** < 1024 brand + burger; drawer full-screen. ≥ 1024 inline
  nav, 5 links, 40px gaps; header offset 20px from the top.
- **Hero:** < 640 each word on its own line, captions stacked under the
  words (left-aligned, both rules grow from the left); 640–1023 words
  inline at `--fs-hero`; ≥ 1024 observed clamp and two-line wrap; the
  block is always left-aligned.
- **Work:** < 1024 single column, no overlap; ≥ 1024 overlap of 15rem
  and the stagger layout.
- **Showreel:** player full container width < 1024; columns 2–17 at
  ≥ 1024. Play button 72px → 128px.
- **Games:** title steps 46/60/120/160/200px; text and CTA stack
  < 1024; clip origin inset smaller < 1024.
- **Discover blocks:** stacked < 1024 (media first in both blocks, spec,
  so the WWA mirror only applies ≥ 1024).
- **News:** 1 / 2 / 3 columns.
- **Newsletter:** art hidden < 768.
- **Footer:** accordions < 1024; 5 columns ≥ 1024; socials column →
  row.

**320px rule:** at 320×568 no element may extend past the viewport
(`document.documentElement.scrollWidth === 320`). Guards: `body {
overflow-x: clip; }` is NOT allowed as a fix; instead every grid child
has `min-width: 0`, hero words use `--fs-hero` (56px), `.image-trail`
scrolls inside itself, long emails in the footer use
`overflow-wrap: anywhere`.

**Touch:** `@media (hover: none)` — no custom cursor, play button always
visible; hover underlines are replaced by permanently visible rules on
`.link-big` and `.cta` (`.rule { transform: scaleX(1); }`); hover zooms
are removed; footer accordion and burger work by tap.

---

## Content & Voice

- **Tone:** confident, direct, design-literate, a little playful.
  Claims are short and concrete; no exclamation marks.
- **Sentence length:** headlines are 1–3 words per line; captions are
  4–6 word fragments in lowercase-led sentence case; body paragraphs
  1–2 sentences, 12–24 words.
- **Capitalization:** sentence case for headings; uppercase only for
  10–12px labels (`.cap-small`, dates, games paragraph); brand names
  lowercase.
- **Punctuation:** the games title ends with a full stop (design
  element); otherwise minimal punctuation, no em dashes in display copy.
- **CTA vocabulary:** verb-first, 1–3 words: "Discover", "See all",
  "Say hello", "Read". Each CTA pairs with an arrow.

### Copy deck for the build

All strings are original. Names of clients, projects and people are
fictional. Emails use `studio.example`.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | makemepulse — design study | 26 |
| `meta.description` | meta description | A one-page design study of a creative studio homepage: grain, light type and a violet spark. | 92 |
| `brand.wordmark` | `.logo__word` | makemepulse | 11 |
| `skip` | `.skip-link` | Skip to content | 15 |
| `nav.work` | nav link 1 | Work | 4 |
| `nav.wwd` | nav link 2 | What we do | 10 |
| `nav.wwa` | nav link 3 | Who we are | 10 |
| `nav.news` | nav link 4 | News | 4 |
| `nav.contact` | nav link 5 | Contact | 7 |
| `nav.toggle` | burger `.sr-only` | Menu | 4 |
| `hero.h1_sr` | `#hero h1.sr-only` | A bright, kinetic digital studio | 32 |
| `hero.word1` | hero word 1 | Bright | 6 |
| `hero.word2` | hero word 2 | Kinetic | 7 |
| `hero.word3` | hero word 3 | Studio | 6 |
| `hero.caption_left` | left caption | we shape ideas into places | 26 |
| `hero.caption_right` | right caption | code that weighs nothing | 24 |
| `work.title_sr` | `#work h2.sr-only` | Selected case studies | 21 |
| `work.caption` | every `.card__caption` | Case study | 10 |
| `work.card1.title` | card 1 title | Maison Velluto, a guided boutique | 33 |
| `work.card1.baseline` | card 1 baseline | Conversational shopping for a knitwear house | 44 |
| `work.card2.title` | card 2 title | The Lantern Archive | 19 |
| `work.card2.baseline` | card 2 baseline | A room-scale memory piece in mixed reality | 42 |
| `work.card3.title` | card 3 title | Harvest Dash | 12 |
| `work.card3.baseline` | card 3 baseline | A seasonal arcade game for a burger chain | 41 |
| `reel.label` | `.showreel__label` | Showreel 2026 | 13 |
| `reel.play` | play button label | Play the showreel | 17 |
| `reel.pause` | pause button label | Pause the showreel | 18 |
| `reel.meta` | `.showreel__meta` | Two minutes of things we were proud to ship. | 44 |
| `games.wordmark` | `.games__wordmark` | makemeplay | 10 |
| `games.title` | `#games h2` | We build games. | 15 |
| `games.text` | `.games__text` | Play is how people learn a brand. We design games with a heartbeat and a scoreboard. | 85 |
| `games.cta` | games CTA | Discover the arcade | 19 |
| `wwd.eyebrow` | WWD eyebrow | What we do | 10 |
| `wwd.title` | WWD link-big | Platforms, worlds and playful tools | 35 |
| `wwd.body` | WWD paragraph | Strategy, design and engineering under one roof, from the first sketch to the last shader. | 90 |
| `wwa.eyebrow` | WWA eyebrow | Who we are | 10 |
| `wwa.title` | WWA link-big | Sixty makers across two cities | 30 |
| `wwa.body` | WWA paragraph | Designers, developers and producers who like hard problems and soft landings. | 77 |
| `news.title` | `#news h2` | Latest news | 11 |
| `news.cta` | news CTA | See all | 7 |
| `news.item1.date` | card 1 time | Nov 04, 2026 | 12 |
| `news.item1.title` | card 1 title | Our memory piece opens in a second city | 39 |
| `news.item1.excerpt` | card 1 excerpt | The installation travels with a new room plan and a quieter soundtrack. | 71 |
| `news.item2.date` | card 2 time | Oct 12, 2026 | 12 |
| `news.item2.title` | card 2 title | A jury gave us a shiny new badge | 32 |
| `news.item2.excerpt` | card 2 excerpt | Recognition for a decade of experiments that mostly worked. | 59 |
| `news.item3.date` | card 3 time | Sep 21, 2026 | 12 |
| `news.item3.title` | card 3 title | We are backing a WebGL meetup | 29 |
| `news.item3.excerpt` | card 3 excerpt | Talks, demos and too much coffee. Our team will be on stage twice. | 66 |
| `newsletter.title` | `#newsletter h2` | Leave an email, receive our letter. | 35 |
| `newsletter.label` | field label | Your email | 10 |
| `newsletter.submit` | submit `aria-label` | Subscribe | 9 |
| `newsletter.ok` | response | Thanks, you are on the list. | 28 |
| `newsletter.error` | response | That address looks incomplete. | 30 |
| `newsletter.legal` | legal line | One letter a month. Unsubscribe in one click. | 45 |
| `footer.offices.title` | footer col 1 | Offices | 7 |
| `footer.offices.city1` | col 1 | Paris | 5 |
| `footer.offices.addr1` | col 1 | 00 Rue de l'Exemple, 75000 Paris | 32 |
| `footer.offices.city2` | col 1 | London | 6 |
| `footer.offices.addr2` | col 1 | 0 Sample Yard, London | 21 |
| `footer.business.title` | footer col 2 | Business | 8 |
| `footer.business.mail1` | col 2 | sales@studio.example | 20 |
| `footer.business.mail2` | col 2 | uk@studio.example | 17 |
| `footer.business.mail3` | col 2 | us@studio.example | 17 |
| `footer.hi.title` | footer col 3 | Say hi | 6 |
| `footer.hi.mail` | col 3 | hello@studio.example | 20 |
| `footer.contact.title` | footer col 4 | Contact | 7 |
| `footer.contact.text` | col 4 | Tell us about the thing you want to build. | 42 |
| `footer.contact.cta` | col 4 CTA | Write to us | 11 |
| `footer.follow.title` | footer col 5 | Follow us | 9 |
| `footer.follow.s1` | social 1 | LinkedIn | 8 |
| `footer.follow.s2` | social 2 | Instagram | 9 |
| `footer.follow.s3` | social 3 | X | 1 |
| `footer.follow.s4` | social 4 | Behance | 7 |
| `footer.legal` | bottom left | © 2026 makemepulse study. Sample page. | 37 |
| `footer.tagline` | bottom right | Bright kinetic studio | 21 |

Social links point to `#contact` (placeholders), never to real profiles.

---

## Information Architecture

Routes observed (homepage links and route chunk names):

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | Homepage (this spec) | the page itself |
| `/case-studies/` | case-study index (card grid) | `nav.work` → `#work` |
| `/case-study/<slug>` | case-study story page (hero, video, parallax blocks); three slugs linked from the homepage | card links → `#work` |
| `/news/` | chronological news index | `news.cta` → `#news` |
| `/what-we-do` | capabilities page | `nav.wwd`, WWD block → `#what-we-do` |
| `/who-we-are` | studio page | `nav.wwa`, WWA block → `#who-we-are` |
| `/contact` | regional contact form with tabs | `nav.contact` → `#contact` |
| external games platform | spin-off | games CTA → `#games` (no external link) |

Every link in the sample is an in-page anchor. No `target="_blank"`, no
external URLs except the Google Fonts stylesheet.

---

## Accessibility

- **Color contrast:** every pairing used is in Visual Language → Color
  → Pairings; every text pairing the build uses is ≥ 5.71:1. Violet
  `#896FFF` is never used as text on white (3.63:1). The original's
  beige card title (`#CAC0A8` on white, 1.81:1) is replaced by an ink
  title plus a color chip.
- **Focus indicators:** original shows only normalize.css
  `button:focus` outlines. Build:

```css
:focus { outline: none; }
:focus-visible {
  outline: 2px solid var(--color-violet);
  outline-offset: 3px;
  border-radius: 2px;
}
.theme-violet :focus-visible { outline-color: var(--color-black); }
.card__link:focus-visible { outline-offset: 6px; }
```

  `#896FFF` outline on black is 5.78:1 and on white 3.63:1 (≥ 3:1 for
  non-text UI). Inside `#games` the outline is black (5.78:1).
- **Keyboard:** tab order follows DOM: skip link → brand → nav links
  (or burger) → hero has no focusables → 3 card links → play button →
  games CTA → WWD link → WWA link → news CTA → 3 news links → email
  field → submit → footer toggles/links. Drawer: focus moves to the
  first link on open, Tab is trapped between links and the burger,
  Escape closes and returns focus to the burger.
- **Skip link:** first focusable, `href="#main"`, `main` has
  `tabindex="-1"` so focus lands on it.
- **Landmarks:** `header` (banner) containing `nav aria-label="Primary"`;
  `main#main`; each `section` has `aria-labelledby` pointing to its
  heading (`#work` and the hero use `.sr-only` headings); `footer`
  (contentinfo); footer columns are `section`s with `aria-labelledby`.
- **Headings:** one `h1` (sr-only, `hero.h1_sr`); `h2` per section;
  `h3` for cards, news items and footer columns.
- **Motion:** see Motion & Interaction → Reduced motion. The original
  has none; the build adds full handling.
- **Alt text:** there are no `<img>` elements; generated panels are
  `aria-hidden="true"` `div`/`figure`s. Decorative SVGs and dots are
  `aria-hidden="true"`; icon-only buttons have `aria-label`.
- **Forms:** `label for` + `id`; `required`; `aria-invalid` on error;
  response in `aria-live="polite"`; required dot is decorative
  (`::before`) and the label text does not rely on it.
- **Target sizes:** burger 44×44, submit 56×56, play 72/128px, footer
  toggles full width × 48px min height.
- **Where the original falls short:** no reduced-motion, no visible
  focus style, beige-on-white titles, custom scroll hijack. The build
  fixes all four (native scroll).

---

## Build Specification

### Files

- `showcase/html/makemepulse/index.html` — links `../../css/makemepulse/style.css`
  and `../../js/makemepulse/script.js` (two levels up, exactly).
- `showcase/css/makemepulse/style.css` — order: tokens (`:root`, theme
  classes, token media overrides) → reset/base → layout (`.container`,
  grids, `.noise`) → components (logo, nav, burger, drawer, cta,
  rule, card, player, cursor, news card, form field, submit, footer
  accordion, socials, skip link) → sections in page order → utilities
  (`.sr-only`) → media queries (min-width, ascending) → hover-none →
  reduced motion.
- `showcase/js/makemepulse/script.js` — one IIFE, `'use strict'`, no
  modules, no libraries. Functions: `boot`, `initHeader`, `initDrawer`,
  `initReveals`, `initCursor`, `initPlayer`, `initGames`,
  `initNewsletter`, `initFooter`, `initCurrentNav`.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>makemepulse — design study</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:,">
  <script>document.documentElement.classList.add('js')</script>
  (the three font lines from Typography → Font sourcing)
  <link rel="stylesheet" href="../../css/makemepulse/style.css">
  <script src="../../js/makemepulse/script.js" defer></script>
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

1. Write the `<head>` exactly as above and the DOM skeleton from Page
   Blueprint with every copy-deck string in place.
2. Paste the `:root` block, the three theme classes and the token
   media overrides from Design Tokens at the top of `style.css`.
3. Base: box-sizing reset, `body { font: 400 var(--fs-body)/var(--lh-body) var(--font-body); background: var(--color-black); color: var(--color-ink); -webkit-font-smoothing: antialiased; }`,
   `.sr-only`, `.container`, `.grid-18`, `.grid-14`, `.noise`.
4. Typography utilities: `.hero-word`, `.title`, `.link-big`,
   `.title-medium`, `.title-small(--l)`, `.p-medium`, `.p-small`,
   `.p-xsmall`, `.cap-small`, `.rule`.
5. Components in the order of the Components section, each with all
   states from its table.
6. Sections 0–10 in order (box, grid placement, contents, decoration)
   at the mobile base size first.
7. Add the `min-width` media queries (640, 768, 1024, 1280, 1600) for
   every section, then `@media (hover: none)`.
8. Keyframes and transitions from Animations (Catalog), with initial
   states scoped under `html.js`.
9. JS: `boot` (loader + hero intro), then header theme/sticky, drawer,
   reveals, current nav.
10. JS: cursor, player, games clip, newsletter, footer accordions.
11. Reduced-motion CSS block and the JS `matchMedia` branch.
12. Accessibility pass: focus-visible, skip link, landmarks, labels,
    Escape handling.
13. Check every Acceptance Criteria item at 1440×900, 768×1024,
    375×812 and 320×568, and run `node tests/run-tests.js --slug makemepulse`.

### Do not

- Do not copy text, logos, images, video, audio, models or code from
  the original site.
- Do not add a `<canvas>`, WebGL, Three.js or a particle field to the
  hero (the previous build did; the original homepage has none).
- Do not center the hero headline or use `text-align: center` /
  `justify-content: center` on `.hero__headline`; it is left-aligned
  to the container edge and wraps into two lines at 1440px.
- Do not add a "scroll to explore" hint, bobbing arrow or any other
  hero element not listed in Page Blueprint.
- Do not use any font except DM Sans and Plus Jakarta Sans (the previous
  build used Bricolage Grotesque and Hanken Grotesk).
- Do not give `#games` a dark theme: it is violet with black text and a
  black-dot lockup.
- Do not color card titles with the card color; titles are
  `--color-ink`, the card color is on the media panel and chip.
- Do not use violet for body text or on white backgrounds.
- Do not add a section heading block above the case cards (the work
  heading is `.sr-only`).
- Do not paraphrase the original's news headlines; use the copy deck.
- Do not use desktop-first `max-width` queries for layout (the only
  allowed `max-width` query is the title-medium token override < 768).
- Do not load GSAP, Locomotive Scroll or Lottie; do not hijack scroll.
- Do not link to external sites, embed YouTube or use `target="_blank"`.
- Do not let anything overflow horizontally at 320px.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `#hero` background computes to `rgb(0, 0, 0)` and its `::before` has a non-`none` `background-image` (grain).
- [ ] At 1440×900, each `.hero-word` computes to `font-family` starting with "Plus Jakarta Sans", `font-weight: 300`, `font-size: 105px`, `line-height: 128px`.
- [ ] At 1440×900, the left edge of the first `.hero-word` is at x = 72px (±2px) and the headline occupies exactly two lines.
- [ ] `.dot--hero` is a white circle with a violet box-shadow (`rgba(137, 111, 255, 0.5)`) and is animated (`animation-name: dot-stretch`).
- [ ] The header logo shows three dots after the wordmark; the third computes to `background-color: rgb(137, 111, 255)`.
- [ ] `#work` background is white from the first card's media top down; at 1440×900 the first card's media top is above the hero's bottom edge (overlap ≈ 240px).
- [ ] Card titles compute to `color: rgb(15, 15, 15)`; the beige color `#CAC0A8` appears only on card 1's media and chip.
- [ ] `#games .games__clip` has a violet radial background; `#games .title` computes to `font-weight: 700`, `color: rgb(0, 0, 0)`, `text-align: center`, and `font-size: 160px` at 1440 and `46px` at 375.
- [ ] `#what-we-do` and `#newsletter` compute to `background-color: rgb(241, 237, 231)`.
- [ ] `.link-big` computes to 60px / 64px Plus Jakarta Sans 300 at 1440 and 36px at 375.
- [ ] No `<img>`, `<video>`, `<iframe>` or `<canvas>` exists in the page.

### Structure

- [ ] The page contains, in order: `header#site-header`, `main#main` with sections `#hero`, `#work`, `#showreel`, `#games`, `#what-we-do`, `#who-we-are`, `#news`, `#newsletter`, then `footer#contact`.
- [ ] There is exactly one `h1`, it is `.sr-only`, and the visual hero words are inside an `aria-hidden="true"` container.
- [ ] Each hero word uses the markup `.hero-word > .hero-word__mask > .hero-word__inner`.
- [ ] `#work` contains exactly three `article.card`, the first with `.is-highlight`, each with a `--card-color` inline custom property.
- [ ] `.image-trail` has 8 `li.trail__item` and `.news-list` has 3 `article.news-card`.
- [ ] The CSS `:root` block contains every token listed in Design Tokens with identical names and values.
- [ ] All media queries are `min-width` except the single `(max-width: 767px)` token override.
- [ ] Every visible string matches the Copy deck exactly.

### Behavior

- [ ] On load the loader shows for at least 600ms and at most 1800ms, then fades and gets `hidden`.
- [ ] After the loader, the three hero words rise from below their masks with a 100ms stagger, then both caption rules scale in from their inner side.
- [ ] Scrolling from `#hero` into `#work` switches `#site-header` from `.theme-dark` to `.theme-light`; scrolling into `#showreel` switches back; the color change takes 166ms.
- [ ] `#site-header` gets `.is-sticky` after 40px of scroll and its `::before` fade becomes visible.
- [ ] `#games` starts clipped to an inset rectangle and expands to full bleed over 1000ms when 35 % visible; it happens once.
- [ ] On a fine pointer, entering `.player` shows the violet 128px cursor that trails the pointer; leaving hides it.
- [ ] Clicking play adds `.player.is-playing`, hides the play button, shows and focuses the pause button, and the progress bar starts growing.
- [ ] Submitting the newsletter with "abc" shows `newsletter.error` and sets `aria-invalid="true"`; with "a@b.co" shows `newsletter.ok`; no network request is made.
- [ ] Focusing the email field moves its label up 1.5rem and shows the 4px red dot.

### Responsive

- [ ] At 1023px the burger is visible and nav links are hidden; at 1024px the burger is hidden and five nav links are visible in one row.
- [ ] At 375×812 hero words stack one per line at 56.25px and both captions sit below them, left-aligned.
- [ ] At 375×812 the cards are one column and the first card does not overlap the hero.
- [ ] At 768×1024 `.news-list` has 2 columns; at 1440 it has 3.
- [ ] At 1440 the footer top row has 5 columns and no toggle icons; at 375 the footer columns are accordions with Offices open.
- [ ] At 320×568 `document.documentElement.scrollWidth` equals 320.
- [ ] With `(hover: none)` emulated, no custom cursor appears and the play button is visible.

### Accessibility

- [ ] Tab from page load: first stop is the skip link, which becomes visible at `top: 16px` with a violet background.
- [ ] Every focusable element shows a 2px outline (`#896FFF`, black inside `#games`) on keyboard focus.
- [ ] With the drawer open at 375px, Tab cycles only through drawer links and the burger; Escape closes the drawer and focuses the burger.
- [ ] With `prefers-reduced-motion: reduce`, the loader is skipped, hero words are static, `#games` is fully visible without a clip transition and the dot does not animate.
- [ ] All text/background pairs measure ≥ 4.5:1 (checked against the Pairings table), including `#A3A3A3` on black (8.33:1).
- [ ] With JavaScript disabled, all content is visible, no loader shows, and footer column bodies are visible.

---

## Sources

- https://www.makemepulse.com/ — rendered into `playwright/homepage.html` (dump; not reopened for v2, network to the original is blocked).
- Dump files used by v1 and carried into v2: `playwright/homepage.html`, `homepage.png`, `homepage-fullpage.png`, `computed-styles.json`; `playwright/js/` (`app.904f04b__2c2122f8.js`, `app.5581699__d4d7299c.js`, `index.dcccef5__d8f94816.js`, `index.bda2454__b8237f34.js`, `4.d2ff13f__600504a4.js`, `vendors~app.a75f3d4__46c04598.js`, `payload__f4e0a32a.js`); `playwright/fonts/*`, `playwright/images/*`, `playwright/svgs/*`; `playwright/other/settings__5453cbbf.json`, `brand-header__2a76cb99.json`; `playwright/html/bc-v4.min__8b9385b8.html`.
- Asset hosts observed: `https://images.prismic.io/makemepulse/…`, `/_nuxt/fonts/…`, `/_nuxt/img/…`.
- Repository files read for v2: `websites/makemepulse/design.md` (v1), `template/design.md`, `tests/run-tests.js`, and the previous build in `showcase/{html,css,js}/makemepulse/` (drift check only). No repo-root screenshot belongs to this site.

---

## Changelog

- 2026-06-19 — Initial draft by sub-agent (Phase 2) from the Playwright
  dump (static pass was empty).
- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready tokens,
  Google Fonts substitutes, page blueprint with DOM skeleton, component
  state tables, timelines, behaviors, substitution recipes, original
  copy deck, responsive and accessibility rules, acceptance criteria.
  Resolved: hero size clamp applies only ≥ 1024px; aspect ratios read
  as landscape; submit icon angle -10°; corrected contrast values;
  `fn(n)` durations read as n frames. Removed the original's street
  addresses and real email addresses.
