# basement.studio — design.md

> A structured design specification of **https://basement.studio**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/basement/` (gitignored)
> **Build target:** `showcase/html/basement/index.html`, `showcase/css/basement/style.css`, `showcase/js/basement/script.js`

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

basement.studio is an independent digital and branding studio whose homepage works as a single dark pitch deck: a full-viewport WebGL office scene sits pinned behind a fixed 36 px navigation bar, and the page content scrolls up over it on a pure black sheet. Below the scene come a hero statement, a dense grid of client wordmarks in hairline cells, a stack of four featured case studies that pin and overlap as you scroll, a four-column capabilities block, a one-line e-mail contact, and a footer that fills the viewport with a giant wordmark. The design is engineered rather than decorated: one sans family (Geist) at heavy weight and tight negative tracking, square corners everywhere, 1 px translucent hairlines, a 4/12-column grid with 12 px gutters, and a single orange accent (`#FF4D00`) that appears only on hover and in a retro, CRT-styled contact dialog. Motion is small, fast and slightly glitchy: links blink and glow instead of sliding, stripes crawl inside hovered logo cells, and route changes are a stepped pixel wipe.

**Category:** Other (interactive studio / portfolio)
**Primary surface observed:** Homepage only (other routes exist: `/services`, `/showcase`, `/showcase/[slug]`, `/people`, `/blog`, `/lab`, `/not-found`)
**Tone:** confident, technical, self-aware, a little irreverent
**Framework detected (if any):** Next.js 15 (App Router), React 19, Tailwind CSS 4, Sanity CMS, Vercel hosting

### Signature traits (must survive any rebuild)

1. Permanently dark page: `--color-k` `#000000` canvas with `--color-w1` `#E6E6E6` text; no light mode, no gradients on surfaces.
2. Geist at weight 600 for every role (even 12–13 px body), display sizes with `-0.04em` tracking and line-height below 1 (`.t-h0` 87/78 px at ≥1024 px).
3. Single orange accent `--color-o` `#FF4D00`, used only for hover/focus color, the contact dialog frame and its glow, and the basketball and godray in the canvas stand-in. Never for body text or section headings.
4. Square geometry: `border-radius: 0` on every element; structure drawn with 1 px hairlines at `rgba(230, 230, 230, 0.1 / 0.2 / 0.3)`.
5. Pinned hero scene: a full-viewport canvas (`.canvas-container`, `position: fixed` at ≥1024 px) that the black `<main>` scrolls over, starting 100 dvh down.
6. `.actionable` links: hover/focus switches color to orange, fades in a 1 px underline in 60 ms, adds a 30 px text glow and runs the 300 ms `actionable-blink` flicker.
7. Featured-project stack: four rows `position: sticky` under a sticky heading, each row a higher `z-index`, so each new row slides over the previous one.
8. Client-logo grid of hairline cells (aspect `202 / 110`) whose hover reveals crawling diagonal stripes (`diag-crawl`, 6 s linear infinite).

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery. The WebGL office is replaced by a vanilla 2D-canvas wireframe
  office (see Behavior & State → Hero canvas scene).
- **Is not:** a copy of the original's text, logo artwork, client logos,
  photos, 3D models, audio or code. Those are replaced as described in
  "Assets → Substitution plan for the build". No library is loaded.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--color-k` | `#000000` | Page, `<main>` sheet, nav, project rows, footer, canvas clear color. Tailwind name `brand-k`. |
| Background (elevated) | `--color-g2` | `#2E2E2E` | Tag chips. Tailwind name `brand-g2`. |
| Background (field) | `--color-field` | `#1A1A1A` | Newsletter input fill (observed as `rgb(26,26,26)`). |
| Background (field hover) | `--color-field-hover` | `#212121` | Newsletter input on hover. |
| Text (primary) | `--color-w1` | `#E6E6E6` | Nav links, H1, project titles, chips, footer links, wordmarks. `brand-w1`. |
| Text (secondary) | `--color-w2` | `#C4C4C4` | Hero subtitle, project/capability body copy, newsletter blurb, projects heading. `brand-w2`. |
| Text (muted) | `--color-g1` | `#757575` | Section eyebrows, count chips, social row, copyright. `brand-g1`. |
| Accent | `--color-o` | `#FF4D00` | Hover/focus color, contact dialog, canvas basketball and godray. `brand-o`. |
| Accent glow | `--glow-o` | `rgba(255, 140, 0, 0.15)` | Dialog `box-shadow: 0 0 5px`. |
| Text glow | `--glow-text` | `rgba(230, 230, 230, 0.35)` (spec) | `.actionable` hover `text-shadow: 0 0 30px`. v1 names the variable `--text-shadow-color` but not its value. |
| Hairline (subtle) | `--line-10` | `rgba(230, 230, 230, 0.1)` | Nav bottom hairline. |
| Hairline (default) | `--line-20` | `rgba(230, 230, 230, 0.2)` | Logo cells, project media frame, canvas overlay frame. |
| Hairline (strong) | `--line-30` | `rgba(230, 230, 230, 0.3)` | Divider above each project row, footer wordmark underline. |
| Backdrop | `--backdrop` | `rgba(0, 0, 0, 0.9)` | Under the contact dialog. |
| Dot texture | `--dot` | `rgba(230, 230, 230, 0.12)` (spec) | `.with-dots` pattern dots. |
| Stripe texture | `--stripe` | `rgba(230, 230, 230, 0.35)` (spec) | `.with-diagonal-lines` stripes. |
| Canvas grid line | `--scene-grid` | `rgba(230, 230, 230, 0.12)` (spec) | Floor grid in the canvas stand-in. |
| Canvas edge line | `--scene-edge` | `rgba(230, 230, 230, 0.55)` (spec) | Furniture edges in the canvas stand-in. |
| Canvas godray | `--scene-ray` | `rgba(255, 77, 0, 0.07)` (spec) | Light-shaft polygon in the canvas stand-in. |

Resolved v1 contradiction: v1 lists the accent glow both as `rgba(255, 77, 0, 0.15)` (table) and as `rgba(255,140,0,0.15)` (the literal class value). This spec keeps the literal class value `rgba(255, 140, 0, 0.15)`.

Brand colors were Tailwind utilities on raw RGB triplets (`bg-brand-k`, `text-brand-w1`, `border-brand-w1/20` …), not CSS custom properties. The letters follow German color names: `k` schwarz (black), `w` weiß (white), `g` grau (gray), `o` orange. The build turns them into the `--color-*` tokens above.

- **Usage ratios** (typical 1440×900 viewport): `--color-k` 85–90 %, `--color-w1` text 5–8 %, `--color-w2`/`--color-g1` text 2–4 %, hairlines 1–2 %, `--color-o` under 1 % at rest (the canvas basketball and godray are the only resting orange).
- **Pairings (WCAG 2.x contrast, computed):**
  - `#E6E6E6` on `#000000` — 16.83:1 (AAA all sizes).
  - `#C4C4C4` on `#000000` — 12.04:1 (AAA).
  - `#757575` on `#000000` — 4.56:1 (AA normal text; used for 12–24 px labels, passes).
  - `#FF4D00` on `#000000` — 6.31:1 (AA normal, AAA large).
  - `#E6E6E6` on `#2E2E2E` — 10.88:1 (chips, AAA).
  - `#E6E6E6` on `#1A1A1A` — 13.94:1 (newsletter field text when focused).
  - `#E6E6E6` on `#212121` — 12.90:1 (field hover).
  - `#757575` on `#1A1A1A` — 3.78:1 (resting field text and placeholder in the original; the build uses `--color-w2` for both, 9.98:1 on `#1A1A1A`).
  - `#000000` on `#FF4D00` — 6.31:1 (text selection).
  - `#E6E6E6` on `#FF4D00` — 2.67:1 — FAIL; never put light text on orange.
  - v1's ratios (14.3, 10.4, 4.8, 4.5) were miscalculated; the values above replace them.
- **Theme switching:** none. The site is permanently dark; there is no `prefers-color-scheme` rule and no section-level inversion. The build sets `color-scheme: dark` on `:root`.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display H1 `.t-h0` (<1024) | `var(--font-sans)` | 600 | `var(--fs-h0-m)` = 2.875rem (46px) | `var(--lh-h0-m)` = 2.625rem (42px) (spec) | `-0.04em` |
| Display H1 `.t-h0` (≥1024) | `var(--font-sans)` | 600 | `var(--fs-h0)` = 5.4375rem (87px) | `var(--lh-h0)` = 4.875rem (78px) | `-0.04em` |
| Display H1 `.t-h0` (≥1920) | `var(--font-sans)` | 600 | `var(--fs-h0-3xl)` = 6.125rem (98px) | `var(--lh-h0-3xl)` = 5.5rem (88px) | `-0.04em` |
| H1-class `.t-h1` (<1024) | `var(--font-sans)` | 600 | `var(--fs-h1-m)` = 2.1875rem (35px) | `var(--lh-h1-m)` = 2.25rem (36px) | `-0.03em` |
| H1-class `.t-h1` (≥1024) | `var(--font-sans)` | 600 | `var(--fs-h1)` = 4.75rem (76px) | `var(--lh-h1)` = 4.25rem (68px) | `-0.04em` |
| H2 `.t-h2` (≥1024 only; below uses `.t-h1` mobile values) | `var(--font-sans)` | 600 | `var(--fs-h2)` = 3.5rem (56px) (spec) | `var(--lh-h2)` = 3.25rem (52px) (spec) | `-0.04em` |
| H3 / eyebrow `.t-h3` (<1024) | `var(--font-sans)` | 600 | `var(--fs-h3-m)` = 1.25rem (20px) | `var(--lh-h3)` = 1.5rem (24px) | `-0.03em` |
| H3 / eyebrow `.t-h3` (≥1024) | `var(--font-sans)` | 600 | `var(--fs-h3)` = 1.5rem (24px) | `var(--lh-h3)` = 1.5rem (24px) | `-0.03em` |
| H4 `.t-h4` (<1024) | `var(--font-sans)` | 600 | `var(--fs-h4-m)` = 0.9375rem (15px) | `var(--lh-h4-m)` = 1rem (16px) | `-0.02em` |
| H4 `.t-h4` (≥1024) | `var(--font-sans)` | 600 | `var(--fs-h4)` = 1.25rem (20px) | `var(--lh-h4)` = 1.25rem (20px) | `-0.02em` |
| Body `.t-p` (<1024) | `var(--font-sans)` | 600 | `var(--fs-p-m)` = 0.75rem (12px) | `var(--lh-p)` = 1rem (16px) | `0` |
| Body `.t-p` (≥1024) | `var(--font-sans)` | 600 | `var(--fs-p)` = 0.8125rem (13px) | `var(--lh-p)` = 1rem (16px) | `0` |
| Nav link | `var(--font-sans)` | 600 | `var(--fs-nav)` = 0.75rem (12px) | `var(--lh-p)` = 1rem (16px) | `0` |
| Count chip `(04)` | `var(--font-sans)` | 600 | `var(--fs-nav)` = 0.75rem (12px) | `var(--lh-p)` = 1rem | `0` |
| Mono label (canvas hint) | `var(--font-mono)` | 400 | `var(--fs-nav)` = 0.75rem (12px) (spec) | `var(--lh-p)` = 1rem | `0.02em` (spec) |
| Dialog text | `var(--font-dialog)` | 400 | `var(--fs-dialog)` = 1.25rem (20px) (spec; original flauta 14px) | `var(--lh-dialog)` = 1.25rem (20px) (spec) | `0.02em` (spec) |
| Dialog legend chips | `var(--font-dialog)` | 400 | `var(--fs-dialog-s)` = 1rem (16px) (spec; original flauta 12px) | `var(--lh-dialog-s)` = 1rem | `0.02em` (spec) |
| Footer wordmark | `var(--font-sans)` | 600 | JS-fitted to the content width; CSS fallback `var(--fs-wordmark)` = 12.4vw (spec) | 0.8 (spec) | `-0.04em` (spec) |

Notes:

- No size in the original was a fluid `clamp()`; sizes step at 1024 px and 1920 px through responsive utility classes. v1 wrote the H1 as `clamp(2.875rem, 5vw, 5.4375rem)`; that string reproduces neither step exactly, so this spec uses the stepped values. Resolved sizes: `.t-h0` is 46 px at 375 and 768, 87 px at 1440, 98 px at ≥1920. `.t-h1` is 35 px at 375 and 768, 76 px at 1440. Eyebrows: 20 px at 375 and 768, 24 px at 1440. Body: 12 px at 375 and 768, 13 px at 1440.
- Every role is weight 600 (observed `font-semibold` on body, nav and chips). The build MUST NOT drop body text to 400.
- `.t-h2` is used only by the footer nav at ≥1024 px. v1 names the class `text-f-h2` but gives no value; 56/52 px is a (spec) step between `.t-h1` (76 px) and `.t-h3` (24 px).
- `text-transform`: none for every role except the dialog (uppercase). The footer wordmark is lowercase as typed.
- `font-feature-settings`: none observed. The build sets `font-variant-numeric: tabular-nums` on count chips and the copyright line (spec).
- `text-wrap: balance` on `.t-h0` and `.t-h1` (spec; prevents a one-word last line on the 87 px H1). `text-wrap: pretty` on `.t-p`.
- No hyphenation. No per-character split markup.
- Global: `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` (spec).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Geist (variable 100–900, self-hosted via `next/font/local`) | Geist | 400, 500, 600 | `"Geist", "Helvetica Neue", Arial, sans-serif` | Same family; Geist is published on Google Fonts, so proportions are identical. |
| Geist Mono (variable 100–900, self-hosted) | Geist Mono | 400 | `"Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` | Same family, on Google Fonts. |
| flauta (single 400 TTF, custom display face for the contact dialog only) | VT323 | 400 | `"VT323", "Geist Mono", ui-monospace, monospace` | flauta's glyph metrics are Not observed; its role is a retro OS / terminal dialog. VT323 is a bitmap-terminal face that carries that role. It renders optically ~70 % of its nominal size, so the original 14 / 12 px become 20 / 16 px. |

Exact `<link>` tags the build MUST use (in `<head>`, before the stylesheet):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400&family=VT323&display=swap">
```

### Spacing & radius

- **Base unit:** 4 px (Tailwind default scale).
- **Scale** (token: value — where used):
  - `--space-0-5: 2px` — chip vertical padding (spec).
  - `--space-1: 4px` — chip horizontal padding (`px-1`), legend chip padding, count chip left margin.
  - `--space-1-5: 6px` — chip row gap (spec).
  - `--space-2: 8px` — logo cell inner padding (`px-2`), footer nav row gap (`gap-y-2`), footer wordmark bottom padding <1024 (`pb-2`).
  - `--space-3: 12px` — grid gutter (`0.75rem`), project row padding, overlay inset.
  - `--space-4: 16px` — page padding (`px-4`), footer wordmark bottom padding ≥1024 (`pb-4`), intro top padding <1024 (`py-4`), nav utility gap.
  - `--space-6: 24px` — eyebrow-to-content gap (spec), dialog side padding (spec).
  - `--space-8: 32px` — dialog top padding (spec).
  - `--space-10: 40px` — footer row gap <1024 (`gap-y-10`), capability row gap <1024.
  - `--space-16: 64px` — intro top padding ≥1024 (`lg:pt-16`), main bottom padding <1024 (`pb-16`).
  - `--space-18: 72px` — gap between sections in `<main>` <1024 (`gap-18`).
  - `--space-32: 128px` — gap between sections ≥1024 (`lg:gap-32`), main bottom padding ≥1024 (`lg:pb-32`).
- **Section padding:** `<main>`'s sections are stacked with `gap: var(--space-18)` (<1024) / `var(--space-32)` (≥1024). Left/right padding is `--page-pad` (16 px) at every width; the content box is capped at `--max-w` (120rem = 1920px) and centered.
- **Radii:** `--radius-none: 0`. Every element including inputs, buttons, chips and the dialog is square. The build MUST set `border-radius: 0` on `input`, `button`, `textarea` (UA defaults round them on some platforms).
- **Shadows:** `--shadow-dialog: 0 0 5px var(--glow-o)` on the contact dialog frame only. No other box-shadow. Text glow `--glow-link: 0 0 30px var(--glow-text)` on `.actionable` hover/focus.
- **Borders / hairlines:**
  - `--hairline-10: 1px solid var(--line-10)` — nav bottom edge (drawn with `::after`, 1 px tall).
  - `--hairline-20: 1px solid var(--line-20)` — logo cells, project media frame, canvas overlay frame.
  - `--hairline-30: 1px solid var(--line-30)` — top edge of each project row, footer wordmark underline.
  - `--hairline-o: 1px solid var(--color-o)` — dialog frame. Dialog fields use `--dashed-o: 1px dashed var(--color-o)` bottom borders.
- **Z-index layers** (spec values; the observed relative order is kept):

| Token | Value | Layer |
| --- | --- | --- |
| `--z-canvas` | 0 | `.canvas-container` (fixed at ≥1024) |
| `--z-main` | 1 | `.layout-container` sheet and footer over the canvas |
| (inline) | 1–4 | each `.project-row` (`style="z-index: N"`, inside the `#work` stacking context) |
| `--z-sticky-head` | 5 | `.projects-head` |
| `--z-canvas-ui` | 10 | canvas overlay frame + close button (observed `z-10`) |
| `--z-menu` | 990 | mobile menu panel |
| `--z-nav` | 1000 | `.site-nav` (observed `z-navbar` 1000) |
| `--z-backdrop` | 1100 | dialog backdrop (observed `z-40`; lifted above the nav) |
| `--z-dialog` | 1101 | contact dialog (observed `z-50`; lifted above the nav) |
| `--z-wipe` | 1200 | pixel-wipe overlay canvas |
| `--z-skip` | 1300 | skip link when focused |

