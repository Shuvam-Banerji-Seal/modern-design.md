# Monks (media.monks.com) — design.md

> A structured design specification of **https://media.monks.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/media-monks/` (gitignored; canonical capture under `playwright/`)
> **Build target:** `showcase/html/media-monks/index.html`, `showcase/css/media-monks/style.css`, `showcase/js/media-monks/script.js`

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

media.monks.com is the global homepage of Monks, a large creative, media and technology agency, built as a long-scroll Drupal 10 site with a custom flat-CSS design system and small vanilla ES modules keyed on `data-component` attributes. It sells services to marketing leaders by stacking full-bleed "editorial spreads": a giant extended-sans headline, filterable work tiles, a leadership quote inside a circular video mask, discipline blocks, articles, a dark contact band and a multi-step newsletter form. The palette is a paired tone that flips per section — warm ink `#2D2D2D` on warm bone `#EAE8E4`, or bone on warm near-black `#191715` — with a cobalt `#2861C5` reserved for focus rings and small UI accents. Type pairs a neutral grotesk (Helvetica Now 400/500) with a heavy extended display cut (Helvetica Now Extended 800), plus an editorial serif and a handwritten accent. Motion is restrained but constant: per-word text reveals, a hide-on-scroll navigation, Lottie illustrations and a brand mark that flies in on a curved path and fills.

**Category:** Marketing (agency)
**Primary surface observed:** Homepage (`/`) only, from the Playwright-rendered DOM (`playwright/homepage.html`, 3,584 lines) and full-page capture.
**Tone:** confident, direct, editorial, slightly playful in accents (handwritten line), sparse chrome.
**Framework detected (if any):** Drupal 10.6.9 (custom `monks` theme), jQuery 3.7.1 (core only), dotLottie web 0.40.2, 70 hashed vanilla ES modules; no React/Vue, no GSAP, no WebGL in use.

### Signature traits (must survive any rebuild)

1. Paired-tone sections: every section sets `--themed-background` / `--themed-foreground` to either bone `#EAE8E4` / ink `#2D2D2D` (light) or `#191715` / `#EAE8E4` (dark); components only ever read those two variables.
2. Giant left-aligned extended display headlines (`.fs-display-l`, Archivo at `font-stretch: 125%`, weight 800) at 72px / line-height 1.05 at 1440px, tracking 0.
3. A small label (`.component-label`, 500, `--fs-label`) with a dot marker paired with each section title (`o17-header-content` pattern), sentence case everywhere.
4. Pill and circle geometry: 100px-radius pills for CTAs and filter chips, 50 % circles for icon buttons, the circular video mask and the progress button; 20px-radius media panels.
5. Per-word text reveal: words rise from `translateY(100px)` with `opacity 0 → 1` over 600ms on `--ease-out-expo` `cubic-bezier(.2, 0, 0, 1)` when they enter the viewport.
6. A fixed top navigation with a hairline bottom border that hides on scroll-down, returns on scroll-up and inverts (`.is-negative`) over dark sections.
7. A hero brand mark that enters from the top-right on a curved path (`translate(150%, -100%) rotate(-5deg) scale(0.3)` → neutral) and switches from outline to filled.
8. The triple focus ring: 3px white, then 3px cobalt `#2861C5`, then 3px of the section background (box-shadow stack 3 / 6 / 9px), on every focusable element.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (CSS gradients, inline SVG shapes and 2D canvas loops).
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, Lottie files or code. Those are replaced as described in
  "Assets → Substitution plan for the build". No analytics, cookie
  banner, reCAPTCHA or tag manager.

---

## Visual Language

### Color

The original exposes two semantic custom properties per component instance (`--themed-foreground`, `--themed-background`); everything else is a fixed set of values. The build keeps those two names and adds role aliases.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` → `--color-bone` | `#EAE8E4` | Default page and light-section surface |
| Background (elevated) | `--bg-elevated` → `--color-white` | `#FFFFFF` | Form fields, progress-button face, chip hover |
| Background (subtle) | `--bg-subtle` | `#D9D6D0` | (spec) tile placeholders, skeleton fills on light |
| Background (dark) | `--bg-dark` → `--color-night` | `#191715` | Dark sections (quote, contact), language band |
| Background (ink) | `--bg-ink` → `--color-ink` | `#2D2D2D` | Footer, deep-dive mask, video controls, `theme-color` |
| Text (primary) | `--text-primary` → `--color-ink` | `#2D2D2D` | Body and headings on light |
| Text (primary, inverse) | `--text-inverse` → `--color-bone` | `#EAE8E4` | Text on `#191715` / `#2D2D2D` |
| Text (secondary) | `--text-secondary` | `#68655F` | Meta labels, sub-labels on light |
| Text (secondary, inverse) | `--text-secondary-inverse` | `#A8A49C` | (spec) meta labels on dark |
| Text (faded, inverse) | `--text-faded-inverse` | `rgba(234, 232, 228, 0.5)` | Video timecodes (observed `hsla(40, 12%, 91%, 0.5)`) |
| Accent | `--accent` → `--color-cobalt` | `#2861C5` | Focus ring middle band, active step dot, small UI accents |
| Accent (hover) | `--accent-hover` | `#1F4FA6` | (spec) cobalt pressed state |
| Error | `--color-error` | `#B81C21` | Input error border and message on light |
| Error (inverse) | `--color-error-inverse` | `#E5534F` | (spec) error message on dark |
| Black | `--color-black` | `#000000` | Video letterbox bars only |
| Border | `--border` | `rgba(45, 45, 45, 0.25)` | Hairlines, card and chip outlines on light |
| Border (strong) | `--border-strong` | `rgba(45, 45, 45, 0.75)` | Chip border on hover |
| Border (inverse) | `--border-inverse` | `rgba(234, 232, 228, 0.25)` | (spec, mirrors `--border`) hairlines on dark |
| Progress knob idle | `--knob-idle` | `rgba(255, 255, 255, 0.2)` | Progress-button hover fill (observed `hsla(0, 0%, 100%, 0.2)`) |

Theme classes (build): `.theme-light` sets `--themed-background: var(--color-bone); --themed-foreground: var(--color-ink);`; `.theme-dark` sets `--themed-background: var(--color-night); --themed-foreground: var(--color-bone);`; `.theme-ink` sets `--themed-background: var(--color-ink); --themed-foreground: var(--color-bone);`. Every section uses `background: var(--themed-background); color: var(--themed-foreground);`.

- **Usage ratios** (whole homepage at 1440 wide): bone 60 %, `#191715` 22 %, `#2D2D2D` 8 % (footer), ink text 6 %, imagery 3 %, cobalt < 0.5 %, red only on error.
- **Pairings** (WCAG contrast, computed):
  - `#2D2D2D` on `#EAE8E4` — 11.25 (v1 said ~10.4; recomputed)
  - `#EAE8E4` on `#191715` — 14.61
  - `#EAE8E4` on `#2D2D2D` — 11.25
  - `#68655F` on `#EAE8E4` — 4.75 (AA normal text; v1 said ~5.4; recomputed)
  - `#68655F` on `#FFFFFF` — 5.81
  - `#2D2D2D` on `#FFFFFF` — 13.77
  - `#2D2D2D` on `#D9D6D0` — 9.50
  - `#A8A49C` on `#191715` — 7.20
  - `#A8A49C` on `#2D2D2D` — 5.55
  - `#B81C21` on `#EAE8E4` — 5.32; on `#FFFFFF` — 6.51
  - `#E5534F` on `#191715` — 4.84
  - `#2861C5` on `#EAE8E4` — 4.76 (used as a ring, not text)
  - `#2861C5` on `#191715` — 3.07 (ring only; ≥ 3:1 non-text)
  - `#FFFFFF` on `#2861C5` — 5.82 (active step dot label, if any)
- **Theme switching:** no global dark mode. Sections are authored light or dark. The navigation reads the theme under it: JS adds `.is-negative` to `#site-nav` while the element under its bottom edge (y = nav height) is `.theme-dark` or `.theme-ink` (see Behavior → Navigation).

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display L (`.fs-display-l`, hero h1) | `var(--font-display)`, `font-stretch: 125%` | 800 | `var(--fs-display-l)` (piecewise, see below) | 1.05 | `0` |
| Display M (`.fs-display-m`, section h2) | `var(--font-display)`, `font-stretch: 125%` | 800 | `var(--fs-display-m)` (piecewise, see below) | 1.05 | `0` |
| Display S (`.fs-display-s`, quote, card titles) | `var(--font-sans)` | 500 | `var(--fs-display-s)` = `clamp(28px, 3vw, 48px)` | 1.2 | `0` |
| Body L (`.fs-body-l`) | `var(--font-sans)` | 400 | `var(--fs-body-l)` = `clamp(18px, 1.4vw, 22px)` | 1.3 | `0` |
| Body M (`.fs-body-m`, default body) | `var(--font-sans)` | 400 | `var(--fs-body-m)` = `clamp(14px, calc(13.33333px + 0.13889vw), 16px)` | 1.3 | `0` |
| Label (`.fs-label`) | `var(--font-sans)` | 500 | `var(--fs-label)` = `clamp(12px, calc(11.33333px + 0.13889vw), 14px)` | 1.2 | `0.05rem` (0.5px) |
| Button | `var(--font-sans)` | 500 | `var(--fs-button)` = `16px` | 1 | `0` |
| Serif subtext (`.font-serif`) | `var(--font-serif)` | 400 | `var(--fs-body-l)` | 1.3 | `0` |
| Handwritten (`.font-handwritten`) | `var(--font-hand)` | 400 | `var(--fs-hand)` = `clamp(22px, 2vw, 32px)` (spec) | 1.2 | `0` |
| Wordmark | `var(--font-display)`, `font-stretch: 125%` | 800 | `var(--fs-logo)` = `28px` (spec) | 1 | `0` |

Piecewise display sizes (observed formulas from `main__7c11b9b6.css`; the build MUST reproduce them with the media queries in Design Tokens):

| Token | < 1200px | ≥ 1200px | ≥ 1440px | ≥ 1920px |
| --- | --- | --- | --- | --- |
| `--fs-display-l` | `45px` | `max(45px, calc(-90px + 11.25vw))` | `max(72px, calc(-12px + 5.83333vw))` | `100px` |
| `--fs-display-m` | `36px` | `max(36px, calc(-72px + 9vw))` | `max(57.6px, calc(-9.6px + 4.66667vw))` | `80px` |

Resolved px values:

| Token | 375 | 768 | 1280 | 1440 | 1920 |
| --- | --- | --- | --- | --- | --- |
| `--fs-display-l` | 45 | 45 | 54 | 72 | 100 |
| `--fs-display-m` | 36 | 36 | 43.2 | 57.6 | 80 |
| `--fs-display-s` | 28 | 28 | 38.4 | 43.2 | 48 |
| `--fs-body-l` | 18 | 18 | 18 | 20.16 | 22 |
| `--fs-body-m` | 14 | 14.40 | 15.11 | 15.33 | 16 |
| `--fs-label` | 12 | 12.40 | 13.11 | 13.33 | 14 |
| `--fs-hand` | 22 | 22 | 25.6 | 28.8 | 32 |

Contradiction resolved: v1 gave Display M as `clamp(40px, 5vw, 80px)`, which would be *larger* than Display L between 1200 and 1440px (64px vs 54px at 1280). The build keeps v1's 80px ceiling but scales Display M at 0.8 × Display L at every width (spec).

- **text-transform:** none anywhere (sentence case). No uppercase labels.
- **Letter-spacing:** only `0` and `0.05rem` exist in the original (observed); never negative.
- **font-feature-settings:** the serif accent carries `"salt" 0, "ss01" 0, "ss02" 0` (observed on Morian Trial); the build sets `font-feature-settings: normal` on the substitute. Numbers in the video timecode use `font-variant-numeric: tabular-nums` (spec).
- **text-wrap:** `balance` on all display headings; `pretty` on body.
- **Split markup:** headings and opted-in paragraphs (`[data-split="words"]`, observed attribute) are split by JS into `span.word` (`display: inline-block`) inside `span.word-mask` (`display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.08em;`). Without JS the text stays plain and visible.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Helvetica Now (400, 500; self-hosted, licensed) | Archivo (width 100) | 400, 500 | `"Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif` | Neo-grotesque with Helvetica-like proportions, closed apertures and flat terminals; similar x-height (~0.52 em) |
| Helvetica Now Extended (800) | Archivo (width 125) | 800 | same stack | Same superfamily has a true width axis up to 125 %, giving the wide, heavy display cut without a second family |
| Morian Trial (serif accent, 400 + italic) | Instrument Serif | 400, 400 italic | `"Instrument Serif", Georgia, "Times New Roman", serif` | Condensed editorial serif with sharp contrast; reads as an accent at body-L size |
| Caveat (handwritten) | Caveat | 400 | `"Caveat", "Segoe Print", cursive` | Same family, on Google Fonts |
| Roboto (OneTrust banner only) | — | — | — | Not part of the brand; the build has no cookie banner |

Exact `<link>` (the build MUST use this URL and no other font source):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&family=Caveat:wght@400&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
```

Display text uses `font-family: var(--font-display); font-stretch: 125%; font-weight: 800;`. Do not use `font-variation-settings` for width; `font-stretch` maps to the `wdth` axis.

### Spacing & radius

- **Base unit:** 10px rem (`html { font-size: 62.5%; }` — observed: `1rem = 10px`, e.g. `7rem = 70px`). Body resets to `font-size: var(--fs-body-m)`. Rhythm multiples of 8/10px.
- **Scale (observed values → tokens):**
  - `--space-1: 4px`
  - `--space-2: 10px`
  - `--space-3: 16px`
  - `--space-4: 20px`
  - `--space-5: 30px`
  - `--space-6: 40px`
  - `--space-7: 50px`
  - `--space-8: 60px`
  - `--space-9: 70px`
  - `--space-10: 100px`
  - `--space-11: 120px`
- **Section padding:** `padding-block: var(--section-pad)` where `--section-pad: clamp(100px, calc(93.33333px + 1.38889vw), 120px)` (observed) → 100 / 100 / 111.1 / 113.3 / 120 at 375 / 768 / 1280 / 1440 / 1920. Inline: `padding-inline: var(--gutter)`.
- **Gutter and grid gap:** `--gutter: clamp(18px, calc(-18.66667px + 3.05556vw), 40px)` (observed) → 18 / 18 / 20.4 / 25.3 / 40. `--grid-gap: var(--gutter)` (v1 derived the gap from the same expression).
- **Radii:**
  - `--radius-xs: 4px` — checkbox box (observed `.4rem`)
  - `--radius-sm: 8px` — small work tags (observed `.8rem`)
  - `--radius-lg: 20px` — input field (observed `2rem`), media panels, deep-dive panel (spec reuse)
  - `--radius-pill: 100px` — buttons, filter chips, select (observed `10rem`)
  - `--radius-circle: 50%` — icon buttons, video mask, progress button, dots
- **Shadows:**
  - `--shadow-lift: 0 20px 40px -16px rgba(0, 0, 0, 0.3)` — hover/focus-within on inputs, select, progress button, tiles (spec on tiles).
  - Everything else flat (`box-shadow: none`), except focus rings.
- **Focus ring (observed system):** `--ring-white-width: 3px`, `--ring-blue-width: 6px`, `--ring-background-width: 9px` (at ≥ 2dppx: 2 / 4 / 7px). Built in the `:focus-visible` rule as `box-shadow: 0 0 0 var(--ring-white-width) var(--color-white), 0 0 0 var(--ring-blue-width) var(--color-cobalt), 0 0 0 var(--ring-background-width) var(--themed-background);` (written literally there, not stored in a custom property, so it follows each section's theme).
- **Borders / hairlines:** `1px solid var(--border)` on nav bottom, chip outline, card dividers, footer rows; `1px solid var(--border-inverse)` on dark.
- **Z-index layers:**
  - `--z-base: 0`
  - `--z-raised: 1` — tile overlays, hero mark
  - `--z-nav: 100` — `#site-nav`
  - `--z-menu: 110` — mobile menu sheet
  - `--z-video: 200` — quote video full mode
  - `--z-modal: 300` — `#deep-dive`
  - `--z-skip: 400` — skip link

### Iconography

