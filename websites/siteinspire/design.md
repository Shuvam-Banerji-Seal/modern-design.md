# Siteinspire — design.md

> A structured design specification of **https://www.siteinspire.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/siteinspire/` (gitignored; only its `playwright/` folder has content, because the plain scraper was stopped by a Cloudflare challenge)
> **Build target:** `showcase/html/siteinspire/index.html`, `showcase/css/siteinspire/style.css`, `showcase/js/siteinspire/script.js`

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

Siteinspire is a long-running curated gallery of website design, and its homepage is a directory rather than a sales page: a fixed white header with a red disc logo, a pale-grey hero band with a short serif-less headline on the left third and a manually driven slideshow of the latest featured sites on the right two thirds, a tabbed category filter offset to start at column 5 of 12, a grid of 16:10 screenshot cards (1, 2, 3 or 4 per row) each sitting on a rounded grey "mat", round-pill pagination, a one-row newsletter band and a four-column text footer. The look is deliberately quiet so the screenshots carry all the color: white `#FFFFFF`, Tailwind zinc greys, near-black `#18181B` text, one brand red `#EF4444` used only for the logo disc, a single grotesque typeface with slightly negative tracking, no shadows, no gradients, nearly everything fully rounded. Motion is minimal and functional: 100–300ms color, opacity and transform transitions, a slideshow that only moves when asked, and a 200ms cross-fade when the filter changes.

**Category:** Gallery / Index / Curation
**Primary surface observed:** Homepage (`/`), rendered DOM, two compiled CSS files, `computed-styles.json` (1,042 elements) and the dump's own screenshots. The repository-root image `siteinspire-desktop.png` shows the previous sample build, not the original, and was used only to check drift.
**Tone:** Quiet, curatorial, neutral; a print-magazine index more than a product site
**Framework detected (if any):** Next.js 15 App Router with Turbopack, React 19 Server Components, Tailwind CSS 3 (with the container-queries plugin), Radix UI primitives, Tremor Raw components

### Signature traits (must survive any rebuild)

1. The screenshot is the hero of every unit: each card is a 16:10 thumbnail (`border-radius: 2px`) on a rounded `#F4F4F5` mat (`border-radius: 4px`) whose padding grows with the card's own width (8 → 16 → 24px through container queries at 192px and 256px).
2. A single brand accent: a filled `#EF4444` disc (32px mobile, 40px from 1024px) next to a plain wordmark; red appears nowhere else in the chrome.
3. One neo-grotesque family for everything, weights 400 and 500 only, with `letter-spacing: -0.025rem` on the body and no ligatures.
4. Zinc greyscale chrome: text `#18181B`, muted `#71717A`, hairlines `#E4E4E7`, surfaces `#F4F4F5`/`#FAFAFA`, and zero shadows on cards, header and buttons.
5. Everything interactive is a full pill or circle (`border-radius: 9999px`): nav links, search, Sign-in, slideshow arrows and dots, card toolbar buttons, pagination, filter tabs, newsletter submit.
6. The 12-column grid with a very wide 64px column gap from 1024px, and the filter and pagination offset to start at column 5 (so the left third echoes the hero headline column).
7. A hero slideshow that never auto-plays: 75 %-wide white slide frames on a `#F4F4F5` band, dots + caption bottom-left and two round arrows bottom-right.
8. Hover reveals rather than hover effects: card toolbars fade in (opacity 0 → 1), category count chips slide in, link text greys to `#71717A`.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color system, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (inline SVG "mock website" thumbnails).
- **Is not:** a copy of the original's text, logo artwork, featured-site
  screenshots, profile data or code, and not a working gallery (no
  accounts, search backend or newsletter). Those are replaced as described
  in "Assets → Substitution plan for the build".

---

## Visual Language

### Color

The palette is Tailwind's `zinc` scale plus one red. Values below are the hex the compiled CSS emits (Tailwind 3 zinc/red), uppercased. No dark mode is applied: the CSS ships `dark:` variants keyed to a `.dark` ancestor, but `<html>` never carries that class, and the build MUST NOT implement dark mode.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Page background | `--c-bg` | `#FFFFFF` | `bg-white` on `<body>` |
| Hero band (≥ 1024px and mobile slide band) | `--c-band` | `#F4F4F5` | `lg:bg-zinc-100` (v1 listed `#FAFAFA` here; zinc-100 is `#F4F4F5`, see Changelog) |
| Card mat / subtle surface | `--c-surface` | `#F4F4F5` | `bg-zinc-100`: card mat, toolbar buttons, Next page button, filter toggle, count chip |
| Thumbnail well / input hover | `--c-surface-2` | `#FAFAFA` | `bg-zinc-50`: behind each image while it loads; search hover/focus |
| Hover surface | `--c-hover` | `rgba(228, 228, 231, 0.8)` | `hover:bg-zinc-200/80` on grey buttons |
| Hairline | `--c-line` | `#E4E4E7` | `border-zinc-200`: header bottom, section tops, footer |
| Input border | `--c-line-strong` | `#D4D4D8` | `border-zinc-300`: newsletter input rest |
| Input border focus | `--c-line-focus` | `#71717A` | `focus:border-zinc-500` |
| Text primary | `--c-text` | `#18181B` | `text-zinc-900`: body, labels, active tab |
| Text strong | `--c-text-strong` | `#09090B` | `text-zinc-950`: count chip digits, active dot |
| Wordmark | `--c-black` | `#000000` | logotype `text-black` |
| Text secondary | `--c-text-2` | `#3F3F46` | `text-zinc-700`: footer statement, credit hover |
| Text caption | `--c-text-3` | `#52525B` | `text-zinc-600`: hero slide caption |
| Text muted | `--c-muted` | `#71717A` | `text-zinc-500`: dates, credits, inactive tabs, link hover |
| Text faint (icons, disabled only) | `--c-faint` | `#A1A1AA` | `text-zinc-400`: search glass icon, disabled chevron |
| Dot rest | `--c-dot` | `#D4D4D8` | `before:bg-zinc-300` |
| Dot hover | `--c-dot-hover` | `#71717A` | `hover:before:bg-zinc-500` |
| Primary button | `--c-primary` | `#18181B` | Sign-in pill, active page |
| Primary hover | `--c-primary-hover` | `rgba(24, 24, 27, 0.9)` | `hover:bg-zinc-900/90` |
| On primary | `--c-on-primary` | `#FFFFFF` | |
| Brand red | `--c-brand` | `#EF4444` | `bg-red-500`: logo disc only |
| Error text (spec) | `--c-error` | `#DC2626` | Newsletter validation message (red-500 on white is only 3.76:1, so the build uses red-600) |
| Error border | `--c-error-line` | `#EF4444` | `border-red-500` on an invalid input (non-text, 3.76:1 ≥ 3:1) |
| Overlay (spec) | `--c-overlay` | `rgba(24, 24, 27, 0.4)` | Behind the subscribe dialog (dialog markup was not in the dump) |

- **Usage ratios** (1440×900, first screen): white 55 %, `#F4F4F5` band and mats 35 %, screenshots 8 %, `#18181B` text < 2 %, red disc < 0.2 %.
- **Pairings and WCAG contrast** (computed):

| Text | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#18181B` | `#FFFFFF` | 17.72 | Body, nav, card titles |
| `#18181B` | `#F4F4F5` | 16.12 | Text on the hero band, tab hover, chips |
| `#09090B` | `#F4F4F5` | 18.10 | Count chip digits |
| `#FFFFFF` | `#18181B` | 17.72 | Sign-in, active page number |
| `#3F3F46` | `#FFFFFF` | 10.44 | Footer statement |
| `#52525B` | `#F4F4F5` | 7.03 (`#52525B` on `#FAFAFA` 7.41) | Hero slide caption |
| `#71717A` | `#FFFFFF` | 4.83 | Dates, credits, inactive tabs, search placeholder (spec) |
| `#71717A` | `#F4F4F5` | 4.40 | FAILS for text: never put muted text on the band or a mat |
| `#DC2626` | `#FFFFFF` | 4.83 | Error message (spec) |
| `#A1A1AA` | `#FFFFFF` | 2.56 | Icons beside a visible label and disabled controls only (v1 said 3.0 and AA: it is not) |
| `#EF4444` | `#FFFFFF` | 3.76 | Logo disc and error borders only (non-text) |

### Typography

The original self-hosts **Scto Grotesk A** (8 woff2 files: 300, 400, 500, 700, each with italic) through `next/font/local`, exposed as `--font-scto` and used as `font-family: var(--font-scto), ui-sans-serif, system-ui, sans-serif`. Only 400 and 500 appear on the homepage. `<body>` carries `text-base -tracking-[0.025rem] antialiased no-ligatures optimize-legibility text-shadow-xs`; from 1024px most running text is `lg:text-sm`.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero headline (`.hero__title`) | `var(--font-sans)` Inter Tight | 400 | `var(--fs-hero)`: 24px → 30px (≥ 1024) → 36px (≥ 1920) | 32px → 36px → 40px | `-0.025rem` |
| Footer statement | `var(--font-sans)` | 400 | 20px | 28px | `-0.025rem` |
| Filter category link | `var(--font-sans)` | 400 | 16px → 18px (≥ 768) → 20px (≥ 1024) | 24px → 28px → 28px | `-0.025rem` |
| Body / card title / footer link | `var(--font-sans)` | 400 | 16px → 14px (≥ 1024) | 24px → 20px | `-0.025rem` |
| Nav link, button, tab label | `var(--font-sans)` | 400 | 14px | 20px | `-0.025rem` |
| Card date, credits, caption | `var(--font-sans)` | 400 | 14px | 20px | `-0.025rem` |
| Count chip | `var(--font-sans)` | 400 | 14px → 16px (≥ 1024) | 20px → 24px | `-0.025rem`, `font-variant-numeric: lining-nums` |
| Wordmark (`.logotype__name`) | `var(--font-sans)` | 500 | 16px → 18px (≥ 1024) (spec, sized to the observed 18/20px-tall SVG) | 1 | `-0.03em` (spec) |
| Pagination number | `var(--font-sans)` | 400 | 14px | 20px | `0`, `font-variant-numeric: tabular-nums` (spec) |
| Skip link | `var(--font-sans)` | 500 | 14px | 20px | `-0.025rem` |
| Dialog title (spec) | `var(--font-sans)` | 500 | 20px | 28px | `-0.025rem` |

Resolved sizes per viewport (the original uses stepped Tailwind sizes, no `clamp()`; the build keeps the steps):

| Token | 375px | 768px | 1440px | 1920px |
| --- | --- | --- | --- | --- |
| `--fs-hero` | 24px | 24px | 30px | 36px |
| `--fs-filter` | 16px | 18px | 20px | 20px |
| `--fs-body` | 16px | 16px | 14px | 14px |
| `--fs-statement` | 20px | 20px | 20px | 20px |
| `--fs-small` | 14px | 14px | 14px | 14px |

Rules:
- `font-variant-ligatures: none` on `body` (observed `no-ligatures`); `text-rendering: optimizeLegibility`; `-webkit-font-smoothing: antialiased`.
- `.text-shadow-xs` is observed on `<body>`; its value is not in the dump. The build uses `text-shadow: none` (spec) — a visible text shadow would be drift.
- Sentence case everywhere except proper names; no uppercase labels, no italics on the page.
- Weight 500 is used only for the wordmark, the skip link and the dialog title.
- `text-wrap: balance` on the hero headline (spec); the mobile headline keeps one manual `<br>` (observed).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Scto Grotesk A (commercial, self-hosted) | Inter Tight | 400, 500 | `"Inter Tight", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif` | A neo-grotesque with Scto's slightly narrow proportions and tall x-height; it holds up at 14px with negative tracking and has a neutral 500 for the wordmark. Hanken Grotesk was rejected for its wider set at 20px, plain Inter for being wider than Scto |