### Iconography

- **Style:** filled glyphs and 1.5 px bars, `fill: currentColor`, square ends, no stroke icons.
- **Library:** none (all bespoke inline SVG paths in the original). The build uses the simple shapes below, written for the build.
- **Sizes:** inline arrows 20 px (`size-5`), project-row arrow 24 px (`size-6`), sound bars 22×15, menu glyph 18×12, close X 12×12.
- **Inventory for the build** (all `aria-hidden="true"`, `focusable="false"`):

| Icon | Class | viewBox | Rendered size | Markup (written for the build) |
| --- | --- | --- | --- | --- |
| Arrow right | `.icon-arrow` | `0 0 20 20` | 20×20 (24×24 in project rows) | `<path d="M3 9.25h11.19l-4.22-4.22 1.06-1.06L17.06 10l-6.03 6.03-1.06-1.06 4.22-4.22H3z"/>` |
| Sound bars | `.icon-bars` | `0 0 22 15` | 22×15 | five `<rect>`: `x="0" y="13" width="2" height="2"`, `x="5" y="9" width="2" height="6"`, `x="10" y="5" width="2" height="10"`, `x="15" y="9" width="2" height="6"`, `x="20" y="13" width="2" height="2"` |
| Menu lines | `.menu-glyph` | none (two `<span>`s) | 18×12 box, each bar 18×1.5 | see Components → Menu toggle |
| Close X | `.icon-close` | `0 0 12 12` | 12×12 | `<path d="M1.06 0 6 4.94 10.94 0 12 1.06 7.06 6 12 10.94 10.94 12 6 7.06 1.06 12 0 10.94 4.94 6 0 1.06z"/>` |

---

## Design Tokens

Paste this block first in `style.css`. Every other section of this file refers to these names.

```css
:root {
  color-scheme: dark;

  /* ---------- color ---------- */
  --color-k: #000000;
  --color-g2: #2E2E2E;
  --color-field: #1A1A1A;
  --color-field-hover: #212121;
  --color-w1: #E6E6E6;
  --color-w2: #C4C4C4;
  --color-g1: #757575;
  --color-o: #FF4D00;
  --glow-o: rgba(255, 140, 0, 0.15);
  --glow-text: rgba(230, 230, 230, 0.35);
  --line-10: rgba(230, 230, 230, 0.1);
  --line-20: rgba(230, 230, 230, 0.2);
  --line-30: rgba(230, 230, 230, 0.3);
  --backdrop: rgba(0, 0, 0, 0.9);
  --dot: rgba(230, 230, 230, 0.12);
  --stripe: rgba(230, 230, 230, 0.35);
  --scene-grid: rgba(230, 230, 230, 0.12);
  --scene-edge: rgba(230, 230, 230, 0.55);
  --scene-ray: rgba(255, 77, 0, 0.07);

  /* ---------- type families ---------- */
  --font-sans: "Geist", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --font-dialog: "VT323", "Geist Mono", ui-monospace, monospace;

  /* ---------- type sizes (-m = below 1024px) ---------- */
  --fs-h0-m: 2.875rem;     --lh-h0-m: 2.625rem;
  --fs-h0: 5.4375rem;      --lh-h0: 4.875rem;
  --fs-h0-3xl: 6.125rem;   --lh-h0-3xl: 5.5rem;
  --fs-h1-m: 2.1875rem;    --lh-h1-m: 2.25rem;
  --fs-h1: 4.75rem;        --lh-h1: 4.25rem;
  --fs-h2: 3.5rem;         --lh-h2: 3.25rem;
  --fs-h3-m: 1.25rem;
  --fs-h3: 1.5rem;         --lh-h3: 1.5rem;
  --fs-h4-m: 0.9375rem;    --lh-h4-m: 1rem;
  --fs-h4: 1.25rem;        --lh-h4: 1.25rem;
  --fs-p-m: 0.75rem;
  --fs-p: 0.8125rem;       --lh-p: 1rem;
  --fs-nav: 0.75rem;
  --fs-brand: 0.9375rem;
  --fs-dialog: 1.25rem;    --lh-dialog: 1.25rem;
  --fs-dialog-s: 1rem;     --lh-dialog-s: 1rem;
  --fs-wordmark: 12.4vw;
  --track-display: -0.04em;
  --track-h1-m: -0.03em;
  --track-h3: -0.03em;
  --track-h4: -0.02em;
  --track-mono: 0.02em;

  /* ---------- space ---------- */
  --space-0-5: 2px;
  --space-1: 4px;
  --space-1-5: 6px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-16: 64px;
  --space-18: 72px;
  --space-32: 128px;

  /* ---------- layout ---------- */
  --page-pad: 1rem;
  --gutter: 0.75rem;
  --max-w: 120rem;
  --nav-h: 2.25rem;
  --sticky-row-m: 6.7rem;
  --sticky-row: 9.2rem;
  --hero-h-m: 80svh;
  --hero-h: 100svh;
  --cell-ratio: 202 / 110;
  --dialog-w: 580px;
  --dialog-h: 350px;
  --field-h: 24px;

  /* ---------- radius, shadow, borders ---------- */
  --radius-none: 0;
  --shadow-dialog: 0 0 5px var(--glow-o);
  --glow-link: 0 0 30px var(--glow-text);
  --hairline-10: 1px solid var(--line-10);
  --hairline-20: 1px solid var(--line-20);
  --hairline-30: 1px solid var(--line-30);
  --hairline-o: 1px solid var(--color-o);
  --dashed-o: 1px dashed var(--color-o);
  --focus-ring: 1px solid var(--color-o);

  /* ---------- motion ---------- */
  --ease-std: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-cycle: cubic-bezier(0.4, 0, 0.6, 1);
  --dur-instant: 0ms;
  --dur-underline: 60ms;
  --dur-menu: 200ms;
  --dur-arrow-delay: 200ms;
  --dur-base: 300ms;
  --dur-blink: 300ms;
  --dur-reveal: 600ms;
  --dur-fade: 600ms;
  --dur-wipe: 750ms;
  --wipe-frames: 15;
  --dur-pulse: 2s;
  --dur-diag: 6s;
  --dur-logo-step: 2667ms;

  /* ---------- layers ---------- */
  --z-canvas: 0;
  --z-main: 1;
  --z-sticky-head: 5;
  --z-canvas-ui: 10;
  --z-menu: 990;
  --z-nav: 1000;
  --z-backdrop: 1100;
  --z-dialog: 1101;
  --z-wipe: 1200;
  --z-skip: 1300;
}

/* Breakpoints (mobile-first, min-width; cannot be custom properties):
   md   768px   @media (min-width: 768px)
   lg   1024px  @media (min-width: 1024px)   main layout switch
   3xl  1920px  @media (min-width: 1920px)
   Tailwind also defined sm 640, xl 1280 and 2xl 1536; the build does not
   need them. Narrow-phone tweak: @media (max-width: 374px). */
```

---

## Layout & Grid

- **Max content width:** `--max-w` = 120rem (1920px). The `.grid-layout` box is `width: 100%; max-width: var(--max-w); margin-inline: auto; padding-inline: var(--page-pad)`. Backgrounds (nav, main sheet, footer) are full-bleed; only their inner `.grid-layout` is capped.
- **Page gutter:** 16 px left/right at every width (`--page-pad`). Column gap 12 px (`--gutter`) at every width.
- **Grid** (`.grid-layout`, every section uses it):
  - <1024 px: `display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: var(--gutter);`
  - ≥1024 px: `grid-template-columns: repeat(12, minmax(0, 1fr));`
  - Column width at 1440 px: (1440 − 32 − 11×12) / 12 = 106.33 px. At 768: (768 − 32 − 36) / 4 = 175 px. At 375 px: (375 − 32 − 36) / 4 = 76.75 px.
  - ≥1920 px: v1 observed content shifting to `col-start-3` on some rows; the build does not reproduce this (spec) and keeps the 1920 cap.
- **Breakpoints:** mobile-first; the build MUST write base styles for the smallest screen and add `@media (min-width: …)` blocks.

| Name | px | Media query | Used for |
| --- | --- | --- | --- |
| base | 0–767 | none | 4-col grid, stacked rows, menu toggle, contact button hidden |
| md | 768 | `@media (min-width: 768px)` | nav contact button appears |
| lg | 1024 | `@media (min-width: 1024px)` | 12-col grid, fixed canvas, desktop nav, desktop type steps, side-by-side project rows, 8-col logo grid, newsletter |
| 3xl | 1920 | `@media (min-width: 1920px)` | `.t-h0` steps to 98/88 px |
| narrow | ≤374 | `@media (max-width: 374px)` | logo names cap at 11 px |

- **Vertical rhythm:** no baseline grid. Spacing comes from `<main>`'s flex gap (`--space-18` / `--space-32`) plus each section's own padding listed in Page Blueprint. All line-heights are whole pixels (16, 20, 24, 36, 42, 52, 68, 78, 88).

Page flow, top to bottom: `#site-nav` (fixed) → `#scene` hero canvas → `<main id="main">` containing `.layout-container` with `#intro` → `#clients` → `#work` → `#capabilities` → `#contact` → `<footer id="footer">`. Outside the flow: `#menu` (mobile menu panel), `#contact-dialog` + `.dialog-backdrop`, `#pixel-wipe` overlay, `.skip-link`.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass to `#main` (absent in the original; required in the build).
- **Box:** `position: fixed; left: var(--space-2); top: var(--space-2); z-index: var(--z-skip); transform: translateY(-200%)`; on `:focus-visible` `transform: none`.
- **Contents:** `<a class="skip-link t-p" href="#main">` text `skip.label`; background `--color-w1`, color `--color-k`, padding `var(--space-1) var(--space-2)`.
- **Motion:** none.

### 1. Navigation (`#site-nav`)

- **Purpose:** fixed top bar with wordmark, six route links, sound toggle, contact button and (below 1024) menu toggle.
- **Box:** `<nav class="site-nav" id="site-nav" aria-label="Primary">`, `position: fixed; top: 0; left: 0; right: 0; height: var(--nav-h)` (36px); `z-index: var(--z-nav)`; background `--color-k` at every width (resolved, see note); `::after` hairline: `content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line-10)`. Inner `.grid-layout.nav-grid` with `height: 100%; align-items: center`. `transition: transform var(--dur-base) var(--ease-std)`.
- **Grid placement:**
  - ≥1024: `.nav-brand` columns 1–2 (`grid-column: 1 / 3`); `.nav-links` columns 3–10 (`grid-column: 3 / 11`); `.nav-utils` columns 11–12 (`grid-column: 11 / 13; justify-self: end`).
  - <1024: `.nav-brand` columns 1–2; `.nav-links` `display: none`; `.nav-utils` columns 3–4, `justify-self: end`.
- **Contents:**
  1. `<a class="nav-brand" href="#top" aria-label="basement.studio home">` containing `<span class="wordmark-sm">` text `brand.wordmark`: `--font-sans` 600, `var(--fs-brand)` (15px), line-height 1, tracking `-0.03em`, color `--color-w1`, left edge on the page gutter. It is text, never a traced logo.
  2. `<ul class="nav-links">` with six `<li><a class="nav-link actionable" href="…" data-wipe>` items: keys `nav.home`, `nav.services`, `nav.work`, `nav.people`, `nav.journal`, `nav.lab`; type role Nav link; color `--color-w1`. `.nav-links { display: flex; justify-content: space-between; align-items: center; }` (spec; spreads the six links across columns 3–10).
  3. `<div class="nav-utils">` `display: flex; align-items: center; gap: var(--space-4)`: (a) `<button class="music-toggle" aria-pressed="false" aria-label="Turn sound on">` with `.icon-bars` 22×15; (b) `<button class="nav-contact actionable" data-open-dialog>` text `nav.contact` (≥768 only); (c) `<button class="menu-toggle" aria-expanded="false" aria-controls="menu">` with `<span class="menu-label">` text `nav.menu` + `.menu-glyph` (<1024 only).
- **Decoration:** hairline `::after` only.
- **Motion:** `nav-autohide` (Behavior), link hover (`actionable-blink`), sound bars (`bars-bounce`), menu glyph cross.
- **Responsive:** <768: wordmark + sound + menu toggle. 768–1023: adds the contact button. ≥1024: wordmark, links, sound, contact; no menu toggle.
- **Note:** v1 is contradictory (class string `bg-brand-k lg:bg-transparent` vs. "opaque black on desktop"). Because page text scrolls directly beneath the bar, the build uses opaque `--color-k` at every width.

### 2. Hero scene (`#scene`)

- **Purpose:** the signature pinned scene; the build's stand-in is a 2D-canvas wireframe office.
- **Box:** `<div class="canvas-container" id="scene">`.
  - <1024: `position: relative; height: var(--hero-h-m)` (80svh); `margin-top: var(--nav-h)`; `width: 100%`; background `--color-k`; `overflow: hidden`.
  - ≥1024: `position: fixed; top: 0; left: 0; width: 100%; height: var(--hero-h)` (100svh); `z-index: var(--z-canvas)`; `margin-top: 0` (the nav overlays its top 36 px).
- **Contents:**
  1. `<canvas id="scene-canvas" aria-hidden="true">` — `position: absolute; inset: 0; width: 100%; height: 100%; display: block`.
  2. `<button class="canvas-open" type="button" aria-label="Explore the studio scene">` — transparent, covers the canvas (`position: absolute; inset: 0; background: transparent; border: 0; cursor: crosshair`); opens explore mode.
  3. `<div class="canvas-ui with-dots" hidden>` — explore-mode overlay: `position: absolute; left: var(--space-3); right: var(--space-3); bottom: var(--space-3); top: calc(var(--nav-h) + var(--space-3)); border: var(--hairline-20); z-index: var(--z-canvas-ui); pointer-events: none`. Contains `<p class="canvas-hint">` (Mono label role, color `--color-g1`, `position: absolute; left: var(--space-3); bottom: var(--space-3)`) text `scene.hint`, and `<button class="canvas-close actionable" aria-label="Close scene">` (`pointer-events: auto; position: absolute; right: var(--space-3); bottom: var(--space-3)`; Nav-link type; color `--color-w1`) text `scene.close`.
- **Decoration:** none beyond the canvas drawing. No text, labels, tags or numbers on the canvas at rest.
- **Motion:** `scene-loop` (requestAnimationFrame), pointer parallax, explore mode.
- **Responsive:** see Box. Below 1024 the scene scrolls away with the page.

### 3. Main sheet (`#main` / `.layout-container`)

- **Purpose:** the black sheet that scrolls over the fixed scene.
- **Box:** `<main id="main" tabindex="-1">` → `<div class="layout-container">`: `position: relative; z-index: var(--z-main); background: var(--color-k); display: flex; flex-direction: column; gap: var(--space-18); padding-bottom: var(--space-16)`; ≥1024: `margin-top: 100dvh; gap: var(--space-32); padding-bottom: var(--space-32)`.
- **Contents:** sections 4–8 in order.

### 4. Intro (`#intro`)

