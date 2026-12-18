# FIELD.IO — design.md

> A structured design specification of **https://field.io**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/field/` (gitignored)
> **Build target:** `showcase/html/field/index.html`, `showcase/css/field/style.css`, `showcase/js/field/script.js`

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

FIELD.IO is the portfolio site of a London / Berlin creative studio that works across spatial experiences, brand systems, film and applied AI. The homepage is a quiet, editorial scroll: a full-bleed carousel of project films and stills directly under a thin 50px header, then a large-type intro paragraph, a 12-column grid of project cards, practice modules and a light-grey footer holding two office addresses. The design is press-kit restrained: white space, one sans family (DM Sans) at large sizes with tight line-height, small uppercase DM Mono labels in black pills, and a single electric blue `#0000FF` reserved for active states and one brand-blue theme. Motion is limited to opacity and a 3rem upward slide on a slow-out curve, staggered in three durations (0.5s / 1s / 1.5s). The whole type and spacing scale is rem-based and grows with the root font size (16px → 20px → 24px), so the page looks the same at every width, only larger.

**Category:** Portfolio (creative studio)
**Primary surface observed:** Homepage (`/`) + data feeds for `/work`, `/work/[slug]`, `/profile`, `/impact`, `/practice`, `/contact`
**Tone:** confident, editorial, restrained, large quiet typography
**Framework detected (if any):** Next.js (App Router, Turbopack chunks under `_next/static/`), Tailwind CSS v3.4, Sanity CMS, Cloudinary media

### Signature traits (must survive any rebuild)

1. **Rem-scaled everything:** `html { font-size: 16px }`, `20px` at `(min-width: 768px)`, `24px` at `(min-width: 1200px)`; every type size, gutter and gap is in rem so the layout scales as a whole.
2. **Hero directly under a 50px header:** `#hero` height `calc(100svh - var(--header-h))` with `--header-h: 50px`, full-bleed stacked slides that cross-fade, never slide sideways.
3. **Large, tight DM Sans 400:** hero H1 `3rem` (72px at 1440) with line-height `0.95` and tracking `0.01em`, white over media; body copy line-height `1.2` everywhere.
4. **Black / white / one blue:** `#000000` text on `#FFFFFF`, grey `#8C8C8C` secondary, `#F7F7F7` footer; electric blue `#0000FF` only on active chips and the `.theme-blue` band.
5. **Dark pill tags:** `#202020` pills, `9999px` radius, 10px uppercase client name + muted `·` + muted project title, bottom-right of each slide (bottom-left on mobile); hover `#303030`.
6. **Mono uppercase pill buttons:** DM Mono 400, `0.6rem`, uppercase, `height: 1.5rem`, black pill with white text.
7. **The 3rem rise:** reveals go `opacity 0 → 1` and `translateY(3rem) → 0` on `cubic-bezier(0.25, 1, 0.5, 1)`, with durations cycling 0.5s / 1s / 1.5s across siblings.
8. **Dimmed nav:** header links sit at reduced opacity and go to full opacity on hover / current; no underline, no color change.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

---

## Visual Language

### Color

Tokens observed in `:root` of `tools/tmp/field/css/db1fba58d4d4ce67__f2a8c7a8.css`; the build renames them to the template's role names (original name in Notes).

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#FFFFFF` | orig `--color-background` / `--color-white-background`; page, header |
| Background (elevated) | `--bg-elevated` | `#F2F2F2` | orig `--color-overlay`; panels, chip hover on light |
| Background (subtle) | `--bg-subtle` | `#F7F7F7` | footer `bg-[#F7F7F7]` |
| Background (tag) | `--bg-tag` | `#F2F2F2` | orig `--color-tag-background`; light tag chips |
| Background (dark) | `--bg-dark` | `#202020` | orig `--color-gray-background`; slide pill tags |
| Background (dark hover) | `--bg-dark-hover` | `#303030` | pill hover `hover:bg-[#303030]` |
| Text (primary) | `--text-primary` | `#000000` | orig `--text-color` / `--color-primary` |
| Text (secondary) | `--text-secondary` | `#8C8C8C` | orig `--color-secondary`; large text only (see Pairings) |
| Text (secondary, small) | `--text-secondary-a11y` | `#6B6B6B` | (spec) replaces `#8C8C8C` for text below 18.66px bold / 24px regular |
| Text (muted) | `--text-muted` | `#8F8F8F` | orig `--color-text-muted`; middot + project title inside dark pills |
| Text (inverse) | `--text-inverse` | `#FFFFFF` | hero H1, pill text, blue band |
| Accent | `--accent` | `#0000FF` | orig `--color-active` / `--accent-color`; "field blue" |
| Accent (hover) | `--accent-hover` | `#0000FF` | orig `--color-tag-active`; same value, no separate hover tint observed |
| Accent (tint) | `--accent-tint` | `#4B4CFF` | orig tertiary in `.theme-blue`; hairlines on blue |
| Border | `--border` | `#E5E5E5` | orig `--color-tertiary`; hairlines |
| Black | `--black` | `#000000` | mono pill buttons, hamburger bars |
| Cookie surface | `--glass` | `rgba(255, 255, 255, 0.85)` | klaro override, with `backdrop-filter: blur(10px)` |
| Hero scrim | `--scrim` | `rgba(0, 0, 0, 0.45)` | (spec) bottom gradient under hero H1 |

Contradiction resolved: v1 lists the default border as both `#E5E5E5` (`--color-tertiary`) and `#E5E7EB` (Tailwind preflight default). The token value `#E5E5E5` is used; `#E5E7EB` is only Tailwind's reset and MUST NOT appear in the build.