Exact link:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&display=swap" rel="stylesheet">
```

No other families and no italic files.

### Spacing & radius

- **Base unit:** 4px (Tailwind).
- **Scale (tokens):** `--space-0h: 2px`, `--space-1: 4px`, `--space-1h: 6px`, `--space-2: 8px`, `--space-3: 12px`, `--space-3h: 14px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-7: 28px`, `--space-8: 32px`, `--space-9: 36px`, `--space-10: 40px`, `--space-12: 48px`, `--space-14: 56px`, `--space-16: 64px`, `--space-20: 80px`, `--space-24: 96px`, `--space-28: 112px`, `--space-32: 128px`.
- **Page gutter:** 24px (`px-6`) below 1024px, 32px (`lg:px-8`) from 1024px, on header, hero, filter, grid, pagination, newsletter and footer.
- **Grid gaps:** `gap: 24px` below 1024px; `column-gap: 64px; row-gap: 48px` from 1024px (`lg:gap-x-16 lg:gap-y-12`).
- **Section padding:** hero `padding-bottom: 56px` (`pb-14`, room for controls); filter `padding: 24px 0` mobile / `32px 0` ≥ 1024 (spec); grid `padding-bottom: 48px` (spec from `py-12`); pagination `padding: 48px 0` (`py-12`); newsletter `padding: 24px` mobile, `height: 128px` ≥ 1024 (`lg:h-32`); footer columns `padding: 24px` / `48px 32px` ≥ 1024 (`py-6 lg:py-12`).
- **Card mat padding (container queries on the card):** 8px by default, 16px when the card is ≥ 192px wide (`@3xs:p-4`), 24px when ≥ 256px (`@2xs:p-6`).
- **Header height:** `--header-h` 64px below 1024px, 112px from 1024px (`h-header` 4rem / `lg:h-header` 7rem).
- **Radii:** `--radius-xs: 2px` (thumbnail, `rounded-sm`), `--radius-sm: 4px` (mat, newsletter input, skip link), `--radius-md: 6px` (Tremor `rounded-md`, unused on the homepage), `--radius-lg: 8px` (spec: toast, dialog, suggestion list), `--radius-full: 9999px` (every button, input pill, logo disc, dots).
- **Shadows:** none on cards, header, buttons or inputs (every computed `box-shadow` in the dump is `none` or the zeroed Tailwind ring triple). `--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)` is used only on the focused skip link (observed `focus:shadow-lg`) and, by decision, on the dialog and toasts (spec).
- **Borders:** 1px `#E4E4E7` hairlines; no other border widths.
- **Z-index layers:**

| Token | Value | Element |
| --- | --- | --- |
| `--z-image` | 10 | thumbnail image, count chip |
| `--z-toolbar` | 20 | card toolbar |
| `--z-header` | 50 | fixed header (observed `z-50`) |
| `--z-portal` | 51 | overlay host (observed inline `z-index: 51`), mobile menu panel |
| `--z-burger` | 60 | mobile menu button (observed `z-60`) |
| `--z-dialog` | 70 | subscribe dialog + overlay (spec) |
| `--z-toast` | 100 | toast list (observed `z-[100]`) |
| `--z-skip` | 200 | skip link (observed `focus:z-[200]`) |

### Iconography

- **Style:** Lucide outline icons, `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"` (observed `stroke-[1.5]` override), round caps and joins, rendered at 16px (`size-4`).
- **Library:** Lucide on the original (9 icons inlined). The build inlines the same open-source shapes as an SVG sprite; no icon library is loaded.
- **Inventory for the build:**

| Symbol id | Shapes (inside `<symbol viewBox="0 0 24 24">`) | Used in |
| --- | --- | --- |
| `i-search` | `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>` | search field |
| `i-menu` | `<path d="M4 6h16M4 12h16M4 18h16"/>` | mobile menu button |
| `i-x` | `<path d="M18 6 6 18M6 6l12 12"/>` | mobile menu open state, dialog close (spec) |
| `i-user` | `<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>` | Sign-in pill |
| `i-chevron-up` | `<path d="m18 15-6-6-6 6"/>` | filter collapse toggle |
| `i-chevron-left` | `<path d="m15 18-6-6 6-6"/>` | slideshow prev, pagination prev |
| `i-chevron-right` | `<path d="m9 18 6-6-6-6"/>` | slideshow next, pagination next |
| `i-bookmark` | `<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>` | card toolbar (save) |
| `i-arrow-up-right` | `<path d="M7 7h10v10M7 17 17 7"/>` | card toolbar (visit) |
| `i-arrow-right` | `<path d="M5 12h14M12 5l7 7-7 7"/>` | newsletter submit |

Every `<symbol>` sets `fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`. Usage: `<svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>` with `.icon { width: 16px; height: 16px; flex: none }`. A saved bookmark sets `fill: currentColor` on its `<svg>` (spec).

The brand mark is a CSS disc (`div`), not an SVG. The original wordmark is a custom inline SVG; the build MUST NOT reproduce or trace it and uses live text instead.

---

## Design Tokens

```css
:root {
  /* ---------- color ---------- */
  --c-bg: #FFFFFF;
  --c-band: #F4F4F5;
  --c-surface: #F4F4F5;
  --c-surface-2: #FAFAFA;
  --c-hover: rgba(228, 228, 231, 0.8);
  --c-line: #E4E4E7;
  --c-line-strong: #D4D4D8;
  --c-line-focus: #71717A;
  --c-text: #18181B;
  --c-text-strong: #09090B;
  --c-black: #000000;
  --c-text-2: #3F3F46;
  --c-text-3: #52525B;
  --c-muted: #71717A;
  --c-faint: #A1A1AA;
  --c-dot: #D4D4D8;
  --c-dot-hover: #71717A;
  --c-primary: #18181B;
  --c-primary-hover: rgba(24, 24, 27, 0.9);
  --c-on-primary: #FFFFFF;
  --c-brand: #EF4444;
  --c-error: #DC2626;
  --c-error-line: #EF4444;
  --c-overlay: rgba(24, 24, 27, 0.4);
  --c-chip-fade: linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 50%, rgba(255, 255, 255, 0) 100%);
  --c-tabs-fade: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 30%, #FFFFFF 100%);

  /* ---------- type ---------- */
  --font-sans: "Inter Tight", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  --fs-hero: 24px;            /* 30px ≥ 1024, 36px ≥ 1920 */
  --lh-hero: 32px;            /* 36px ≥ 1024, 40px ≥ 1920 */
  --fs-filter: 16px;          /* 18px ≥ 768, 20px ≥ 1024 */
  --lh-filter: 24px;          /* 28px ≥ 768 */
  --fs-body: 16px;            /* 14px ≥ 1024 */
  --lh-body: 24px;            /* 20px ≥ 1024 */
  --fs-statement: 20px;
  --lh-statement: 28px;
  --fs-small: 14px;
  --lh-small: 20px;
  --fs-chip: 14px;            /* 16px ≥ 1024 */
  --fs-wordmark: 16px;        /* 18px ≥ 1024 */
  --tracking: -0.025rem;
  --tracking-wordmark: -0.03em;
  --weight-regular: 400;
  --weight-medium: 500;

  /* ---------- space ---------- */
  --space-0h: 2px;
  --space-1: 4px;
  --space-1h: 6px;
  --space-2: 8px;
  --space-3: 12px;
  --space-3h: 14px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 28px;
  --space-8: 32px;
  --space-9: 36px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-28: 112px;
  --space-32: 128px;
  --gutter: 24px;             /* 32px ≥ 1024 */
  --gap-x: 24px;              /* 64px ≥ 1024 */
  --gap-y: 24px;              /* 48px ≥ 1024 */
  --header-h: 64px;           /* 112px ≥ 1024 */
  --logo-size: 32px;          /* 40px ≥ 1024 */
  --btn-h: 40px;
  --icon-btn: 32px;           /* pagination 40px ≥ 1024 */
  --tool-btn: 40px;
  --dot-hit: 24px;
  --dot-size: 4px;
  --search-w: 192px;
  --toast-w: 496px;

  /* ---------- radius & shadow ---------- */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-full: 9999px;
  --shadow-none: none;
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  --focus-ring: 2px solid #09090B;
  --focus-offset: 2px;

  /* ---------- motion ---------- */
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);   /* Tailwind default */
  --ease-out: cubic-bezier(0, 0, 0.2, 1);        /* Tailwind ease-out */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --dur-press: 100ms;
  --dur-fade: 150ms;
  --dur-fast: 200ms;
  --dur-slide: 300ms;         /* (spec) slideshow track */
  --dur-collapse: 300ms;
  --dur-image: 500ms;
  --dur-pulse: 2s;
  --dur-toast: 4000ms;        /* (spec) visible time */

  /* ---------- layers ---------- */
  --z-image: 10;
  --z-toolbar: 20;
  --z-header: 50;
  --z-portal: 51;
  --z-burger: 60;
  --z-dialog: 70;
  --z-toast: 100;
  --z-skip: 200;
}

/* Breakpoints (Tailwind defaults + the site's custom 3xl–5xl; cannot be custom properties):
   sm   @media (min-width: 40em)   640px   grid 2 columns, sponsor card A
   md   @media (min-width: 48em)   768px   search full width, filter links 18px, tabs 14px
   lg   @media (min-width: 64em)   1024px  desktop header, hero split, 3 columns, gutters 32/64/48
   xl   @media (min-width: 80em)   1280px  (no homepage change in the build)
   2xl  @media (min-width: 96em)   1536px  (no homepage change in the build)
   3xl  @media (min-width: 120em)  1920px  4 columns, hero 36px, sponsor card C
   4xl  @media (min-width: 133.75em) 2140px container max-width (not used by the homepage grid)
   max-md @media (max-width: 47.99em) collapsed search
   Container queries on .card: (min-width: 8rem) date visible; (min-width: 12rem) mat 16px; (min-width: 16rem) mat 24px + toolbar
*/
```

---

## Layout & Grid

- **Max content width:** none; every band spans the viewport minus the gutter (24px / 32px). The homepage grid never hits the 2140px/2560px container caps observed in the CSS.
- **Grid:** `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gap-x); row-gap: var(--gap-y)`. Cards span 12 (< 640px), 6 (≥ 640px), 4 (≥ 1024px), 3 (≥ 1920px) columns: 1, 2, 3, 4 per row.
- **Offset rows:** filter and pagination use the same 12-column grid with their content in `grid-column: 1 / -1` below 1024px and `grid-column: 5 / span 8` from 1024px (observed `lg:col-span-8 lg:col-start-5`).
- **Breakpoints:** mobile-first `min-width` queries in `em` as listed at the end of the token block.
- **Header offset:** the header is `position: fixed`; `main` starts with `padding-top: var(--header-h)` (observed hero `pt-28` = 112px on desktop; spec 64px on mobile).
- **Hero split (≥ 1024px):** headline column = left third (absolute); slideshow viewport starts at `margin-left: 33.333%` (spec, from v1's "right two thirds"), slides are 75 % of that viewport so the next slide peeks in from the right edge.
- **Vertical rhythm:** 4px base; bands separated by 1px `#E4E4E7` top borders (newsletter, footer), not by background changes, except the hero band.

Page flow: `.skip-link` → `header.header` (fixed) → `button.burger` (fixed, < 1024px) → `#menu.mobile-menu` (hidden) → `main#main-content` → `#featured` (hero) → `#filter` → `#gallery` (grid) → `nav.pagination` → `section#newsletter` → `footer.site-footer` → `#subscribe-dialog` (hidden) → `ol.toasts`.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** first focusable element; jumps to `#main-content`.
- **Box:** visually hidden (`.sr-only` pattern) until `:focus-visible`, then `position: fixed; top: 16px; left: 16px; z-index: var(--z-skip); padding: 8px 16px; border-radius: var(--radius-sm); background: #FFFFFF; color: var(--c-text); font: 500 14px/20px var(--font-sans); box-shadow: var(--shadow-lg); outline: 2px solid #18181B` (observed `focus:fixed focus:top-4 focus:left-4 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:shadow-lg focus:ring-2 focus:ring-zinc-900`).
- **Contents:** `skip.label`.

### 1. Header (`header.header`)

- **Purpose:** brand, primary navigation, search, sign-in.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-header); height: var(--header-h); background: #FFFFFF; border-bottom: 1px solid var(--c-line); display: flex; align-items: center; padding: 0 var(--gutter)`; below 1024px `padding-right: 64px` (room for the fixed burger). Never changes on scroll (observed).
- **Desktop regions (≥ 1024px), one row:**
  1. `.header__brand` `flex: 0 0 33.333%` (observed 1/3): `a.logotype[href="#main-content"]` = `span.logotype__disc` (`width/height: var(--logo-size); border-radius: 50%; background: var(--c-brand)`) + `span.logotype__name` `brand.wordmark` (500, `--fs-wordmark`, `color: #000000`), `display: inline-flex; align-items: center; gap: 12px` (spec gap).
  2. `.header__nav` `flex: 0 0 50%; display: flex; align-items: center; justify-content: space-between; padding: 0 24px` (spec): `nav[aria-label="Main"] > ul` of 4 pill links `nav.links[1..4]` (the 4th is a `button` that opens the subscribe dialog, observed `aria-haspopup="dialog"`) + `search.search` (component Search field).
  3. `.header__cta` `flex: 1; display: flex; justify-content: flex-end`: `a.btn.btn--primary[href="#newsletter"]` with `#i-user` + `nav.signin`.
- **Mobile (< 1024px):** brand left; `.header__nav` and `.header__cta` hidden; `search.search` moves to the right end of the header row (`margin-left: auto`) in its collapsed 32px state below 768px and full 192px state at 768–1023px; the burger is a separate fixed button.
- **Motion:** none on scroll; search width 200ms.

### 2. Mobile menu (`button.burger` + `#menu.mobile-menu`)

