# zhenyary — design.md

> A structured design specification of **https://zhenyary.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/zhenyary/` (gitignored)
> **Build target:** `showcase/html/zhenyary/index.html`, `showcase/css/zhenyary/style.css`, `showcase/js/zhenyary/script.js`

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

zhenyary is the personal portfolio of an independent art director, built
as one cinematic, 600-viewport-tall scroll rather than a brochure. It
opens on a black loader, then a linen-colored stage with a centered
black-and-white portrait cut by a huge white display-serif name that
splits outward from the middle; it then runs through an oversized
typographic list of services separated by spinning red stars, two
full-height case studies split 50/50 into contrasting panes with a giant
letter pinned across the seam, an oversized "see all work" link, an
italic credit line and a full red contact screen. The system is tiny and
strict: warm linen `#DBD5C9`, ink `#191919`, one saturated red `#F93700`,
a wide high-contrast serif for display and a geometric sans for labels,
zero radius, zero shadows, and one easing curve,
`cubic-bezier(.25,.46,.45,.94)`, on almost every transition.

**Category:** Portfolio (personal art-direction reel)
**Primary surface observed:** Homepage (`/`)
**Tone:** confident, theatrical, restrained, typography-first
**Framework detected (if any):** Nuxt 2 (Vue 2, Vuex, vue-router, vue-meta, Webpack), GSAP 2.x, Workbox service worker

### Signature traits (must survive any rebuild)

1. Three-color system: linen `--bg-base` `#DBD5C9`, ink `--text` `#191919`,
   red `--accent` `#F93700` rationed to stars, active states, the second
   case's right pane and the whole contact screen.
2. Display serif (build: Playfair Display 600 / 600 italic) at viewport
   sizes — 7vw hero, 6vw services, 11vw works link, 8.3vw contact —
   always weight 600, never bold 700, never sans.
3. Hero: a 30vw-wide portrait centered in a 100vh linen stage, with the
   name in white 7vw serif split into two halves that slide outward from
   the center seam over 2s on `.is-ready`.
4. Services panel on `#F2F2F2`: giant serif words in rows, separated by
   2vw red eight-point stars that spin, revealed character by character
   (`translateX(50px)` → 0).
5. Case studies: each 100vh, split 50 % / 50 %; case 1 `#FFFFFF` | `#DED5C4`,
   case 2 `#DBD5C9` | `#F93700`; a 144px light-weight sans capital
   letter sits on the seam and drifts with scroll.
6. Full-screen red contact (`#F93700`) with a rocking line-drawn smiley,
   an 8.3vw headline with one italic word, and three cascading arrows.
7. Zero radius, zero shadows everywhere; underlines are flat 2–3px bars
   that scale or slide in (`scaleX(0)` → 1, `translateX(-100%)` → 0).
8. One easing: `--ease-site` `cubic-bezier(.25,.46,.45,.94)`; 500ms for
   reveals, 700ms for underline slides, 2s for the hero split.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy, a fictional
  art director, fictional case studies and CSS/SVG-generated imagery.
- **Is not:** a copy of the original's text, portrait photos, case
  images, logo mark, showreel video or code. It does not hijack native
  scrolling (the original interpolates scroll; the build only
  interpolates decorative parallax).

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#DBD5C9` | warm linen; `main`, hero, works link, thanks, case-2 left pane |
| Background (elevated) | `--bg-white` | `#FFFFFF` | case-1 left pane |
| Background (subtle) | `--bg-cool` | `#F2F2F2` | services panel |
| Background (warm) | `--bg-warm` | `#DED5C4` | case-1 right pane |
| Background (red) | `--bg-red` | `#F93700` | case-2 right pane, contact screen |
| Background (linen, fixed) | `--bg-linen-fixed` | `#DBD5C9` | case-2 left pane; does not change with `theme-red` |
| Background (loader) | `--bg-black` | `#000000` | loader veil, showreel dialog |
| Text (primary) | `--text` | `#191919` | nav, body, headings on light grounds |
| Text (secondary) | `--text-muted` | `#5E5B55` | social links default |
| Text (invert) | `--text-invert` | `#FFFFFF` | hero H1, contact text, dialog |
| Accent | `--accent` | `#F93700` | stars, arrows, active nav, underline on red-free grounds |
| Accent (hover / text-size red) | `--accent-ink` | `#A82A00` | (spec) darker red for red text under 24px on light grounds (4.80:1 on linen) |
| Accent (soft) | `--accent-pink` | `#F9DDDD` | loader second circle |
| Border | `--border` | `#191919` | 2px / 3px underline bars; no box borders |
| Portrait tones | `--tone-1` … `--tone-4` | `#E9E4DA`, `#B9B2A6`, `#6E6961`, `#1E1D1B` | (spec) grey ramp for the generated B&W portrait |
| Turn-device ring | `--ring-grey` | `#DADADA` | observed in the orientation hint; unused by the build |

v1 also lists a Nuxt progress-bar green and a 13-color case-page palette
(`#1A1413`, `#6B6E64`, `#A5A29D`, `#B4AAA7`, `#9D9CA2`, `#474747`,
`#ECE5E0`, `#E4E3E6`, `#D4D1CB`, `#CECAC7`, `#D8D8D8`); those belong to
case-study routes, not the homepage, and the build MUST NOT use them.

- **Usage ratios (1440 × 900, whole scroll):** linen 45 %, red 22 %
  (case-2 right pane + contact), white/warm/cool panes 25 %, ink text
  5 %, black < 2 % (loader only, transient). Within the first viewport:
  linen ≈ 80 %, portrait greys ≈ 15 %, white H1 ≈ 4 %, red < 1 %.
- **Pairings (WCAG 2.x, computed):**

| Text | Background | Ratio | Used for | Verdict |
| --- | --- | --- | --- | --- |
| `#191919` | `#DBD5C9` | 12.03 | nav, toggles, thanks, works link | AAA |
| `#191919` | `#F2F2F2` | 15.71 | services words, caption | AAA |
| `#191919` | `#FFFFFF` | 17.58 | case-1 left text | AAA |
| `#191919` | `#DED5C4` | 12.07 | case-1 right text | AAA |
| `#191919` | `#F93700` | 4.67 | case-2 right text, contact email, nav over red | AA |
| `#5E5B55` | `#DBD5C9` | 4.63 | social links default | AA |
| `#F93700` | `#DBD5C9` | 2.58 | red text on linen (original social hover) | FAIL — v1 claimed 4.0; build uses `#A82A00` |
| `#A82A00` | `#DBD5C9` | 4.80 | social hover, active nav (build) | AA |
| `#A82A00` | `#FFFFFF` | 7.01 | "see full case" hover on white | AAA |
| `#F93700` | `#F2F2F2` | 3.37 | stars (non-text graphic) | passes 3:1 |
| `#FFFFFF` | `#F93700` | 3.77 | contact headline (≥ 31px) | AA large only; build keeps it only at ≥ 24px |
| `#FFFFFF` | `#000000` | 21.00 | loader greeting, dialog | AAA |
| `#FFFFFF` (difference) → `#242A36` | `#DBD5C9` | 9.85 | hero H1 where it sits on linen | AAA |
| `#FFFFFF` | `#1E1D1B` | 16.84 (spec tone) | hero H1 over the portrait's dark tone | AAA |
| `#191919` | `#F9DDDD` | 13.74 | — | AAA |

- **Theme switching:** the hero footer's two toggle buttons set the page
  theme. Default class on `<body>`: `theme-nude` (linen). "In red"
  equivalent → `theme-red`: `--bg-base` becomes `#F93700` for `main`,
  hero, works link and thanks; `--text-muted` becomes `#191919`; the hero
  H1 drops its blend mode and stays `#FFFFFF` (3.77:1 at 7vw, large). The
  services panel, case panes and contact keep their own colors. The
  change is a 300ms `background-color` transition (spec; v1 records a
  300ms text-color crossfade). Separately, the fixed nav gets
  `.is-red` while the red case pane or the contact screen is under it.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display hero (H1) | `var(--font-display)` | 600 | `var(--fs-hero)` 7vw; 10vw ≤1050 | 1.25 (1.1 ≤1050) | `0` |
| Display services | `var(--font-display)` | 600 (italic for one word) | `var(--fs-gems)` 6vw; 12vw ≤600 | 1.11 | `0` |
| Display works link | `var(--font-display)` | 600 | `var(--fs-workslink)` 11vw; 12vw ≤600 | 1.1 | `0` |
| Display contact | `var(--font-display)` | 600 | `var(--fs-contact)` 8.3vw; 11vw ≤600 (spec) | 1.1 | `0` |
| Thanks (italic) | `var(--font-display)` | 600 italic | `var(--fs-thanks)` 2vw; 6vw ≤1050 | 1.1 | `0` |
| Work H3 | `var(--font-display)` | 600, uppercase | `var(--fs-work-h3)` 3.1vw; 6vw ≤1050; 8vw ≤600 (spec) | 0.9 | `0` |
| Work type line | `var(--font-display)` | 600 | `var(--fs-type)` 20px | 1.6 | `0` |
| Showreel button | `var(--font-display)` | 600 | `var(--fs-showreel)` 1.8vw; 16px ≤1050 (spec) | 1 | `6px` |
| Social link | `var(--font-display)` | 600 | `var(--fs-social)` 18px | 1.5 | `0` |
| Loader greeting | `var(--font-display)` | 600 | `var(--fs-greet)` 100px; 50px ≤800 | 1 | `0` |
| Work title | `var(--font-sans)` | 400 | `var(--fs-work-title)` 1.8vw; 18px ≤1050 (spec) | 1.6 | `0` |
| Nav link | `var(--font-sans)` | 400 | `var(--fs-nav)` 2.2vw | 1.0 | `0` |
| Nav caption / label | `var(--font-sans)` | 300, uppercase | `var(--fs-label)` 12px | 1.0 | `0` → `0.07vw` on hover |
| Toggle button | `var(--font-sans)` | 400, uppercase | `var(--fs-button)` 14px | 1.0 | `0.08em` (spec) |
| Body / intro / list | `var(--font-sans)` | 400 | `var(--fs-body)` 14px | 1.6 | `0` |
| Caption (strong) | `var(--font-sans)` | 300, uppercase | `var(--fs-label)` 12px | 1.25 | `0.1em` (spec) |
| Letter marker | `var(--font-sans)` | 300, uppercase | `var(--fs-letter)` 144px | 1 | `0` |

Resolved px for the viewport-based sizes (each token is a `clamp()` whose
middle term is the observed vw value; the min/max are spec guards):

| Token | Definition | 375 | 768 | 1440 |
| --- | --- | --- | --- | --- |
| `--fs-hero` | `clamp(36px, 7vw, 140px)`; ≤1050 `clamp(36px, 10vw, 105px)` | 37.5 | 76.8 | 100.8 |
| `--fs-gems` | `clamp(32px, 6vw, 120px)`; ≤600 `12vw` | 45 | 46.1 | 86.4 |
| `--fs-workslink` | `clamp(44px, 11vw, 220px)`; ≤600 `12vw` | 45 | 84.5 | 158.4 |
| `--fs-contact` | `clamp(36px, 8.3vw, 166px)`; ≤600 `11vw` | 41.3 | 63.7 | 119.5 |
| `--fs-thanks` | `clamp(20px, 2vw, 40px)`; ≤1050 `6vw` | 22.5 | 46.1 | 28.8 |
| `--fs-work-h3` | `clamp(28px, 3.1vw, 62px)`; ≤1050 `6vw`; ≤600 `8vw` | 30 | 46.1 | 44.6 |
| `--fs-work-title` | `clamp(18px, 1.8vw, 36px)`; ≤1050 `18px` | 18 | 18 | 25.9 |
| `--fs-showreel` | `clamp(16px, 1.8vw, 36px)`; ≤1050 `16px` | 16 | 16 | 25.9 |
| `--fs-nav` | `clamp(16px, 2.2vw, 44px)` (nav hidden ≤600) | — | 16.9 | 31.7 |

- **Text-transform:** uppercase for nav captions, toggle buttons, the
  services caption, work H3 and the letter marker; everything else as
  written (sentence case).