Theme variants observed in the same stylesheet (kept for the build's blue band; the dark variant is documented only):

| Variant | Token overrides |
| --- | --- |
| `.theme-blue` | background `#0000FF`, primary `#FFFFFF`, secondary `#FFFFFF`, tertiary `#4B4CFF` |
| `.theme-systems` (not built) | background `#141414`, primary `#FFFFFF`, secondary `#737373`, tertiary `#262626`, overlay `#1A1A1A`, tag-active `#FFFFFF` |

- **Usage ratios** (typical 1440×900 viewport after scroll): white `#FFFFFF` ≈ 70 %, media (dark gradients) ≈ 20 %, black text ≈ 6 %, greys ≈ 3 %, blue `#0000FF` < 1 % except where the `.theme-blue` band fills the viewport.
- **Pairings** (WCAG contrast, computed):

| Text | Background | Ratio | Allowed use |
| --- | --- | --- | --- |
| `#000000` | `#FFFFFF` | 21.00 | all text |
| `#000000` | `#F7F7F7` | 19.60 | footer text |
| `#000000` | `#F2F2F2` | 18.76 | light chips |
| `#8C8C8C` | `#FFFFFF` | 3.36 | large text only (≥ 24px regular) |
| `#8C8C8C` | `#F7F7F7` | 3.14 | large text only |
| `#6B6B6B` | `#FFFFFF` | 5.33 | (spec) small secondary text |
| `#6B6B6B` | `#F7F7F7` | 4.97 | (spec) footer secondary text |
| `#FFFFFF` | `#202020` | 16.29 | pill client name |
| `#8F8F8F` | `#202020` | 5.04 | pill middot + title |
| `#FFFFFF` | `#303030` | 13.20 | pill hover |
| `#FFFFFF` | `#000000` | 21.00 | mono pill buttons |
| `#FFFFFF` | `#0000FF` | 8.59 | active chip, blue band |
| `#0000FF` | `#FFFFFF` | 8.59 | inline accent text, focus ring |
| `#000000` at opacity 0.6 (= `#666666`) | `#FFFFFF` | 5.74 | (spec) nav links default |

- **Theme switching:** no global dark/light toggle on the homepage. Section-level inversion only: the `#impact` band carries `class="theme-blue"` and re-binds `--bg-base`, `--text-primary`, `--text-secondary`, `--border` locally (see Components → Theme band). Trigger is the class in markup, not scroll.

### Typography

Root font size is the scaling engine (observed): `16px` base, `20px` at `(min-width: 768px)`, `24px` at `(min-width: 1200px)`. All sizes below are rem and resolve against that root.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (hero H1) | `var(--font-sans)` | 400 | `var(--fs-hero)` = `2.25rem` mobile, `3rem` from 768px | 0.95 | `0.01em` |
| H2 / statement (`text-xl`) | `var(--font-sans)` | 400 | `var(--fs-xl)` = `2rem` | 1.2 | `0.01em` |
| Lede (`text-lg`) | `var(--font-sans)` | 400 | `var(--fs-lg)` = `1.5rem` | 1.2 | `0` |
| Body L (intro paragraph) | `var(--font-sans)` | 300 | `var(--fs-body-l)` = `1.125rem` | 1.2 | `0` |
| Body (`text-base` / `text-md`) | `var(--font-sans)` | 400 | `var(--fs-base)` = `1rem` | 1.2 | `-0.01em` |
| Body S / caption (`text-sm`) | `var(--font-sans)` | 400 | `var(--fs-sm)` = `0.7rem` | 1.2 | `-0.02em` |
| Tag / label (`text-xs`) | `var(--font-sans)` | 400 | `var(--fs-xs)` = `0.6rem` | 1.2 | `-0.02em` |
| Pill tag (slide) | `var(--font-sans)` | 400 | `var(--fs-pill)` = `10px` (fixed) | 1.2 | `0` |
| Mono label / button | `var(--font-mono)` | 400 | `var(--fs-mono)` = `0.6rem` | 1.2 | `-0.02em` |
| Logo wordmark | `var(--font-sans)` | 500 | `var(--fs-logo)` = `16px` (fixed) | 1.2 | `0.45em` |
| Nav link | `var(--font-sans)` | 400 | `var(--fs-nav)` = `14px` (fixed, spec) | 1.2 | `-0.01em` |
| Serif accent (`.font-serif`) | `var(--font-serif)` | 300 | inherits | inherits | inherits |

Resolved px (root 16 / 20 / 24 at 375 / 768 / 1440 wide):

| Token | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| `--fs-hero` | 36px (2.25rem, spec) | 60px | 72px (observed computed) |
| `--fs-xl` | 32px | 40px | 48px |
| `--fs-lg` | 24px | 30px | 36px |
| `--fs-body-l` | 18px (observed computed) | 22.5px | 27px |
| `--fs-base` | 16px | 20px | 24px |
| `--fs-sm` | 11.2px (observed computed) | 14px | 16.8px |
| `--fs-xs` | 9.6px | 12px | 14.4px (observed computed on pill button) |
| `--fs-mono` | 9.6px | 12px (observed computed) | 14.4px |
| `--fs-pill` | 10px | 10px | 10px |
| `--fs-logo` | 16px | 16px | 16px |

Notes:

- Contradiction resolved: v1 gives hero H1 as "72px (3rem) on md+", which only holds at the 24px root (≥1200px). Between 768 and 1199px `3rem` = 60px. Below 768px the build uses `2.25rem` = 36px (spec) so the two-line H1 does not wrap to four lines at 375px.
- Contradiction resolved: v1 lists the mono label as `0.75rem` (12px computed) and the pill button as `text-xs` (14.4px computed). Both computations match `0.6rem` at roots 20px and 24px; `0.6rem` is used for both.
- `--fs-xs` at 375px is 9.6px; it is used only for decorative counters, never for links (a11y). Links use `--fs-sm` or larger.
- **text-transform:** uppercase on mono labels, mono pill buttons and the client half of slide pill tags; everything else sentence case. Logo wordmark is typed in caps.
- **font-feature-settings:** none observed. Build: `font-variant-numeric: tabular-nums` on the slide counter and year (spec).
- **text-wrap:** `balance` on `#hero h1` and `.statement` (spec); `pretty` on paragraphs (spec).
- **Hyphenation:** `hyphens: manual` (spec; never auto-hyphenate display type).
- **Split markup:** none. Lines are not split per word or character.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| DM Sans (Google, variable `opsz 9..40`, `wght 100..1000`) | DM Sans | 300, 400, 500 (opsz axis 9..40) | `"DM Sans", "Helvetica Neue", Arial, sans-serif` | same family; observed loaded from Google Fonts |
| DM Mono (Google) | DM Mono | 400, 500 | `"DM Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` | same family; observed loaded from Google Fonts |
| Signifier Light (self-hosted, licensed, Klim) | Newsreader | 300 | `"Newsreader", Georgia, "Times New Roman", serif` | sharp transitional serif with a light 300 cut and moderate contrast close to Signifier Light; on Google Fonts |

The build MUST use exactly this stylesheet link (one request):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=Newsreader:opsz,wght@6..72,300&display=swap" rel="stylesheet">
```

The build MUST NOT declare `@font-face` for "Signifier" (the file cannot be loaded).

### Spacing & radius

- **Base unit:** `0.25rem` (Tailwind step; 4px at the 16px root, 6px at the 24px root).
- **Scale** (all rem, observed Tailwind steps):

| Token | Value | 375 / 768 / 1440 px | Typical use |
| --- | --- | --- | --- |
| `--space-1` | `0.25rem` | 4 / 5 / 6 | middot gaps |
| `--space-2` | `0.5rem` | 8 / 10 / 12 | grid gap (`gap-2`), pill padding-x |
| `--space-3` | `0.75rem` | 12 / 15 / 18 | chip row gap (`gap-3`), mono pill padding-x |
| `--space-4` | `1rem` | 16 / 20 / 24 | page gutter (`px-4`), pill tag offset (`bottom-4`) |
| `--space-6` | `1.5rem` | 24 / 30 / 36 | card caption gap |
| `--space-8` | `2rem` | 32 / 40 / 48 | footer top margin (`mt-8`) |
| `--space-12` | `3rem` | 48 / 60 / 72 | reveal offset distance |
| `--space-16` | `4rem` | 64 / 80 / 96 | section padding top (spec) |
| `--space-24` | `6rem` | 96 / 120 / 144 | intro top padding (spec) |
| `--space-36` | `9rem` | 144 / 180 / 216 | between modules (observed `mt-9rem` sibling rule) |

- Observed one-off margins `mb-[120px]`, `mb-[140px]`, `mb-[150px]`, `mt-[-380px]`, `lg:-mt-80` belong to project-page module overlaps; the sample does not use them.
- **Section padding:** `padding: var(--space-24) var(--space-4) var(--space-16)` for text sections; work grid `padding: var(--space-16) var(--space-4)`; footer `padding: var(--space-4)` with `margin-top: var(--space-8)` (observed `pt-4 pb-4 mt-8`).
- **Site tokens:** `--header-h: 50px` (observed `--site-header-height`), `--grid-max: 1800px` (observed `--grid-max-width`), `--hero-max: 1920px` (observed media strip cap).
- **Radii:**

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` | `2px` | hamburger bar ends (`rounded-sm`) |
| `--radius-sm` | `4px` | focus ring offset corners (spec) |
| `--radius-md` | `6px` | cookie notice < 480px (observed `0.375rem`) |
| `--radius-lg` | `8px` | hamburger bar (`rounded-lg`) |
| `--radius-xl` | `32px` | cookie notice ≥ 480px |
| `--radius-pill` | `9999px` | pill tags, mono buttons, chips |

Project media and cards are square-cornered (`0`).
- **Shadows:** none. The original sets `box-shadow: none !important` on the cookie notice and uses no shadows anywhere. The build MUST NOT add shadows (`--shadow-none: none`).
- **Borders / hairlines:** `1px solid var(--border)` between footer rows and under the header once scrolled (spec); `1px solid var(--accent-tint)` inside the blue band.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-media` | `0` | slide media |
| `--z-hero-ui` | `1` | hero overlay (observed `z-[1]`) |
| `--z-header` | `1000` | fixed header (observed `z-[1000]`) |
| `--z-menu` | `1100` | mobile menu overlay (spec) |
| `--z-cookie` | `1200` | cookie notice (spec) |
| `--z-skip` | `9999` | skip link (observed value used by the logo) |

### Iconography

- **Style:** none shipped. Affordances are typographic: a middot `·` separator inside pill tags and a hamburger made of 2px bars (`w-4 h-[2px] rounded-lg bg-black`).
- **Library (if observable):** not observed; no SVG sprite, icon font or inline SVG in the dump.
- **Sizes:** hamburger bar `16px × 2px`; middot inherits pill text size.
- **Inventory for the build:**

| Icon | Build implementation |
| --- | --- |
| Hamburger | two `<span class="menu-toggle__bar">` 16×2px, `background: var(--black)`, `border-radius: var(--radius-lg)`, stacked with `5px` gap (spec) |
| Close (menu open) | same two bars rotated `45deg` / `-45deg` around center, translated to overlap |
| Middot | the character `·` (U+00B7) in `<span class="tag__sep" aria-hidden="true">` |
| Arrow (pause/play, cookie) | none; buttons use text labels |
| Favicon | inline SVG data URI: `<svg viewBox="0 0 16 16"><rect width="16" height="16" fill="#0000FF"/></svg>` (spec) |

---

## Design Tokens

```css
:root {
  /* color */
  --bg-base: #FFFFFF;
  --bg-elevated: #F2F2F2;
  --bg-subtle: #F7F7F7;
  --bg-tag: #F2F2F2;
  --bg-dark: #202020;
  --bg-dark-hover: #303030;
  --text-primary: #000000;
  --text-secondary: #8C8C8C;
  --text-secondary-a11y: #6B6B6B;
  --text-muted: #8F8F8F;
  --text-inverse: #FFFFFF;
  --accent: #0000FF;
  --accent-hover: #0000FF;
  --accent-tint: #4B4CFF;
  --border: #E5E5E5;
  --black: #000000;
  --glass: rgba(255, 255, 255, 0.85);
  --scrim: rgba(0, 0, 0, 0.45);

  /* type */
  --font-sans: "DM Sans", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --font-serif: "Newsreader", Georgia, "Times New Roman", serif;
  --fs-hero: 2.25rem;          /* 3rem from 768px, see media query */
  --fs-xl: 2rem;
  --fs-lg: 1.5rem;
  --fs-body-l: 1.125rem;
  --fs-base: 1rem;
  --fs-sm: 0.7rem;
  --fs-xs: 0.6rem;
  --fs-mono: 0.6rem;
  --fs-pill: 10px;
  --fs-logo: 16px;
  --fs-nav: 14px;
  --lh-hero: 0.95;
  --lh-tight: 1.2;
  --tr-hero: 0.01em;
  --tr-body: -0.01em;
  --tr-small: -0.02em;
  --tr-logo: 0.45em;

  /* space */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
  --space-36: 9rem;
  --header-h: 50px;
  --grid-max: 1800px;
  --hero-max: 1920px;
  --grid-gap: var(--space-2);
  --gutter: var(--space-4);

  /* radius, shadow, border */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 32px;
  --radius-pill: 9999px;
  --shadow-none: none;
  --hairline: 1px solid var(--border);
  --focus-ring: 2px solid var(--accent);
  --focus-offset: 3px;

  /* motion */
  --ease-field: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --dur-fast: 150ms;
  --dur-nav: 200ms;
  --dur-base: 300ms;
  --dur-rise-1: 500ms;
  --dur-rise-2: 1000ms;
  --dur-rise-3: 1500ms;
  --dur-fade: 1000ms;
  --dur-slide-hold: 5000ms;
  --rise-distance: 3rem;

  /* layers */
  --z-media: 0;
  --z-hero-ui: 1;
  --z-header: 1000;
  --z-menu: 1100;
  --z-cookie: 1200;
  --z-skip: 9999;
}

/* Root scale (observed) — the engine of the whole layout */
html { font-size: 16px; }
@media (min-width: 768px)  { html { font-size: 20px; } :root { --fs-hero: 3rem; } }
@media (min-width: 1200px) { html { font-size: 24px; } }

/* Breakpoints (mobile-first, min-width; observed Tailwind config):
   sm 576px · md 768px · lg 992px · xl 1200px · 2xl 1440px
   @media (min-width: 576px) / (min-width: 768px) / (min-width: 992px)
   / (min-width: 1200px) / (min-width: 1440px)                        */
```

---

## Layout & Grid

- **Max content width:** `var(--grid-max)` = `1800px`, centered with `margin-inline: auto`. Hero media is capped at `var(--hero-max)` = `1920px` and is otherwise full-bleed (`width: 100%`).
- **Page gutter:** `var(--gutter)` = `1rem` → 16px (375), 20px (768), 24px (1440).
- **Grid:** `.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap); }` with `--grid-gap: 0.5rem` → 8 / 10 / 12px. Every layout container (intro, work, practice, footer) uses this same grid.
- **Breakpoints:** mobile-first, `min-width` queries only (observed Tailwind shape). The build MUST be mobile-first.

| Name | px | Query |
| --- | --- | --- |
| base | 0–575 | (no query) |
| sm | 576 | `@media (min-width: 576px)` |
| md | 768 | `@media (min-width: 768px)` (root → 20px) |
| lg | 992 | `@media (min-width: 992px)` |
| xl | 1200 | `@media (min-width: 1200px)` (root → 24px) |
| 2xl | 1440 | `@media (min-width: 1440px)` |

- **Vertical rhythm:** no baseline grid. Line-height is `1.2` almost everywhere; rhythm comes from large section gaps (`--space-16` to `--space-36`), never from dividers.

Page flow, top to bottom: `#site-header` (fixed, 50px) → `#hero` (full-bleed cross-fading slides with H1 and pill tags) → `#intro` (mono label + large light paragraph on cols 1–8) → `#work` (chip row + 12-col card grid) → `#practice` (statement + four numbered areas) → `#impact` (full-bleed `.theme-blue` band with one statement) → `#site-footer` (`#F7F7F7`, contact emails, two office blocks, copyright, social). `#cookie` notice floats bottom-center.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass to `#main`.
- **Box:** `position: fixed; top: -100px; left: var(--gutter); z-index: var(--z-skip)`; on `:focus-visible` `top: 8px`.
- **Contents:** `<a class="skip-link" href="#main">` — mono pill button style (Components → Mono pill button), copy `skip.label`.
- **Motion:** `top` transition `var(--dur-fast) var(--ease-standard)`.

### 1. Header (`#site-header`)

- **Purpose:** wordmark + primary nav; always visible.
- **Box:** `position: fixed; inset: 0 0 auto 0; height: var(--header-h)` (50px at every width); `z-index: var(--z-header)`; background `var(--bg-base)` (spec: the original header sits over the white page strip above the hero; the build paints it white so scrolled content never shows through); `border-bottom: 1px solid transparent`, becoming `var(--border)` when `html.is-scrolled` (spec).
- **Inner:** `.site-header__inner` `max-width: var(--grid-max); margin: 0 auto; height: 100%; padding: 0 var(--gutter); display: flex; align-items: center; justify-content: space-between`.
- **Contents:**
  1. `<a class="logo" href="#top">` — text `brand.wordmark`, role Logo wordmark (16px, 500, tracking `0.45em`, uppercase), color `--text-primary`, left-aligned. The trailing letter-spacing must not push layout: add `margin-right: -0.45em`.
  2. `<nav class="nav" aria-label="Primary">` → `<ul class="nav__list">` with five `<li><a class="nav__link">` — copy `nav.work`, `nav.profile`, `nav.impact`, `nav.practice`, `nav.contact`; role Nav link (14px, 400); color `--text-primary` at `opacity: 0.6` (spec; observed `opacity-50`, raised for contrast); fixed `height: 40px` (observed `h-10` at the 16px root); `display: flex; align-items: center`; list `gap: 24px` (spec). Hidden below 768px.
  3. `<button class="menu-toggle" aria-expanded="false" aria-controls="menu">` with two bars, visually hidden label `menu.open`. Visible below 768px only; `width: 40px; height: 40px` hit area, bars centered.