- **Style (observed):** custom inline SVG, `viewBox="0 0 70 70"`, `fill="currentColor"` or stroked, wrapped in `span[data-component="cf-a2-icon"]` sized `4.8rem` (48px) by default. No icon font, no third-party library.
- **Build style:** `viewBox="0 0 70 70"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="4"`, `stroke-linecap="round"`, `stroke-linejoin="round"`; displayed at 20px inside buttons, 24px in 40px circles, 28px in 70px circles.
- **Sizes:** 20px (button icon), 24px (40px circle), 28px (70px progress button), 48px default wrapper.
- **Inventory for the build:**

| Icon | `data-name` | SVG body (viewBox 0 0 70 70) |
| --- | --- | --- |
| Arrow right | `arrow-right` | `<path d="M15 35H55M40 20L55 35L40 50"/>` |
| Arrow down | `arrow-down` | `<path d="M35 15V55M20 40L35 55L50 40"/>` |
| Arrow up-right | `arrow-up-right` | `<path d="M22 48L48 22M28 22H48V42"/>` |
| Close | `close` | `<path d="M20 20L50 50M50 20L20 50"/>` |
| Plus | `plus` | `<path d="M35 18V52M18 35H52"/>` |
| Play | `play` | `<path d="M26 18V52L54 35Z" fill="currentColor" stroke="none"/>` |
| Pause | `pause` | `<path d="M23 18H31V52H23ZM39 18H47V52H39Z" fill="currentColor" stroke="none"/>` |
| Check | `check` | `<path d="M18 36L30 48L52 22"/>` |
| Globe | `globe` | `<circle cx="35" cy="35" r="20"/><path d="M15 35H55M35 15C42 22 42 48 35 55M35 15C28 22 28 48 35 55"/>` |
| Progress ring | `.progress` | `viewBox="0 0 100 100"`: `<circle class="total" cx="50" cy="50" r="48"/><circle class="time" cx="50" cy="50" r="48"/>` (stroke 2, see Components) |

- Social buttons in the footer show short text monograms (`IG`, `IN`, `X`, `TT`), not platform logos (spec).
- The studio wordmark is plain text "monks." (see Substitution plan). The hero mark is an abstract three-bar shape, not the studio's letter mark.

---

## Design Tokens

```css
:root {
  /* ---------- color: palette ---------- */
  --color-bone: #EAE8E4;
  --color-night: #191715;
  --color-ink: #2D2D2D;
  --color-white: #FFFFFF;
  --color-black: #000000;
  --color-cobalt: #2861C5;
  --color-error: #B81C21;
  --color-error-inverse: #E5534F;

  /* ---------- color: roles ---------- */
  --bg-base: var(--color-bone);
  --bg-elevated: var(--color-white);
  --bg-subtle: #D9D6D0;
  --bg-dark: var(--color-night);
  --bg-ink: var(--color-ink);
  --text-primary: var(--color-ink);
  --text-inverse: var(--color-bone);
  --text-secondary: #68655F;
  --text-secondary-inverse: #A8A49C;
  --text-faded-inverse: rgba(234, 232, 228, 0.5);
  --accent: var(--color-cobalt);
  --accent-hover: #1F4FA6;
  --border: rgba(45, 45, 45, 0.25);
  --border-strong: rgba(45, 45, 45, 0.75);
  --border-inverse: rgba(234, 232, 228, 0.25);
  --knob-idle: rgba(255, 255, 255, 0.2);
  --themed-background: var(--color-bone);
  --themed-foreground: var(--color-ink);
  --themed-secondary: var(--text-secondary);
  --themed-border: var(--border);

  /* ---------- type ---------- */
  --font-sans: "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-display: "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --font-hand: "Caveat", "Segoe Print", cursive;
  --fs-display-l: 45px;
  --fs-display-m: 36px;
  --fs-display-s: clamp(28px, 3vw, 48px);
  --fs-body-l: clamp(18px, 1.4vw, 22px);
  --fs-body-m: clamp(14px, calc(13.33333px + 0.13889vw), 16px);
  --fs-label: clamp(12px, calc(11.33333px + 0.13889vw), 14px);
  --fs-button: 16px;
  --fs-hand: clamp(22px, 2vw, 32px);
  --fs-logo: 28px;
  --lh-display: 1.05;
  --lh-display-s: 1.2;
  --lh-body: 1.3;
  --lh-label: 1.2;
  --track-label: 0.05rem;
  --stretch-display: 125%;

  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 10px;
  --space-3: 16px;
  --space-4: 20px;
  --space-5: 30px;
  --space-6: 40px;
  --space-7: 50px;
  --space-8: 60px;
  --space-9: 70px;
  --space-10: 100px;
  --space-11: 120px;
  --gutter: clamp(18px, calc(-18.66667px + 3.05556vw), 40px);
  --grid-gap: var(--gutter);
  --section-pad: clamp(100px, calc(93.33333px + 1.38889vw), 120px);
  --nav-h: 72px;

  /* ---------- sizes ---------- */
  --btn-h: 56px;
  --btn-h-sm: 40px;
  --chip-h: 40px;
  --input-h: 70px;
  --icon-btn: 40px;
  --progress-btn: 70px;
  --progress-btn-sm: 40px;
  --dot: 6px;
  --step-size: 10px;

  /* ---------- radius ---------- */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-lg: 20px;
  --radius-pill: 100px;
  --radius-circle: 50%;

  /* ---------- shadow / ring ---------- */
  --shadow-lift: 0 20px 40px -16px rgba(0, 0, 0, 0.3);
  --ring-white-width: 3px;
  --ring-blue-width: 6px;
  --ring-background-width: 9px;
  /* focus ring stack is written literally in the :focus-visible rule (Accessibility),
     because a custom property that contains var(--themed-background) would be
     resolved once on :root and not follow section themes. */

  /* ---------- motion ---------- */
  --ease-out-expo: cubic-bezier(0.2, 0, 0, 1);
  --ease-out-quart: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-in: ease-in;
  --dur-micro: 200ms;
  --dur-small: 300ms;
  --dur-medium: 600ms;
  --dur-large: 1200ms;
  --stagger-word: 40ms;
  --reveal-distance: 100px;

  /* ---------- layers ---------- */
  --z-base: 0;
  --z-raised: 1;
  --z-nav: 100;
  --z-menu: 110;
  --z-video: 200;
  --z-modal: 300;
  --z-skip: 400;
}

/* Breakpoints (mobile-first, min-width; use literally in @media):
   sm   480px  (min-width: 480px)
   md   800px  (min-width: 800px)
   lg  1200px  (min-width: 1200px)   main desktop breakpoint
   xl  1440px  (min-width: 1440px)
   2xl 1920px  (min-width: 1920px)
   hi-dpi      (min-resolution: 2dppx)
*/

@media (min-width: 1200px) {
  :root {
    --fs-display-l: max(45px, calc(-90px + 11.25vw));
    --fs-display-m: max(36px, calc(-72px + 9vw));
    --chip-h: 70px;
    --nav-h: 80px;
  }
}
@media (min-width: 1440px) {
  :root {
    --fs-display-l: max(72px, calc(-12px + 5.83333vw));
    --fs-display-m: max(57.6px, calc(-9.6px + 4.66667vw));
  }
}
@media (min-width: 1920px) {
  :root { --fs-display-l: 100px; --fs-display-m: 80px; }
}
@media (min-resolution: 2dppx) {
  :root { --ring-white-width: 2px; --ring-blue-width: 4px; --ring-background-width: 7px; }
}

.theme-light { --themed-background: var(--color-bone);  --themed-foreground: var(--color-ink);  --themed-secondary: var(--text-secondary);           --themed-border: var(--border); }
.theme-dark  { --themed-background: var(--color-night); --themed-foreground: var(--color-bone); --themed-secondary: var(--text-secondary-inverse); --themed-border: var(--border-inverse); }
.theme-ink   { --themed-background: var(--color-ink);   --themed-foreground: var(--color-bone); --themed-secondary: var(--text-secondary-inverse); --themed-border: var(--border-inverse); }
```

`--chip-h` 40px → 70px and `--nav-h` 72px → 80px at 1200px: chip heights are observed (`4rem` / `7rem`); nav heights are (spec).

---

## Layout & Grid

- **Max content width:** none — full-bleed sections with `--gutter` inline padding (observed `.grid-gutter`).
- **Page gutter:** `--gutter` = 18px (≤ 1200px wide), 20.4px at 1280, 25.3px at 1440, 40px at ≥ 1920.
- **Grid:** `.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap); }`. Below 1200px every grid child defaults to `grid-column: 1 / -1` unless a section says otherwise (observed: "single-column on mobile, true 12-col grid ≥ 1200"). The observed helper `--grid-column` = `(100vw − 2 × gutter − 11 × gap) / 12`; widths like `calc(var(--grid-column) * 3 + var(--grid-gap) * 3)` appear in the original — the build uses grid spans instead.
  At 1440: content = 1440 − 2 × 25.33 = 1389.3px; column = (1389.3 − 11 × 25.33) / 12 = 92.56px.
- **Breakpoints (mobile-first; the build MUST write mobile styles first and add `min-width` queries):**

| Name | Query | Observed use |
| --- | --- | --- |
| sm | `@media (min-width: 480px)` | minor (thinking header) |
| md | `@media (min-width: 800px)` | form rows side by side, CTA rows horizontal, 2-up cards |
| lg | `@media (min-width: 1200px)` | 12-column layouts, inline nav links, display sizes start scaling |
| xl | `@media (min-width: 1440px)` | display formula 2 |
| 2xl | `@media (min-width: 1920px)` | display caps (100 / 80px) |

- **Vertical rhythm:** sections `padding-block: var(--section-pad)`; inside a section the header block (`.o17`) is followed by `margin-top: var(--space-8)` (60px) before content (spec); cards in a list are separated by `var(--space-6)` (40px) row gap.

**Page flow (top → bottom):** `a.skip-link` → `header#site-nav` (fixed) → `main#main`: `#hero` (light) → `#work` (light) → `#quote` (dark) → `#disciplines` (light) → `#latest` (light) → `#thinking` (light) → `#contact` (dark) → `#newsletter` (light) → `footer#site-footer` (ink) → `#deep-dive` (modal, hidden) → `#menu-sheet` (mobile menu, hidden).

---
## Page Blueprint

Global rules:

- Every section is `<section class="section theme-light|theme-dark" id="…" aria-labelledby="…">` with `background: var(--themed-background); color: var(--themed-foreground); padding: var(--section-pad) var(--gutter);` and an inner `.grid` (12 columns; children full-width below 1200px).
- Everything is left-aligned. Nothing on this page is centered except the scroll hint and the deep-dive close button on mobile.
- Section header block (`.o17`, the observed `o17-header-content` pattern) is the same in every section that has one; it is defined once below and referenced as "o17 header".

**o17 header** (`div.o17.grid`)

| Child | < 1200 | ≥ 1200 |
| --- | --- | --- |
| `p.component-label` | full width, row 1, `margin-bottom: var(--space-4)` | `1 / span 3`, row 1, `padding-top: calc(var(--fs-display-m) * 0.3)` |
| `h2.component-title` | full width, row 2 | `4 / span 9`, row 1 |
| `p.subtext.font-serif` (optional) | full width, row 3, `margin-top: var(--space-4)` | `4 / span 6`, row 2, `margin-top: var(--space-4)` |
| `div.cta-wrapper` (optional) | full width, row 4, `margin-top: var(--space-5)`, column of buttons (`gap: var(--space-2)`) | `4 / span 9`, row 3, `margin-top: var(--space-5)`; `flex-direction: row` from 800px |

- `p.component-label`: role Label, `color: var(--themed-foreground)`, `display: inline-flex; align-items: center; gap: var(--space-2);` with `::before` a `var(--dot)` (6px) circle in `currentColor`. No list bullets (`list-style: none` everywhere).
- `h2.component-title`: role Display M, `data-split="words"`, `text-wrap: balance`, max 3 lines.
- `p.subtext`: Instrument Serif 400, `--fs-body-l`, `color: var(--themed-secondary)`, `max-width: 46ch`.

### 1. Navigation (`#site-nav`)

- **Purpose:** wordmark, four section links, subscribe CTA; hides on scroll-down (observed `n1-navigation`).
- **Box:** `header#site-nav.theme-light` `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-nav); height: var(--nav-h); padding-inline: var(--gutter); display: flex; align-items: center; justify-content: space-between; background: var(--themed-background); color: var(--themed-foreground); border-bottom: 1px solid var(--themed-border); transform: translateY(0); transition: transform var(--dur-micro) var(--ease-out-expo), background-color var(--dur-small) var(--ease-out-expo), color var(--dur-small) var(--ease-out-expo);`
  - Hidden state `.is-hidden`: `transform: translateY(-110%)`.
  - Contradiction resolved: v1 records the hidden transform as `translateY(110px)` while also calling the nav "fixed top"; a positive offset would move a top bar *into* the page, so the build hides upward with `translateY(-110%)`.
  - `.is-negative` (over dark sections): applies the `.theme-dark` variable set.
- **Contents:**
  1. `a.nav-logo` → `href="#hero"`, `aria-label` copy `nav.logo_label`; text copy `nav.logo` ("monks."); role Wordmark.
  2. `nav.nav-links[aria-label]` (copy `nav.label`) — visible ≥ 1200px only, absolutely centered (`position: absolute; left: 50%; transform: translateX(-50%);`): `ul` (`display: flex; gap: var(--space-6); list-style: none;`) of four `a.nav-link` (role Body M, weight 500) copy `nav.link1..4` → `#work`, `#disciplines`, `#thinking`, `#contact`. Each link has `::before` dot (Nav link component).
  3. `div.nav-actions` (`display: flex; gap: var(--space-2);`): `a.btn.btn--primary.btn--sm` copy `nav.cta` → `#newsletter`; `button.nav-menu-btn.btn.btn--outline.btn--sm` copy `nav.menu` (`aria-expanded`, `aria-controls="menu-sheet"`), visible < 1200px only.
- **Motion:** `nav-hide` / `nav-show` (scroll direction, threshold 120px), `.is-negative` color swap 300ms.
- **Responsive:** < 1200: links hidden, menu button shown; at 320px: wordmark 24px, CTA hidden below 360px (`@media (max-width: 359px) { .nav-actions .btn--primary { display: none; } }`, spec).

### 2. Mobile menu sheet (`#menu-sheet`)

- **Box:** `div#menu-sheet.theme-dark[role="dialog"][aria-modal="true"][aria-label]` (copy `menu.label`), `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--themed-background); color: var(--themed-foreground); padding: calc(var(--nav-h) + var(--space-6)) var(--gutter) var(--space-6); display: flex; flex-direction: column; justify-content: space-between;` hidden via `[hidden]`.
- **Contents:** `ul` of the four section links (role Display M, `font-stretch: 125%`, weight 800, `line-height: 1.2`); `button.menu-close` (Icon button, `close`) at `position: absolute; top: calc((var(--nav-h) - var(--icon-btn)) / 2); right: var(--gutter);`; bottom row `a.btn.btn--primary` copy `nav.cta`.
- **Motion:** sheet `opacity 0 → 1` 300ms; links `subitem-dot-in` dot + word reveal stagger 60ms.
- **Responsive:** never shown ≥ 1200px (JS closes it on resize past 1200).

### 3. Hero (`#hero`)

- **Purpose:** the main statement, a handwritten aside, the flying brand mark and a looping "flow" media panel.
- **Box:** `section#hero.section.theme-light`; `padding-top: calc(var(--nav-h) + var(--space-8)); padding-bottom: var(--section-pad);` `position: relative; overflow: hidden;`
- **Grid placement:**

| Child | < 1200 | ≥ 1200 |
| --- | --- | --- |
| `div.hero-mark` | row 1, `justify-self: end`, `width: 88px` | `10 / span 3`, rows 1–2, `justify-self: end; align-self: start; width: clamp(140px, 14vw, 220px)` |
| `p.component-label` | row 2 | `1 / span 6`, row 1 |
| `h1.hero-title` | row 3, `margin-top: var(--space-4)` | `1 / span 9`, row 2, `margin-top: var(--space-5)` |
| `p.hero-tagline` | row 4, `margin-top: var(--space-5)` | `1 / span 5`, row 3, `margin-top: var(--space-5)` |
| `div.hero-media` | row 5, `margin-top: var(--space-8)` | `1 / -1`, row 4, `margin-top: var(--space-8)` |
| `a.scroll-hint` | row 6, `justify-self: center`, `margin-top: var(--space-5)` | `1 / -1`, row 5, `justify-self: center` |