- **Italics:** one italic word in the services panel and one in the
  contact headline (`<em>`), plus the whole thanks line. Italic always
  uses the 600 italic face, never synthetic slant.
- **Features:** `font-kerning: normal`; no OpenType features;
  `text-rendering: optimizeLegibility` (spec).
- **text-wrap:** `balance` on contact and thanks lines (spec); display
  lines never hyphenate (`hyphens: none`).
- **Split markup:** services words are split per character
  (`span.char` inside each `.word`) by JS; hero name halves are two
  spans; contact lines are four block rows. Every split container keeps
  an `aria-label` with the full text and its children `aria-hidden`.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Schnyder L Demi / Demi Italic (self-hosted, licensed) | Playfair Display | 600, 600 italic | `"Playfair Display", "Times New Roman", Georgia, serif` | high-contrast display serif with sharp hairlines and ball terminals; ships a true 600 and a true 600 italic like Schnyder's Demi pair |
| GT Walsheim Light / Regular (self-hosted, licensed) | DM Sans | 300, 400 | `"DM Sans", "Helvetica Neue", Arial, sans-serif` | geometric sans with round bowls, open apertures and generous width; closer to Walsheim than a grotesque |

Exact `<link>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400&family=Playfair+Display:ital,wght@0,600;1,600&display=swap">
```

The cheap build used Archivo (a grotesque) for the sans; the build MUST
use DM Sans.

### Spacing & radius

- **Base unit:** 8px for fixed values; layout spacing is viewport-based
  (`vh` / `vw`), as observed.
- **Scale:**

| Token | Value | Use |
| --- | --- | --- |
| `--space-1` | `4px` | caption gaps |
| `--space-2` | `8px` | list gaps |
| `--space-3` | `16px` | small stacks |
| `--space-4` | `24px` | text block gaps |
| `--space-5` | `32px` | mobile gutters (spec) |
| `--space-6` | `50px` | site footer vertical padding |
| `--pad-nav-y` | `5vh` | nav top/bottom |
| `--pad-nav-x` | `4vw` | nav left |
| `--pad-section-x` | `6vw` | services and contact rows |
| `--pad-row-y` | `1vw` | services row padding |
| `--pad-contact-row-y` | `1vh` | contact row padding |
| `--gap-row` | `2vw` | offset second services row |
| `--pad-toggle` | `0 4vw 3vh` | toggle buttons |
| `--work-img-top` | `20vh` | case left image top margin |
| `--mobile-x` | `6vw` | phone side padding (spec) |

- **Section sizes:** hero 100vh; services 100vh; works 200vh (2 × 100vh);
  works link 50vh; thanks 50vh; contact 100vh; site footer
  `50px 0` padding. Total ≈ 600vh (5400px at 900px tall, matching the
  observed snapshot height).
- **Radii:** `--radius: 0` everywhere. Only circles use `50%`
  (`--radius-round`): loader dots, cursor ring, showreel ring.
- **Shadows:** none (`box-shadow: none` across the computed-style dump).
- **Borders / hairlines:** no box borders. Underline bars only:
  `--line-thin: 2px`, `--line-mid: 3px`, `--line-vw: 0.2vw` (services
  word), `--line-big: 0.4vw` (works link).
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-base` | `0` | sections |
| `--z-pane-letter` | `2` | case letter marker above panes |
| `--z-hero-title` | `3` | hero H1 above portrait |
| `--z-nav` | `4` | fixed nav |
| `--z-menu` | `5` | phone menu overlay |
| `--z-cursor` | `8` | custom cursor ring |
| `--z-dialog` | `10` | showreel dialog |
| `--z-loader` | `999` | loader |
| `--z-skip` | `1000` | skip link |

### Iconography

- **Style:** thin outline strokes for UI (`fill="none"`, stroke 1–2px,
  round caps); solid red fills for stars and arrows.
- **Library:** none — all hand-inlined SVG.
- **Sizes:** cursor ring 100px; showreel ring 100px; close 28px; play
  19 × 25; star 48 viewBox at 2vw (30px ≤600); smiley 165 viewBox at
  11vw (spec, ≈ 158px at 1440); arrow 132 × 89 at 0.66em of the contact
  line (spec); home mark 20 × 21.
- **Inventory for the build** (geometry written for this spec):

| Icon | viewBox | Markup |
| --- | --- | --- |
| Star (8 points) | `0 0 48 48` | `<polygon points="24,0 27.8,14.8 41,7 33.2,20.2 48,24 33.2,27.8 41,41 27.8,33.2 24,48 20.2,33.2 7,41 14.8,27.8 0,24 14.8,20.2 7,7 20.2,14.8" fill="#F93700"/>` |
| Home mark (crossed strokes) | `0 0 20 21` | `<path d="M2 2 L18 19 M18 2 L2 19" stroke="currentColor" stroke-width="2" stroke-linecap="square" fill="none"/>` |
| Cursor / showreel ring | `0 0 100 100` | `<circle cx="50" cy="50" r="49" fill="none" stroke="#FFFFFF" stroke-width="2"/>` |
| Play | `0 0 19 25` | `<path d="M1 .5 V24 L18 12.25 Z" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>` |
| Pause | `0 0 19 24` | `<rect x="2" y="1" width="5" height="22" fill="#FFFFFF"/><rect x="12" y="1" width="5" height="22" fill="#FFFFFF"/>` |
| Close | `0 0 28 28` | `<path d="M4 4 L24 24 M24 4 L4 24" stroke="currentColor" stroke-width="1.5" fill="none"/>` |
| Smiley | `0 0 165 165` | `<circle cx="82.5" cy="82.5" r="80" fill="none" stroke="#FFFFFF" stroke-width="3"/><circle cx="58" cy="66" r="6" fill="#FFFFFF"/><circle cx="107" cy="66" r="6" fill="#FFFFFF"/><path d="M48 100 Q82.5 132 117 100" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>` |
| Arrow (chevron) | `0 0 132 89` | `<path d="M0 44.5 H120 M84 6 L124 44.5 L84 83" fill="none" stroke="currentColor" stroke-width="6"/>` |
| Loader dot | `0 0 40 40` | `<circle cx="20" cy="20" r="20"/>` (fill `#F93700` or `#F9DDDD`) |

---

## Design Tokens

```css
:root {
  /* color */
  --bg-base: #DBD5C9;
  --bg-linen-fixed: #DBD5C9;
  --bg-white: #FFFFFF;
  --bg-cool: #F2F2F2;
  --bg-warm: #DED5C4;
  --bg-red: #F93700;
  --bg-black: #000000;
  --text: #191919;
  --text-muted: #5E5B55;
  --text-invert: #FFFFFF;
  --accent: #F93700;
  --accent-ink: #A82A00;
  --accent-pink: #F9DDDD;
  --border: #191919;
  --tone-1: #E9E4DA;
  --tone-2: #B9B2A6;
  --tone-3: #6E6961;
  --tone-4: #1E1D1B;
  /* type */
  --font-display: "Playfair Display", "Times New Roman", Georgia, serif;
  --font-sans: "DM Sans", "Helvetica Neue", Arial, sans-serif;
  --fs-hero: clamp(36px, 7vw, 140px);
  --fs-gems: clamp(32px, 6vw, 120px);
  --fs-workslink: clamp(44px, 11vw, 220px);
  --fs-contact: clamp(36px, 8.3vw, 166px);
  --fs-thanks: clamp(20px, 2vw, 40px);
  --fs-work-h3: clamp(28px, 3.1vw, 62px);
  --fs-work-title: clamp(18px, 1.8vw, 36px);
  --fs-showreel: clamp(16px, 1.8vw, 36px);
  --fs-nav: clamp(16px, 2.2vw, 44px);
  --fs-type: 20px;
  --fs-social: 18px;
  --fs-greet: 100px;
  --fs-button: 14px;
  --fs-body: 14px;
  --fs-label: 12px;
  --fs-letter: 144px;
  --lh-hero: 1.25;
  --lh-display: 1.1;
  --lh-gems: 1.11;
  --lh-h3: 0.9;
  --lh-body: 1.6;
  /* space */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 50px;
  --pad-nav-y: 5vh;
  --pad-nav-x: 4vw;
  --pad-section-x: 6vw;
  --pad-row-y: 1vw;
  --pad-contact-row-y: 1vh;
  --gap-row: 2vw;
  --work-img-top: 20vh;
  --mobile-x: 6vw;
  --portrait-w: 30vw;
  --star-size: 2vw;
  /* radius, lines, shadow */
  --radius: 0;
  --radius-round: 50%;
  --line-thin: 2px;
  --line-mid: 3px;
  --line-vw: 0.2vw;
  --line-big: 0.4vw;
  --shadow: none;
  --focus-ring-dark: #191919;
  --focus-ring-light: #FFFFFF;
  /* motion */
  --ease-site: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-nav: cubic-bezier(0.455, 0.03, 0.515, 0.955);
  --ease-nav-leave: cubic-bezier(0.55, 0.085, 0.68, 0.53);
  --ease-social: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-out-quad: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-in-quad: cubic-bezier(0.55, 0.085, 0.68, 0.53);
  --dur-xfast: 200ms;
  --dur-fast: 300ms;
  --dur-label: 400ms;
  --dur-reveal: 500ms;
  --dur-underline: 700ms;
  --dur-loader: 900ms;
  --dur-hero: 2000ms;
  --dur-star: 6s;
  --dur-smiley: 2.4s;
  --stagger-social: 200ms;
  --stagger-char: 30ms;
  --lerp-fast: 0.07;
  --lerp-slow: 0.05;
  /* layers */
  --z-base: 0;
  --z-pane-letter: 2;
  --z-hero-title: 3;
  --z-nav: 4;
  --z-menu: 5;
  --z-cursor: 8;
  --z-dialog: 10;
  --z-loader: 999;
  --z-skip: 1000;
  /* breakpoints (desktop-first, max-width):
     tablet-l 1050px -> @media (max-width: 1050px)
     tablet   800px  -> @media (max-width: 800px)
     phone    600px  -> @media (max-width: 600px) */
}

body.theme-red {
  --bg-base: #F93700;
  --text-muted: #191919;
}

@media (max-width: 1050px) {
  :root { --fs-hero: clamp(36px, 10vw, 105px); --fs-thanks: 6vw; --fs-work-h3: 6vw; --fs-work-title: 18px; --fs-showreel: 16px; }
}
@media (max-width: 800px) {
  :root { --fs-greet: 50px; }
}
@media (max-width: 600px) {
  :root { --fs-gems: 12vw; --fs-workslink: 12vw; --fs-contact: 11vw; --fs-work-h3: 8vw; --star-size: 30px; --portrait-w: 72vw; }
}
```

---

## Layout & Grid

- **Max content width:** none — every section is full-bleed `100%` wide
  (the original uses `100vw`; the build MUST use `100%` to avoid the
  scrollbar overflow that `100vw` causes).
- **Page gutter:** 0 on sections; interior padding `6vw` (services,
  contact), `4vw` (nav, toggles), `--mobile-x` 6vw on phones (spec).
- **Grid:** no column grid. Case studies are `display: flex` with two
  `flex: 0 0 50%` panes. Everything else is a single centered column
  (`display: flex; flex-direction: column; justify-content: center`).
- **Breakpoints:** desktop-first; base styles target ≥ 1051px and the
  build MUST add `max-width` queries in descending order:

| Name | Query | What changes |
| --- | --- | --- |
| tablet-l | `@media (max-width: 1050px)` | hero H1 single line, no split; letter markers hidden; thanks 6vw; toggles hidden; socials centered |
| tablet | `@media (max-width: 800px)` | case panes stack vertically; loader greeting 50px |
| phone | `@media (max-width: 600px)` | nav replaced by menu button + overlay; services words stack 12vw with 30px static stars; works link 12vw with static 2px underline; contact 11vw |

- **Vertical rhythm:** none in the baseline sense; each article occupies
  a whole viewport or half viewport and centers its content vertically.