- **Grid placement:** flex row at all breakpoints; nav right-aligned from 768px; toggle right-aligned below 768px.
- **Decoration:** none (no shadow, no blur).
- **Motion:** nav link opacity `0.6 → 1` over `var(--dur-nav) var(--ease-standard)` on hover/focus; `aria-current="page"` link stays at `opacity: 1`.
- **Responsive:** < 768px: nav hidden, toggle shown. ≥ 768px: nav shown, toggle `display: none`.

### 2. Hero (`#hero`)

- **Purpose:** show selected work as full-bleed media; state the studio's thesis in one large line.
- **Box:** `margin-top: var(--header-h)`; `position: relative; width: 100%; max-width: var(--hero-max); margin-inline: auto; height: calc(100svh - var(--header-h)); min-height: 420px` (spec min); `overflow: hidden`; background `var(--bg-dark)` (shows before gradients paint).
- **Layers (bottom → top):**
  1. `.hero__slides` (`position: absolute; inset: 0; z-index: var(--z-media)`) containing 6 `<a class="slide">` elements (spec count; original carried ~14). Each slide: `position: absolute; inset: 0; opacity: 0; transition: opacity var(--dur-fade) var(--ease-field)`; `.slide.is-active { opacity: 1 }`; inactive slides get `tabindex="-1"` and `aria-hidden="true"`.
     - `.slide__media` `position: absolute; inset: 0; background: <recipe slide.1–6>` (Assets → Substitution plan), `animation: mediaDrift 14s var(--ease-standard) infinite alternate` (spec stand-in for video motion).
     - `.slide__scrim` `position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0, 0, 0, 0) 45%, var(--scrim) 100%)` (spec, guarantees H1 contrast).
     - `.tag` (Components → Slide pill tag): `position: absolute; bottom: var(--space-4); left: var(--space-4)` on mobile; from 768px `left: auto; right: var(--space-4)` (observed `left-4 right-auto md:left-auto md:right-4`). Contents `slides[n].client` + `·` + `slides[n].title`.
  2. `.hero__overlay` `position: relative; z-index: var(--z-hero-ui); height: 100%; pointer-events: none; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap); align-content: end; padding: 0 var(--gutter) calc(var(--space-4) + 2.5rem)` (bottom padding clears the pill row; spec).
     - `<h1 class="hero__title">` — role Display, color `--text-inverse`, `text-align: left`, `grid-column: 1 / -1` (mobile), `1 / 10` (≥768), `1 / 9` (≥1200); exactly two lines at ≥768 via `max-width: 15em` + `text-wrap: balance`; copy `hero.title`. Placement bottom-left (spec: v1 records size/color/two lines but not position).
     - `.hero__controls` (row below the H1, `grid-column: 1 / -1; display: flex; gap: var(--space-4); align-items: center; margin-top: var(--space-6)`):
       - `<button class="hero__pause mono-pill">` — pause/play control (spec, a11y for auto-rotation); `pointer-events: auto`; copy `hero.pause` / `hero.play`.
       - `<p class="hero__counter mono">` — `01 / 06` counter, role Mono label, color `--text-inverse`, `opacity: 0.8`; `aria-hidden="true"` (spec).
- **Motion:** on load, `.hero__title` and each `.tag` rise (Animations → `field-load` timeline); slides cross-fade every `--dur-slide-hold` (Behavior → Hero carousel).
- **Responsive:** < 768px H1 `2.25rem` (36px), up to 3 lines allowed; pill tag bottom-left; counter hidden below 576px (spec). At 320px width H1 is 36px and MUST NOT overflow (word-break normal; longest word ≤ 9 chars in copy deck). On mobile the pill tag (bottom-left) and the controls row would collide: the overlay bottom padding `calc(var(--space-4) + 2.5rem)` keeps the controls above the tag.

### 3. Intro (`#intro`)

- **Purpose:** state what the studio does in one long, light paragraph.
- **Box:** `padding: var(--space-24) var(--gutter) var(--space-16)`; background `var(--bg-base)`; inner `.grid` with `max-width: var(--grid-max); margin: 0 auto`.
- **Contents:**
  1. `<p class="eyebrow mono">` — role Mono label, uppercase, color `--text-secondary-a11y`; `grid-column: 1 / -1`; `margin-bottom: var(--space-6)`; copy `intro.eyebrow`.
  2. `<p class="intro__text">` — role Body L (weight 300) at mobile; from 768px use role Lede (`--fs-lg`, 400, line-height 1.2); color `--text-primary`; `grid-column: 1 / -1` (mobile), `1 / 10` (≥768), `1 / 8` (≥1200); left-aligned; copy `intro.body` (one sentence with one em dash).
  3. `<a class="text-link" href="#practice">` on its own line (`grid-column: 1 / -1; justify-self: start`), `margin-top: var(--space-6)`, role Body, copy `intro.link`.
- **Decoration:** none.
- **Motion:** `.reveal` (rise on scroll).
- **Responsive:** column span only.

### 4. Work (`#work`)

- **Purpose:** grid of selected projects with a discipline filter.
- **Box:** `padding: var(--space-16) var(--gutter)`; background `var(--bg-base)`; inner `max-width: var(--grid-max); margin: 0 auto`.
- **Contents:**
  1. `.work__head` (grid row): `<h2 class="eyebrow mono">` copy `work.heading` on `grid-column: 1 / 7`; `<p class="work__count mono">` copy `work.count` on `grid-column: 7 / -1; text-align: right`; both color `--text-secondary-a11y`.
  2. `.chips` `<div role="group" aria-label="Filter projects">` — `display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: flex-end; margin: var(--space-6) 0 var(--space-8)` (observed `flex-row flex-wrap gap-3 items-end`). Five `button.chip` (Components → Filter chip), copy `work.filter.*`; first has `aria-pressed="true"`.
  3. `<ul class="cards grid">` — `list-style: none; padding: 0; margin: 0; row-gap: var(--space-12)`; 6 `<li class="card">` (Components → Project card). Spans and aspect ratios by position:

| Card | ≥ 992px span | 576–991px span | < 576px span | Media aspect |
| --- | --- | --- | --- | --- |
| 1 | `1 / 7` | `1 / -1` | `1 / -1` | `16 / 9` |
| 2 | `7 / -1` | `1 / -1` | `1 / -1` | `16 / 9` |
| 3 | `1 / 5` | `1 / 7` | `1 / -1` | `4 / 5` |
| 4 | `5 / 9` | `7 / -1` | `1 / -1` | `4 / 5` |
| 5 | `9 / -1` | `1 / 7` | `1 / -1` | `4 / 5` |
| 6 | `1 / -1` | `1 / -1` | `1 / -1` | `21 / 9` |

  The 16:9 ratio is observed (rendered `<img>` intrinsic `2256 × 1269`); the 4:5 and 21:9 ratios are (spec). Use `nth-child` selectors, not inline styles, for spans.
- **Decoration:** none; media is square-cornered.
- **Motion:** each card `.reveal` with duration cycling `--dur-rise-1`, `--dur-rise-2`, `--dur-rise-3` by index mod 3; hover lift on `(hover: hover)` devices.
- **Responsive:** see table; chips wrap; at 320px chips wrap onto two lines.

### 5. Practice (`#practice`)

- **Purpose:** four practice areas as a numbered typographic list (spec composition; v1 records a practice/impact block without detail).
- **Box:** `padding: var(--space-36) var(--gutter) var(--space-16)`; background `var(--bg-base)`.
- **Contents:**
  1. `<h2 class="statement">` — role H2 (`--fs-xl`, 400, tracking 0.01em), color `--text-primary`, `grid-column: 1 / -1` (mobile), `1 / 9` (≥992); copy `practice.title`. The last phrase is wrapped in `<em class="serif">` set in `--font-serif` 300, `font-style: normal` (spec use of the observed `.font-serif` accent).
  2. `<ol class="areas">` — `list-style: none; padding: 0`; `grid-column: 1 / -1` (mobile), `5 / -1` (≥992); `margin-top: var(--space-12)`; `border-top: var(--hairline)`. Four `<li class="area">` each `display: grid; grid-template-columns: 3rem 1fr; padding: var(--space-4) 0; border-bottom: var(--hairline)`:
     - `<span class="area__num mono">` copy `practice.areas[n].num`, color `--text-secondary-a11y`, `padding-top: 0.4em` (aligns with the cap height of the name).
     - `<h3 class="area__name">` role Lede (`--fs-lg`), color `--text-primary`, `margin: 0`, copy `practice.areas[n].name`.
     - `<p class="area__desc">` role Body S, color `--text-secondary-a11y`, `grid-column: 2`, `margin: var(--space-2) 0 0`, `max-width: 32em`, copy `practice.areas[n].desc`.
- **Motion:** statement `.reveal`; areas `.reveal` with cycling durations.
- **Responsive:** single column below 992px.

### 6. Impact band (`#impact.theme-blue`)

- **Purpose:** the one full-bleed brand-blue moment (observed `.theme-blue` variant).
- **Box:** `background: var(--accent)`; color `--text-inverse`; `padding: var(--space-24) var(--gutter)`; `min-height: 60svh` (spec); `display: flex; align-items: flex-end`; inner `.grid` `width: 100%; max-width: var(--grid-max); margin: 0 auto`.
- **Contents:**
  1. `<p class="eyebrow mono">` color `--text-inverse`, `grid-column: 1 / -1`, copy `impact.eyebrow`.
  2. `<p class="statement">` role H2, color `--text-inverse`, `grid-column: 1 / -1` (mobile), `1 / 10` (≥992), `margin: var(--space-6) 0 var(--space-8)`, copy `impact.statement`.
  3. `.impact__cta` row (`grid-column: 1 / -1; padding-top: var(--space-6); border-top: 1px solid var(--accent-tint)`) holding `<a class="mono-pill mono-pill--invert" href="#site-footer">` copy `impact.cta`.
- **Motion:** statement `.reveal`.
- **Responsive:** padding scales with rem; nothing else.

### 7. Footer (`#site-footer`)

- **Purpose:** contact emails, two office blocks, copyright, social links.
- **Box:** `<footer class="site-footer">` background `var(--bg-subtle)`; `margin-top: var(--space-8)` (observed `mt-8`, a white strip shows between `#impact` and the footer); `padding: var(--space-16) var(--gutter) var(--space-4)` (observed `pb-4`; top padding raised to `--space-16` for the email block, spec).
- **Contents (grid rows):**
  1. `.footer__contact` `grid-column: 1 / -1` (mobile), `1 / 7` (≥768): `<p class="eyebrow mono">` copy `footer.contactLabel`; three rows, each a `<span class="mono">` label `footer.emailLabels[n]` (color `--text-secondary-a11y`, `display: block; margin-top: var(--space-4)`) followed by `<a class="footer__email">` role Lede, color `--text-primary`, copy `footer.emails[n]`.
  2. `.footer__offices` `grid-column: 1 / -1` (mobile, `margin-top: var(--space-12)`), `7 / -1` (≥768, `margin-top: 0`), itself `display: grid; grid-template-columns: 1fr; gap: var(--space-6)`; from 576px `grid-template-columns: 1fr 1fr; gap: var(--grid-gap)`. Two `<address class="office">` with `font-style: normal; white-space: pre-line` (observed `not-italic whitespace-pre-line`): first line (city) role Body 400 `--text-primary` wrapped in `<strong class="office__city">` with `font-weight: 400`, then address lines role Body S `--text-secondary-a11y`; copy `footer.offices[n]`.
  3. `.footer__bottom` `grid-column: 1 / -1; display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-4); margin-top: var(--space-16); padding-top: var(--space-4); border-top: var(--hairline)`: `<p class="copyright">` (role Body at mobile, Body S from 768 — observed `text-base md:text-sm font-light`, weight 300, color `--text-secondary-a11y`) copy `footer.copyright`; `<ul class="social">` `display: flex; flex-wrap: wrap; gap: var(--space-4); list-style: none; padding: 0; margin: 0` with four `<a>` same type and color, copy `footer.social[0..3]`; hover color `--text-primary`.
- **Responsive:** stacked below 768px; addresses on separate rows below 576px (observed "different rows below md"; build moves the split to 576px so the two short blocks sit side by side on large phones; spec).