- **Contents:**
  1. `div.hero-mark[aria-hidden="true"]` — inline SVG `viewBox="0 0 120 120"` with three rounded bars (`<rect x="8" y="40" width="28" height="72" rx="14"/>`, `<rect x="46" y="8" width="28" height="104" rx="14"/>`, `<rect x="84" y="28" width="28" height="84" rx="14"/>`). Two stacked copies: `.mark-outline` (`fill: none; stroke: currentColor; stroke-width: 3`) and `.mark-fill` (`fill: currentColor; opacity: 0`). Color `var(--themed-foreground)`.
  2. `p.component-label` — copy `hero.label`.
  3. `h1.hero-title.fs-display-l[data-split="words"]` — copy `hero.title` (38 chars, 3–4 lines at 1440, 5–6 lines at 375); left-aligned; `max-width: 14ch` (spec, keeps 3–4 words per line).
  4. `p.hero-tagline.font-handwritten` — copy `hero.tagline`, `--fs-hand`, `color: var(--themed-foreground)`, `max-width: 28ch`, `transform: rotate(-2deg)` (spec), `transform-origin: left center`.
  5. `div.hero-media` — `position: relative; aspect-ratio: 16 / 9; border-radius: var(--radius-lg); overflow: hidden; background: <recipe "flow panel">;` contains `canvas.flow-canvas[aria-hidden]` (absolute, inset 0) and `button.progress-btn.progress-btn--sm` (`position: absolute; left: var(--space-4); bottom: var(--space-4);`, `aria-label` copy `hero.pause` / `hero.play`, `aria-pressed`). Below 800px `aspect-ratio: 4 / 5`.
  6. `a.scroll-hint[href="#work"]` — Scroll hint component, copy `hero.scroll`.
- **Decoration:** none beyond the mark.
- **Motion:** `mark-fly` + `mark-fill` on load; `word-reveal` on h1 (on load, not IO); `fade-up` on tagline (+400ms) and media (+600ms); `flow-loop` canvas; `hint-bob` on the scroll arrow.
- **Responsive:** media `4 / 5` below 800px; mark 88px top-right below 1200px.

### 4. Featured work (`#work`)

- **Purpose:** filterable case-study tiles (observed `c21-featured-content` / `c23-latest-work`, `o13-tag-list`, `m19-tag`).
- **Box:** `section#work.section.theme-light`.
- **Contents:**
  1. o17 header: label copy `work.label`, title copy `work.title`, cta-wrapper with `a.btn.btn--outline` copy `work.cta` → `#latest`.
  2. `div.filter-row` (`margin-top: var(--space-8); display: flex; align-items: center; justify-content: space-between; gap: var(--space-4);`):
     - `div.tag-list[role="group"][aria-label]` (copy `work.filter_label`) — `display: flex; gap: var(--space-2); overflow-x: auto; scrollbar-width: none; flex: 1;` six `button.tag` (Filter chip) copy `work.chips[0..5]`, `data-filter` = `all | ai | brand | commerce | data | media`; first has `aria-pressed="true"`. `.has-overflow` adds `mask-image: linear-gradient(90deg, #000000 0, #000000 calc(100% - 60px), transparent 100%)` (observed edge-fade technique).
     - `p.filter-count` (role Label, `--themed-secondary`, `aria-live="polite"`) copy `work.count`, hidden below 800px.
  3. `ul.work-grid` (`margin-top: var(--space-6); list-style: none; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap); row-gap: var(--space-8);`) of six `li[data-category]` each holding a Work tile (`a.work-tile`), copy `work.items[0..5]`, art recipes `art-1` … `art-6`.
- **Grid placement of tiles:**

| Tile | < 800 | 800–1199 | ≥ 1200 |
| --- | --- | --- | --- |
| 1 | `1 / -1` | `1 / span 6` | `1 / span 7` |
| 2 | `1 / -1` | `7 / span 6` | `8 / span 5` |
| 3 | `1 / -1` | `1 / span 6` | `1 / span 5` |
| 4 | `1 / -1` | `7 / span 6` | `6 / span 7` |
| 5 | `1 / -1` | `1 / span 6` | `1 / span 6` |
| 6 | `1 / -1` | `7 / span 6` | `7 / span 6` |

  When a filter hides tiles, the remaining `li` elements get the class `.is-flow` and fall back to `grid-column: span 6` (≥ 800) / `1 / -1` (< 800) so no holes appear (spec).
- **Motion:** `word-reveal` on title; `tile-in` on each tile (IO); hover per component; filter fade.
- **Responsive:** as table; chips 40px tall < 1200, 70px ≥ 1200 (observed `4rem` / `7rem`).

### 5. Quote (`#quote`)

- **Purpose:** a leadership quote beside a circular looping portrait video (observed `c11c-monk-quote` + `o22-monk-quote-video` + `m23-progress-button`).
- **Box:** `section#quote.section.theme-dark`.
- **Grid placement (`div.quote-grid.grid`, `margin-top: var(--space-8)`):**

| Child | < 1200 | ≥ 1200 |
| --- | --- | --- |
| `div.quote-video` | row 1, `width: min(100%, 420px)` | `1 / span 5`, `align-self: center` |
| `figure.quote-body` | row 2, `margin-top: var(--space-6)` | `7 / span 6`, `align-self: center` |

- **Contents:**
  1. o17 header: label copy `quote.label`, title copy `quote.title`.
  2. `div.quote-video` (`position: relative;`) → `button.video-mask` (`aria-label` copy `quote.open_label`; `display: block; width: 100%; aspect-ratio: 1 / 1; border-radius: var(--radius-circle); overflow: hidden; background: <recipe "portrait orb">; transition: transform var(--dur-medium) var(--ease-out-expo);`) containing `canvas.orb-canvas[aria-hidden]` at `opacity: 0.4` (observed idle-video opacity) → `span.progress-btn` (Progress button, 70px, decorative inside the mask, `position: absolute; right: 8%; bottom: 8%;`).
  3. `figure.quote-body` → `blockquote.quote-text.fs-display-s` (copy `quote.text`, wrapped in “ ” curly quotes, `color: var(--themed-foreground)`) → `figcaption` (`margin-top: var(--space-5); display: flex; flex-direction: column; gap: var(--space-1);`) with `span.quote-name` (Body L, 500, copy `quote.name`) and `span.quote-role` (Label, `--themed-secondary`, copy `quote.role`).
- **Motion:** `word-reveal` on title and quote text; `mask-in` (scale 0.8 → 1, 1200ms `--ease-out-expo`) on the mask; `orb-loop` canvas; hover mask `scale(1.02)`; click → `quote-full` (Behavior → Quote video).
- **Responsive:** stacked below 1200px.

### 6. Disciplines (`#disciplines`)

- **Purpose:** three text-and-visual blocks (observed `c13-bundle` of `c38-text-and-visual`).
- **Box:** `section#disciplines.section.theme-light`.
- **Contents:**
  1. o17 header: label copy `disc.label`, title copy `disc.title`, subtext copy `disc.subtext`.
  2. `ul.bundle` (`margin-top: var(--space-8); list-style: none; display: grid; gap: var(--space-8) var(--grid-gap); grid-template-columns: 1fr;` ≥ 800: `repeat(3, minmax(0, 1fr))`) of three `li > article.tav`:
     - `div.tav-visual[aria-hidden]` — `aspect-ratio: 4 / 5; border-radius: var(--radius-lg); overflow: hidden; background: var(--bg-subtle);` with inline SVG recipe `tav-1` / `tav-2` / `tav-3`.
     - `h3.tav-title.fs-display-s` — `margin-top: var(--space-4)`, copy `disc.items[n].title`.
     - `p.tav-body` — Body M, `--themed-secondary`, `margin-top: var(--space-2)`, `max-width: 38ch`, copy `disc.items[n].body`.
     - `a.text-link` — `margin-top: var(--space-4)`, Label role + arrow-right 16px, copy `disc.items[n].link`, `href="#"`.
- **Motion:** `fade-up` per block, stagger 120ms; visual shapes `shape-drift` on hover.
- **Responsive:** 1 column < 800px, 3 columns ≥ 800px.

### 7. Latest work grid (`#latest`)

- **Purpose:** an asymmetric content grid of case thumbnails with overlaid text (observed `c22-content-grid`).
- **Box:** `section#latest.section.theme-light` with `border-top: 1px solid var(--themed-border)` (spec, separates two light sections).
- **Contents:**
  1. o17 header: label copy `latest.label`, title copy `latest.title`.
  2. `div.content-grid` (`margin-top: var(--space-8); display: grid; gap: var(--grid-gap); grid-template-columns: 1fr; grid-auto-rows: 280px;` ≥ 1200: `grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-rows: clamp(220px, 22vw, 340px);`) of four `a.cg-tile` (copy `latest.items[0..3]`, recipes `cg-1` … `cg-4`).

| Tile | < 1200 | ≥ 1200 |
| --- | --- | --- |
| A | row auto | `1 / span 7`, `grid-row: span 2` |
| B | row auto | `8 / span 5` |
| C | row auto | `8 / span 5` |
| D | row auto, `grid-auto-rows` 220px | `1 / -1` |

- **cg-tile anatomy:** `position: relative; overflow: hidden; border-radius: var(--radius-lg); color: var(--color-bone);` → `div.cg-art` (absolute inset 0, recipe, `transition: transform var(--dur-large) var(--ease-out-expo)`) → `div.cg-shade` (absolute inset 0, `background: linear-gradient(180deg, rgba(25, 23, 21, 0) 40%, rgba(25, 23, 21, 0.85) 100%)`) → `div.cg-text` (absolute, `left: var(--space-5); right: var(--space-5); bottom: var(--space-5);`) with `p` Label (`--text-secondary-inverse`) and `h3` Display S (bone; tile D uses Body L 500) → `span.icon-btn` (top-right `var(--space-4)`, bone border, arrow-up-right, `opacity: 0` until hover).
- **Motion:** `tile-in`; hover `cg-art scale(1.04)`, icon fades in.
- **Responsive:** single column < 1200px.

### 8. Featured thoughts (`#thinking`)

- **Purpose:** three article cards (observed `c26-featured-thoughts`).
- **Box:** `section#thinking.section.theme-light`.
- **Contents:**
  1. o17 header: label copy `think.label`, title copy `think.title`, cta-wrapper `a.btn.btn--outline` copy `think.cta`.
  2. `ul.thoughts` (`margin-top: var(--space-8); list-style: none; display: grid; gap: var(--space-8) var(--grid-gap); grid-template-columns: 1fr;` ≥ 800: `repeat(3, minmax(0, 1fr))`) of three `li > article.thought-card`:
     - `a.thought-media` (`aspect-ratio: 3 / 2; border-radius: var(--radius-lg); overflow: hidden; display: block;`) with `div` recipe `th-1` / `th-2` / `th-3`.
     - `p.thought-meta` — `margin-top: var(--space-3)`, Label, `--themed-secondary`: category · date (copy `think.items[n].meta`).
     - `h3.thought-title` — Body L 500, `margin-top: var(--space-2)`, `max-width: 30ch`, copy `think.items[n].title`.
     - `a.btn.btn--outline.btn--sm` — `margin-top: var(--space-4)`, copy `think.read`, with move-icon arrow.
- **Motion:** `fade-up` per card, stagger 120ms.
- **Responsive:** 1 column < 800px.

### 9. Contact band (`#contact`)

- **Purpose:** dark call-to-action (observed `c16-monk-contact`).
- **Box:** `section#contact.section.theme-dark`; `position: relative; overflow: hidden; min-height: 70svh; display: flex; align-items: center;` (spec)
- **Grid placement:** label `1 / span 3`; `h2.contact-title.fs-display-m` `4 / span 8` (≥ 1200; full width below); `div.cta-wrapper` `4 / span 9`, row 2, `margin-top: var(--space-6)`.
- **Contents:** `p.component-label` copy `contact.label`; `h2` copy `contact.title`; buttons `a.btn.btn--primary` copy `contact.cta1` → `#newsletter` and `a.btn.btn--outline` copy `contact.cta2` → `#work`.
- **Decoration:** two `span.contact-ring[aria-hidden]` — `position: absolute; top: 50%; border: 1px solid var(--border-inverse); border-radius: var(--radius-circle); aspect-ratio: 1; transform: translateY(-50%); pointer-events: none;` ring 1 `width: 56vw; right: -18vw;` ring 2 `width: 36vw; right: -8vw;`. Below 800px ring widths 120vw / 80vw, `right: -60vw / -40vw`.
- **Motion:** `word-reveal` on title; rings `ring-in` (scale 0.6 → 1, opacity 0 → 1, 1200ms, 120ms apart).
- **Responsive:** buttons stack below 800px, full width (`width: 100%`).

### 10. Newsletter (`#newsletter`)

- **Purpose:** two-step email signup beside an animated illustration (observed `c29-newsletter-signup`, `cl-o0-multi-step-form`, `newsletter.lottie`).
- **Box:** `section#newsletter.section.theme-light`.
- **Grid placement:**

| Child | < 1200 | ≥ 1200 |
| --- | --- | --- |
| `div.news-copy` | row 1 | `1 / span 6`, `align-self: center` |
| `div.news-visual` | row 2, `margin-top: var(--space-8)` | `8 / span 5` |

- **Contents:**
  1. `div.news-copy`: `p.component-label` copy `news.label`; `h2.fs-display-m` copy `news.title` (`margin-top: var(--space-4)`); `p.subtext.font-serif` copy `news.subtext`; `form.ms-form` (Multi-step form component, `margin-top: var(--space-6)`).
  2. `div.news-visual[aria-hidden]` — `aspect-ratio: 1 / 1; border-radius: var(--radius-lg); background: var(--bg-elevated); overflow: hidden;` with `canvas.constellation` (Behavior → Newsletter illustration).
- **Motion:** `word-reveal` title; `fade-up` form; constellation draws in when visible.
- **Responsive:** form row (input + button) side by side ≥ 800px (observed md rule), stacked below.

### 11. Footer (`#site-footer`)

- **Purpose:** wordmark, footer navigation, socials, legal, language (observed `n2-footer`, `n3-multi-language`).
- **Box:** `footer#site-footer.theme-ink` `background: var(--themed-background); color: var(--themed-foreground); padding: var(--space-8) var(--gutter) var(--space-5);`
- **Grid placement (`div.footer-grid.grid`):**

| Child | < 1200 | ≥ 1200 |
| --- | --- | --- |
| `div.footer-brand` | row 1 | `1 / span 4` |
| `nav.navigation-links` | row 2, `margin-top: var(--space-6)` | `5 / span 4` |
| `ul.footer-social` | row 3, `margin-top: var(--space-6)` | `9 / span 4`, `justify-self: end`, `align-self: start` |
| `div.footer-bottom` | row 4 | `1 / -1`, row 2 |

- **Contents:**
  1. `div.footer-brand`: `a.footer-logo` (Wordmark at `44px`, copy `nav.logo`) + `p` Label `--themed-secondary` copy `footer.note` (`margin-top: var(--space-3)`, `max-width: 32ch`).
  2. `nav.navigation-links[aria-label]` (copy `footer.nav_label`): `ul` (`display: grid; gap: var(--space-2);`) of five `a.footer-link` (Body L, with `::before` dot using `footer-dot-in` / `footer-dot-out`) copy `footer.links[0..4]`, hrefs `#work`, `#disciplines`, `#thinking`, `#contact`, `#`.
  3. `ul.footer-social` (`display: flex; gap: var(--space-2);`) of four Social buttons (`a.social-btn[data-hover-behaviour="move-icon"]`, `aria-label` copy `footer.social[n].label`, monogram copy `footer.social[n].mono`).
  4. `div.footer-bottom` (`margin-top: var(--space-8); padding-top: var(--space-4); border-top: 1px solid var(--themed-border); display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-4); align-items: center;`): `p.copyright-copy` Label `--themed-secondary` copy `footer.copyright`; `div.lang-switch[role="group"][aria-label]` (copy `footer.lang_label`) with globe icon 20px + four `button.lang` (Label, `aria-pressed`) copy `EN`, `ES`, `PT`, `DE`; `a.footer-privacy` Label copy `footer.privacy`.
- **Motion:** `fade-up` on columns (stagger 80ms).
- **Responsive:** stacked below 1200px; `.footer-bottom` stacks (column) below 800px.