Page flow, top to bottom: `#loader` (fixed, transient) → `#cursor`
(fixed, desktop only) → `nav#site-nav` (fixed) → `button#menu-toggle`
and `#mobile-menu` (phone only) → `main#main`: `#home` (hero with
`.hero-footer`) → `#services` → `#work` (two `.work` articles) →
`#workslink` → `#thanks` → `#contact` → `footer#site-footer` →
`dialog#showreel`.

---

## Page Blueprint

### 1. Loader (`#loader`)

- **Purpose:** branded curtain while fonts load.
- **Box:** `div#loader.loader[aria-hidden="true"]`, `position: fixed;
  inset: 0; z-index: var(--z-loader); background: var(--bg-black);
  overflow: hidden`.
- **Contents:**
  1. `svg.loader__dot.loader__dot--red` (40 × 40, fill `--accent`),
     `position: absolute; top: 50%; left: 0; width: 40px; height: 40px;
     transform: translate(-120vw, -50%)`.
  2. `svg.loader__dot.loader__dot--pink` (40 × 40, fill `--accent-pink`),
     same start.
  3. `span.loader__greet`, `var(--font-display)` 600, `var(--fs-greet)`,
     color `--text-invert`, `position: absolute; left: 50%; top: 50%;
     transform: translate(-50%, -50%); opacity: 0`; copy `loader.greet`.
- **Motion:** `loader-in` timeline (Animations), then `is-done` fades the
  veil over 500ms and sets `display: none`.
- **Responsive:** greeting 50px ≤ 800; dot targets scale with `vw`.

### 2. Custom cursor (`#cursor`)

- **Purpose:** 100px ring that follows the pointer over the portrait,
  the showreel button and the dialog.
- **Box:** `div#cursor.cursor[aria-hidden="true"]`, `position: fixed;
  top: 0; left: 0; width: 100px; height: 100px; margin: -50px 0 0 -50px;
  pointer-events: none; z-index: var(--z-cursor); opacity: 0;
  transform: translate3d(x, y, 0) scale(0.5);
  transition: opacity var(--dur-reveal) var(--ease-out-quad)`.
- **Contents:** ring SVG (Iconography) + `span.cursor__icon` (25 × 20,
  centered) holding the play or pause SVG.
- **States:** `.is-visible` → `opacity: 1; scale(1)` (500ms ease-out-quad
  in, 200ms ease-in-quad out).
- **Responsive:** `display: none` when `(hover: none)`, `(pointer: coarse)`
  or ≤ 1050px.

### 3. Fixed nav (`#site-nav`)

- **Purpose:** links to work, about, contact plus the home mark.
- **Box:** `nav#site-nav.site-nav[aria-label="Primary"]`, `position:
  fixed; top: 0; left: 0; right: 0; z-index: var(--z-nav);
  display: flex; align-items: flex-start; justify-content: space-between;
  padding: var(--pad-nav-y) var(--pad-nav-x); pointer-events: none`
  (children re-enable `pointer-events: auto`). No background.
- **Contents:**
  1. `a.site-nav__home` (`href="#home"`, `aria-label` = `nav.home`),
     the 20 × 21 home mark, `position: absolute; top: var(--pad-nav-y);
     left: 50%; transform: translateX(-50%); width: 20px; height: 21px;
     color: var(--text)`.
  2. `ul.site-nav__links` (`display: flex; gap: 3vw` (gap spec);
     `list-style: none; margin: 0; padding: 0`) with three
     `li > a.site-nav__link`:
     - `span.site-nav__text` — `var(--fs-nav)` DM Sans 400, lh 1,
       color `var(--text)`; copy `nav.work`, `nav.about`, `nav.contact`.
     - `span.site-nav__label` — block, 12px DM Sans 300 uppercase,
       margin-top 6px, color `var(--text)`, `letter-spacing: 0`;
       copy `nav.workLabel`, `nav.aboutLabel`, `nav.contactLabel`.
  3. Right side: `span.site-nav__spacer` (empty, 20px wide) to balance.
- **States:** `.is-red` (over red grounds) keeps text `#191919` and sets
  hover/active color to `#FFFFFF`; current link (`aria-current="true"`)
  shows `--accent-ink` on light grounds.
- **Responsive:** ≤ 600 the whole nav is `display: none`; the menu
  button and overlay take over.

### 4. Phone menu (`#menu-toggle`, `#mobile-menu`) — phone only

- **Purpose:** reach the three links on phones (v1: `.nav-mobile`
  overlay with close button; the trigger is not recorded, so the
  trigger button is (spec)).
- **Toggle:** `button#menu-toggle.menu-toggle[aria-expanded="false"][aria-controls="mobile-menu"]`,
  `position: fixed; top: 20px; right: 6vw; z-index: var(--z-nav);`
  DM Sans 400 14px uppercase, `letter-spacing: 0.08em`, color
  `var(--text)`, background none, padding `12px 0` (44px tap height);
  copy `menu.open`. Hidden above 600px.
- **Overlay:** `div#mobile-menu.mobile-menu[hidden]`, `position: fixed;
  inset: 0; z-index: var(--z-menu); background: var(--bg-base);
  display: flex; flex-direction: column; justify-content: center;
  padding: 0 var(--mobile-x)`.
  - `button.mobile-menu__close` (28 × 28 close icon inside a 44 × 44
    button, `position: absolute; top: 16px; right: 6vw`,
    `aria-label` = `menu.close`).
  - `ul.mobile-menu__list` — three links, `var(--font-display)` 600,
    `12vw`, line-height 1.1, color `var(--text)`, gap 2vh.
- **Motion:** overlay opacity 0 → 1 in 300ms `--ease-site`; links
  `translateY(30px)` → 0 staggered 60ms (spec).

### 5. Hero (`#home`)

- **Purpose:** introduce the art director by name and portrait.
- **Box:** `article#home.home`, `position: relative; height: 100vh;
  min-height: 560px (spec); background: var(--bg-base); overflow: hidden`.
- **Contents:**
  1. `div.portrait` — `position: absolute; left: 50%; top: 50%;
     width: var(--portrait-w); aspect-ratio: 1070 / 1184;
     transform: translate(-50%, -50%)`. Inside:
     - `div.portrait__base` (`aria-hidden`), the generated B&W portrait
       (Substitution plan), `position: absolute; inset: 0`.
     - `div.portrait__front` (`aria-hidden`), warm version, revealed
       through `clip-path: circle(0 at var(--lx) var(--ly))` growing to
       `circle(18% at …)` while the pointer is over the portrait.
     - The `div.portrait` has `role="img"` and `aria-label` =
       `hero.portraitAlt`.
  2. `h1.home-title` — `position: absolute; left: 0; right: 0; top: 50%;
     transform: translateY(-50%); z-index: var(--z-hero-title);
     display: flex; margin: 0;` `var(--font-display)` 600,
     `var(--fs-hero)`, lh 1.25, color `--text-invert`,
     `mix-blend-mode: difference` (spec: observed color is white; the
     blend keeps it legible over linen, resolving to `#242A36` there);
     `aria-label` = full name. Children (`aria-hidden="true"`):
     - `span.home-title__half.home-title__half--left` — `flex: 0 0 50%;
       overflow: hidden; text-align: right; padding-right: 0.12em`;
       inner `span` copy `hero.nameFirst`, `display: inline-block;
       transform: translateX(100%)`.
     - `span.home-title__half.home-title__half--right` — `flex: 0 0 50%;
       overflow: hidden; text-align: left; padding-left: 0.12em`;
       inner `span` copy `hero.nameLast`, `transform: translateX(-100%)`.
     - On `html.is-ready`: both inner spans → `translateX(0)` with
       `transition: transform var(--dur-hero) var(--ease-site)`.
  3. `button.showreel` — `position: absolute; left: var(--pad-nav-x);
     bottom: 14vh (spec); display: flex; align-items: center; gap: 20px;
     background: none; border: 0; cursor: pointer;`
     - `svg.showreel__ring` 100 × 100, stroke `#191919` on linen
       (spec: white ring only over dark grounds), `aria-hidden`.
     - `span.showreel__label` — display 600, `var(--fs-showreel)`,
       `letter-spacing: 6px`, color `var(--text)`; copy `hero.showreel`.
     - `aria-haspopup="dialog"`, `aria-controls="showreel"`.
  4. `div.hint` — `position: absolute; right: var(--pad-nav-x);
     bottom: 14vh (spec); text-align: right`.
     - `button.hint__btn[aria-expanded="false"][aria-controls="hint-list"]`
       holding the 48px star (`width: 48px; animation: star`) and
       `span.hint__text` (DM Sans 300 12px uppercase, copy `hero.hint`).
     - `ul#hint-list.hint__list` — three `li` (DM Sans 400 14px, lh 1.6,
       color `--text`), copy `hero.hint1`–`hero.hint3`; closed state
       `opacity: 0; transform: translateY(0)`; open state `opacity: 1`
       with `li:nth-child(1..3)` at `translateY(27%)`, `(44%)`, `(65%)`
       (observed cascade values), 500ms `--ease-site`, 60ms stagger (spec).
  5. `footer.hero-footer` — see section 6.
- **Decoration:** none beyond the portrait.
- **Motion:** hero split (2s), portrait lens, cursor ring, star spin.
- **Responsive:** ≤ 1050: H1 becomes one centered line
  (`display: block; text-align: center`), halves lose `overflow`/
  transforms, no split animation; showreel and hint move to
  `bottom: 12vh`; ≤ 600: portrait `72vw` wide, H1 10vw placed at
  `top: 18vh` above the portrait (spec), showreel ring 64px, hint hidden.

### 6. Hero footer (`.hero-footer`)

- **Purpose:** theme toggles and social links.
- **Box:** `footer.hero-footer` inside `#home` (not a page landmark:
  `role="presentation"` is not used; it is a plain `div` in the build —
  spec — to avoid a second contentinfo), `position: absolute; left: 0;
  right: 0; bottom: 0; display: flex; justify-content: space-between;
  align-items: baseline`.
- **Contents:**
  1. `button.toggle.toggle--red[aria-pressed="false"]` — DM Sans 400
     14px uppercase, color `var(--text)`, `padding: 0 4vw 3vh;
     position: relative; background: none; border: 0`; copy
     `hero.toggleRed`; child `span.toggle__line` — `position: absolute;
     left: 4vw; right: 4vw; bottom: calc(3vh - 8px); height: 3px;
     background: var(--text); transform: translateX(-100%) scaleX(0);
     transform-origin: left; transition: transform var(--dur-underline) var(--ease-site)`.
  2. `ul.socials` — `display: flex; gap: 30px; list-style: none;
     margin: 0; padding: 0 0 3vh` with three `a.socials__link`
     (display 600 18px, lh 1.5, color `--text-muted`, `href="#"`),
     copy `hero.social1`–`hero.social3`; each link has an underline
     `::after` (2px, `--accent-ink`, `scaleX(0)` → 1).
  3. `button.toggle.toggle--nude[aria-pressed="true"]` — same as 1 but
     the line enters from the right (`translateX(100%)`,
     `transform-origin: right`); copy `hero.toggleNude`.
- **States:** pressed toggle → line `translateX(0) scaleX(1)`.
- **Motion:** socials `show` on ready: each link `translateY(100%)` +
  `opacity: 0` → 0 / 1, 500ms ease-out-quad, 200ms stagger.
- **Responsive:** ≤ 1050 toggles hidden, socials centered with
  `padding: 0 12vw 3vh`.

### 7. Services (`#services`)

- **Purpose:** list the disciplines as display type.
- **Box:** `article#services.gems`, `position: relative; height: 100vh;
  min-height: 600px (spec); background: var(--bg-cool);
  display: flex; flex-direction: column; justify-content: center`.