### 8. Cookie notice (`#cookie`)

- **Purpose:** observed klaro consent bar, restyled; in the build it is a dismissible notice with no tracking behind it.
- **Box:** `position: fixed; bottom: 12px; left: 50%; transform: translateX(-50%); z-index: var(--z-cookie); width: calc(100% - 24px); background: var(--glass); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); box-shadow: var(--shadow-none)`; from 480px `border-radius: var(--radius-xl)`; from 768px `max-width: 25rem` (observed).
- **Contents:** `<p class="cookie__text">` role Body S, color `--text-primary`, `margin: 0 0 var(--space-2)`, copy `cookie.text`; `.cookie__actions` flex row `gap: var(--space-2)` with `<button class="mono-pill" data-cookie-accept>` copy `cookie.accept` and `<button class="mono-pill mono-pill--ghost" data-cookie-decline>` copy `cookie.decline`. Observed klaro button values (`background #000; color #fff; border-radius 1.5rem; padding 0.25rem 0.75rem`) match the mono pill.
- **Motion:** enter `opacity 0 → 1, translate(-50%, 1rem) → translate(-50%, 0)` 500ms `--ease-field` after 1200ms (spec); exit reverse 300ms then `hidden`.

### 9. Mobile menu (`#menu`)

- **Purpose:** nav for < 768px.
- **Box:** `position: fixed; inset: var(--header-h) 0 0 0; z-index: var(--z-menu); background: var(--bg-base); padding: var(--space-8) var(--gutter); display: flex; flex-direction: column; justify-content: space-between; opacity: 0; transition: opacity var(--dur-base) var(--ease-standard)`; `#menu.is-open { opacity: 1 }`; `hidden` attribute when closed.
- **Contents:** `<nav aria-label="Mobile">` → `<ul class="menu__list">` (`list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-3)`) of five `<a class="menu__link">` role H2 (`--fs-xl`, 400), color `--text-primary`, `display: flex; align-items: baseline; gap: var(--space-3)`, each prefixed by `<span class="mono">01</span>`–`05` in `--text-secondary-a11y`; bottom `<p class="menu__foot mono">` copy `menu.footer`, color `--text-secondary-a11y`.
- **Motion:** links rise with stagger (Animations → `menu-open`).

### DOM skeleton

```html
<body id="top">
  <a class="skip-link" href="#main"></a>
  <header id="site-header" class="site-header">
    <div class="site-header__inner">
      <a class="logo" href="#top"></a>
      <nav class="nav" aria-label="Primary">
        <ul class="nav__list">
          <li><a class="nav__link" href="#work" aria-current="page"></a></li>
          <li><a class="nav__link" href="#intro"></a></li>
          <li><a class="nav__link" href="#impact"></a></li>
          <li><a class="nav__link" href="#practice"></a></li>
          <li><a class="nav__link" href="#site-footer"></a></li>
        </ul>
      </nav>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu">
        <span class="menu-toggle__bar"></span><span class="menu-toggle__bar"></span>
        <span class="visually-hidden"></span>
      </button>
    </div>
  </header>
  <div id="menu" class="menu" hidden>
    <nav aria-label="Mobile">
      <ul class="menu__list">
        <li><a class="menu__link" href="#work"><span class="mono"></span></a></li>
        <!-- ×5 -->
      </ul>
    </nav>
    <p class="menu__foot mono"></p>
  </div>
  <main id="main">
    <section id="hero" class="hero" aria-roledescription="carousel" aria-label="">
      <div class="hero__slides">
        <a class="slide slide--1 is-active" href="#work" data-index="0" aria-label="">
          <div class="slide__media slide__media--1" aria-hidden="true"></div>
          <div class="slide__scrim" aria-hidden="true"></div>
          <span class="tag"><span class="tag__client"></span><span class="tag__sep" aria-hidden="true">·</span><span class="tag__title"></span></span>
        </a>
        <!-- slides 2–6: same structure, tabindex="-1" aria-hidden="true" -->
      </div>
      <div class="hero__overlay">
        <h1 class="hero__title"></h1>
        <div class="hero__controls">
          <button class="hero__pause mono-pill" type="button" aria-pressed="false"></button>
          <p class="hero__counter mono" aria-hidden="true"><span data-current>01</span> / <span data-total>06</span></p>
        </div>
      </div>
    </section>
    <section id="intro" class="intro" aria-label="">
      <div class="grid">
        <p class="eyebrow mono"></p>
        <p class="intro__text reveal"></p>
        <a class="text-link" href="#practice"></a>
      </div>
    </section>
    <section id="work" class="work" aria-labelledby="work-heading">
      <div class="grid work__head">
        <h2 id="work-heading" class="eyebrow mono"></h2>
        <p class="work__count mono" aria-live="polite"></p>
      </div>
      <div class="chips" role="group" aria-label="">
        <button class="chip" type="button" aria-pressed="true" data-filter="all"></button>
        <!-- space, brand, film, ai -->
      </div>
      <ul class="cards grid">
        <li class="card reveal" data-cat="film">
          <a class="card__link" href="#work">
            <div class="card__media card__media--1" aria-hidden="true"><span class="tag"></span></div>
            <div class="card__caption">
              <p class="card__title"><span class="card__client"></span> <span class="tag__sep" aria-hidden="true">·</span> <span class="card__project"></span></p>
              <p class="card__year mono"></p>
            </div>
          </a>
        </li>
        <!-- ×6 -->
      </ul>
    </section>
    <section id="practice" class="practice" aria-labelledby="practice-heading">
      <div class="grid">
        <h2 id="practice-heading" class="statement reveal"><em class="serif"></em></h2>
        <ol class="areas">
          <li class="area reveal"><span class="area__num mono"></span><h3 class="area__name"></h3><p class="area__desc"></p></li>
          <!-- ×4 -->
        </ol>
      </div>
    </section>
    <section id="impact" class="impact theme-blue" aria-labelledby="impact-eyebrow">
      <div class="grid">
        <p id="impact-eyebrow" class="eyebrow mono"></p>
        <p class="statement reveal"></p>
        <div class="impact__cta"><a class="mono-pill mono-pill--invert" href="#site-footer"></a></div>
      </div>
    </section>
  </main>
  <footer id="site-footer" class="site-footer">
    <div class="grid">
      <div class="footer__contact">
        <p class="eyebrow mono"></p>
        <span class="mono"></span><a class="footer__email" href="mailto:hello@studio.example"></a>
        <!-- ×3 -->
      </div>
      <div class="footer__offices">
        <address class="office"><strong class="office__city"></strong></address>
        <address class="office"><strong class="office__city"></strong></address>
      </div>
      <div class="footer__bottom">
        <p class="copyright"><span data-year></span></p>
        <ul class="social"><li><a href="#"></a></li><!-- ×4 --></ul>
      </div>
    </div>
  </footer>
  <div id="cookie" class="cookie" role="region" aria-label="" hidden>
    <p class="cookie__text"></p>
    <div class="cookie__actions">
      <button class="mono-pill" data-cookie-accept type="button"></button>
      <button class="mono-pill mono-pill--ghost" data-cookie-decline type="button"></button>
    </div>
  </div>
</body>
```

---

## Components

### Logo wordmark (`.logo`)

- **Anatomy:** plain text link, no image, no SVG.
- **Size:** 16px DM Sans 500, uppercase, tracking `0.45em`, `margin-right: -0.45em`, line-height 1.2; color `--text-primary`; `text-decoration: none`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | none | — |
| Hover | none | `--text-primary`, `opacity: 0.6` | none | none | `opacity var(--dur-nav) var(--ease-standard)` |
| Focus-visible | none | `--text-primary` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | none | — |
| Active / pressed | none | `opacity: 0.4` | none | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Nav link (`.nav__link`)

- **Anatomy:** text only; 40px tall flex box; 14px DM Sans 400; `text-decoration: none`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` at `opacity: 0.6` | none | none | `opacity var(--dur-nav) var(--ease-standard)` |
| Hover | none | `opacity: 1` | none | none | same |
| Focus-visible | none | `opacity: 1` | `outline: var(--focus-ring); outline-offset: 2px; border-radius: var(--radius-sm)` | none | — |
| Active / pressed | none | `opacity: 0.8` | none | none | — |
| Current (`aria-current="page"`) | none | `opacity: 1` | none | none | — |

No underline in any state.

### Menu toggle (`.menu-toggle`)

- **Anatomy:** 40×40 button, `background: transparent; border: 0; padding: 0`, two `.menu-toggle__bar` (16×2px, `--black`, `--radius-lg`, `display: block`), `display: grid; place-content: center; gap: 5px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | bars `--black` | none | bars flat | `transform var(--dur-base) var(--ease-field)` |
| Hover | transparent | bars `opacity: 0.6` | none | none | `opacity var(--dur-nav)` |
| Focus-visible | transparent | bars `--black` | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed | transparent | bars `opacity: 0.4` | none | none | — |
| Open (`aria-expanded="true"`) | transparent | bars `--black` | none | bar 1 `translateY(3.5px) rotate(45deg)`, bar 2 `translateY(-3.5px) rotate(-45deg)` | `transform var(--dur-base) var(--ease-field)` |

### Slide pill tag (`.tag`)

- **Anatomy:** `<span class="tag">` → `.tag__client` (uppercase, `--text-inverse`) + `.tag__sep` (`·`, `--text-muted`, `margin: 0 var(--space-1)`) + `.tag__title` (`--text-muted`).
- **Size:** `font: 400 var(--fs-pill)/1.2 var(--font-sans)`; `padding: 2px 8px` (observed `py-0.5 px-2` at 16px root, fixed in px); `border-radius: var(--radius-pill)`; `background: var(--bg-dark)`; `white-space: nowrap`; `max-width: calc(100% - 2 * var(--space-4)); overflow: hidden; text-overflow: ellipsis`; `display: inline-block`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-dark` | client `--text-inverse`, title `--text-muted` | none | none | `all var(--dur-nav)` |
| Hover (pill or parent slide/card, `(hover: hover)`) | `--bg-dark-hover` | unchanged | none | none | `all var(--dur-nav)` |
| Focus-visible (parent link focused) | `--bg-dark-hover` | unchanged | parent link carries the ring | none | — |
| Active / pressed | `--black` | unchanged | none | none | — |
| Current | n/a | n/a | n/a | n/a | n/a |

On project cards the tag is hidden (`opacity: 0`) until the card is hovered or focused (observed `group-hover:opacity-100`); on touch devices (`(hover: none)`) it is always visible.

### Mono pill button (`.mono-pill`)

- **Anatomy:** `<button>` or `<a>`; label only, no icon.
- **Size:** `font: 400 var(--fs-mono)/1 var(--font-mono)`; uppercase; `letter-spacing: var(--tr-small)`; `height: 1.5rem` (observed `h-6`); `min-height: 24px`; `padding: 0 var(--space-3)` (observed `px-3`); `display: inline-flex; align-items: center; border-radius: var(--radius-pill); border: 0; background: var(--black); color: var(--text-inverse); text-decoration: none; cursor: pointer`.
- **Variants:** `--invert` (background `--bg-base` — which is `#FFFFFF` outside `.theme-blue`; inside the band set explicitly `background: #FFFFFF; color: #0000FF`); `--ghost` (background transparent, text `--text-primary`, `box-shadow: inset 0 0 0 1px var(--text-primary)` — an inset border, not a drop shadow).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--black` | `--text-inverse` | none | none | `background-color var(--dur-nav) var(--ease-standard)` |
| Hover | `--bg-dark-hover` (spec) | `--text-inverse` | none | none | same |
| Focus-visible | `--black` | `--text-inverse` | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed | `--accent` | `--text-inverse` | none | none | — |
| Disabled | `--bg-elevated` | `--text-secondary-a11y` | none | none | `cursor: not-allowed` |

Invert variant states: default white/blue; hover `background: #F2F2F2`; focus ring white (`outline-color: var(--text-inverse)`); active `background: #000000; color: #FFFFFF`.