- **Purpose:** the hero statement.
- **Box:** `<section class="intro grid-layout" id="intro" aria-labelledby="intro-title">`, `padding-top: var(--space-4)` (<1024) / `var(--space-16)` (≥1024).
- **Grid placement:** H1 columns 1–4 (<1024) / 1–10 (≥1024). Subtitle columns 1–4 (<1024) / 1–12 with `width: 60%` (≥1024, observed `lg:w-[60%]`), `margin-top: var(--space-6)` (spec).
- **Contents:**
  1. `<h1 class="t-h0" id="intro-title" data-reveal>` text `intro.title` (≈80 chars), color `--color-w1`, left-aligned, `text-wrap: balance`.
  2. `<p class="intro-sub t-h4" data-reveal>` text `intro.sub` (≈124 chars), color `--color-w2`, left-aligned. (Size is (spec) `.t-h4`; v1 does not give the subtitle size.)
- **Decoration:** none.
- **Motion:** `reveal-up` on both children, 60 ms stagger.
- **Responsive:** H1 46/42 px <1024, 87/78 px ≥1024, 98/88 px ≥1920. Never centered.

### 5. Clients (`#clients`)

- **Purpose:** trust strip of 32 client wordmarks in hairline cells.
- **Box:** `<section class="clients grid-layout" id="clients" aria-labelledby="clients-title">`.
- **Grid placement:** eyebrow `grid-column: 1 / -1`; `.logo-grid` `grid-column: 1 / -1; margin-top: var(--space-6)`.
- **Contents:**
  1. `<h2 class="eyebrow t-h3" id="clients-title">` text `clients.eyebrow`, color `--color-g1`.
  2. `<ul class="logo-grid">` with 32 `<li class="logo-cell">`, each `<a class="logo-link" href="#clients" title="{name}">` containing `<span class="logo-name">` (the text wordmark from `clients.list[i]`, styled by its recipe in the Substitution plan) and `<span class="logo-stripes with-diagonal-lines" aria-hidden="true">`.
     - ≥1024: `display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 0;` 4 rows × 8 = 32 cells. Each cell: `aspect-ratio: var(--cell-ratio); position: relative; display: grid; place-items: center; padding-inline: var(--space-2)`; border drawn by `::after { content:""; position:absolute; inset:0; border: var(--hairline-20); pointer-events:none }`; cells overlap by 1 px with `margin: 0 -1px -1px 0` so shared edges stay 1 px (spec technique). Cell size at 1440: 176 × 96 px.
     - <1024: JS rebuilds the list into 6 cells, `grid-template-columns: repeat(3, minmax(0, 1fr))` (2 rows); each cell holds 5 or 6 stacked `.logo-name` spans (`position: absolute`, centered, `opacity: 0`; the `.is-active` one `opacity: 1`) that cross-fade (Behavior → Mobile logo cycle). Names are dealt round-robin: cell `c` gets names `i` where `i % 6 === c`. Without JS all 32 cells show in the 3-column grid (11 rows), which is acceptable.
  - `.logo-name` color `--color-w1`, centered in the cell (the only centered text on the page), `white-space: nowrap`.
- **Decoration:** `.logo-cell` background `.with-dots`. `.logo-stripes` covers the cell (`position: absolute; inset: 0; opacity: 0; transition: opacity var(--dur-base) var(--ease-std)`).
- **Motion:** hover/focus-within on a cell: `.logo-stripes` `opacity 0 → 1`, stripes run `diag-crawl`. Below 1024: `logo-cycle` cross-fades.
- **Responsive:** see Contents. At 320 px the 3-column grid gives cells ≈ 96 × 52 px; `.logo-name` font-size caps at 11px (`@media (max-width: 374px)`).
- **Note:** v1 says "6-col mobile, 8-col xl". This spec reads "6" as the six cross-fading cells shown below 1024 px, and starts the 8-column grid at 1024 px (not 1280 px) so 32 cells always form complete rows (spec).

### 6. Featured work (`#work`)

- **Purpose:** four case studies that pin and stack.
- **Box:** `<section class="work" id="work" aria-labelledby="work-title">`, `position: relative; isolation: isolate` (own stacking context). The section has no padding; children use `.grid-layout`.
- **Contents:**
  1. `<div class="projects-head grid-layout">` — `position: sticky; top: var(--nav-h); z-index: var(--z-sticky-head); background: var(--color-k); align-items: end; padding-bottom: var(--space-3)`; `height: calc(var(--sticky-row-m) - var(--nav-h))` (<1024, = 71.2px) / `calc(var(--sticky-row) - var(--nav-h))` (≥1024, = 111.2px). Contains `<h2 class="t-h1" id="work-title">` text `work.title`, color `--color-w2`, `grid-column: 1 / 4` (<1024) / `1 / 9` (≥1024); and `<span class="count t-p">` text `work.count`, color `--color-g1`, `grid-column: 4 / 5` (<1024) / `12 / 13` (≥1024), `justify-self: end; align-self: end`. (Sticky heading height is (spec), derived from the observed row offsets 9.2rem and 6.7rem minus the 2.25rem nav.)
  2. Four `<article class="project-row grid-layout" style="z-index: N">` (N = 1…4): `position: sticky; top: var(--sticky-row-m)` (<1024) / `var(--sticky-row)` (≥1024); `background: var(--color-k); border-top: var(--hairline-30); padding-block: var(--space-3); row-gap: var(--space-3); align-items: start`. Each row:
     - `<a class="project-media" href="#work" aria-label="{work.N.title} case study">` → `<div class="media-art media-art--N" role="img" aria-label="{work.N.alt}">`: `aspect-ratio: 16 / 9; border: var(--hairline-20); overflow: hidden; position: relative`. Columns 1–4 (<1024) / 1–7 (≥1024). Size at 1440: 816 × 459 px.
     - `<div class="project-body">` columns 1–4 (<1024) / 8–10 (≥1024), `display: flex; flex-direction: column; gap: var(--space-3)`:
       - `<h3 class="project-title-m t-h1">` text `work.N.title`, color `--color-w1` (<1024 only; `display: none` at ≥1024).
       - `<p class="project-meta t-p">` text `work.N.meta`, color `--color-g1`.
       - `<p class="project-desc t-p">` text `work.N.desc`, color `--color-w2`, `max-width: 32ch` (spec).
     - `<div class="project-title">` columns 11–12 (≥1024 only; `display: none` below), `justify-self: end; text-align: right`. Contains `<a class="project-link actionable" href="#work">` → `<span class="t-h3">` text `work.N.title` (color `--color-w1`) + `<svg class="icon-arrow" width="24" height="24">` (starts `opacity: 0; transform: translateX(24px)`).
- **Decoration:** hairline above each row; media frame hairline; generated art (Substitution plan).
- **Motion:** sticky stacking (pure CSS); `subtle-pulse` on `.media-art` while the row is hovered; arrow slide-in; `.actionable` on the title link.
- **Responsive:** <1024: rows stack media → body (mobile title, meta, desc); sticky top 6.7rem. ≥1024: media | body | title side by side; sticky top 9.2rem.
- **Scroll length:** the rows' natural height produces the stacking; the build MUST NOT add JS scroll pinning or scroll-jacking.

### 7. Capabilities (`#capabilities`)

- **Purpose:** four service pillars with tags.
- **Box:** `<section class="capabilities grid-layout" id="capabilities" aria-labelledby="cap-title">`.
- **Grid placement:** <1024: eyebrow row 1 `grid-column: 1 / -1`; `.cap-grid` row 2 `grid-column: 1 / -1; margin-top: var(--space-6)`. ≥1024: eyebrow `grid-column: 1 / 5; grid-row: 1`; `.cap-grid` `grid-column: 5 / 13; grid-row: 1; margin-top: 0` (spec placement; the 8-column sub-grid `grid-cols-2 lg:grid-cols-8` is observed).
- **Contents:**
  1. `<h2 class="eyebrow t-h3" id="cap-title">` text `cap.eyebrow`, color `--color-g1`.
  2. `<div class="cap-grid">` — `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--gutter); row-gap: var(--space-10)` (<1024) / `grid-template-columns: repeat(8, minmax(0, 1fr)); row-gap: 0` (≥1024). Four `<article class="cap-card" data-reveal>`, each `grid-column: span 1` (<1024) / `span 2` (≥1024), `display: flex; flex-direction: column; gap: var(--space-3)`:
     - `<h3 class="t-h4"><a class="actionable" href="#capabilities">` text `cap.N.title`, color `--color-w1`.
     - `<p class="t-p">` text `cap.N.body`, color `--color-w2`, `max-width: 28ch` (spec).
     - `<ul class="chip-row">` `display: flex; flex-wrap: wrap; gap: var(--space-1-5)` with 2–4 `<li class="chip t-p" title="{label}">` from `cap.N.tags`.
- **Motion:** `reveal-up` per card, 80 ms stagger; `.actionable` on titles.
- **Responsive:** 2 cards per row <1024 (2 rows); 4 cards in one row ≥1024. At 320 px each card is ≈ 138 px wide and chips wrap.

### 8. Contact (`#contact`)

- **Purpose:** one-line display e-mail CTA.
- **Box:** `<section class="contact grid-layout" id="contact" aria-labelledby="contact-title">`.
- **Grid placement:** eyebrow `grid-column: 1 / 5; grid-row: 1`. E-mail line: <1024 `grid-column: 1 / -1; grid-row: 2; margin-top: var(--space-6)`; ≥1024 `grid-column: 5 / 13; grid-row: 1; align-self: end`. Form button: same columns as the e-mail line, next row, `margin-top: var(--space-3)`.
- **Contents:**
  1. `<h2 class="eyebrow t-h3" id="contact-title">` text `contact.eyebrow`, color `--color-g1`.
  2. `<p class="contact-line">` → `<a class="contact-email actionable t-h1" href="mailto:hello@studio.example">` text `contact.email`, color `--color-w1`, `overflow-wrap: anywhere` (must wrap, not overflow, at 320 px).
  3. `<button class="contact-open actionable t-p" data-open-dialog>` text `contact.form`, color `--color-g1`.
- **Motion:** `.actionable`.
- **Responsive:** the e-mail is 35 px <1024 and 76 px ≥1024.

### 9. Footer (`#footer`)

- **Purpose:** viewport-filling sign-off with giant wordmark, route list, newsletter, socials, legal.
- **Box:** `<footer class="site-footer" id="footer">`: `position: relative; z-index: var(--z-main); background: var(--color-k); display: flex; flex-direction: column; padding-bottom: var(--space-4)`; ≥1024: `height: calc(100dvh - 3.25rem); min-height: 560px` (height observed as `lg:h-[calc(100dvh-3.25rem)]`; min-height is (spec)).
- **Contents (in order):**
  1. `<div class="footer-top grid-layout">` → `<p class="footer-wordmark" aria-hidden="true">` text `brand.wordmark`, `grid-column: 1 / -1`, `border-bottom: var(--hairline-30); padding-bottom: var(--space-2)` (<1024) / `var(--space-4)` (≥1024); type role Footer wordmark, color `--color-w1`, `white-space: nowrap; overflow: hidden`. Fitted by JS (Behavior → Wordmark fit).
  2. `<div class="footer-main grid-layout">` — <1024: `row-gap: var(--space-10); padding-top: var(--space-4)`. ≥1024: `flex: 1; align-items: end; row-gap: var(--space-2); padding-top: 0`.
     - `<nav class="footer-nav" aria-label="Footer">` `grid-column: 1 / -1` (<1024) / `1 / 6` (≥1024): `<ul>` `display: flex; flex-direction: column; gap: var(--space-2)`; six `.actionable` links (`footer.nav.*`), type `.t-h1` mobile values (35/36) <1024 and `.t-h2` (56/52) ≥1024, color `--color-w1`; the work and journal links carry `<sup class="count t-p">` (`footer.count.work`, `footer.count.journal`), color `--color-g1`, `vertical-align: top; margin-left: var(--space-1)`.
     - `<form class="newsletter" novalidate>` `grid-column: 6 / 10` (≥1024 only; `display: none` below, observed desktop-only): `<label class="t-p" for="nl-email">` text `footer.news.blurb`, color `--color-w2`, `display: block; max-width: 34ch`; `.newsletter-row` `display: grid; grid-template-columns: 1fr auto; gap: var(--space-2); margin-top: var(--space-3); align-items: center` with `<input id="nl-email" type="email" placeholder="{footer.news.placeholder}">` (`height: var(--field-h); background: var(--color-field); color: var(--color-w2); border: 0; padding-inline: var(--space-2)`; hover background `--color-field-hover`; focus color `--color-w1`; `.t-p`) and `<button type="submit" class="actionable t-p">` text `footer.news.cta` (color `--color-w1`). Then `<p class="newsletter-status t-p" role="status" aria-live="polite">`, color `--color-g1`, `min-height: var(--lh-p); margin-top: var(--space-2)`.
     - `<div class="footer-meta">` `grid-column: 1 / -1` (<1024) / `10 / 13` (≥1024), `display: flex; flex-direction: column; gap: var(--space-2)`; ≥1024 `justify-self: end; text-align: right`. `<ul class="social-row t-p">` (`display: flex; flex-wrap: wrap; gap: 0 var(--space-1)`; ≥1024 `justify-content: flex-end`) with four `.actionable` links (`footer.social.*`), color `--color-g1`, comma separators via `li:not(:last-child)::after { content: ","; }`; then `<p class="copyright t-p">` text `footer.legal`, color `--color-g1`.
- **Decoration:** wordmark underline hairline.
- **Motion:** `.actionable` only; no reveal.
- **Responsive:** <1024 height auto; ≥1024 fills the viewport minus 52 px so the last screen shows only the footer.

### 10. Mobile menu (`#menu`)

- **Purpose:** route list below 1024 px.
- **Box:** `<div class="menu" id="menu" hidden>`; when shown: `position: fixed; top: var(--nav-h); left: 0; right: 0; bottom: 0; z-index: var(--z-menu); background: var(--color-k); padding: var(--space-6) var(--page-pad); display: flex; flex-direction: column; gap: var(--space-10); overflow-y: auto`.
- **Contents:** `<ul class="menu-links">` (`display: flex; flex-direction: column; gap: var(--space-2)`) of the six route links in `.t-h1` mobile type (35/36), color `--color-w1`; then `<button class="actionable t-h3" data-open-dialog>` text `nav.contact`; then a `.social-row` like the footer's.
- **Motion:** `menu-in` (opacity 0 → 1, `--dur-menu` `--ease-std`); links `reveal-up` with 40 ms stagger.
- **Responsive:** never shown ≥1024 (`.menu { display: none !important; }` inside `@media (min-width: 1024px)`).

### 11. Contact dialog (`#contact-dialog`)

- **Purpose:** retro OS-window contact form.
- **Box:** `<div class="dialog-backdrop" hidden>` (`position: fixed; inset: 0; background: var(--backdrop); z-index: var(--z-backdrop); opacity: 0; transition: opacity var(--dur-base) var(--ease-std)`), and `<div class="dialog" id="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" hidden>` (`position: fixed; inset: 0; z-index: var(--z-dialog); display: grid; place-items: center; pointer-events: none`).
- **Contents:** `<form class="dialog-screen" novalidate>` — full anatomy in Components → Contact dialog.
- **Motion:** `dialog-open` and backdrop fade.
- **Responsive:** below 640 px the frame is `calc(100vw - 32px)` wide and the `rotateY` tilt is dropped (`transform: none`) (spec) so text stays crisp.

### 12. Pixel wipe overlay (`#pixel-wipe`)

- **Purpose:** stand-in for the original's 15-frame route mask, played when a primary nav link is used.
- **Box:** `<canvas id="pixel-wipe" aria-hidden="true">`, `position: fixed; inset: 0; width: 100%; height: 100%; z-index: var(--z-wipe); pointer-events: none; display: none`.
- **Motion:** `pixel-wipe` (Behavior & State).

### DOM skeleton