- **Contents:**
  1. `h2.gems__caption` — `position: absolute; top: 2vh; left: 0;
     right: 0; text-align: center;` DM Sans 300 12px uppercase,
     `letter-spacing: 0.1em`, color `--text`; copy `services.caption`.
  2. `div.gems__line` ×3 — `display: flex; flex-wrap: wrap;
     align-items: center; gap: 0 2vw; padding: var(--pad-row-y) var(--pad-section-x);`
     `var(--font-display)` 600, `var(--fs-gems)`, lh 1.11, color
     `--text`. Second row `margin-top: var(--gap-row);
     justify-content: flex-end` (spec: alternate alignment, rows 1 and
     3 left).
     - Row 1: `services.w1` ★ `services.w2`
     - Row 2: `services.w3` (italic, underlined) ★ `services.w4` ★ `services.w5`
     - Row 3: `services.w6` ★ `services.w7`
     - Each word: `span.word[aria-label]` with `span.char` children
       (`aria-hidden`), `display: inline-block; opacity: 0;
       transform: translateX(50px)`.
     - Stars: `svg.star` 48 viewBox at `width: var(--star-size)`,
       `aria-hidden`, `animation: star var(--dur-star) linear infinite`.
     - Italic word: `span.word.word--underline` in `<em>`, with
       `::after` bar `height: var(--line-vw); bottom: 0.08em;
       background: var(--text); transform: translateX(-150%)`.
- **Motion:** `.is-ready` on the article → chars to `opacity 1,
  translateX(0)` with `--stagger-char` 30ms per char (spec), 500ms
  `--ease-site`; underline → `translateX(0)` 700ms after 400ms delay.
- **Responsive:** ≤ 600: each word on its own line (`flex-direction:
  column; align-items: flex-start`), 12vw, stars 30px static
  (`animation: none`), row 2 left-aligned; height auto, padding
  `15vh 6vw`.

### 8. Works (`#work`)

- **Purpose:** two featured case studies.
- **Box:** `section#work.works[aria-labelledby="work-heading"]`,
  `h2#work-heading.visually-hidden` (copy `work.heading`); two
  `article.work` children each `position: relative; height: 100vh;
  min-height: 640px (spec); display: flex; overflow: hidden`.
- **Each `.work`:**
  - `div.work__left` — `flex: 0 0 50%; display: flex;
    flex-direction: column; align-items: center; text-align: center;`
    case 1 bg `--bg-white`, case 2 bg `--bg-linen-fixed` (stays linen even in
    `theme-red`: use the literal `#DBD5C9` via `--bg-linen-fixed`).
    - `div.work__img` — `width: 50%; aspect-ratio: 484 / 536;
      margin: var(--work-img-top) auto 0; overflow: hidden;` inner
      `div.work__img-inner` (`position: absolute; inset: 0;
      transform: scale(1.5)` → animated to 1) with the recipe
      (Substitution plan). `role="img"` + `aria-label` (copy).
    - `h3.work__h3.mobile-anime` — display 600, `var(--fs-work-h3)`,
      lh 0.9, uppercase, margin `4vh 0 1vh`, color `--text`; copy
      `work.N.name`.
    - `p.work__type.mobile-anime` — display 600 20px, lh 1.6,
      color `--text`; copy `work.N.type`.
  - `div.work__right` — `flex: 0 0 50%; position: relative;
    display: flex; align-items: flex-start; justify-content: center;
    padding-top: 20vh;` case 1 bg `--bg-warm`, case 2 bg `--bg-red`.
    - `div.work__text` — `width: 40%; min-width: 260px;` text color
      `--text`:
      - `p.work__title.mobile-anime` — DM Sans 400,
        `var(--fs-work-title)`, lh 1.6; copy `work.N.title`.
      - `ul.work__roles.mobile-anime` — DM Sans 400 14px, lh 1.6,
        list-style none, margin `16px 0`; copy `work.N.roles` (3 items).
      - `p.work__intro.mobile-anime` — DM Sans 400 14px, lh 1.6; copy
        `work.N.intro`.
      - `a.work__link` — DM Sans 400 14px, color `--text`, underline bar
        `::after` 2px (`#191919` case 1, `#FFFFFF` case 2), `href="#"`;
        copy `work.link`.
    - `div.work__strip` — `position: absolute; left: 0; right: 0;
      bottom: 0; height: 30vh; overflow: hidden` with the strip recipe;
      `aria-hidden`.
  - `div.work__letter[aria-hidden="true"]` — `position: absolute;
    left: 50%; top: 50%; transform: translate(-50%, -50%);
    z-index: var(--z-pane-letter);` DM Sans 300 144px uppercase, lh 1,
    color `--text` (case 1) / `#FFFFFF` (case 2, spec), copy
    `work.N.letter`; JS drives `translate3d(-50%, calc(-50% + Ypx), 0)`
    and opacity.
- **Motion:** `.mobile-anime` reveal (translateY 50px → 0, opacity 0 → 1,
  500ms, 80ms stagger in DOM order, spec stagger); image scale 1.5 → 1
  and letter drift linked to scroll (Behavior).
- **Responsive:** ≤ 1050: letters hidden; ≤ 800: panes stack
  (`flex-direction: column`), each `flex: none; min-height: 100vh`
  for the left, `auto` for the right with `padding: 10vh 6vw 34vh`,
  `.work__text` width 100 %; image width 70 %.

### 9. Works link (`#workslink`)

- **Purpose:** send visitors to the full case index.
- **Box:** `div#workslink.workslink`, `height: 50vh; min-height: 320px;
  display: flex; align-items: center; justify-content: center;
  background: var(--bg-base)`.
- **Contents:** `a.workslink__a` (`href="#work"`), display 600,
  `var(--fs-workslink)`, lh 1.1, color `--text`, `position: relative;
  text-decoration: none`; copy `workslink.text`; `::after` bar
  `left: 0; right: 0; bottom: 0; height: var(--line-big);
  background: var(--text); transform: scaleX(0);
  transform-origin: 0 50%; transition: transform var(--dur-reveal) var(--ease-site)`.
  (v1 records a white bar; on linen that reads 1.4:1, so the build uses
  `--text` — spec.)
- **Motion:** `.is-ready` → bar `scaleX(1)`.
- **Responsive:** ≤ 600: 12vw, centered, `text-decoration: underline
  2px` static and `::after` removed.

### 10. Thanks (`#thanks`)

- **Purpose:** one italic credit line.
- **Box:** `article#thanks.thanks`, `height: 50vh; display: flex;
  align-items: center; justify-content: center; padding: 0 6vw;
  background: var(--bg-base)`.
- **Contents:** `p.thanks__p` — display 600 italic,
  `var(--fs-thanks)`, lh 1.1, `text-align: center`,
  `max-width: 40ch (spec)`, color `--text`; copy `thanks.text` with
  `a.thanks__link` (underline 2px, `scaleX(0)` → 1 on ready) around
  the collaborator's name.
- **Responsive:** ≤ 1050: `height: auto; padding: 10vh 6vw 20vh`;
  ≤ 600: `padding: 0 6vw 10vh`.

### 11. Contact (`#contact`)

- **Purpose:** the only call to action.
- **Box:** `article#contact.contact`, `height: 100vh; min-height: 640px;
  background: var(--bg-red); color: var(--text-invert);
  display: flex; flex-direction: column; justify-content: center`.
- **Contents:** four `div.contact__line` rows (`padding:
  var(--pad-contact-row-y) var(--pad-section-x)`; display 600,
  `var(--fs-contact)`, lh 1.1), each with an inner `span.contact__inner`
  that starts `opacity: 0; transform: translateY(100px) scaleY(1.5);
  transform-origin: 50% 100%`:
  1. Smiley SVG (`width: 1.3em`, `aria-hidden`), `animation: smiley`.
  2. `h2.contact__headline` copy `contact.headline` with one `<em>`.
  3. `a.contact__mail` (`href="mailto:hello@studio.example"`), color
     `#191919` (4.67:1), `text-decoration: none`, `::after` bar
     `var(--line-big)` `#191919` `scaleX(0)` → 1; followed by three
     `svg.contact__arrow` (`height: 0.66em; color: #FFFFFF`) each
     starting `translateX(-3vw); opacity: 0`.
  4. `p.contact__tail` copy `contact.tail`.
- **Motion:** `.is-ready` → rows to `opacity 1, translateY(0) scaleY(1)`
  500ms `--ease-site`, rows staggered 100ms (spec); arrows 0 / 200 /
  300ms delays → `translateX(0); opacity: 1`.
- **Responsive:** ≤ 600: 11vw, `padding: 1vh 6vw`, arrows hidden after
  the first.

### 12. Site footer (`#site-footer`)

- **Box:** `footer#site-footer.site-footer`, `display: flex;
  justify-content: center; padding: 50px 0; background: var(--bg-red);`
  (spec: continues the contact red) DM Sans 300 12px uppercase,
  `letter-spacing: 0.1em`, color `#191919` (4.67:1); copy `footer.text`.

### 13. Showreel dialog (`#showreel`)

- **Box:** `dialog#showreel.showreel-dialog[aria-label]`,
  `position: fixed; inset: 0; width: 100%; height: 100%; max-width: none;
  max-height: none; margin: 0; padding: 0; border: 0;
  background: var(--bg-black); z-index: var(--z-dialog)`;
  closed: `opacity: 0; visibility: hidden`.
- **Contents:**
  1. `button.showreel-dialog__close` top-right (`top: 4vh; right: 4vw`),
     44 × 44, close icon 28px in `#FFFFFF`, `aria-label` = `reel.close`.
  2. `div.showreel-dialog__stage` — centered `width: min(80vw, 142vh);
     aspect-ratio: 16 / 9` with the animated stand-in (Substitution plan).
  3. `button.showreel-dialog__toggle[aria-pressed]` — 64px ring + play /
     pause icon, `aria-label` = `reel.pause` / `reel.play`.
- **Motion:** open: opacity 0 → 1 and stage `scale(0.5)` → 1, 500ms
  ease-out-quad; close: 200ms ease-in-quad back to 0.5.

### DOM skeleton

```html
<body class="theme-nude">
  <a class="skip-link" href="#main"></a>
  <div id="loader" class="loader" aria-hidden="true">
    <svg class="loader__dot loader__dot--red" viewBox="0 0 40 40"></svg>
    <svg class="loader__dot loader__dot--pink" viewBox="0 0 40 40"></svg>
    <span class="loader__greet"></span>
  </div>
  <div id="cursor" class="cursor" aria-hidden="true"><svg class="cursor__ring"></svg><span class="cursor__icon"></span></div>
  <nav id="site-nav" class="site-nav" aria-label="Primary">
    <a class="site-nav__home" href="#home" aria-label=""><svg aria-hidden="true"></svg></a>
    <ul class="site-nav__links">
      <li><a class="site-nav__link" href="#work"><span class="site-nav__text"></span><span class="site-nav__label"></span></a></li>
      <li><a class="site-nav__link" href="#thanks"><span class="site-nav__text"></span><span class="site-nav__label"></span></a></li>
      <li><a class="site-nav__link" href="#contact"><span class="site-nav__text"></span><span class="site-nav__label"></span></a></li>
    </ul>
    <span class="site-nav__spacer"></span>
  </nav>
  <button id="menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu"></button>
  <div id="mobile-menu" class="mobile-menu" hidden>
    <button class="mobile-menu__close" aria-label=""></button>
    <ul class="mobile-menu__list"><li><a></a></li><li><a></a></li><li><a></a></li></ul>
  </div>
  <main id="main" tabindex="-1">
    <article id="home" class="home">
      <div class="portrait" role="img" aria-label="">
        <div class="portrait__base" aria-hidden="true"></div>
        <div class="portrait__front" aria-hidden="true"></div>
      </div>
      <h1 class="home-title" aria-label="">
        <span class="home-title__half home-title__half--left" aria-hidden="true"><span></span></span>
        <span class="home-title__half home-title__half--right" aria-hidden="true"><span></span></span>
      </h1>
      <button class="showreel" aria-haspopup="dialog" aria-controls="showreel"><svg class="showreel__ring"></svg><span class="showreel__label"></span></button>
      <div class="hint">
        <button class="hint__btn" aria-expanded="false" aria-controls="hint-list"><svg class="star"></svg><span class="hint__text"></span></button>
        <ul id="hint-list" class="hint__list"><li></li><li></li><li></li></ul>
      </div>
      <div class="hero-footer">
        <button class="toggle toggle--red" aria-pressed="false"><span class="toggle__line"></span></button>
        <ul class="socials"><li><a class="socials__link" href="#"></a></li><li><a class="socials__link" href="#"></a></li><li><a class="socials__link" href="#"></a></li></ul>
        <button class="toggle toggle--nude" aria-pressed="true"><span class="toggle__line"></span></button>
      </div>
    </article>
    <article id="services" class="gems" aria-labelledby="services-caption">
      <h2 id="services-caption" class="gems__caption"></h2>
      <div class="gems__line"><span class="word"></span><svg class="star"></svg><span class="word"></span></div>
      <div class="gems__line gems__line--offset"><em><span class="word word--underline"></span></em><svg class="star"></svg><span class="word"></span><svg class="star"></svg><span class="word"></span></div>
      <div class="gems__line"><span class="word"></span><svg class="star"></svg><span class="word"></span></div>
    </article>
    <section id="work" class="works" aria-labelledby="work-heading">
      <h2 id="work-heading" class="visually-hidden"></h2>
      <article class="work work--1">
        <div class="work__left"><div class="work__img" role="img" aria-label=""><div class="work__img-inner"></div></div><h3 class="work__h3 mobile-anime"></h3><p class="work__type mobile-anime"></p></div>
        <div class="work__right"><div class="work__text"><p class="work__title mobile-anime"></p><ul class="work__roles mobile-anime"><li></li><li></li><li></li></ul><p class="work__intro mobile-anime"></p><a class="work__link" href="#"></a></div><div class="work__strip" aria-hidden="true"></div></div>
        <div class="work__letter" aria-hidden="true"></div>
      </article>
      <article class="work work--2"><!-- same structure --></article>
    </section>
    <div id="workslink" class="workslink"><a class="workslink__a" href="#work"></a></div>
    <article id="thanks" class="thanks"><p class="thanks__p"><a class="thanks__link" href="#"></a></p></article>
    <article id="contact" class="contact" aria-labelledby="contact-headline">
      <div class="contact__line"><span class="contact__inner"><svg class="smiley" aria-hidden="true"></svg></span></div>
      <div class="contact__line"><span class="contact__inner"><h2 id="contact-headline" class="contact__headline"><em></em></h2></span></div>
      <div class="contact__line"><span class="contact__inner"><a class="contact__mail" href="mailto:hello@studio.example"></a><svg class="contact__arrow"></svg><svg class="contact__arrow"></svg><svg class="contact__arrow"></svg></span></div>
      <div class="contact__line"><span class="contact__inner"><p class="contact__tail"></p></span></div>
    </article>
  </main>
  <footer id="site-footer" class="site-footer"><p></p></footer>
  <dialog id="showreel" class="showreel-dialog" aria-label="">
    <button class="showreel-dialog__close" aria-label=""></button>
    <div class="showreel-dialog__stage"></div>
    <button class="showreel-dialog__toggle" aria-pressed="true" aria-label=""></button>
  </dialog>
  <script src="../../js/zhenyary/script.js" defer></script>
</body>
```