### Filter chip (`.chip`)

- **Anatomy:** a mono pill button with `aria-pressed`; same size as `.mono-pill`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (`aria-pressed="false"`) | `--bg-tag` | `--text-primary` | none | none | `background-color var(--dur-nav) var(--ease-standard), color var(--dur-nav)` |
| Hover | `--bg-dark` | `--text-inverse` | none | none | same |
| Focus-visible | unchanged | unchanged | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed (mouse down) | `--black` | `--text-inverse` | none | none | — |
| Current (`aria-pressed="true"`) | `--accent` | `--text-inverse` | none | none | — |

The blue current state is observed (`--color-tag-active: #0000FF`). Current wins over hover (`.chip[aria-pressed="true"]:hover` stays blue).

### Project card (`.card`)

- **Anatomy:** `li.card > a.card__link > (.card__media > .tag) + .card__caption > (p.card__title > .card__client + .tag__sep + .card__project) + p.card__year`.
- **Sizes:** media `width: 100%; aspect-ratio` per Blueprint table; `position: relative; overflow: hidden`; the gradient is painted on `.card__media::before { content: ""; position: absolute; inset: -4%; background: <recipe card.n>; animation: mediaDrift 14s var(--ease-standard) infinite alternate; }`; tag at `position: absolute; bottom: var(--space-4); right: var(--space-4)`. Caption `display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-4); margin-top: var(--space-2)`; title role Body S, `margin: 0`, client `--text-primary`, project `--text-secondary-a11y`; year role Mono label `--text-secondary-a11y`, `margin: 0`.
- **Link:** `display: block; color: inherit; text-decoration: none`.
- **Padding / border / radius:** none / none / `0`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | media recipe | as above | none | `translateY(0)` | `transform var(--dur-base) var(--ease-field)` |
| Hover (`@media (hover: hover)`) | media `filter: brightness(1.06)` (spec) | unchanged; tag `opacity: 1` | none | `translateY(-0.5rem)` (observed `hover:-translate-y-2`) | same |
| Focus-visible (on `.card__link`) | unchanged | unchanged; tag `opacity: 1` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | `translateY(-0.5rem)` | same |
| Active / pressed | unchanged | unchanged | none | `translateY(-0.25rem)` | `var(--dur-fast)` |
| Filtered out (`.is-hidden`) | — | — | — | `display: none` | — |

The hover lift is on `.card__link` (not on the `li`) so the `.reveal` transform on the `li` and the hover transform never fight.

### Text link (`.text-link`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary`, `text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em` | none | none | `color var(--dur-nav)` |
| Hover | none | `--accent` | none | none | same |
| Focus-visible | none | `--accent` | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed | none | `--black` | none | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Footer email (`.footer__email`)