```html
<body id="top">
  <a class="skip-link t-p" href="#main"></a>

  <nav class="site-nav" id="site-nav" aria-label="Primary">
    <div class="grid-layout nav-grid">
      <a class="nav-brand" href="#top" aria-label="basement.studio home"><span class="wordmark-sm"></span></a>
      <ul class="nav-links">
        <li><a class="nav-link actionable" href="#top" data-wipe></a></li>          <!-- nav.home -->
        <li><a class="nav-link actionable" href="#capabilities" data-wipe></a></li> <!-- nav.services -->
        <li><a class="nav-link actionable" href="#work" data-wipe></a></li>         <!-- nav.work -->
        <li><a class="nav-link actionable" href="#footer" data-wipe></a></li>       <!-- nav.people -->
        <li><a class="nav-link actionable" href="#footer" data-wipe></a></li>       <!-- nav.journal -->
        <li><a class="nav-link actionable" href="#clients" data-wipe></a></li>      <!-- nav.lab -->
      </ul>
      <div class="nav-utils">
        <button class="music-toggle" type="button" aria-pressed="false" aria-label="Turn sound on">
          <svg class="icon-bars" viewBox="0 0 22 15" width="22" height="15" aria-hidden="true" focusable="false"><!-- 5 rects --></svg>
        </button>
        <button class="nav-contact actionable" type="button" data-open-dialog></button>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu">
          <span class="menu-label"></span>
          <span class="menu-glyph" aria-hidden="true"><span></span><span></span></span>
        </button>
      </div>
    </div>
  </nav>

  <div class="menu" id="menu" hidden>
    <ul class="menu-links"><!-- 6 × li > a.actionable.t-h1 --></ul>
    <button class="actionable t-h3" type="button" data-open-dialog></button>
    <ul class="social-row t-p"><!-- 4 × li > a.actionable --></ul>
  </div>

  <div class="canvas-container" id="scene">
    <canvas id="scene-canvas" aria-hidden="true"></canvas>
    <button class="canvas-open" type="button" aria-label="Explore the studio scene"></button>
    <div class="canvas-ui with-dots" hidden>
      <p class="canvas-hint"></p>
      <button class="canvas-close actionable" type="button" aria-label="Close scene"></button>
    </div>
  </div>

  <main id="main" tabindex="-1">
    <div class="layout-container">
      <section class="intro grid-layout" id="intro" aria-labelledby="intro-title">
        <h1 class="t-h0" id="intro-title" data-reveal></h1>
        <p class="intro-sub t-h4" data-reveal></p>
      </section>

      <section class="clients grid-layout" id="clients" aria-labelledby="clients-title">
        <h2 class="eyebrow t-h3" id="clients-title"></h2>
        <ul class="logo-grid"><!-- 32 × li.logo-cell > a.logo-link > span.logo-name + span.logo-stripes.with-diagonal-lines --></ul>
      </section>

      <section class="work" id="work" aria-labelledby="work-title">
        <div class="projects-head grid-layout">
          <h2 class="t-h1" id="work-title"></h2>
          <span class="count t-p"></span>
        </div>
        <article class="project-row grid-layout" style="z-index:1">
          <a class="project-media" href="#work"><div class="media-art media-art--1" role="img"></div></a>
          <div class="project-body">
            <h3 class="project-title-m t-h1"></h3>
            <p class="project-meta t-p"></p>
            <p class="project-desc t-p"></p>
          </div>
          <div class="project-title">
            <a class="project-link actionable" href="#work"><span class="t-h3"></span><svg class="icon-arrow" viewBox="0 0 20 20" width="24" height="24" aria-hidden="true"></svg></a>
          </div>
        </article>
        <!-- rows 2, 3, 4: identical, z-index 2/3/4, media-art--2/3/4 -->
      </section>

      <section class="capabilities grid-layout" id="capabilities" aria-labelledby="cap-title">
        <h2 class="eyebrow t-h3" id="cap-title"></h2>
        <div class="cap-grid">
          <article class="cap-card" data-reveal>
            <h3 class="t-h4"><a class="actionable" href="#capabilities"></a></h3>
            <p class="t-p"></p>
            <ul class="chip-row"><li class="chip t-p"></li></ul>
          </article>
          <!-- × 4 -->
        </div>
      </section>

      <section class="contact grid-layout" id="contact" aria-labelledby="contact-title">
        <h2 class="eyebrow t-h3" id="contact-title"></h2>
        <p class="contact-line"><a class="contact-email actionable t-h1" href="mailto:hello@studio.example"></a></p>
        <button class="contact-open actionable t-p" type="button" data-open-dialog></button>
      </section>
    </div>
  </main>

  <footer class="site-footer" id="footer">
    <div class="footer-top grid-layout"><p class="footer-wordmark" aria-hidden="true"></p></div>
    <div class="footer-main grid-layout">
      <nav class="footer-nav" aria-label="Footer"><ul><!-- 6 × li > a.actionable (+ sup.count) --></ul></nav>
      <form class="newsletter" novalidate>
        <label class="t-p" for="nl-email"></label>
        <div class="newsletter-row">
          <input id="nl-email" name="email" type="email" autocomplete="email" class="t-p">
          <button type="submit" class="actionable t-p"></button>
        </div>
        <p class="newsletter-status t-p" role="status" aria-live="polite"></p>
      </form>
      <div class="footer-meta">
        <ul class="social-row t-p"><!-- 4 × li > a.actionable --></ul>
        <p class="copyright t-p"></p>
      </div>
    </div>
  </footer>

  <div class="dialog-backdrop" hidden></div>
  <div class="dialog" id="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" hidden>
    <form class="dialog-screen" novalidate><!-- see Components → Contact dialog --></form>
  </div>

  <canvas id="pixel-wipe" aria-hidden="true"></canvas>
  <script src="../../js/basement/script.js" defer></script>
</body>
```

---

## Components

### Base reset (applies to every component)

```css
*, *::before, *::after { box-sizing: border-box; border-radius: 0; }
html { background: var(--color-k); }
body { margin: 0; background: var(--color-k); color: var(--color-w1);
       font: 600 var(--fs-p-m)/var(--lh-p) var(--font-sans);
       -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
       overflow-x: clip; }
h1, h2, h3, h4, p, ul, figure { margin: 0; padding: 0; }
ul { list-style: none; }
a { color: inherit; text-decoration: none; }
button, input, textarea { font: inherit; color: inherit; border-radius: 0; }
button { background: none; border: 0; padding: 0; cursor: pointer; }
::selection { background: var(--color-o); color: var(--color-k); }
@media (min-width: 1024px) { body { font-size: var(--fs-p); } }
```

### Type utilities (`.t-h0` … `.t-p`)

- `.t-h0 { font-size: var(--fs-h0-m); line-height: var(--lh-h0-m); letter-spacing: var(--track-display); font-weight: 600; text-wrap: balance; }` ≥1024 `var(--fs-h0)/var(--lh-h0)`; ≥1920 `var(--fs-h0-3xl)/var(--lh-h0-3xl)`.
- `.t-h1 { font-size: var(--fs-h1-m); line-height: var(--lh-h1-m); letter-spacing: var(--track-h1-m); }` ≥1024 `var(--fs-h1)/var(--lh-h1)` and `letter-spacing: var(--track-display)`.
- `.t-h2` (footer nav only) <1024 same as `.t-h1` mobile; ≥1024 `var(--fs-h2)/var(--lh-h2)`, `var(--track-display)`.
- `.t-h3 { font-size: var(--fs-h3-m); line-height: var(--lh-h3); letter-spacing: var(--track-h3); }` ≥1024 `var(--fs-h3)`.
- `.t-h4 { font-size: var(--fs-h4-m); line-height: var(--lh-h4-m); letter-spacing: var(--track-h4); }` ≥1024 `var(--fs-h4)/var(--lh-h4)`.
- `.t-p { font-size: var(--fs-p-m); line-height: var(--lh-p); letter-spacing: 0; text-wrap: pretty; }` ≥1024 `var(--fs-p)`.
- All are weight 600 and inherit color; color is set per element by the Page Blueprint.

### `.actionable` link / button