- **Burger:** `position: fixed; top: 12px; right: 16px; z-index: var(--z-burger); width: 40px; height: 40px; border-radius: 50%; background: var(--c-surface)` (observed `top-3 right-4 z-60` circular button); hidden from 1024px. Icon swaps `#i-menu` ↔ `#i-x`.
- **Panel (spec; the original's panel was not in the dump):** `position: fixed; top: var(--header-h); left: 0; right: 0; z-index: var(--z-portal); background: #FFFFFF; border-bottom: 1px solid var(--c-line); padding: 24px; max-height: calc(100dvh - var(--header-h)); overflow-y: auto; animation: panel-in var(--dur-fast) var(--ease-out)`; `[hidden]` when closed.
- **Contents:** `nav[aria-label="Main mobile"] > ul` of the same 4 items at 24px/32px, 8px apart; then `a.btn.btn--primary` `nav.signin`, `margin-top: 24px`.

### 3. Hero (`#featured`)

- **Purpose:** the six newest featured sites, browsed manually.
- **Box:** `section#featured.hero[aria-roledescription="carousel"][aria-label]` `position: relative; overflow: hidden; padding-bottom: 56px` (observed `pb-14`). Mobile: white section with the headline block, then a `#F4F4F5` band around the slides. ≥ 1024px: whole section `background: var(--c-band)`.
- **Contents:**
  1. `h1.hero__title` `hero.title` — mobile: `height: 80px; display: grid; place-items: center; text-align: center; padding: 0 var(--gutter)` with a `<br>` between the two lines (observed `h-20`, centered); ≥ 1024px: `position: absolute; top: 0; left: 0; width: 33.333%; padding: 32px; text-align: left; height: auto` (observed `absolute px-8 py-8`), `<br>` hidden (`.hero__title br { display: none }` ≥ 1024).
  2. `.slideshow` — viewport `overflow: hidden`; ≥ 1024px `margin-left: 33.333%; padding-top: 32px` (spec).
     - `.slideshow__track` — `display: flex; gap: 24px` (≥ 1024 `32px`, observed `gap-x-6 lg:gap-x-8`), `transform: translate3d(var(--x, 0px), 0, 0); transition: transform var(--dur-slide) var(--ease-in-out); will-change: transform`.
     - `.slide` × 6 — `flex: 0 0 100%` (≥ 1024 `75%`), `background: #FFFFFF; padding: 0` (≥ 1024 `24px`), each `div[role="group"][aria-roledescription="slide"][aria-label="N of 6"]` containing `a.slide__link[href="#card-N"]` → `.thumb` (16:10, radius 2px, `#FAFAFA` well) with an inline SVG mock site (Assets). Mobile slides sit on the `#F4F4F5` band with `padding: 24px var(--gutter) 0` around the track (spec).
  3. `.hero__controls` — `position: absolute; left: 0; right: 0; bottom: 0; height: 56px; display: flex; align-items: center; gap: 16px; padding: 0 var(--gutter)` (observed absolute `right-0 bottom-0 left-0`):
     - `.dots` — 6 × `button.dot[aria-label="Go to slide N"]` (`width/height: 24px; margin-left: -12px` from the 2nd, observed `-space-x-3`) with a 4px `::before` disc (`#D4D4D8`, active `#09090B`, hover `#71717A`); active has `aria-current="true"`.
     - `a.hero__caption[href="#card-N"]` — current slide's site name, `font-size: 14px; color: var(--c-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: calc(100vw - 14.5rem)` (observed).
     - `.hero__arrows` (`margin-left: auto; display: flex; gap: 8px`) — `button.icon-btn.icon-btn--white[aria-label="Previous slide"]` (`#i-chevron-left`) and `[aria-label="Next slide"]` (`#i-chevron-right`), 32×32, white, round.
- **Motion:** track translate 300ms; no auto-advance (observed: no autoplay).
- **Responsive:** < 1024px headline above, slides full width, 1 slide per view; ≥ 1024px split; ≥ 1920px headline 36px.

### 4. Filter (`#filter`)

- **Purpose:** browse by category; five tabs, one visible list.
- **Box:** `section#filter.filter[aria-label="Browse by category"]` 12-column grid with gutter padding; inner `.filter__block` `grid-column: 1 / -1` (≥ 1024 `5 / span 8`), `position: relative; padding: 24px 0` (≥ 1024 `32px 0`).
- **Contents:**
  1. `button.filter__toggle.icon-btn[aria-expanded="true"][aria-controls="filter-panels"]` — 32px, `background: var(--c-surface)`, `#i-chevron-up` (rotates 180° when collapsed); `position: absolute; top: 28px; right: 0` (< 1024) / `left: -56px` (≥ 1024; observed `top-7 max-lg:right-6 lg:-left-6` relative to the padded block) — label `filter.collapse` / `filter.expand`.
  2. `.filter__tabs` — `position: relative; overflow-x: auto; scrollbar-width: none` (`::-webkit-scrollbar { display: none }`), < 1024 `margin-right: 40px` (clear the toggle): `div[role="tablist"][aria-label]` with 5 × `button.tab[role="tab"]` (`filter.tabs[1..5]`); `::after` fade mask `position: sticky`-free: `.filter__mask { position: absolute; top: 0; right: 0; bottom: 0; width: 96px; background: var(--c-tabs-fade); pointer-events: none }` shown only while the tab list overflows (observed `w-24` gradient).
  3. `#filter-panels` — wrapper animated on collapse (`display: grid; grid-template-rows: 1fr; transition: grid-template-rows var(--dur-collapse) var(--ease-out), opacity var(--dur-collapse) var(--ease-out)`; collapsed `grid-template-rows: 0fr; opacity: 0`; inner `overflow: hidden`) — 5 × `div[role="tabpanel"]` (only the active one not `hidden`), each `ul.filter__list` `display: flex; flex-wrap: wrap; column-gap: 24px; row-gap: 0; padding-top: 16px` (spec) of `li > a.filter__link` (component Category link) with counts.
- **Motion:** tab switch cross-fade (`filter-fade-out` 200ms then `filter-fade-in` 200ms + 100ms delay); collapse 300ms.

### 5. Gallery (`#gallery`)

- **Purpose:** the grid of featured-site cards.
- **Box:** `section#gallery[aria-label="Latest websites"]` `padding: 0 var(--gutter) 48px`; `.grid` 12 columns as in Layout.
- **Contents (in DOM order):** `article.card#card-1`, `article.card.card--sponsor.sponsor--sm` (visible 640–1023px only), `article.card#card-2`, `article.card.card--sponsor.sponsor--lg` (visible 1024–1919px only), `article.card#card-3`, `article.card.card--sponsor.sponsor--3xl` (visible ≥ 1920px only), `article.card#card-4` … `#card-11`. This puts the one visible sponsor slot at the end of the first row at every column count (2nd at 2 columns, 3rd at 3, 4th at 4) and hides it at 1 column (observed `hidden sm:block lg:hidden` / `hidden lg:block 3xl:hidden` / `hidden 3xl:block`); 11 cards + 1 sponsor fill whole rows at 1, 2, 3 and 4 columns.
- **Card:** see component Website card.

### 6. Pagination (`nav.pagination`)

- **Box:** `nav.pagination[aria-label="Pagination"]` 12-column grid with gutter padding, `padding: 48px var(--gutter)`; inner `ol.pagination__list` `grid-column: 1 / -1` (≥ 1024 `5 / span 8; padding: 0 24px`), `display: flex; align-items: center; justify-content: center; gap: 4px` (≥ 1024 `justify-content: flex-start`), observed `gap-1 lg:justify-start`.
- **Contents:** `button.page-btn[disabled][aria-label="Previous page"]` (`#i-chevron-left`), `a.page-btn[aria-current="page"]` "1", `a.page-btn` "2"–"5", `a.page-btn.page-btn--next[aria-label="Next page"]` (`#i-chevron-right`, grey). Sizes 32px, 40px ≥ 1024.

### 7. Newsletter (`#newsletter`)

- **Box:** `section#newsletter.newsletter[aria-labelledby="newsletter-title"]` `border-top: 1px solid var(--c-line); padding: 24px var(--gutter); display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center` (observed `flex-col items-center space-y-4 py-6`); ≥ 1024 `flex-direction: row; height: 128px; padding-block: 0; text-align: left` (observed `lg:h-32 lg:flex-row lg:py-0`).
- **Contents:**
  1. `.newsletter__copy` (≥ 1024 `flex: 0 0 33.333%`): `h2#newsletter-title` `news.title` (body size, weight 400, color text) + `p` `news.sub` (`color: var(--c-muted)`).
  2. `form.newsletter__form[novalidate]` (≥ 1024 `flex: 1; display: flex; justify-content: flex-start`): `label.sr-only[for="news-email"]` `news.label`; `.field` (`display: flex; gap: 8px; width: 100%; max-width: 420px` spec) = `input#news-email[type=email][autocomplete=email][required][placeholder]` (`height: 40px; padding: 0 12px; border: 1px solid var(--c-line-strong); border-radius: var(--radius-sm); flex: 1`) + `button.icon-btn.icon-btn--grey.icon-btn--40[type=submit][aria-label]` (`#i-arrow-right`); `p.field__error[role="alert"][hidden]` below.

### 8. Footer (`footer.site-footer`)

- **Box:** `footer.site-footer` `border-top: 1px solid var(--c-line); display: flex; flex-wrap: wrap` (observed nested footers; the build uses one).
- **Columns:**
  1. `.footer__statement` `width: 100%; border-bottom: 1px solid var(--c-line); padding: 24px var(--gutter)` → ≥ 1024 `width: 33.333%; border-bottom: 0; border-right: 1px solid var(--c-line)` (spec for the right rule); `p` `footer.statement` 20/28 `#3F3F46`, `max-width: 22ch`; ≥ 1024 `padding: 48px 32px`.
  2. `nav.footer__col[aria-label="Site"]` `width: 50%` (≥ 1024 `25%`): `ul` of 6 links `footer.main[1..6]` (`Contact` is `mailto:hello@studio.example`).
  3. `nav.footer__col[aria-label="Best of"]` `width: 50%` (≥ 1024 `25%`): `ul` of 4 links `footer.best[1..4]`.
  4. `nav.footer__col[aria-label="Social"]` `width: 50%` (≥ 1024 `16.667%`): `ul` of 4 plain text links `footer.social[1..4]`.
- **Column padding:** `24px var(--gutter)`, ≥ 1024 `48px 32px`; lists `display: grid; gap: 4px` (observed `space-y-1`).
- **No copyright line, no logo** (observed). The build adds nothing.

### 9. Subscribe dialog (`#subscribe-dialog`, spec)

- **Trigger:** the 4th header item and the mobile menu's 4th item.
- **Box:** `div.dialog[role="dialog"][aria-modal="true"][aria-labelledby="dialog-title"][hidden]` `position: fixed; inset: 0; z-index: var(--z-dialog); display: grid; place-items: center; padding: 24px`; `.dialog__overlay` `position: absolute; inset: 0; background: var(--c-overlay)`; `.dialog__panel` `position: relative; width: min(440px, 100%); background: #FFFFFF; border-radius: var(--radius-lg); padding: 24px; box-shadow: var(--shadow-lg); animation: dialog-in 150ms var(--ease-out)`.
- **Contents:** `h2#dialog-title` `dialog.title`; `p` `dialog.body` (muted); the same email field as the newsletter (ids `dialog-email`); `button.icon-btn.dialog__close[aria-label]` 32px `#i-x` top-right (`top: 12px; right: 12px`).

### 10. Toasts (`ol.toasts`)

- `div[role="region"][aria-label="Notifications"] > ol.toasts[aria-live="polite"]` `position: fixed; top: 0; left: 50%; transform: translateX(-50%); z-index: var(--z-toast); width: 100%; max-width: var(--toast-w); display: flex; flex-direction: column-reverse; gap: 8px; padding: 24px; pointer-events: none`; ≥ 1024 `top: auto; bottom: 0` (observed Sonner position). Toast item: `li.toast` `pointer-events: auto; background: #FFFFFF; color: var(--c-text); border: 1px solid var(--c-line); border-radius: var(--radius-lg); padding: 12px 16px; font-size: 14px; box-shadow: var(--shadow-lg); animation: toast-in 200ms var(--ease-out)`.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main-content"></a>
  <svg class="sprite" aria-hidden="true" style="display:none"><!-- icon symbols + thumbnail art symbols --></svg>
  <header class="header">
    <div class="header__brand"><a class="logotype" href="#main-content"><span class="logotype__disc" aria-hidden="true"></span><span class="logotype__name"></span></a></div>
    <div class="header__nav">
      <nav aria-label="Main"><ul class="nav">
        <li><a class="nav__link" href="#gallery"></a></li>
        <li><a class="nav__link" href="#footer-studios"></a></li>
        <li><a class="nav__link" href="#site-footer"></a></li>
        <li><button class="nav__link" type="button" aria-haspopup="dialog" aria-controls="subscribe-dialog"></button></li>
      </ul></nav>
    </div>
    <search class="search">
      <form class="search__form" role="search" action="#gallery">
        <svg class="icon search__icon" aria-hidden="true"><use href="#i-search"/></svg>
        <label class="sr-only" for="q"></label>
        <input class="search__input" id="q" type="search" placeholder="" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="search-suggestions">
        <ul class="search__list" id="search-suggestions" role="listbox" hidden></ul>
      </form>
    </search>
    <div class="header__cta"><a class="btn btn--primary" href="#newsletter"><svg class="icon" aria-hidden="true"><use href="#i-user"/></svg><span></span></a></div>
  </header>
  <button class="burger" type="button" aria-controls="menu" aria-expanded="false" aria-label=""><svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg></button>
  <div class="mobile-menu" id="menu" hidden><nav aria-label="Main mobile"><ul><!-- 4 items --></ul></nav><a class="btn btn--primary" href="#newsletter"></a></div>
  <main id="main-content" tabindex="-1">
    <section class="hero" id="featured" aria-roledescription="carousel" aria-label="">
      <h1 class="hero__title"><!-- line 1 --><br><!-- line 2 --></h1>
      <div class="slideshow">
        <div class="slideshow__track" aria-live="off">
          <div class="slide" role="group" aria-roledescription="slide" aria-label="1 of 6"><a class="slide__link" href="#card-1"><span class="thumb"><svg class="thumb__art" viewBox="0 0 800 500" role="img" aria-label=""><use href="#art-editorial"/></svg></span></a></div>
          <!-- ×6 -->
        </div>
      </div>
      <div class="hero__controls">
        <div class="dots"><button class="dot" type="button" aria-label="Go to slide 1" aria-current="true"></button><!-- ×6 --></div>
        <a class="hero__caption" href="#card-1"></a>
        <div class="hero__arrows">
          <button class="icon-btn icon-btn--white" type="button" aria-label="Previous slide"><svg class="icon" aria-hidden="true"><use href="#i-chevron-left"/></svg></button>
          <button class="icon-btn icon-btn--white" type="button" aria-label="Next slide"><svg class="icon" aria-hidden="true"><use href="#i-chevron-right"/></svg></button>
        </div>
      </div>
    </section>
    <section class="filter" id="filter" aria-label="">
      <div class="filter__block">
        <button class="filter__toggle icon-btn icon-btn--grey" type="button" aria-expanded="true" aria-controls="filter-panels" aria-label=""><svg class="icon" aria-hidden="true"><use href="#i-chevron-up"/></svg></button>
        <div class="filter__tabs">
          <div role="tablist" aria-label="">
            <button class="tab" role="tab" id="tab-popular" aria-selected="true" aria-controls="panel-popular" tabindex="0"></button>
            <!-- ×5 -->
          </div>
          <span class="filter__mask" aria-hidden="true"></span>
        </div>
        <div class="filter__panels" id="filter-panels">
          <div class="filter__panels-inner">
            <div role="tabpanel" id="panel-popular" aria-labelledby="tab-popular" tabindex="0">
              <ul class="filter__list"><li><a class="filter__link" href="#gallery"><span class="filter__name"></span><span class="filter__count" aria-hidden="true"><span class="chip"></span></span></a></li><!-- ×12 --></ul>
            </div>
            <div role="tabpanel" id="panel-style" aria-labelledby="tab-style" tabindex="0" hidden></div>
            <!-- ×5 -->
          </div>
        </div>
      </div>
    </section>
    <section class="gallery" id="gallery" aria-label="">
      <div class="grid">
        <article class="card" id="card-1" aria-label="">
          <div class="card__mat">
            <a class="card__image" href="#card-1" tabindex="-1" aria-hidden="true"><span class="thumb"><svg class="thumb__art not-loaded" viewBox="0 0 800 500"><use href="#art-editorial"/></svg></span></a>
            <div class="card__toolbar">
              <button class="icon-btn icon-btn--grey icon-btn--40" type="button" aria-pressed="false" aria-label=""><svg class="icon" aria-hidden="true"><use href="#i-bookmark"/></svg></button>
              <a class="icon-btn icon-btn--grey icon-btn--40" href="#card-1" aria-label=""><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg></a>
            </div>
          </div>
          <div class="caption">
            <a class="caption__title" href="#card-1"><span class="caption__name"></span><time class="caption__date" datetime="2026-12-16T09:00:00Z"></time></a>
            <p class="caption__credits"><a href="#footer-studios"></a></p>
          </div>
        </article>
        <article class="card card--sponsor sponsor--sm" aria-label=""><!-- same anatomy, only the visit button --></article>
        <!-- … -->
      </div>
    </section>
    <nav class="pagination" aria-label="Pagination">
      <ol class="pagination__list">
        <li><button class="page-btn" type="button" disabled aria-label="Previous page"><svg class="icon" aria-hidden="true"><use href="#i-chevron-left"/></svg></button></li>
        <li><a class="page-btn" href="#gallery" aria-current="page">1</a></li>
        <!-- 2..5 -->
        <li><a class="page-btn page-btn--next" href="#gallery" aria-label="Next page" rel="next"><svg class="icon" aria-hidden="true"><use href="#i-chevron-right"/></svg></a></li>
      </ol>
    </nav>
    <section class="newsletter" id="newsletter" aria-labelledby="newsletter-title">
      <div class="newsletter__copy"><h2 id="newsletter-title"></h2><p></p></div>
      <form class="newsletter__form" novalidate>
        <label class="sr-only" for="news-email"></label>
        <div class="field"><input id="news-email" type="email" autocomplete="email" required placeholder=""><button class="icon-btn icon-btn--grey icon-btn--40" type="submit" aria-label=""><svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></button></div>
        <p class="field__error" role="alert" hidden></p>
      </form>
    </section>
  </main>
  <footer class="site-footer" id="site-footer">
    <div class="footer__statement"><p></p></div>
    <nav class="footer__col" id="footer-studios" aria-label="Site"><ul><li><a href="#gallery"></a></li><!-- ×6 --></ul></nav>
    <nav class="footer__col" aria-label="Best of"><ul><!-- ×4 --></ul></nav>
    <nav class="footer__col" aria-label="Social"><ul><!-- ×4 --></ul></nav>
  </footer>
  <div class="dialog" id="subscribe-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" hidden>
    <div class="dialog__overlay" data-close></div>
    <div class="dialog__panel"><h2 id="dialog-title"></h2><p></p><form class="dialog__form" novalidate><!-- field --></form><button class="icon-btn dialog__close" type="button" aria-label="" data-close><svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button></div>
  </div>
  <div role="region" aria-label="Notifications"><ol class="toasts" aria-live="polite"></ol></div>
  <script src="../../js/siteinspire/script.js" defer></script>
</body>
```

---

## Components

### Button base (Tremor-style)

All buttons share: `display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: var(--radius-full); font: 400 14px/20px var(--font-sans); letter-spacing: var(--tracking); cursor: pointer; transition: color, background-color, border-color, opacity var(--dur-press) var(--ease-in-out)` (observed `duration-100`). No transforms, no scale on press, no shadows (observed). Disabled: `color: var(--c-faint); background: transparent; pointer-events: none` (observed Tremor disabled).

### Primary pill (`.btn--primary`)

- `height: 40px; padding: 0 16px; gap: 6px; background: var(--c-primary); color: var(--c-on-primary)`; icon 16px (`mr-1.5`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#18181B` | `#FFFFFF` | none | none | 100ms |
| Hover | `rgba(24, 24, 27, 0.9)` | `#FFFFFF` | none | none | 100ms |
| Focus-visible | `#18181B` | `#FFFFFF` | `outline: 2px solid #09090B; outline-offset: 2px` | none | none |
| Active | `#3F3F46` (spec) | `#FFFFFF` | none | none | 100ms |
| Disabled | transparent | `#A1A1AA` | none | none | — |

### Nav pill (`.nav__link`)

- `height: 36px; padding: 0 12px` (spec), transparent, `color: var(--c-text)`; works for the `button` item too (`background: none`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#18181B` | none | none | 100ms |
| Hover | `#F4F4F5` | `#18181B` | none | none | 100ms |
| Focus-visible | `#F4F4F5` | `#18181B` | `outline: 2px solid #09090B; outline-offset: 2px` | none | none |
| Active | `rgba(228, 228, 231, 0.8)` | `#18181B` | none | none | 100ms |
| Current (`aria-current="page"`) | `#F4F4F5` (spec) | `#18181B` | none | none | — |

### Icon button (`.icon-btn`)

- Square circle, icon 16px centered, `padding: 0`. Sizes: default 32px; `.icon-btn--40` 40px (card toolbar, newsletter submit, burger). Variants: `--grey` (`background: var(--c-surface)`), `--white` (`background: #FFFFFF`, slideshow arrows).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#F4F4F5` (grey) / `#FFFFFF` (white) | icon `#18181B` | none | none | 100ms |
| Hover | `rgba(228, 228, 231, 0.8)` | icon `#18181B` | none | none | 100ms |
| Focus-visible | as default | icon `#18181B` | `outline: 2px solid #09090B; outline-offset: 2px` | none | none |
| Active / pressed (`aria-pressed="true"`) | `#E4E4E7` | icon filled `currentColor` (bookmark) | none | none | 100ms |
| Disabled | transparent | icon `#A1A1AA` | none | none | — |

### Search field (`.search`)

- **Anatomy:** `search > form > svg.search__icon + label.sr-only + input.search__input + ul.search__list`.
- **Box:** `position: relative; width: var(--search-w)` (observed `max-w-48`); input `height: 40px; width: 100%; padding: 0 16px 0 36px; border: 0; border-radius: var(--radius-full); background: transparent; font-size: 14px; color: var(--c-text)` (observed `h-10 rounded-full border-none pl-9`); icon `position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--c-faint)`; placeholder `color: var(--c-muted)` (spec; v1 rest `#A1A1AA` fails contrast).
- **< 768px:** form `width: 32px` collapsed (input `padding-left: 28px; cursor: pointer; color: transparent` while collapsed), `transition: width var(--dur-fast) var(--ease-out)`; `:focus-within` → `width: min(192px, calc(100vw - 128px))` (observed `max-md:w-8` → `max-md:focus:w-48`). Below 480px the wordmark text hides while the search is focused (spec) so nothing overlaps.
- **Suggestions (spec):** `ul.search__list[role=listbox]` `position: absolute; top: calc(100% + 6px); left: 0; width: 288px; max-width: calc(100vw - 48px); background: #FFFFFF; border: 1px solid var(--c-line); border-radius: var(--radius-lg); padding: 4px; box-shadow: var(--shadow-lg)`; options `li[role=option]` 36px tall, `padding: 0 10px; border-radius: 6px; font-size: 14px`, active option `background: var(--c-surface)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | placeholder `#71717A` | none | none | 200ms |
| Hover | `#FAFAFA` | `#18181B` | none | none | 200ms |
| Focus-visible | `#FAFAFA` | `#18181B` | `box-shadow: inset 0 0 0 1px #E4E4E7` (observed ring-zinc-200) + `outline: 2px solid #09090B; outline-offset: 2px` | width grows < 768px | 200ms |
| Active (list open) | `#FAFAFA` | `#18181B` | as focus | none | — |
| Disabled | n/a | — | — | — | — |

### Filter tab (`.tab`)

- `height: 40px; padding: 0 14px; border-radius: var(--radius-full); background: transparent; font-size: 16px` (≥ 768 `14px`), `white-space: nowrap` (observed `h-10 px-3.5 text-base md:text-sm`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#71717A` | none | none | 100ms |
| Hover | `#F4F4F5` | `#18181B` | none | none | 100ms |
| Focus-visible | `#F4F4F5` | `#18181B` | `outline: 2px solid #09090B; outline-offset: -2px` (inside the scroller) | none | none |
| Active (selected) | transparent | `#18181B` | none | none | 100ms |
| Disabled | n/a | — | — | — | — |

### Category link (`.filter__link`)

- **Anatomy:** `a.filter__link > span.filter__name + span.filter__count > span.chip`.
- **Box:** `position: relative; display: inline-flex; padding: 2px 0` (≥ 1024 `4px 0`), `font-size: var(--fs-filter); color: var(--c-text); text-decoration: none; transition: color var(--dur-fade) var(--ease-out)`.
- **Count chip:** `.filter__count { position: absolute; top: 0; bottom: 0; right: -8px; z-index: var(--z-image); display: flex; align-items: center; padding-left: 4px; background: var(--c-chip-fade); transform: translateX(100%); opacity: 0; pointer-events: none; transition: opacity var(--dur-fade) var(--ease-out) }` (observed); `.chip { border-radius: var(--radius-full); background: var(--c-surface); padding: 0 8px; font-size: var(--fs-chip); color: var(--c-text-strong); font-variant-numeric: lining-nums }`. The count is also in the link's accessible name (visually hidden ", 412 sites").

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#18181B` | none | chip hidden | 150ms |
| Hover | transparent | `#71717A` | none | chip `opacity: 1` | 150ms |
| Focus-visible | transparent | `#18181B` | `outline: 2px solid #09090B; outline-offset: 2px; border-radius: 2px` | chip `opacity: 1` | none |
| Active | transparent | `#3F3F46` | none | — | 100ms |
| Disabled | n/a | — | — | — | — |

### Website card (`.card`)

- **Anatomy:** `article.card` (`container-type: inline-size`) → `.card__mat` (`position: relative; display: block; border-radius: var(--radius-sm); background: var(--c-surface); padding: var(--mat-pad)`, `--mat-pad: 8px`, `16px` at `@container (min-width: 12rem)`, `24px` at `(min-width: 16rem)`) → `a.card__image > .thumb` (`position: relative; aspect-ratio: 16 / 10; width: 100%; overflow: hidden; border-radius: var(--radius-xs); background: var(--c-surface-2)`) → `svg.thumb__art` (`position: absolute; inset: 0; width: 100%; height: 100%; z-index: var(--z-image); transition: opacity var(--dur-image) var(--ease-out)`; `.not-loaded` = `opacity: 0`).
- **Toolbar:** `.card__toolbar { position: absolute; right: calc(var(--mat-pad) + 16px); bottom: calc(var(--mat-pad) + 16px); z-index: var(--z-toolbar); display: none; gap: 8px }` (observed `right-10 bottom-10` = 40px with the 24px mat); shown (`display: flex`) at `@container (min-width: 16rem)` (observed `@2xs:flex hidden`); ≥ 1024 `opacity: 0; transition: opacity var(--dur-fade) var(--ease-in-out)`, `.card:hover .card__toolbar, .card:focus-within .card__toolbar { opacity: 1 }`.
- **Caption:** `.caption { display: flex; flex-direction: column; gap: 4px; padding-top: 8px }`; `a.caption__title { display: flex; flex-wrap: wrap; align-items: flex-end; column-gap: 8px; color: var(--c-text); text-decoration: none; transition: color var(--dur-fade) var(--ease-out) }`; `.caption__date { display: none; margin-left: auto; color: var(--c-muted); font-size: 14px }` (spec right alignment), shown at `@container (min-width: 8rem)`; `.caption__credits { display: flex; flex-wrap: wrap; gap: 4px; font-size: 14px; color: var(--c-muted) }`, links `color: inherit`, hover `#3F3F46`.
- **Sponsor variant:** same anatomy; toolbar has only the visit button; caption name `sponsor.name`, credits line `sponsor.tag`; thumbnail art `#art-ghost`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | mat `#F4F4F5` | title `#18181B`, date `#71717A` | none | toolbar `opacity: 0` (≥ 1024) | — |
| Hover | mat `#F4F4F5` | title `#71717A` (title hover only) | none | toolbar `opacity: 1` | 150ms |
| Focus-visible | mat `#F4F4F5` | title `#18181B` | outline on the focused link/button | toolbar `opacity: 1` | none |
| Active | mat `#F4F4F5` | title `#3F3F46` | none | — | 100ms |
| Loading | thumb well `#FAFAFA` with `animation: pulse 2s var(--ease-in-out) infinite` | — | — | art `opacity: 0` | 500ms fade when loaded |

### Slideshow dot (`.dot`)

- `width: 24px; height: 24px; border: 0; background: transparent; border-radius: 50%; display: inline-grid; place-items: center; margin-left: -12px` (first: 0); `::before { content: ""; width: 4px; height: 4px; border-radius: 50%; background: var(--c-dot); transition: background-color var(--dur-fade) var(--ease-out) }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | dot `#D4D4D8` | — | none | none | 150ms |
| Hover | dot `#71717A` | — | none | none | 150ms |
| Focus-visible | dot `#71717A` | — | `outline: 2px solid #09090B; outline-offset: -4px` | none | none |
| Active (current) | dot `#09090B` | — | none | none | 150ms |
| Disabled | n/a | — | — | — | — |

### Pagination button (`.page-btn`)

- `width/height: 32px` (≥ 1024 `40px`), `border-radius: var(--radius-full); font-size: 14px; font-variant-numeric: tabular-nums; color: var(--c-text); text-decoration: none`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent (`--next`: `#F4F4F5`) | `#18181B` | none | none | 100ms |
| Hover | `#F4F4F5` (`--next`: `rgba(228, 228, 231, 0.8)`) | `#18181B` | none | none | 100ms |
| Focus-visible | as hover | `#18181B` | `outline: 2px solid #09090B; outline-offset: 2px` | none | none |
| Active (`aria-current="page"`) | `#18181B` | `#FFFFFF` | none | none | 100ms |
| Disabled (prev on page 1) | transparent | `#A1A1AA` | none | none | — |

### Email field (`.field input`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#FFFFFF` | `#18181B`, placeholder `#71717A` | 1px `#D4D4D8` | none | 100ms |
| Hover | `#FFFFFF` | same | 1px `#A1A1AA` (spec) | none | 100ms |
| Focus-visible | `#FFFFFF` | same | 1px `#71717A` + `box-shadow: 0 0 0 1px #E4E4E7` (observed `focus:ring-1 ring-zinc-200 border-zinc-500`) | none | 100ms |
| Invalid (`aria-invalid="true"`) | `#FFFFFF` | same | 1px `#EF4444`; message `#DC2626` 14px below | none | — |
| Disabled (while "sending") | `#FAFAFA` | `#A1A1AA` | 1px `#E4E4E7` | none | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js | 15.x (App Router, Turbopack) | `/_next/static/chunks/turbopack-*.js`, `?dpl=dpl_…` on every asset, `next-route-announcer`, `next-size-adjust` meta | RSC payload in `self.__next_f.push(...)` |
| React / React DOM | 19 | RSC wire format; `react-dom` in the 426 KB client chunk | Server + client components |
| Tailwind CSS | 3.x | 134 KB utility CSS (`0usi_7_-x8q-f__ae5f3e3b.css`), `@container` utilities | With `@tailwindcss/container-queries` |
| Radix UI primitives | — | `data-radix-collection-item`, `data-radix-scroll-area-viewport`, `role="tablist"`, dialog `aria-haspopup` | Tabs, Scroll Area, Dialog, Popover, Navigation Menu |
| Tremor Raw | — | `tremor-id="tremor-raw"` on buttons and inputs | Button/input styling layer (cva variants) |
| class-variance-authority | — | tokens in several chunks | Variant classes |
| Lucide icons | — | `class="lucide lucide-search"` etc. (9 icons) | Inlined SVG |
| Zod | — | `zod` tokens in form chunks | Form validation |
| Sonner | — | toaster markers; two empty notification regions | Toasts |
| PostHog | — | `PostHogProvider` tokens | Analytics (not built) |
| Sentry | — | `sentry` tokens | Error monitoring (not built) |
| Google Tag Manager / GA4 | — | `gtm.js?id=…`, `gtag/js?id=…` | Analytics (not built) |

Not present: GSAP, Framer Motion, Lottie, Three.js/WebGL, smooth-scroll or page-transition libraries. All motion is CSS transitions, CSS keyframes, the View Transitions API (filter) and an inline `translate3d` on the slideshow track.

**Build allowances:** no external JavaScript at all. `script.js` is one vanilla IIFE. The only external request is the Google Fonts stylesheet.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `filter-fade-in` | `playwright/css/0usi_7_-x8q-f__ae5f3e3b.css:1` (minified) | 200ms, delay 100ms | ease-out | `::view-transition-new(.filter-fade)`; build: `.is-entering` on the new panel |
| `filter-fade-out` | same | 200ms | ease-out | `::view-transition-old(.filter-fade)`; build: `.is-leaving` on the old panel |
| `pulse` | same | 2s infinite | `cubic-bezier(0.4, 0, 0.6, 1)` | `animate-pulse` on loading thumbnails |
| `spin` | same | 1s infinite | linear | `animate-spin` (spinner in the submit button while "sending", spec use) |
| `dots-fade` | same | 1.25s infinite | ease-in-out | three-dot loader (not used by the build) |
| `accordion-down`, `accordion-up` | same | 200ms | ease-out | Radix accordion (not on the homepage) |
| `enter`, `exit` | same | `--tw-enter-*` vars | — | Radix open/close; build: `dialog-in`, `panel-in` |
| `dialog-in` (spec) | build only | 150ms | `--ease-out` | dialog open |
| `panel-in` (spec) | build only | 200ms | `--ease-out` | mobile menu open |
| `toast-in` / `toast-out` (spec) | build only | 200ms / 150ms | `--ease-out` / `--ease-in` | toast show / dismiss |

The dump gives names, durations and easings but not the bodies of the two filter keyframes; the bodies below for them are spec (opacity-only, matching the `filter-fade` name). `pulse` and `spin` are Tailwind's standard bodies.

```css
@keyframes filter-fade-in {   /* (spec body) */
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes filter-fade-out {  /* (spec body) */
  from { opacity: 1; }
  to   { opacity: 0; }
}

@keyframes pulse {            /* Tailwind body */
  50% { opacity: 0.5; }
}

@keyframes spin {             /* Tailwind body */
  to { transform: rotate(360deg); }
}

@keyframes dialog-in {        /* (spec) */
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes panel-in {         /* (spec) */
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes toast-in {         /* (spec) */
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes toast-out {        /* (spec) */
  from { opacity: 1; }
  to   { opacity: 0; }
}
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| Custom `Slideshow` component (original) | track `translate3d` | arrow, dot, key, swipe | Build: `slideshow-go` |
| View Transitions API (original) | filter cross-fade | tab change, collapse | Build: `filter-switch` with keyframes |
| CSS `transition-all` (original) | search width 32 → 192px | focus < 768px | Build: same |
| Image `onLoad` (original) | remove `.not-loaded`, opacity 0 → 1 in 500ms | image loaded | Build: IntersectionObserver simulates load |
| Sonner (original) | toast enter/exit | events | Build: `toast()` |

**Timeline `slideshow-go(n)`:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `.dot` | `aria-current` moves to dot n | — | — |
| 0 | 150 | `.dot::before` | old `#09090B → #D4D4D8`, new `#D4D4D8 → #09090B` | `--ease-out` | — |
| 0 | 300 | `.slideshow__track` | `--x: -(offsetLeft of slide n)px` | `--ease-in-out` | — |
| 0 | 0 | `.hero__caption` | text and `href` → slide n | — | — |
| 300 | 0 | `.slide` | `aria-hidden`/`inert` on off-screen slides updated | — | — |

**Timeline `filter-switch(tab)`:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `.tab` | `aria-selected`, `tabindex` swap | — | — |
| 0 | 200 | old `[role=tabpanel]` | `animation: filter-fade-out` (opacity 1 → 0) | ease-out | — |
| 200 | 0 | old / new panel | old `hidden = true`; new `hidden = false` | — | — |
| 200 | 200 (+100 delay) | new `[role=tabpanel]` | `animation: filter-fade-in 200ms ease-out 100ms both` | ease-out | — |
| 500 | 0 | new panel | remove animation classes | — | — |

**Timeline `filter-collapse`:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 300 | `.filter__panels` | `grid-template-rows: 1fr → 0fr`, `opacity: 1 → 0` | `--ease-out` | — |
| 0 | 300 | `.filter__toggle .icon` | `rotate(0) → rotate(180deg)` | `--ease-out` | — |
| 300 | 0 | `.filter__panels-inner` | `visibility: hidden` (removes links from tab order) | — | — |

Expand runs the same steps in reverse (`visibility` restored at 0ms).

### Page transitions

N/A. Route changes on the original are instant (no template cross-fade); `next-route-announcer` announces them. The sample is one page.

---

## Behavior & State

### Slideshow

- **Elements:** `#featured`, `.slideshow`, `.slideshow__track`, `.slide` × 6, `.dot` × 6, `.hero__caption`, prev/next buttons.
- **State:** `index = 0`, `count = 6`, `x = 0`, `drag = null`.
- **Events:** prev/next click → `go(index ∓ 1)`; dot click → `go(i)`; `keydown` ArrowLeft/ArrowRight while focus is inside `#featured` → prev/next; `pointerdown/move/up` on `.slideshow` (touch and pen only, spec): horizontal drag > 40px → next/prev, else snap back; `resize` (debounced 150ms) → recompute `x` without transition.
- **Pseudo-code:** `go(n){ index = (n + count) % count; x = -slides[index].offsetLeft + slides[0].offsetLeft; track.style.setProperty('--x', x + 'px'); dots.forEach((d, i) => d.toggleAttribute('aria-current', i === index)); dots[index].setAttribute('aria-current', 'true'); caption.textContent = data[index].name; caption.href = '#card-' + (index + 1); slides.forEach((s, i) => { s.inert = i !== index && !visible(s); }); }` — wrap-around at both ends (spec; the original's end behavior is not in the dump).
- **Edge cases:** no auto-play ever (observed); reduced motion → `--dur-slide: 0ms`; at ≥ 1024px the last slide still aligns its left edge with the viewport start (empty band to the right is acceptable); no JS → slides form a horizontally scrollable strip (`.no-js .slideshow { overflow-x: auto }`).

### Filter tabs and collapse

- **Elements:** `[role=tab]` × 5, `[role=tabpanel]` × 5, `.filter__toggle`, `.filter__panels`, `.filter__mask`.
- **State:** `active = 'popular'`, `collapsed = false`, `busy = false`.
- **Events:** tab click → `select(tab)`; ArrowRight/ArrowLeft/Home/End inside the tablist move focus and select (automatic activation, Radix default); toggle click → `collapsed = !collapsed`; tab list `scroll` + `resize` → show the mask only when `scrollWidth - scrollLeft - clientWidth > 1`.
- **Pseudo-code:** `select(tab){ if (busy || tab.id === current.id) return; busy = true; tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); oldPanel.classList.add('is-leaving'); setTimeout(() => { oldPanel.hidden = true; oldPanel.classList.remove('is-leaving'); newPanel.hidden = false; newPanel.classList.add('is-entering'); }, 200); setTimeout(() => { newPanel.classList.remove('is-entering'); busy = false; }, 500); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }` — `toggle(){ collapsed = !collapsed; block.classList.toggle('is-collapsed', collapsed); toggleBtn.setAttribute('aria-expanded', !collapsed); toggleBtn.setAttribute('aria-label', collapsed ? copy.expand : copy.collapse); }`.
- **Edge cases:** reduced motion → no fades (instant swap), no collapse transition; collapsed state keeps the tabs visible (only the panels collapse, spec); panels are all present in the HTML (the original hydrates empty shells; the build ships full lists).

### Category count chips

- Pure CSS (`:hover` and `:focus-visible` on `.filter__link`). Touch devices never see the chip (it is decorative; the count is in the accessible name).

### Card image loading

- **Elements:** `.thumb__art.not-loaded`, `.thumb`.
- **State:** none beyond the class.
- **Events:** `IntersectionObserver` (`rootMargin: "200px"`) → on first intersection wait `120 + (i % 3) * 80` ms (spec, staggered "load"), then remove `.not-loaded` and `.thumb.is-loading`.
- **Edge cases:** the first 3 cards and all hero slides start loaded (observed `priority` on the first card; the build extends it to the first row); reduced motion → no pulse, instant opacity; no JS → `.no-js .not-loaded { opacity: 1 }`.

### Relative dates

- **Elements:** `time.caption__date[datetime]`.
- **Pseudo-code:** `const REF = Date.parse('2026-12-18T12:00:00Z'); const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' }); text = format(Date.parse(dt) - REF)` choosing days (< 7), weeks (< 5), else months; the reference date is fixed (spec) so the output never drifts.
- **Edge cases:** the HTML ships the computed text already ("2 days ago" etc., from the Copy deck), so no-JS shows the same.

### Bookmarks

- **Elements:** card toolbar `button[aria-pressed]`.
- **State:** `saved = new Set()` (in memory only; nothing persisted, spec).
- **Events:** click → toggle `aria-pressed`, `aria-label` (`card.save` ↔ `card.unsave` with the site name), `toast(saved ? copy.toastSaved : copy.toastRemoved)`.

### Search

- **Elements:** `#q`, `#search-suggestions`.
- **State:** `open`, `activeIndex = -1`, `items` = the 11 site names + 12 popular category names.
- **Events:** `input` → filter items whose name contains the query (case-insensitive), max 6, render options, `aria-expanded="true"` when ≥ 1; ArrowDown/ArrowUp move `activeIndex` and set `aria-activedescendant`; Enter → choose active (site → `location.hash = '#card-N'` and focus its title link; category → select the Popular tab and focus that link) or, with no active option, `toast(copy.searchToast)` and `preventDefault`; Escape → close (second Escape clears the input); `blur` → close after 150ms.
- **Edge cases:** no results → show one disabled option `search.empty`; < 768px collapse back to 32px on blur.

### Mobile menu

- **Elements:** `.burger`, `#menu`.
- **State:** `open`; `aria-expanded`; `body.menu-open`.
- **Events:** burger click → toggle; Escape → close and focus the burger; click on any link inside → close; resize to ≥ 1024px → close.
- **Pseudo-code:** `setOpen(v){ menu.hidden = !v; burger.setAttribute('aria-expanded', v); burger.setAttribute('aria-label', v ? copy.menuClose : copy.menuOpen); burgerUse.setAttribute('href', v ? '#i-x' : '#i-menu'); if (v) menu.querySelector('a, button').focus(); }`.
- **Edge cases:** focus is not trapped (it is a disclosure, not a modal, spec); the page stays scrollable.

### Subscribe dialog and newsletter form

- **Elements:** header/menu "subscribe" button, `#subscribe-dialog`, `.newsletter__form`, `.dialog__form`.
- **State:** `dialogOpen`, `lastFocus`; per form `status: idle | sending | done`.
- **Events:** trigger → `openDialog()`: un-hide, `document.body.style.overflow = 'hidden'`, focus the email input, trap Tab/Shift+Tab inside the panel; Escape, overlay click or close button → `closeDialog()`: hide, restore overflow, focus `lastFocus`. Form `submit` → `preventDefault`; validate with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`; invalid → `aria-invalid="true"`, show `news.error`, focus input; valid → `status = 'sending'`, submit button shows a 16px spinner (`spin`), after 600ms (spec) `status = 'done'`, clear the input, `toast(copy.newsDone)`, close the dialog if it is the dialog form. Nothing is sent anywhere.
- **Edge cases:** `input` event clears the invalid state; reduced motion → no dialog animation.

### Toasts

- `toast(msg)`: create `li.toast` with the text, append to `ol.toasts`; after `--dur-toast` (4000ms) add `.is-leaving` (`toast-out` 150ms) then remove on `animationend` (fallback `setTimeout` 300ms). Maximum 3 visible; the oldest is removed first.

### Pagination

- Links point to `#gallery`. Click on a page number (spec, sample-only behavior): `preventDefault`; move `aria-current` and the active style to it; enable the Previous button unless page 1; rotate the 11 card elements by `(page - 1) * 3` positions in the DOM (sponsor cards stay in place); scroll `#gallery` into view (`behavior: 'smooth'` unless reduced motion). Next/Previous step by one, clamped 1–5; on page 5 the Next link gets `aria-disabled="true"`.

---

## Assets

### 3D models

N/A — no 3D assets; `tools/tmp/siteinspire/models/` is empty and no WebGL code is in the chunks.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Scto Grotesk A | 300, 300 italic, 400, 400 italic, 500, 500 italic, 700, 700 italic | woff2 (8 files, ~267 KB) | `/_next/static/media/SctoGroteskA_*.woff2` | yes (`next/font/local`, all preloaded, `font-display: swap`) |
| `fontSctoGroteskA Fallback` | — | `local(Arial)` with `ascent-override: 91.2%`, `descent-override: 21.57%`, `line-gap-override: 23.81%`, `size-adjust: 102.53%` | font CSS `00ok5g~2ojer3__5010027d.css` | generated |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `playwright/images/*.jpg` (28 files) | JPEG | 640×400 cached (originals 2880×1800) | 6.6–56 KB | `r2.siteinspire.com/cdn-cgi/image/width=…,height=…,quality=75,format=auto,gravity=top,fit=crop/<id>.jpg` | Screenshots of third-party featured sites, 16:10, `object-position: top`; srcset 384/640/960/1920 wide |
| `playwright/images/mobbin-ghost__32144e94.png` | PNG | not extracted | 17.9 KB | sponsor asset | Grey "ghost" artwork for the sponsored card |
| `playwright/images/ga-audiences__*` | text | — | 42 B | analytics pixel | Not an image |

The screenshots depict other companies' websites; they are the content of the gallery, not of the brand, and MUST NOT be copied or hotlinked.

### SVGs & icons

- Inline wordmark SVG (`viewBox="0 0 280 58"`, glyph paths, `fill="currentColor"`) rendered at 18px (mobile) / 20px (desktop) tall, present in both header trees.
- 9 Lucide icons inlined (see Iconography).
- Not-found route (RSC payload only): a 40×40 SVG with one `<circle r="20">` in brand red.
- Favicons referenced (`/favicon.svg`, `/icon-*.svg`, `/apple-icon-*.png`) but not captured.

### Audio & video

N/A — no `<audio>` or `<video>` in the DOM; `media/` is empty.

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Wordmark SVG | Live text | `span.logotype__name` = `brand.wordmark`, Inter Tight 500, `#000000`, 16/18px, tracking -0.03em. MUST NOT trace the original glyphs |
| Logo disc | CSS circle | `span.logotype__disc` 32/40px, `#EF4444` |
| Favicon | Data-URI SVG | `<svg viewBox='0 0 32 32'><circle cx='16' cy='16' r='14' fill='#EF4444'/></svg>` (URL-encode `#` as `%23`) |
| 28 featured-site screenshots | 6 inline SVG "mock website" artworks × per-card palettes | `<symbol id="art-…" viewBox="0 0 800 500">` drawn with CSS custom properties `--t-bg`, `--t-ink`, `--t-mid`, `--t-soft`, `--t-accent` set on each `.thumb` (recipes and palettes below) |
| Sponsor ghost PNG | `#art-ghost` symbol | greys only: `--t-bg: #FAFAFA; --t-ink: #D4D4D8; --t-mid: #E4E4E7; --t-soft: #F4F4F5; --t-accent: #D4D4D8` |
| Lucide icons | Inline symbols | Iconography table |

**Artwork recipes** (all inside `viewBox="0 0 800 500"`; colors via `style="fill: var(--t-…)"`; rounded rects use `rx` as given):

1. `art-editorial`: bg rect 800×500 `--t-bg`; logo bar `x60 y42 w118 h12 rx2` ink; two nav pills `x620/x678 y44 w44 h8 rx4` mid; accent dot `cx754 cy48 r10`; headline bars `x60 y132 w416 h54`, `x60 y200 w336 h54` ink (rx3); accent bar `x60 y268 w184 h54` accent; three text lines `x60 y366/390/414 w264/222/246 h10 rx5` mid; image panel `x520 y132 w220 h292 rx4` soft with a circle `cx630 cy266 r58` mid at opacity .35.
2. `art-swiss`: bg; big accent square `x470 y88 w252 h252`; ink bars `x60 y108 w324 h36` and `x60 y158 w240 h36`; three mid lines from `y214`, 24px apart; six mid dots `cx66…246 step 36, cy428, r6`; hairline `x452 y88 w2 h340` mid at .4.
3. `art-dark` (use with a dark `--t-bg`): centered soft bar `x212 y118 w376 h44`; mid bar `x268 y176 w264 h44`; three soft cards `x60/293/526 y300 w213 h122 rx4` at opacity .85/.65/.45; accent pill `x348 y452 w104 h28 rx14`.
4. `art-commerce`: logo bar `x60 y42 w132 h12`; basket circle `cx700 cy48 r15` stroke mid 4; three product tiles `x60/306/552 y118 w188 h232 rx6` soft, each with an image `w156 h138` mid .45 inset 16px, a name bar `w72 h10` ink and a price bar `w46 h8` mid.
5. `art-type`: bg; giant ink letterform built from rects: `x60 y90 w220 h320`, cut-out `x120 y150 w100 h200` in `--t-bg`; second block `x320 y90 w420 h96` accent; lines `x320 y230/260/290 w380/330/360 h12 rx6` mid; footer rule `x60 y450 w680 h2` mid.
6. `art-gallery`: bg; 3×2 grid of soft tiles `x60+ (i%3)*236, y70 + floor(i/3)*190, w212 h170 rx4`; tile 2 filled accent; tile 5 filled ink.

**Per-card palettes** (`--t-bg`, `--t-ink`, `--t-mid`, `--t-soft`, `--t-accent`):

| Card | Art | `--t-bg` | `--t-ink` | `--t-mid` | `--t-soft` | `--t-accent` |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | editorial | `#FFFFFF` | `#18181B` | `#A1A1AA` | `#F4F4F5` | `#2563EB` |
| 2 | swiss | `#F5F1E8` | `#1C1917` | `#A8A29E` | `#E7E5E4` | `#EA580C` |
| 3 | dark | `#101014` | `#F4F4F5` | `#71717A` | `#E4E4E7` | `#A3E635` |
| 4 | commerce | `#FFFFFF` | `#111827` | `#9CA3AF` | `#F3F4F6` | `#059669` |
| 5 | type | `#FEF3C7` | `#1E1B4B` | `#A5B4FC` | `#FDE68A` | `#DB2777` |
| 6 | gallery | `#F8FAFC` | `#0F172A` | `#94A3B8` | `#E2E8F0` | `#0EA5E9` |
| 7 | editorial | `#0B132B` | `#F1F5F9` | `#64748B` | `#1E293B` | `#F59E0B` |
| 8 | swiss | `#FFFFFF` | `#000000` | `#737373` | `#E5E5E5` | `#DC2626` |
| 9 | commerce | `#FDF2F8` | `#500724` | `#F9A8D4` | `#FCE7F3` | `#BE185D` |
| 10 | type | `#ECFDF5` | `#064E3B` | `#6EE7B7` | `#D1FAE5` | `#0D9488` |
| 11 | gallery | `#18181B` | `#FAFAFA` | `#52525B` | `#27272A` | `#F97316` |

Hero slides 1–6 reuse cards 1–6 (same art and palette). The build MUST NOT hotlink or copy any asset from `siteinspire.com`, `r2.siteinspire.com` or the featured sites.

---

## Motion & Interaction

### Principles

- Easing: `--ease-in-out` (Tailwind default `cubic-bezier(0.4, 0, 0.2, 1)`) for buttons and the slideshow; `--ease-out` for hover reveals, search width, filter, image fade; linear only for the spinner.
- Durations: `--dur-press` 100ms (button colors), `--dur-fade` 150ms (toolbar, chip, link color, dots), `--dur-fast` 200ms (search width, filter fades, menu), `--dur-slide` 300ms (track, spec), `--dur-collapse` 300ms, `--dur-image` 500ms (thumbnail fade-in), `--dur-pulse` 2s.
- Nothing moves on its own: no auto-play, no marquee, no parallax, no scroll-triggered reveals (observed). The only infinite animation is the loading pulse.

### Specific behaviors

- **Link hover:** card titles and category links shift `#18181B → #71717A`; credits `#71717A → #3F3F46`; never underlined.
- **Button hover:** grey buttons go `#F4F4F5 → rgba(228, 228, 231, 0.8)`; primary goes to 90 % opacity fill; no scale, no lift.
- **Card hover:** only the toolbar fades in and the hovered title greys; the image does not zoom (MUST NOT).
- **Slideshow:** 300ms translate; dots and caption update immediately.
- **Search (< 768px):** 32px circle grows to 192px in 200ms on focus, shrinks on blur.
- **Filter:** 200ms fade out / 200ms fade in after 100ms on tab change; 300ms collapse.
- **Thumbnail load:** pulse on the `#FAFAFA` well, then the artwork fades in over 500ms.
- **Cursor:** default cursors only; `pointer` on buttons and links.

### Reduced motion

Observed: `@media (prefers-reduced-motion: reduce) { *, ::before, ::after { scroll-behavior: auto; transition-duration: .01ms; animation-duration: .01ms; animation-iteration-count: 1 } }`, with the filter View Transition kept. The build uses the same rule (`!important`) and, in JS (`matchMedia('(prefers-reduced-motion: reduce)')`): slideshow `--dur-slide: 0ms`; tab switch is an instant swap with no timers; pagination scroll is instant; thumbnails appear at once (no pulse).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Base | none | 24px | 1 card per row | Mobile header (64px) with collapsed search + fixed burger; centered 2-line hero headline above full-width slides; filter full width with the toggle at the right; body 16px; no sponsor card |
| sm | `@media (min-width: 40em)` | 24px | 2 per row | Grid 6-span cards; sponsor card A visible (2nd) |
| md | `@media (min-width: 48em)` | 24px | 2 per row | Search shows full 192px field; filter links 18px; tabs 14px |
| lg | `@media (min-width: 64em)` | 32px | 3 per row | Desktop header (112px, 1/3 · 1/2 · 1/6), burger hidden; hero band split (headline left third, slides 75 % on the right two thirds); gaps 64/48; filter and pagination start at column 5; card toolbars hover-revealed; body 14px; newsletter one row 128px tall; footer 2/6 · 3/12 · 3/12 · 2/12; sponsor B (3rd) |
| 3xl | `@media (min-width: 120em)` | 32px | 4 per row | Hero headline 36/40; sponsor C (4th) |
| max-md | `@media (max-width: 47.99em)` | — | — | Collapsed 32px search that expands on focus |
| < 480px | `@media (max-width: 29.99em)` | — | — | Wordmark text hidden while the search is focused |
| hover | `@media (hover: hover)` | — | — | Toolbar opacity-0 rest state applies only with hover-capable pointers (spec; on touch-only lg tablets toolbars stay visible) |

Container-query thresholds on every card: date visible ≥ 128px, mat 16px ≥ 192px, mat 24px + toolbar ≥ 256px.

**320px rule:** at 320×568 nothing overflows (`document.documentElement.scrollWidth === 320`): gutter 24px → content 272px; card 272px wide (mat 24px, toolbar shown); hero headline lines ≤ 240px at 24px; tab list scrolls inside its own box; filter category links wrap; pagination (7 × 32px + 6 × 4px = 248px) fits; header: disc 32 + wordmark ≈ 84 + collapsed search 32 + 64px right padding fits in 320.

**Touch equivalents:** card toolbars always visible on touch (no hover); count chips are hover-only decoration; slideshow supports swipe plus the 32px arrows; all tap targets ≥ 32px except the 24px dots, which have the arrows as an equivalent control.

---

## Content & Voice

- **Tone:** quiet, curatorial, plain; the page speaks in labels, not slogans.
- **Sentence length:** the headline is one short phrase in two lines; the footer statement one sentence; everything else is labels of 1–4 words.
- **Capitalization:** sentence case for headings and UI; site, studio and category names in their own case.
- **Punctuation:** `+` and `&` allowed in names; no exclamation marks; relative dates in plain words ("2 days ago").
- **Numbers:** thousands with commas ("1,204"), lining figures.
- **Original copy:** MUST NOT be reused (headline, footer statement, newsletter lines, category taxonomy and footer link labels included). The deck below is written for the build; functional labels such as "Sign in" are generic UI words.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `skip.label` | `.skip-link` | Skip to content | 15 |
| `brand.wordmark` | `.logotype__name` | Siteinspire | 11 |
| `nav.links[1..4]` | header nav | Gallery · Studios · About · Newsletter | 5–10 each |
| `nav.signin` | primary pill | Sign in | 7 |
| `menu.open` / `menu.close` | burger `aria-label` | Open menu / Close menu | 9 / 10 |
| `search.label` | search label (hidden) | Search the gallery | 18 |
| `search.placeholder` | search placeholder | Search sites… | 13 |
| `search.empty` | no-result option | Nothing matches yet | 19 |
| `search.toast` | toast on bare Enter | Search results are not part of this sample. | 43 |
| `hero.label` | `#featured` `aria-label` | Recently featured | 17 |
| `hero.title` | `h1` (two lines) | Hand-picked websites / worth a second look | 41 |
| `filter.label` | `#filter` `aria-label` | Browse by category | 18 |
| `filter.collapse` / `filter.expand` | toggle label | Hide categories / Show categories | 15 / 15 |
| `filter.tabs[1..5]` | tabs | Popular · Style · Type of site · Subject · Built with | 5–12 each |
| `filter.popular` | panel 1 (name, count) | Bold type 1,204 · Motion 987 · Minimal 2,416 · Odd layouts 412 · Grids 803 · Portfolios 1,975 · Shops 498 · Agencies 1,322 · Illustration 356 · Photography 640 · Dark themes 288 · Editorial 731 | — |
| `filter.style` | panel 2 | Flat colour 512 · Monochrome 377 · Textured 143 · Retro 209 · Brutalist 166 · Pastel 121 | — |
| `filter.type` | panel 3 | Portfolio 1,975 · Online shop 498 · Microsite 264 · Publication 318 · Product launch 427 · Event 152 | — |
| `filter.subject` | panel 4 | Architecture 389 · Food & drink 274 · Fashion 431 · Music 236 · Technology 902 · Travel 188 | — |
| `filter.built` | panel 5 | Hand-coded 1,688 · Webflow 744 · Framer 391 · Shopify 302 · WordPress 655 · Squarespace 233 | — |
| `filter.countSr` | hidden suffix | , {n} sites | ≤ 14 |
| `gallery.label` | `#gallery` `aria-label` | Latest websites | 15 |
| `cards[1]` | name · credit · date | Halden Ceramics · Studio Arden · 2 days ago | — |
| `cards[2]` | | Northline Transit · Plain Office · 3 days ago | — |
| `cards[3]` | | Lowtide Records · Two Rivers Lab · 5 days ago | — |
| `cards[4]` | | Ember Coffee Works · Studio Arden · 1 week ago | — |
| `cards[5]` | | Paper Orbit · Field & Form · 1 week ago | — |
| `cards[6]` | | Saltbox Architects · Northward · 2 weeks ago | — |
| `cards[7]` | | Fieldnote Press · Plain Office · 2 weeks ago | — |
| `cards[8]` | | Kestrel Robotics · Unit Nine · 3 weeks ago | — |
| `cards[9]` | | Juniper & Vale · Field & Form · 3 weeks ago | — |
| `cards[10]` | | Common Ground Fund · Two Rivers Lab · 4 weeks ago | — |
| `cards[11]` | | Ostra Swim Club · Northward · last month | — |
| `card.aria` | `article` `aria-label` | Website card: {name} | ≤ 40 |
| `card.save` / `card.unsave` | bookmark label | Save {name} / Remove {name} from saved | ≤ 40 |
| `card.visit` | visit label | Open {name} | ≤ 30 |
| `sponsor.name` | sponsor card | Your studio here | 16 |
| `sponsor.tag` | sponsor credits line | Sponsored slot | 14 |
| `card.toastSaved` / `card.toastRemoved` | toasts | Saved to your list / Removed from your list | 19 / 23 |
| `pagination.prev` / `pagination.next` | labels | Previous page / Next page | 13 / 9 |
| `news.title` | newsletter heading | The weekly digest | 17 |
| `news.sub` | newsletter line | Twelve new sites every Friday. Leave whenever you like. | 55 |
| `news.label` | hidden label | Email address | 13 |
| `news.placeholder` | placeholder | you@example.com | 15 |
| `news.submit` | submit `aria-label` | Subscribe | 9 |
| `news.error` | error message | Enter a valid email address. | 28 |
| `news.done` | toast | Thanks — you are on the list. | 29 |
| `dialog.title` | dialog heading | Get the weekly digest | 21 |
| `dialog.body` | dialog text | One short email each Friday with the newest additions. | 54 |
| `dialog.close` | close label | Close | 5 |
| `footer.statement` | footer col 1 | An independent index of websites and the studios who make them. | 63 |
| `footer.main[1..6]` | footer col 2 | Gallery · Studios · About · Advertise · Contact · Privacy | 5–9 each |
| `footer.contact` | Contact `href` | mailto:hello@studio.example | — |
| `footer.best[1..4]` | footer col 3 | Best of today · Best of the week · Best of the month · Best of the year | 13–16 each |
| `footer.social[1..4]` | footer col 4 | Instagram · Pinterest · Bluesky · LinkedIn | 7–9 each (plain text, `href="#site-footer"`) |
| `toasts.label` | region label | Notifications | 13 |
| `meta.title` | `<title>` | Siteinspire — design study | 26 |
| `meta.description` | meta description | Sample build of a quiet gallery homepage: red-disc logo, manual slideshow, tabbed categories and a grid of 16:10 site thumbnails on grey mats. | 141 |

All site, studio and category names and counts are fictional or generic. Hero slides 1–6 show cards 1–6; the caption shows the card name.

---

## Information Architecture

| Route | Purpose | Primary component | In the sample |
| --- | --- | --- | --- |
| `/` | Homepage: hero, filter, grid, pagination, newsletter, footer | `WebsiteCard` | Built as the one page |
| `/websites`, `/websites/page/N` | Full index, paginated | grid | Pagination links → `#gallery` |
| `/websites/category/<slug>` | Category listing | grid | Category links → `#gallery` |
| `/websites/popular/{today,week,month,year}` | Ranked lists | grid | Footer "Best of" links → `#gallery` |
| `/website/<id>-<slug>` | Featured site detail | detail page | Card links → `#card-N` |
| `/profiles`, `/profile/<id>-<slug>` | Studio and designer profiles | profile page | Credits and "Studios" → `#footer-studios` |
| `/about`, `/sponsorship`, `/privacy` | Static pages | prose | Footer links → `#site-footer` |
| `/signin` | Account | auth | Sign-in pill → `#newsletter` |
| `/search?query=` | Search results | grid | Search suggestions only |
| `/websites/feed` | RSS | — | omitted |

The structure is flat: every route is one click from the homepage. All sample links are in-page anchors except `mailto:hello@studio.example`.

---

## Accessibility

- **Color contrast:** all text ≥ 4.5:1 (table under Color). Muted `#71717A` is used only on white (4.83), never on `#F4F4F5` (4.40). The search placeholder moves from `#A1A1AA` (2.56, original) to `#71717A` (spec). Error text uses `#DC2626` (4.83).
- **Focus indicators:** global `:focus-visible { outline: 2px solid #09090B; outline-offset: 2px }` (observed `focus-visible:ring-2 ring-zinc-950 ring-offset-2`), inset (`-2px`) inside the tab scroller and on dots; `:focus:not(:focus-visible) { outline: none }`.
- **Keyboard:** order = skip link → logo → 4 nav items → search → Sign in → slideshow slide link → dots → caption → prev/next → filter toggle → selected tab (roving tabindex) → panel links → per card: title link, save, visit (image link is `tabindex="-1"` to avoid duplicates) → pagination → email → submit → footer links. Tabs: arrows/Home/End. Slideshow: ArrowLeft/Right inside the region. Search combobox: arrows, Enter, Escape. Dialog: focus trap, Escape, focus return. Mobile menu: Escape returns focus to the burger.
- **Landmarks:** `header` (banner), `nav[aria-label="Main"]`, `search`, `main#main-content`, labelled sections (`#featured` carousel, `#filter`, `#gallery`, newsletter), `nav[aria-label="Pagination"]`, `footer` (contentinfo) with three labelled navs, `div[role=region][aria-label="Notifications"]`.
- **Carousel semantics:** `aria-roledescription="carousel"` on the section and `"slide"` on each group with "N of 6" labels; off-screen slides are `inert`; the caption link names the current site. The original has no live region; the build adds `aria-live="polite"` on the caption only when a slide changes from a button press (spec).
- **Images:** each thumbnail SVG has `role="img"` and `aria-label` = site name in the hero; in cards the image link is `aria-hidden` (the title link carries the name) and the SVG is decorative.
- **Target size:** buttons ≥ 32px; the 24px overlapping dots rely on the 32px arrows as the equivalent control (WCAG 2.5.8 exception).
- **Motion:** reduced-motion handled as above; nothing auto-plays.
- **Forms:** visible-or-hidden labels on every input, `aria-invalid` + `role="alert"` error, `autocomplete="email"`.

---

## Build Specification

### Files

- `showcase/html/siteinspire/index.html` — links `../../css/siteinspire/style.css`
  and `../../js/siteinspire/script.js` (two levels up, exactly).
- `showcase/css/siteinspire/style.css` — tokens first, then base, layout,
  components, sections, utilities, media and container queries, reduced motion.
- `showcase/js/siteinspire/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Siteinspire — design study</title>
  <meta name="description" content="Sample build of a quiet gallery homepage: red-disc logo, manual slideshow, tabbed categories and a grid of 16:10 site thumbnails on grey mats.">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23EF4444'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/siteinspire/style.css">
  <script src="../../js/siteinspire/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; at least one
`@keyframes`; no `console.error` outside a `catch` block; the HTML must
contain `../../css/siteinspire/style.css` and `../../js/siteinspire/script.js`.

### Build order

1. Write `index.html` from the DOM skeleton with every string from the Copy deck: 6 slides, 5 tab panels (all lists filled), 11 cards + 3 sponsor cards in the documented order, pagination, newsletter, footer, dialog, toast region.
2. Inline one hidden SVG sprite after `<body>` with the 10 icon symbols and the 7 artwork symbols (`art-editorial`, `art-swiss`, `art-dark`, `art-commerce`, `art-type`, `art-gallery`, `art-ghost`); set each `.thumb`'s `--t-*` palette inline (`style="--t-bg: #FFFFFF; …"`).
3. Paste the `:root` token block at the top of `style.css`; add the breakpoint overrides for `--fs-*`, `--gutter`, `--gap-x`, `--gap-y`, `--header-h`, `--logo-size` at 48em, 64em and 120em.
4. Base: box-sizing reset, `body { margin: 0; background: #FFFFFF; color: var(--c-text); font: 400 var(--fs-body)/var(--lh-body) var(--font-sans); letter-spacing: var(--tracking); font-variant-ligatures: none; -webkit-font-smoothing: antialiased }`, `.sr-only`, focus rules, `a { color: inherit; text-decoration: none }`.
5. Components: button base, `.btn--primary`, `.nav__link`, `.icon-btn` variants, `.search`, `.tab`, `.filter__link` + chip, `.dot`, `.page-btn`, `.field`.
6. Header (desktop row and mobile row), burger, mobile menu, skip link.
7. Hero: band, headline positions, slideshow viewport/track/slides, controls row.
8. Filter: block offset, toggle, tab scroller + mask, panels collapse grid.
9. Gallery: 12-column grid, card spans per breakpoint, sponsor visibility classes, card container queries (mat padding, toolbar, date).
10. Pagination, newsletter, footer, dialog, toasts.
11. `@keyframes`, hover media query, reduced-motion block.
12. `script.js`: IIFE, `no-js` → `js`, helpers (`$`, `$$`, `reduced`, `toast`), slideshow, tabs + collapse + mask, chips need no JS, thumbnail loader, relative dates, bookmarks, search combobox, mobile menu, dialog, newsletter forms, pagination.
13. Verify every Acceptance Criterion at 1920×1080, 1440×900, 1024×768, 768×1024, 375×812 and 320×568, with keyboard only and with reduced motion; run `node tests/run-tests.js`.

### Do not

- Do not reuse the original headline, footer statement, newsletter lines, category names or footer link labels (the previous build kept the original headline with one extra word and the original taxonomy); use the Copy deck.
- Do not trace, embed or approximate the original wordmark SVG; use live text.
- Do not use red anywhere except the logo disc, the favicon, and error borders/text.
- Do not add shadows to cards, header, buttons or inputs, and do not add hover zoom, lift or scale to cards or thumbnails.
- Do not auto-advance the slideshow, and do not add scroll-triggered reveal animations.
- Do not center the desktop hero headline or put it over the slides; it sits top-left in the left third, and the slides occupy the right two thirds.
- Do not use square corners on buttons, tabs, pagination or the search field; they are full pills/circles. Do not round the thumbnails more than 2px or the mats more than 4px.
- Do not use `#A1A1AA` for any text a user must read (placeholder included) and do not put `#71717A` text on `#F4F4F5`.
- Do not load any JavaScript library or icon font; inline the icons.
- Do not hotlink or copy screenshots of real websites; use the SVG artworks.
- Do not add dark mode, a copyright line or a footer logo.
- Do not use more than weights 400 and 500, or any second typeface.

---

## Acceptance Criteria

### Visual

- [ ] `body` computes `background-color: rgb(255, 255, 255)`, `color: rgb(24, 24, 27)`, font family starting with "Inter Tight", `letter-spacing: -0.4px`.
- [ ] At 1440×900 the header is fixed, 112px tall, white, with a 1px `#E4E4E7` bottom border; at 375px it is 64px.
- [ ] The logo disc is a 40px (≥ 1024) / 32px circle of `#EF4444`; no other element uses `#EF4444` except error borders.
- [ ] The Sign-in pill is 40px tall, `#18181B` with white text, `border-radius: 9999px`.
- [ ] At ≥ 1024px the hero band is `#F4F4F5`, the headline (30px / 36px line-height, weight 400) sits top-left within the left third, and slides start at one third of the viewport width.
- [ ] Every card thumbnail has `aspect-ratio: 16 / 10` and `border-radius: 2px`, inside a `#F4F4F5` mat with `border-radius: 4px`.
- [ ] Mat padding is 24px for cards ≥ 256px wide, 16px for 192–255px, 8px below.
- [ ] No element on the page (except the focused skip link, an open dialog and toasts) has a non-`none` `box-shadow`.
- [ ] Muted text (`#71717A`) appears only on white backgrounds; no readable text uses `#A1A1AA`.
- [ ] Only Inter Tight 400 and 500 are requested, with the exact `<link>` given.

### Structure

- [ ] `main#main-content` contains, in order: `#featured`, `#filter`, `#gallery`, `nav.pagination`, `#newsletter`; `footer.site-footer` follows `main`.
- [ ] Exactly one `h1` (the hero headline) exists.
- [ ] `#featured` has 6 slides and 6 dots; `#filter` has 5 tabs and 5 panels with only one panel not `hidden`.
- [ ] `#gallery .grid` contains 11 `article.card` without `--sponsor` and 3 sponsor cards, of which exactly one is displayed at 640–1023px, 1024–1919px and ≥ 1920px, and none below 640px.
- [ ] The HTML references `../../css/siteinspire/style.css` and `../../js/siteinspire/script.js` and loads no other script.
- [ ] No string from the original site's copy appears; every visible string matches the Copy deck.

### Behavior

- [ ] The slideshow never moves by itself; Next/Previous and dots move the track in 300ms and update the active dot (`#09090B`) and the caption text.
- [ ] Hovering a card at ≥ 1024px fades its toolbar from opacity 0 to 1 in 150ms; focusing a toolbar button also shows it.
- [ ] Hovering a category link greys it to `#71717A` and fades in its count chip.
- [ ] Selecting another tab fades the old list out (200ms) and the new one in (200ms after a 100ms delay); arrow keys move between tabs.
- [ ] The filter toggle collapses the category panels in 300ms, rotates its chevron 180° and flips `aria-expanded`.
- [ ] Below 768px the search is a 32px circle that grows to 192px (or the available width) on focus within 200ms and returns on blur.
- [ ] The bookmark button toggles `aria-pressed` and shows a toast; the newsletter form rejects an invalid email with a visible message and accepts a valid one with a toast, sending nothing.
- [ ] The Newsletter nav item opens a modal dialog that traps focus and closes on Escape, overlay click and the close button, returning focus to the trigger.

### Responsive

- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320.
- [ ] Cards are 1, 2, 3 and 4 per row at 375, 768, 1440 and 1920px widths respectively.
- [ ] At ≥ 1024px the grid column gap is 64px and the row gap 48px; below, both are 24px.
- [ ] At ≥ 1024px the filter block and the pagination list start at grid column 5.
- [ ] Below 1024px the desktop nav and Sign-in pill are hidden and the 40px round menu button is fixed at top 12px / right 16px.

### Accessibility

- [ ] The first Tab focuses the skip link, which appears top-left at 16px with a shadow and outline.
- [ ] Every focusable element shows a 2px `#09090B` outline on keyboard focus.
- [ ] The tablist uses `role="tablist"`, `role="tab"` with `aria-selected`, and `role="tabpanel"` with `aria-labelledby`, with roving `tabindex`.
- [ ] The mobile menu button toggles `aria-expanded` and Escape closes the menu.
- [ ] With `prefers-reduced-motion: reduce`, slides, tabs and pagination change instantly and no pulse animation runs.

---

## Sources

- Homepage — https://www.siteinspire.com/ (opened during the v1 scrape via the dump's `playwright/homepage.html`; not re-opened for v2: network blocked)
- Dump — `tools/tmp/siteinspire/playwright/homepage.html` (rendered DOM, RSC payload), `homepage.png`, `homepage-fullpage.png`, `computed-styles.json`, `manifest.json`
- CSS — `playwright/css/0usi_7_-x8q-f__ae5f3e3b.css` (Tailwind utilities, keyframes, view-transition rules), `playwright/css/00ok5g~2ojer3__5010027d.css` (font faces and fallback metrics)
- Fonts — `playwright/fonts/SctoGroteskA_*.woff2` (8 files)
- Images — `playwright/images/*.jpg` (28 thumbnails, not reused)
- Repository files — `websites/siteinspire/design.md` (v1), `siteinspire-desktop.png` (screenshot of the previous sample build, not the original), `showcase/html|css|js/siteinspire/*` (previous build, read for drift only), `template/design.md`, `tests/run-tests.js`

---

## Changelog

- 2026-06-20 — Initial draft (v1), observation pass on the `playwright/` dump.
- 2026-12-18 — v2 by design.md-gen v2: rewritten to the build-ready template with a full token block, Inter Tight substitute, page blueprint and DOM skeleton, component state tables, slideshow/filter timelines, behavior pseudo-code, SVG artwork recipes with per-card palettes, original copy deck and acceptance criteria. Resolved: (1) hero band color — v1 paired `lg:bg-zinc-100` with `#FAFAFA`; zinc-100 is `#F4F4F5`, which is used; (2) contrast figures recomputed (`#71717A` on white is 4.83 not 4.6; `#A1A1AA` is 2.56 and fails, so it is no longer used for the placeholder; `#18181B` on white is 17.72); (3) v1's garbled sponsor-card positions resolved to "last card of the first row at 2, 3 and 4 columns, hidden at 1"; (4) v1's "70+ cards" vs "~14 per page" resolved to 11 cards + 1 sponsor for the sample; (5) the slideshow's horizontal placement (right two thirds) and transition (300ms) are spec where v1 was vague. Removed the curator's name, real featured-site names, the real contact address and analytics IDs. Drift fixed from the previous build: near-verbatim original headline, copied category taxonomy and footer labels, `#A1A1AA` placeholder text.