- Role Lede, `--text-primary`, `display: block; width: fit-content; max-width: 100%; overflow-wrap: anywhere; margin-top: var(--space-1)`; underline only on hover/focus (`text-decoration-thickness: 1px; text-underline-offset: 0.15em`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary`, no underline | none | none | `color var(--dur-nav)` |
| Hover | none | `--accent`, underline | none | none | same |
| Focus-visible | none | `--accent`, underline | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed | none | `--black` | none | none | — |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Theme band (`.theme-blue`)

```css
.theme-blue {
  --bg-base: #0000FF;
  --text-primary: #FFFFFF;
  --text-secondary: #FFFFFF;
  --text-secondary-a11y: #FFFFFF;
  --border: #4B4CFF;
  background: var(--bg-base);
  color: var(--text-primary);
}
.theme-blue :focus-visible { outline-color: #FFFFFF; }
```

Focus rings inside the band switch to white (a blue ring on blue is invisible).

### Cookie notice (`.cookie`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden (initial / dismissed) | — | — | — | `translate(-50%, 1rem)`, `opacity: 0` | — |
| Shown (`.is-visible`) | `--glass` + blur 10px | `--text-primary` | none | `translate(-50%, 0)`, `opacity: 1` | `opacity 500ms var(--ease-field), transform 500ms var(--ease-field)` |
| Button hover | see Mono pill | | | | |
| Focus-visible inside | — | — | ring on the focused button | — | — |
| Leaving (`.is-leaving`) | — | — | — | `translate(-50%, 1rem)`, `opacity: 0` | `300ms var(--ease-standard)` |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js (App Router) | not in dump | `_next/static/TmV2Va_RWfoEFkInSqLQu/_buildManifest.js`, `_ssgManifest.js` | SSG manifest 464 B; client middleware manifest `{}` |
| Turbopack runtime | not in dump | `js/turbopack-768860441dc77502.js`, `turbopack-e8674b75a1ba737b.js`, `turbopack-1cab34a5887f513b.js` (10 chunks, ~10 KB each) | bundler runtime |
| React | bundled | inferred from `_next/static/chunks/*.js` | not directly visible |
| Tailwind CSS | v3.4 (utility shape) | `tools/tmp/field/css/db1fba58d4d4ce67__f2a8c7a8.css` (60 KB, minified) | custom screens 576/768/992/1200/1440 |
| Klaro (cookie consent) | v0.7 (CSS shape) | `.klaro .cookie-notice .cn-body .cm-btn` rules | restyled to the site's pills |
| Vercel Speed Insights | present | `js/script__e940e467.js` (12 KB) from `/_vercel/speed-insights/script.js` | analytics |
| Vercel Web Analytics | present | `js/script__63d0b617.js` (2.5 KB) from `/_vercel/insights/script.js` | analytics |
| Sanity (CMS) | inferred | `__NEXT_DATA__` keys `_type`, `_id`, `_rev`; `_next/data/.../work.json` | content source |
| Cloudinary | media CDN | every media URL starts `https://res.cloudinary.com/field-systems/…` | transforms `c_limit,w_2560,f_auto,q_90` |
| GSAP / Lottie / R3F / Three.js | — | not present | no timeline or 3D library |

**Build allowances:** none. The sample MUST be vanilla JS (one IIFE). The original's motion is CSS transitions toggled by inline styles, so no library carries a signature trait. Analytics, consent and CMS scripts MUST NOT be loaded. With JS disabled the page renders fully: slide 1 visible, all `.reveal` elements visible (see Behavior → No-JS baseline).

---

## Animations (Catalog)

### CSS @keyframes

No `@keyframes` exist in the original stylesheet (observed). All original motion is `transition` on inline styles and Tailwind utilities (`transition`, `transition-all`, `transition-opacity`, `duration-200`, `duration-300`, `ease-in-out`, `ease-out`). The build adds three keyframes, all (spec):

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `fieldRise` | `showcase/css/field/style.css` (spec) | 500 / 1000 / 1500ms | `var(--ease-field)` | page load, hero H1 + tags + controls |
| `mediaDrift` | `showcase/css/field/style.css` (spec) | 14s, infinite alternate | `var(--ease-standard)` | always on slide/card media (stand-in for video) |
| `menuItemIn` | `showcase/css/field/style.css` (spec) | 500ms | `var(--ease-field)` | `.menu.is-open` children |

```css
@keyframes fieldRise {
  from { opacity: 0; transform: translateY(var(--rise-distance)); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes mediaDrift {
  from { transform: scale(1) translate3d(0, 0, 0); background-position: 0% 50%; }
  to   { transform: scale(1.04) translate3d(-1%, -1%, 0); background-position: 100% 50%; }
}

@keyframes menuItemIn {
  from { opacity: 0; transform: translateY(1.5rem); }
  to   { opacity: 1; transform: translateY(0); }
}
```

Load-state CSS (spec):

```css
.js .hero__title,
.js .hero__controls,
.js .slide .tag { opacity: 0; }
.js.is-loaded .hero__title    { animation: fieldRise var(--dur-rise-2) var(--ease-field) 150ms both; }
.js.is-loaded .hero__controls { animation: fieldRise var(--dur-rise-2) var(--ease-field) 450ms both; }
.js .slide.is-active .tag.tag--in { animation: fieldRise var(--dur, 500ms) var(--ease-field) 300ms both; }

.js .reveal {
  opacity: 0;
  transform: translateY(var(--rise-distance));
  transition: opacity var(--dur-fade) var(--ease-field) var(--delay, 0ms),
              transform var(--dur, 1000ms) var(--ease-field) var(--delay, 0ms);
}
.js .reveal.is-in { opacity: 1; transform: none; }
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| none (inline styles, observed) | hero cross-fade | timer | stacked slides, opacity toggled; per-slide `transition: transform 0.5s/1s/1.5s, opacity 1s` |
| none (observed) | slide enter | first paint | `transform: translateY(3rem)` → `0`, `cubic-bezier(0.25, 1, 0.5, 1)` |
| CSS `:hover` (observed) | nav link | hover | `opacity 0.5 → 1`, 200ms `ease-in-out` |
| CSS `:hover` (observed) | pill hover | hover | `#202020 → #303030`, 200ms |
| Klaro (observed) | cookie dismiss | click | fades out; detail not observed |
| vanilla (spec) | `field-load` | `DOMContentLoaded` | timeline below |
| vanilla (spec) | `reveal` | IntersectionObserver | below-fold rise |
| vanilla (spec) | `menu-open` | toggle click | below |

**Timeline `field-load` (spec, mirrors the observed durations):** `html` gets class `is-loaded` on `DOMContentLoaded`; CSS then runs `fieldRise`.

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 1000 | `.slide.is-active` | opacity 0 → 1 | `--ease-field` | — |
| 150 | 1000 | `.hero__title` | opacity 0 → 1, translateY 3rem → 0 | `--ease-field` | — |
| 300 | 500 | `.slide.is-active .tag` | opacity 0 → 1, translateY 3rem → 0 | `--ease-field` | — |
| 450 | 1000 | `.hero__controls` | opacity 0 → 1, translateY 3rem → 0 | `--ease-field` | — |
| 600 | 300 | `#site-header .nav__link` | opacity 0 → 0.6 | `--ease-standard` | 60ms each |

**Timeline `reveal` (spec):** each `.reveal` starts `opacity: 0; transform: translateY(var(--rise-distance))`. When ≥ 15 % visible, add `.is-in`; CSS transitions opacity over `--dur-fade` and transform over `--dur`, where `--dur` is set inline by JS from index `i` within its parent: `[500, 1000, 1500][i % 3]` ms (the observed 0.5s / 1s / 1.5s wave). `--delay` = `min(i × 80, 400)` ms.

**Timeline `menu-open` (spec):** on open, menu fades `opacity 0 → 1` 300ms `--ease-standard`; each `.menu__link` runs `menuItemIn` 500ms `--ease-field` with delay `100 + i × 60` ms (i = 0..4); `.menu__foot` delay 450ms.

**Cross-fade step (spec interval, observed transition):** every 5000ms: outgoing slide `opacity 1 → 0` 1000ms `--ease-field`; incoming slide `opacity 0 → 1` 1000ms `--ease-field` (simultaneous); incoming `.tag` re-runs `fieldRise` with duration `[500, 1000, 1500][index % 3]` ms.

### Page transitions

N/A for the one-page sample. The original uses default Next.js navigation (no route transition observed).

---

## Behavior & State

### No-JS baseline

- **Elements:** `html`, `.reveal`, `.slide`.
- **State:** `<html class="no-js">` in markup; the first line of `script.js` replaces it with `js`.
- **Rules:** hidden-until-revealed styles apply only under `.js` (`.js .reveal { opacity: 0; … }`). Under `.no-js` slide 1 is visible, other slides hidden, all reveals visible, cookie notice stays `hidden`, menu toggle hidden and nav shown at all widths with `flex-wrap: wrap` and `gap: 12px`.

### Hero carousel

- **Elements:** `#hero`, `.hero__slides .slide` (6), `.hero__pause`, `[data-current]`.
- **State:** `index = 0`, `timer = null`, `paused = false` (user), `hoverPaused = false`, `HOLD = 5000` (spec). Classes: `.slide.is-active`; `#hero.is-paused`.
- **Events:**
  1. `DOMContentLoaded` → set `--dur` on each slide's `.tag` from `[500,1000,1500][i % 3]`; add `.tag--in` to slide 0's tag; `schedule()`.
  2. `setTimeout` chain every `HOLD` → `go(index + 1)`.
  3. `mouseenter` / `focusin` on `#hero` → `hoverPaused = true`, `clearTimeout(timer)`; `mouseleave` / `focusout` (when `relatedTarget` is outside `#hero`) → `hoverPaused = false`, `schedule()`.
  4. `click` `.hero__pause` → toggle `paused`; `aria-pressed` and visible label switch between `hero.pause` / `hero.play`; toggle `#hero.is-paused`; `schedule()` or `clearTimeout`.
  5. `visibilitychange` → `clearTimeout` when `document.hidden`, `schedule()` otherwise.
  6. Touch: `touchstart` stores `x0`; `touchend` computes `dx`; if `|dx| > 40` → `go(index + (dx < 0 ? 1 : -1))`.
- **Pseudo-code:**
  1. `schedule()`: `clearTimeout(timer)`; if `!paused && !hoverPaused && !document.hidden` → `timer = setTimeout(() => go(index + 1), HOLD)`.
  2. `go(n)`: `n = (n + 6) % 6`; if `n === index` return.
  3. Old slide: remove `.is-active`; set `aria-hidden="true"`, `tabindex="-1"`; remove `.tag--in` from its tag.
  4. New slide `n`: add `.is-active`; remove `aria-hidden`; set `tabindex="0"`; restart tag rise: `void tag.offsetWidth; tag.classList.add("tag--in")`.
  5. Counter: `String(n + 1).padStart(2, "0")`; `index = n`; `schedule()`.
- **Edge cases:** reduced motion → fades are instant (`transition-duration: 0.01ms`) and the carousel starts paused with the button reading `hero.play` (spec); resize needs no handling (absolute layers); only one timer may exist (always `clearTimeout` before setting); keyboard focus moving into the hero pauses rotation so focus never lands on a slide that fades out.

### Header scrolled state

- **Elements:** `html`, `#site-header`.
- **State:** `html.is-scrolled` when `window.scrollY > 4`.
- **Events:** `scroll` (passive) → rAF-throttled check → toggle class.
- **Effect:** header `border-bottom-color: var(--border)`.
- **Edge cases:** check once on load (deep links / restored scroll).

### Mobile menu

- **Elements:** `.menu-toggle`, `#menu`, `.menu__link`.
- **State:** `open = false`; `html.menu-open` (sets `overflow: hidden` on `body`); `#menu.is-open`; `aria-expanded` on the toggle.
- **Events:**
  1. `click` toggle → `setOpen(!open)`.
  2. `click` any `.menu__link` → `setOpen(false)` then the anchor jump proceeds.
  3. `keydown` `Escape` while open → `setOpen(false)`; focus returns to the toggle.
  4. `keydown` `Tab` while open → focus trap cycling toggle → links → toggle (Shift+Tab reverses).
  5. `matchMedia("(min-width: 768px)")` `change` → if matches and open, `setOpen(false)`.
- **Pseudo-code `setOpen(v)`:** if v: remove `hidden`, next frame add `.is-open`, set `aria-expanded="true"`, label `menu.close`, `html.menu-open`, focus first link. Else: remove `.is-open`, set `aria-expanded="false"`, label `menu.open`, remove `html.menu-open`, after 300ms set `hidden`.
- **Edge cases:** reduced motion → no item stagger; no-JS → toggle hidden, inline nav shown.

### Scroll reveals

- **Elements:** `.reveal` (intro text, cards, statements, areas).
- **State:** `.is-in` per element; one observer instance.
- **Events:** `IntersectionObserver` with `threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"`; on intersect add `.is-in` and `unobserve`.
- **Pseudo-code:** for each parent, for each `.reveal` child at index `i`: `el.style.setProperty("--dur", [500,1000,1500][i % 3] + "ms")`; `el.style.setProperty("--delay", Math.min(i * 80, 400) + "ms")`; `io.observe(el)`.
- **Edge cases:** no `IntersectionObserver` → add `.is-in` to all immediately; reduced motion → add `.is-in` to all immediately; elements already in view on load reveal in the first frame.

### Work filter

- **Elements:** `.chip[data-filter]`, `.card[data-cat]`, `.work__count`.
- **State:** `filter = "all"`.
- **Events:** `click` chip → set `aria-pressed="true"` on it, `"false"` on others; `filter = chip.dataset.filter`; for each card toggle `.is-hidden` when `filter !== "all" && card.dataset.cat !== filter`; update count text to the visible number zero-padded + ` projects` (e.g. `03 projects`; `01 project` singular).
- **Pseudo-code:** cards becoming visible: remove `.is-in`, then on the next `requestAnimationFrame` add it back so they rise again.
- **Edge cases:** every filter in the copy deck maps to ≥ 1 card (space 3, brand 1, film 1, ai 1); column spans from the Blueprint table stay as authored for visible cards (gaps in the grid are acceptable, spec).

### Cookie notice

- **Elements:** `#cookie`, `[data-cookie-accept]`, `[data-cookie-decline]`.
- **State:** `localStorage["field-sample-consent"]` ∈ `"accepted" | "declined" | null`.
- **Events:** on load, if null → remove `hidden`, after 1200ms add `.is-visible`. Click either button → store value, add `.is-leaving`, after 300ms set `hidden`. If focus was inside the notice, move focus to `#main` (`tabindex="-1"` on `main`).
- **Edge cases:** `localStorage` throws (private mode) → `try/catch`, treat as null and show; nothing else is stored or sent.

### Footer year

- `[data-year]` text = `new Date().getFullYear()`.

---

## Assets

### 3D models

N/A — none in the dump (`models/` empty; no `.glb`, `.gltf`, `.usdz`, `.fbx` references).

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| DM Sans | 100–1000 + italic (variable `opsz 9..40`) | woff2 | Google Fonts | no |
| DM Mono | 300, 400, 500 + italic | woff2 | Google Fonts | no |
| Signifier | 300 | woff2 | `tools/tmp/field/fonts/signifier-light__77dd17ff.woff2` (52 KB), CSS `src: url(/signifier-light.woff2)` | yes |

Two preloaded woff2 files in `tools/tmp/field/playwright/fonts/` (`aFTU7PB1QTsUX8KYthqQBA__9ad76cd0.woff2` 14.8 KB, `rP2Hp2ywxg089UriCZOIHQ__1c49a6eb.woff2` 62.7 KB) are Google-hosted DM Sans / DM Mono subsets.

### Images

All originals served from `https://res.cloudinary.com/field-systems/image/upload/c_limit,w_2560/f_auto/q_90/v1/...`; local copies in `tools/tmp/field/playwright/images/` (two sizes per asset).

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `playwright/images/260430_hero-image__ddbad786` | image | not recorded | 98.6 KB | `…/IO/Work/IBM/GRAMMY%20Museum/260430_hero-image` | museum interface still (+ 3.2 KB preview) |
| `playwright/images/FIELD_IBMFerrari_cover__e2392116` | image | not recorded | 47.6 KB | `…/IO/Work/IBM%20x%20Ferrari/cover` | motorsport cover (+ 2.4 KB preview) |
| `playwright/images/field_IBM_sports_club_image_01__d200d426` | image | not recorded | 460 KB | `…/IO/Work/IBM%20Sports%20Club/Summary/images/…` | sports club still |
| `playwright/images/google-muuto-a-space-for-being-…__b29552a0` | image | 1704×1138 (from filename) | 54.8 KB | `…/IO/Work/Google/A%20Space%20for%20Being%20(Sensing%20Places)/…` | spatial installation (+ 3.2 KB preview) |
| `playwright/images/hero_applied__cf268ebb` | image | not recorded | 480 KB | `…/IO/Work/Applied%20Intuition/Seeing%20in%20Gamma/hero_applied` | autonomy visual (+ 4.0 KB preview) |
| (rendered `<img>`) | image | 2256×1269 | — | Cloudinary | generic `alt` observed; establishes 16:9 |

`tools/tmp/field/images/` is empty (static pass captured no rasters).

### SVGs & icons

- Inline SVGs in HTML: none (not observed). Standalone SVG files: none (`svgs/` empty). Icon font / sprite: none.
- Hamburger is a 2px `<div>`, not SVG.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/media/Field_Kia_OppositesUnited_15sec_V10__1c8aa700` | MP4 H.264, 2.4 MB | 15.04s, 3840×2160, no audio; primary hero slide |
| `playwright/media/heroMain_v01-5__41ad84b7` | video, 2.3 MB | secondary hero clip |
| `playwright/media/ibm-quantum-cropped__e2bfbfa2` | video, 605 KB | quantum project clip |
| `playwright/media/new_260504_animation_night_day_detail1__a24a3742` | video, 2.6 MB | day/night architectural animation |
| `playwright/media/On_Store_NYC_Long__39af7e2f` | video, 14.2 MB | retail store film (largest asset) |
| `html/asset_114__d62c1399` | HTML, 323 KB | homepage document |
| `playwright/other/*.json` | JSON feeds | `work` 134 KB, `practice` 203 KB, `profile` 55 KB, `impact` 100 KB, `contact` 6 KB, `index` 284 KB, `ibm-quantum` 249 KB |

All hero videos are `autoplay loop muted playsinline`.

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Slide 1 (product film, night city) | CSS gradient | `.slide__media--1 { background: radial-gradient(120% 90% at 75% 15%, #3A4A8C 0%, rgba(58, 74, 140, 0) 55%), linear-gradient(160deg, #0B1026 0%, #141B3D 45%, #05070F 100%); background-size: 140% 140%; }` |
| Slide 2 (museum interface) | CSS gradient + grid lines | `background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0 1px, transparent 1px 64px), radial-gradient(80% 70% at 30% 40%, #8A3B1E 0%, rgba(138, 59, 30, 0) 60%), linear-gradient(180deg, #1C0F0A 0%, #2B1710 100%)` |
| Slide 3 (autonomy visual) | CSS conic gradient | `background: conic-gradient(from 210deg at 60% 55%, #0E2A2A 0deg, #1F6F66 90deg, #0A1414 200deg, #0E2A2A 360deg); background-size: 140% 140%` |
| Slide 4 (brand system) | flat blue field + circle | `background: radial-gradient(circle at 70% 45%, #FFFFFF 0 9%, rgba(255, 255, 255, 0) 9.2%), linear-gradient(135deg, #0000FF 0%, #0A0AB8 100%)` |
| Slide 5 (retail film) | warm gradient | `background: linear-gradient(200deg, #D9C7B0 0%, #8C735A 40%, #2A2119 100%)` |
| Slide 6 (spatial installation) | soft light study | `background: radial-gradient(60% 50% at 40% 35%, #F2EEE6 0%, rgba(242, 238, 230, 0) 70%), linear-gradient(180deg, #6E6A63 0%, #23211E 100%)` |
| Card media 1–6 | reuse slide recipes 1–6 in the same order | `.card__media--n::before` shares `.slide__media--n` background; drift via `::before` with `inset: -4%` so `overflow: hidden` crops it |
| Hero video motion | `mediaDrift` keyframes | 14s, `infinite alternate`, off under reduced motion |
| Logo | text wordmark | `brand.wordmark` in DM Sans 500, 16px, uppercase, tracking `0.45em` |
| Signifier serif | Newsreader 300 | via the Google Fonts link above |
| Favicon | SVG data URI | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%230000FF'/%3E%3C/svg%3E` |
| OG image | omitted | no `og:image` meta in the sample |

White H1 contrast: the H1 sits in the bottom third, where every recipe resolves to a dark stop (`#05070F`, `#2B1710`, `#0A1414`, `#0A0AB8`, `#2A2119`, `#23211E`) and the `--scrim` adds `rgba(0,0,0,0.45)` on top; white on each of those stops is above 7:1.

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- One property per transition (opacity, transform, or background-color). Nothing bounces, spins or animates per frame except the slow `mediaDrift` stand-in.
- Entrances: `var(--ease-field)` = `cubic-bezier(0.25, 1, 0.5, 1)` (observed slow-out curve). Utility toggles: `var(--ease-standard)` = `cubic-bezier(0.4, 0, 0.2, 1)` (Tailwind default).
- Durations: `--dur-fast` 150ms (utility toggles), `--dur-nav` 200ms (nav, pills), `--dur-base` 300ms (header, menu, card lift), `--dur-rise-1/2/3` 500/1000/1500ms (entrances), `--dur-fade` 1000ms (cross-fade).
- Distance: entrances always travel `--rise-distance` = `3rem` upward.

### Specific behaviors

- **Nav link hover:** opacity `0.6 → 1`, 200ms, `--ease-standard`.
- **Pill tag hover:** background `#202020 → #303030`, 200ms `all`.
- **Card hover:** `translateY(0 → -0.5rem)` 300ms `--ease-field`; tag fades `opacity 0 → 1` 200ms; only inside `@media (hover: hover)`.
- **Chip hover:** background `--bg-tag → --bg-dark`, color black → white, 200ms.
- **Mono pill press:** background → `--accent` while `:active`.
- **Hero cross-fade:** 1000ms opacity, both slides simultaneously, every 5000ms (spec interval).
- **Reveals:** opacity 1000ms + translateY 3rem over 500/1000/1500ms cycling, `--ease-field`, threshold 0.15.
- **Cursor:** default system cursor; `cursor: pointer` on links/buttons only. No custom cursor (not observed).
- **Smooth scroll:** `html { scroll-behavior: smooth; scroll-padding-top: var(--header-h); }` (spec), disabled under reduced motion.

### Reduced motion

`@media (prefers-reduced-motion: reduce)` (not observed in the original; the build adds it):

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  .js .reveal { opacity: 1; transform: none; }
  .slide__media, .card__media::before { animation: none; }
}
```

JS: `const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")`. If `reduce.matches`: carousel starts paused (button shows `hero.play`), all `.reveal` get `.is-in` immediately, menu opens without stagger. Listen for `change` and apply the same.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Base (mobile) | default | 16px (`1rem` @16) | 12 (most spans `1 / -1`) | root 16px; H1 36px; menu toggle; pill tag bottom-left; cards stacked; counter hidden < 576 |
| sm | `(min-width: 576px)` | 16px | 12 | cards 3–5 pair up (6 + 6 cols); office blocks side by side; hero counter shown |
| md | `(min-width: 768px)` | 20px (`1rem` @20) | 12 | root 20px; H1 `3rem` = 60px; nav inline, toggle hidden; pill tag bottom-right; footer two columns; cookie max-width 25rem |
| lg | `(min-width: 992px)` | 20px | 12 | cards 1–2 half width, 3–5 thirds; practice list on cols 5–12; statements on cols 1–8/1–9 |
| xl | `(min-width: 1200px)` | 24px (`1rem` @24) | 12 | root 24px; H1 72px; intro on cols 1–7; H1 on cols 1–8 |
| 2xl | `(min-width: 1440px)` | 24px | 12 | content capped at 1800px; no layout change |

Per section:

- **Header:** height fixed 50px everywhere; nav ↔ toggle swap at 768px.
- **Hero:** height `calc(100svh - 50px)`, min 420px; H1 36 → 60 → 72px; tag position swap at 768px.
- **Intro:** span 12 → 9 → 7 columns.
- **Work:** see Blueprint span table; chip row wraps.
- **Practice:** stacked < 992px; split ≥ 992px.
- **Impact:** padding only.
- **Footer:** stacked < 768px; two columns ≥ 768px; offices stacked < 576px.
- **320px:** nothing overflows horizontally. Do not hide bugs with `overflow-x: hidden` on `body`; instead every grid child has `min-width: 0`, pill tags truncate with ellipsis, emails use `overflow-wrap: anywhere`, the H1's longest word is ≤ 9 characters at 36px, and the chip row wraps.
- **Touch (`(hover: none)`):** card tags always visible; no card lift; tap = focus styles; swipe on hero changes slide.

---

## Content & Voice

- **Tone:** confident, editorial, unhurried. Statements read like a studio manifesto: one idea per sentence, no exclamation marks, no buzzword stacks.
- **Sentence length:** hero is one short noun phrase (≈ 35–40 characters, two lines); intro is one long sentence (≈ 140–170 characters) with a single em dash; area descriptions 80–110 characters.
- **Capitalization:** sentence case for body and section headings; hero H1 in title case (observed); all caps only in mono labels and client names in pill tags.
- **Punctuation:** em dash `—` inside sentences; middot `·` as the tag separator; `+` used as an "and" in the studio's self-description.
- **CTA vocabulary:** no sales CTAs. Links are nouns (Work, Profile, Contact) or plain email addresses.
- **Names:** clients, projects and people in the sample are fictional.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | FIELD.IO — Design study sample | 30 |
| `meta.description` | meta description | A one-page study of an editorial studio portfolio: rem-scaled type, cross-fading work, one blue. | 96 |
| `skip.label` | `.skip-link` | Skip to content | 15 |
| `brand.wordmark` | `.logo` | FIELD.IO | 8 |
| `nav.work` | nav 1 | Work | 4 |
| `nav.profile` | nav 2 | Profile | 7 |
| `nav.impact` | nav 3 | Impact | 6 |
| `nav.practice` | nav 4 | Practice | 8 |
| `nav.contact` | nav 5 | Contact | 7 |
| `menu.open` | toggle label | Open menu | 9 |
| `menu.close` | toggle label | Close menu | 10 |
| `menu.footer` | `.menu__foot` | London · Berlin · Since 2009 | 28 |
| `hero.label` | `#hero` `aria-label` | Selected work | 13 |
| `hero.title` | `#hero h1` | Designing Futures That Learn and Move | 37 |
| `hero.pause` | `.hero__pause` | Pause | 5 |
| `hero.play` | `.hero__pause` | Play | 4 |
| `slides[0]` | slide 1 tag (client · title) | Halden Motors · Signal Night | 28 |
| `slides[1]` | slide 2 tag | Orrery Museum · Listening Room | 30 |
| `slides[2]` | slide 3 tag | Northvane · Seeing Through Fog | 30 |
| `slides[3]` | slide 4 tag | Kessling Labs · Identity System | 31 |
| `slides[4]` | slide 5 tag | Tallow & Finch · Flagship Store | 31 |
| `slides[5]` | slide 6 tag | Meridian Grid · Quiet Pavilion | 30 |
| `slides[n].aria` | slide link `aria-label` | `<client> — <title>, slide n of 6` | — |
| `intro.label` | `#intro` `aria-label` | Studio introduction | 19 |
| `intro.eyebrow` | `#intro .eyebrow` | Studio | 6 |
| `intro.body` | `.intro__text` | We shape places, brands and machines that respond to the people inside them — systems built to notice, adapt and stay useful as the world around them keeps changing. | 166 |
| `intro.link` | `.text-link` | How we work | 11 |
| `work.heading` | `#work-heading` | Selected work | 13 |
| `work.count` | `.work__count` | 06 projects | 11 |
| `work.filterLabel` | `.chips` `aria-label` | Filter projects | 15 |
| `work.filter.all` | chip 1 (`all`) | All | 3 |
| `work.filter.space` | chip 2 (`space`) | Spaces | 6 |
| `work.filter.brand` | chip 3 (`brand`) | Brand | 5 |
| `work.filter.film` | chip 4 (`film`) | Film | 4 |
| `work.filter.ai` | chip 5 (`ai`) | Applied AI | 10 |
| `cards[0]` | card 1 (`film`) | Halden Motors · Signal Night · 2026 | — |
| `cards[1]` | card 2 (`space`) | Orrery Museum · Listening Room · 2026 | — |
| `cards[2]` | card 3 (`ai`) | Northvane · Seeing Through Fog · 2025 | — |
| `cards[3]` | card 4 (`brand`) | Kessling Labs · Identity System · 2025 | — |
| `cards[4]` | card 5 (`space`) | Tallow & Finch · Flagship Store · 2024 | — |
| `cards[5]` | card 6 (`space`) | Meridian Grid · Quiet Pavilion · 2024 | — |
| `practice.title` | `#practice-heading` | One studio for strategy, design and engineering, working as a single *continuous practice*. | 89 |
| `practice.areas[0]` | area 1 (num · name · desc) | 01 · Spatial experience · Environments, exhibitions and retail spaces that answer to light, sound and presence. | — |
| `practice.areas[1]` | area 2 | 02 · Brand systems · Identity languages built to flex across screens, products and buildings without losing tone. | — |
| `practice.areas[2]` | area 3 | 03 · Applied AI · Perception, generative tools and realtime systems placed directly in front of visitors. | — |
| `practice.areas[3]` | area 4 | 04 · Film and motion · Direction, simulation and sound for launch films that carry an idea past the gallery wall. | — |
| `impact.eyebrow` | `#impact .eyebrow` | Impact | 6 |
| `impact.statement` | `#impact .statement` | Every system we ship is measured by how long it stays useful, not by how loudly it launches. | 92 |
| `impact.cta` | `#impact .mono-pill` | Start a conversation | 20 |
| `footer.contactLabel` | footer eyebrow | Contact | 7 |
| `footer.emailLabels` | email labels | New work / Collaborations / Press | — |
| `footer.emails` | footer emails | hello@studio.example / projects@studio.example / press@studio.example | — |
| `footer.offices[0]` | office 1 | London ↵ Unit 4, Example Yard ↵ London ZZ1 1AA ↵ United Kingdom | — |
| `footer.offices[1]` | office 2 | Berlin ↵ Musterhof 12 ↵ 10999 Berlin ↵ Germany | — |
| `footer.copyright` | `.copyright` | © FIELD.IO <year> · design study sample | 37 |
| `footer.social` | `.social` | Instagram / LinkedIn / X / Privacy (all `href="#"`) | — |
| `cookie.label` | `#cookie` `aria-label` | Cookie notice | 13 |
| `cookie.text` | `.cookie__text` | This sample stores one choice in your browser and nothing else. | 63 |
| `cookie.accept` | accept button | Accept | 6 |
| `cookie.decline` | decline button | Decline | 7 |

`↵` marks a line break inside `<address>` (literal newlines; `white-space: pre-line`). In `practice.title` the asterisks mark the `<em class="serif">` span; do not print them. Office addresses are fictional placeholders (the original's real street addresses are not reproduced).

---

## Information Architecture

Routes observed (each a `__NEXT_DATA__` feed plus page render):

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | homepage: hero, intro, work, practice/impact, contact footer | the page itself |
| `/work` | case-study index (14+ project records with `client.title`, per-project `accentColor`, `heroMedia`, `modules`) | `#work` |
| `/work/[slug]` | case study (modules: cover, mediaModule, textModule, bigText, iframe, credits, subprojects, executiveSummary) | cards link to `#work` |
| `/profile` | studio profile | nav → `#intro` |
| `/impact` | studio philosophy | nav → `#impact` |
| `/practice` | practice areas (editorialSeries, editorialBlockContent, editorialFullWidthBlock, mediaModule) | nav → `#practice` |
| `/contact` | three mailto links + two office addresses | nav → `#site-footer` |
| `/privacy-policy` | linked from footer | `href="#"` |

External links (careers, social) become `href="#"` in the sample. All in-page links use anchors; no link leaves the page.

---

## Accessibility

- **Color contrast:** see Color → Pairings. Every text pairing used in the build is ≥ 4.5:1 except `--text-secondary` `#8C8C8C`, which the build uses only at ≥ 24px regular (3.36:1 passes large text). The original's 10px muted `#8F8F8F` pill titles sit on `#202020` (5.04:1) — kept. White H1 on the scrimmed media bottom third is ≥ 7:1.
- **Original shortfalls and build fixes:**
  - Original has `.focus\:outline-0:focus { outline-width: 0 }` and no `:focus-visible` style → build adds a visible ring everywhere.
  - Original nav at `opacity: 0.5` (≈ 3.95:1) → build uses `0.6` (5.74:1).
  - Original carousel auto-rotates with no pause and slides lack accessible names → build adds `.hero__pause`, pauses on hover/focus, and names each slide link.
  - Original image `alt` is a generic studio name → build uses CSS backgrounds marked decorative and puts names in link text.
  - No skip link, no reduced-motion rules observed → build adds both.
- **Focus indicators:** `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }`; inside `.theme-blue` and on hero media `outline-color: #FFFFFF`; `:focus:not(:focus-visible) { outline: none; }`.
- **Keyboard:** order = skip link → logo → nav (or toggle) → active slide link → pause button → intro link → chips → cards → impact CTA → footer emails → social → cookie buttons. Inactive slides are `tabindex="-1"`. Menu traps focus while open; `Escape` closes it and returns focus to the toggle.
- **Landmarks:** `<header>` (banner), `<nav aria-label="Primary">`, `<nav aria-label="Mobile">` inside `#menu`, `<main id="main" tabindex="-1">`, `<footer>` (contentinfo), `#cookie` `role="region" aria-label="Cookie notice"`. One `<h1>` (hero); `<h2>` for work and practice; `<h3>` for areas.
- **Carousel semantics:** `#hero` `aria-roledescription="carousel" aria-label="Selected work"`; each slide link `aria-label="<client> — <title>, slide n of 6"`; counter is `aria-hidden="true"`.
- **Live regions:** `.work__count` is `aria-live="polite"` so filter results are announced.
- **Motion:** see Reduced motion.
- **Alt text:** no `<img>` elements; media are CSS backgrounds in `aria-hidden="true"` divs. The middot is `aria-hidden`.
- **Target size:** all interactive elements ≥ 24×24px (mono pills `min-height: 24px`; nav links 40px tall; toggle 40×40).

---

## Build Specification

### Files

- `showcase/html/field/index.html` — links `../../css/field/style.css`
  and `../../js/field/script.js` (two levels up, exactly).
- `showcase/css/field/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/field/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FIELD.IO — Design study sample</title>
  <meta name="description" content="A one-page study of an editorial studio portfolio: rem-scaled type, cross-fading work, one blue.">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%230000FF'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=Newsreader:opsz,wght@6..72,300&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/field/style.css">
  <script src="../../js/field/script.js" defer></script>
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

1. Write `index.html` from the Head block and the DOM skeleton; fill every string from the Copy deck.
2. In `style.css`, paste the Design Tokens block (including the root font-size media queries) first.
3. Add base styles: `*, *::before, *::after { box-sizing: border-box; }`, `body { margin: 0; font: 400 var(--fs-base)/var(--lh-tight) var(--font-sans); letter-spacing: var(--tr-body); color: var(--text-primary); background: var(--bg-base); -webkit-font-smoothing: antialiased; }`, `.visually-hidden`, `.mono` (mono label role), `.eyebrow`, `.grid`, `:focus-visible`.
4. Build the header (logo, nav, toggle) and the mobile menu.
5. Build the hero: slide stack, six media recipes, scrim, pill tags, overlay grid, H1, controls.
6. Build intro, work (chips, cards with the span table), practice, impact band, footer, cookie notice.
7. Add the three `@keyframes`, the load-state rules and the `.js .reveal` / `.is-in` rules.
8. Add the `min-width` media queries in ascending order (480 cookie, 576, 768, 992, 1200, 1440), then `(hover: hover)` / `(hover: none)` blocks.
9. Add the reduced-motion block last in the CSS.
10. In `script.js`, write one IIFE: no-JS class swap, reduced-motion check, then init functions in this order: load class, header scroll, menu, carousel, reveals, filter, cookie, year.
11. Check every Acceptance Criterion at 375, 768 and 1440 px, and at 320 px for overflow.
12. Run `node tests/run-tests.js --slug field` and fix any failure.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site.
- Do not use real client or brand names (the previous build named real clients in tags, cards and a ticker); use only the Copy deck names.
- Do not print real street addresses or real email addresses; use the Copy deck's `studio.example` addresses and fictional address lines.
- Do not declare or reference the Signifier font; the serif accent is Newsreader 300.
- Do not set font sizes in fixed px except the four fixed roles (pill 10px, logo 16px, nav 14px) and the 50px header height; everything else is rem so the root scale works.
- Do not use `clamp()` or `vw` for type (the previous build did); scaling comes only from the root font-size steps.
- Do not add pagination dots, arrows, a progress bar, a "scroll" hint or a client-name ticker/marquee (the previous build added dots, a scroll hint and a ticker; none is observed).
- Do not slide the hero horizontally; slides cross-fade in place.
- Do not center the hero H1; it is left-aligned at the bottom-left of the hero.
- Do not add box-shadows, gradients on UI chrome, rounded media corners or borders around cards.
- Do not use blue `#0000FF` for anything except the current chip, mono-pill press, text-link/email hover, focus rings, slide 4 media and the `#impact` band.
- Do not use `#E5E7EB`; the hairline is `#E5E5E5`.
- Do not use desktop-first `max-width` queries for layout; the build is mobile-first with `min-width` queries.
- Do not load analytics, consent libraries or any CDN script.
- Do not let the cookie notice cover the hero H1 on first paint at 375px (it appears after 1200ms at the bottom 12px; the overlay bottom padding keeps the H1 clear).

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `html` computes `font-size: 24px` and `#hero h1` computes to 72px DM Sans 400, line-height 68.4px, letter-spacing 0.72px, color `rgb(255, 255, 255)`.
- [ ] At 768×1024, `#hero h1` computes to 60px and `html` to 20px.
- [ ] At 375×812, `#hero h1` computes to 36px and `html` to 16px.
- [ ] `#site-header` is exactly 50px tall at 375, 768 and 1440 widths and its background is `rgb(255, 255, 255)`.
- [ ] `.logo` computes to 16px DM Sans 500 with `letter-spacing` 7.2px (0.45em).
- [ ] Every `.tag` has background `rgb(32, 32, 32)`, `border-radius` ≥ 9999px, font-size 10px, and the client text is uppercase white.
- [ ] Hovering a `.tag` (or a card on a hover device) changes its background to `rgb(48, 48, 48)` within 200ms.
- [ ] The current filter chip has background `rgb(0, 0, 255)` and white text; the other chips have `rgb(242, 242, 242)`.
- [ ] `.mono-pill` computes to DM Mono 400, uppercase, height 1.5rem (36px at 1440).
- [ ] `#impact` background is `rgb(0, 0, 255)` and its statement text is white.
- [ ] `footer.site-footer` background is `rgb(247, 247, 247)`.
- [ ] No element has a non-`none` `box-shadow` except the ghost pill's inset 1px border.
- [ ] Hero slides show CSS gradient media only; no `<img>`, `<video>` or external URL appears in HTML or CSS other than Google Fonts.

### Structure

- [ ] The document has exactly one `<h1>` (inside `#hero`) and sections in this order: `#hero`, `#intro`, `#work`, `#practice`, `#impact`, then `footer#site-footer`.
- [ ] `#hero .hero__slides` contains exactly 6 `.slide` elements, each with `.slide__media`, `.slide__scrim` and `.tag`.
- [ ] `#work .cards` contains 6 `li.card`; cards 1–2 media have `aspect-ratio` 16 / 9; cards 3–5 have 4 / 5; card 6 has 21 / 9.
- [ ] Every client name in the HTML is one of: Halden Motors, Orrery Museum, Northvane, Kessling Labs, Tallow & Finch, Meridian Grid.
- [ ] All email links use the `studio.example` domain; no real street address appears.
- [ ] The CSS starts with the `:root` token block, and no `font-family` is declared other than via `--font-sans`, `--font-mono`, `--font-serif`.
- [ ] HTML links `../../css/field/style.css` and `../../js/field/script.js`; `node tests/run-tests.js --slug field` passes.

### Behavior

- [ ] On load, `#hero h1` rises from `translateY(3rem)` to 0 over 1000ms with `cubic-bezier(0.25, 1, 0.5, 1)`.
- [ ] The active slide changes every 5000ms by an opacity cross-fade of 1000ms; no horizontal movement.
- [ ] Hovering or focusing inside `#hero` pauses rotation; leaving resumes it.
- [ ] Clicking `.hero__pause` toggles `aria-pressed` and its label between Pause and Play, and stops/starts rotation.
- [ ] `.reveal` cards in `#work` use transform durations 500ms, 1000ms, 1500ms for cards 1, 2, 3 (and repeat for 4–6).
- [ ] Clicking the Spaces chip leaves exactly 3 visible cards (cards 2, 5, 6) and the count reads `03 projects`.
- [ ] At 375px, clicking the menu toggle opens `#menu`, sets `aria-expanded="true"` and moves focus to the first link; `Escape` closes it and focus returns to the toggle.
- [ ] The cookie notice appears ~1200ms after first load, and after Accept it does not reappear on reload.
- [ ] With JS disabled, slide 1 and all sections are fully visible and readable.

### Responsive

- [ ] At 320×640 the document `scrollWidth` equals 320 (no horizontal overflow).
- [ ] Below 768px `.nav` is hidden and `.menu-toggle` is visible; at ≥ 768px the reverse.
- [ ] Slide `.tag` sits bottom-left below 768px and bottom-right at ≥ 768px, 1rem from the edges.
- [ ] At ≥ 992px cards 1–2 each span 6 columns and cards 3–5 each span 4 columns.
- [ ] At 1440px the intro paragraph's left edge aligns with the H1's left edge (both at the 24px gutter) and it spans 7 columns.
- [ ] On a touch device (`hover: none`) card tags are visible without interaction and cards do not lift.

### Accessibility

- [ ] Tabbing from the top first reveals the skip link; activating it moves focus to `#main`.
- [ ] Every focusable element shows a 2px outline (blue on light, white on blue/dark media) with a 3px offset on `:focus-visible`.
- [ ] Nav links compute to opacity 0.6 (contrast 5.74:1), not 0.5.
- [ ] No text smaller than 24px uses `#8C8C8C`; small secondary text uses `#6B6B6B`.
- [ ] With `prefers-reduced-motion: reduce`, the carousel starts paused, `mediaDrift` is off and all reveals are visible immediately.
- [ ] Inactive slides are `aria-hidden="true"` and `tabindex="-1"`; the active slide link has an accessible name including its position ("slide n of 6").
- [ ] Landmarks present: banner header, two labelled navs, main, contentinfo footer, labelled cookie region.

---

## Sources

- Homepage — https://field.io/ (via dump; not re-opened for v2)
- Homepage HTML dump — `tools/tmp/field/html/asset_114__d62c1399`
- Homepage rendered DOM — `tools/tmp/field/playwright/homepage.html`
- Computed styles snapshot — `tools/tmp/field/playwright/computed-styles.json`
- Stylesheet — `tools/tmp/field/css/db1fba58d4d4ce67__f2a8c7a8.css`
- Data feeds — `tools/tmp/field/other/work__55a8207c.json`, `practice__ac7641a9.json`, `profile__8baadeef.json`, `impact__b09bd49d.json`, `contact__ce650f34.json`, `ibm-quantum__ad535ad9.json`, `kia-global-journey-of-projection__a0e1c82c.json`
- Cloudinary hero video — https://res.cloudinary.com/field-systems/video/upload/c_limit,w_1920,q_90,f_auto:video/v1/IO/Work/Kia%20MDW/Field_Kia_OppositesUnited_15sec_V10
- Social — https://www.instagram.com/field_io/, https://www.linkedin.com/company/field/, https://x.com/field_io
- Repository files — `websites/field/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/field/index.html`, `showcase/css/field/style.css`, `showcase/js/field/script.js` (previous build, used only to find drift)
- No repo-root screenshot exists for this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; tokens renamed to role names; root-scale engine made explicit; contradictions resolved (hero size per breakpoint, mono label size, border color, pill tag corner); Signifier replaced by Newsreader; fictional copy deck; page blueprint, behaviors and acceptance criteria added; real addresses and emails removed.
- 2026-06-19 — Initial draft by field-batch sub-agent.