### 12. Deep-dive modal (`#deep-dive`)

- **Purpose:** long-form case study opened from a work tile (observed `c20-deep-dive`).
- **Box:** `div#deep-dive[role="dialog"][aria-modal="true"][aria-labelledby="dd-title"]`, `position: fixed; inset: 0; z-index: var(--z-modal);` hidden via `[hidden]`.
- **Contents:** `div.dd-mask` (absolute inset 0, `background: var(--color-ink)`, `opacity: 0 → 0.92`) → `div.dd-spinner` (centered 32px ring, Behavior) → `div.dd-panel.theme-light` (`position: absolute; inset: var(--space-6) 0 0 0; border-radius: var(--radius-lg) var(--radius-lg) 0 0; background: var(--themed-background); color: var(--themed-foreground); overflow-y: auto; padding: var(--space-10) var(--gutter) var(--space-8); transform: translateY(100%);` ≥ 1200: `inset: var(--space-6) var(--gutter) 0 var(--gutter)`) containing `button.dd-close` (Icon button, `close`; < 1200: `position: sticky; top: 0; margin: 0 auto; display: flex;` centered; ≥ 1200: `position: absolute; top: var(--space-5); right: var(--space-5);` — observed placement), `p.component-label` (tile category), `h2#dd-title.fs-display-m` (tile title), `div.dd-media` (16:9, radius 20, the tile's art recipe, `margin-top: var(--space-6)`), `div.dd-body.grid` (≥ 1200 text `1 / span 7`, facts `9 / span 4`): two `p` Body L copy `dd.p1`, `dd.p2`; `dl.dd-facts` with three rows (Label `dt` secondary / Body M `dd`) copy `dd.facts`.
- **Motion:** Behavior → Deep dive.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <header id="site-nav" class="theme-light">
    <a class="nav-logo" href="#hero"></a>
    <nav class="nav-links" aria-label=""><ul><li><a class="nav-link" href="#work"></a></li>×4</ul></nav>
    <div class="nav-actions">
      <a class="btn btn--primary btn--sm" href="#newsletter"><span class="btn-label"></span></a>
      <button class="nav-menu-btn btn btn--outline btn--sm" aria-expanded="false" aria-controls="menu-sheet"></button>
    </div>
  </header>
  <div id="menu-sheet" class="theme-dark" role="dialog" aria-modal="true" aria-label="" hidden>
    <ul><li><a class="sheet-link" href="#work"></a></li>×4</ul>
    <button class="menu-close icon-btn" aria-label=""><svg data-name="close"></svg></button>
    <a class="btn btn--primary" href="#newsletter"></a>
  </div>
  <main id="main" tabindex="-1">
    <section id="hero" class="section theme-light" aria-labelledby="hero-title">
      <div class="grid">
        <div class="hero-mark" aria-hidden="true"><svg class="mark-outline"></svg><svg class="mark-fill"></svg></div>
        <p class="component-label"></p>
        <h1 id="hero-title" class="hero-title fs-display-l" data-split="words"></h1>
        <p class="hero-tagline font-handwritten"></p>
        <div class="hero-media"><canvas class="flow-canvas" aria-hidden="true"></canvas>
          <button class="progress-btn progress-btn--sm" aria-pressed="true" aria-label=""><svg class="progress"></svg><svg data-name="pause"></svg></button></div>
        <a class="scroll-hint" href="#work"><span></span><span class="hint-arrow"><svg data-name="arrow-down"></svg></span></a>
      </div>
    </section>
    <section id="work" class="section theme-light" aria-labelledby="work-title">
      <div class="o17 grid"><p class="component-label"></p><h2 id="work-title" class="component-title fs-display-m" data-split="words"></h2><div class="cta-wrapper"><a class="btn btn--outline" href="#latest"></a></div></div>
      <div class="filter-row"><div class="tag-list" role="group" aria-label=""><button class="tag" data-filter="all" aria-pressed="true"></button>×6</div><p class="filter-count" aria-live="polite"></p></div>
      <ul class="work-grid">
        <li data-category="commerce"><a class="work-tile" href="#" data-dd="0">
          <div class="tile-media"><div class="tile-art art-1"></div></div>
          <div class="tile-meta"><div><p class="tile-category"></p><h3 class="tile-title"></h3></div><span class="icon-btn" aria-hidden="true"><svg data-name="arrow-right"></svg></span></div>
        </a></li>×6
      </ul>
    </section>
    <section id="quote" class="section theme-dark" aria-labelledby="quote-title">
      <div class="o17 grid"></div>
      <div class="quote-grid grid">
        <div class="quote-video"><button class="video-mask" aria-label=""><canvas class="orb-canvas" aria-hidden="true"></canvas><span class="progress-btn" aria-hidden="true"></span></button></div>
        <figure class="quote-body"><blockquote class="quote-text fs-display-s"></blockquote><figcaption><span class="quote-name"></span><span class="quote-role"></span></figcaption></figure>
      </div>
      <div class="quote-full" hidden><button class="quote-full-close icon-btn"></button><div class="quote-full-mask"><canvas></canvas></div><button class="progress-btn quote-scrubber" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></button><span class="quote-time"></span></div>
    </section>
    <section id="disciplines" class="section theme-light" aria-labelledby="disc-title">
      <div class="o17 grid"></div>
      <ul class="bundle"><li><article class="tav"><div class="tav-visual" aria-hidden="true"><svg></svg></div><h3 class="tav-title fs-display-s"></h3><p class="tav-body"></p><a class="text-link" href="#"></a></article></li>×3</ul>
    </section>
    <section id="latest" class="section theme-light" aria-labelledby="latest-title">
      <div class="o17 grid"></div>
      <div class="content-grid"><a class="cg-tile cg-a" href="#"><div class="cg-art cg-1"></div><div class="cg-shade"></div><div class="cg-text"><p></p><h3></h3></div><span class="icon-btn"></span></a>×4</div>
    </section>
    <section id="thinking" class="section theme-light" aria-labelledby="think-title">
      <div class="o17 grid"></div>
      <ul class="thoughts"><li><article class="thought-card"><a class="thought-media" href="#"><div class="th-1"></div></a><p class="thought-meta"></p><h3 class="thought-title"></h3><a class="btn btn--outline btn--sm" href="#"></a></article></li>×3</ul>
    </section>
    <section id="contact" class="section theme-dark" aria-labelledby="contact-title">
      <span class="contact-ring contact-ring--1" aria-hidden="true"></span><span class="contact-ring contact-ring--2" aria-hidden="true"></span>
      <div class="grid"><p class="component-label"></p><h2 id="contact-title" class="contact-title fs-display-m" data-split="words"></h2><div class="cta-wrapper"><a class="btn btn--primary"></a><a class="btn btn--outline"></a></div></div>
    </section>
    <section id="newsletter" class="section theme-light" aria-labelledby="news-title">
      <div class="grid">
        <div class="news-copy"><p class="component-label"></p><h2 id="news-title" class="fs-display-m" data-split="words"></h2><p class="subtext font-serif"></p>
          <form class="ms-form" novalidate>
            <div class="step-indicator" aria-hidden="true"><span></span><span></span></div>
            <p class="visually-hidden" aria-live="polite"></p>
            <fieldset class="ms-step" data-step="1"><label class="input-field"><span class="input-label"></span><input type="email" name="email" autocomplete="email" required></label><p class="validation-hint"></p><button class="btn btn--primary" type="button"></button></fieldset>
            <fieldset class="ms-step" data-step="2" hidden><label class="check"><input type="checkbox" required><span class="check-box"></span><span class="check-label"></span></label><p class="validation-hint"></p><button class="btn btn--outline" type="button"></button><button class="btn btn--primary" type="submit"></button></fieldset>
            <div class="ms-success" hidden tabindex="-1"><p class="fs-display-s"></p></div>
          </form>
        </div>
        <div class="news-visual" aria-hidden="true"><canvas class="constellation"></canvas></div>
      </div>
    </section>
  </main>
  <footer id="site-footer" class="theme-ink">
    <div class="footer-grid grid">
      <div class="footer-brand"><a class="footer-logo" href="#hero"></a><p></p></div>
      <nav class="navigation-links" aria-label=""><ul><li><a class="footer-link"></a></li>×5</ul></nav>
      <ul class="footer-social"><li><a class="social-btn" href="#" data-hover-behaviour="move-icon" aria-label=""><span class="social-mono"></span><svg data-name="arrow-up-right"></svg></a></li>×4</ul>
      <div class="footer-bottom"><p class="copyright-copy"></p><div class="lang-switch" role="group" aria-label=""><svg data-name="globe"></svg><button class="lang" aria-pressed="true"></button>×4</div><a class="footer-privacy" href="#"></a></div>
    </div>
  </footer>
  <div id="deep-dive" role="dialog" aria-modal="true" aria-labelledby="dd-title" hidden>
    <div class="dd-mask"></div><div class="dd-spinner" aria-hidden="true"></div>
    <div class="dd-panel theme-light"><button class="dd-close icon-btn" aria-label=""></button><p class="component-label"></p><h2 id="dd-title" class="fs-display-m"></h2><div class="dd-media"></div><div class="dd-body grid"><div class="dd-text"><p></p><p></p></div><dl class="dd-facts"><div><dt></dt><dd></dd></div>×3</dl></div></div>
  </div>
</body>
```

`×N` means "repeat N times"; it is not markup. Empty `<div class="o17 grid"></div>` stands for the full o17 header structure.

---

## Components

### Button (`.btn`, observed `cf-m1-button`)

- **Anatomy:** `a|button.btn` → `span.btn-label` → optional `span.btn-icon` (20×20px, `overflow: hidden; position: relative;`) holding two identical arrow SVGs: `.i1` at `translateX(0)` and `.i2` at `translateX(-100%)` (absolutely positioned). `data-hover-behaviour="move-icon"` is on every button with an icon.
- **Sizes:** default `height: var(--btn-h)` (56px), `padding: 0 var(--space-5)`, `gap: var(--space-2)`; `.btn--sm` `height: var(--btn-h-sm)` (40px), `padding: 0 var(--space-4)`, font 14px. `border-radius: var(--radius-pill)`, role Button (500, 16px), `display: inline-flex; align-items: center; justify-content: center; white-space: nowrap;`.
- **Variants:** `.btn--primary` (filled with `--themed-foreground`, text `--themed-background`), `.btn--outline` (transparent, `border: 1px solid var(--themed-border)`, text `--themed-foreground`).
- **States (`.btn--primary`, light theme values; dark theme swaps the two colors):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#2D2D2D` | `#EAE8E4` | none | none | `box-shadow var(--dur-medium) var(--ease-out-quart)` |
| Hover | `#2D2D2D` (no color shift, observed) | `#EAE8E4` | `box-shadow: var(--shadow-lift)` | `.i1 translateX(100%)`, `.i2 translateX(0)` | icons `transform var(--dur-small) var(--ease-out-expo)` |
| Focus-visible | `#2D2D2D` | `#EAE8E4` | triple focus ring | none | — |
| Active / pressed | `#191715` | `#EAE8E4` | none | `scale(0.98)` | `transform var(--dur-micro) var(--ease-out-expo)` |
| Disabled | `#D9D6D0` | `#68655F` | none | none; `cursor: not-allowed` | — |

- **States (`.btn--outline`):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--themed-foreground` | `1px solid var(--themed-border)` | none | `border-color var(--dur-micro) var(--ease-out-expo)` |
| Hover | transparent | `--themed-foreground` | `1px solid var(--border-strong)` (light) / `rgba(234, 232, 228, 0.75)` (dark) | icon move | as primary |
| Focus-visible | transparent | `--themed-foreground` | triple focus ring | none | — |
| Active / pressed | `rgba(45, 45, 45, 0.06)` (light) / `rgba(234, 232, 228, 0.08)` (dark) | same | same | `scale(0.98)` | `var(--dur-micro)` |
| Disabled | transparent | `--themed-secondary` | `1px solid var(--themed-border)` | none | — |

```html
<a class="btn btn--outline" href="#latest" data-hover-behaviour="move-icon">
  <span class="btn-label">See the full list</span>
  <span class="btn-icon" aria-hidden="true">
    <svg class="i1" viewBox="0 0 70 70"><path d="M15 35H55M40 20L55 35L40 50"/></svg>
    <svg class="i2" viewBox="0 0 70 70"><path d="M15 35H55M40 20L55 35L40 50"/></svg>
  </span>
</a>
```

### Icon button (`.icon-btn`)

- 40×40px (`--icon-btn`) circle, `border: 1px solid var(--themed-border)`, `color: var(--themed-foreground)`, 24px icon centered. Used in tiles, close buttons, menu close.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--themed-foreground` | `1px solid var(--themed-border)` | none | `background-color var(--dur-micro) var(--ease-out-expo)` |
| Hover (or parent tile hover) | `--themed-foreground` | `--themed-background` | same | arrow `translateX(3px)` | `var(--dur-small) var(--ease-out-expo)` |
| Focus-visible | transparent | `--themed-foreground` | triple focus ring | none | — |
| Active / pressed | `--themed-foreground` | `--themed-background` | same | `scale(0.94)` | `var(--dur-micro)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Nav link (`.nav-link`, `.footer-link`)

- **Anatomy:** `a` with `padding-left: 14px; position: relative;` and `::before` dot (`position: absolute; left: 0; top: 50%; width: var(--dot); height: var(--dot); margin-top: -3px; border-radius: var(--radius-circle); background: currentColor; transform: scale(0);`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--themed-foreground` | none | dot `scale(0)` | dot plays `dot-out` (200ms) when leaving hover |
| Hover | none | `--themed-foreground` | none | dot `dot-in` → `scale(1)` | `animation: dot-in var(--dur-micro) var(--ease-out-expo) forwards` |
| Focus-visible | none | `--themed-foreground` | triple focus ring, `border-radius: var(--radius-xs)` | dot `scale(1)` | — |
| Active / pressed | none | `--themed-secondary` | none | dot `scale(0.8)` | `var(--dur-micro)` |
| Current (`aria-current="true"`) | none | `--themed-foreground` | none | dot `scale(1)` permanently | — |

Footer links use `footer-dot-in` / `footer-dot-out` (dot enters from the left, see keyframes).

### Filter chip (`.tag`, observed `m19-tag`)

- **Anatomy:** `button.tag[aria-pressed]` `height: var(--chip-h)` (40 / 70px), `padding: 0 var(--space-4)` (≥ 1200: `0 var(--space-5)`), `border-radius: var(--radius-pill)`, `border: 1px solid var(--themed-border)`, role Body M weight 500, `flex: none`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#2D2D2D` | `1px solid rgba(45, 45, 45, 0.25)` | none | `background-color var(--dur-micro) var(--ease-out-expo), color var(--dur-micro) var(--ease-out-expo)` |
| Hover | `#FFFFFF` | `#2D2D2D` | `1px solid rgba(45, 45, 45, 0.75)` | none | same |
| Focus-visible | transparent | `#2D2D2D` | triple focus ring | none | — |
| Active / pressed | `#D9D6D0` | `#2D2D2D` | same | `scale(0.97)` | `var(--dur-micro)` |
| Selected (`aria-pressed="true"`) | `#2D2D2D` | `#EAE8E4` | `1px solid #2D2D2D` | none | 200ms (observed) |

### Work tile (`.work-tile`)

- **Anatomy:** `a.work-tile` (`display: block; color: inherit;`) → `div.tile-media` (`aspect-ratio: 16 / 9; border-radius: var(--radius-lg); overflow: hidden; position: relative;`) → `div.tile-art.art-N` (absolute inset 0, recipe, `transition: transform var(--dur-large) var(--ease-out-expo)`) → `div.tile-meta` (`margin-top: var(--space-3); display: flex; justify-content: space-between; align-items: flex-start; gap: var(--space-4);`) → `p.tile-category` (Label, `--themed-secondary`) + `h3.tile-title` (Body L, 500, `margin-top: var(--space-1)`, `max-width: 32ch`) + `span.icon-btn` (arrow-right).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | recipe | `#2D2D2D` | none | art `scale(1)` | `var(--dur-large) var(--ease-out-expo)` |
| Hover | recipe | `#2D2D2D` | `.tile-media` `box-shadow: var(--shadow-lift)` | art `scale(1.05)`; icon-btn filled | art 1200ms; shadow 600ms `--ease-out-quart` |
| Focus-visible | recipe | `#2D2D2D` | triple focus ring on `.tile-media` (use `:focus-visible .tile-media`) | as hover | — |
| Active / pressed | recipe | `#2D2D2D` | none | `.tile-media scale(0.99)` | `var(--dur-micro)` |
| Filtered out | — | — | — | `opacity 1 → 0` then `hidden` | `opacity var(--dur-small)` |

### Progress button (`.progress-btn`, observed `m23-progress-button`)

- **Anatomy:** `button|span.progress-btn` `width/height: var(--progress-btn)` (70px; `.progress-btn--sm` 40px), `border-radius: var(--radius-circle); background: var(--color-white); color: var(--color-ink); display: grid; place-items: center; position: relative;` → `svg.progress` (`position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg);` viewBox `0 0 100 100`) with `circle.total` (`r="48"`, `fill: none; stroke: currentColor; stroke-width: 2; opacity: 0.2`) and `circle.time` (`r="48"`, `fill: none; stroke: currentColor; stroke-width: 2; stroke-dasharray: 301.59; stroke-dashoffset: calc(301.59 * (1 - var(--p)))`) → icon (`play` or `pause`, 28px; 18px in `--sm`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#FFFFFF` | `#2D2D2D` | none | none | `color var(--dur-medium) var(--ease-out-expo)` (observed) |
| Hover | `#FFFFFF`; `.progress circle { fill: rgba(255, 255, 255, 0.2) }` (observed) | `#191715` | `box-shadow: var(--shadow-lift)` | `scale(1.05)` | `transform var(--dur-medium) var(--ease-out-expo)` |
| Focus-visible | `#FFFFFF` | `#2D2D2D` | triple focus ring | none | — |
| Active / pressed | `#EAE8E4` | `#2D2D2D` | none | `scale(0.95)` | `var(--dur-micro)` |
| Dragging (`.is-dragging`, scrubber only) | `#FFFFFF` | `#2D2D2D` | `2px solid var(--color-cobalt)` | knob `scale(2)` (observed) | `var(--dur-micro)` |

### Input field (`.input-field`, observed `cl-m2-input-field`)

- **Anatomy:** `label.input-field` (`display: block; position: relative; min-height: var(--input-h); padding: var(--space-2) var(--space-5); border-radius: var(--radius-lg); background: var(--color-white); border: 1px solid transparent; transition: box-shadow var(--dur-medium) var(--ease-out-quart), border-color var(--dur-micro);`) → `span.input-label` (Body M, `color: var(--text-secondary)`, `position: absolute; left: var(--space-5); top: 50%; transform: translateY(-50%); transform-origin: left center; transition: transform var(--dur-medium) var(--ease-out-quart);`) → `input` (`position: absolute; left: var(--space-5); right: var(--space-5); bottom: 12px; height: 28px; border: 0; background: transparent; font: 400 var(--fs-body-l)/1 var(--font-sans); color: var(--color-ink);`) → sibling `p.validation-hint` (observed `a3-validation-hint`; Label 500, `margin-top: var(--space-2)`, hidden until `.is-active`).
- Floating label: when `.has-focus` or `.has-value` on the label, `.input-label { transform: translateY(-140%) scale(0.75); }`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#FFFFFF` | label `#68655F` | `1px solid transparent` | label centered | — |
| Hover | `#FFFFFF` | label `#68655F` | `box-shadow: var(--shadow-lift)` | none | 600ms `--ease-out-quart` (observed) |
| Focus-visible (`:focus-within`) | `#FFFFFF` | input `#2D2D2D` | `box-shadow: var(--shadow-lift)` + triple focus ring | label floats | 600ms `--ease-out-quart` |
| Active (has value) | `#FFFFFF` | `#2D2D2D` | none | label floats | — |
| Error (`.has-error`) | `#FFFFFF` | hint `#B81C21` | `1px solid #B81C21` (observed) | label floats | `border-color var(--dur-micro)` |

### Checkbox (`.check`, observed `cl-m3-selection-control`)

- **Anatomy:** `label.check` (`display: inline-flex; gap: var(--space-3); align-items: flex-start; cursor: pointer;`) → native `input[type=checkbox]` (`position: absolute; opacity: 0; pointer-events: none;` — observed technique; still focusable) → `span.check-box` (16px, `border: 1px solid var(--themed-foreground); border-radius: var(--radius-xs); position: relative; flex: none; margin-top: 2px;`, `::after` = check icon 12px, `transform: scale(0); transition: transform var(--dur-micro) var(--ease-out-expo);`) → `span.check-label` Body M.
- `input:checked + .check-box::after { transform: scale(1); }`; `input:checked + .check-box { background: var(--themed-foreground); color: var(--themed-background); }`; `input:focus-visible + .check-box` gets the triple ring.

### Multi-step form (`.ms-form`, observed `cl-o0-multi-step-form`)

- **Step indicator:** `div.step-indicator` (`display: flex; gap: var(--space-2); position: relative; margin-bottom: var(--space-4);`) with two `span` dots (`width: var(--step-size); height: var(--step-size); border: 1px solid var(--themed-foreground); border-radius: var(--radius-circle);`) and `::before` filled dot (`background: var(--color-cobalt); width/height: var(--step-size); border-radius: 50%; position: absolute; left: 0; top: 0; transform: translateX(calc(var(--step) * (var(--step-size) + 10px))); transition: transform var(--dur-small) var(--ease-out-expo) var(--dur-micro);` — observed `.3s cubic-bezier(.2,0,0,1) .2s`). `--step` is 0 or 1 (set by JS on the indicator). Observed size 1rem mobile → 1.3rem desktop: `--step-size: 13px` ≥ 1200 (spec override in the lg query).
- **Step 1 row:** `fieldset.ms-step[data-step="1"]` (`border: 0; padding: 0; margin: 0;`) — ≥ 800px `display: grid; grid-template-columns: 1fr auto; gap: var(--space-2); align-items: center;` (button `height: var(--input-h)`); below 800px stacked with `gap: var(--space-3)` and full-width button.
- **Step 2:** checkbox + hint + `Back` (outline) + `Subscribe` (primary) in a row (`gap: var(--space-2)`, `margin-top: var(--space-4)`).
- **Success:** `.ms-success` Display S copy `news.success`, focused on show.

### Scroll hint (`.scroll-hint`, observed `a4-scroll-hint`)

- `a.scroll-hint` `display: inline-flex; align-items: center; gap: var(--space-2); height: var(--btn-h-sm); padding: 0 var(--space-4); border: 1px solid var(--themed-border); border-radius: var(--radius-pill);` Label role; `span.hint-arrow` 16×16, `overflow: hidden`, arrow-down running `hint-bob` 1600ms infinite.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#2D2D2D` | `1px solid rgba(45, 45, 45, 0.25)` | none | `border-color var(--dur-micro)` |
| Hover | `#FFFFFF` | `#2D2D2D` | `1px solid rgba(45, 45, 45, 0.75)` | none | same |
| Focus-visible | transparent | `#2D2D2D` | triple focus ring | none | — |
| Active / pressed | `#D9D6D0` | `#2D2D2D` | same | `scale(0.97)` | `var(--dur-micro)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Social button (`.social-btn`)

- 56×56px circle (spec), `border: 1px solid var(--themed-border)`, `color: var(--themed-foreground)`, `overflow: hidden; position: relative; display: grid; place-items: center;` → `span.social-mono` (Label, 500, `letter-spacing: var(--track-label)`) → arrow-up-right SVG 20px absolutely centered at `translateY(100%)`, `opacity: 0`.
- Hover (`move-icon`, observed attribute): mono `translateY(-100%)`, `opacity 0`; arrow `translateY(0)`, `opacity 1`; background `var(--themed-foreground)`, color `var(--themed-background)`; 300ms `--ease-out-expo`. Focus-visible: triple ring. Active: `scale(0.94)`.

### Language switch (`.lang`)

- `button.lang` Label, `padding: var(--space-1) var(--space-2); border-radius: var(--radius-sm);` (observed `.work-tag` radius reused, spec). `aria-pressed="true"`: `background: var(--themed-foreground); color: var(--themed-background);` and plays `footer-label-bounce` once on selection. Visual only — no translation happens; clicking announces copy `footer.lang_note` via `aria-live`.

---
## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Drupal core | 10.6.9 | `/core/misc/drupal.js?v=10.6.9` | CMS runtime (`drupal.init.js`, `drupalSettingsLoader.js`) |
| jQuery | 3.7.1 | `/core/assets/vendor/jquery/jquery.min.js?v=3.7.1` | Drupal dependency only; not used by the marketing modules |
| `@lottiefiles/dotlottie-web` | 0.40.2 | `PACKAGE_NAME` / `PACKAGE_VERSION` strings in the player module; `dotlottie-player.wasm` (1.1 MB) | Renders `monks-launch.lottie` (nav logo) and `newsletter.lottie` (newsletter figure) via `<dotlottie-player>` |
| Custom Monks runtime | — | 70 hashed ES modules under `playwright/js/` | `a1-outline` word reveal, nav show/hide, quote video, deep dive, progress button, multi-step form, sticky filters |
| OneTrust Cookie Consent | 202601.1.0 | `otBannerSdk.js`, `otSDKStub.js` | Consent banner (excluded from the design) |
| Google reCAPTCHA | — | `recaptcha__en.js` | Form protection (excluded) |
| Google Tag Manager / GA4 / Google Ads | GTM container, 3 GA4 properties | `gtm.js`, `gtag/js` | Analytics (excluded) |
| Microsoft Clarity | 0.8.65 | `clarity.js` | Session recording (excluded) |
| HubSpot, Zaius, LinkedIn Insight, Optimizely | — | analytics/CDP scripts | Marketing tech (excluded) |
| GSAP / Three.js / Barba / Swup | — | 0 matches | Not used; one empty `webgl-container` exists only in an unused `h8-connect-header` |

**Build allowances**

- No third-party JavaScript. The sample loads only `../../js/media-monks/script.js`.
- dotLottie is replaced by two small 2D-canvas animations (hero flow lines, newsletter constellation) and the quote "orb" canvas, all in `script.js`.
- No analytics, cookie banner, reCAPTCHA, tag manager or A/B script, even as stubs.
- If any canvas context cannot be created (`getContext("2d")` returns null), the element keeps its CSS gradient background (each recipe has a static CSS fallback) and nothing errors.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `dot-in` | `playwright/css/main__7c11b9b6.css` (minified, n1-navigation block) | 200ms | `cubic-bezier(.2, 0, 0, 1)` | nav link hover / current |
| `dot-out` | same | 200ms | `cubic-bezier(.2, 0, 0, 1)` | nav link hover end |
| `subitem-dot-in` | same | 200ms | `cubic-bezier(.2, 0, 0, 1)` | menu-sheet link reveal |
| `footer-dot-in` | same (n2-footer block) | 200ms | `cubic-bezier(.2, 0, 0, 1)` | footer link hover |
| `footer-dot-out` | same | 200ms | `cubic-bezier(.2, 0, 0, 1)` | footer link hover end |
| `label-bounce` | same (cl-m4-select block) | 600ms | `cubic-bezier(.2, 0, 0, 1)` | filter count change (build use) |
| `footer-label-bounce` | same | 600ms | `cubic-bezier(.2, 0, 0, 1)` | language button selected (build use) |
| `hint-bob` | build (spec) | 1600ms | `cubic-bezier(.2, 0, 0, 1)` | infinite on `.hint-arrow svg` |
| `spin` | build (spec) | 800ms | `linear` | deep-dive spinner |

v1 lists the names, timings and easing but not the bodies (the bundle is minified to one line). Bodies below are written for the build (spec) to match the observed names, durations and usage.

```css
@keyframes dot-in {
  0%   { transform: scale(0); }
  100% { transform: scale(1); }
}
@keyframes dot-out {
  0%   { transform: scale(1); }
  100% { transform: scale(0); }
}
@keyframes subitem-dot-in {
  0%   { transform: translateX(-8px) scale(0); opacity: 0; }
  100% { transform: translateX(0) scale(1); opacity: 1; }
}
@keyframes footer-dot-in {
  0%   { transform: translateX(-6px) scale(0); }
  100% { transform: translateX(0) scale(1); }
}
@keyframes footer-dot-out {
  0%   { transform: translateX(0) scale(1); }
  100% { transform: translateX(6px) scale(0); }
}
@keyframes label-bounce {
  0%   { transform: translateY(0); }
  40%  { transform: translateY(-6px); }
  70%  { transform: translateY(2px); }
  100% { transform: translateY(0); }
}
@keyframes footer-label-bounce {
  0%   { transform: translateY(0); }
  40%  { transform: translateY(-4px); }
  100% { transform: translateY(0); }
}
@keyframes hint-bob {
  0%   { transform: translateY(-100%); }
  40%  { transform: translateY(0); }
  70%  { transform: translateY(0); }
  100% { transform: translateY(100%); }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### CSS transitions (observed, carried into the build)

| Selector (build) | Property | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `.input-field` | `box-shadow` | 600ms | `--ease-out-quart` | hover, focus-within |
| `.input-label` | `transform` | 600ms | `--ease-out-quart` | focus / value |
| `.progress-btn` | `color`, `transform` | 600ms | `--ease-out-expo` | hover |
| `.video-mask` | `transform` | 600ms | `--ease-out-expo` | hover / full mode |
| `.tag` | `background-color`, `color` | 200ms | `--ease-out-expo` | select |
| `.step-indicator::before` | `transform` | 300ms, delay 200ms | `--ease-out-expo` | step change |
| `.dd-spinner` | `opacity` | 300ms | `linear` | deep dive loading |
| `#site-nav` | `transform` | 200ms | `--ease-out-expo` | scroll direction |

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| dotLottie 0.40.2 (observed) | Nav logo launch animation | first paint | Build: none (wordmark is static text) |
| dotLottie 0.40.2 (observed) | Newsletter illustration | in view | Build: `constellation` canvas |
| Custom `a1-outline` (observed) | Per-word reveal | element enters viewport | Build: `word-reveal` |
| Custom `monk-logo` (observed) | Hero mark flight | first paint | Build: `mark-fly` + `mark-fill` |
| Custom `n1-navigation` (observed) | Show/hide nav, `is-negative` | scroll | Build: Behavior → Navigation |
| Custom `c20-deep-dive` (observed) | Case-study overlay | tile click | Build: `dd-open` / `dd-close` |
| Custom `o22-monk-quote-video` (observed) | Circular video full mode | click | Build: `quote-full` |
| Custom `m23-progress-button` (observed) | Ring progress | video `timeupdate` | Build: `--p` updated per frame |
| Custom `cl-o0-multi-step-form` (observed) | Step indicator slide | step change | Build: CSS transition on `--step` |

Build timelines (times relative to the trigger):

**`page-load`** (trigger: `DOMContentLoaded` + `document.fonts.ready`, max wait 1500ms)
1. 0ms: `html` gains `is-ready`.
2. 0 → 1200ms: `mark-fly` on `.hero-mark`: `transform: translate(150%, -100%) rotate(-5deg) scale(0.3)` → `translate(0, 0) rotate(0) scale(1)`, `--ease-out-expo`. Observed start transform. The curved path comes from animating `translate` and `rotate` as separate CSS properties with different easings: `translate` 1200ms `--ease-out-expo`, `rotate` and `scale` 1200ms `--ease-out-quart` (spec).
3. 900 → 1500ms: `mark-fill`: `.mark-fill` `opacity 0 → 1`, `.mark-outline` `opacity 1 → 0`, `--ease-out-expo` (observed outline → filled swap).
4. 200ms: `word-reveal` on `#hero h1` (each word `translateY(var(--reveal-distance)) → 0`, `opacity 0 → 1`, 600ms `--ease-out-expo`, stagger `--stagger-word` 40ms).
5. 700ms: `fade-up` `.hero-tagline` (`translateY(24px) → 0`, `opacity 0 → 1`, 600ms).
6. 900ms: `fade-up` `.hero-media`; 1100ms `fade-up` `.scroll-hint`.

**`word-reveal`** (`[data-split="words"]` outside the hero; IO `threshold: 0.25`, `rootMargin: "0px 0px -10% 0px"`, once)
- Each `.word`: `transform: translateY(100px) → translateY(0)` (observed distance), `opacity 0 → 1`, 600ms `--ease-out-expo`, delay `index × 40ms`. The `.word-mask` clips overflow so words rise from below their own line.

**`fade-up`** (`[data-reveal]`, IO `threshold: 0.15`, once): `translateY(40px) → 0`, `opacity 0 → 1`, 600ms `--ease-out-expo`; `data-delay` adds ms.

**`tile-in`** (`.work-tile`, `.cg-tile`, IO 0.15): `translateY(60px) → 0`, `opacity 0 → 1`, 1200ms `--ease-out-expo`; within a row the second tile +120ms.

**`mask-in`** (`.video-mask`, IO 0.3): `scale(0.8) → scale(1)`, 1200ms `--ease-out-expo`.

**`ring-in`** (`#contact`, IO 0.3): ring 1 then ring 2 (+120ms): `scale(0.6) → 1`, `opacity 0 → 1`, 1200ms `--ease-out-expo` (keep `translateY(-50%)` in both transforms).

**`filter`** (chip click): matching tiles: if hidden, remove `hidden`, then `opacity 0 → 1` 300ms; non-matching: `opacity 1 → 0` 300ms, then `hidden`. `.filter-count` text updates and plays `label-bounce` (600ms).

**`dd-open`** (deep dive): 0ms remove `hidden`; 0 → 300ms mask `opacity 0 → 0.92`; 0 → 300ms spinner `opacity 0 → 1` (visible 400ms total); 400ms spinner `opacity → 0`; 400 → 1000ms panel `translateY(100%) → 0` `--ease-out-expo`. **`dd-close`**: panel `translateY(0 → 100%)` 600ms, mask `→ 0` 300ms starting at 300ms, `hidden` at 600ms.

**`quote-full`** (open): `.quote-full` shown; mask element `scale(0.6) → scale(0.9)` sized to `min(80vmin, 640px)` (observed scale .9), 600ms `--ease-out-expo`; background `opacity 0 → 1` 300ms.

**`nav-hide` / `nav-show`**: `transform` 200ms `--ease-out-expo`.

**Canvas loops** (`flow-loop`, `orb-loop`, `constellation`): see Behavior & State; all paused off-screen and under reduced motion.

### Page transitions

None on the original (Drupal full page loads; the word reveal re-runs on each load). The sample is one page; in-page anchors scroll with `scroll-behavior: smooth` (disabled under reduced motion) and an offset of `scroll-margin-top: var(--nav-h)` on every section.

---

## Behavior & State

### Bootstrap

- **Elements:** `html`.
- **State:** add `js` to `html` as the first statement; `const reduced = matchMedia("(prefers-reduced-motion: reduce)")`; `const desktop = matchMedia("(min-width: 1200px)")`.
- **Pseudo-code:** `init()` on `DOMContentLoaded` runs, each inside `try { } catch (e) { }`: `splitWords()`, `initNav()`, `initMenuSheet()`, `initReveals()`, `initHeroMark()`, `initFlowCanvas()`, `initFilters()`, `initDeepDive()`, `initQuoteVideo()`, `initForm()`, `initConstellation()`, `initLang()`.
- **Edge cases:** CSS hides reveal start states only under `html.js`. A **failsafe** (spec) adds `.is-in` to every remaining reveal target 4000ms after `load` if `IntersectionObserver` is missing, and on `beforeprint`, so content is never left invisible (the cheap build left four sections blank in a full-page capture).

### Word split

- **Elements:** `[data-split="words"]`.
- **Pseudo-code:** for each element: `text = el.textContent.trim()`; `el.setAttribute("aria-label", text)`; replace children with, per word, `<span class="word-mask" aria-hidden="true"><span class="word" style="--i:N">word</span></span>` joined by single spaces (text nodes). `N` counts words in that element.
- **CSS:** `html.js [data-split] .word { display: inline-block; transform: translateY(var(--reveal-distance)); opacity: 0; transition: transform var(--dur-medium) var(--ease-out-expo), opacity var(--dur-medium) var(--ease-out-expo); transition-delay: calc(var(--i) * var(--stagger-word)); } [data-split].is-in .word { transform: none; opacity: 1; }`.
- **Edge cases:** do not split again on resize; reduced motion → `.is-in` immediately, no transition.

### Navigation (show/hide + negative)

- **Elements:** `#site-nav`, all `section`/`footer` with a theme class.
- **State:** `lastY = 0`, `hidden = false`, `negative = false`, `ticking = false`.
- **Events:** `scroll` (passive) → rAF-throttled `update()`; `focusin` on the nav → force show.
- **Pseudo-code:**
  1. `y = scrollY; dy = y - lastY;`
  2. If `y < 120` → show. Else if `dy > 4` → hide (`.is-hidden`). Else if `dy < -4` → show.
  3. Never hide while the menu sheet or a modal is open, or while focus is inside the nav.
  4. Probe: element at `document.elementsFromPoint(innerWidth / 2, navHeight + 1)` → closest `[class*="theme-"]` ancestor that is not the nav; `negative = /theme-(dark|ink)/.test(className)`; toggle `.is-negative`.
  5. `lastY = y`.
- **Edge cases:** reduced motion → nav never hides (stays visible), color swap instant. Touch scrolling uses the same logic.

### Menu sheet (< 1200px)

- **Elements:** `.nav-menu-btn`, `#menu-sheet`, `.menu-close`, `.sheet-link`.
- **State:** `open = false`; `html.menu-open` (sets `overflow: hidden` on `body`).
- **Events:** button click → open; close button / Escape / sheet link click → close; `desktop.change` to true → close.
- **Pseudo-code:** open: `hidden = false`, `aria-expanded="true"`, focus first link after 50ms, trap Tab within the sheet. Close: reverse, focus back to `.nav-menu-btn` (except after a link click, where focus goes to the target section).

### Hero mark

- **Elements:** `.hero-mark`, `.mark-outline`, `.mark-fill`.
- **Pseudo-code:** add `.is-flying` after `page-load` step 1 (CSS transitions in Animations). Reduced motion: the mark renders filled and in place from the start.

### Flow canvas (hero media, stand-in for the hero video)

- **Elements:** `canvas.flow-canvas`, `.hero-media .progress-btn`.
- **State:** `playing = !reduced.matches`; `t = 0`; `loop = 12` s (progress ring length).
- **Drawing (each frame):** clear; fill `linear-gradient(180deg, #F4F2EE 0%, #EAE8E4 55%, #D9D6D0 100%)`; draw 7 lines `k = 0..6`: path across the width in 48 segments, `y = h × (0.25 + k × 0.08) + sin(x / w × 2π × (1 + k × 0.15) + t × (0.3 + k × 0.05)) × h × 0.06`; stroke `rgba(45, 45, 45, 0.18)` width 1.5 (k = 3 uses `#2861C5` at alpha 0.6, width 2); one 6px `#2D2D2D` dot rides line 3 at `x = (t × 0.08 % 1) × w`.
- **Progress:** `--p = (t % loop) / loop` on the button.
- **Events:** button click → toggle `playing`, `aria-pressed`, icon play/pause, `aria-label` copy `hero.play` / `hero.pause`. IO pauses when off-screen. Resize → rescale canvas to box × `min(devicePixelRatio, 2)`.
- **Edge cases:** reduced motion → one static frame, button shows play; pressing it still starts the loop (user choice). No-canvas → static CSS gradient.

### Work filters

- **Elements:** `.tag`, `.work-grid li[data-category]`, `.filter-count`.
- **State:** `active = "all"`.
- **Events:** chip click → set `aria-pressed="true"` on it, `false` on others; run `filter` animation; count text = copy `work.count` with `{n}` = visible tiles. Arrow keys Left/Right move focus between chips (roving `tabindex`, spec).
- **Overflow:** on load and resize, `.tag-list.has-overflow` when `scrollWidth > clientWidth + 1`.
- **Edge cases:** "All" shows all six; any category with zero matches cannot happen (each chip maps to at least one tile; see Copy deck categories).

### Deep dive

- **Elements:** `.work-tile[data-dd]`, `.cg-tile`, `#deep-dive`, `.dd-close`, `.dd-mask`.
- **State:** `open = false`; `opener = null`.
- **Events:** tile click → `preventDefault`, fill the panel from the clicked tile (category, title, art class) plus copy `dd.p1`, `dd.p2`, `dd.facts`, then `dd-open`; close button, Escape, or click on `.dd-mask` → `dd-close`.
- **Pseudo-code:** on open: `opener = tile`, `body.style.overflow = "hidden"`, focus `.dd-close` after the panel finishes (1000ms; immediately under reduced motion), trap Tab inside `.dd-panel`. On close: restore overflow, focus `opener`.
- **Edge cases:** reduced motion → no spinner, panel appears without translate.

### Quote video (circular mask)

- **Elements:** `.video-mask`, `canvas.orb-canvas`, `.quote-full`, `.quote-scrubber`, `.quote-full-close`, `.quote-time`.
- **State:** `full = false`, `playing = true`, `time = 0`, `duration = 48` s (spec).
- **Orb drawing (idle, each frame):** radial gradient centre `#3A3632` → edge `#191715`; 3 concentric rings (radius 0.28 / 0.38 / 0.46 × size) stroked `rgba(234, 232, 228, 0.35)` with dash `[2, 6]`, `[12, 8]`, `[1, 4]`, rotating at 0.05 / −0.03 / 0.02 rad per second; a 10px bone dot at the centre; two 5px bone dots orbiting the outer rings; one 5px `#2861C5` dot on the middle ring. Canvas element at `opacity: 0.4` in idle (observed idle-video opacity), `1` in full mode.
- **Events:** `.video-mask` click → full mode (`.quote-full` shown with `role="dialog"`, `aria-modal="true"`, `quote-full` timeline, focus to `.quote-scrubber`); progress ring = `time / duration`; `.quote-time` text `mm:ss / 00:48` in tabular numbers. Scrubber: pointer drag around the ring sets `time` from the angle (`atan2`), adds `.is-dragging`; keyboard Left/Right ±5 s, Home/End; Space toggles play. Escape or `.quote-full-close` → exit, focus back to `.video-mask`.
- **Edge cases:** reduced motion → rings static, time still advances when playing; touch drag supported via Pointer Events (`touch-action: none` on the scrubber).

### Multi-step newsletter form

- **Elements:** `.ms-form`, `.step-indicator`, steps 1–2, `.ms-success`, inputs, `.validation-hint`.
- **State:** `step = 0`; `.input-field` classes `has-focus`, `has-value`, `has-error`.
- **Events:** input `focus`/`blur`/`input` → toggle `has-focus` / `has-value`; Continue (step 1) → validate email (`input.checkValidity()`); Back → step 0; submit (step 2) → validate checkbox; Enter in the email field = Continue.
- **Pseudo-code:** invalid email → `has-error`, hint `.is-active` with copy `news.error_email`, `aria-invalid="true"`, `aria-describedby` → hint. Valid → hide step 1, show step 2, `--step: 1`, focus the checkbox, live region copy `news.step2_sr`. Submit with box unchecked → hint copy `news.error_consent`. Valid → hide steps, show `.ms-success` (copy `news.success`), focus it. No network request.
- **Edge cases:** no-JS → the form shows step 1 only and the button `type="button"` does nothing; acceptable for a sample (spec).

### Newsletter illustration (constellation, stand-in for `newsletter.lottie`)

- **Elements:** `canvas.constellation`.
- **State:** 18 nodes from seeded PRNG `mulberry32(42)` with positions in `[0.1, 0.9]` of the box; `drawn = 0` (0…1).
- **Drawing:** background `#FFFFFF`; on first visibility (IO 0.3) `drawn` eases 0 → 1 over 2000ms (`--ease-out-expo` curve as `1 - (1 - t)^4`); connect each node to its 2 nearest neighbours with lines `rgba(45, 45, 45, 0.35)` width 1, each line drawn up to `drawn` of its length; nodes 3px `#2D2D2D`; 3 nodes 5px `#2861C5`; afterwards nodes drift ±4px on `sin(t × 0.5 + i)`. Pause off-screen; reduced motion → draw the final state once.

### Language switch and misc.

- `.lang` click → set `aria-pressed`, play `footer-label-bounce`, announce copy `footer.lang_note` in a polite live region. No navigation.
- All `href="#"` links `preventDefault()`.
- Year in `footer.copyright` is static text (no date script).

---
## Assets

Inventory from the v1 dump (`tools/tmp/media-monks/playwright/`), condensed. None of it may be used by the build.

### 3D models

None observed (no `.glb`, `.gltf`, `.obj`, `.fbx`, `.usdz`). The `webgl-container` in `h8-connect-header` is empty and that header is not on the homepage.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Helvetica Now | 400, 500 | woff2 + woff | `playwright/fonts/5c2e1d99.woff2`, `882730d9.woff2` | yes (licensed) |
| Helvetica Now Extended | 800 | woff2 + woff | `playwright/fonts/4a5b76d5.woff2` | yes (licensed) |
| Morian Trial | 400, 400 italic | base64 woff2 inside `main__7c11b9b6.css` | inline CSS | yes (embedded) |
| Caveat | 400 | woff2 + woff | referenced `/static/fonts/7202a0e3.woff2` (not in dump) | yes |
| Roboto | 400, 500, 700 | woff / woff2 | OneTrust stylesheet only | no (Google) |

All brand faces use `font-display: swap` (observed).

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/MarketingOrchestration-Monks-Main-2.png__e8b2c664.webp` | WebP | not observed | not observed | monks.com CDN | case thumbnail |
| `images/Monks-GlassBoxMedia-Hatch.png__678c1870.webp` | WebP | n/o | n/o | CDN | case thumbnail |
| `images/Monks-Heinz-Mustard-RealTimeBrands.png__e4274b18.webp` | WebP | n/o | n/o | CDN | case thumbnail |
| `images/Monks-TechTransformation-main_0.png__322d01ee.webp` | WebP | n/o | n/o | CDN | case thumbnail |
| `images/logo_48__c1452452.png` | PNG | 48×48 | n/o | CDN | small brand mark |
| `images/c__2f8f6838.gif`, `counters__49af7bec.gif` | GIF | n/o | n/o | CDN | tracking/counter pixels |
| OG image `monks-hero-image-16x9.jpg` | JPEG | 1200×630 | n/o | monks.com styles path | social card |

### SVGs & icons

- 134 inline `<svg>` in the rendered homepage: icon set on `viewBox="0 0 70 70"`, wordmark on `viewBox="0 0 99 21"` (word + period), progress circles on `viewBox="0 0 100 100"`.
- Standalone SVGs in the dump are only OneTrust's (`ot_guard_logo`, `powered_by_logo`); a "thinking" lockup SVG is referenced as a CSS background on another route.
- Icon names observed: `dot-monks-logo`, `instagram`, `linkedin`, `twitter`, `tiktok`, location button icons.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `media/Monks.Flow-Home__1c4b7aac.mp4` | MP4 H.264 | hero long-form loop, `muted autoplay loop playsinline preload="metadata"`, class `fit-cover border-radius` |
| (not in dump) sizzle 1280×720 MP4 | MP4 | hero idle teaser at `opacity: 0.4` |
| (not in dump) personalization MP4 pair | MP4 | `idle-video` + `full-video` for the circular quote player |

Lottie (observed): `other/monks-launch__46db6445.lottie` (4,318 B, nav logo), `other/newsletter__a915e4f1.lottie` (260,298 B), `other/dotlottie-player__49a778a2.wasm` (1,171,410 B).

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| "monks." wordmark SVG | Text wordmark | `a.nav-logo` text "monks.", Archivo 800, `font-stretch: 125%`, 28px (footer 44px), `letter-spacing: 0`, `color: var(--themed-foreground)`. No SVG, no tracing. |
| Hero letter mark (outline → filled) | Abstract three-bar SVG | `viewBox="0 0 120 120"`, rects `(8,40,28,72)`, `(46,8,28,104)`, `(84,28,28,84)`, all `rx="14"`; outline copy stroke 3px `currentColor`, fill copy `currentColor` |
| Nav `monks-launch.lottie` | none | static wordmark |
| Hero video (Flow + sizzle) | `flow-canvas` + CSS fallback "flow panel" | fallback: `background: linear-gradient(180deg, #F4F2EE 0%, #EAE8E4 55%, #D9D6D0 100%);` canvas lines per Behavior |
| Quote portrait video (circle) | `orb-canvas` + CSS fallback "portrait orb" | fallback: `background: radial-gradient(circle at 50% 45%, #3A3632 0%, #191715 70%);` plus `repeating-radial-gradient(circle at 50% 50%, transparent 0 46px, rgba(234, 232, 228, 0.12) 46px 47px)` layered on top |
| Newsletter Lottie | `constellation` canvas | white panel, 18 nodes, nearest-neighbour lines (Behavior) |
| Case thumbnails (work tiles) | CSS art `art-1` … `art-6` | list below |
| Content-grid thumbnails | CSS art `cg-1` … `cg-4` | list below |
| Article images | CSS art `th-1` … `th-3` | list below |
| Discipline visuals | inline SVG `tav-1` … `tav-3` | list below |
| Social icons (platform logos) | Text monograms in circles | `IG`, `IN`, `X`, `TT`, Label 500 |
| Favicon | inline SVG data URI | `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%232D2D2D'/%3E%3Ccircle cx='24' cy='22' r='3' fill='%23EAE8E4'/%3E%3C/svg%3E">` |

Art recipes (each class is applied to an absolutely positioned `div` filling its frame):

| Class | Recipe |
| --- | --- |
| `art-1` | `repeating-conic-gradient(from 0deg at 50% 55%, #191715 0deg 9deg, #EAE8E4 9deg 18deg)` |
| `art-2` | `radial-gradient(circle at 30% 70%, #2861C5 0 12%, transparent 12.5%), radial-gradient(circle at 62% 30%, #68655F 0 7%, transparent 7.5%), radial-gradient(circle at 80% 62%, #191715 0 13%, transparent 13.5%), linear-gradient(135deg, #F4F2EE 0%, #D9D6D0 100%)` |
| `art-3` | `repeating-linear-gradient(115deg, #191715 0 14px, #2D2D2D 14px 16px), linear-gradient(180deg, #191715 0%, #2861C5 140%)`, `background-blend-mode: screen` |
| `art-4` | `radial-gradient(ellipse 60% 80% at 50% 110%, #EAE8E4 0 60%, transparent 61%), linear-gradient(160deg, #2861C5 0%, #1F4FA6 45%, #191715 100%)` |
| `art-5` | `radial-gradient(ellipse 14% 22% at 22% 45%, #EAE8E4 0 98%, transparent 100%), radial-gradient(ellipse 14% 22% at 42% 50%, #68655F 0 98%, transparent 100%), radial-gradient(ellipse 14% 22% at 62% 55%, #2861C5 0 98%, transparent 100%), #191715` |
| `art-6` | `repeating-linear-gradient(90deg, #2D2D2D 0 6px, #EAE8E4 6px 14px)` with `mask-image: linear-gradient(180deg, #000000 0%, #000000 70%, transparent 100%)` over a `#D9D6D0` frame |
| `cg-1` | `conic-gradient(from 200deg at 30% 60%, #2861C5, #191715, #68655F, #2861C5)` |
| `cg-2` | `linear-gradient(135deg, #D9D6D0 0%, #A8A49C 50%, #2D2D2D 100%)` |
| `cg-3` | `repeating-radial-gradient(circle at 80% 20%, #191715 0 10px, #2D2D2D 10px 20px)` |
| `cg-4` | `linear-gradient(90deg, #191715 0%, #2861C5 50%, #EAE8E4 100%)` |
| `th-1` | `linear-gradient(200deg, #EAE8E4 0%, #A8A49C 100%)` with a centred 40 % circle `radial-gradient(circle at 50% 50%, #2D2D2D 0 20%, transparent 20.5%)` layered on top |
| `th-2` | `repeating-linear-gradient(0deg, #D9D6D0 0 18px, #EAE8E4 18px 36px)` + `radial-gradient(circle at 70% 40%, #2861C5 0 14%, transparent 14.5%)` on top |
| `th-3` | `linear-gradient(135deg, #191715 0%, #2D2D2D 60%, #68655F 100%)` |

Discipline SVGs (`viewBox="0 0 200 250"`, `fill` colors as listed, on `--bg-subtle`):
- `tav-1`: three overlapping circles `cx=70/100/130 cy=125 r=50`, fills `#2D2D2D`, `#68655F` at 0.8 opacity, `#2861C5` at 0.85 opacity.
- `tav-2`: 6 bars `x=30+24i`, `width=14`, heights 40/90/60/140/110/170 from `y=210` upward, `rx=7`, fill `#2D2D2D`; bar 4 fill `#2861C5`.
- `tav-3`: a 3×3 grid of 36px squares starting `(37, 62)` with 12px gaps, `rx=8`, fill `#2D2D2D`; centre square `#2861C5`; corner squares `fill="none" stroke="#2D2D2D" stroke-width="2"`.
- Hover on `.tav`: shapes shift `translateY(-6px)` with 60ms stagger (`shape-drift`, 600ms `--ease-out-expo`).

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Easing: `--ease-out-expo` `cubic-bezier(.2, 0, 0, 1)` for nearly everything (nav, reveals, masks, progress, icons); `--ease-out-quart` `cubic-bezier(.19, 1, .22, 1)` for form fields and elevation shadows. `linear` only for the spinner.
- Durations: micro `--dur-micro` 200ms (dots, chips, nav slide), small `--dur-small` 300ms (opacity reveals, step dot, icon move), medium `--dur-medium` 600ms (word reveal, inputs, masks, progress), large `--dur-large` 1200ms (tile entry, mark flight, ring entry, art zoom).
- Distances: words 100px (observed), fade-up 40px, tiles 60px, icon moves 100 % of their 20px box.
- Restraint: color never animates on default buttons (observed); hover feedback is movement (icons) and elevation (`--shadow-lift`).

### Specific behaviors

- **Nav:** hides after scrolling down 4px past y = 120px; shows on any upward scroll; turns negative over dark sections in 300ms.
- **Nav link:** dot scales in on hover (`dot-in`, 200ms), out on leave (`dot-out`).
- **Buttons:** icon pair slides one icon-width right in 300ms; primary gains `--shadow-lift`.
- **Chips:** selected chip fills ink in 200ms; filter fades tiles 300ms.
- **Work tile:** art zooms to 1.05 over 1200ms; frame lifts with `--shadow-lift`; icon button fills.
- **Quote mask:** hover `scale(1.02)` 600ms; click expands to full mode (scale to 0.9 of the viewport box).
- **Inputs:** label floats up 600ms quart; field gains `--shadow-lift`.
- **Hero mark:** curved entry 1200ms then outline-to-fill crossfade.
- **Scroll hint:** arrow drops through its box every 1600ms.

### Reduced motion

The original has no `prefers-reduced-motion` handling (observed gap). The build MUST add:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
  html.js [data-split] .word,
  html.js [data-reveal],
  html.js .work-tile,
  html.js .cg-tile { transform: none !important; opacity: 1 !important; }
  #site-nav.is-hidden { transform: none; }
  .hero-mark .mark-fill { opacity: 1; }
  .hero-mark .mark-outline { opacity: 0; }
}
```

JS (`reduced.matches`): no word/tile animations (add `.is-in` at once), nav never hides, hero mark placed and filled, canvases draw one frame (hero flow canvas can still be started by its play button), deep dive without spinner/slide, smooth scroll off. Listen to `reduced.addEventListener("change", …)` and stop running loops when it turns on.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (base) | none (default, mobile-first) | 18px | 1 (grid children full width) | stacked layouts, menu sheet, chips 40px, display L 45px / M 36px |
| sm | `(min-width: 480px)` | 18px | 1 | no layout change (observed only on another route) |
| md | `(min-width: 800px)` | 18px | 2–3 | tiles 2-up, bundle and thoughts 3-up, form row side by side, CTA rows horizontal, filter count visible, footer bottom in one row |
| lg | `(min-width: 1200px)` | `--gutter` (≈ 20px at 1280) | 12 | inline nav links, o17 label/title side by side, quote 2 columns, content grid asymmetric, chips 70px, nav 80px, display sizes scale |
| xl | `(min-width: 1440px)` | 25.3px at 1440 | 12 | display formula 2 (72px / 57.6px at 1440) |
| 2xl | `(min-width: 1920px)` | 40px | 12 | display caps 100px / 80px |

Per section:

- **Nav:** < 1200 shows wordmark + Subscribe + Menu; < 360px Subscribe hidden; links in the sheet.
- **Hero:** mark 88px top-right < 1200; media 4:5 < 800, 16:9 ≥ 800; title wraps to ≤ 7 lines at 320px (45px type).
- **Work:** chips scroll horizontally with edge fade; tiles 1 → 2 → asymmetric 12-col.
- **Quote:** stacked < 1200; mask max 420px.
- **Disciplines / Thinking:** 1 column < 800, 3 columns ≥ 800.
- **Latest:** single column of 280px tiles (D 220px) < 1200.
- **Contact:** buttons full width < 800; rings larger and further right.
- **Newsletter:** visual below the form < 1200; input/button stacked < 800.
- **Footer:** stacked < 1200; bottom row stacks < 800.
- **320px rule:** no horizontal overflow at 320px: the only horizontally scrolling element is `.tag-list` (contained, `overflow-x: auto`); `.contact-ring` elements sit inside `#contact { overflow: hidden; }`; long headings use `overflow-wrap: break-word`; at 320 the display-L 45px extended words (longest copy word 8 letters) fit in 284px.
- **Touch (`(hover: none)`):** tile icon buttons render filled (hover state) so the affordance is visible; social monograms stay (no move-icon); work-tile art does not zoom; nav link dots show only for the current section.

---

## Content & Voice

- **Tone:** confident, direct, a little playful in asides; speaks in "we" for the agency and "you" for the client.
- **Sentence length:** headlines 4–9 words; labels 1–4 words; body one or two short sentences.
- **Capitalization:** sentence case everywhere (headings, labels, buttons); no uppercase styling.
- **Punctuation:** minimal; no em dashes in display lines; periods omitted on headlines; question marks allowed in the contact band; curly quotes around the leadership quote.
- **CTA vocabulary (build wording):** "Subscribe", "Menu", "See the full list", "Read more" style verbs ("Continue reading" class), "Get in touch", "See our work", "Continue", "Back".
- The handwritten tagline is lowercase and ends with a period (spec, mirrors observed casual aside).
- Never paste the original's headlines; all copy below is written for the build.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Monks — agency homepage sample build | 36 |
| `meta.description` | meta description | A one-page study of an agency homepage: paired-tone sections, extended display type, word reveals and circular media. | 117 |
| `skip` | `.skip-link` | Skip to content | 15 |
| `nav.logo` | `.nav-logo`, `.footer-logo` | monks. | 6 |
| `nav.logo_label` | `.nav-logo` aria-label | monks home | 10 |
| `nav.label` | `.nav-links` aria-label | Primary navigation | 18 |
| `nav.link1` | nav link 1 | Work | 4 |
| `nav.link2` | nav link 2 | Expertise | 9 |
| `nav.link3` | nav link 3 | Thinking | 8 |
| `nav.link4` | nav link 4 | Contact | 7 |
| `nav.cta` | nav primary button | Subscribe | 9 |
| `nav.menu` | `.nav-menu-btn` | Menu | 4 |
| `menu.label` | `#menu-sheet` aria-label | Site menu | 9 |
| `menu.close` | `.menu-close` aria-label | Close menu | 10 |
| `hero.label` | `#hero .component-label` | Creative, media and tech in one team | 36 |
| `hero.title` | `#hero h1` | Outpace the feed with work that sticks | 38 |
| `hero.tagline` | `.hero-tagline` | we build the bits people stop scrolling for. | 44 |
| `hero.pause` / `hero.play` | hero progress button aria-label | Pause animation / Play animation | 15 / 14 |
| `hero.scroll` | `.scroll-hint` | Scroll | 6 |
| `work.label` | `#work .component-label` | Featured work | 13 |
| `work.title` | `#work-title` | Proof that travels well | 23 |
| `work.cta` | `#work .cta-wrapper .btn` | See the full list | 17 |
| `work.filter_label` | `.tag-list` aria-label | Filter projects by discipline | 29 |
| `work.chips` | `.tag` × 6 | All · AI · Brand · Commerce · Data · Media | 3 / 2 / 5 / 8 / 4 / 5 |
| `work.count` | `.filter-count` | Showing {n} of 6 | 16 |
| `work.items[0]` | tile 1 (commerce) | Commerce / Lumen Grocers rebuilt checkout in eight days | 8 / 44 |
| `work.items[1]` | tile 2 (media) | Media / Arcfield Radio turned listeners into a live choir | 5 / 49 |
| `work.items[2]` | tile 3 (ai) | AI / A bank concierge that understands local slang | 2 / 45 |
| `work.items[3]` | tile 4 (brand) | Brand / Velo & Pike relaunched a 90-year-old bicycle brand | 5 / 50 |
| `work.items[4]` | tile 5 (data) | Data / Tidewell Health mapped 40 million signals into one view | 4 / 55 |
| `work.items[5]` | tile 6 (media) | Media / Quarry Sound streamed one festival to 12 cities | 5 / 47 |
| `quote.label` | `#quote .component-label` | Monk of the month | 17 |
| `quote.title` | `#quote-title` | The people behind the pixels | 28 |
| `quote.open_label` | `.video-mask` aria-label | Play the interview in full view | 31 |
| `quote.text` | `.quote-text` | Good ideas get you a meeting. Good systems get you the second one. | 66 |
| `quote.name` | `.quote-name` | Ines Okafor-Lind | 16 |
| `quote.role` | `.quote-role` | Executive producer, motion | 26 |
| `quote.close` | `.quote-full-close` aria-label | Close interview | 15 |
| `quote.scrub_label` | `.quote-scrubber` aria-label | Interview position | 18 |
| `disc.label` | `#disciplines .component-label` | What we do | 10 |
| `disc.title` | `#disc-title` | Three crafts, one bench | 23 |
| `disc.subtext` | `#disciplines .subtext` | Strategy, production and engineering sit at the same table from the first sketch. | 81 |
| `disc.items[0]` | block 1 title / body / link | Content at speed / Campaign assets in every size, built from one master system and shipped in days. / How we produce | 16 / 80 / 14 |
| `disc.items[1]` | block 2 | Data you can use / Measurement that ends in a decision, not a dashboard nobody opens. / How we measure | 16 / 66 / 14 |
| `disc.items[2]` | block 3 | Platforms that last / Sites, apps and stores designed to grow with the brand that runs them. / How we build | 19 / 70 / 12 |
| `latest.label` | `#latest .component-label` | Latest work | 11 |
| `latest.title` | `#latest-title` | Fresh off the bench | 19 |
| `latest.items[0]` | tile A | Campaign / A winter launch filmed in a single afternoon | 8 / 44 |
| `latest.items[1]` | tile B | Commerce / Same-day drops for a sneaker co-op | 8 / 34 |
| `latest.items[2]` | tile C | AI / Product photos generated on brand | 2 / 33 |
| `latest.items[3]` | tile D | Platform / One design system for nine regional sites | 8 / 41 |
| `think.label` | `#thinking .component-label` | Featured thoughts | 17 |
| `think.title` | `#think-title` | Ideas worth borrowing | 21 |
| `think.cta` | `#thinking .cta-wrapper .btn` | All articles | 12 |
| `think.read` | card button | Continue reading | 16 |
| `think.items[0]` | card 1 meta / title | Report · 12 Mar 2026 / What changes when every asset is generated on demand | 20 / 52 |
| `think.items[1]` | card 2 | Opinion · 28 Feb 2026 / Stop briefing for channels and start briefing for moments | 21 / 57 |
| `think.items[2]` | card 3 | Guide · 9 Feb 2026 / A practical checklist for testing creative with real data | 18 / 57 |
| `contact.label` | `#contact .component-label` | Work with us | 12 |
| `contact.title` | `#contact-title` | Got a brief that refuses to sit still? | 38 |
| `contact.cta1` | primary button | Get in touch | 12 |
| `contact.cta2` | outline button | See our work | 12 |
| `news.label` | `#newsletter .component-label` | Newsletter | 10 |
| `news.title` | `#news-title` | Stay a step ahead | 17 |
| `news.subtext` | `#newsletter .subtext` | One short note a month on craft, tech and the work behind it. | 61 |
| `news.input` | `.input-label` | Email address | 13 |
| `news.continue` | step 1 button | Continue | 8 |
| `news.consent` | checkbox label | Send me the monthly note. This is a sample form; nothing is stored. | 67 |
| `news.back` | step 2 outline button | Back | 4 |
| `news.submit` | step 2 primary button | Subscribe | 9 |
| `news.error_email` | validation hint | Enter a valid email address, like name@studio.example. | 54 |
| `news.error_consent` | validation hint | Tick the box to continue. | 25 |
| `news.step2_sr` | live region | Step 2 of 2 | 11 |
| `news.success` | `.ms-success` | You are on the list. See you next month. | 40 |
| `footer.note` | `.footer-brand p` | A sample build studying an agency homepage. | 43 |
| `footer.nav_label` | footer nav aria-label | Footer navigation | 17 |
| `footer.links` | footer links × 5 | Work · Expertise · Thinking · Contact · Careers | 4 / 9 / 8 / 7 / 7 |
| `footer.social` | social buttons × 4 (mono / label) | IG / Instagram (opens nothing) · IN / LinkedIn (opens nothing) · X / X (opens nothing) · TT / TikTok (opens nothing) | — |
| `footer.copyright` | `.copyright-copy` | © 2026 monks. sample build | 26 |
| `footer.lang_label` | `.lang-switch` aria-label | Language | 8 |
| `footer.lang_note` | live region | Language options are for show in this sample. | 45 |
| `footer.privacy` | `.footer-privacy` | Privacy | 7 |
| `dd.close` | `.dd-close` aria-label | Close case study | 16 |
| `dd.p1` | deep dive paragraph 1 | We started with a two-week sprint: one cross-discipline team, one shared board and a prototype in front of real customers by day ten. | 133 |
| `dd.p2` | deep dive paragraph 2 | The system we left behind lets the client's own team ship new variations every week without calling us. | 103 |
| `dd.facts` | `dl.dd-facts` | Client / {tile company} · Year / 2026 · Team / 14 people | — |

All companies, people and dates are fictional; emails use `studio.example`. The studio's name appears only as the plain-text wordmark.

---

## Information Architecture

Observed (from the rendered DOM and head): `/` (captured), a work index (from latest-work links), a thinking/articles index with a sticky filter header, a connect/contact route (thank-you messages exist), a privacy notice, localized alternates `/es`, `/pt`, `/de` (`hreflang`), and social profiles listed in JSON-LD `sameAs`.

The sample represents `/` only:

| Original destination | Build link |
| --- | --- |
| Work index / case study | `#latest` / deep-dive modal (no route) |
| Expertise / services | `#disciplines` |
| Thinking / article | `#thinking` / `#` |
| Connect | `#contact`, `#newsletter` |
| Careers, Privacy, socials | `#` (no-op) |
| Language alternates | `.lang` buttons (visual only) |

---

## Accessibility

- **Color contrast (computed):** `#2D2D2D`/`#EAE8E4` 11.25; `#EAE8E4`/`#191715` 14.61; `#EAE8E4`/`#2D2D2D` 11.25; `#68655F`/`#EAE8E4` 4.75; `#68655F`/`#FFFFFF` 5.81; `#2D2D2D`/`#FFFFFF` 13.77; `#2D2D2D`/`#D9D6D0` 9.50; `#A8A49C`/`#191715` 7.20; `#A8A49C`/`#2D2D2D` 5.55; `#B81C21`/`#FFFFFF` 6.51; `#E5534F`/`#191715` 4.84. Overlay text on `.cg-tile` sits on the `rgba(25, 23, 21, 0.85)` end of the shade: bone on that ≈ `#EAE8E4`/`#191715` region ≥ 11:1 at the text baseline (spec requirement: text box stays inside the bottom 35 % of the tile).
- **Focus indicators (observed system, kept):**

```css
:focus { outline: none; }
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 var(--ring-white-width) var(--color-white),
              0 0 0 var(--ring-blue-width) var(--color-cobalt),
              0 0 0 var(--ring-background-width) var(--themed-background);
}
```

  Elements whose own box-shadow is used for state (`.input-field`) combine: `box-shadow: var(--shadow-lift), <ring stack>`. Inline text links (`.text-link`, `.footer-link`, `.nav-link`) also get `border-radius: var(--radius-xs)`.
- **Keyboard:** order = skip link → nav (logo, links or Subscribe/Menu) → hero (media play button, scroll hint) → chips (one tab stop, arrows move) → tiles → quote mask → discipline links → content tiles → articles → contact buttons → form → footer. Menu sheet, deep dive and quote full mode are dialogs: focus moves in, Tab is trapped, Escape closes, focus returns to the opener.
- **Skip link (added; not observed):** `a.skip-link[href="#main"]` `position: fixed; left: var(--gutter); top: var(--space-2); z-index: var(--z-skip); padding: var(--space-2) var(--space-4); background: var(--color-ink); color: var(--color-bone); border-radius: var(--radius-pill); transform: translateY(-150%);` `:focus-visible { transform: none; }`.
- **Landmarks:** `header#site-nav` (banner) containing `nav[aria-label="Primary navigation"]`; `main#main` (added — v1 notes no explicit `<main>`); `footer#site-footer` with `nav[aria-label="Footer navigation"]`. Sections are labelled by their headings.
- **Headings:** one `h1` (hero); section titles `h2`; tile/card/discipline titles `h3`.
- **Motion:** reduced-motion rules above; the hero canvas loop has a visible pause button (WCAG 2.2.2); no autoplaying video at all.
- **Alt text:** no `<img>`; all art is CSS or SVG with `aria-hidden="true"`; canvases `aria-hidden`; buttons that open media have `aria-label`s.
- **Forms:** visible floating labels; errors via `aria-invalid` + `aria-describedby`; step changes announced in a polite live region.
- **Filters:** chips are `button[aria-pressed]` in a `role="group"` with a label; the result count is `aria-live="polite"`.
- **Where the original falls short:** no `<main>` landmark (added), no reduced-motion handling (added), autoplaying videos without visible pause on the hero (build: pausable canvas), cookie banner focus trap (not built).

---

## Build Specification

### Files

- `showcase/html/media-monks/index.html` — links `../../css/media-monks/style.css` and `../../js/media-monks/script.js` (two levels up, exactly).
- `showcase/css/media-monks/style.css` — order: `:root` tokens + breakpoint token overrides + theme classes → reset/base (`html { font-size: 62.5%; }`, `body { font: 400 var(--fs-body-m)/var(--lh-body) var(--font-sans); }`) → type utilities (`.fs-display-l`, `.fs-display-m`, `.fs-display-s`, `.fs-body-l`, `.fs-body-m`, `.fs-label`, `.font-serif`, `.font-handwritten`) → grid → components → sections in DOM order → states → media queries (480, 800, 1200, 1440, 1920, hover:none) → reduced motion.
- `showcase/js/media-monks/script.js` — one IIFE, `"use strict"`, no modules, no libraries.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Monks — agency homepage sample build</title>
  <meta name="description" content="A one-page study of an agency homepage: paired-tone sections, extended display type, word reveals and circular media.">
  <meta name="theme-color" content="#2D2D2D">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%232D2D2D'/%3E%3Ccircle cx='24' cy='22' r='3' fill='%23EAE8E4'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&family=Caveat:wght@400&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/media-monks/style.css">
  <script src="../../js/media-monks/script.js" defer></script>
</head>
```

`theme-color` `#2D2D2D` is observed.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write the `<head>` above and the full DOM skeleton; fill every string from the Copy deck.
2. Paste the `:root` block, the breakpoint token overrides and the three theme classes; set `html { font-size: 62.5%; }` and body defaults.
3. Add type utilities and check at 1440: `.fs-display-l` = 72px Archivo 800 at `font-stretch: 125%`; at 1280 = 54px; below 1200 = 45px.
4. Build the `.grid` helper and section boxes (`padding: var(--section-pad) var(--gutter)`, theme backgrounds).
5. Build the o17 header and every section in DOM order with the placement tables (mobile first, then 800, then 1200).
6. Build components: buttons (move-icon), icon button, nav link dots, chips, work tile, progress button, input field, checkbox, step indicator, scroll hint, social button, language switch.
7. Add the art recipes, discipline SVGs, hero mark SVG and CSS fallbacks for the three canvases.
8. JS: bootstrap, word split, reveal observers with the 4s failsafe.
9. JS: navigation hide/show + negative detection; mobile menu sheet with focus trap.
10. JS: hero mark timeline, flow canvas with pause button.
11. JS: work filters (aria-pressed, count, roving tabindex) and the deep-dive modal.
12. JS: quote orb canvas, full mode with scrubber (pointer + keyboard).
13. JS: multi-step form validation and constellation canvas; language switch note.
14. Add touch rules, reduced motion (CSS + JS), the skip link and focus ring; test 320, 375, 800, 1200, 1280, 1440 and 1920 widths; run `node tests/run-tests.js --slug media-monks`.

### Do not

- Do not copy text, logos, images, video, audio, Lottie files or code from the original site.
- Do not reuse the original hero headline, section titles or quote; use only the Copy deck.
- Do not draw the studio's letter mark or wordmark as SVG; the wordmark is text and the hero mark is the three-bar shape.
- Do not leave sections blank until they scroll into view: reveals start only under `html.js`, and the 4s / `beforeprint` failsafe MUST exist (the cheap build rendered the quote, disciplines, thinking and contact content invisible in a full-page capture).
- Do not keep the navigation bone-colored over dark sections; `.is-negative` MUST switch it to the dark pair (the cheap build left a light bar over `#191715`).
- Do not show list bullets next to labels or nav items (`list-style: none` on every `ul`; the label dot is a `::before`, not a bullet).
- Do not use `font-stretch` on body text; only display roles and the wordmark are extended.
- Do not use a third weight on body text: only 400/500 for Archivo at width 100 and 800 for display.
- Do not use negative letter-spacing anywhere.
- Do not center headlines or section headers.
- Do not autoplay any `<video>`; there are no video elements in the build.
- Do not add analytics, cookie banners, reCAPTCHA or other third-party scripts.
- Do not give Display M a size larger than Display L at any width.
- Do not store the focus ring in a custom property; write the box-shadow stack in the `:focus-visible` rule.

---

## Acceptance Criteria

### Visual
- [ ] At 1440×900, `#hero h1` computes to Archivo, weight 800, `font-stretch` 125%, 72px, line-height 75.6px, letter-spacing normal/0, color `#2D2D2D`, left edge at x = 25.33px (±1px).
- [ ] At 1280 wide `#hero h1` is 54px; at 1920 it is 100px; at 375 it is 45px.
- [ ] Section titles (`.component-title`) are 57.6px at 1440 and never larger than the hero title at the same width.
- [ ] `body` background is `#EAE8E4`; `#quote` and `#contact` are `#191715`; `#site-footer` is `#2D2D2D`.
- [ ] Every `.component-label` shows a 6px round dot before the text and no list bullet.
- [ ] The hero tagline renders in Caveat, rotated about −2°, below the headline.
- [ ] Work tile frames are 16:9 with 20px radius; six different art recipes are visible.
- [ ] Chips are 70px tall at 1440 and 40px at 375, fully rounded, with a 1px `rgba(45, 45, 45, 0.25)` border.
- [ ] The quote video mask is a perfect circle (`aspect-ratio` 1) with a 70px white progress button near its lower right.
- [ ] Buttons are 56px tall pills (40px for `.btn--sm`); primary on light = `#2D2D2D` background with `#EAE8E4` text.
- [ ] The input field is 70px tall, white, radius 20px.

### Structure
- [ ] One `h1`; sections in order `#hero`, `#work`, `#quote`, `#disciplines`, `#latest`, `#thinking`, `#contact`, `#newsletter`, then `footer#site-footer`; all inside `main#main` except the footer.
- [ ] Every section has exactly one theme class (`theme-light` or `theme-dark`) and `aria-labelledby`.
- [ ] `index.html` loads only the Google Fonts URL from Typography plus the local CSS/JS (no other external requests).
- [ ] `:root` contains every token from Design Tokens with identical names/values; all hex values uppercase.
- [ ] No string from the original site is present; every visible string is in the Copy deck.
- [ ] `node tests/run-tests.js --slug media-monks` passes.

### Behavior
- [ ] On load the hero mark flies in from the top-right (rotated, small) to its place in ~1.2s and then turns from outline to solid.
- [ ] Hero headline words rise into place one after another (40ms stagger) after load.
- [ ] Scrolling down more than 120px hides `#site-nav` (moves above the viewport); scrolling up shows it again.
- [ ] While `#quote` or `#contact` is under the nav, `#site-nav` has `.is-negative` and shows `#191715` background with `#EAE8E4` text.
- [ ] Clicking the "Brand" chip leaves only tile 4 visible, sets `aria-pressed="true"` on it (and `false` on "All") and the count reads "Showing 1 of 6".
- [ ] Clicking a work tile opens `#deep-dive` with that tile's title, focus on the close button; Escape closes it and focus returns to the tile.
- [ ] Clicking the quote mask opens full mode; the progress ring advances; Left/Right arrow keys move the scrubber by 5s; Escape exits.
- [ ] Entering "abc" and pressing Continue shows the red error hint and a `#B81C21` border; a valid email advances to step 2 and the cobalt step dot slides right.
- [ ] Submitting step 2 with the box ticked shows the success message and focuses it.
- [ ] The hero media pause button stops the flow lines and toggles `aria-pressed`.
- [ ] A full-page screenshot taken 5s after load (without scrolling) shows every section's heading and text (failsafe works).

### Responsive
- [ ] At 320px wide there is no horizontal page scroll; only `.tag-list` scrolls sideways.
- [ ] At 375px the nav shows the wordmark, Subscribe and Menu; the Menu button opens `#menu-sheet` with four large links.
- [ ] At 800px work tiles are two per row and the newsletter input and Continue button share one row.
- [ ] At 1200px nav links are inline and centered, the o17 label sits in columns 1–3 beside the title in columns 4–12.
- [ ] At 1440px the content grid shows tile A spanning two rows on the left and tiles B and C stacked on the right.
- [ ] On a touch device tile icon buttons appear filled without hover.

### Accessibility
- [ ] The first Tab shows the skip link; activating it focuses `main#main`.
- [ ] Every focusable element shows the triple ring (white, `#2861C5`, section background) on `:focus-visible`.
- [ ] With `prefers-reduced-motion: reduce`, words and tiles appear without movement, the nav never hides, canvases are static and the hero mark is already filled.
- [ ] Menu sheet, deep dive and quote full mode trap focus and close on Escape.
- [ ] Filter chips are reachable as one tab stop with arrow-key movement and announce the count change.
- [ ] Text contrast is ≥ 4.5:1 for every pairing in the Accessibility list.

---

## Sources

- Homepage — https://media.monks.com/ (mirrors https://www.monks.com/), via the v1 Playwright dump
- Dump: `tools/tmp/media-monks/playwright/homepage.html`, `playwright/css/main__7c11b9b6.css`, `playwright/js/*`, `playwright/fonts/*`, `playwright/other/*.lottie`
- dotLottie player — `https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.40.2/dist/dotlottie-player.wasm`
- Drupal core — `/core/misc/drupal.js?v=10.6.9`, `/core/assets/vendor/jquery/jquery.min.js?v=3.7.1`
- Localized alternates — https://www.monks.com/es, /pt, /de
- Analytics and consent scripts (detected only): OneTrust, GTM/GA4, Clarity, HubSpot, Zaius, LinkedIn Insight, Optimizely, reCAPTCHA (URLs in v1)
- Repository files: `websites/media-monks/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html|css|js/media-monks/*` (cheap build, read for gaps)
- Repo-root screenshots `mm-hero.png`, `mm-full.png`, `mm-quote.png` were inspected: they show the cheap sample build (its own placeholder copy and "design study" labels), not the original, so no facts about the original were taken from them; they were used only to find build drift (blank sections, non-inverting nav, list bullets).
- No live URL was opened for v2 (network access is blocked).

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready tokens with piecewise display sizes, theme classes, Page Blueprint with DOM skeleton, component state tables, canvas stand-ins for video/Lottie, copy deck, responsive/accessibility rules and acceptance criteria. Resolved: Display M scaled at 0.8 × Display L (v1's clamp exceeded Display L); nav hides upward (v1's `translateY(110px)` conflicts with a top-fixed bar); contrast ratios recomputed (11.25 and 4.75).
- 2026-06-20 — Initial draft by the design.md lead agent (dump: 161 files, 26.6 MB, scraped 2026-06-19).