---

## Components

### Nav link (`a.site-nav__link`)

- **Anatomy:** `a > span.site-nav__text + span.site-nav__label`.
- **Sizes:** text `var(--fs-nav)`; label 12px; label margin-top 6px.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#191919` | none | none | — |
| Hover (fine pointer) | none | `#A82A00` (`#FFFFFF` in `.is-red`) | none | label `letter-spacing: 0.07vw` | color 300ms `--ease-nav`; label 400ms `--ease-site` after 200ms delay |
| Focus-visible | none | as hover | `outline: 2px solid currentColor; outline-offset: 6px` | none | none |
| Active / pressed | none | `#191919` | none | none | color 200ms `--ease-nav-leave` |
| Current (`aria-current="true"`) | none | `#A82A00` (`#FFFFFF` in `.is-red`) | none | none | — |

### Toggle button (`button.toggle`)

- **Anatomy:** `button > text + span.toggle__line`.
- **Sizes:** 14px uppercase DM Sans; padding `0 4vw 3vh`; line 3px tall.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (not pressed) | none | `--text` | none | line `translateX(∓100%) scaleX(0)` | — |
| Hover | none | `--text` | none | line `translateX(0) scaleX(0.4)` (spec) | 700ms `--ease-site` |
| Focus-visible | none | `--text` | `outline: 2px solid var(--text); outline-offset: 4px` | as hover | none |
| Active | none | `--text` | none | line `scaleX(1)` | 700ms |
| Pressed (`aria-pressed="true"`) | none | `--text` | none | line `translateX(0) scaleX(1)` | 700ms `--ease-site` |

### Social link (`a.socials__link`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#5E5B55` (`#191919` in `theme-red`) | none | underline `scaleX(0)` | — |
| Hover | none | `#A82A00` (`#FFFFFF` in `theme-red`) | none | underline `scaleX(1)` | color 300ms `--ease-social`; underline 500ms `--ease-site` |
| Focus-visible | none | as hover | `outline: 2px solid currentColor; outline-offset: 4px` | as hover | none |
| Active | none | `#191919` | none | none | — |
| Disabled | n/a | | | | |

### Showreel trigger (`button.showreel`)

- **Anatomy:** ring SVG (100px; 64px ≤ 600) + label.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#191919` | ring stroke `#191919` 2px | ring `scale(1)` | — |
| Hover | none | `#191919` | ring stroke `#F93700` | ring `scale(1.1)` | 500ms `--ease-site` |
| Focus-visible | none | `#191919` | `outline: 2px solid #191919; outline-offset: 6px` | as hover | none |
| Active | none | `#191919` | ring `#F93700` | ring `scale(0.95)` | 200ms |
| Disabled | n/a | | | | |

### Hint toggle (`button.hint__btn`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (closed) | none | `#191919` | none | star spins (`star`) | — |
| Hover | none | `#191919` | none | star `scale(1.15)` added via wrapper | 300ms |
| Focus-visible | none | `#191919` | `outline: 2px solid #191919; outline-offset: 4px` | none | none |
| Active | none | `#191919` | none | none | — |
| Open (`aria-expanded="true"`) | none | `#191919` | none | list items at `translateY(27% / 44% / 65%)`, opacity 1 | 500ms `--ease-site` |

### Case link and works link (underlined text links)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#191919` | bar `scaleX(1)` (case link) / `scaleX(0)` before ready (works link) | none | — |
| Hover | none | `#191919` | bar animates `link` keyframes (1 → 0 → 1) once | none | 600ms (spec) |
| Focus-visible | none | `#191919` | `outline: 2px solid #191919; outline-offset: 6px` | none | none |
| Active | none | `#191919` | bar `scaleX(0.6)` | none | 200ms |
| Disabled | n/a | | | | |

### Contact mail link (`a.contact__mail`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#191919` | bar `#191919` `scaleX(1)` after ready | none | — |
| Hover | none | `#FFFFFF` | bar `#FFFFFF` | arrows `translateX(1vw)` each | 500ms `--ease-site` |
| Focus-visible | none | `#191919` | `outline: 3px solid #FFFFFF; outline-offset: 6px` | none | none |
| Active | none | `#FFFFFF` | none | none | — |
| Disabled | n/a | | | | |

### Menu toggle and close (phone)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#191919` | none | none | — |
| Hover | none | `#A82A00` | none | none | 300ms |
| Focus-visible | none | `#191919` | `outline: 2px solid #191919; outline-offset: 4px` | none | none |
| Active | none | `#191919` | none | `scale(0.96)` | 100ms |
| Expanded | none | `#191919` | none | toggle hidden behind overlay | — |

### Custom cursor (`#cursor`)