- **Purpose:** the one interactive text treatment (nav, footer, capability titles, e-mail, project title links, dialog openers, close buttons).
- **Anatomy:** applied directly on the `<a>` or `<button>`: `position: relative; display: inline-flex; align-items: center; gap: var(--space-2)` (the gap matters only where an icon follows). The underline is `::before`: `content: ""; position: absolute; left: 0; right: 0; bottom: -0.06em; height: max(1px, 0.06em); background: currentColor; opacity: 0; transition: opacity var(--dur-underline) linear; pointer-events: none`.
- **Observed mechanics kept:** the original trimmed the line box with `height: calc(.89 * 1em); line-height: .89` on an inner span. The build does NOT trim the line box (spec): trimming clips descenders in Geist at 600 and the visual difference is under 2 px.
- **Tokens:** `--color-w1` (or the element's resting color), `--color-o`, `--glow-link`, `--dur-underline`, `--dur-blink`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | resting color (`--color-w1`, `--color-g1` for social/legal/form-opener) | underline `::before` opacity 0 | none | color `--dur-instant` (observed `duration-0`: color snaps) |
| Hover | none | `--color-o`; `text-shadow: var(--glow-link)` | underline opacity 1 | none | underline `--dur-underline` linear; `animation: actionable-blink var(--dur-blink) linear 1` |
| Focus-visible | none | `--color-o`; same glow | underline opacity 1 + `outline: var(--focus-ring); outline-offset: 3px` | none | same as hover |
| Active / pressed | none | `--color-o`, `opacity: 0.5` | underline opacity 1 | none | none |
| Disabled / current | none | `aria-current="true"` nav link: `--color-w1` with underline opacity 1, no blink | — | none | — |

Hover rules MUST be inside `@media (hover: hover)` so touch taps do not leave links orange; `:focus-visible` rules are not wrapped.

### Nav link (`.nav-link`)

- `.actionable` + Nav-link type (12/16, 600). Padding `var(--space-2) 0` to give a 32 px tall hit area inside the 36 px bar (spec). Current section: JS sets `aria-current="true"` on the link whose target section crosses the viewport's top third (Behavior → Section tracking).

### Sound toggle (`.music-toggle`)

- **Anatomy:** `<button>` 32×32 hit area (`width: 32px; height: 32px; display: grid; place-items: center`) containing `.icon-bars` (22×15). Each `<rect>` has class `bar` (`transform-box: fill-box; transform-origin: 50% 100%`).
- **Tokens:** `--color-w1`, `--color-o`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (off) | none | bars `--color-w1` | none | bars static at their drawn heights | color `--dur-instant` |
| Hover | none | bars `--color-o` | none | none | color `--dur-instant` |
| Focus-visible | none | bars `--color-o` | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed | none | `--color-o` | none | none | — |
| On (`aria-pressed="true"`) | none | bars `--color-w1` | none | each bar runs `bars-bounce` (scaleY 0.3 ↔ 1), delays 0/120/240/360/480 ms | — |

- `aria-label` flips between `Turn sound on` and `Turn sound off`.

### Menu toggle (`.menu-toggle`)

- **Anatomy:** `<button>` `display: inline-flex; align-items: center; gap: var(--space-2); height: 32px` with `.menu-label` (Nav-link type) and `.menu-glyph` (`position: relative; width: 18px; height: 12px`) holding two `<span>` bars: `position: absolute; left: 0; height: 1.5px; background: currentColor; transition: transform var(--dur-base) var(--ease-std), width var(--dur-base) var(--ease-std), top var(--dur-base) var(--ease-std)`. Bar 1: `top: 3px; width: 18px`. Bar 2: `top: 7.5px; width: 12px; left: auto; right: 0`.
- **Open state** (`.menu-toggle[aria-expanded="true"]`): `.menu-label` gets `display: none` (observed: the label is removed); bar 1 `top: 5.25px; transform: rotate(45deg)`; bar 2 `top: 5.25px; width: 18px; transform: rotate(-45deg)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--color-w1` | none | bars parallel | 300 ms `--ease-std` |
| Hover | none | `--color-o` | none | none | color instant |
| Focus-visible | none | `--color-o` | `outline: var(--focus-ring); outline-offset: 2px` | none | — |
| Active / pressed | none | `--color-o` | none | none | — |
| Open | none | `--color-w1` | none | bars cross into an X | 300 ms `--ease-std` |

### Client logo cell (`.logo-cell`)

- **Anatomy:** `li.logo-cell > a.logo-link > span.logo-name + span.logo-stripes.with-diagonal-lines`. `a.logo-link { position: absolute; inset: 0; display: grid; place-items: center; padding-inline: var(--space-2); }`.
- **Sizes:** `aspect-ratio: 202 / 110`; 176 × 96 px at 1440; ≈ 112 × 61 px at 375 (3 columns).
- **Textures:**
  - `.with-dots { background-image: radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 1.5px); background-size: 4px 4px; }` (spec recipe; v1 observed a 2×2 px dotted pattern built from two repeating 1 px gradients).
  - `.with-diagonal-lines { background-image: linear-gradient(135deg, transparent 0 46%, var(--stripe) 46% 54%, transparent 54% 100%); background-size: 12px 12px; animation: diag-crawl var(--dur-diag) linear infinite; animation-play-state: paused; }` and `.logo-cell:hover .with-diagonal-lines, .logo-link:focus-visible + .with-diagonal-lines, .logo-cell:focus-within .with-diagonal-lines { animation-play-state: running; }` (spec recipe for the observed SVG diagonal-line pattern).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `.with-dots` on `--color-k` | `.logo-name` `--color-w1` | 1 px `--line-20` (`::after`) | none | — |
| Hover | stripes layer opacity 1, crawling | `--color-w1` (unchanged) | same | none | opacity `--dur-base` `--ease-std` |
| Focus-visible | stripes visible | `--color-w1` | `outline: var(--focus-ring); outline-offset: -1px` on `a.logo-link` | none | — |
| Active / pressed | stripes visible | `--color-o` | same | none | — |
| Disabled / current | n/a | — | — | — | — |

### Project row (`.project-row`)

- **Anatomy:** see Page Blueprint §6. The whole media is a link; the desktop title is a link; the mobile title is plain text (the media link carries the name).
- **Sizes:** media 16:9; desktop columns 7 | 3 | 2.
- **Tokens:** `--color-k`, `--line-30`, `--line-20`, `--color-w1`, `--color-w2`, `--color-g1`, `--sticky-row`, `--sticky-row-m`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--color-k` | title `--color-w1`, meta `--color-g1`, desc `--color-w2` | top `--hairline-30`; media `--hairline-20` | arrow `translateX(24px)`, opacity 0 | — |
| Hover (row `:hover`) | same | title link `--color-o` only when the link itself is hovered | same | `.media-art` runs `subtle-pulse`; arrow `translateX(0)`, opacity 1 | arrow `transform var(--dur-base) var(--ease-std) var(--dur-arrow-delay), opacity var(--dur-base) var(--ease-std) var(--dur-arrow-delay)` |
| Focus-visible (media link) | same | — | `outline: var(--focus-ring); outline-offset: -1px` on `.project-media` | arrow shown as in hover | same |
| Active / pressed | same | — | — | `.media-art` `opacity: 0.75` | none |
| Disabled / current | n/a | — | — | — | — |

### Capability card (`.cap-card`)

- **Anatomy:** H4 link → body → chip row (Page Blueprint §7). Width at 1440: 2 sub-columns of the 8-column sub-grid = 2 × 98.25 + 12 ≈ 208 px.
- **States:** the card itself has none; the title link is `.actionable`; chips have none (`title` attribute only).

### Tag chip (`.chip`)

- `display: inline-block; width: fit-content; max-width: 100%; background: var(--color-g2); color: var(--color-w1); padding: var(--space-0-5) var(--space-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` type `.t-p`. Observed: `px-1`, `line-clamp-1`, `w-fit`, `title` attribute.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--color-g2` | `--color-w1` | none | none | — |
| Hover / Focus / Active | unchanged (chips are not interactive) | unchanged | none | none | — |

### Count chip (`.count`)

- Plain text `(NN)` in `--color-g1`, `.t-p`, `font-variant-numeric: tabular-nums`. In the footer it is a `<sup>` with `font-size: var(--fs-nav); line-height: 1; vertical-align: top`.

### Newsletter field (`#nl-email`) and submit

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--color-field` | `--color-w2` (placeholder `--color-w2`, uppercase via `::placeholder { text-transform: uppercase; }`) | none | none | background `--dur-base` `--ease-std` |
| Hover | `--color-field-hover` | `--color-w2` | none | none | same |
| Focus-visible | `--color-field-hover` | `--color-w1` | `outline: var(--focus-ring); outline-offset: 0` | none | — |
| Invalid (after submit) | `--color-field` | `--color-w1` | `outline: var(--focus-ring)` | none | — |
| Disabled (while "sending") | `--color-field` | `--color-g1` | none | none | — |

- Submit is `.actionable` text (`footer.news.cta`) followed by an inline `.icon-arrow` at 12×12 (spec size). Do not type a `→` character; use the SVG.

### Contact dialog (`.dialog-screen`)

- **Purpose:** the retro OS-window form opened from every `[data-open-dialog]`.
- **Anatomy:**

```html
<form class="dialog-screen" novalidate>
  <fieldset class="dialog-fieldset">
    <legend class="dialog-legend" id="dialog-title"></legend>          <!-- dialog.title -->
    <button type="button" class="dialog-close" aria-label="Close dialog">
      <span></span>                                                     <!-- dialog.close -->
    </button>
    <div class="dialog-field">
      <label for="cf-name"></label>                                     <!-- dialog.name -->
      <input id="cf-name" name="name" type="text" autocomplete="name">
    </div>
    <div class="dialog-field">
      <label for="cf-company"></label>                                  <!-- dialog.company -->
      <input id="cf-company" name="company" type="text" autocomplete="organization">
    </div>
    <div class="dialog-field">
      <label for="cf-email"></label>                                    <!-- dialog.email -->
      <input id="cf-email" name="email" type="email" autocomplete="email" required aria-describedby="cf-email-err">
      <span class="dialog-error" id="cf-email-err"></span>
    </div>
    <div class="dialog-field dialog-field--grow">
      <label for="cf-msg"></label>                                      <!-- dialog.message -->
      <textarea id="cf-msg" name="message" rows="4" required aria-describedby="cf-msg-err"></textarea>
      <span class="dialog-error" id="cf-msg-err"></span>
    </div>
    <div class="dialog-foot">
      <p class="dialog-status" role="status" aria-live="polite"></p>   <!-- dialog.idle / dialog.sent -->
      <button type="submit" class="dialog-submit" disabled></button>    <!-- dialog.submit -->
    </div>
  </fieldset>
</form>
```

- **Sizes and styles:**
  - `.dialog-screen`: `pointer-events: auto; width: min(var(--dialog-w), calc(100vw - 2 * var(--page-pad))); min-height: var(--dialog-h); transform: perspective(400px) rotateY(0.5deg); background: var(--color-k); color: var(--color-o); border: var(--hairline-o); box-shadow: var(--shadow-dialog); font: 400 var(--fs-dialog)/var(--lh-dialog) var(--font-dialog); letter-spacing: var(--track-mono); text-transform: uppercase; padding: var(--space-8) var(--space-6) var(--space-6); position: relative;`
  - `.dialog-fieldset`: `border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-4); min-height: calc(var(--dialog-h) - 56px);`
  - `.dialog-legend` (observed `<legend>` chip floated on the top edge): `position: absolute; top: -10px; left: var(--space-4); background: var(--color-k); padding: 0 var(--space-1); font-size: var(--fs-dialog-s); line-height: var(--lh-dialog-s);`
  - `.dialog-close`: `position: absolute; top: -10px; right: var(--space-4); background: var(--color-k); padding: 0 var(--space-1); color: var(--color-o); font: inherit; font-size: var(--fs-dialog-s); line-height: var(--lh-dialog-s);`
  - `.dialog-field`: `display: grid; grid-template-columns: 9ch 1fr; align-items: end; gap: var(--space-2);` label is the row title; `.dialog-field--grow` stacks (`grid-template-columns: 1fr`) and its textarea is `min-height: 72px; resize: none`.
  - Inputs/textarea: `background: transparent; border: 0; border-bottom: var(--dashed-o); color: var(--color-o); font: inherit; text-transform: uppercase; padding: 0 0 var(--space-0-5); caret-color: var(--color-o);` `::placeholder { color: var(--color-o); opacity: 0.6; }`.
  - `.dialog-error`: `grid-column: 2; font-size: var(--fs-dialog-s); color: var(--color-o);` text from `dialog.err.email` / `dialog.err.message`, empty by default.
  - `.dialog-foot`: `margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: var(--space-4);`
  - `.dialog-submit`: `font: inherit; color: var(--color-o); background: transparent; border: var(--hairline-o); padding: var(--space-1) var(--space-2); cursor: default;` (observed `cursor-default`, observed `disabled` until required fields are filled).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (open) | `--color-k`, backdrop `--backdrop` | `--color-o` | 1 px `--color-o` + `--shadow-dialog` | `perspective(400px) rotateY(0.5deg)` | — |
| Hover (submit, enabled) | `--color-o` | `--color-k` | 1 px `--color-o` | none | instant |
| Focus-visible (any control) | unchanged | `--color-o` | `outline: 1px dashed var(--color-o); outline-offset: 3px` | none | — |
| Active / pressed (submit) | `--color-o` | `--color-k`, `opacity: 0.7` | same | none | — |
| Disabled (submit) | transparent | `--color-o` at `opacity: 0.4` | 1 px `--color-o` at 0.4 | none | — |

### Footer wordmark (`.footer-wordmark`)

- Text `brand.wordmark`, Geist 600, lowercase, `letter-spacing: -0.04em; line-height: 0.8; white-space: nowrap;` font-size fitted by JS so the text box width equals the `.grid-layout` content width (1408 px at 1440, which gives ≈ 180 px font-size). CSS fallback `font-size: var(--fs-wordmark)`. The v1 SVG aspect ratios (`1673 / 149` desktop, `356 / 46` mobile) are references only; the build MUST NOT trace or draw the logo.

### Skip link, focus ring and selection

- Focus ring for every interactive element not listed above: `:focus-visible { outline: var(--focus-ring); outline-offset: 2px; }`. Never `outline: none` without a replacement.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js | 15.x (App Router) | `_next/static/chunks/…` names, `app/(site)/(pages)/(home)/page-…js`, `next/dynamic` lazy chunks | Route groups `(site)/(pages)/(home)` |
| React | 19.x | `react@19` chunks | StrictMode; `useEffect`-driven audio engine |
| Tailwind CSS | 4.x | utility class names (`text-f-h0-mobile`, `bg-brand-k/20`, `grid-layout`) | JIT; custom `f-*` type scale and `brand-*` colors |
| Three.js | r170+ | `THREE.` names imported 104× in one chunk; `WebGLRenderer`, `PerspectiveCamera`, `BatchedMesh`, `InstancedMesh`, `LOD`, `HemisphereLight`, `LightProbe` | No `@react-three/drei`; in-house helpers |
| @react-three/fiber | 9.x | `"@react-three/fiber"` string; `useFrame`, `useThree`, `extend()` | Declarative scene graph for the office |
| leva | 0.9.x | `leva` token in two chunks | Debug panel shipped, hidden in production |
| zustand | 5.x | `zustand` token | Client state for scene + audio |
| next/font (local) | bundled | `__variable_246ccd`, `__variable_4c40f6`, `__variable_719761` on `<body>` | Loads Geist, Geist Mono, flauta |
| next/image | bundled | `<img data-nimg="fill">` with `sizes`/`srcset` | Responsive WebP from Sanity |
| Sanity | live API | `9syto90m.api.sanity.io` prefetched; dataset `production` | CMS for projects, blog, nav, logos |
| PostHog | 1.x | `_posthogChunkIds` stamps; `/ingest/…/config.js` | Product analytics |
| @vercel/analytics | 1.5.0 | `data-sdkn="@vercel/analytics/react" data-sdkv="1.5.0"` | Page views |
| @vercel/speed-insights | 1.2.0 | `data-sdkn="@vercel/speed-insights/next" data-sdkv="1.2.0"` | Web Vitals |
| Web Audio API | native | `AudioContext`, `createBufferSource`, `createGain` | In-house `AudioEngine`: master, ambience, game, overrideSong, music, sfx channels |
| React Responsive | 9.x (inferred) | `useMediaQuery` shape; `isMobile / isDesktop / isIOS / isSafari` exports | Switches mobile/desktop logo grid and menu |
| BSMNT-DOS (custom) | n/a | `#dosbox`, `.dosbox-loader` CSS; mono loader pseudo-text | In-house DOS-emulator easter egg; not part of the homepage load |

Notably absent (checked by v1): GSAP, Framer Motion, Lenis, @react-three/drei, @react-spring, postprocessing, Tone.js, Howler, Spline, lucide-react, Radix UI. The original's motion is CSS plus hand-written JS.

**Build allowances:**

- The build MUST load **no** third-party JavaScript: no GSAP, no Lenis, no Three.js, no CDN scripts. Everything in Behavior & State is vanilla JS in one IIFE. (This corrects the previous sample build, which loaded GSAP 3.12.5 and Lenis 1.1.18 from jsDelivr although the original uses neither.)
- The only external requests are the Google Fonts CSS and font files.
- Native scrolling only; `html { scroll-behavior: smooth; }` is allowed and is switched to `auto` under reduced motion.
- If `canvas.getContext('2d')` returns null the scene container keeps its black background plus the `.with-dots` texture (static fallback, see Behavior). If `AudioContext` is missing the sound toggle gets `hidden`.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `subtle-pulse` | `css/2168ec5ca668f6f8.css` (`.group-hover:animate-subtle-pulse`) | `--dur-pulse` 2s | `--ease-std` | project row hover; infinite while hovered |
| `diag-crawl` (orig. `diagonalPatternAnimation`) | `css/2168ec5ca668f6f8.css` | `--dur-diag` 6s | linear | logo cell hover; infinite |
| `actionable-blink` | `css/2168ec5ca668f6f8.css` | `--dur-blink` 300ms | linear | `.actionable` hover / focus-visible; once |
| `fade-in` | `css/2168ec5ca668f6f8.css` | 600ms (spec) | `--ease-std` | utility; used by `menu-in` |
| `fade-in-out` / `fade-out-in` | `css/2168ec5ca668f6f8.css` | 16s per cell, random delay | `--ease-cycle` | mobile logo cross-fade (build uses a JS class swap, see Behavior) |
| `pulse`, `spin`, `bounce`, `marquee-translate`, `accordion-up/down` | `css/2168ec5ca668f6f8.css` | 1–2s | various | Tailwind utilities shipped unused on the homepage; NOT needed by the build |
| `reveal-up` (spec) | build only | `--dur-reveal` 600ms | `--ease-std` | element enters viewport |
| `bars-bounce` (spec) | build only | 900ms | `ease-in-out` | sound toggle on; infinite |
| `dialog-open` (spec, from observed scale 0 → 1 / 300ms) | build only | `--dur-base` 300ms | `--ease-std` | dialog opens |
| `menu-in` (spec) | build only | `--dur-menu` 200ms | `--ease-std` | mobile menu opens |

Bodies the build needs (observed timing; bodies written for the build where marked):

```css
@keyframes subtle-pulse {            /* observed: opacity 1 → 0.75 → 1 */
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.75; }
}

@keyframes diag-crawl {              /* observed: background-position 0 0 → 100% 0, 6s linear; tile = 12px (spec) */
  from { background-position: 0 0; }
  to   { background-position: 120px 0; }
}

@keyframes actionable-blink {        /* observed 300ms, 100 → 50 → 100; stops (spec) */
  0%   { opacity: 1; }
  20%  { opacity: 0.5; }
  47%  { opacity: 0.5; }
  60%  { opacity: 1; }
  100% { opacity: 1; }
}

@keyframes reveal-up {               /* (spec) */
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes bars-bounce {             /* (spec) */
  0%, 100% { transform: scaleY(0.3); }
  50%      { transform: scaleY(1); }
}

@keyframes dialog-open {             /* observed scaleX(0) scaleY(0) → scale(1), 300ms */
  from { transform: perspective(400px) rotateY(0.5deg) scale(0, 0); }
  to   { transform: perspective(400px) rotateY(0.5deg) scale(1, 1); }
}

@keyframes menu-in {                 /* (spec) */
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

Usage rules:

- `.actionable:hover` (inside `@media (hover: hover)`) and `.actionable:focus-visible`: `animation: actionable-blink var(--dur-blink) linear 1;`.
- `.project-row:hover .media-art`: `animation: subtle-pulse var(--dur-pulse) var(--ease-std) infinite;`.
- `[data-reveal]` starts `opacity: 0` only when `html.js` is present (`html.js [data-reveal] { opacity: 0; }`); `.is-in` sets `animation: reveal-up var(--dur-reveal) var(--ease-std) both; animation-delay: var(--reveal-delay, 0ms);`.
- `.music-toggle[aria-pressed="true"] .bar { animation: bars-bounce 900ms ease-in-out infinite; }` with `nth-child(1..5)` delays 0, 120, 240, 360, 480 ms.
- `.dialog.is-open .dialog-screen { animation: dialog-open var(--dur-base) var(--ease-std) both; }`; below 640 px use a variant without the perspective/rotate part (`@keyframes dialog-open-flat { from { transform: scale(0, 0); } to { transform: scale(1, 1); } }`).

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| React Three Fiber (observed) | `useFrame` loop: camera, godrays, basketball, rain | canvas mount, continuous | Loads `.glb` models, `.exr` lightmaps, rain texture |
| Custom `AudioEngine` (observed) | spatial ambience, music, SFX, seasonal override song | sound toggle, in-scene triggers | channel graph `master → ambience ← {game, overrideSong, music}`, `master ← sfx` |
| Custom mask transition (observed) | 15-frame SVG-mask pixel sweep, `mask-position 100% → 0%`, `steps(15)` | route change | `data-flip="true"` on `<html>` during the transition |
| Custom HTML tunnel (observed) | `HtmlTunnelOut`, `NavigationHandler` | route change | computes the next page snapshot |
| leva / `InspectableProvider` (observed) | debug panel, click-to-inspect | dev only | not built |
| Vanilla rAF (build) | `scene-loop` | page load | Behavior → Hero canvas scene |
| Vanilla rAF (build) | `pixel-wipe` | `[data-wipe]` click | Behavior → Pixel wipe |
| Vanilla (build) | `nav-autohide` | scroll | Behavior → Nav auto-hide |
| Vanilla (build) | `reveal-up` stagger | IntersectionObserver | Behavior → Reveals |

**Timeline `pixel-wipe` (build)** — total `--dur-wipe` 750 ms = 15 frames × 50 ms, stepped (no tweening between frames):

| Step | Start (ms) | Duration (ms) | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 0 | `#pixel-wipe` | `display: none → block` | — | — |
| 2 | 0 | 350 | `#pixel-wipe` cells | covered fraction 0/7 → 7/7 in 7 frames (one frame per 50 ms) | `steps(7)` | cell threshold `t = 0.7 × col/(cols−1) + 0.3 × rand` (left-to-right sweep with noise) |
| 3 | 350 | 50 | window | `scrollTo(target)` instantly (`behavior: "auto"`), frame 8 fully black | — | — |
| 4 | 400 | 350 | `#pixel-wipe` cells | covered fraction 7/7 → 0/7 in 7 frames (cells with `t < p` are cleared, same thresholds) | `steps(7)` | same thresholds |
| 5 | 750 | 0 | `#pixel-wipe` | `display: block → none`; `html[data-flip]` `"true" → "false"` | — | — |

**Timeline `scene-intro` (build, spec)** — first paint of the canvas:

| Step | Start (ms) | Duration (ms) | Target | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 900 | scene line alpha multiplier `introA` | 0 → 1 | `easeOutCubic` (`1 - (1 - x)^3`) | — |
| 2 | 0 | 1200 | camera Z | 12 → 9 | `easeOutCubic` | — |
| 3 | 300 | 600 | basketball alpha | 0 → 1 | linear | — |

**Timeline `reveal` (build, spec):** each `[data-reveal]` element plays `reveal-up` 600 ms when it first intersects; siblings inside the same section get `--reveal-delay` = index × 60 ms (intro), × 80 ms (capability cards), × 40 ms (menu links).

### Page transitions

The original plays the 15-frame stepped pixel mask between routes (`--mask-speed: 0.75` → 750 ms; `transition: mask-position var(--speed) steps(15)`), driven by `data-flip` on `<html>`; first paint is never masked (`[data-disabled="true"] .layout-container { mask-image: none }`). The one-page build reproduces it with the `pixel-wipe` canvas timeline above when a `[data-wipe]` nav link is clicked, and never on first load.

---

## Behavior & State

### Bootstrap

- **Elements:** `html`, `body`.
- **State:** `const reduce = matchMedia('(prefers-reduced-motion: reduce)')`; `const fine = matchMedia('(hover: hover) and (pointer: fine)')`; `const lg = matchMedia('(min-width: 1024px)')`.
- **Events:** `DOMContentLoaded` (script is `defer`, so run immediately).
- **Pseudo-code:**
  1. `document.documentElement.classList.add('js')`.
  2. `html.dataset.flip = 'false'`.
  3. Call, in order: `initNav()`, `initMenu()`, `initScene()`, `initLogos()`, `initReveals()`, `initSound()`, `initDialog()`, `initNewsletter()`, `initWipe()`, `initWordmark()`, `initSectionTracking()`.
  4. Wrap each init in `try { … } catch (e) { /* keep page usable */ }` so one failure never stops the rest.
- **Edge cases:** without JS, every section is visible (reveal opacity rules are scoped to `html.js`), the canvas is a black box with dots, the dialog never opens (contact e-mail still works), the menu toggle does nothing — so the `.nav-links` list MUST be visible without JS below 1024 too: `html:not(.js) .nav-links { display: flex; flex-wrap: wrap; gap: var(--space-2); }` and `html:not(.js) .menu-toggle { display: none; }` (spec).

### Hero canvas scene (`scene-loop`)

- **Elements:** `#scene`, `#scene-canvas`.
- **State:** `W, H, dpr = min(devicePixelRatio, 2)`, `t` (seconds), `cam = { x: 0, y: 1.6, z: 9 }`, `target = { x: 0, y: 1.6 }`, `pointer = { nx: 0, ny: 0 }` (−1…1), `running = true`, `introStart`, `drops[]`, `explore = false`.
- **World (units = metres; y up; camera looks toward −z, no rotation):**
  - Room floor rectangle `x ∈ [−6, 6]`, `z ∈ [−8, 2]`, `y = 0`. Floor grid: lines every 1 unit in x (13 lines, z from −8 to 2) and in z (11 lines, x from −6 to 6), stroke `--scene-grid`, 1 px.
  - Back wall `z = −8`: rectangle `x ∈ [−6, 6]`, `y ∈ [0, 4]`; side walls `x = ±6` from `z = −8` to `z = 2`, `y ∈ [0, 4]`; ceiling edges at `y = 4`. Stroke `rgba(230, 230, 230, 0.3)` (= `--line-30`), 1 px.
  - Window on the back wall: `x ∈ [−4.5, −1.5]`, `y ∈ [1.2, 3.4]`, `z = −8`, with one vertical mullion at `x = −3`. Stroke `--scene-edge`.
  - Three desks (box = 12 edges; given as centre-x, centre-z, width, depth; height 0.75, from y 0): `(−3, −4, 2.4, 1.2)`, `(0, −5.5, 2.4, 1.2)`, `(3, −4, 2.4, 1.2)`. Stroke `--scene-edge`.
  - One monitor per desk: box `0.7 × 0.45 × 0.06` standing on the desk top, centred 0.25 behind the desk's centre-z. Stroke `--scene-edge`.
  - Godray: filled polygon of 4 projected points — window corners `(−4.5, 3.4, −8)`, `(−1.5, 3.4, −8)` and floor points `(0.5, 0, −1)`, `(−2.5, 0, −1)`. Fill `--scene-ray`.
  - Rain: 60 drops inside the window rectangle; each drop `{ x ∈ [−4.5, −1.5], y ∈ [1.2, 3.4], len 0.12–0.3, speed 1.5–3 units/s }`; drawn as a projected segment from `(x, y, −8.01)` to `(x − 0.03, y − len, −8.01)`, stroke `rgba(230, 230, 230, 0.35)`; when `y − len < 1.2` respawn at `y = 3.4`.
  - Basketball: centre `(4.2, 0.18 + |sin(t × 2.2)| × 1.4, −2)`, radius 0.18; drawn as a filled circle `--color-o` with projected radius `r × f / d`; plus a 1 px `--color-k` horizontal seam line through its centre.
- **Projection:** `d = cam.z − z` (skip any segment with an endpoint where `d < 0.2`); `f = H × 1.2071` (vertical FOV 45°); `sx = W / 2 + f × (x − cam.x) / d`; `sy = H × 0.52 − f × (y − cam.y) / d`.
- **Events:**
  - `resize` (debounced 100 ms) → recompute `W = canvas.clientWidth`, `H = canvas.clientHeight`, set `canvas.width = W × dpr`, `canvas.height = H × dpr`, `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`.
  - `pointermove` on `window` (only if `fine.matches`) → `pointer.nx = (e.clientX / innerWidth) × 2 − 1`, `pointer.ny = (e.clientY / innerHeight) × 2 − 1`.
  - `IntersectionObserver` on `#scene` (threshold 0) → `running = entry.isIntersecting`; on desktop the scene is fixed, so additionally stop when `window.scrollY > innerHeight × 1.5` (content fully covers it) and restart below that.
  - `visibilitychange` → pause when hidden.
- **Pseudo-code (per frame):**
  1. If `!running`, request the next frame and return without drawing.
  2. `t = now / 1000`. Parallax amplitude `A = explore ? 1.2 : 0.6`.
  3. `target.x = pointer.nx × A + sin(t × 0.15) × 0.25`; `target.y = 1.6 − pointer.ny × 0.3`.
  4. `cam.x += (target.x − cam.x) × 0.06`; `cam.y += (target.y − cam.y) × 0.06`; during `scene-intro` `cam.z` follows the intro timeline, afterwards 9.
  5. Clear with `--color-k` (`#000000`).
  6. Draw, in order: godray fill, floor grid, walls/ceiling, window + mullion, rain, desks, monitors, basketball. Multiply every stroke/fill alpha by `introA`.
  7. Request the next frame.
- **Colors in JS:** read tokens once with `getComputedStyle(document.documentElement).getPropertyValue('--scene-grid')` etc. (trim the result).
- **Edge cases:**
  - Reduced motion: draw ONE static frame (`t = 0`, intro skipped, no rain movement, basketball at rest height 0.18 + 0.7) and redraw only on resize; no pointer parallax.
  - Touch / coarse pointer: no parallax; idle drift (step 3's sine) still runs.
  - No 2D context: return early; `#scene` keeps `background-color: var(--color-k)` and gets class `.with-dots` as the static fallback.
  - Mobile (<1024): canvas is 80svh tall, `position: relative`; same scene.

### Scene explore mode

- **Elements:** `.canvas-open`, `.canvas-ui`, `.canvas-close`, `#scene`, `body`.
- **State:** `explore` (false). Class `#scene.is-exploring`; `body.is-locked { overflow: hidden; }`.
- **Events:** click `.canvas-open` → open; click `.canvas-close` or `keydown Escape` → close.
- **Pseudo-code (open):** 1. `explore = true`. 2. `canvasUi.hidden = false`. 3. `#scene.classList.add('is-exploring')`. 4. If `lg.matches` `window.scrollTo({ top: 0 })`; add `body.is-locked`. 5. Focus `.canvas-close`. 6. `.canvas-hint` text = `scene.hint`.
- **Pseudo-code (close):** reverse 1–4; return focus to `.canvas-open`.
- **CSS:** `#scene.is-exploring { z-index: var(--z-canvas-ui); }` below 1024 so the overlay stays above `<main>` siblings; `.canvas-open` is `display: none` while exploring.
- **Edge cases:** reduced motion — explore still works; only parallax is disabled. Escape is handled by one global keydown handler that closes, in priority order: dialog → menu → explore.

### Nav auto-hide (`nav-autohide`)

- **Elements:** `#site-nav`.
- **State:** `lastY = scrollY`, class `.site-nav.is-hidden { transform: translateY(-100%); }`.
- **Events:** `scroll` (passive, handled in one rAF per frame).
- **Pseudo-code:** `dy = scrollY − lastY`; if `scrollY < 100` or `dy < −4` → remove `is-hidden`; else if `dy > 4` and menu closed and dialog closed → add `is-hidden`; `lastY = scrollY`.
- **Edge cases:** never hide while the menu, dialog or explore mode is open, or while any nav element has focus (`#site-nav:focus-within` removes `is-hidden`). Reduced motion: the transform still toggles but `transition: none`.

### Mobile menu

- **Elements:** `.menu-toggle`, `#menu`, `body`.
- **State:** `open = false`; `aria-expanded`; `#menu.hidden`; `body.is-locked`.
- **Events:** click toggle → `toggle()`; click any `#menu a` → `close()` then follow the anchor (with the pixel wipe if the link has `data-wipe`); `keydown Escape` → `close()`; `lg` media query `change` → if matches, `close()`.
- **Pseudo-code (open):** set `aria-expanded="true"`; `menu.hidden = false`; add `body.is-locked`; trap focus inside `[#menu, .menu-toggle]` (Tab from the last focusable wraps to `.menu-toggle`, Shift+Tab from `.menu-toggle` wraps to the last); focus the first link.
- **Pseudo-code (close):** reverse; return focus to `.menu-toggle`.

### Section tracking

- **Elements:** `.nav-link`, sections `#intro`, `#clients`, `#work`, `#capabilities`, `#footer`.
- **Pseudo-code:** IntersectionObserver with `rootMargin: "-33% 0px -60% 0px"`; on intersect, set `aria-current="true"` on the nav link whose `href` matches (`#top` maps to `#intro`), remove it from the others.

### Reveals

- **Elements:** `[data-reveal]`.
- **Pseudo-code:** if `reduce.matches`, add `.is-in` to all immediately (and the CSS rule under reduced motion sets `animation: none; opacity: 1`). Otherwise an IntersectionObserver (`threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"`) adds `.is-in` once and unobserves. Set `--reveal-delay` per the `reveal` timeline before observing.

### Mobile logo cycle

- **Elements:** `.logo-grid`, `.logo-cell`, `.logo-name`.
- **State:** `mode` ("desktop" | "mobile"), timers array.
- **Pseudo-code:**
  1. Keep the 32 names in a JS array (copy deck `clients.list`).
  2. When `lg` matches: render 32 cells, one name each; clear timers.
  3. When `lg` does not match: render 6 cells; cell `c` gets names where `i % 6 === c`, stacked; the first is `.is-active`. `.logo-name { transition: opacity var(--dur-fade) var(--ease-cycle); }`.
  4. Start one timer per cell: first tick after offset `[0, 1300, 450, 2100, 900, 1700][c]` ms, then every `--dur-logo-step` (2667 ms): move `.is-active` to the next name in that cell.
  5. Re-run 2 or 3 on `lg` `change`.
- **Edge cases:** reduced motion → no timers; each mobile cell shows its first name only. Hidden tab → timers paused via `visibilitychange`.

### Sound toggle

- **Elements:** `.music-toggle`.
- **State:** `ctx = null`, `on = false`, `master` GainNode.
- **Pseudo-code:** on first click create `AudioContext`; build an ambient drone: two `OscillatorNode`s (sine 55 Hz and 82.5 Hz) → `BiquadFilterNode` lowpass 400 Hz → `master` gain; ramp `master.gain` from 0 to 0.04 over 0.8 s (`linearRampToValueAtTime`). Second click ramps to 0 over 0.4 s and then `ctx.suspend()`. Flip `aria-pressed` and `aria-label` (`Turn sound on` / `Turn sound off`).
- **Edge cases:** no `AudioContext` → `button.hidden = true`. Never autoplay. Reduced motion does not affect sound, only the bar animation (bars stay static).

### Contact dialog

- **Elements:** `[data-open-dialog]`, `.dialog-backdrop`, `#contact-dialog`, `.dialog-close`, form fields.
- **State:** `open = false`, `opener = null`; classes `.dialog.is-open`, `.dialog-backdrop.is-open { opacity: 1; }`.
- **Events:** click opener → `open()`; click `.dialog-close`, click backdrop, `Escape` → `close()`; `input` on required fields → update submit disabled; `submit` → validate.
- **Pseudo-code (open):** `opener = document.activeElement`; unhide backdrop + dialog; next frame add `.is-open` to both; `body.is-locked`; trap focus inside `.dialog-screen`; focus `#cf-name`.
- **Pseudo-code (close):** remove `.is-open`; after 300 ms (or immediately with reduced motion) set `hidden` on both; remove `body.is-locked`; `opener.focus()`.
- **Pseudo-code (submit):** `preventDefault()`. Email valid = `input.checkValidity()`; message valid = trimmed length ≥ 10. Show `dialog.err.email` / `dialog.err.message` in the `.dialog-error` spans and set `aria-invalid="true"` on invalid fields; focus the first invalid field. If valid: disable the submit, show `dialog.sending` in `.dialog-status`, after 900 ms show `dialog.sent`, reset the form, keep the dialog open. No network request.
- **Edge cases:** below 640 px use `dialog-open-flat`; reduced motion → no keyframe, instant show/hide.

### Newsletter

- **Elements:** `.newsletter`, `#nl-email`, `.newsletter-status`.
- **Pseudo-code:** on submit `preventDefault()`; if `!email.checkValidity()` → status `footer.news.err`, `aria-invalid="true"`, focus the field; else status `footer.news.ok`, clear the field. No network request.

### Pixel wipe

- **Elements:** `a[data-wipe]`, `#pixel-wipe`, `html`.
- **State:** `busy = false`; cell size 32 px; `cols = ceil(innerWidth / 32)`, `rows = ceil(innerHeight / 32)`; `thresholds` Float32Array(cols × rows), computed per play.
- **Pseudo-code:** on click of `a[data-wipe]` whose `href` starts with `#`: `preventDefault()`; if `busy` return; if `reduce.matches` → jump (`target.scrollIntoView()`), move focus to the target section (`tabindex="-1"` set on demand), done. Else follow the `pixel-wipe` timeline: each frame `k` (0…14) fill every cell whose threshold `< p` with `#000000` where `p = (k + 1) / 7` for k ≤ 6, `p = 1` for k = 7, and for k ≥ 8 fill only cells whose threshold `≥ (k − 7) / 7`. Use `setTimeout` 50 ms per frame (stepped, not rAF-smoothed). Set `html.dataset.flip = 'true'` during the play and `'false'` after. After the jump, focus the target section.
- **Edge cases:** resize during play — ignore until finished. If the target is already in view, skip the wipe.

### Wordmark fit

- **Elements:** `.footer-wordmark`.
- **Pseudo-code:** set `font-size: 100px`, measure `scrollWidth`; `size = 100 × (clientWidthOfParentContentBox / scrollWidth)`; apply `font-size: size + 'px'`. Run on load, on `document.fonts.ready`, and on resize (debounced 100 ms).
- **Edge cases:** without JS the CSS fallback `12.4vw` applies and `overflow: hidden` prevents spill.

---

## Assets

The dump captured the homepage HTML, all JS chunks, both CSS files, the visible raster images and 32 client SVG logos. The 3D models, EXR lightmaps and audio are referenced by URL in the server-component payload but were not fetched (the dump's `models/` and `media/` folders are empty).

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| (not in dump) | glTF binary | n/a | `/3d/models/office-077b4007.glb` | main interior office |
| (not in dump) | glTF binary | n/a | `/3d/models/officeItems-9a8576ca.glb` | interior props |
| (not in dump) | glTF binary | n/a | `/3d/models/officeWireframe-d770f1ee.glb` | wireframe overlay pass (the build's stand-in is a wireframe for this reason) |
| (not in dump) | glTF binary | n/a | `/3d/models/outdoor-6ead65cf.glb` | exterior environment |
| (not in dump) | glTF binary | n/a | `/3d/models/outdoorCars-d9030620.glb` | parked cars |
| (not in dump) | glTF binary | n/a | `/3d/models/godrays-f4cbda2b.glb` | volumetric light-shaft mesh |
| (not in dump) | glTF binary | n/a | `/3d/models/basketball-4a3976f2.glb` | interactive ball |
| (not in dump) | glTF binary | n/a | `/3d/models/basketballNet-528bd868.glb` | net |
| (not in dump) | glTF binary | n/a | `/3d/models/contactPhone-4c98003c.glb` | retro desk phone tied to the contact dialog |
| (not in dump) | glTF binary | n/a | `/3d/models/routingElements-dbc4fd71.glb` | routing arrows |
| (not in dump) | glTF binary | n/a | `/3d/models/christmas-tree-50bcb465.glb` | seasonal tree |
| (not in dump) | EXR | n/a | `/3d/textures/bake-00-lightmap-d25dcd28.exr` (+ 00a, 01, 02 …) | baked lightmaps per room |
| (not in dump) | JPG | n/a | `/3d/textures/bake-00-ao-8c56cc34.jpg` | ambient occlusion |
| (not in dump) | JPG | n/a | `/3d/textures/mapTextures-rain-d1b1ba0b.jpg` | rain mask (the build draws rain as line segments) |
| (not in dump) | EXR | n/a | `/3d/textures/mapTextures-basketballVa-f77e5faf.exr` | basketball attribute map |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Geist | 100–900 variable | woff2 (6 subsets) | `/_next/static/media/…-s.woff2` | yes, `next/font/local` |
| Geist Mono | 100–900 variable | woff2 | `/_next/static/media/…-s.woff2` | yes, `next/font/local` |
| flauta | 400 | ttf | `/_next/static/media/1373ae793ca39934-s.p.ttf` | yes, `next/font/local` |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/basement/images/opengraph-image__172d9d6d.gif` | animated GIF | 1200×642 | 3.4 MB | `/images/opengraph-image.gif` | social preview loop of the 3D scene |
| `tools/tmp/basement/images/scan__a1351305.webp` | WebP | n/a | 258 KB | n/a | scan-line / transform artifact |
| `tools/tmp/basement/images/image__10358a7d` … `image__43513938` (6 files) | raster | n/a | 184–898 KB | Sanity CDN | featured project thumbnails (16:9) |
| (32 others) | raster | n/a | 1–200 KB | `https://cdn.sanity.io/images/9syto90m/production/…` | showcase, blog and supporting imagery via `/_next/image?…&q=75` |
| `tools/tmp/basement/images/favicon__3de02d31.ico` | ICO | 48×48 | 7.4 KB | `/favicon.ico` | favicon |

### SVGs & icons

- **Inline SVGs in the HTML:** wordmark (3 variants: nav `viewBox 0 0 107 15`, footer mobile `0 0 356 46`, footer desktop `0 0 1673 149`), 5-rect sound toggle (`0 0 22 15`), menu bars, right arrow (`0 0 20 20`, inlined 6×).
- **Standalone SVGs:** 32 client logos from Sanity's CDN (30 of them 134–165 × 17–88 px, ~2 KB; two complex illustrated marks at 19 KB and 31 KB).
- The build replaces all of these: icons with the shapes in Visual Language → Iconography, wordmarks with live text, client logos with fictional text wordmarks.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (not in dump) | MP3 | `/3d/audio/christmas-song-9ecee706.mp3`, seasonal override channel |
| (not in dump) | Web Audio buffers | ambience, music and SFX decoded at runtime into positional `PannerNode`s |
| (none on homepage) | video | no `<video>` on the homepage; case-study pages reference Mux playback IDs |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| WebGL office scene (11 GLB models, lightmaps, rain texture) | 2D canvas wireframe office | Behavior & State → Hero canvas scene: room box, floor grid, window, 3 desks, 3 monitors, godray polygon, 60 rain segments, orange basketball. Colors `--scene-grid`, `--line-30`, `--scene-edge`, `--scene-ray`, `--color-o` on `#000000`. |
| Spatial audio | Synthesized drone | Behavior → Sound toggle: sine 55 Hz + 82.5 Hz → lowpass 400 Hz → gain 0.04. |
| Nav wordmark SVG | Text `brand.wordmark` | Geist 600, 15px, line-height 1, tracking `-0.03em`, `--color-w1`. |
| Footer wordmark SVG | Text `brand.wordmark` | Geist 600, JS-fitted to the content width (≈180px at 1440), line-height 0.8, tracking `-0.04em`. |
| 32 client logos | Text wordmarks with fictional names (`clients.list`) in four rotating styles | Style by `i % 4`: **A** Geist 600, 15px, tracking `-0.02em`; **B** Geist Mono 400, 11px, uppercase, tracking `0.08em`; **C** Geist 600, 12px, uppercase, tracking `0.14em`; **D** Geist 400, 18px, lowercase, tracking `-0.04em`. All `--color-w1`. At ≤374 px every style caps at 11px. |
| Project 1 thumbnail (16:9) | `.media-art--1` | background `linear-gradient(160deg, #0B0B0B 0%, #1C1C1C 55%, #2E2E2E 100%)`; inline SVG `viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"`, `fill="none" stroke="#E6E6E6" stroke-opacity="0.35" stroke-width="0.5"`: four circles centred (80, 45) with r = 10, 20, 30, 40, plus a line from (0, 45) to (160, 45). |
| Project 2 thumbnail | `.media-art--2` | background `radial-gradient(120% 90% at 70% 30%, #3A3A3A 0%, #121212 55%, #000000 100%)`; SVG (same attributes): 13 horizontal lines at y = 6, 12, … 78, x from 20 to 140, and one rectangle `x=56 y=24 width=48 height=42`. |
| Project 3 thumbnail | `.media-art--3` | background `repeating-linear-gradient(90deg, #111111 0 8px, #1A1A1A 8px 16px)`; SVG: a rectangle `x=50 y=15 width=60 height=60` with `transform="rotate(12 80 45)"` and a second one `x=58 y=23 width=44 height=44` with `transform="rotate(-8 80 45)"`. |
| Project 4 thumbnail | `.media-art--4` | background `linear-gradient(0deg, #000000 0%, #2E2E2E 100%)`; SVG wireframe cube: front square `60,30 100,30 100,70 60,70`, back square offset by (+14, −10), four connecting lines. |
| Featured project photos (the rest) | not used | — |
| OG GIF, favicon | inline SVG favicon | `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23000000'/%3E%3Crect x='3' y='7' width='10' height='2' fill='%23E6E6E6'/%3E%3C/svg%3E">` |
| Dot and stripe textures (SVG/data-URL) | CSS gradients | `.with-dots` and `.with-diagonal-lines` recipes in Components → Client logo cell. |
| Route mask sprite (5120×320 data-URL SVG) | canvas pixel wipe | Behavior → Pixel wipe (32 px cells, 15 frames). |

The build MUST NOT hotlink or copy any asset from the original site (no Sanity CDN URLs, no `/3d/` paths, no logo SVG paths).

---

## Motion & Interaction

### Principles

- Near-silent at rest: no autoplay sound or video. Resting motion is limited to the canvas scene (slow drift, rain, bouncing ball) and, below 1024 px, the logo cross-fade.
- Color changes snap (`--dur-instant`); emphasis comes from a short flicker (`actionable-blink`, 300 ms) and a glow, not from movement.
- Default easing `--ease-std` (`cubic-bezier(0.4, 0, 0.2, 1)`); `linear` for stripes and stepped wipes; `--ease-cycle` (`cubic-bezier(0.4, 0, 0.6, 1)`) for the logo cross-fade.
- Durations: 0 ms (color), 60 ms (underline), 200 ms (arrow delay, menu fade), 300 ms (blink, hamburger, dialog, nav hide), 600 ms (reveals, logo fade), 750 ms (pixel wipe), 2 s (pulse), 6 s (stripe crawl).
- Movement distances are small: reveals 16 px, project arrow 24 px.

### Specific behaviors

- **Link hover/focus:** color → `--color-o` instantly; underline opacity 0 → 1 over 60 ms linear; `text-shadow: 0 0 30px rgba(230, 230, 230, 0.35)`; one 300 ms `actionable-blink`.
- **Project row hover:** media `subtle-pulse` (2 s, infinite); desktop arrow `translateX(24px) → 0` and opacity 0 → 1 over 300 ms `--ease-std` after a 200 ms delay.
- **Logo cell hover:** stripes layer opacity 0 → 1 over 300 ms; stripes crawl 120 px per 6 s.
- **Nav auto-hide:** `translateY(0) ↔ translateY(-100%)`, 300 ms `--ease-std`.
- **Menu toggle:** bars cross into an X over 300 ms; panel fades in over 200 ms.
- **Dialog:** backdrop opacity 0 → 1 over 300 ms; frame scales 0 → 1 over 300 ms.
- **Pixel wipe:** 15 stepped frames at 50 ms.
- **Canvas:** pointer parallax with 0.06 lerp per frame; idle sine drift ±0.25 units over ~42 s.
- **Cursor:** native cursor everywhere; `crosshair` over the canvas; `default` on the disabled dialog submit. No custom cursor.

### Reduced motion

The original has no `prefers-reduced-motion` handling (v1 gap). The build MUST add:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  html.js [data-reveal] { opacity: 1; animation: none; }
  .with-diagonal-lines { animation: none; }
  .project-row:hover .media-art { animation: none; }
}
```

JS (`reduce.matches`, re-checked on its `change` event): static single canvas frame without parallax; no pixel wipe (instant jump); no logo cycle timers; reveals added immediately; dialog/menu shown without keyframes; sound bars static.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Base (mobile) | none (0–767) | page pad 16, column gap 12 | 4 | Canvas 80svh in flow; nav = wordmark + sound + menu toggle; 6 cross-fading logo cells (3 cols); project rows stacked; capabilities 2×2; newsletter hidden |
| Tablet | `(min-width: 768px)` | 16 / 12 | 4 | Nav contact button appears |
| Desktop | `(min-width: 1024px)` | 16 / 12 | 12 | Canvas fixed 100svh, main starts at 100dvh; full nav; type steps up; 8×4 logo grid; project rows 7/3/2; capabilities beside eyebrow; footer fills viewport; newsletter visible |
| Ultra-wide | `(min-width: 1920px)` | 16 / 12, content capped at 1920 | 12 | `.t-h0` 98/88 px; layout centred |
| Narrow | `(max-width: 374px)` | 16 / 12 | 4 | Logo names capped at 11px |

Per section:

- **Nav:** <1024 links collapse into the menu; the menu panel covers the viewport below the 36 px bar.
- **Scene:** <1024 `position: relative; height: 80svh; margin-top: 36px`; ≥1024 `position: fixed; height: 100svh`.
- **Intro:** H1 spans 4 columns (<1024) / 10 columns (≥1024); subtitle 100 % / 60 %.
- **Clients:** 6 cycling cells in 3 columns (<1024); 32 cells in 8 columns (≥1024).
- **Work:** <1024 media then body, sticky offset 6.7rem; ≥1024 three columns, sticky offset 9.2rem; the desktop title column is hidden below 1024 and the mobile title shown.
- **Capabilities:** 2 columns (<1024); 4 cards across columns 5–12 (≥1024).
- **Contact:** e-mail under the eyebrow (<1024); beside it in columns 5–12 (≥1024).
- **Footer:** <1024 stacks nav → meta (newsletter hidden), auto height; ≥1024 nav | newsletter | meta along the bottom edge, height `calc(100dvh - 3.25rem)`.
- **320 px rule:** at 320×568 nothing may overflow horizontally: `body { overflow-x: clip; }` is a safety net only; the real guarantees are `minmax(0, 1fr)` columns, `overflow-wrap: anywhere` on the e-mail, `white-space: nowrap` + `text-overflow: ellipsis` on chips, the JS-fitted wordmark, and the dialog width `calc(100vw - 32px)`. The H1 at 46 px must wrap within 288 px of content width (longest word in `intro.title` ≤ 9 characters).
- **Touch:** hover effects are inside `@media (hover: hover)`. On touch, project arrows on desktop-width tablets are shown at rest (`@media (hover: none) and (min-width: 1024px) { .project-link .icon-arrow { opacity: 1; transform: none; } }`); logo stripes appear on `:active` and `:focus-within`; the canvas has no parallax; the menu and dialog close on backdrop tap.

---

## Content & Voice

- **Tone:** confident, technical, self-aware; it jokes about itself and its industry, and an occasional mild profanity is in character but the build copy stays clean.
- **Sentence length:** short to medium; active voice; first person plural ("we").
- **Capitalization:** sentence case for the H1 and body; Title Case for section headings and capability titles; all caps only inside the retro dialog.
- **Punctuation:** ampersands are welcome in titles; straight apostrophes are not used (curly `’`); no em dashes in display copy; counts written as `(25)`.
- **CTA vocabulary:** plain and short (get in touch, contact, close, send); the dialog speaks like a terminal (`>` prompts, underscores as cursors); key hints in brackets, as in `Close [ESC]`.
- **Social proof:** client names in a grid; award lists live in structured data, not on the page.

### Copy deck for the build

All strings are original. Client, project and person names are fictional. The studio name appears only as the plain-text wordmark.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `skip.label` | `.skip-link` | Skip to content | 15 |
| `brand.wordmark` | `.wordmark-sm`, `.footer-wordmark` | basement.studio | 15 |
| `nav.home` | nav, menu, footer | Home | 4 |
| `nav.services` | nav, menu, footer | Services | 8 |
| `nav.work` | nav, menu, footer | Work | 4 |
| `nav.people` | nav, menu, footer | People | 6 |
| `nav.journal` | nav, menu, footer | Journal | 7 |
| `nav.lab` | nav, menu, footer | Lab | 3 |
| `nav.contact` | `.nav-contact`, menu | Get in Touch | 12 |
| `nav.menu` | `.menu-label` | Menu | 4 |
| `scene.hint` | `.canvas-hint` | MOVE THE POINTER TO LOOK AROUND | 31 |
| `scene.close` | `.canvas-close` | Close [ESC] | 11 |
| `intro.title` | `#intro h1` | We build brands and websites that look sharp, load fast and refuse to be boring. | 80 |
| `intro.sub` | `.intro-sub` | An independent team of designers and engineers shipping identities, product sites and launches for companies that move fast. | 124 |
| `clients.eyebrow` | `#clients h2` | In Good Company | 15 |
| `clients.list` | `.logo-name` ×32 | Northwind, Halcyon, Parallax Labs, Quarry, Lumenfield, Ostra, Kilnworks, Vantage Nine, Driftwood AI, Sablecore, Meridian, Fathom, Copperline, Nullpoint, Tessera, Wavelet, Brightyard, Orbitry, Palisade, Ferro, Glasshouse, Junction, Monolith Co., Pinecrest, Riverstone, Signalbox, Tundra, Umbra, Verdant, Waypoint, Yarrow, Zephyr | 3–13 each |
| `work.title` | `#work-title` | Selected Work | 13 |
| `work.count` | `.projects-head .count` | (04) | 4 |
| `work.1.title` | row 1 | Nimbus Summit | 13 |
| `work.1.meta` | row 1 | Event platform · Identity · 2025 | 32 |
| `work.1.desc` | row 1 | A conference home that handled schedules, streams and a ticket rush without blinking. | 85 |
| `work.1.alt` | `.media-art--1` | Concentric rings over a dark gradient | 37 |
| `work.2.title` | row 2 | Lowlight | 8 |
| `work.2.meta` | row 2 | Brand system · Product site · 2025 | 34 |
| `work.2.desc` | row 2 | Quiet identity and storefront for a screen that is easy on the eyes after dark. | 79 |
| `work.2.alt` | `.media-art--2` | Horizontal lines behind a framed rectangle | 42 |
| `work.3.title` | row 3 | Kid Static | 10 |
| `work.3.meta` | row 3 | Commerce · Art direction · 2024 | 31 |
| `work.3.desc` | row 3 | A drop-based shop for a loud fashion label, built to survive launch-day traffic. | 80 |
| `work.3.alt` | `.media-art--3` | Two tilted squares on vertical stripes | 38 |
| `work.4.title` | row 4 | Shop Loudhouse | 14 |
| `work.4.meta` | row 4 | Storefront · Performance · 2024 | 31 |
| `work.4.desc` | row 4 | Merch checkout tuned for the minute a video goes live and a million fans arrive. | 80 |
| `work.4.alt` | `.media-art--4` | Wireframe cube on a dark fade | 29 |
| `cap.eyebrow` | `#cap-title` | What We Do | 10 |
| `cap.1.title` | card 1 | Web & Product | 13 |
| `cap.1.body` | card 1 | Marketing sites and product surfaces, designed and engineered by the same people. | 81 |
| `cap.1.tags` | card 1 chips | Next.js · Headless CMS · Design Systems · Performance | 4 chips |
| `cap.2.title` | card 2 | Brand Identity | 14 |
| `cap.2.body` | card 2 | Identities that stretch from a favicon to a billboard without losing their nerve. | 81 |
| `cap.2.tags` | card 2 chips | Strategy · Art Direction · Motion | 3 chips |
| `cap.3.title` | card 3 | Physical Experiences | 20 |
| `cap.3.body` | card 3 | Installations, stages and pop-ups where the screen spills into the room. | 72 |
| `cap.3.tags` | card 3 chips | Installations · Events | 2 chips |
| `cap.4.title` | card 4 | Launch Campaigns | 16 |
| `cap.4.body` | card 4 | Drops, teasers and launch-week sites that turn attention into numbers. | 70 |
| `cap.4.tags` | card 4 chips | Campaigns · Landing Pages · Analytics | 3 chips |
| `contact.eyebrow` | `#contact-title` | Say Hello | 9 |
| `contact.email` | `.contact-email` | hello@studio.example | 20 |
| `contact.form` | `.contact-open` | Prefer a form? Open the terminal | 32 |
| `footer.count.work` | footer sup | (25) | 4 |
| `footer.count.journal` | footer sup | (28) | 4 |
| `footer.news.blurb` | newsletter label | One short e-mail whenever we ship something worth your time. No filler, leave whenever you like. | 96 |
| `footer.news.placeholder` | `#nl-email` | your@email.example | 18 |
| `footer.news.cta` | newsletter submit | Count Me In | 11 |
| `footer.news.ok` | `.newsletter-status` | You are on the list. Talk soon. | 31 |
| `footer.news.err` | `.newsletter-status` | That address looks off. Try again. | 34 |
| `footer.social.x` | social row | X | 1 |
| `footer.social.instagram` | social row | Instagram | 9 |
| `footer.social.github` | social row | GitHub | 6 |
| `footer.social.linkedin` | social row | LinkedIn | 8 |
| `footer.legal` | `.copyright` | © 2026 basement.studio · sample build for study | 47 |
| `dialog.title` | `.dialog-legend` | CONTACT.EXE | 11 |
| `dialog.close` | `.dialog-close` | [X] CLOSE | 9 |
| `dialog.name` | label | NAME: | 5 |
| `dialog.company` | label | COMPANY: | 8 |
| `dialog.email` | label | EMAIL:* | 7 |
| `dialog.message` | label | MESSAGE:* | 9 |
| `dialog.idle` | `.dialog-status` | > READY_ | 8 |
| `dialog.sending` | `.dialog-status` | > SENDING... | 12 |
| `dialog.sent` | `.dialog-status` | > RECEIVED. TALK SOON. | 22 |
| `dialog.submit` | `.dialog-submit` | TRANSMIT >> | 11 |
| `dialog.err.email` | `.dialog-error` | CHECK EMAIL | 11 |
| `dialog.err.message` | `.dialog-error` | 10+ CHARACTERS | 14 |
| `meta.title` | `<title>` | basement.studio — sample build | 30 |
| `meta.description` | meta description | A study of a dark, grid-driven studio homepage rebuilt with original copy and generated art. | 92 |

Social and route links use `href="#footer"` or in-page anchors; no external URLs.

---

## Information Architecture

| Route (original) | Purpose | In the sample |
| --- | --- | --- |
| `/` | homepage (this spec) | the page itself |
| `/services` | capabilities overview | `#capabilities` anchor |
| `/showcase` | case-study index (25 entries), filter by category query | `#work` anchor |
| `/showcase/[slug]` | case study with hero, copy, Mux video | `#work` anchor (project links) |
| `/people` | team grid | `#footer` anchor |
| `/blog` | post list (28 entries) | `#footer` anchor (labelled Journal) |
| `/lab` | experiments | `#clients` anchor |
| `/contact` (implied by a server action) | contact form | the retro dialog |
| `/not-found` | 404 | not built |

Primary nav links (`data-wipe`) play the pixel wipe and jump to their anchor; footer and menu links jump without the wipe (menu links close the menu first). All `href`s are in-page; nothing navigates away.

---

## Accessibility

- **Color contrast:** every pairing is listed with its computed ratio in Visual Language → Color. All text meets AA: the lowest pairing in use is `#757575` on `#000000` at 4.56:1 (eyebrows at 20–24 px and 12–13 px labels). Light text never sits on orange (2.67:1).
- **Focus indicators:** `:focus-visible { outline: 1px solid #FF4D00; outline-offset: 2px; }` globally; `.actionable` adds the orange color, underline and glow; logo cells and project media use `outline-offset: -1px` so the ring sits inside the hairline; dialog controls use `outline: 1px dashed #FF4D00; outline-offset: 3px`. The original's project links neutralized the ring offset (`focus-visible:!ring-offset-0`) and had no visible ring on several controls; the build always shows one.
- **Keyboard:** tab order = skip link → wordmark → six nav links → sound toggle → contact button → (menu toggle below 1024) → canvas explore button → intro → logo links (32) → project links (media, title per row) → capability links → e-mail → form opener → footer links → newsletter field → submit → socials. Escape closes, in priority, the dialog, then the menu, then explore mode. The menu and dialog trap focus and return it to their opener on close.
- **Skip link:** present (the original had none), targets `<main id="main" tabindex="-1">`.
- **Landmarks:** `<nav aria-label="Primary">`, `<main id="main">`, `<nav aria-label="Footer">` inside `<footer>`. Each `<section>` has `aria-labelledby` pointing at its heading. Heading order: one `h1` (intro), `h2` per section (eyebrows and the work title), `h3` for project titles and capability titles.
- **Motion:** full reduced-motion handling (Motion & Interaction → Reduced motion); the original had none.
- **Alt text:** `.media-art` divs carry `role="img"` and `aria-label` from `work.N.alt`; the canvas, wordmark-in-footer, textures and icons are `aria-hidden="true"`; logo links have their name as text plus `title`. The sound button has a state-dependent `aria-label` and `aria-pressed`.
- **Forms:** every input has a `<label>`; errors are linked with `aria-describedby` and set `aria-invalid`; status lines are `role="status" aria-live="polite"`; the disabled dialog submit is a real `disabled` button and the hint `dialog.idle` explains readiness.
- **Hit areas:** nav controls are at least 32×32 px; menu links are 36 px tall.
- **Where the original falls short and what the build does:** no skip link → added; no reduced-motion rules → added; decorative 3D canvas with no label → `aria-hidden` plus a labelled explore button; low-contrast field text (`#757575` on `#1A1A1A`, 3.78:1) → `--color-w2` (9.98:1).

---

## Build Specification

### Files

- `showcase/html/basement/index.html` — links `../../css/basement/style.css` and `../../js/basement/script.js` (two levels up, exactly).
- `showcase/css/basement/style.css` — order: tokens (`:root` block verbatim) → reset → type utilities → `.grid-layout` → components (`.actionable`, nav, menu, scene, logo cell, project row, capability card, chip, newsletter, dialog, footer wordmark) → sections in DOM order → utilities (`.with-dots`, `.with-diagonal-lines`, `.visually-hidden`) → `@keyframes` → media queries (768, 1024, 1920, max 374, hover, hover none) → reduced motion.
- `showcase/js/basement/script.js` — one IIFE, `'use strict'`, no modules, no libraries.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>basement.studio — sample build</title>
  <meta name="description" content="A study of a dark, grid-driven studio homepage rebuilt with original copy and generated art.">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23000000'/%3E%3Crect x='3' y='7' width='10' height='2' fill='%23E6E6E6'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400&family=VT323&display=swap">
  <link rel="stylesheet" href="../../css/basement/style.css">
</head>
```

The script tag goes at the end of `<body>` with `defer` (see DOM skeleton). No other `<script>` tags.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at least one `<section>` or `<main>`; at least 3 colors in the CSS; at least one `@media` query; at least one `@keyframes`; at least one font reference; `node --check` passes; HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error` outside a `catch` block; links use `../../css/basement/style.css` and `../../js/basement/script.js`.

### Build order

1. Write `index.html` from the Head block and the DOM skeleton, filling every text node from the Copy deck (32 logo `<li>`s and 4 project rows written out in full).
2. Paste the `:root` token block, then the reset and the type utilities (`.t-h0` … `.t-p`) with their 1024/1920 steps.
3. Build `.grid-layout` (4 → 12 columns at 1024) and the section placements from Page Blueprint, mobile first.
4. Style the fixed nav (36 px, hairline, grid placement, link spread) and the mobile menu panel.
5. Style the scene container (80svh relative → 100svh fixed) and `.layout-container` (black sheet, `margin-top: 100dvh` at ≥1024).
6. Build `.actionable` with its states and the `actionable-blink` keyframes; apply it everywhere the blueprint says.
7. Build the logo grid (cells, hairlines, `.with-dots`, `.with-diagonal-lines`, hover), then the four text-wordmark styles.
8. Build the work section: sticky heading, sticky rows with inline `z-index`, media art recipes, arrow hover.
9. Build capabilities, chips, contact line, footer (wordmark, nav with counts, newsletter, meta) and the dialog markup/styles.
10. Add all `@keyframes`, the hover/touch media queries and the reduced-motion block.
11. Write `script.js`: bootstrap, nav auto-hide, menu, section tracking, reveals.
12. Add the canvas scene (projection, world, intro, parallax, pause rules, reduced-motion static frame).
13. Add the dialog, newsletter, sound toggle, mobile logo cycle, pixel wipe and wordmark fit.
14. Check 320, 375, 768, 1024, 1440 and 1920 widths, keyboard-only use, and reduced motion against the Acceptance Criteria.

### Do not

- Do not copy text, logos, client logos, images, 3D models, audio or code from the original site; do not use real client, project or person names (the previous sample build listed the original's real clients and projects).
- Do not load GSAP, Lenis, Three.js or any other library, from any CDN.
- Do not add a full-screen boot/preloader. The DOS-style loader belongs to an easter-egg screen, not to the homepage load.
- Do not center the intro H1, section headings or the e-mail line; everything is left-aligned to the grid except logo names inside their cells and the desktop project titles (right-aligned in columns 11–12).
- Do not color section eyebrows orange; eyebrows are `--color-g1` `#757575`. Orange appears only on hover/focus, the dialog and the canvas ball/godray.
- Do not use any border-radius, box-shadow (except the dialog glow) or gradient on page surfaces.
- Do not set body text below weight 600 or change Geist to another sans.
- Do not put labels, tags, numbers or captions on the canvas at rest (the previous build drew a caption tag in the corner).
- Do not use the real studio e-mail address or a `mailto:` to a real domain; use `hello@studio.example`.
- Do not make the nav transparent; it is opaque `#000000` with a 1 px `rgba(230, 230, 230, 0.1)` bottom hairline.
- Do not scroll-jack or pin with JS; the project stack is `position: sticky` only.
- Do not play the pixel wipe on first load or under reduced motion.
- Do not use `outline: none` without the specified replacement focus style.
- Do not let anything overflow horizontally at 320 px.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` computes `background-color: rgb(0, 0, 0)` and `color: rgb(230, 230, 230)`; the font family of `#intro h1` resolves to Geist.
- [ ] At 1440×900, `#intro h1` computes `font-size: 87px`, `line-height: 78px`, `font-weight: 600`, `letter-spacing: -3.48px`, `text-align: left`, and its left edge is at x = 16 px.
- [ ] At 1920×1080, `#intro h1` computes `font-size: 98px` and `line-height: 88px`.
- [ ] At 375×812, `#intro h1` computes `font-size: 46px`; `.t-p` elements compute `12px` / `16px`, weight 600.
- [ ] `#work-title` computes 76 px / 68 px at 1440 and color `rgb(196, 196, 196)`.
- [ ] Every `.eyebrow` computes color `rgb(117, 117, 117)` (never orange).
- [ ] No element in the page computes a non-zero `border-radius` (check `input`, `button`, `.chip`, `.dialog-screen`).
- [ ] `.site-nav` is 36 px tall, background `rgb(0, 0, 0)`, with a 1 px bottom line of `rgba(230, 230, 230, 0.1)`.
- [ ] Hovering a nav link turns it `rgb(255, 77, 0)` immediately, shows a 1 px underline and a text glow, and plays one 300 ms flicker.
- [ ] Logo cells at 1440 are 176 × 96 px (±1) with 1 px `rgba(230, 230, 230, 0.2)` lines; hovering one reveals moving diagonal stripes.
- [ ] `.chip` computes background `rgb(46, 46, 46)`, padding-left/right 4 px, text `rgb(230, 230, 230)`.
- [ ] The open dialog shows a 1 px `#FF4D00` frame with `box-shadow: rgba(255, 140, 0, 0.15) 0px 0px 5px 0px`, uppercase VT323 text in `#FF4D00`, on a backdrop of `rgba(0, 0, 0, 0.9)`.
- [ ] The canvas shows a wireframe room with floor grid, window with rain, three desks with monitors, a faint orange light shaft and an orange bouncing ball; no text is drawn on it.

### Structure

- [ ] `index.html` links `../../css/basement/style.css` and `../../js/basement/script.js` and loads exactly one Google Fonts stylesheet with Geist, Geist Mono and VT323; there are no other external scripts.
- [ ] The DOM order is `.skip-link`, `#site-nav`, `#menu`, `#scene`, `main#main` (`#intro`, `#clients`, `#work`, `#capabilities`, `#contact`), `footer#footer`, dialog, `#pixel-wipe`.
- [ ] `#clients .logo-grid` contains 32 `li.logo-cell` in the HTML source, all with fictional names from `clients.list`.
- [ ] `#work` contains four `article.project-row` with inline `z-index` 1, 2, 3, 4 and `position: sticky`.
- [ ] At ≥1024, each project row places media in columns 1–7 (816 px wide at 1440), body in 8–10, title in 11–12 (right-aligned).
- [ ] There is exactly one `h1`; every `section` has `aria-labelledby` pointing to an existing heading.
- [ ] No string from the original's copy appears except the studio wordmark and the `Close [ESC]` key hint.
- [ ] The CSS starts with the `:root` block from Design Tokens, and every hex value in it is uppercase.

### Behavior

- [ ] At ≥1024, `#scene` is `position: fixed` and `main .layout-container` starts at `margin-top: 100dvh`; scrolling moves the black sheet over the still canvas.
- [ ] Scrolling down more than 4 px past 100 px hides the nav (`transform: matrix(1, 0, 0, 1, 0, -36)`); scrolling up shows it again.
- [ ] While scrolling through `#work`, each row sticks at 147.2 px from the top (≥1024) under the sticky heading and the next row covers it.
- [ ] Clicking a primary nav link plays a stepped black pixel wipe lasting about 750 ms, then lands on the target section; it never plays on page load.
- [ ] Clicking `.nav-contact` opens the dialog with focus on the name field; Tab cycles only inside the dialog; Escape closes it and focus returns to `.nav-contact`.
- [ ] The dialog submit is disabled until both e-mail and message have content; submitting an invalid e-mail shows `CHECK EMAIL` and sets `aria-invalid="true"`.
- [ ] The sound toggle flips `aria-pressed` and `aria-label` and animates its bars when on; nothing plays before the first click.
- [ ] Moving the mouse over the canvas shifts the camera smoothly; the scene stops drawing when the canvas is off screen or the tab is hidden.

### Responsive

- [ ] At 320×568 the document has no horizontal scroll (`document.documentElement.scrollWidth === 320`), including with the dialog and menu open.
- [ ] At 375×812, `#scene` is 80 % of the viewport height, in flow below the 36 px nav, and scrolls away with the page.
- [ ] At 375×812, the client grid shows 6 cells in 3 columns and each cell cross-fades to a new name about every 2.7 s.
- [ ] At 375×812, the menu toggle opens a full-height black panel with six 35 px links; the bars cross into an X; Escape closes it.
- [ ] At 768, `.nav-contact` is visible; at 767 it is hidden.
- [ ] At 1440×900 the footer is `calc(100dvh - 52px)` tall and the fitted wordmark spans the full content width (1408 px ±4) without overflow.
- [ ] On a touch device (hover: none), links do not stay orange after a tap, and project arrows are visible at rest at ≥1024.

### Accessibility

- [ ] The skip link becomes visible on first Tab and moves focus to `#main`.
- [ ] Every interactive element shows a visible focus style; nav links show the orange color plus a `1px solid #FF4D00` outline.
- [ ] With `prefers-reduced-motion: reduce`, the canvas draws a single static frame, no stripes move, no wipe plays, reveals are visible immediately and the logo cycle is stopped.
- [ ] All text/background pairs in use meet at least 4.5:1 (lowest: `#757575` on `#000000`, 4.56:1).
- [ ] The canvas, footer wordmark and textures are `aria-hidden="true"`; each `.media-art` has `role="img"` and an `aria-label`.
- [ ] With JavaScript disabled, all sections and the nav links are visible and readable, and no content stays at `opacity: 0`.

---

## Sources

- Homepage — https://basement.studio (via the v1 dump; not re-opened for v2, network to the original is blocked)
- Open Graph image — https://basement.studio/images/opengraph-image.gif
- Sanity CDN (assets) — https://cdn.sanity.io/images/9syto90m/production/…
- Sanity API — https://9syto90m.api.sanity.io
- Vercel analytics — https://basement.studio/_vercel/insights/script.js
- Vercel speed insights — https://basement.studio/_vercel/speed-insights/script.js
- Case studies referenced in v1 — https://basement.studio/showcase (four `/showcase/[slug]` pages)
- Social profiles referenced in v1 — x.com, instagram.com, github.com, linkedin.com (`basementstudio` handles)
- Dump: `tools/tmp/basement/` (HTML, `css/2168ec5ca668f6f8.css`, JS chunks, fonts, images, `playwright/svgs/`)
- Repository files used for v2: `websites/basement/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/basement/index.html`, `showcase/css/basement/style.css`, `showcase/js/basement/script.js` (previous sample build, read only to find drift), `basement-hero.jpeg` (a screenshot of the previous sample build — it carries that build's canvas caption — so it was used only to spot drift, not as evidence about the original).

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: v2 template structure; complete token block; stepped type scale with resolved px; Page Blueprint and DOM skeleton; component state tables; 2D-canvas stand-in for the WebGL office; pixel-wipe stand-in for the route mask; original copy deck with fictional clients and projects; recomputed contrast ratios (v1's were wrong); resolved the nav background and glow color contradictions; build rules targeting drift in the previous sample (CDN libraries, preloader, real names, orange eyebrows, canvas caption).
- 2026-06-19 — Initial draft by sub-agent. Source: `tools/tmp/basement/`.