- Ring SVG + icon slot; hidden by default; `.is-visible` within targets
  (`.portrait`, `.showreel`, `.showreel-dialog__stage`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden | none | — | ring `#FFFFFF` 2px | `scale(0.5)`, opacity 0 | 200ms `--ease-in-quad` |
| Visible | none | — | ring `#FFFFFF` (`mix-blend-mode: difference`, spec) | `scale(1)`, opacity 1 | 500ms `--ease-out-quad` |
| Over dialog stage | none | icon play/pause | ring `#FFFFFF` | `scale(1)` | — |
| Focus-visible | n/a (not focusable) | | | | |
| Pressed | none | — | ring | `scale(0.9)` | 100ms |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Nuxt 2 | 2.x | `data-n-head`, `window.$nuxt`, `__NUXT__.state`, `NuxtLink` | SSR framework, routing, page transitions |
| Vue | 2.x runtime | `vue.runtime` chunks | components |
| Vuex | 3.x | `Vuex.Store`, `registerModule` | `datas` module |
| vue-router | 3.x | `NuxtLink` | routes |
| vue-meta | 2.x | `data-hid` attributes | head metadata |
| GSAP | 2.x | call signature `translateY:"100%", opacity:0, duration:500, easing:"easeOutQuad"`, `stagger(200, …)` in the socials component | social show/hide, reveals |
| Workbox | 4.x / 5.x | `/sw.js` registration with `scope: "/"` | offline cache |
| Custom scroll controller | in-house | `lerp(ease, scrollTop, .07)`, `lerp(easeSlow, scrollTop, .05)` | interpolated scroll; parallax |
| Custom cursor controller | in-house | three eased followers at `/10`, `/6`, `/20` of the delta | cursor ring |
| Image mixin | in-house | `getSrcSet` → `@mx / @.5x / @1x` + WebP test | responsive images |
| Google Analytics / gtag, vue-gtag | analytics.js, GA4 | script tags | analytics only |
| Cloudflare Web Analytics, email-decode | — | `beacon.min.js`, `email-decode.min.js` | analytics; email obfuscation |
| Three.js / Lottie | — | absent | none (a `<canvas>` exists but its source was not extracted) |

**Build allowances:** none. The sample MUST NOT load GSAP, Vue, Nuxt or
any CDN script; every behavior below is vanilla JS in one IIFE using
`requestAnimationFrame`, `IntersectionObserver` and CSS transitions. If
`script.js` fails or is blocked, `html` keeps `no-js`: CSS then hides the
loader, shows every reveal in its final state, shows the hero halves at
`translateX(0)`, and leaves the hint list visible — the page stays
complete and readable with no errors.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `star` | `homepage.html:13` (`.star`) | 6s (spec; not observed) | `linear` | infinite on every star |
| `smiley` | `homepage.html:13` (`.smiley`) | 2.4s (spec) | `steps(1, end)` (v1: discrete steps) | infinite on the contact smiley |
| `link` | `homepage.html:13` (`.link.blur-sml:after`) | 600ms (spec) | `--ease-site` | once on hover of case links |
| `blur` | `homepage.html:13` (`.inner-blur`) | 900ms (spec) | `steps(3)` | hover flash on one services word; build: on `services.w2` hover |
| `turn-95182130` | `homepage.html:21` | 8s / 4s fast | `linear` | orientation hint; NOT used in the build |
| `loader-fade` | (spec) | 500ms | `--ease-site` | loader exit |

```css
/* observed values: 0 → 0.5turn with scale 1.2 → 1turn back to 1 */
@keyframes star {
  0%   { transform: rotate(0turn) scale(1); }
  50%  { transform: rotate(0.5turn) scale(1.2); }
  100% { transform: rotate(1turn) scale(1); }
}

/* observed angles: -15° → +25° → +45° → +55° → +25° */
@keyframes smiley {
  0%   { transform: rotate(-15deg); }
  25%  { transform: rotate(25deg); }
  50%  { transform: rotate(45deg); }
  75%  { transform: rotate(55deg); }
  100% { transform: rotate(25deg); }
}

/* observed: underline scaleX 1 → 0 → 1 */
@keyframes link {
  0%   { transform: scaleX(1); transform-origin: 100% 50%; }
  50%  { transform: scaleX(0); transform-origin: 100% 50%; }
  50.1% { transform: scaleX(0); transform-origin: 0 50%; }
  100% { transform: scaleX(1); transform-origin: 0 50%; }
}

/* observed offsets (-10%, 7%), (7%, -3%), (-3%, 7%) */
@keyframes blur {
  0%   { transform: translate(-10%, 7%); }
  33%  { transform: translate(7%, -3%); }
  66%  { transform: translate(-3%, 7%); }
  100% { transform: translate(0, 0); }
}

/* (spec) */
@keyframes loader-fade {
  to { opacity: 0; visibility: hidden; }
}
```

Usage: `.star { transform-origin: 50% 50%; animation: star var(--dur-star) linear infinite; }`,
`.smiley { transform-origin: 50% 50%; animation: smiley var(--dur-smiley) steps(1, end) infinite; }`,
`.work__link:hover::after { animation: link 600ms var(--ease-site) 1; }`,
`.word--flash:hover .char { animation: blur 900ms steps(3) 1; }`.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla (orig. custom) | `loader-in` | `DOMContentLoaded` + fonts ready (max 1500ms) | dots slide, greeting shows, veil fades |
| vanilla (orig. CSS class) | `hero-split` | `html.is-ready` | 2s halves slide outward |
| vanilla (orig. GSAP) | `socials-show` | `html.is-ready` | 500ms ease-out-quad, 200ms stagger |
| vanilla (orig. CSS class) | `gems-chars` | IO on `#services` | per-char, 30ms stagger (spec) |
| vanilla (orig. JS) | `mobile-anime` | IO on each `.work` | 500ms, 80ms stagger (spec) |
| vanilla (orig. RAF) | `scroll-parallax` | rAF while `#work` is in view | lerp 0.07 / 0.05 |
| vanilla (orig. RAF) | `cursor-follow` | `pointermove` | lerp 0.1 / 0.16 / 0.05 |
| vanilla (orig. CSS class) | `workslink-bar`, `contact-lines` | IO | 500ms |

Timelines:

**`loader-in`** (all `transform` unless stated; easing `--ease-site`):

| Start ms | Dur ms | Selector | Property from → to | Notes |
| --- | --- | --- | --- | --- |
| 0 | 900 | `.loader__dot--red` | `translate(-120vw,-50%)` → `translate(62.5vw,-50%)` | 900/1440 of the observed target (spec mapping) |
| 120 | 900 | `.loader__dot--pink` | `translate(-120vw,-50%)` → `translate(25.7vw,-50%)` | 370/1440 (spec mapping) |
| 600 | 400 | `.loader__greet` | opacity `0 → 1`, `translate(-50%,-40%)` → `translate(-50%,-50%)` | |
| 1500 | 500 | `#loader` | opacity `1 → 0` (`loader-fade`) | then `display: none` |
| 1600 | — | `html` | add `is-ready` | starts hero split + socials |

**`hero-split`**: 0ms, 2000ms, `.home-title__half--left > span`
`translateX(100%) → 0`; same start, `.home-title__half--right > span`
`translateX(-100%) → 0`; easing `--ease-site`; no stagger.

**`socials-show`**: start 400ms after `is-ready`; each `.socials__link`
`translateY(100%) → 0`, opacity `0 → 1`, 500ms `--ease-out-quad`,
stagger 200ms (link 1 at 400, 2 at 600, 3 at 800).

**`gems-chars`**: on `#services.is-ready`; every `.char` in DOM order,
`translateX(50px) → 0`, opacity `0 → 1`, 500ms `--ease-site`,
`transition-delay = index × 30ms` (capped at 900ms); underline of the
italic word starts at 400ms, 700ms.

**`mobile-anime`**: on `.work.is-ready`; `.mobile-anime` elements in
DOM order, `translateY(50px) → 0`, opacity `0 → 1`, 500ms,
`transition-delay = i × 80ms`.

**`contact-lines`**: on `#contact.is-ready`; rows 1–4 at 0 / 100 / 200 /
300ms, `translateY(100px) scaleY(1.5) → none`, opacity `0 → 1`, 500ms;
arrows at row-3 start + 0 / 200 / 300ms, `translateX(-3vw) → 0`.

### Page transitions

N/A — one-page sample. The original uses Nuxt's `page` transition
(`mode: "out-in"`, opacity crossfade, 500ms) between routes; all build
links are in-page anchors and use native jumps (no smooth scrolling
under reduced motion; `scroll-behavior: smooth` otherwise, spec).

---

## Behavior & State

### Loader

- **Elements:** `#loader`, `.loader__dot--red`, `.loader__dot--pink`,
  `.loader__greet`, `html`.
- **State:** `html.is-loading` (set in the first script line),
  `html.is-ready` after the loader.
- **Events:** `DOMContentLoaded` → wait for `document.fonts.ready` or
  1500ms, whichever first → play `loader-in` by adding
  `#loader.is-playing` (CSS transitions carry the timeline) → after
  1500ms add `.is-done` → `transitionend` (or 600ms timeout) → `hidden`.
- **Pseudo-code:**
  1. `var ready = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(1500)]);`
  2. `ready.then(function () { loader.classList.add("is-playing"); return wait(reduce ? 0 : 1500); })`
  3. `.then(function () { loader.classList.add("is-done"); html.classList.add("is-ready"); html.classList.remove("is-loading"); return wait(reduce ? 0 : 600); })`
  4. `.then(function () { loader.hidden = true; });`
- **Edge cases:** reduced motion → skip straight to step 3 with 0ms;
  no-JS → CSS `.no-js .loader { display: none }`; never block scroll
  longer than 2.2s.

### Hero split and portrait lens

- **Elements:** `.home-title__half > span`, `.portrait`, `.portrait__front`.
- **State:** CSS vars `--lx`, `--ly` (percent), `--lr` (lens radius,
  0 % or 18 %).
- **Events:** `pointerenter` on `.portrait` → `--lr: 18%`;
  `pointermove` → target x/y in percent; rAF lerps current toward
  target by 0.1; `pointerleave` → `--lr: 0%`.
- **Pseudo-code:** `front.style.clipPath = "circle(" + r + "% at " + x + "% " + y + "%)"` each frame while active; stop the loop 300ms after leave.
- **Edge cases:** touch / coarse pointer → no lens; front plate hidden.
  ≤ 1050 → no split, no lens. Reduced motion → lens jumps without lerp.

### Custom cursor

- **Elements:** `#cursor`, targets `.portrait`, `.showreel`,
  `.showreel-dialog__stage`.
- **State:** `pointer {x, y}`, `fast {x, y}` (lerp 0.10), `mid` (0.16),
  `slow` (0.05); `.is-visible` on `#cursor`; icon `play` / `pause`.
- **Events:** `pointermove` on window → update `pointer` (first move
  snaps all three); `pointerenter` / `pointerleave` on targets → toggle
  `.is-visible`; rAF → `cursor.style.transform = translate3d(fast.x, fast.y, 0)`.
  (The ring uses `fast`; the icon slot uses `mid`; `slow` drives the
  portrait's `translate` of ±1.5 % — spec.)
- **Edge cases:** only when `matchMedia("(hover: hover) and (pointer: fine)")`
  matches and width > 1050; the OS cursor is never hidden
  (`cursor: none` MUST NOT be used); reduced motion → ring snaps to
  the pointer without lerp.

### Hint list

- **Elements:** `.hint__btn`, `#hint-list`.
- **State:** `aria-expanded` on the button; `.is-open` on `.hint`.
- **Events:** `click` → toggle; `Escape` while focus inside `.hint` →
  close and keep focus on the button.
- **Edge cases:** no-JS → list visible (`.no-js .hint__list { opacity: 1 }`).

### Theme toggles

- **Elements:** `.toggle--red`, `.toggle--nude`, `body`.
- **State:** `body.theme-nude` (default) / `body.theme-red`;
  `aria-pressed` mirrors; persisted in `sessionStorage.zyTheme` (spec).
- **Events:** `click` on a toggle → set the class, flip both
  `aria-pressed`, update `meta[name=theme-color]` (`#DBD5C9` / `#F93700`).
- **Edge cases:** storage errors caught; hidden ≤ 1050 (theme stays as set).

### Section reveals

- **Elements:** `#services`, each `.work`, `#workslink`, `#thanks`,
  `#contact`.
- **State:** `.is-ready` added once per element.
- **Events:** `IntersectionObserver({ threshold: 0.25, rootMargin: "0px 0px -10% 0px" })`;
  on intersect → add `.is-ready`, unobserve.
- **Pseudo-code:** before observing `#services`, split each `.word`'s
  text into `span.char` (`aria-hidden`) and set `style.transitionDelay`.
- **Edge cases:** no `IntersectionObserver` → add `.is-ready` to all
  immediately; reduced motion → CSS sets every reveal's final state
  with `transition: none`.

### Scroll parallax (works)

- **Elements:** `.work`, `.work__img-inner`, `.work__letter`.
- **State:** `target = scrollY`, `ease` (lerp 0.07), `easeSlow` (0.05);
  `active` while `#work` intersects.
- **Events:** `scroll` (passive) → `target = scrollY`; rAF loop while
  active.
- **Pseudo-code:** for each `.work`: `rect = work.getBoundingClientRect()`
  (cached on resize as `top = rect.top + scrollY`, `h`);
  `p = clamp((ease + innerHeight - top) / (innerHeight + h), 0, 1)`;
  image `scale = 1.5 - 0.5 × clamp(p × 1.8, 0, 1)`;
  letter `y = (0.5 - pSlow) × 40vh` with `pSlow` from `easeSlow`;
  letter `opacity = 1 - |p - 0.5| × 2`.
- **Edge cases:** ≤ 1050 or reduced motion → no loop; images at
  `scale(1)`, letters hidden (≤ 1050) or static centered.

### Nav color swap

- **Elements:** `#site-nav`, `.work--2 .work__right`, `#contact`.
- **State:** `#site-nav.is-red`.
- **Events:** IO with `rootMargin: "0px 0px -90% 0px"` (top 10 % band)
  on the red grounds → toggle `.is-red` while any intersects.

### Showreel dialog

- **Elements:** `.showreel`, `#showreel`, close and toggle buttons.
- **State:** `dialog.open`; `.is-playing` on the stage; `lastFocus`.
- **Events:** trigger `click` → `lastFocus = document.activeElement;
  dialog.showModal()`; focus the close button; `Escape` (native
  `cancel`) or close `click` → `dialog.close()` → focus `lastFocus`;
  toggle `click` → flip `.is-playing` and `aria-pressed`, swap label.
- **Edge cases:** if `showModal` is missing, set `open` attribute and
  trap Tab manually between the two buttons; reduced motion → stage
  animation paused by default.

### Phone menu

- **Elements:** `#menu-toggle`, `#mobile-menu`, its close button and links.
- **State:** `aria-expanded`; `hidden` on the overlay; `body.menu-open`
  (`overflow: hidden`).
- **Events:** toggle `click` → open (remove `hidden`, focus first link);
  close `click`, `Escape`, or any link `click` → close and return focus
  to the toggle; Tab / Shift+Tab cycle within the overlay.
- **Edge cases:** resizing above 600px while open → close.

---

## Assets

### 3D models

N/A — none in the dump.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| GT Walsheim | 300, 400 | woff2 | `/_nuxt/fonts/GTWalsheimLight.5f8480c.woff2`, `GTWalsheimRegular.c4f8cd1.woff2` | yes |
| Schnyder L | 600, 600 italic | woff2 | `/_nuxt/fonts/SchnyderL-Demi.90f5133.woff2`, `SchnyderL-DemiItalic.efce77f.woff2` | yes |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `playwright/images/zhenya-bg__d4f8c91d.webp` | WebP | 1070×1184 | 13 KB | `/images/home/zhenya-bg.webp` | hero portrait, B&W base |
| `playwright/images/zhenya-front__1ae58ed4.webp` | WebP | 1070×1184 | 41 KB | `/images/home/zhenya-front.webp` | hero portrait, color front |
| `playwright/images/0__be8d9acc.webp` … `10__878344da.webp` | WebP ×11 | 1070×1184 | 9–32 KB | `/images/home/0.webp` … `10.webp` | hover-swap variants |
| `playwright/images/cure-home-1__bf29e607.webp` | WebP | 484×536 | 39 KB | `/images/cure/cure-home-1.webp` | case 1 left image |
| `playwright/images/cure-home-2__95620227.webp` | WebP | 960×377 | 50 KB | `/images/cure/cure-home-2.webp` | case 1 right strip |
| `playwright/images/rafal-bojar-home-1__03aa22c0.webp` | WebP | 484×536 | 29 KB | `/images/rafal-bojar/rafal-bojar-home-1.webp` | case 2 left image |
| `playwright/images/rafal-bojar-home-2__eae5442f.webp` | WebP | 960×377 | 28 KB | `/images/rafal-bojar/rafal-bojar-home-2.webp` | case 2 right strip |
| `playwright/images/icon_64x64__4d76bb87.png` | PNG | 64×64 | 2 KB | `/_nuxt/icons/icon_64x64.783cc7.png` | favicon |
| `playwright/images/icon_512x512__059f11cc.png` | PNG | 512×512 | 22 KB | `/_nuxt/icons/icon_512x512.783cc7.png` | touch icon |

### SVGs & icons

All inline (no `svgs/` folder): 2 loader dots, close, play, pause,
100px cursor ring, 8-point star (spins), smiley (rocks), 132 × 89 arrow
(×3), 230 × 230 orientation-hint icon, 20 × 21 home mark.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| — | mp4 (not captured) | showreel and case videos are referenced in data JSON and streamed from the production host on demand; none on first paint |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Hero portrait, B&W base (1070×1184) | `.portrait__base` CSS composition | `background: radial-gradient(ellipse 34% 30% at 50% 36%, #6E6961 0 60%, transparent 61%), radial-gradient(ellipse 60% 34% at 50% 100%, #1E1D1B 0 70%, transparent 71%), linear-gradient(90deg, transparent 43%, #1E1D1B 43% 57%, transparent 57%) 0 62% / 100% 16% no-repeat, linear-gradient(160deg, #E9E4DA 0%, #B9B2A6 55%, #6E6961 100%);` (head ellipse, shoulders, neck, backdrop) + `filter: grayscale(1) contrast(1.05)`; plus a grain layer `::after` with an inline SVG `feTurbulence` (`baseFrequency 0.85`, opacity 0.12) |
| Hero portrait, color front | `.portrait__front` | same geometry with colors `#8A5A3B` (head), `#191919` (shoulders), `#191919` (neck), backdrop `linear-gradient(160deg, #DED5C4, #DBD5C9)`; shown only through the lens clip |
| 11 hover-swap variants | not built | replaced by the lens reveal (spec simplification) |
| Case 1 left image (484×536) | `.work--1 .work__img-inner` | `background: linear-gradient(180deg, #F2F2F2 0 62%, #DED5C4 62% 100%); ` + child `::before` circle `width: 46%; aspect-ratio: 1; border-radius: 50%; background: #191919; position: absolute; left: 27%; top: 22%` |
| Case 1 right strip (960×377) | `.work--1 .work__strip` | `background: repeating-linear-gradient(90deg, #191919 0 2px, transparent 2px 48px), #E9E4DA;` |
| Case 2 left image (484×536) | `.work--2 .work__img-inner` | `background: linear-gradient(135deg, #F93700 0 48%, #191919 48% 52%, #F9DDDD 52% 100%);` |
| Case 2 right strip (960×377) | `.work--2 .work__strip` | `background: repeating-linear-gradient(0deg, rgba(25,25,25,0.85) 0 3px, transparent 3px 22px), #F9DDDD;` |
| Showreel video | `.showreel-dialog__stage` animated gradient | `background: linear-gradient(120deg, #191919, #F93700, #DBD5C9, #191919); background-size: 300% 300%; animation: reel-pan 8s linear infinite;` with `@keyframes reel-pan { to { background-position: 300% 0; } }` (spec); paused when `.is-playing` is absent |
| Home mark (logo) | crossed-strokes SVG | Iconography table; never trace the original mark |
| Name wordmark | text | the fictional name in the H1 and `<title>`; the studio handle `zhenyary` appears only in `<title>` as plain text |
| Favicon | data URI | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%23DBD5C9'/%3E%3Cpolygon points='24,4 27,18 40,10 31,21 44,24 31,27 40,38 27,30 24,44 21,30 8,38 17,27 4,24 17,21 8,10 21,18' fill='%23F93700'/%3E%3C/svg%3E` |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- **One easing.** `--ease-site` on every transition unless this file names
  another (`--ease-nav`, `--ease-social`, `--ease-out-quad`, `--ease-in-quad`).
- **Durations.** 200ms (press, dialog leave), 300ms (color), 400ms
  (label tracking), 500ms (reveals, dialog enter), 700ms (underline
  slides), 900ms (loader dots), 2000ms (hero split), 6s / 2.4s ambient
  loops.
- **Editorial motion.** Reveals are per character / per line, travel
  50–100px, and never bounce.

### Specific behaviors

- **Nav link hover:** color to `#A82A00` in 300ms (`--ease-nav`); label
  tracking `0 → 0.07vw` in 400ms after 200ms.
- **Toggle:** underline slides from its side, 700ms.
- **Social hover:** color 300ms (`--ease-social`), underline 500ms.
- **Showreel hover:** ring `scale(1.1)`, stroke to red, 500ms.
- **Services:** chars `translateX(50px) → 0`; stars spin 6s; the
  underlined italic word's bar slides from `-150%`.
- **Works:** image `scale(1.5) → 1` and letter drift tied to lerped
  scroll (desktop only).
- **Works link:** bar `scaleX(0) → 1` from the left, 500ms.
- **Contact:** rows rise and un-stretch (`scaleY(1.5) → 1`); arrows
  slide in at 0 / 200 / 300ms; smiley rocks in steps.
- **Cursor:** ring follows with lerp 0.1, appears at 500ms, hides at 200ms.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .loader { display: none; }
  .home-title__half > span, .char, .mobile-anime, .contact__inner, .contact__arrow, .socials__link { transform: none !important; opacity: 1 !important; transition: none !important; }
  .star, .smiley, .showreel-dialog__stage { animation: none !important; }
  .workslink__a::after, .word--underline::after, .thanks__link::after { transform: none !important; transition: none !important; }
  .work__img-inner { transform: none !important; }
  .work__letter { display: none; }
  html { scroll-behavior: auto; }
}
```

JS reads `matchMedia("(prefers-reduced-motion: reduce)")` once at start
and on `change`: skips the loader timeline, does not start the parallax
loop or cursor lerp, and adds `.is-ready` everywhere at once.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default (≥ 1051px) | 4vw nav / 6vw sections | 2 panes per case | full motion, cursor, parallax, split hero |
| Tablet-l | `(max-width: 1050px)` | 4vw / 6vw | 2 panes | hero H1 10vw one line, no split; letters hidden; toggles hidden; socials centered; thanks 6vw auto height; no cursor; no parallax |
| Tablet | `(max-width: 800px)` | 6vw | 1 (panes stacked) | case panes stack; loader greeting 50px; work text full width |
| Phone | `(max-width: 600px)` | 6vw | 1 | nav replaced by menu; portrait 72vw; services words stacked 12vw; stars 30px static; works link 12vw static underline; contact 11vw; hint hidden |

Per section:

- **Nav:** visible > 600; ≤ 600 `display: none`, menu button shown.
- **Hero:** halves → single centered line ≤ 1050; ≤ 600 title at
  `top: 18vh`, portrait centered lower (`top: 58%`), showreel ring 64px
  at `bottom: 14vh; left: 6vw`, label 16px.
- **Services:** row wrap; ≤ 600 one word per line, `height: auto`.
- **Works:** ≤ 800 stacked panes; images 70 % width; strips `height: 24vh`.
- **Works link / thanks / contact:** sizes per tokens; centered.
- **320px:** hero H1 at 10vw = 32px (min 36px clamp → 36px; the longest
  half, 7 characters, fits within 50 % = 160px at ≈ 0.55em/char → 139px);
  services words at 12vw = 38.4px, longest word ≤ 12 characters
  (≈ 250px) fits in 320 − 2 × 19.2px; nothing may overflow:
  `document.documentElement.scrollWidth === 320`. Sections use `100%`
  not `100vw`.
- **Touch:** no cursor ring, no lens, no hover-only content; every hover
  effect has a static or `:active` equivalent; tap targets ≥ 44px.

---

## Content & Voice

- **Tone:** first person, short, confident; craft vocabulary (art
  direction, identity, motion) without buzzwords.
- **Sentence length:** display lines 1–6 words; case intros 20–35
  words; captions 2–4 words.
- **Capitalization:** sentence case for display lines and links;
  uppercase for captions, toggles and nav labels (via CSS
  `text-transform`, typed in sentence case in HTML).
- **Punctuation:** curly apostrophes (’); a trailing `+` on the case
  link; exclamation allowed once (contact headline).
- **CTA vocabulary:** play the reel, see the full case, see all work,
  write an email. No "hire me", no forms.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `a11y.skip` | `.skip-link` | Skip to content | 15 |
| `loader.greet` | `.loader__greet` | Hello. | 6 |
| `nav.home` | home mark `aria-label` | Back to the top | 15 |
| `nav.work` / `nav.workLabel` | link 1 | Work / selected cases | 4 / 14 |
| `nav.about` / `nav.aboutLabel` | link 2 | About / the studio | 5 / 10 |
| `nav.contact` / `nav.contactLabel` | link 3 | Contact / say hello | 7 / 9 |
| `menu.open` / `menu.close` | phone menu | Menu / Close menu | 4 / 10 |
| `hero.nameFirst` | left half | Dara | 4 |
| `hero.nameLast` | right half | Kovalyk | 7 |
| `hero.portraitAlt` | `.portrait` `aria-label` | Black-and-white portrait illustration | 37 |
| `hero.showreel` | `.showreel__label` | Watch the reel | 14 |
| `hero.hint` | `.hint__text` | Tap the star | 12 |
| `hero.hint1`–`hint3` | hint list | Art direction · Interface design · Identity | 13 / 16 / 8 |
| `hero.toggleRed` | toggle left | Go red | 6 |
| `hero.toggleNude` | toggle right | Go linen | 8 |
| `hero.social1`–`social3` | socials | Shots · Folio · Notes | 5 / 5 / 5 |
| `services.caption` | `.gems__caption` | What I do | 9 |
| `services.w1` | row 1 | Art direction | 13 |
| `services.w2` | row 1 (flash word) | Interfaces | 10 |
| `services.w3` | row 2 (italic, underlined) | Identity | 8 |
| `services.w4` | row 2 | Web & apps | 10 |
| `services.w5` | row 2 | Motion | 6 |
| `services.w6` | row 3 | Type systems | 12 |
| `services.w7` | row 3 | Editorial | 9 |
| `work.heading` | hidden H2 | Selected work | 13 |
| `work.1.name` | case 1 H3 | Halden | 6 |
| `work.1.type` | case 1 type | Sleep app, 2025 | 15 |
| `work.1.title` | case 1 title | A quiet product for loud evenings. | 34 |
| `work.1.roles` | case 1 roles | Art direction · Product design · Motion | 3 items |
| `work.1.intro` | case 1 intro | A slow, low-light interface for winding down, built on one serif, two greys and transitions that take their time. | 113 |
| `work.1.letter` | case 1 letter | H | 1 |
| `work.2.name` | case 2 H3 | Ostrava Ink | 11 |
| `work.2.type` | case 2 type | Print studio, 2024 | 18 |
| `work.2.title` | case 2 title | An identity printed in one hot color. | 37 |
| `work.2.roles` | case 2 roles | Identity · Typography · Web | 3 items |
| `work.2.intro` | case 2 intro | A one-ink identity for a riso print shop: bold red, heavy type and a site that behaves like a stack of fresh posters. | 116 |
| `work.2.letter` | case 2 letter | O | 1 |
| `work.link` | case links | See the full case + | 19 |
| `workslink.text` | `.workslink__a` | See all work | 12 |
| `thanks.text` | `.thanks__p` | Built hand in hand with developer [Noa Brennert], who sweated every frame. | 72 |
| `contact.headline` | line 2 | Let’s make something *bold*. | 27 |
| `contact.email` | line 3 | hello@studio.example | 20 |
| `contact.tail` | line 4 | for new projects | 16 |
| `footer.text` | `#site-footer` | © 2026 Dara Kovalyk — sample build | 34 |
| `reel.label` | dialog `aria-label` | Showreel | 8 |
| `reel.close` / `reel.play` / `reel.pause` | dialog buttons | Close reel / Play reel / Pause reel | 10 / 9 / 10 |
| `meta.title` | `<title>` | Dara Kovalyk — art direction (zhenyary sample) | 46 |
| `meta.description` | meta description | A study rebuild of a cinematic, type-led art-director portfolio. | 64 |

All people, studios and projects above are fictional. `*bold*` marks the
`<em>` word.

---

## Information Architecture

- Observed routes: `/` (reel homepage), `/work` (case index),
  `/work/<slug>` (17 case slugs in the data JSON), `/about`,
  `/workflow`, `/contact`, a `mailto:` link and three external social
  profiles.
- The sample represents `/` only. Nav links jump to in-page anchors
  (`#work`, `#thanks`, `#contact`); case links, socials and the thanks
  link use `href="#"`; the works link points to `#work`; the email uses
  the fictional `mailto:hello@studio.example`.

---

## Accessibility

- **Color contrast:** see the Color pairing table. Build fixes: red text
  under 24px uses `#A82A00` (4.80:1 on linen) instead of `#F93700`
  (2.58:1 — v1's 4.0:1 figure was wrong); the hero H1 keeps white but
  blends to `#242A36` on linen (9.85:1); the works-link bar is ink, not
  white; the contact email is `#191919` on red (4.67:1); white on red is
  used only at ≥ 24px (3.77:1, AA large).
- **Focus indicators:** global
  `:focus-visible { outline: 2px solid var(--focus-ring-dark); outline-offset: 4px; }`;
  on red or black grounds (`.contact`, `.showreel-dialog`,
  `#site-nav.is-red`) the outline is `var(--focus-ring-light)` 3px.
  The original has no focus styles; the build MUST NOT remove outlines.
- **Keyboard:** order = skip link → home mark → 3 nav links (or menu
  button on phones) → showreel → hint → toggle red → 3 socials → toggle
  linen → case 1 link → case 2 link → works link → thanks link → email.
  Showreel dialog: focus moves to Close, Tab cycles inside, Escape
  closes, focus returns to the trigger. Phone menu: same trap and
  Escape behavior. Hint: Escape collapses.
- **Skip link:** `a.skip-link[href="#main"]` first in `<body>`, visible
  on focus (`top: 16px; left: 16px; background: #191919; color: #FFFFFF;
  padding: 8px 16px; z-index: var(--z-skip)`).
- **Landmarks:** `nav#site-nav[aria-label="Primary"]`, `main#main`,
  `section#work[aria-labelledby]`, `footer#site-footer` (the only
  contentinfo; the hero footer is a `div`), `dialog#showreel[aria-label]`.
- **Headings:** `h1` (name, with `aria-label`), `h2` services caption,
  `h2` hidden work heading, `h3` per case, `h2` contact headline.
- **Split text:** containers carry the full string in `aria-label`;
  `span.char` children are `aria-hidden="true"`.
- **Motion:** reduced-motion block above; the loader never exceeds
  2.2s and is skipped under reduced motion.
- **Alt text:** the generated portrait is `role="img"` with an
  `aria-label`; case images `role="img"` with a short description
  (`work.N.name` + " cover artwork"); stars, smiley, arrows, rings and
  strips are `aria-hidden="true"`.
- **Toggles:** `aria-pressed` states; hint uses `aria-expanded`.

---

## Build Specification

### Files

- `showcase/html/zhenyary/index.html` — links `../../css/zhenyary/style.css`
  and `../../js/zhenyary/script.js` (two levels up, exactly).
- `showcase/css/zhenyary/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/zhenyary/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

- `<!doctype html>`, `<html lang="en" class="no-js">`,
  `<meta charset="utf-8">`,
  `<meta name="viewport" content="width=device-width, initial-scale=1">`,
  `<title>` = `meta.title`, meta description = `meta.description`,
  `<meta name="theme-color" content="#DBD5C9">`, favicon data URI, the
  two preconnects and the Google Fonts `<link>`, then the stylesheet.
- No CDN scripts; `<script src="../../js/zhenyary/script.js" defer></script>`
  last in `<body>`. First script statement:
  `document.documentElement.classList.replace("no-js", "js")`.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Paste the `:root`, `body.theme-red` and the three `max-width` token
   blocks from Design Tokens.
2. Base: reset, `html { scroll-behavior: smooth }`, `body` (DM Sans
   14px/1.6, `--text`, `--bg-base`, `margin: 0`, `overflow-x: clip`),
   skip link, `.visually-hidden`, global `:focus-visible`, `.no-js`
   fallbacks.
3. HTML from the DOM skeleton with every Copy deck string and all SVGs
   from Iconography.
4. Loader styles and the `loader-in` transitions.
5. Fixed nav, phone menu button and overlay.
6. Hero: portrait composition, split H1 with blend, showreel button,
   hint, hero footer toggles and socials.
7. Services panel: rows, stars, char spans' initial state, italic
   underline.
8. Works: two cases with panes, images, strips, letters, text blocks.
9. Works link, thanks, contact, site footer.
10. Showreel dialog and cursor ring.
11. `@keyframes` (`star`, `smiley`, `link`, `blur`, `loader-fade`,
    `reel-pan`) and their usage rules.
12. Media queries 1050 → 800 → 600, then the reduced-motion block.
13. `script.js`: no-js swap, reduced-motion flag, loader, char
    splitting, IO reveals, theme toggles, hint, nav color swap,
    dialog, phone menu, cursor and lens, parallax loop.
14. Check every Acceptance Criterion at 320, 375, 768, 1050, 1440.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site. In particular do not reuse the original's headings,
  CTA wording, services list, toggle labels, hint label, the real art
  director's name, client names or the real email address — the cheap
  build reused several of these.
- Do not use Archivo or any grotesque for the sans; use DM Sans 300/400.
- Do not set display type in a weight other than 600, and do not fake
  italics.
- Do not hide the OS cursor (`cursor: none`) anywhere.
- Do not hijack or smooth native scrolling with JS (no wheel handlers,
  no `scrollTo` loops); only decorative parallax reads a lerped value.
- Do not use `100vw` for section widths (it causes horizontal overflow
  next to a scrollbar); use `100%`.
- Do not use `#F93700` for text smaller than 24px on linen, white or
  grey grounds; use `#A82A00`.
- Do not add radius, box-shadows or borders to any element.
- Do not add sections the original lacks (no testimonials, no client
  logo wall, no contact form, no stats).
- Do not center the services rows; rows 1 and 3 are left-aligned at 6vw,
  row 2 is right-aligned.
- Do not let the hero name halves overflow the viewport at 320px.
- Do not leave the loader up longer than 2.2s or block content if JS fails.
- Do not make the hero footer a second `<footer>` landmark.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 `#home` computes `background-color: rgb(219, 213, 201)` and height 900px.
- [ ] `.home-title` computes Playfair Display 600, 100.8px, line-height 126px, color `rgb(255, 255, 255)`, `mix-blend-mode: difference`.
- [ ] `.portrait` is 432px wide (30vw at 1440) with aspect ratio 1070 / 1184, centered (left edge 504px ± 1).
- [ ] `#services` background is `rgb(242, 242, 242)`; `.gems__line` text is 86.4px Playfair Display 600; stars are 28.8px wide and red `#F93700`.
- [ ] `.work--1 .work__left` is `rgb(255, 255, 255)`, `.work--1 .work__right` `rgb(222, 213, 196)`, `.work--2 .work__left` `rgb(219, 213, 201)`, `.work--2 .work__right` `rgb(249, 55, 0)`; each pane is 720px wide at 1440.
- [ ] `.work__letter` computes DM Sans 300, 144px, uppercase, centered on the pane seam (x center 720px ± 2).
- [ ] `.workslink__a` computes 158.4px Playfair Display 600 and its `::after` bar is 5.76px tall after reveal.
- [ ] `#contact` background is `rgb(249, 55, 0)`, headline 119.52px, white; `.contact__mail` text is `rgb(25, 25, 25)`.
- [ ] No element computes a non-zero `border-radius` except circles (`50%`) and no element has a `box-shadow`.

### Structure

- [ ] Section order in `main`: `#home`, `#services`, `#work` (2 `.work`), `#workslink`, `#thanks`, `#contact`.
- [ ] Exactly one `h1`; one `footer` landmark (`#site-footer`); `nav#site-nav` has `aria-label="Primary"`.
- [ ] `dialog#showreel` exists with a close button and a play/pause toggle with `aria-pressed`.
- [ ] Fonts load only from one `fonts.googleapis.com` `<link>` with `DM+Sans` and `Playfair+Display`.
- [ ] No string from the original site's copy appears (check headline, services, CTA and toggle labels against the Copy deck).
- [ ] No URL contains `zhenyary.com`, `google-analytics`, `googletagmanager` or `cloudflareinsights`.
- [ ] CSS and JS paths are `../../css/zhenyary/style.css` and `../../js/zhenyary/script.js`.

### Behavior

- [ ] The loader disappears and `html` has `is-ready` within 2200ms of `DOMContentLoaded`.
- [ ] The hero halves move from `translateX(±100%)` to `translateX(0)` over 2s after `is-ready` (at 1440 width).
- [ ] Scrolling `#services` into view adds `.is-ready`; each `.char` ends at opacity 1, `transform: none`, staggered by 30ms.
- [ ] Clicking "Go red" sets `body.theme-red`, `aria-pressed="true"` on it and `"false"` on "Go linen", and the hero background becomes `rgb(249, 55, 0)`.
- [ ] Clicking the showreel button opens the dialog, focuses Close; Escape closes it and focus returns to the showreel button.
- [ ] Over `.portrait` with a mouse, `#cursor` gets `.is-visible` and follows the pointer; the system cursor remains visible.
- [ ] `#site-nav` gains `.is-red` while the red case pane or contact is under its top band, and loses it elsewhere.
- [ ] With JS disabled, the loader is hidden, all reveals are in their final state and the hint list is visible.

### Responsive

- [ ] At 1050 wide the hero H1 is one centered line at 105px (10vw clamped) with no split transforms, and `.work__letter` is hidden.
- [ ] At 768 wide each case shows its panes stacked vertically.
- [ ] At 375 wide `#site-nav` is `display: none` and `#menu-toggle` is visible; opening it traps focus and Escape closes it.
- [ ] At 375 services words stack one per line at 45px with 30px static stars.
- [ ] At 320×640 `document.documentElement.scrollWidth === 320`.

### Accessibility

- [ ] Every interactive element shows a visible focus outline (dark on light grounds, white on red/black grounds).
- [ ] Under `prefers-reduced-motion: reduce` the loader is not shown, `.star` and `.smiley` compute `animation-name: none`, and no parallax transform is applied to `.work__img-inner`.
- [ ] All red text below 24px on light grounds computes `rgb(168, 42, 0)`; measured contrast ≥ 4.5:1.
- [ ] Split-text containers expose the full string via `aria-label` and their `.char` children are `aria-hidden="true"`.

---

## Sources

- Dump (as recorded by v1): `tools/tmp/zhenyary/playwright/homepage.html`
  (rendered Nuxt DOM with inline styles), `playwright/computed-styles.json`,
  `playwright/homepage.png` (1440×900), `playwright/homepage-fullpage.png`
  (1440×5400), `playwright/images/` (19 files),
  `other/manifest.7dd67896__794d0f0f.json`, JS chunks (`58b9d86.js`,
  `192c639.js`, `js__b007c10a`), `manifest.json` (84 files, 5.0 MB).
- Repository: `websites/zhenyary/design.md` (v1, 2026-06-20),
  `template/design.md` (v2), `tests/run-tests.js`,
  `showcase/html/zhenyary/index.html`, `showcase/css/zhenyary/style.css`,
  `showcase/js/zhenyary/script.js` (cheap build, read only for drift).
- No URL was opened for v2 (network to the original is blocked); no
  repo-root screenshot exists for this site.

---

## Changelog

- 2026-06-20 — Initial draft (v1) by design.md agent from the
  2026-06-19 dump.
- 2026-12-18 — v2 rewrite by design.md-gen v2: tokens with clamp
  guards, Playfair Display + DM Sans substitutes, corrected red-on-linen
  contrast (2.58:1), hero H1 blend rule, fixed case pane colors, vanilla
  JS behaviors replacing GSAP and scroll hijack, fictional copy deck,
  Do-not list targeting reused original copy and the Archivo font.
