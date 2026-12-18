# Dogstudio — design.md

> A structured design specification of **https://dogstudio.co**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/dogstudio/` (gitignored)
> **Build target:** `showcase/html/dogstudio/index.html`, `showcase/css/dogstudio/style.css`, `showcase/js/dogstudio/script.js`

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

Dogstudio is a multidisciplinary creative studio's marketing site whose homepage is one long, full-bleed, near-black canvas with a stylised 3D dog mascot rendered in WebGL behind every section, reacting to the cursor and to scroll. A tall, high-contrast serif display title anchors the hero, a project index scrolls past as huge, ghosted, ultra-light sans rows that light up one case at a time, and an about statement, a three-city footer and a floating cookie pill close the page. The palette is navy-black (`#0E101A`), white type, a desaturated lavender for body copy and a single hot red (`#FF4940` / `#E43333`) that carries every moving detail: hairline rules, carets, underlines, the loader ring and the volume pulse. Motion is slow and cinematic (800ms reveals on a soft out-curve, per-letter title staggers) while the dog provides the only constant movement. The design's goal is to feel like the opening of a film: dark room, one character, a few precise red accents.

**Category:** Portfolio (creative studio marketing site)
**Primary surface observed:** Homepage (full post-JS render at 1440 × 900 and 1440 × 3800 full page), plus header menu overlay, showreel modal and cookie banner markup
**Tone:** confident, cinematic, dark, slightly cheeky
**Framework detected (if any):** WordPress 4.8.2 (CMS) with a hand-rolled front-end: custom router (`data-router-wrapper` / `data-router-view`), GSAP 1.x, Three.js WebGL scene. No Next.js / Nuxt / Astro markers.

### Signature traits (must survive any rebuild)

1. A fixed, full-viewport WebGL dog (`#dog-canvas`, z `--z-canvas`) sits behind all content and turns its head toward the cursor; the page is otherwise flat navy-black `--bg-base` `#0E101A`.
2. A two-line hero title in the display serif (`--font-display`, weight 700, `--fs-display` = 120px at 1440, line-height 0.89, tracking -0.04em) that enters letter by letter (`fx-letter-rise`, 30ms stagger), bracketed by two 2px red rules (`.line`, `--accent-line` `#E43333`) that draw with `scaleX(0 → 1)`.
3. The featured-projects index: seven huge Heebo 200 rows (`--fs-case-row` = 80px at 1440, line-height 0.75) in a ghosted lavender (`--text-ghost`), where hovering or focusing a row turns it white and swaps the case panel (`.case-scene`) on the right, tinted by that case's own accent (`--case-1` … `--case-7`).
4. Red is the only "alive" color: every hover, underline (`.link--under::after`), caret (`.link--caret`), rule and loader stroke uses `--accent` `#FF4940` or `--accent-line` `#E43333`; nothing else in the chrome is saturated.
5. Lavender text system on navy: body copy in `--text-secondary` (`rgba(160, 168, 220, 0.7)`), tracked-out uppercase micro-eyebrows (8–9px, 0.4–0.6em tracking) in `--text-label`.
6. Slow cinematic reveals: every block fades up 50px over 800ms on `--ease-appear` `cubic-bezier(0.215, 0.61, 0.355, 1)` with a 100ms delay when it enters the viewport.
7. Footer city names in Heebo 300 22px, each followed by a red period mark (`.city-dot`, `--accent`), plus a fixed round volume toggle bottom-left (`.site-volume`, 56px) with a pulsing red dot.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (a primitive-geometry Three.js dog, CSS gradients, a Web Audio
  drone instead of the ambience MP3, and a mock player instead of the
  Vimeo showreel).
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#0E101A` | page, hero, loader, cookie pill; `theme-color` |
| Background (elevated) | `--bg-elevated` | `#131419` | menu overlay, active language chip, modal backdrop at 80 % |
| Background (panel) | `--bg-panel` | `#0D0E12` | case-scene panel fill under its gradient (spec placement) |
| Background (raised) | `--bg-raised` | `#1C1F33` | mock player stage base, dog fallback mid-stop (spec, derived from the matcap ramp) |
| Backdrop (modal) | `--bg-backdrop` | `rgba(19, 20, 25, 0.8)` | showreel backdrop (observed `rgba(19,20,25,0.8)`) |
| Text (primary) | `--text-primary` | `#FFFFFF` | display, headings, lead, nav, active case row |
| Text (secondary) | `--text-secondary` | `rgba(160, 168, 220, 0.7)` | body copy, cookie copy, footer socials; solid base `#A0A8DC` |
| Text (ghost) | `--text-ghost` | `rgba(187, 194, 229, 0.5)` | idle case rows, year stamps (spec: observed alpha 0.3, raised for contrast; base `#BBC2E5`) |
| Text (eyebrow) | `--text-eyebrow` | `rgba(187, 194, 229, 0.6)` | about eyebrow (spec: observed alpha 0.4, raised for contrast) |
| Text (label) | `--text-label` | `#7A83B8` | eyebrows, cases title (spec: observed `#646D9E`, lightened for 4.5:1) |
| Accent | `--accent` | `#FF4940` | red: footer dots, carets, cookie buttons, selection, focus ring, volume dot |
| Accent (hover) | `--accent-hover` | `#C22B2B` | pressed / hover fill of the red button variant |
| Accent (line) | `--accent-line` | `#E43333` | 2px hairline rules, link underlines |
| Loader track | `--loader-track` | `#363C5C` | loader ring track |
| Loader progress | `--loader-progress` | `#E24139` | loader ring stroke |
| Border | `--border` | `rgba(228, 236, 255, 0.1)` | the only border style (1px) |
| Case 1 (gold) | `--case-1` | `#D79A21` | case accent, row 1 |
| Case 2 (teal) | `--case-2` | `#5FC4AA` | row 2 |
| Case 3 (blue) | `--case-3` | `#58A5C4` | row 3 |
| Case 4 (magenta) | `--case-4` | `#FF2EBF` | row 4 |
| Case 5 (pink) | `--case-5` | `#FF66A0` | row 5 |
| Case 6 (green) | `--case-6` | `#5BB27A` | row 6 |
| Case 7 (violet) | `--case-7` | `#8558FF` | row 7; as text use `--case-7-text` `#9A6BFF` (spec, 5.35:1) |
| Matcap highlight | `--mc-hi` | `#FFFFFF` | used only inside the generated matcap texture |
| Matcap mid | `--mc-mid` | `#BBC2E5` | matcap ramp |
| Matcap low | `--mc-low` | `#646D9E` | matcap ramp (the observed label purple) |
| Matcap shadow | `--mc-shadow` | `#1C1F33` | matcap ramp |
| GL scene neutral | — | `#9194A8` | most frequent hex inside the GL shader strings (68 hits); not a DOM color |
| GL scene warm | — | `#DDBC6F`, `#FF8F1D` | shader palette (43 / 32 hits); not DOM colors, not needed by the build |
| GL scene cool | — | `#3FA1DB` | shader palette (31 hits); not a DOM color |
| Plyr focus | — | `rgba(26, 175, 255, 0.5)` | observed Plyr focus ring; the build replaces it with the red ring below |

Resolved contradictions from v1: v1 listed "accent hover `#C22B2B`" as a button hover and `#E43333` as both the line color and the cookie button text. The build keeps `#E43333` for 2px rules/underlines only, and sets cookie button text in `--accent` `#FF4940` because `#E43333` is 4.35:1 on `#0E101A` (fails 4.5:1 at 14px).

- **Usage ratios (1440 × 900 viewport, hero):** `--bg-base` ≈ 82 %, dog render (lavender/white/navy matcap) ≈ 12 %, white type ≈ 4 %, lavender body ≈ 1.5 %, red < 0.5 %. In the cases section, ghost rows ≈ 6 % and one case accent ≈ 1 %.
- **Pairings (WCAG 2.x contrast, computed; alpha colors composited on the background first):**
  - `#FFFFFF` on `#0E101A` — 18.96:1 (title, lead, nav, active row)
  - `#FFFFFF` on `#131419` — 18.39:1 (menu links, active language chip)
  - `rgba(160,168,220,0.7)` on `#0E101A` → `#747AA2` — 4.56:1 (body; AA). v1 claimed 7.5:1; that is the solid `#A0A8DC` (8.24:1), not the 70 % value.
  - `rgba(160,168,220,0.7)` on `#131419` → `#767CA2` — 4.53:1 (menu side copy)
  - `rgba(187,194,229,0.3)` on `#0E101A` → `#424557` — 2.00:1 (observed ghost rows; fails even 3:1). The build uses alpha 0.5 → `#646980` — 3.50:1 (passes 3:1 for 36px+ text).
  - `rgba(187,194,229,0.6)` on `#0E101A` → `#767B94` — 4.54:1 (about eyebrow, spec)
  - `#646D9E` on `#0E101A` — 3.81:1 (observed label purple; fails for 8–9px). Build `#7A83B8` — 5.21:1; on `#131419` 5.05:1.
  - `#FF4940` on `#0E101A` — 5.67:1; on `#131419` 5.50:1
  - `#E43333` on `#0E101A` — 4.35:1 (decorative lines only)
  - `#0E101A` on `#FF4940` — 5.67:1 (`::selection`)
  - `#FFFFFF` on `#C22B2B` — 5.72:1 (red button pressed state)
  - Case tags on `#0E101A`: `#D79A21` 7.70, `#5FC4AA` 8.99, `#58A5C4` 6.86, `#FF2EBF` 5.77, `#FF66A0` 6.92, `#5BB27A` 7.31, `#8558FF` 4.37 (fails; text uses `#9A6BFF` 5.35)
- **Theme switching:** no light theme. Section-level change: while a case row is active, `body` carries `data-case="1"…"7"`, which sets `--case-current` to that case's token; the case panel tag, the panel gradient and the dog's halo use `--case-current`. Default (no row active) `--case-current: var(--accent)`.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (hero title) | `--font-display` | 700 | `--fs-display` `clamp(3.5rem, 8.333vw, 7.5rem)` (120px at 1440) | 0.89 | `-0.04em` |
| H2 (about statement) | `--font-display` | 400 | `--fs-h2` `clamp(2rem, 3.472vw, 3.125rem)` (50px at 1440) | 1.0 | `0` |
| Case row (index) | `--font-sans` | 200 | `--fs-case-row` `clamp(2.25rem, 5.556vw, 5rem)` (80px at 1440) | 0.75 | `0` |
| Case name (panel H3) | `--font-display` | 700 | `--fs-case-name` `clamp(1.75rem, 2.778vw, 2.5rem)` (40px at 1440) | 1.0 | `0` |
| Menu link | `--font-sans` | 200 | `--fs-menu` `clamp(2.5rem, 4.167vw, 3.75rem)` (60px at 1440) | 1.1 | `0` |
| Lead (hero) | `--font-sans` | 300 | `--fs-lead` `clamp(1.125rem, 1.597vw, 1.4375rem)` (23px at 1440) | 1.52 | `0` |
| Case body (panel) | `--font-sans` | 300 | `--fs-case-body` `clamp(1rem, 1.389vw, 1.25rem)` (20px at 1440) | 1.35 | `0` |
| Footer city | `--font-sans` | 300 | `--fs-city` `1.375rem` (22px) | 0.82 | `0` |
| Body | `--font-sans` | 400 | `--fs-body` `0.875rem` (14px) | 1.74 | `0` |
| Nav / showreel link | `--font-sans` | 500 | `--fs-link` `0.9375rem` (15px) | 1.0 | `0` |
| Button label (cookie, about link) | `--font-sans` | 500 | `--fs-button` `0.875rem` (14px) | 1.0 | `0` |
| Small (cookie copy) | `--font-sans` | 400 | `--fs-small` `0.75rem` (12px) | 1.91 | `0` |
| Micro (socials, footer pills) | `--font-sans` | 400 | `--fs-micro` `0.6875rem` (11px) | 1.0 | `0.02em` (spec) |
| Eyebrow (about) | `--font-label` | 700 | `--fs-eyebrow` `0.5625rem` (9px) | 1.0 | `0.4em` |
| Eyebrow (cases title) | `--font-label` | 700 | `--fs-tag` `0.5rem` (8px) | 1.0 | `0.5em` |
| Case tag (panel) | `--font-label` | 700 | `--fs-tag` `0.5rem` (8px) | 1.0 | `0.6em` |
| Year stamp (row) | `--font-label` | 700 | `--fs-eyebrow` `0.5625rem` (9px) | 1.0 | `0.36em` |
| Language chip | `--font-label` | 700 | `--fs-micro` `0.6875rem` (11px) | 1.0 | `0.1em` (spec) |
| City dot | `--font-label` | 500 | `0.75rem` (12px) | 1.0 | `0` |
| Wordmark (header, spec) | `--font-display` | 700 | `1.5rem` (24px) | 1.0 | `-0.02em` |

Resolved px values for fluid sizes (viewport width 375 / 768 / 1440):

| Token | 375 | 768 | 1440 |
| --- | --- | --- | --- |
| `--fs-display` | 56px (floor) | 64px | 120px (cap) |
| `--fs-h2` | 32px (floor) | 32px (floor; 26.7 computed) | 50px |
| `--fs-case-row` | 36px (floor) | 42.67px | 80px |
| `--fs-case-name` | 28px (floor) | 28px (floor) | 40px |
| `--fs-menu` | 40px (floor) | 40px (floor) | 60px |
| `--fs-lead` | 18px (floor) | 18px (floor) | 23px |
| `--fs-case-body` | 16px (floor) | 16px (floor) | 20px |

Rules per role:

- `text-transform: uppercase` on every `--font-label` role (eyebrows, case tag, year stamp, language chip). Everything else is sentence case as written in the copy deck; the hero title is Title Case in the copy deck.
- Hero title and about statement are split into `.fx-word > .fx-letter` spans by JS (see Behavior → Split text). Word gap: `.fx-word { margin-right: 0.125em }` (15px at 120px, observed `margin-right:15px`). The v1 "-0.19em per-word glue" value is a minified-CSS artifact and MUST NOT be applied.
- `font-feature-settings: "kern" 1, "liga" 1` on body; `font-variant-numeric: tabular-nums` on the year stamps and the mock player time.
- `text-wrap: balance` on `.about-title` and `.case-scene__body`; NOT on the hero title (its two lines are fixed by markup).
- No hyphenation (`hyphens: manual`).
- `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` on `html` (light-on-dark).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| GT Sectra Display (self-hosted, licensed; 400/500/700) | Playfair Display | 400, 700 | `"Playfair Display", "Times New Roman", Georgia, serif` | high stroke contrast, sharp wedge serifs and a tall x-height like Sectra's display cut; holds up at 120px with negative tracking |
| Heebo (self-hosted copy; 200/300/400/500/700) | Heebo | 200, 300, 400, 500, 700 | `"Heebo", "Helvetica Neue", Helvetica, Arial, sans-serif` | same family; it is on Google Fonts |
| Gilroy (self-hosted, licensed; 400/500/700) | Montserrat | 500, 700 | `"Montserrat", "Helvetica Neue", Arial, sans-serif` | wide geometric caps with round O/C like Gilroy; only used uppercase at 8–12px, where width and stroke weight matter most |

Exact `<link>` the build MUST use (one request):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@200;300;400;500;700&family=Montserrat:wght@500;700&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
```

The cheap build mapped the label face to a serif fallback (`"Gilroy", "Fraunces", Georgia, serif`), so every eyebrow rendered in a serif. The label stack MUST be the sans stack above.

### Spacing & radius

- **Base unit:** 4px. Observed paddings are multiples of 4–8 with a few large one-off section pads.
- **Scale (tokens):**

| Token | Value | Used for |
| --- | --- | --- |
| `--space-1` | 4px | icon gaps |
| `--space-2` | 8px | caret-to-label gap, chip padding x |
| `--space-3` | 12px | pill gap |
| `--space-4` | 16px | small stacks |
| `--space-5` | 24px | grid column gap, cookie button gap (observed 25 → 24) |
| `--space-6` | 32px | paragraph gap in about |
| `--space-7` | 40px | cookie padding, rule-to-title gap |
| `--space-8` | 48px | panel padding |
| `--space-9` | 68px | lead-to-socials gap (observed `margin-top:68px`) |
| `--space-10` | 80px | hero title-to-side gap |
| `--space-11` | 120px | footer top padding |
| `--space-12` | 160px | about title-to-copy (desktop) |
| `--pad-header-y` | 50px | header top/bottom (observed `50px 45px`) |
| `--gutter` | 45px | page gutter (observed), 30px ≤ 815, 20px ≤ 450 |
| `--pad-hero-top` | 200px | `.home-hero .center` top (observed) |
| `--pad-cases-top` | 405px | `.home-cases` top (observed) |
| `--pad-cases-bottom` | 365px | `.home-cases` bottom (observed) |
| `--pad-about-bottom` | 549px | `.home-about` bottom (observed) |

- **Section padding per breakpoint:**

| Section | > 1030 | ≤ 1030 | ≤ 815 | ≤ 450 |
| --- | --- | --- | --- | --- |
| `#hero` | 200px top / 160px bottom | 180 / 140 | 150 / 120 | 130 / 96 |
| `#cases` | 405 / 365 | 280 / 240 | 200 / 160 | 140 / 120 |
| `#about` | 0 / 549 | 0 / 400 | 0 / 240 | 0 / 160 |
| `#contact` (footer) | 120 / 50 | 120 / 50 | 96 / 40 | 80 / 110 (room for volume button) |

  Values in the ≤ 1030 / ≤ 815 / ≤ 450 columns are (spec); desktop values are observed (hero bottom and footer padding are spec).
- **Radii:**

| Token | Value | Where |
| --- | --- | --- |
| `--radius-none` | 0 | all chrome, panels, rules, modal (observed: "0 for nearly all chrome") |
| `--radius-chip` | 3px | language chip, focus ring corners on chips (observed) |
| `--radius-menu` | 4px | mock player control bar (observed on Plyr menu) |
| `--radius-pill` | 20px | cookie banner (observed) |
| `--radius-round` | 50% | volume button, pulsing dot, play button |

- **Shadows:** the original is essentially shadowless. Observed: Plyr control `0 1px 1px rgba(0,0,0,0.15), 0 0 0 1px rgba(47,52,61,0.2)` (token `--shadow-control`, used on the mock play button). Focus ring is an outline, not a shadow (see Accessibility). Cookie pill and menu: no shadow.
- **Borders / hairlines:** `--border-hair: 1px solid rgba(228, 236, 255, 0.1)` — case row separators, cookie pill edge, volume button ring, footer top rule, menu column divider. Red rules are not borders: `.line` is a 2px-tall box filled `--accent-line`.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-bg` | 0 | `.home-background` gradient (absolute, top of page) |
| `--z-canvas` | 1 | `#dog-canvas` and `.dog-fallback` (fixed) |
| `--z-content` | 2 | `main`, footer |
| `--z-volume` | 60 | `.site-volume` |
| `--z-cookie` | 70 | `.site-cookie` |
| `--z-menu` | 80 | `.site-menu` overlay |
| `--z-header` | 90 | `.site-header` (above the menu so the burger can close it) |
| `--z-modal` | 100 | `.showreel` modal |
| `--z-loader` | 200 | `.site-loader` |
| `--z-skip` | 300 | skip link when focused |

### Iconography

- **Style:** flat, single color (`currentColor`), filled triangles for carets; 1.4px strokes for the cross; square caps.
- **Library (if observable):** custom SVG sprite (`spritesheet.svg`, 24 `<symbol>`s: `caret-left`, `caret-right`, `chevron-left`, `chevron-right`, `cross`, `dribbble`, `facebook`, `instagram`, `mail`, `mail-thick`, `medium`, `replay`, `twitter` and 11 `plyr-*` symbols). No Lucide / Phosphor / Heroicons.
- **Sizes:** inline caret 6×10 (observed), footer social icons 12×12 (observed; the build uses text pills instead), mail-thick 13×9, play/pause 12×14 (spec), cross 12×12, volume glyph 24×24 viewBox at 18×18.
- **Inventory for the build:** put these `<symbol>`s in one hidden `<svg class="u-sprite" aria-hidden="true">` at the top of `<body>` and reference them with `<use href="#icon-…">`.

| Symbol id | viewBox | Path(s) | Used by |
| --- | --- | --- | --- |
| `icon-caret-right` | `0 0 6 10` | `<path d="M0 0 L6 5 L0 10 Z" fill="currentColor"/>` | `.link--caret`, showreel link |
| `icon-caret-down` | `0 0 10 6` | `<path d="M0 0 L5 6 L10 0 Z" fill="currentColor"/>` | language chip |
| `icon-cross` | `0 0 12 12` | `<path d="M1 1 L11 11 M11 1 L1 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>` | modal close |
| `icon-mail` | `0 0 13 9` | `<rect x="0.75" y="0.75" width="11.5" height="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M1 1 L6.5 5 L12 1" fill="none" stroke="currentColor" stroke-width="1.5"/>` | footer mail line |
| `icon-play` | `0 0 12 14` | `<path d="M0 0 L12 7 L0 14 Z" fill="currentColor"/>` | mock player |
| `icon-pause` | `0 0 12 14` | `<path d="M1 0 H4 V14 H1 Z M8 0 H11 V14 H8 Z" fill="currentColor"/>` | mock player |
| `icon-volume` | `0 0 24 24` | `<path d="M4 9 V15 H8 L13 19 V5 L8 9 Z" fill="currentColor"/><path class="vol-wave" d="M16.5 8.5 C18.5 10.5 18.5 13.5 16.5 15.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>` | volume button |

Social links are text abbreviations (Fb / Ins / Dri / Tw), not icons, matching the observed pills. The studio logo is NOT drawn as SVG: it is a text wordmark (see Substitution plan).

---

## Design Tokens

```css
:root {
  /* color — surfaces */
  --bg-base: #0E101A;
  --bg-elevated: #131419;
  --bg-panel: #0D0E12;
  --bg-raised: #1C1F33;
  --bg-backdrop: rgba(19, 20, 25, 0.8);
  /* color — text */
  --text-primary: #FFFFFF;
  --text-secondary: rgba(160, 168, 220, 0.7);
  --text-ghost: rgba(187, 194, 229, 0.5);
  --text-eyebrow: rgba(187, 194, 229, 0.6);
  --text-label: #7A83B8;
  /* color — accent */
  --accent: #FF4940;
  --accent-hover: #C22B2B;
  --accent-line: #E43333;
  --loader-track: #363C5C;
  --loader-progress: #E24139;
  --border: rgba(228, 236, 255, 0.1);
  --border-hair: 1px solid rgba(228, 236, 255, 0.1);
  /* color — case accents */
  --case-1: #D79A21;
  --case-2: #5FC4AA;
  --case-3: #58A5C4;
  --case-4: #FF2EBF;
  --case-5: #FF66A0;
  --case-6: #5BB27A;
  --case-7: #8558FF;
  --case-7-text: #9A6BFF;
  --case-current: #FF4940;
  /* color — matcap ramp (used by JS to paint the texture) */
  --mc-hi: #FFFFFF;
  --mc-mid: #BBC2E5;
  --mc-low: #646D9E;
  --mc-shadow: #1C1F33;

  /* type — families */
  --font-display: "Playfair Display", "Times New Roman", Georgia, serif;
  --font-sans: "Heebo", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-label: "Montserrat", "Helvetica Neue", Arial, sans-serif;
  /* type — sizes */
  --fs-display: clamp(3.5rem, 8.333vw, 7.5rem);
  --fs-h2: clamp(2rem, 3.472vw, 3.125rem);
  --fs-case-row: clamp(2.25rem, 5.556vw, 5rem);
  --fs-case-name: clamp(1.75rem, 2.778vw, 2.5rem);
  --fs-menu: clamp(2.5rem, 4.167vw, 3.75rem);
  --fs-lead: clamp(1.125rem, 1.597vw, 1.4375rem);
  --fs-case-body: clamp(1rem, 1.389vw, 1.25rem);
  --fs-city: 1.375rem;
  --fs-body: 0.875rem;
  --fs-link: 0.9375rem;
  --fs-button: 0.875rem;
  --fs-small: 0.75rem;
  --fs-micro: 0.6875rem;
  --fs-eyebrow: 0.5625rem;
  --fs-tag: 0.5rem;
  --fs-wordmark: 1.5rem;
  /* type — line heights and tracking */
  --lh-display: 0.89;
  --lh-tight: 1;
  --lh-case-row: 0.75;
  --lh-lead: 1.52;
  --lh-body: 1.74;
  --lh-small: 1.91;
  --tr-display: -0.04em;
  --tr-eyebrow: 0.4em;
  --tr-cases-title: 0.5em;
  --tr-tag: 0.6em;
  --tr-year: 0.36em;

  /* space */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 40px;
  --space-8: 48px;
  --space-9: 68px;
  --space-10: 80px;
  --space-11: 120px;
  --space-12: 160px;
  --gutter: 45px;
  --pad-header-y: 50px;
  --pad-hero-top: 200px;
  --pad-hero-bottom: 160px;
  --pad-cases-top: 405px;
  --pad-cases-bottom: 365px;
  --pad-about-bottom: 549px;
  --pad-footer-top: 120px;
  --pad-footer-bottom: 50px;
  --content-max: 1024px;
  --grid-gap: 24px;

  /* radius, shadow */
  --radius-none: 0;
  --radius-chip: 3px;
  --radius-menu: 4px;
  --radius-pill: 20px;
  --radius-round: 50%;
  --shadow-control: 0 1px 1px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(47, 52, 61, 0.2);

  /* motion */
  --ease-appear: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-line: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-caret: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-pulse: cubic-bezier(0.245, 0.495, 0, 0.99);
  --ease-menu: cubic-bezier(0.77, 0, 0.175, 1);
  --dur-fast: 300ms;
  --dur-line: 600ms;
  --dur-appear: 800ms;
  --dur-menu: 700ms;
  --dur-pulse: 1200ms;
  --delay-appear: 100ms;
  --stagger-letter: 30ms;
  --rise: 50px;

  /* layers */
  --z-bg: 0;
  --z-canvas: 1;
  --z-content: 2;
  --z-volume: 60;
  --z-cookie: 70;
  --z-menu: 80;
  --z-header: 90;
  --z-modal: 100;
  --z-loader: 200;
  --z-skip: 300;
}

/* Breakpoints (desktop-first, max-width):
   --bp-l   (max-width: 1030px)
   --bp-m   (max-width: 815px)
   --bp-xxs (max-width: 450px)
   Overrides inside them:
   @media (max-width: 1030px) { :root { --pad-hero-top: 180px; --pad-hero-bottom: 140px; --pad-cases-top: 280px; --pad-cases-bottom: 240px; --pad-about-bottom: 400px; } }
   @media (max-width: 815px)  { :root { --gutter: 30px; --pad-header-y: 30px; --pad-hero-top: 150px; --pad-hero-bottom: 120px; --pad-cases-top: 200px; --pad-cases-bottom: 160px; --pad-about-bottom: 240px; --pad-footer-top: 96px; --pad-footer-bottom: 40px; } }
   @media (max-width: 450px)  { :root { --gutter: 20px; --pad-header-y: 20px; --pad-hero-top: 130px; --pad-hero-bottom: 96px; --pad-cases-top: 140px; --pad-cases-bottom: 120px; --pad-about-bottom: 160px; --pad-footer-top: 80px; --pad-footer-bottom: 110px; } }
*/
```

---

## Layout & Grid

- **Max content width:** `--content-max` 1024px. Observed as `margin: 0 208px` on `.center` inside a 1440 canvas; the build expresses it as `.center { width: min(var(--content-max), 100% - 2 * var(--gutter)); margin-inline: auto; }`, which gives exactly 208px side margins at 1440 and a 45px gutter once the viewport is below 1114px. Backgrounds (`.home-background`, the canvas, the menu) stay full-bleed.
- **Page gutter:** 45px (> 815), 30px (≤ 815), 20px (≤ 450). The header uses the same gutter, but is NOT constrained to 1024: it spans the full viewport width (`padding: var(--pad-header-y) var(--gutter)`), observed `50px 45px`.
- **Grid (spec):** inside `.center`, sections that place children side by side use `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap);`. At 1440 a column is 63.33px. Below 815px every such grid collapses to `grid-template-columns: minmax(0, 1fr)`.
- **Breakpoints (observed from `<picture>` `<source>` media queries):** desktop-first. Default styles target > 1030px; overrides at `@media (max-width: 1030px)`, `@media (max-width: 815px)`, `@media (max-width: 450px)`. The build MUST be desktop-first with exactly these three queries (plus `prefers-reduced-motion` and `hover: none`).
- **Vertical rhythm:** no baseline grid. Sections are separated by very large pads (200 / 405 / 365 / 549px) that leave empty navy "stage" space where only the dog is visible; these gaps are part of the design and MUST NOT be shrunk on desktop.

Page flow, top to bottom (ids from Page Blueprint):

1. `#loader` — full-screen loader (removed after load)
2. `.site-header` — fixed wordmark, two caret links, burger
3. `.home-background` + `#dog-canvas` — full-bleed backdrop and fixed WebGL dog behind everything
4. `#hero` — rule, two-line serif title, rule, showreel link; lead/body/socials in the right columns
5. `#cases` — project-index eyebrow + rule, 7 huge ghost rows (left) + sticky case panel (right)
6. `#about` — eyebrow, serif statement, two paragraphs, underline link, then a 549px empty stage
7. `#contact` — footer: three cities + social block; contact line, privacy, language chips
8. Fixed layers: `.site-volume`, `.site-cookie`, `#menu` overlay, `#showreel` modal

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard users jump past the header to `#main`.
- **Box:** `position: fixed; top: var(--space-4); left: var(--space-4); z-index: var(--z-skip); padding: var(--space-3) var(--space-4); background: var(--accent); color: var(--bg-base);` font `--font-sans` 500 `--fs-button`. Hidden with `transform: translateY(-200%)` until `:focus-visible`, then `translateY(0)` (no transition under reduced motion).
- **Contents:** `<a class="skip-link" href="#main">` text `a11y.skip`.

### 1. Loader (`#loader`)

- **Purpose:** covers the page while the dog scene builds; reproduces the observed SVG progress ring.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader); background: var(--bg-base); display: grid; place-items: center;`. Rendered only when JS runs: `.site-loader { display: none } html.js .site-loader { display: grid }`.
- **Contents:**
  1. `<svg class="site-loader__ring" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true">` (spec size 60px)
     - `<circle class="site-loader__track" cx="30" cy="30" r="26" fill="none" stroke="var(--loader-track)" stroke-width="2"/>`
     - `<circle class="site-loader__percent" cx="30" cy="30" r="26" fill="none" stroke="var(--loader-progress)" stroke-width="2" stroke-dasharray="163.36" stroke-dashoffset="163.36" transform="rotate(-90 30 30)"/>` (circumference 2π·26 = 163.36)
  2. `<span class="site-loader__dot">` — 8px red dot (`--accent`, `--radius-round`) centered inside the ring, animated with `ds-pulse-dot` (spec stand-in for the observed frame-by-frame dog sprite, which MUST NOT be copied).
  3. `<p class="u-visually-hidden" role="status">` text `loader.status`.
- **Motion:** stroke-dashoffset follows progress (Behavior → Loader). Exit: `opacity 1 → 0` over `--dur-appear` on `--ease-appear`, then `hidden` attribute set; class `html.is-loaded` added at exit start.
- **Responsive:** unchanged at all sizes.

### 2. Header (`.site-header`)

- **Purpose:** wordmark home link, two "All our …" caret links, burger.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-header); padding: var(--pad-header-y) var(--gutter); display: flex; align-items: center; gap: var(--space-7); background: transparent; pointer-events: none;` with `pointer-events: auto` on its children (so the empty header strip never blocks clicks on content). (spec: fixed; v1 observed no scroll transform.)
- **Contents (left → right):**
  1. `a.site-logo[href="#main"]` — text wordmark `brand.wordmark`, `--font-display` 700 `--fs-wordmark` (24px), tracking -0.02em, `--text-primary`; followed by `span.site-logo__dot` "." in `--accent`. `aria-label` = `brand.home_label`.
  2. `nav.site-header__nav[aria-label="Quick links"]` with `margin-left: auto; display: flex; gap: var(--space-7);` containing two `a.link--caret`: `nav.stories` (href `#news`) and `nav.work` (href `#cases`). Each: caret 6×10 in `--accent` then label `--font-sans` 500 `--fs-link` `--text-primary`.
  3. `button.site-header__burger` 40×40px (spec hit area), three `span.burger-bar` 24×2px white bars, 6px apart (bars at y = 13, 19, 25 within the 40px box). `aria-controls="menu"`, `aria-expanded="false"`, `aria-label` = `menu.open_label`.
- **Decoration:** none (no background, no border, no shadow).
- **Motion:** burger bars morph to an X when `.site-menu.is-open` (Components → Burger). Header links get `.link--caret` hover.
- **Responsive:** ≤ 815: the `nav` is hidden (`display: none`; its links live in the menu). ≤ 450: wordmark 20px.

### 3. Background + dog canvas (`.home-background`, `#dog-canvas`, `.dog-fallback`)

- **Purpose:** the cinematic backdrop. Observed: a `<picture>` background in the hero plus a `position: fixed` WebGL canvas (`.dog-scene.is-visible`) behind every section.
- **Box:**
  - `.home-background`: `position: absolute; top: 0; left: 0; width: 100%; height: 100svh; z-index: var(--z-bg); overflow: hidden; pointer-events: none;` background recipe `bg.hero` (Substitution plan). Parallax: `transform: translate3d(0, calc(var(--scroll-y) * 0.3px), 0)` set by JS (it moves down at 30 % of scroll speed, so it drifts slower than content).
  - `#dog-canvas`: `position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: var(--z-canvas); pointer-events: none; display: block;` `aria-hidden="true"`. Starts `opacity: 0`, fades to 1 over `--dur-appear` when `html.is-loaded`.
  - `.dog-fallback`: `position: fixed; z-index: var(--z-canvas); right: 8vw; top: 50%; width: 38vmin; aspect-ratio: 1; transform: translateY(-50%); border-radius: var(--radius-round); pointer-events: none;` recipe `dog.fallback`. `display: none` by default; `display: block` when `html.no-dog`.
- **Contents:** none besides the elements above. The 3D scene is specified in Behavior → Dog scene.
- **Motion:** dog idle sway, head follow, scroll turn, case tint (Behavior → Dog scene).
- **Responsive:** ≤ 1030 or `(pointer: coarse)`: no WebGL (`html.no-dog`), the fallback orb shows instead (observed: Detectizr disables the dog on tablet and mobile). ≤ 815: fallback `width: 60vmin; right: -10vmin; top: 28svh; opacity: 0.55` so it sits behind the hero title without hurting legibility.

### 4. Hero (`#hero`)

- **Purpose:** studio statement and showreel entry.
- **Box:** `section#hero.home-hero` — `position: relative; z-index: var(--z-content); min-height: 100svh; padding: var(--pad-hero-top) 0 var(--pad-hero-bottom); background: transparent;` Inner `.center.home-hero__grid` is the 12-col grid with `row-gap: 0`.
- **Grid placement:**

| Child | > 1030 | ≤ 1030 | ≤ 815 / ≤ 450 |
| --- | --- | --- | --- |
| `.line.line--1` | col 1 / span 3, row 1 | same | full width, max 160px |
| `h1.home-hero__title` | col 1 / span 12, row 2 | col 1 / span 12 | full |
| `.line.line--2.line--revert` | col 10 / span 3, row 3 (right-aligned) | col 9 / span 4 | full width, max 160px, `margin-left: auto` |
| `.home-hero__cta` | col 1 / span 5, row 4 | col 1 / span 6 | full |
| `.home-hero__side` | col 8 / span 5, row 4–5, `align-self: start` | col 7 / span 6 | full, below the CTA |

- **Contents (DOM order):**
  1. `div.line.line--1 > span.line-anim` — 2px tall, width 100 % of its cell (238px at 1440), fill `--accent-line`, `transform-origin: left center`; margin-bottom `--space-7` (40px).
  2. `h1.home-hero__title.fx-parent[data-split]` — Display role; `--text-primary`; left-aligned; two lines, each a `span.fx-line` with `display: block`: `hero.title_l1`, `hero.title_l2`. `max-width: none`. The H1 is the page's only H1 (the original hides its H1 and shows the title in a `<p>`; the build makes the visible title the H1).
  3. `div.line.line--2.line--revert > span.line-anim` — same as line 1 but `transform-origin: right center`; margin-top `--space-7`.
  4. `p.home-hero__cta` — margin-top `--space-8` (48px): `a.link--caret.js-show-showreel[href="#showreel"]` with caret + label `hero.showreel` (`--fs-link` 500 white).
  5. `div.home-hero__side` — margin-top `--space-10` (80px) at > 1030, `--space-8` below:
     - `p.home-hero__lead` — Lead role, `--text-primary`, `hero.lead` (3 lines at 1440, max-width 100 % of 5 cols = 413px).
     - `p.home-hero__body` — Body role, `--text-secondary`, margin-top `--space-5`, `hero.body`.
     - `ul.home-hero__social` — margin-top `--space-9` (68px), `display: flex; gap: var(--space-5);` five `li > a` in Micro role, `--text-primary`, labels `social.fb`, `social.ins`, `social.dri`, `social.tw`, `social.md`, href `#`.
- **Decoration:** the two red rules only. No background panel behind text.
- **Motion:** `hero-intro` timeline (JS-driven animations) after `html.is-loaded`. No scroll-linked motion besides the background parallax.
- **Responsive:** see table. Title at 375 is 56px; line 2 copy is short enough (≤ 10 chars) to fit 335px. At 320 the title is 56px and MUST NOT overflow: `overflow-wrap: anywhere` is NOT used; instead copy lines are ≤ 10 characters (checked in the copy deck).

### 5. Featured cases (`#cases`)

- **Purpose:** project index; the signature hover-to-reveal list.
- **Box:** `section#cases.home-cases` — `position: relative; z-index: var(--z-content); padding: var(--pad-cases-top) 0 var(--pad-cases-bottom);` transparent.
- **Grid placement:**

| Child | > 1030 | ≤ 1030 | ≤ 815 / ≤ 450 |
| --- | --- | --- | --- |
| `.home-cases__head` | col 1 / span 12 | same | full |
| `ul.home-cases__list` | col 1 / span 7 | col 1 / span 7 | full |
| `.home-cases__stage` | col 8 / span 5, `position: sticky; top: 20vh; align-self: start` | col 8 / span 5 | static, below the list, shows the active case only |

- **Contents:**
  1. `div.home-cases__head` — `h2.home-cases__title` Eyebrow (cases title) role, `--text-label`, text `cases.title`; then `div.line > span.line-anim` 2px, full 12-col width, margin-top `--space-5`; margin-bottom `--space-10`.
  2. `ul.home-cases__list` — seven `li.case-row` (no bullets). Each `li` has `border-top: var(--border-hair)`; the last also has `border-bottom`. Inside: `a.case-row__link[href="#case-N"][data-case="N"]` `display: flex; align-items: baseline; gap: var(--space-5); padding: var(--space-5) 0;` containing:
     - `span.case-row__year` — Year stamp role, `--text-ghost`, width 64px, `flex: none`, text `case.N.year`.
     - `span.case-row__name` — Case row role (Heebo 200, 80px, lh 0.75), `--text-ghost`, text `case.N.name`. Transition `color var(--dur-fast) var(--ease-caret)`.
     When active (`.is-active` on the `li`): name and year `--text-primary`; a 2px `--case-current` bar (`::before` on the link, 24px wide, `transform: scaleX(0 → 1)` from left) appears before the year.
  3. `div.home-cases__stage` (`aria-live="polite"`) holding seven `article.case-scene[data-case="N"]`, only the active one visible (`hidden` on the others is NOT used; use `.is-active` + `visibility` so transitions run):
     - Box: `position: relative; aspect-ratio: 4 / 5; padding: var(--space-8); background: var(--bg-panel); overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end;` with an absolutely positioned `div.case-scene__art` (inset 0, z 0) painted with recipe `case.art`.
     - `p.case-scene__tag` — Case tag role, color `var(--case-current)` (violet uses `--case-7-text`), text `case.N.tag`.
     - `h3.case-scene__name` — Case name role, white, margin-top `--space-3`, text `case.N.name`.
     - `p.case-scene__body` — Case body role, white, margin-top `--space-4`, max 3 lines, text `case.N.body`.
     - `a.link--caret.case-scene__link[href="#case-N"]` — margin-top `--space-6`, label `case.link`.
- **Decoration:** hairline row separators; panel gradient art tinted by `--case-current`.
- **Motion:** `appear-fade-up` on each row (stagger 60ms by index), `case-switch` behavior on hover/focus, the head rule draws with `line-draw` when in view.
- **Responsive:** ≤ 815: list full width, rows `padding: var(--space-4) 0`, the stage drops below the list (static, `aspect-ratio: 4 / 3`), and rows activate on tap (first tap activates, the link's `href` is in-page so a second tap is harmless). ≤ 450: year stamp moves above the name (`flex-direction: column; gap: var(--space-2)`).

### 6. About (`#about`)

- **Purpose:** the studio statement and the values link.
- **Box:** `section#about.home-about` — `position: relative; z-index: var(--z-content); padding: 0 0 var(--pad-about-bottom);` plus an absolutely positioned `div.home-about__bg` (`inset: -10% 0 auto 0; height: 120%; z-index: -1; pointer-events: none;`) painted with recipe `bg.about`.
- **Grid placement:** `.center.home-about__grid` 12 cols.

| Child | > 1030 | ≤ 1030 | ≤ 815 / ≤ 450 |
| --- | --- | --- | --- |
| eyebrow | col 1 / span 6 | same | full |
| `.about-title` | col 1 / span 10 | col 1 / span 12 | full |
| paragraph 1 | col 1 / span 5 | col 1 / span 6 | full |
| paragraph 2 | col 7 / span 5 | col 7 / span 6 | full, margin-top `--space-5` |
| link | col 1 / span 4 | same | full |

- **Contents:**
  1. `p.home-about__eyebrow` — Eyebrow (about) role, `--text-eyebrow`, `about.eyebrow`.
  2. `h2.about-title.fx-parent[data-split]` — H2 role, `--text-primary`, margin-top `--space-6`, `about.title` (3 lines at 1440).
  3. `p.home-about__copy` ×2 — Body role, line-height 25px (observed), `--text-secondary`, margin-top `--space-12` (160px) at > 1030, `--space-10` ≤ 1030, `--space-8` ≤ 815; texts `about.p1`, `about.p2`.
  4. `p.home-about__more` — margin-top `--space-9`: `a.link--under` label `about.link`, href `#values`, Button label role, white.
- **Decoration:** about background gradient only.
- **Motion:** eyebrow `appear-fade-up`; title letters `fx-letter-rise` when in view (30ms stagger); paragraphs `appear-fade-up` with `--d` 0 / 120ms; link `appear-fade-up` 240ms.
- **Responsive:** see table; bottom stage pad shrinks per the padding table.

### 7. Footer (`#contact`)

- **Purpose:** offices, socials, contact line, legal and language.
- **Box:** `footer#contact.site-footer` — `position: relative; z-index: var(--z-content); padding: var(--pad-footer-top) 0 var(--pad-footer-bottom); border-top: var(--border-hair); background: var(--bg-base);`
- **Grid placement:**

| Child | > 1030 | ≤ 1030 | ≤ 815 | ≤ 450 |
| --- | --- | --- | --- | --- |
| city 1 | col 1 / span 3 | col 1 / span 4 | col span 6 of 12 (2-up) | full |
| city 2 | col 4 / span 3 | col 5 / span 4 | 2-up | full |
| city 3 | col 7 / span 2 | col 9 / span 4 | 2-up | full |
| social block | col 9 / span 4, right-aligned | col 1 / span 12, left | full | full |
| bottom row | col 1 / span 12, flex row | same | flex column | flex column |

- **Contents:**
  1. `div.site-footer__top` (grid):
     - three `div.footer-city`: `p.footer-city__name` Footer city role, white, `footer.city1` / `footer.city2` / `footer.city3`, followed by `span.city-dot` "." in `--accent` (City dot role), `margin-left: 2px`; under each name `p.footer-city__line` Small role `--text-secondary`, margin-top `--space-4`, text `footer.cityN_line`.
     - `div.footer-social`: `p.footer-social__baseline` — the motto as text, `--font-display` 700 (upright, no italic), 20px, line-height 1.0, `--text-primary`, text `footer.motto` (replaces the observed raster/SVG baseline wordmark); then `ul.pill-list` margin-top `--space-5`, four `a.pill` labels `pill.fb`, `pill.ins`, `pill.dri`, `pill.tw`.
  2. `div.site-footer__bottom` — margin-top `--space-11`; `display: flex; align-items: center; gap: var(--space-7);`:
     - `a.mail-link[href="mailto:hello@studio.example"]` — `icon-mail` 13×9 in `--accent`, then `span` Body role white `footer.contact_lead` + `strong` 500 `footer.contact_email`.
     - `a.privacy-link[href="#privacy"]` — Micro role `--text-secondary`, `margin-left: auto`, `footer.privacy`.
     - `div.lang-switch[role="group"][aria-label="Language"]` — two `button.lang-chip` (`lang.en`, `lang.es`), active one `aria-pressed="true"`.
- **Decoration:** top hairline only.
- **Motion:** each city block `appear-fade-up` with `--d` 0 / 80 / 160ms.
- **Responsive:** see table; at ≤ 815 the bottom row stacks left-aligned with `gap: var(--space-4)` and `.privacy-link` loses `margin-left: auto`.

### 8. Volume toggle (`.site-volume`)

- **Box:** `position: fixed; left: var(--gutter); bottom: var(--gutter); z-index: var(--z-volume); width: 56px; height: 56px; border: var(--border-hair); border-radius: var(--radius-round); background: rgba(14, 16, 26, 0.6); color: var(--text-primary); display: grid; place-items: center;`
- **Contents:** `svg.site-volume__icon` (`icon-volume`, 18×18), `span.pulsing-ui` (8×8 red dot, `position: absolute; top: 10px; right: 10px;`), `span.u-visually-hidden` label `sound.label`.
- **Motion:** `.is-playing` → `.pulsing-ui::after` runs `ds-pulse` (infinite) and `.vol-wave` opacity 1 (0.3 when muted).
- **Responsive:** ≤ 450: 48×48, left/bottom 20px.

### 9. Cookie pill (`.site-cookie`)

- **Box:** `position: fixed; right: var(--gutter); bottom: var(--gutter); z-index: var(--z-cookie); width: min(380px, calc(100vw - 2 * var(--gutter))); padding: var(--space-7); border-radius: var(--radius-pill); background: var(--bg-base); border: var(--border-hair);` Hidden (`hidden` attribute) if `localStorage['ds-consent']` exists.
- **Contents:** `p.site-cookie__text` Small role `--text-secondary` `cookie.text`; `div.site-cookie__actions` margin-top `--space-5`, `display: flex; gap: var(--space-5);` two `button.cookie-btn` labels `cookie.accept`, `cookie.deny`.
- **Motion:** enters 1200ms after `html.is-loaded` with `appear-fade-up`; exits with opacity 1 → 0, translateY 0 → 20px, `--dur-fast`, then `hidden`.
- **Responsive:** ≤ 815: `left: var(--gutter); right: var(--gutter); width: auto; padding: var(--space-6);`; ≤ 450: `bottom: 84px` so it clears the volume button.

### 10. Menu overlay (`#menu`)

- **Box:** `nav#menu.site-menu[aria-label="Main menu"]` — `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--bg-elevated); overflow-y: auto; visibility: hidden; clip-path: inset(0 0 100% 0);` with a `div.site-menu__back` (inset 0, recipe `bg.menu`, `aria-hidden`). Open: `visibility: visible; clip-path: inset(0 0 0 0)` over `--dur-menu` `--ease-menu`.
- **Grid placement:** `.center.site-menu__grid` 12 cols, `min-height: 100svh; align-content: center; padding-block: 140px 80px;`. List col 1 / span 7; side col 9 / span 4 with `border-left: var(--border-hair); padding-left: var(--space-7)`. ≤ 815: single column, side below the list, no border.
- **Contents:**
  1. `ul.site-menu__list` — five `li > a.site-menu__link` Menu link role, white, labels `menu.studio`, `menu.cases`, `menu.careers`, `menu.values`, `menu.contact` (hrefs `#about`, `#cases`, `#careers`, `#about`, `#contact`); each `li` has `--i` index for stagger.
  2. `div.site-menu__side`: `a.link--caret.js-show-showreel` `hero.showreel`; `ul.pill-list` margin-top `--space-7` with five pills `pill.fb`, `pill.ins`, `pill.dri`, `pill.tw`, `pill.news`; `p.site-menu__motto` margin-top `--space-10`, `--font-display` 700 28px white, `footer.motto`.
- **Motion:** `menu-open` timeline (links rise 40px + fade, 70ms stagger, start 250ms).
- **Responsive:** ≤ 450: links 40px (token floor), `padding-block: 110px 60px`.

### 11. Showreel modal (`#showreel`)

- **Box:** `div#showreel.showreel[role="dialog"][aria-modal="true"][aria-labelledby="showreel-title"][hidden]` — `position: fixed; inset: 0; z-index: var(--z-modal); display: grid; place-items: center;` (when not hidden).
- **Contents:**
  1. `div.showreel__backdrop[data-close]` — inset 0, `background: var(--bg-backdrop)`.
  2. `div.showreel__wrapper` — `position: relative; width: min(1100px, 90vw);`
     - `h2#showreel-title.u-visually-hidden` `showreel.title`.
     - `button.showreel__close[data-close]` — `position: absolute; top: -48px; right: 0; width: 40px; height: 40px;` `icon-cross` 12×12 white, `aria-label` `showreel.close`.
     - `div.player` — `div.player__stage` (`aspect-ratio: 16 / 9; background:` recipe `player.stage`; centered `button.player__toggle` 64×64 round, white fill `#FFFFFF`, icon `--bg-base`, `box-shadow: var(--shadow-control)`); `div.player__bar` (height 35px, `display: flex; align-items: center; gap: var(--space-4); padding: 0 var(--space-4); background: var(--bg-elevated); border-radius: 0 0 var(--radius-menu) var(--radius-menu);`) containing `div.player__track` (flex 1, 4px tall, `--border` fill) > `span.player__progress` (`--accent`, `transform: scaleX(p)` origin left) and `span.player__time` Micro role tabular-nums `0:00 / 1:30`.
- **Motion:** `modal-open` (backdrop fade 300ms, wrapper rise 30px + fade 600ms `--ease-appear`).
- **Responsive:** ≤ 815: wrapper `width: calc(100vw - 2 * var(--gutter))`, close button `top: -44px`.

### DOM skeleton

```html
<body>
  <svg class="u-sprite" aria-hidden="true"><!-- 7 symbols --></svg>
  <a class="skip-link" href="#main"></a>
  <div class="site-loader" id="loader">
    <svg class="site-loader__ring"><circle class="site-loader__track"/><circle class="site-loader__percent"/></svg>
    <span class="site-loader__dot"></span>
    <p class="u-visually-hidden" role="status"></p>
  </div>
  <header class="site-header">
    <a class="site-logo" href="#main"><span class="site-logo__dot"></span></a>
    <nav class="site-header__nav" aria-label="Quick links">
      <a class="link--caret" href="#news"><svg class="caret"><use href="#icon-caret-right"/></svg><span></span></a>
      <a class="link--caret" href="#cases">…</a>
    </nav>
    <button class="site-header__burger" aria-controls="menu" aria-expanded="false">
      <span class="burger-bar"></span><span class="burger-bar"></span><span class="burger-bar"></span>
    </button>
  </header>
  <div class="home-background" aria-hidden="true"></div>
  <canvas id="dog-canvas" aria-hidden="true"></canvas>
  <div class="dog-fallback" aria-hidden="true"></div>
  <main id="main" tabindex="-1">
    <section id="hero" class="home-hero" aria-labelledby="hero-title">
      <div class="center home-hero__grid">
        <div class="line line--1"><span class="line-anim"></span></div>
        <h1 id="hero-title" class="home-hero__title fx-parent" data-split>
          <span class="fx-line"></span><span class="fx-line"></span>
        </h1>
        <div class="line line--2 line--revert"><span class="line-anim"></span></div>
        <p class="home-hero__cta"><a class="link--caret js-show-showreel" href="#showreel">…</a></p>
        <div class="home-hero__side">
          <p class="home-hero__lead"></p>
          <p class="home-hero__body"></p>
          <ul class="home-hero__social"><li><a href="#"></a></li>×5</ul>
        </div>
      </div>
    </section>
    <section id="cases" class="home-cases" aria-labelledby="cases-title">
      <div class="center home-cases__grid">
        <div class="home-cases__head">
          <h2 id="cases-title" class="home-cases__title"></h2>
          <div class="line"><span class="line-anim"></span></div>
        </div>
        <ul class="home-cases__list">
          <li class="case-row js-in-view"><a class="case-row__link" href="#case-1" data-case="1">
            <span class="case-row__year"></span><span class="case-row__name"></span></a></li>
          <!-- ×7 -->
        </ul>
        <div class="home-cases__stage" aria-live="polite">
          <article class="case-scene is-active" id="case-1" data-case="1">
            <div class="case-scene__art" aria-hidden="true"></div>
            <p class="case-scene__tag"></p><h3 class="case-scene__name"></h3>
            <p class="case-scene__body"></p>
            <a class="link--caret case-scene__link" href="#case-1">…</a>
          </article>
          <!-- ×7 -->
        </div>
      </div>
    </section>
    <section id="about" class="home-about" aria-labelledby="about-title">
      <div class="home-about__bg" aria-hidden="true"></div>
      <div class="center home-about__grid">
        <p class="home-about__eyebrow js-in-view"></p>
        <h2 id="about-title" class="about-title fx-parent" data-split></h2>
        <p class="home-about__copy js-in-view"></p>
        <p class="home-about__copy js-in-view"></p>
        <p class="home-about__more js-in-view"><a class="link--under" href="#values"></a></p>
      </div>
    </section>
  </main>
  <footer id="contact" class="site-footer">
    <div class="center site-footer__top">
      <div class="footer-city js-in-view"><p class="footer-city__name"><span class="city-dot">.</span></p><p class="footer-city__line"></p></div>
      <!-- ×3 -->
      <div class="footer-social"><p class="footer-social__baseline"></p><ul class="pill-list">…×4</ul></div>
    </div>
    <div class="center site-footer__bottom">
      <a class="mail-link" href="mailto:hello@studio.example"><svg><use href="#icon-mail"/></svg><span></span></a>
      <a class="privacy-link" href="#privacy"></a>
      <div class="lang-switch" role="group" aria-label="Language">
        <button class="lang-chip is-active" aria-pressed="true"></button>
        <button class="lang-chip" aria-pressed="false"></button>
      </div>
    </div>
  </footer>
  <button class="site-volume" aria-pressed="false"><svg class="site-volume__icon"><use href="#icon-volume"/></svg><span class="pulsing-ui"></span><span class="u-visually-hidden"></span></button>
  <aside class="site-cookie" aria-label="Cookie preferences"><p class="site-cookie__text"></p><div class="site-cookie__actions"><button class="cookie-btn" data-consent="accept"></button><button class="cookie-btn" data-consent="deny"></button></div></aside>
  <nav id="menu" class="site-menu" aria-label="Main menu">
    <div class="site-menu__back" aria-hidden="true"></div>
    <div class="center site-menu__grid">
      <ul class="site-menu__list"><li style="--i:0"><a class="site-menu__link" href="#about"></a></li>…×5</ul>
      <div class="site-menu__side"><a class="link--caret js-show-showreel" href="#showreel"></a><ul class="pill-list">…×5</ul><p class="site-menu__motto"></p></div>
    </div>
  </nav>
  <div id="showreel" class="showreel" role="dialog" aria-modal="true" aria-labelledby="showreel-title" hidden>
    <div class="showreel__backdrop" data-close></div>
    <div class="showreel__wrapper">
      <h2 id="showreel-title" class="u-visually-hidden"></h2>
      <button class="showreel__close" data-close><svg><use href="#icon-cross"/></svg></button>
      <div class="player">
        <div class="player__stage"><button class="player__toggle"><svg class="i-play"><use href="#icon-play"/></svg><svg class="i-pause"><use href="#icon-pause"/></svg></button></div>
        <div class="player__bar"><div class="player__track"><span class="player__progress"></span></div><span class="player__time"></span></div>
      </div>
    </div>
  </div>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="../../js/dogstudio/script.js"></script>
</body>
```

---

## Components

### Caret link (`.link--caret`)

- **Purpose:** the site's primary text link (header "All our …" links, showreel link, case panel link). Observed: red caret sprite before the label, red `::after` underline that scales in, caret slides right 8px on hover.
- **Anatomy:** `a.link--caret` (`display: inline-flex; align-items: center; gap: var(--space-2); position: relative; padding-bottom: 6px;`) > `svg.caret` (6×10, `color: var(--accent)`, `<use href="#icon-caret-right">`) + `span` label. `::after`: `content: ""; position: absolute; left: 14px; right: 0; bottom: 0; height: 2px; background: var(--accent-line); transform: scaleX(0); transform-origin: left center;`
- **Type:** Nav / showreel link role (Heebo 500, 15px), `--text-primary`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | caret `translateX(0)`; underline `scaleX(0)` | — |
| Hover | none | `--text-primary` | none | caret `translateX(8px)`; underline `scaleX(1)` | caret `transform 400ms var(--ease-caret)`; underline `transform var(--dur-line) var(--ease-line)` |
| Focus-visible | none | `--text-primary` | `outline: 2px solid var(--accent); outline-offset: 6px` | same as hover | same |
| Active / pressed | none | `--text-primary`, `opacity: 0.7` | none | caret `translateX(10px)` | 100ms linear |
| Disabled / current | — | `aria-current="page"` keeps underline `scaleX(1)` | none | — | — |

### Underline link (`.link--under`)

- **Purpose:** about "values" link and similar inline CTAs. Observed: red 2px hairline animating `scaleX(0) → scaleX(1)` over 600ms `cubic-bezier(.165,.84,.44,1)` on hover or focus.
- **Anatomy:** `a.link--under` (`position: relative; display: inline-block; padding-bottom: 8px;`) with a resting 1px `--border` underline drawn by `background: linear-gradient(var(--border), var(--border)) left bottom / 100% 1px no-repeat;` and the red bar on `::after` (`left: 0; right: 0; bottom: 0; height: 2px; background: var(--accent-line); transform: scaleX(0); transform-origin: right center;`).
- **Type:** Button label role (Heebo 500, 14px), white.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | 1px `--border` underline | `--text-primary` | none | `::after scaleX(0)`, origin right | — |
| Hover | same | `--text-primary` | none | `::after scaleX(1)`, origin left | `transform var(--dur-line) var(--ease-line)` |
| Focus-visible | same | `--text-primary` | `outline: 2px solid var(--accent); outline-offset: 6px` | `::after scaleX(1)` | same |
| Active / pressed | same | `opacity: 0.7` | none | `::after scaleX(1)` | 100ms |
| Disabled / current | — | — | — | — | not used |

Origin swap trick: on hover-out the bar shrinks toward the right (origin right), on hover-in it grows from the left (set `transform-origin: left center` in the `:hover` rule).

### Red rule (`.line` / `.line-anim`)

- **Anatomy:** `div.line` (`position: relative; height: 2px; overflow: hidden;`) > `span.line-anim` (`position: absolute; inset: 0; background: var(--accent-line); transform: scaleX(0); transform-origin: left center; transition: transform var(--dur-line) var(--ease-line);`). `.line--revert .line-anim { transform-origin: right center; }`
- **States:** idle `scaleX(0)`; `.in-view .line-anim` or `html.is-loaded .home-hero .line-anim` → `scaleX(1)`. No hover state. Reduced motion: `scaleX(1)` from the start.

### Split-text title (`.fx-parent`)

- **Anatomy after JS split:** `h1.fx-parent[aria-label="<full text>"]` > `span.fx-line[aria-hidden="true"]` (block) > `span.fx-word` (`display: inline-flex; white-space: nowrap; margin-right: 0.125em;`, last word in a line `margin-right: 0`) > `span.fx-letter` (`display: inline-block; opacity: 0; transform: translateY(var(--rise)); transition: opacity var(--dur-appear) var(--ease-appear), transform var(--dur-appear) var(--ease-appear); transition-delay: calc(var(--base-delay, 0ms) + var(--i) * var(--stagger-letter));`).
- **Revealed state:** parent gets `.is-revealed` → letters `opacity: 1; transform: none`.
- **No-JS:** spans do not exist; the H1 renders as plain text (fully visible).

```html
<h1 class="home-hero__title fx-parent is-revealed" aria-label="Odd Ideas, Made Real">
  <span class="fx-line" aria-hidden="true">
    <span class="fx-word"><span class="fx-letter" style="--i:0">O</span><span class="fx-letter" style="--i:1">d</span><span class="fx-letter" style="--i:2">d</span></span>
    <span class="fx-word"><span class="fx-letter" style="--i:3">I</span>…</span>
  </span>
  <span class="fx-line" aria-hidden="true">…</span>
</h1>
```

`--i` counts letters across the whole title (not per line), spaces excluded.

### Burger (`.site-header__burger`)

- **Anatomy:** button 40×40, transparent, three `span.burger-bar` (`position: absolute; left: 8px; width: 24px; height: 2px; background: var(--text-primary); transition: transform 400ms var(--ease-menu), opacity 200ms linear;`) at `top: 13px`, `19px`, `25px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | bars `--text-primary` | none | none | — |
| Hover | none | bar 2 `width: 16px` (spec) | none | none | width 300ms `--ease-caret` |
| Focus-visible | none | bars white | `outline: 2px solid var(--accent); outline-offset: 2px` | none | — |
| Active / pressed | none | bars white | none | `scale(0.94)` on the button | 100ms |
| Open (`aria-expanded="true"`) | none | bars white | none | bar 1 `translateY(6px) rotate(45deg)`; bar 2 `opacity: 0`; bar 3 `translateY(-6px) rotate(-45deg)` | 400ms `--ease-menu` |

### Menu link (`.site-menu__link`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | none | — |
| Hover | none | `--text-primary`; siblings dim to `opacity: 0.35` (`.site-menu__list:hover a:not(:hover)`) | none | `translateX(12px)` | `transform 400ms var(--ease-caret), opacity 300ms` |
| Focus-visible | none | white | `outline: 2px solid var(--accent); outline-offset: 6px` | `translateX(12px)` | same |
| Active / pressed | none | `--accent` | none | `translateX(12px)` | 100ms |
| Disabled / current | none | `aria-current="page"` → a 10px `--accent` dot `::after` 12px right of the text | none | none | — |

### Case row (`.case-row`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | name + year `--text-ghost` | top hairline `--border-hair` | `::before` bar `scaleX(0)` | — |
| Hover (pointer) | none | name + year `--text-primary` | same | bar `scaleX(1)` in `--case-current`; name `translateX(12px)` | `color var(--dur-fast) var(--ease-caret)`, `transform 400ms var(--ease-caret)` |
| Focus-visible | none | white | `outline: 2px solid var(--accent); outline-offset: 4px` on the `a` | same as hover | same |
| Active / pressed | none | white | same | name `translateX(12px)` | 100ms |
| Current (`li.is-active`) | none | white | same | same as hover | stays until another row activates |

Only one row is `.is-active` at a time; row 1 is active on load.

### Case scene panel (`.case-scene`)

- **Anatomy:** see Page Blueprint §5. Stacking: `.home-cases__stage { display: grid; }` and every `.case-scene { grid-area: 1 / 1; }` so all seven panels overlap in the same cell.
- **States:** inactive `opacity: 0; visibility: hidden; transform: translateY(20px);`; active `.is-active` → `opacity: 1; visibility: visible; transform: none;` transition `opacity 500ms var(--ease-appear), transform 500ms var(--ease-appear), visibility 0s linear 0s` (inactive uses `visibility 0s linear 500ms`). Text children of the newly active panel stagger: tag 0ms, name 60ms, body 120ms, link 180ms (each `translateY(16px) → 0`, opacity 0 → 1, 500ms `--ease-appear`).
- **Art:** `.case-scene__art` gradient uses `--case-current`, so it recolors with the active case (set on `body`).

### Volume toggle (`.site-volume`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (muted, `aria-pressed="false"`) | `rgba(14, 16, 26, 0.6)` | icon white, `.vol-wave` `opacity: 0.3` | `--border-hair` | none | — |
| Hover | same | icon white | `border-color: rgba(228, 236, 255, 0.3)` | `scale(1.06)` | 300ms `--ease-caret` |
| Focus-visible | same | white | `outline: 2px solid var(--accent); outline-offset: 4px` | none | — |
| Active / pressed | same | white | same | `scale(0.96)` | 100ms |
| Playing (`.is-playing`, `aria-pressed="true"`) | same | `.vol-wave` `opacity: 1` | same | `.pulsing-ui::after` runs `ds-pulse` | 300ms |

The `.pulsing-ui` dot is 8×8 `--accent`; its `::after` (`inset: 0; border-radius: 50%; background: var(--accent);`) animates scale 1 → 3 and opacity 0.6 → 0.

### Cookie button (`.cookie-btn`)

- Text-only button: Button label role, `color: var(--accent)`, no border, no background, `padding: var(--space-2) 0;` (observed: ghost buttons, Heebo 500 14px, red, flex with 25px gap).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--accent` `#FF4940` | none | none | — |
| Hover | none | `--text-primary` | 2px `--accent-line` underline via `box-shadow: inset 0 -2px 0 var(--accent-line)` | none | `color 300ms var(--ease-caret)` |
| Focus-visible | none | `--text-primary` | `outline: 2px solid var(--accent); outline-offset: 4px` | none | — |
| Active / pressed | none | `--accent-hover` `#C22B2B` | none | none | 100ms |
| Disabled | — | not used | — | — | — |

### Pill (`.pill`) and pill list (`.pill-list`)

- `.pill-list { display: flex; flex-wrap: wrap; gap: var(--space-3); }`. `.pill`: Micro role, `--text-secondary`, `padding: 7px 8px; border: var(--border-hair); border-radius: var(--radius-chip);` (spec: the observed pills are text; the hairline box is a spec affordance).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-secondary` | `--border-hair` | none | — |
| Hover | `--bg-elevated` | `--text-primary` | `rgba(228, 236, 255, 0.3)` | none | 300ms `--ease-caret` |
| Focus-visible | none | white | `outline: 2px solid var(--accent); outline-offset: 2px` | none | — |
| Active / pressed | `--bg-elevated` | `--accent` | same | none | 100ms |
| Disabled / current | — | — | — | — | not used |

### Language chip (`.lang-chip`)

- Observed: Gilroy 700 11px; active chip `background: rgb(19,20,25)`, `border-radius: 3px`, `padding: 7px 8px`, followed by a small caret.
- Anatomy: `button.lang-chip` Language chip role (uppercase), `padding: 7px 8px; border-radius: var(--radius-chip);`; the active chip appends `svg` `icon-caret-down` 10×6 with `margin-left: 6px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-secondary` | none | none | — |
| Hover | none | `--text-primary` | none | none | 300ms |
| Focus-visible | none | white | `outline: 2px solid var(--accent); outline-offset: 2px` | none | — |
| Active / pressed | `--bg-elevated` | white | none | none | 100ms |
| Current (`aria-pressed="true"`, `.is-active`) | `--bg-elevated` `#131419` | `--text-primary` | none | none | — |

### Mock player (`.player`)

- See Page Blueprint §11. Toggle button states:

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (paused) | `#FFFFFF` | icon `--bg-base`, `.i-play` shown | `--shadow-control` | none | — |
| Hover | `--accent` | icon `#FFFFFF` | same | `scale(1.06)` | 300ms `--ease-caret` |
| Focus-visible | `#FFFFFF` | `--bg-base` | `outline: 2px solid var(--accent); outline-offset: 4px` | none | — |
| Active / pressed | `--accent-hover` | white | same | `scale(0.96)` | 100ms |
| Playing (`.is-playing` on `.player`) | `#FFFFFF`, `opacity: 0` until the stage is hovered/focused | `.i-pause` shown | same | none | opacity 300ms |

### Loader ring (`.site-loader__ring`)

- 60×60, track `--loader-track` 2px, progress `--loader-progress` 2px, starts at 12 o'clock (rotate -90°), `stroke-linecap: butt`. `stroke-dashoffset` = `163.36 × (1 − p)`, CSS `transition: stroke-dashoffset 300ms linear`.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| WordPress core | 4.8.2 | `wp-embed.min.js?ver=4.8.2` | CMS backbone; `xmlrpc.php` exposed |
| Yoast SEO | 10.0.1 | inline JSON-LD + meta block | site metadata |
| jQuery | not observed | inferred from WP 4.8 only | not used by the dumped bundles |
| Three.js | r107-era (likely) | `THREE.Matrix`, `THREE.CanvasTexture`, 35 `new THREE.*` in `js/dog__4b194ca3.js` | custom WebGL dog scene |
| GLTFLoader | bundled | `GLTFLoader` (14 hits) in dog.js | loads `dog.drc.glb` |
| DRACOLoader | bundled | `Draco`/`draco` (12 hits), `draco_decoder.wasm` (230KB) | mesh compression |
| OrbitControls | bundled | `OrbitControls` (1 hit) | light rotation of the dog |
| Custom GLSL shaders | inline | `webgl`/`WebGL` (109 hits), `matcap` (81 hits) | matcap material + lighting |
| GSAP TweenLite | 1.x | `TweenLite` (308 hits) in `js/main__b5659246.js` | workhorse tweens |
| GSAP TweenMax | 1.x | `TweenMax` (92 hits) | longer sequences |
| GSAP TimelineMax | 1.x | `TimelineMax` (32 hits) | entrance timelines |
| Plyr | 3.x | `.plyr` markup + 11 `plyr-*` sprite symbols | Vimeo showreel player |
| Vimeo Player API | n/a | `player.vimeo.com/api/player.js` | async |
| Detectizr | n/a | `detectizr__c3164ea4.js` (8KB) | sets `disable-dog` / `disable-motion` on mobile/tablet |
| Modernizr | n/a | `modernizr__58cbc6e6.js` (6KB) | feature detection |
| Custom router | n/a | `data-router-wrapper`, `data-router-view="home"` | Barba-like page transitions, hand-rolled |
| Browser-Update | n/a | inline `$buoop` + `browser-update.org/update.min.js` | old-browser nag |
| Google Tag Manager | `GTM-KHP4LGL` | inline bootstrap | analytics |
| Google Analytics | GA4 + UA | gtag / analytics.js | analytics |
| Cloudflare Web Analytics | n/a | `static.cloudflareinsights.com/beacon.min.js` | analytics |
| Mailchimp for WP | 4.5.0 | `form-basic.min.css` | newsletter form styles |
| Polylang | n/a | `pll_language=en` cookie | EN / ES switch |

Bundles: `js/dog__4b194ca3.js` (687KB: Three.js + loaders + shaders + render loop; `update` 233×, `render` 104×) and `js/main__b5659246.js` (1.69MB: GSAP timelines, lazy images, showreel modal, menu, cookie consent, in-view, router, language switch).

**Build allowances**

| Library | URL (exact) | Used for | If it fails to load |
| --- | --- | --- | --- |
| Three.js r128 | `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` | the primitive dog scene (`MeshMatcapMaterial`, `CanvasTexture`, basic geometries) | `typeof THREE === "undefined"` → add `html.no-dog`, show `.dog-fallback`, finish the loader, no console errors |

- Load it with a plain `<script src>` placed before `script.js` at the end of `<body>` (no `defer`, so `THREE` exists when `script.js` runs).
- GSAP MUST NOT be loaded: every timeline here is implementable with CSS transitions + `setTimeout`/`transition-delay`. Plyr, Vimeo, analytics, Detectizr, Modernizr and the router MUST NOT be loaded.
- All other behavior is vanilla JS in one IIFE.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `u` (volume pulse) | `css/main__600d6084.css:1` (minified) | ~1200ms | `cubic-bezier(.245,.495,0,.99)` | `.site-volume.is-playing` |
| `ub`, `uba`, `ud`, `udefbcafc`, `uecdad`, `uf` | same (minified) | n/a | n/a | loader sprite / internal; bodies not recoverable |
| `plyr-fade-in` | same | n/a | n/a | Plyr UI fade |
| `plyr-popup` | same | n/a | n/a | Plyr settings menu |
| `plyr-progress` | same | n/a | n/a | Plyr buffering stripes |
| `.appear-fade` (transition) | inline rule | 800ms, delay 100ms | `cubic-bezier(.215,.61,.355,1)` | `.in-view` |
| `.appear-fade-up` (transition) | inline rule | 800ms, delay 100ms | same | `.in-view` (translateY 50px → 0) |
| `.appear-fade-right` (transition) | inline rule | 800ms | same | `.in-view` |
| `.line-anim` (transition) | inline rule | 400–600ms | `cubic-bezier(.165,.84,.44,1)` | `.in-view` |
| `.link--caret` (transition) | inline rule | 300ms opacity + 400ms caret | `cubic-bezier(.25,.46,.45,.94)` | hover / focus / in-view |

Build keyframes (names are the build's; bodies written for the build where the originals are minified):

| Build name | Maps to | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `ds-pulse` | observed `u` | `--dur-pulse` 1200ms, infinite | `--ease-pulse` | `.site-volume.is-playing .pulsing-ui::after` |
| `ds-pulse-dot` | (spec) loader dot | 1000ms, infinite, alternate | `ease-in-out` | loader visible |
| `ds-fade-in` | observed `plyr-fade-in` role | 300ms | `--ease-appear` | modal backdrop |
| `ds-rise-in` | observed `.appear-fade-up` | 800ms | `--ease-appear` | modal wrapper, cookie pill |
| `ds-stripes` | observed `plyr-progress` role | 1000ms, infinite, linear | linear | player track while "buffering" (first 600ms after play) |

```css
@keyframes ds-pulse {
  0%   { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(3); opacity: 0; }
}

@keyframes ds-pulse-dot { /* (spec) */
  0%   { transform: scale(0.8); opacity: 0.5; }
  100% { transform: scale(1.2); opacity: 1; }
}

@keyframes ds-fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes ds-rise-in {
  from { opacity: 0; transform: translateY(var(--rise)); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes ds-stripes { /* (spec) */
  from { background-position: 0 0; }
  to   { background-position: 28px 0; }
}
```

Reveal transitions (these are transitions, not keyframes; observed system):

```css
.js .js-in-view {
  opacity: 0;
  transform: translateY(var(--rise));
  transition: opacity var(--dur-appear) var(--ease-appear) calc(var(--delay-appear) + var(--d, 0ms)),
              transform var(--dur-appear) var(--ease-appear) calc(var(--delay-appear) + var(--d, 0ms));
}
.js .js-in-view.in-view { opacity: 1; transform: none; }
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP TimelineMax (observed) → CSS transitions + timers (build) | `hero-intro` | loader exit (`html.is-loaded`) | rules draw, letters stagger, CTA, side copy |
| GSAP TweenMax (observed) → IntersectionObserver + CSS (build) | `appear-fade-up` reveals | element enters viewport | 800ms, 50px |
| GSAP TweenMax (observed) → class toggle (build) | `case-switch` | row hover / focus / tap | swaps active panel |
| GSAP TweenLite (observed) → CSS keyframe (build) | volume pulse | `.is-playing` | `ds-pulse` |
| Three.js rAF (observed) → Three.js r128 rAF (build) | `dog-loop` | continuous | idle, cursor, scroll, tint |
| Custom (observed) → vanilla (build) | `loader-progress` | script start | ring fill |
| Custom (observed) → vanilla (build) | `modal-open` / `modal-close` | showreel click / close | backdrop + wrapper |
| Custom (spec) | `menu-open` / `menu-close` | burger | clip-path wipe + link stagger |

**`hero-intro`** (t = 0 when `html.is-loaded` is added; all via classes/transition-delay):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 600 | `.home-hero .line--1 .line-anim` | `scaleX(0) → scaleX(1)` (origin left) | `--ease-line` | — |
| 200 | 800 each | `.home-hero__title .fx-letter` | `opacity 0 → 1`, `translateY(50px) → 0` | `--ease-appear` | 30ms per letter (`--base-delay: 200ms`) |
| 500 | 600 | `.home-hero .line--2 .line-anim` | `scaleX(0) → scaleX(1)` (origin right) | `--ease-line` | — |
| 700 | 800 | `.home-hero__cta` | `opacity 0 → 1`, `translateY(50px) → 0` | `--ease-appear` | — |
| 850 | 800 | `.home-hero__lead` | same | `--ease-appear` | — |
| 950 | 800 | `.home-hero__body` | same | `--ease-appear` | — |
| 1050 | 800 | `.home-hero__social li` | same | `--ease-appear` | 50ms per item |
| 0 | 800 | `#dog-canvas` | `opacity 0 → 1` | `--ease-appear` | — |
| 1200 | 800 | `.site-cookie` | `ds-rise-in` | `--ease-appear` | — |

Implement by giving hero children `--d` values (`700ms`, `850ms`, …) and the class `hero-item`; CSS: `.js .hero-item { opacity:0; transform: translateY(var(--rise)); transition: … var(--d); } html.is-loaded .hero-item { opacity:1; transform:none; }`. The observed v1 order (rules → letters → showreel → lead → socials) is preserved; exact ms are (spec).

**`menu-open`** (t = 0 on burger click):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 700 | `.site-menu` | `clip-path: inset(0 0 100% 0) → inset(0 0 0 0)` | `--ease-menu` | — |
| 0 | 400 | `.burger-bar` | to the X (see Burger) | `--ease-menu` | — |
| 250 | 700 | `.site-menu__list li` | `opacity 0 → 1`, `translateY(40px) → 0` | `--ease-appear` | 70ms (`--i`) |
| 600 | 700 | `.site-menu__side` | `opacity 0 → 1`, `translateY(40px) → 0` | `--ease-appear` | — |

**`menu-close`**: links and side `opacity → 0` over 200ms (no stagger), then at 150ms `.site-menu` `clip-path → inset(100% 0 0 0)` over 600ms `--ease-menu`; at 750ms reset `clip-path: inset(0 0 100% 0)` with transitions disabled and set `visibility: hidden`.

**`modal-open`**: 0ms remove `hidden`; next frame add `.is-open`: backdrop `opacity 0 → 1` 300ms `--ease-appear`; wrapper `opacity 0 → 1` + `translateY(30px) → 0` 600ms `--ease-appear` starting at 100ms. **`modal-close`**: remove `.is-open` (300ms reverse), then set `hidden` at 300ms.

**`case-switch`**: 0ms old panel loses `.is-active` (fade out 500ms); same frame new panel gains `.is-active` (children stagger 0/60/120/180ms); `body[data-case]` changes, CSS `--case-current` updates instantly; the dog halo color lerps toward the new color over ~600ms (factor 0.08 per frame).

### Page transitions

The original crossfades `<main data-router-view>` with the `.appear-fade-up` motion (translateY 50px → 0, opacity 0 → 1, 800ms) on route change; direct loads skip it. The sample is one page: N/A. On first load `main` does NOT animate as a whole (only the hero-intro items do).

---

## Behavior & State

### Boot

- **Elements:** `document.documentElement`.
- **State:** `html.js` (added first line of the IIFE), `reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches`, `canDog` (see Dog scene).
- **Events:** script runs synchronously at end of `<body>`.
- **Pseudo-code:**
  1. `root.classList.add('js')`.
  2. Split text (`[data-split]`).
  3. Start loader; build dog scene if `canDog`.
  4. Wire menu, showreel, cases, cookie, volume, language chips, in-view observer, scroll + pointer handlers.
- **Edge cases:** if any step throws, catch it, add `html.is-loaded` and `html.no-dog`, hide the loader; the page MUST remain fully readable.

### Loader

- **Elements:** `#loader`, `.site-loader__percent`, `[role=status]`.
- **State:** `progress` 0 → 1; `minDuration = 1200ms` (spec), `maxDuration = 4000ms` (spec); `start = performance.now()`.
- **Events:** progress milestones: script start 0.2, Three.js present 0.45, scene built 0.8, first frame rendered 1.0 (no-dog path: jump to 1.0 after 600ms).
- **Pseudo-code:**
  1. `setProgress(p)`: `ring.style.strokeDashoffset = 163.36 * (1 - p)`; status text = `loader.status` + `Math.round(p*100) + '%'`.
  2. When `progress === 1` and `elapsed >= minDuration`, or `elapsed >= maxDuration`: `root.classList.add('is-loaded')`; loader `opacity → 0` (800ms); `setTimeout(() => loader.hidden = true, 800)`.
- **Edge cases:** reduced motion → `minDuration = 0`, no ring transition, loader removed immediately after progress 1. No-JS → loader never displays (CSS gate on `html.js`).

### Split text

- **Elements:** `[data-split]` (hero H1, about H2).
- **State:** none after run.
- **Pseudo-code:**
  1. `full = el.textContent.trim().replace(/\s+/g,' ')`; `el.setAttribute('aria-label', full)`.
  2. Lines: if the element has `.fx-line` children use them; else treat the whole element as one line.
  3. For each line: words = `line.textContent.trim().split(' ')`; clear; for each word create `span.fx-word`, for each character create `span.fx-letter` with `style="--i:N"` (global counter); append; set `aria-hidden="true"` on the line.
  4. About title: `--base-delay: 0ms`, its letters reveal when the H2 gets `.in-view` (observer) → add `.is-revealed`.
- **Edge cases:** reduced motion → skip splitting entirely (plain text, no transitions).

### In-view reveals

- **Elements:** `.js-in-view`, `.line` outside the hero, `[data-split]` outside the hero.
- **State:** `.in-view` (added once, never removed).
- **Events:** `IntersectionObserver(cb, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })`.
- **Pseudo-code:** on `isIntersecting`: `el.classList.add('in-view')`; if `el.matches('[data-split]')` also add `is-revealed`; `observer.unobserve(el)`.
- **Edge cases:** no `IntersectionObserver` or reduced motion → add `.in-view` / `.is-revealed` to all immediately. Case rows get `--d: index * 60ms`.

### Header links and burger / menu

- **Elements:** `.site-header__burger`, `#menu`, `.site-menu__link`, `body`.
- **State:** `menuOpen = false`; classes `.site-menu.is-open`, `body.is-menu-open` (`overflow: hidden`), `aria-expanded` on the burger, `aria-hidden` + `inert` on `#menu` when closed.
- **Events:**
  - burger `click` → toggle.
  - `keydown` Escape while open → close, focus burger.
  - menu link `click` → close, then let the anchor scroll.
  - `Tab`/`Shift+Tab` inside the open menu → focus trap cycles between the burger (which stays above the menu) and the last menu control.
- **Pseudo-code (open):** `menu.removeAttribute('inert')`; `menu.setAttribute('aria-hidden','false')`; add `.is-open`; burger `aria-expanded="true"`, `aria-label` = `menu.close_label`; `body.is-menu-open`; after 250ms focus the first `.site-menu__link`.
- **Pseudo-code (close):** reverse; burger label `menu.open_label`; return focus to burger.
- **Edge cases:** reduced motion → no clip-path transition (instant), links visible without stagger. Resize while open: nothing to recompute.

### Case switch

- **Elements:** `.case-row`, `.case-row__link[data-case]`, `.case-scene[data-case]`, `body`.
- **State:** `activeCase = 1`; `body.dataset.case = '1'`.
- **Events:** `mouseenter` and `focus` on each `.case-row__link` → `activate(n)`. On `(hover: none)` devices: `click` on a row link → `preventDefault()` + `activate(n)` + scroll the stage into view if it is below the fold (≤ 815 only).
- **Pseudo-code:** `activate(n)`: if `n === activeCase` return; remove `.is-active` from old row and old scene; add to new; `body.dataset.case = n`; `dog.setTint(getComputedStyle(root).getPropertyValue('--case-' + n))`; `activeCase = n`.
- **CSS:** `body[data-case="1"] { --case-current: var(--case-1); }` … through 7.
- **Edge cases:** the list's `mouseleave` does NOT reset; the last hovered case stays. Reduced motion: panels swap without transform (opacity only, 150ms).

### Dog scene (WebGL stand-in)

- **Elements:** `#dog-canvas`, `.dog-fallback`.
- **State:** `canDog = !!window.THREE && webglOK && innerWidth > 1030 && !matchMedia('(pointer: coarse)').matches`; `mouse = {x:0, y:0}` (−1…1), `smooth = {x:0, y:0}`; `scrollP` 0…1; `tint` (THREE.Color, default `#FF4940`); `targetTint`.
- **Scene recipe (Three.js r128):**
  1. `renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })`; `setPixelRatio(Math.min(devicePixelRatio, 2))`; `setClearColor(0x000000, 0)`; `setSize(innerWidth, innerHeight)`.
  2. `camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100)`; `camera.position.set(0, 0.6, 9)`; `camera.lookAt(0, 0.2, 0)`.
  3. Matcap texture: 256×256 `<canvas>`; fill `#0E101A`; radial gradient centered (100, 90), r0 0 → r1 150: stops `0 #FFFFFF`, `0.22 #BBC2E5`, `0.55 #646D9E`, `0.85 #1C1F33`, `1 #0E101A`; then a second radial gradient centered (190, 200), r 0 → 110: `0 rgba(255, 73, 64, 0.45)`, `1 rgba(255, 73, 64, 0)` (warm rim). `tex = new THREE.CanvasTexture(c)`.
  4. `mat = new THREE.MeshMatcapMaterial({ matcap: tex, flatShading: true })`; `dark = new THREE.MeshBasicMaterial({ color: 0x0E101A })`.
  5. Geometry (all in `dog = new THREE.Group()`; units are world units):

| Part | Geometry | Position (x, y, z) | Scale / rotation |
| --- | --- | --- | --- |
| body | `SphereGeometry(1, 12, 10)` | (0, 0, 0) | scale (1.6, 0.95, 0.85) |
| chest | `SphereGeometry(0.7, 10, 8)` | (1.05, 0.2, 0) | — |
| haunch | `SphereGeometry(0.62, 10, 8)` | (-1.15, 0.05, 0) | — |
| head group | `Group` at (1.85, 0.95, 0) | — | rotated by cursor |
| skull | `SphereGeometry(0.55, 10, 8)` in head | (0, 0, 0) | scale (1.1, 1, 0.95) |
| snout | `BoxGeometry(0.55, 0.32, 0.42)` in head | (0.6, -0.15, 0) | — |
| nose | `SphereGeometry(0.09, 8, 6)` `dark` in head | (0.89, -0.09, 0) | — |
| ear L / R | `ConeGeometry(0.18, 0.5, 4)` in head | (-0.15, 0.5, ±0.26) | `rotation.z = -0.2` |
| eye L / R | `SphereGeometry(0.05, 6, 6)` `dark` in head | (0.35, 0.12, ±0.3) | — |
| legs ×4 | `CylinderGeometry(0.1, 0.08, 1.0, 6)` | (±1.0 → 0.95 front / -1.0 back, -1.05, ±0.36) | — |
| tail | `CylinderGeometry(0.06, 0.03, 0.9, 6)` | (-1.75, 0.55, 0) | `rotation.z = 0.9` |

  6. Halo: `PlaneGeometry(7, 7)` at (0.3, 0.2, -2) with `MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false, color: tint, opacity: 0.35 })`, where `haloTex` is a 128×128 canvas radial gradient white → transparent (stops `0 rgba(255,255,255,1)`, `0.6 rgba(255,255,255,0.25)`, `1 rgba(255,255,255,0)`).
  7. `rig = new THREE.Group()` holding `dog` + halo; `rig.position.set(2.2, -0.3, 0)` (dog in the right third at 1440); `dog.rotation.y = -0.5`; scene has no lights (matcap needs none).
- **Events:** `pointermove` on window → `mouse.x = e.clientX / innerWidth * 2 - 1`, `mouse.y = -(e.clientY / innerHeight * 2 - 1)`; `scroll` (passive) → `scrollP = scrollY / (docHeight - innerHeight)`; `resize` → renderer size + camera aspect; if width drops ≤ 1030, stop the loop and switch to `no-dog`.
- **Pseudo-code (per frame, `t` seconds):**
  1. `smooth.x += (mouse.x - smooth.x) * 0.05`; same for y.
  2. `dog.rotation.y = -0.5 + Math.sin(t * 0.4) * 0.12 + scrollP * Math.PI * 1.2`.
  3. `head.rotation.y = smooth.x * 0.5`; `head.rotation.z = smooth.y * 0.25`.
  4. `body.scale.y = 0.95 + Math.sin(t * 1.6) * 0.015` (breathing).
  5. `tail.rotation.x = Math.sin(t * 6) * 0.25` (wag).
  6. `camera.position.x = smooth.x * 0.4`; `camera.position.y = 0.6 + smooth.y * 0.25`; `camera.lookAt(0, 0.2, 0)`.
  7. `rig.position.y = -0.3 + scrollP * 0.6`.
  8. `tint.lerp(targetTint, 0.08)`; `halo.material.color.copy(tint)`.
  9. `renderer.render(scene, camera)`; request next frame. Pause when `document.hidden`.
- **Edge cases:** reduced motion → render one frame only (no idle, no cursor, no scroll; re-render on resize and on tint change). WebGL context creation throws → catch, `no-dog`. Touch / ≤ 1030 → never create the renderer.

### Background parallax

- **Elements:** `.home-background`, `.home-about__bg`.
- **Pseudo-code:** in a rAF-throttled scroll handler set `root.style.setProperty('--scroll-y', scrollY)`; CSS `.home-background { transform: translate3d(0, calc(var(--scroll-y, 0) * 0.3px), 0); }` and `.home-about__bg { transform: translate3d(0, calc((var(--scroll-y, 0) - var(--about-top, 0)) * -0.05px), 0); }` (`--about-top` = the about section's `offsetTop`, set on load and resize).
- **Edge cases:** reduced motion → no property updates.

### Showreel modal + mock player

- **Elements:** `.js-show-showreel`, `#showreel`, `[data-close]`, `.player`, `.player__toggle`, `.player__progress`, `.player__time`.
- **State:** `open = false`, `lastFocus`, `playing = false`, `elapsed = 0` (seconds), `duration = 90`.
- **Events:** trigger `click` → `preventDefault`, `openModal()`; `[data-close]` click or Escape → `closeModal()`; toggle click or Space/Enter → play/pause; Tab trapped between close button and toggle.
- **Pseudo-code:** `openModal`: close the menu if open; `lastFocus = document.activeElement`; `modal.hidden = false`; next frame add `.is-open`; `body.is-modal-open` (`overflow:hidden`); focus the toggle. Play: `setInterval` 250ms adds 0.25s; progress `scaleX(elapsed/duration)`; time `m:ss / 1:30`; at the end reset to 0 and pause. `closeModal`: pause, remove `.is-open`, after 300ms `hidden = true`, restore focus.
- **Edge cases:** reduced motion → no transforms, opacity only. The stage gradient's light sweep (recipe `player.stage`) animates only while playing.

### Ambient sound (volume toggle)

- **Elements:** `.site-volume`.
- **State:** `ctx = null`, `playing = false`; `aria-pressed`.
- **Events:** click → toggle. Never autoplay.
- **Pseudo-code (on first play):** `ctx = new (AudioContext || webkitAudioContext)()`; two `OscillatorNode`s type `sine` at 55Hz and 82.5Hz plus one `triangle` at 110Hz detuned +7 cents; through a `BiquadFilterNode` lowpass 420Hz Q 0.7; into `gain` (start 0). Play: `ctx.resume()`, `gain.gain.setTargetAtTime(0.04, ctx.currentTime, 0.4)`. Mute: `setTargetAtTime(0, ctx.currentTime, 0.2)`. Toggle `.is-playing`, `aria-pressed`, visually hidden label `sound.on` / `sound.off`.
- **Edge cases:** no Web Audio → button still toggles its visual state (silent). Reduced motion → no `ds-pulse` (static ring).

### Cookie pill

- **State:** `localStorage['ds-consent']` = `"accept"` | `"deny"`.
- **Pseudo-code:** on load, if the key exists keep `hidden`; else remove `hidden` and let `ds-rise-in` run 1200ms after `is-loaded`. On button click: write the key (wrap in try/catch), add `.is-leaving`, after 300ms set `hidden`.
- **Edge cases:** storage blocked → hide for the session only.

### Language chips

- **Pseudo-code:** click → set `aria-pressed="true"` + `.is-active` on the clicked chip, false on the other; move the `icon-caret-down` svg to the active chip; set `document.documentElement.lang` to `en` or `es`. No text is translated in the sample (spec).

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| `tools/tmp/dogstudio/models/dog.drc__ac0e69db.glb` | glTF binary + Draco | 860KB | `https://dogstudio.co/app/themes/portfolio-2018/static/assets/dog/dog.drc.glb` | the mascot; one matcap material |
| `tools/tmp/dogstudio/other/draco_decoder__41f20394.wasm` | WebAssembly | 230KB | `…/static/assets/dog/draco/` | Draco decoder |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| GT Sectra Display | 400, 500, 700 | woff2 + woff | `tools/tmp/dogstudio/fonts/GTSectraDisplay-*` | yes (6 files) |
| Heebo | 200, 300, 400, 500, 700 | woff2 + woff | `tools/tmp/dogstudio/fonts/Heebo-*` | yes (10 files) |
| Gilroy | 400, 500, 700 | woff2 + woff | `tools/tmp/dogstudio/fonts/Gilroy-*` | yes (6 files) |
| Avenir | system | — | OS | no (Plyr only) |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/matcap-combined-resized__28957e75.jpg` | JPEG | not recorded | 543KB | `…/assets/images/dog/matcap-combined-resized.jpg` | matcap atlas (~30 swatches) |
| `images/dog_normals__48091c87.jpg` | JPEG | not recorded | 450KB | `…/assets/images/dog/dog_normals.jpg` | normal map |
| `other/dog_diffuse__ace3125f.dds`, `dog_specular__5bd4afef.dds`, `branches_diffuse__9a392686.dds`, `branches_normals__059bf398.dds` | DDS | not recorded | 256KB each | `…/assets/…` | GPU textures (dog + branches) |
| `images/background-1440__*.png` (5) | PNG | 1440 wide | 4.4MB total | `…/assets/images/cases/<case>/background-1440.png` | per-case panel art |
| `images/background-xl__*.png` (2) | PNG | not recorded | 140KB + 352KB | `…/assets/images/menu/background-xl.png` | menu backdrop art |
| `images/dog__*.png` (5) | PNG | not recorded | 84–210KB each | `…/assets/images/loader/dog-*.png` | loader sprite frames |
| `images/noise__7999ae67.png` | PNG | not recorded | 58KB | `…/assets/images/noise.png` | film-grain overlay (usage not recorded) |
| `images/quote__f1eb58d0.png` | PNG | not recorded | 850KB | assumed `…/assets/images/quote.png` | large quote graphic |
| `images/baseline__03af1242.png` | PNG | not recorded | 7KB | `…/assets/images/menu/baseline.png` | motto raster |
| `images/cover__1a38af82.jpg`, `share-facebook__8d325eb8.jpg` | JPEG | not recorded | 39KB, 72KB | `…/images/shared/` | cover / OG |
| `images/flag-en__6c8d459c.jpg`, `flag-mx__37380bf3.jpg` | JPEG | not recorded | <1KB | `…/assets/images/` | language flags |
| `images/grid__*.png`, `shadow__*.png`, `pattern__*.png`, `dots__*.png`, `caret-right__*.png`, `favicon__*.png` | PNG | small | 0.4–2.9KB | `…/assets/images/` | utility rasters |

### SVGs & icons

- 3 inline SVGs: the logo (`viewBox="0 0 401.23099 116.838"`, 14 paths), the loader ring (2 circles), the motto baseline (`viewBox="0 0 30.67 54.43"`, 5 paths). All `currentColor`.
- 1 sprite file: `svgs/spritesheet__a9a6a20b.svg` (9KB, 24 symbols listed in Iconography).

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `tools/tmp/dogstudio/media/ambience__c798ba44.mp3` | MP3, 322KB | ambient loop toggled by `.site-volume` |
| (external) Vimeo 836218697 | video | showreel via Plyr |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| 3D dog (`dog.drc.glb` + DDS + matcap) | Three.js r128 primitive dog | Behavior → Dog scene, steps 1–7 (spheres/boxes/cones/cylinders, `MeshMatcapMaterial` with a generated canvas matcap, `flatShading: true`) |
| Mobile static dog image | `.dog-fallback` orb (`dog.fallback`) | `background: radial-gradient(circle at 38% 34%, #FFFFFF 0%, #BBC2E5 18%, #646D9E 45%, #1C1F33 72%, rgba(14, 16, 26, 0) 73%), radial-gradient(circle at 70% 78%, rgba(255, 73, 64, 0.35) 0%, rgba(255, 73, 64, 0) 55%);` `aspect-ratio: 1; border-radius: 50%;` |
| Hero `<picture>` background (`bg.hero`) | CSS gradient | `background: radial-gradient(60% 50% at 75% 35%, rgba(100, 109, 158, 0.22) 0%, rgba(14, 16, 26, 0) 70%), radial-gradient(40% 40% at 15% 85%, rgba(255, 73, 64, 0.06) 0%, rgba(14, 16, 26, 0) 70%), linear-gradient(180deg, #0E101A 0%, #131419 100%);` |
| About background (`bg.about`) | CSS gradient | `background: radial-gradient(50% 45% at 20% 40%, rgba(88, 165, 196, 0.08) 0%, rgba(14, 16, 26, 0) 70%), radial-gradient(45% 40% at 85% 70%, rgba(100, 109, 158, 0.12) 0%, rgba(14, 16, 26, 0) 70%);` |
| Menu backdrop art (`bg.menu`) | CSS gradient | `background: radial-gradient(70% 60% at 80% 20%, rgba(100, 109, 158, 0.25) 0%, rgba(19, 20, 25, 0) 70%), radial-gradient(50% 50% at 10% 90%, rgba(255, 73, 64, 0.08) 0%, rgba(19, 20, 25, 0) 70%), #131419;` |
| Per-case panel art (`case.art`) | CSS gradient using the active case color | `background: radial-gradient(80% 60% at 70% 25%, color-mix(in srgb, var(--case-current) 55%, transparent) 0%, transparent 70%), radial-gradient(60% 50% at 20% 80%, color-mix(in srgb, var(--case-current) 25%, transparent) 0%, transparent 70%), linear-gradient(160deg, #1C1F33 0%, #0D0E12 100%);` plus `::after` scrim `linear-gradient(180deg, rgba(13, 14, 18, 0) 35%, rgba(13, 14, 18, 0.92) 100%)` so the white text stays ≥ 15:1. Fallback where `color-mix` is unsupported: the third (linear) layer alone. |
| Showreel video (`player.stage`) | CSS gradient stage | `background: linear-gradient(120deg, #131419 0%, #1C1F33 45%, #363C5C 50%, #1C1F33 55%, #0E101A 100%); background-size: 300% 100%;` animate `background-position` 100% → 0% over 6s linear infinite only while `.player.is-playing` |
| Ambience MP3 | Web Audio drone | Behavior → Ambient sound |
| Loader dog sprite | pulsing red dot | `.site-loader__dot` 8px `--accent`, `ds-pulse-dot` |
| Logo SVG | text wordmark | `--font-display` 700, 24px, tracking -0.02em, white, followed by a red "." |
| Motto baseline SVG / PNG | text line | `--font-display` 700, 20px (footer) / 28px (menu), copy key `footer.motto` |
| Film-grain noise PNG | not reproduced (usage not recorded in v1) | — |
| Flags | text chips | `lang.en`, `lang.es` |
| Favicon | inline SVG data URI | `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230E101A'/%3E%3Ccircle cx='16' cy='16' r='5' fill='%23FF4940'/%3E%3C/svg%3E">` |

The build MUST NOT hotlink or copy any asset from the original site (no Vimeo embed, no GLB, no PNG/JPG, no MP3, no font files from the dump).

---

## Motion & Interaction

### Principles

- Default reveal: `--dur-appear` 800ms, `--ease-appear`, `--rise` 50px, `--delay-appear` 100ms.
- Lines and underlines: `--dur-line` 600ms, `--ease-line`.
- Small hovers: `--dur-fast` 300ms, `--ease-caret`.
- Overlay wipes: `--dur-menu` 700ms, `--ease-menu`.
- Motion is single-axis (vertical rises, horizontal draws); nothing rotates in the DOM except the burger bars.
- The dog is the only continuously moving thing; DOM motion stops once revealed.

### Specific behaviors

- **Text link hover:** caret `translateX(8px)` 400ms + red underline `scaleX(0 → 1)` 600ms (`.link--caret`).
- **Underline link hover:** red 2px bar grows from the left 600ms, shrinks to the right on leave (`.link--under`).
- **Case row hover:** ghost → white 300ms, name slides 12px right 400ms, case-color bar draws, panel cross-fades 500ms.
- **Menu link hover:** link slides 12px right, siblings dim to 0.35.
- **Reveals:** `.js-in-view` rises 50px over 800ms when 15 % visible (rootMargin −10 % bottom).
- **Title letters:** 30ms stagger, 800ms each.
- **Cursor:** no custom cursor (none observed); the dog's head follows the pointer instead.
- **Scroll:** dog turns 1.2π across the full page; hero background drifts at 0.3× scroll.
- **Buttons:** press scales 0.94–0.96 for 100ms.

### Reduced motion

`@media (prefers-reduced-motion: reduce)`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
    scroll-behavior: auto !important;
  }
  .js .js-in-view, .js .hero-item, .fx-letter { opacity: 1 !important; transform: none !important; }
  .line-anim { transform: scaleX(1) !important; }
  .home-background, .home-about__bg { transform: none !important; }
}
```

JS (`reduceMotion === true`): skip text splitting; add `.in-view` to all reveal targets at boot; loader min duration 0; dog renders a single static frame; no parallax variable updates; volume pulse off. The original only gated motion by device type (Detectizr `disable-motion` on mobile/tablet); the build honours the user preference instead, in addition to the device rule for the 3D scene.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop (xl) | default (> 1030px) | 45px | 12 in a 1024px column | full layout, WebGL dog |
| Large tablet (l) | `@media (max-width: 1030px)` | 45px | 12 | no WebGL (fallback orb), smaller section pads, hero side cols 7–12, about title full width |
| Tablet / mobile (m) | `@media (max-width: 815px)` | 30px | 1 | header nav hidden, all grids single column, case stage below list, cookie full width, footer 2-up cities |
| Small mobile (xxs) | `@media (max-width: 450px)` | 20px | 1 | wordmark 20px, year above case name, footer cities stacked, volume 48px, cookie above volume |
| Touch | `@media (hover: none)` | — | — | hover effects become `:active`/focus equivalents; case rows activate on tap |

Per section:

- **Header:** padding follows `--pad-header-y` (50 / 50 / 30 / 20) and `--gutter`. Nav hidden ≤ 815.
- **Hero:** title 120 → 64 → 56px; side block moves under the CTA ≤ 815; rules shrink to max 160px ≤ 815.
- **Cases:** rows 80 → 42.67 → 36px; stage sticky only > 815; ≤ 815 stage is static with `aspect-ratio: 4 / 3` and placed after the list.
- **About:** paragraphs side by side > 815, stacked ≤ 815.
- **Footer:** 4 columns > 1030; cities 3-across + social full row ≤ 1030; 2-up ≤ 815; stacked ≤ 450.
- **Menu:** two columns > 815, one column ≤ 815.
- **320px rule:** at 320 × 568 nothing overflows horizontally (`document.documentElement.scrollWidth === 320`). Guarantees: `body { overflow-x: clip; }` is NOT used to hide overflow — instead every element fits: title 56px lines ≤ 10 chars, case names ≤ 13 chars at 36px, cookie `width: auto` with 20px insets, menu links 40px ≤ 9 chars.
- **Touch:** `(hover: none)` → `.link--caret` shows the underline at `scaleX(1)` permanently for the active case link only; case rows switch on tap; no hover-only content exists elsewhere.

---

## Content & Voice

- **Tone:** confident, brief, slightly cheeky; a studio talking about itself in the first person plural.
- **Sentence length:** display lines 2 words each; lead 15–20 words; body 20–30 words; case blurbs 12–18 words.
- **Capitalization:** hero title in Title Case; everything else sentence case; eyebrows written in sentence case and uppercased by CSS.
- **Punctuation:** em dashes for asides in body copy; a trailing red period after city names (a brand device); no exclamation marks.
- **CTA vocabulary:** "All our …" link framing (a signature), "Watch …", "Discover …", "See the case". Buttons are single words (Accept / Deny style).

### Copy deck for the build

All text below is original to this spec. Client and project names are fictional.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `a11y.skip` | `.skip-link` | Skip to content | 15 |
| `brand.wordmark` | `.site-logo` | Dogstudio | 9 |
| `brand.home_label` | `.site-logo[aria-label]` | Dogstudio, back to top | 22 |
| `nav.stories` | header link 1 | All our stories | 15 |
| `nav.work` | header link 2 | All our work | 12 |
| `menu.open_label` | burger `aria-label` | Open menu | 9 |
| `menu.close_label` | burger `aria-label` (open) | Close menu | 10 |
| `loader.status` | loader status | Loading the studio… | 19 |
| `hero.title_l1` | `#hero h1` line 1 | Odd Ideas, | 10 |
| `hero.title_l2` | `#hero h1` line 2 | Made Real. | 10 |
| `hero.showreel` | hero CTA, menu CTA | Watch the reel | 14 |
| `hero.lead` | `.home-hero__lead` | We are a small pack of designers and engineers who turn curious briefs into things people want to touch. | 104 |
| `hero.body` | `.home-hero__body` | Brand worlds, installations and digital products — sketched by hand, built in code, shipped with care. | 102 |
| `social.fb` | hero social 1 | Facebook | 8 |
| `social.ins` | hero social 2 | Instagram | 9 |
| `social.dri` | hero social 3 | Dribbble | 8 |
| `social.tw` | hero social 4 | Twitter | 7 |
| `social.md` | hero social 5 | Medium | 6 |
| `cases.title` | `#cases h2` | Selected work | 13 |
| `case.1.year` | row 1 | 2024 | 4 |
| `case.1.name` | row 1, panel 1 | Night Bloom | 11 |
| `case.1.tag` | panel 1 | Festival identity | 17 |
| `case.1.body` | panel 1 | A light-reactive identity for a three-night music gathering by the river. | 73 |
| `case.2.year` | row 2 | 2023 | 4 |
| `case.2.name` | row 2, panel 2 | Harbor Signal | 13 |
| `case.2.tag` | panel 2 | Installation | 12 |
| `case.2.body` | panel 2 | Waterfront projections that answer the tide with slow, shifting color. | 70 |
| `case.3.year` | row 3 | 2023 | 4 |
| `case.3.name` | row 3, panel 3 | Paper Comets | 12 |
| `case.3.tag` | panel 3 | Museum exhibit | 14 |
| `case.3.body` | panel 3 | A hands-on space gallery where every exhibit can be picked up and played. | 73 |
| `case.4.year` | row 4 | 2022 | 4 |
| `case.4.name` | row 4, panel 4 | Glass Orchard | 13 |
| `case.4.tag` | panel 4 | Web experience | 14 |
| `case.4.body` | panel 4 | A browser garden for a fictional glassworks, grown one visit at a time. | 71 |
| `case.5.year` | row 5 | 2022 | 4 |
| `case.5.name` | row 5, panel 5 | Mono Parade | 11 |
| `case.5.tag` | panel 5 | Campaign | 8 |
| `case.5.body` | panel 5 | A black-and-white street campaign with one loud splash of pink per city. | 72 |
| `case.6.year` | row 6 | 2021 | 4 |
| `case.6.name` | row 6, panel 6 | Tidewater | 9 |
| `case.6.tag` | panel 6 | Wayfinding | 10 |
| `case.6.body` | panel 6 | Trail signs and a pocket map that guide hikers through a coastal reserve. | 72 |
| `case.7.year` | row 7 | 2021 | 4 |
| `case.7.name` | row 7, panel 7 | Velvet Engine | 13 |
| `case.7.tag` | panel 7 | Live visuals | 12 |
| `case.7.body` | panel 7 | Real-time stage graphics played alongside a forty-piece orchestra. | 66 |
| `case.link` | every panel link | See the case | 12 |
| `about.eyebrow` | `#about` eyebrow | About the studio | 16 |
| `about.title` | `#about h2` | We build worlds with a wink — strange, warm, precise, and always made to be explored. | 85 |
| `about.p1` | about paragraph 1 | The studio started with one stubborn belief: a screen deserves the same craft as a film set. Every project begins with a story and ends with a detail nobody asked for. | 166 |
| `about.p2` | about paragraph 2 | Today we are designers, developers and producers across three cities. We prototype early, argue kindly, and only ship work we would happily show our friends. | 158 |
| `about.link` | about link | What we stand for | 17 |
| `footer.city1` | city 1 | Ghent | 5 |
| `footer.city1_line` | city 1 detail | Studio and workshop | 19 |
| `footer.city2` | city 2 | Lyon | 4 |
| `footer.city2_line` | city 2 detail | Design and motion | 17 |
| `footer.city3` | city 3 | Austin | 6 |
| `footer.city3_line` | city 3 detail | Production and tech | 19 |
| `footer.motto` | footer + menu motto | Made with bite. | 15 |
| `pill.fb` | pill | Fb | 2 |
| `pill.ins` | pill | Ins | 3 |
| `pill.dri` | pill | Dri | 3 |
| `pill.tw` | pill | Tw | 2 |
| `pill.news` | menu pill | Newsletter | 10 |
| `footer.contact_lead` | mail line | Got a strange idea? | 19 |
| `footer.contact_email` | mail line | hello@studio.example | 20 |
| `footer.privacy` | privacy link | Privacy | 7 |
| `lang.en` | chip 1 | EN | 2 |
| `lang.es` | chip 2 | ES | 2 |
| `sound.label` | volume (hidden) | Ambient sound | 13 |
| `sound.on` | volume state (hidden) | Sound on | 8 |
| `sound.off` | volume state (hidden) | Sound off | 9 |
| `cookie.text` | cookie pill | This demo keeps one small preference in your browser so it remembers your choice. Nothing else is stored or shared. | 116 |
| `cookie.accept` | cookie button 1 | Accept | 6 |
| `cookie.deny` | cookie button 2 | Deny | 4 |
| `menu.studio` | menu 1 | Studio | 6 |
| `menu.cases` | menu 2 | Cases | 5 |
| `menu.careers` | menu 3 | Careers | 7 |
| `menu.values` | menu 4 | Values | 6 |
| `menu.contact` | menu 5 | Contact | 7 |
| `showreel.title` | modal title (hidden) | Studio reel | 11 |
| `showreel.close` | close `aria-label` | Close the reel | 14 |
| `player.play` | toggle `aria-label` | Play the reel | 13 |
| `player.pause` | toggle `aria-label` (playing) | Pause the reel | 14 |
| `meta.title` | `<title>` | Dogstudio — design.md sample build | 34 |
| `meta.description` | meta description | A sample page rebuilt from a design specification: dark cinematic studio site with a 3D mascot. | 96 |

---

## Information Architecture

Observed routes (WordPress, English at `/`, Spanish at `/mx/`):

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | home (observed in full) | the whole page |
| `/news/` | news index ("All our …" header link) | `#news` placeholder (no target; link stays on page) |
| `/cases/` | case studies index | `#cases` anchor |
| `/cases/<slug>/` | case pages | `#case-N` anchors to the panels |
| `/studio/` | about the studio | `#about` |
| `/values/` | values | `#values` placeholder |
| `/careers/` | careers | `#careers` placeholder |
| `/contact/` | contact | `#contact` (footer) |
| `/newsletter/` | Mailchimp subscribe | `#` |
| `/mx/` | Spanish root (Polylang) | language chip toggles `lang` only |
| Vimeo showreel | external video | mock player modal |

Header overlay menu order (observed): Studio · Cases · Careers · Values · Contact. Placeholder anchors (`#news`, `#values`, `#careers`, `#privacy`) MUST NOT throw errors; they simply do nothing visible.

---

## Accessibility

- **Color contrast (computed, see Color → Pairings):**

| Text | Background | Ratio | Result |
| --- | --- | --- | --- |
| `--text-primary` `#FFFFFF` | `--bg-base` `#0E101A` | 18.96 | AAA |
| `--text-primary` | `--bg-elevated` `#131419` | 18.39 | AAA |
| `--text-primary` | `--bg-raised` `#1C1F33` | 16.24 | AAA |
| `--text-secondary` (→ `#747AA2`) | `--bg-base` | 4.56 | AA |
| `--text-secondary` (→ `#767CA2`) | `--bg-elevated` | 4.53 | AA |
| `--text-ghost` (→ `#646980`) | `--bg-base` | 3.50 | AA large (rows ≥ 36px) |
| `--text-eyebrow` (→ `#767B94`) | `--bg-base` | 4.54 | AA |
| `--text-label` `#7A83B8` | `--bg-base` | 5.21 | AA |
| `--accent` `#FF4940` | `--bg-base` | 5.67 | AA |
| `--accent` | `--bg-elevated` | 5.50 | AA |
| `--bg-base` | `--accent` (selection) | 5.67 | AA |
| `#FFFFFF` | `--accent-hover` | 5.72 | AA |
| case tags 1–6 | `--bg-base` | 5.77–8.99 | AA |
| `--case-7-text` `#9A6BFF` | `--bg-base` | 5.35 | AA |

  Year stamps are 9px and use `--text-ghost` (3.50) when idle; they are supplementary (the row name carries the meaning) and turn white (18.96) when active. This is the one accepted sub-4.5 small-text pairing; it is decorative duplication of the case data shown in the panel.
- **Focus indicators:** global rule
  ```css
  :focus { outline: none; }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
  ```
  Component offsets are listed in each states table. Never remove focus without this replacement. The original relied on Plyr's blue ring and hover underlines; the build gives every control the red ring (≥ 3:1 against `#0E101A` and `#131419`).
- **Keyboard:** tab order = skip link → wordmark → header links → burger → hero CTA → hero socials → case rows 1–7 (each focus activates its panel) → active panel link → about link → footer mail → privacy → chips → volume → cookie buttons. The six inactive case panels have `visibility: hidden`, so their links are not focusable. Menu: focus trap while open, Escape closes and returns focus to the burger. Modal: focus moves to the play toggle on open, trap between close and toggle, Escape closes and restores focus.
- **Landmarks:** `header` (banner), `nav[aria-label="Quick links"]`, `main#main` (`tabindex="-1"` for the skip link), `section`s with `aria-labelledby`, `footer` (contentinfo), `nav#menu[aria-label="Main menu"]`, `aside.site-cookie[aria-label="Cookie preferences"]`, `div[role="dialog"][aria-modal="true"]`.
- **Headings:** one `h1` (hero title, `aria-label` with the full text after splitting), `h2` for cases title, about title and modal title (hidden), `h3` for each case panel name.
- **Motion:** see Motion & Interaction → Reduced motion. The original had no `prefers-reduced-motion` rule.
- **Alt text:** there are no `<img>` elements. Decorative layers (`.home-background`, canvas, orb, panel art, sprite) carry `aria-hidden="true"`. Icon-only buttons have `aria-label`s from the copy deck.
- **State announcements:** `aria-expanded` on the burger, `aria-pressed` on the volume button and language chips, `aria-live="polite"` on the case stage, `role="status"` on the loader.
- **Original shortfalls the build fixes:** sub-3:1 ghost rows (0.3 alpha), sub-4.5 eyebrows (`#646D9E`), red cookie buttons at 4.35, a hidden H1 with the visible title in a `<p>`, no reduced-motion support, audio controls without state.

---

## Build Specification

### Files

- `showcase/html/dogstudio/index.html` — links `../../css/dogstudio/style.css`
  and `../../js/dogstudio/script.js` (two levels up, exactly).
- `showcase/css/dogstudio/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/dogstudio/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dogstudio — design.md sample build</title>
  <meta name="description" content="A sample page rebuilt from a design specification: dark cinematic studio site with a 3D mascot.">
  <meta name="theme-color" content="#0E101A">
  <link rel="icon" href="data:image/svg+xml,…(see Substitution plan)…">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@200;300;400;500;700&family=Montserrat:wght@500;700&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/dogstudio/style.css">
</head>
```

Scripts go at the end of `<body>`: Three.js r128 first, then `../../js/dogstudio/script.js` (both without `defer`/`async`).

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every copy-deck string in place and the sprite `<symbol>`s from Iconography.
2. In `style.css`, paste the Design Tokens `:root` block verbatim, then the three breakpoint `:root` overrides from its comment.
3. Base: reset (`box-sizing`, margins), `html` smoothing, `body { background: var(--bg-base); color: var(--text-primary); font: 400 var(--fs-body)/var(--lh-body) var(--font-sans); }`, `::selection`, `:focus-visible`, `.u-visually-hidden`, `.u-sprite`, `.skip-link`.
4. Layout: `.center` width rule, the 12-col grid utility, section boxes and paddings from Page Blueprint (desktop values).
5. Fixed layers: `.home-background`, `#dog-canvas`, `.dog-fallback`, header, volume, cookie — with the z-index tokens.
6. Components: caret link, underline link, red rule, split-text classes, burger, menu, case row, case panel, pills, chips, cookie buttons, player — each with every state in its table.
7. Section styles: hero grid placement, cases grid + sticky stage, about grid, footer grid.
8. Reveal system: `.js .js-in-view`, `.hero-item`, `.fx-letter`, `.in-view`, `html.is-loaded` rules; `@keyframes` block.
9. Media queries: 1030 → 815 → 450 in that order, then `(hover: none)`, then `prefers-reduced-motion` last.
10. JS boot: `html.js`, reduced-motion flag, text split, loader with progress milestones.
11. JS: in-view observer, hero-intro delays, menu (with focus trap + Escape), case switch, cookie, language chips.
12. JS: Three.js dog scene with the exact recipe; fallback path; resize; visibility pause.
13. JS: showreel modal + mock player; Web Audio volume toggle.
14. Check every Acceptance Criteria item at 1440×900, 768×1024, 375×812 and 320×568; run `node --check` on the JS.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not draw a dog icon, paw or any logo mark in SVG next to the wordmark (the cheap build drew a dog-head SVG logo); the logo is text only.
- Do not use Fraunces or any soft/wonky serif for the display face; use Playfair Display 700 for the title.
- Do not let the label face fall back to a serif; `--font-label` is Montserrat with sans fallbacks.
- Do not center the hero title or the case list; everything aligns to the left edge of the 1024px column except the second red rule and the footer social block.
- Do not put the hero lead under the title at full width on desktop; it lives in columns 8–12 next to the CTA row.
- Do not color case rows with their case color; idle rows are `--text-ghost`, active rows white; the case color is only on the panel tag, the panel art, the row bar and the dog halo.
- Do not use red for body text, headings or backgrounds; red is for 2px rules, carets, underlines, dots, cookie buttons and focus rings only.
- Do not load GSAP, Plyr or a Vimeo iframe; do not autoplay audio.
- Do not add rounded corners to panels, the modal or the menu (radius 0); only the cookie pill (20px), chips/pills (3px) and round buttons are rounded.
- Do not add drop shadows to cards or text.
- Do not shrink the desktop section pads (200 / 405 / 365 / 549px); the empty space is the dog's stage.
- Do not leave content invisible without JS: all reveal hiding is scoped under `html.js`.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` background computes to `rgb(14, 16, 26)` (`#0E101A`).
- [ ] At 1440×900, `#hero h1` computes to Playfair Display 700, 120px, line-height ≈ 106.8px (0.89), letter-spacing −4.8px, color `rgb(255, 255, 255)`, and its left edge is at x = 208px.
- [ ] `#hero h1` renders exactly two lines: `Odd Ideas,` / `Made Real.`
- [ ] Both hero rules are 2px tall, filled `rgb(228, 51, 51)` (`#E43333`); `.line--1` starts at x = 208px, `.line--2` ends at x = 1232px.
- [ ] `.home-hero__lead` computes to Heebo 300, 23px, line-height ≈ 34.96px, and its left edge sits on column 8 (x ≈ 752px at 1440).
- [ ] Idle `.case-row__name` computes to Heebo 200, 80px, line-height 60px, color `rgba(187, 194, 229, 0.5)`; the active row's name is `rgb(255, 255, 255)`.
- [ ] `.home-cases__title` and `.home-about__eyebrow` compute to Montserrat 700, uppercase, 8px / 9px, letter-spacing 4px / 3.6px.
- [ ] The about title computes to Playfair Display 400, 50px, line-height 50px.
- [ ] Footer city names are Heebo 300 22px white, each followed by a `#FF4940` period.
- [ ] The cookie pill has `border-radius: 20px`, padding 40px, background `#0E101A`, and red (`#FF4940`) text buttons.
- [ ] No element other than the cookie pill, chips/pills, the volume button, the play button and dots has a non-zero border-radius.
- [ ] At 1440, the WebGL dog renders in the right third of the viewport (rig x ≈ 2.2 world units) with a lavender-to-navy faceted matcap look and a soft colored halo behind it.

### Structure

- [ ] The page has exactly one `h1`, and `main#main` contains `section#hero`, `section#cases`, `section#about` in that order; `footer#contact` follows `main`.
- [ ] `ul.home-cases__list` has 7 `li.case-row` and `.home-cases__stage` has 7 `article.case-scene` with matching `data-case` 1–7.
- [ ] The header contains a text wordmark (no `<svg>` inside `.site-logo`).
- [ ] `index.html` links `../../css/dogstudio/style.css` and `../../js/dogstudio/script.js`, loads Three.js only from `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`, and loads fonts only from the Google Fonts URL in this file.
- [ ] No `<img>`, `<video>`, `<audio>` or `<iframe>` element exists, and no URL in the HTML/CSS/JS points at dogstudio.co or vimeo.com.
- [ ] `style.css` starts with the `:root` token block and contains `@media (max-width: 1030px)`, `@media (max-width: 815px)`, `@media (max-width: 450px)` and `@media (prefers-reduced-motion: reduce)`.

### Behavior

- [ ] On load the loader ring fills, stays at least 1200ms (without reduced motion), then fades and gets `hidden`; `html` gains `is-loaded`.
- [ ] After `is-loaded`, `.line--1` draws first, then the title letters rise with a visible 30ms stagger, then the CTA, lead, body and socials fade up in that order.
- [ ] Hovering or focusing case row 3 makes it white, shows panel 3 with tag color `#58A5C4`, and sets `body[data-case="3"]`; the dog halo shifts toward blue.
- [ ] Moving the pointer to the far left of the viewport turns the dog's head toward the left within about one second.
- [ ] Clicking the burger opens the menu (clip-path wipe, links stagger in), sets `aria-expanded="true"`, focuses the first menu link; Escape closes it and returns focus to the burger.
- [ ] Clicking "Watch the reel" opens the modal, focuses the play button; play advances the progress bar and time; Escape or the backdrop closes it and restores focus.
- [ ] Clicking the volume button toggles `aria-pressed`, starts/stops the pulsing ring and an audible low drone (gain ≤ 0.04); nothing plays before the first click.
- [ ] Accept or Deny hides the cookie pill and it stays hidden after reload (`localStorage['ds-consent']`).
- [ ] With Three.js blocked, the page renders fully with the `.dog-fallback` orb, no console errors, and the loader still exits.

### Responsive

- [ ] At 1030px wide, no WebGL canvas is drawn (`html.no-dog`) and the fallback orb is visible.
- [ ] At 768×1024, the header nav links are hidden, the hero side block sits below the CTA, and the case stage appears below the list.
- [ ] At 375×812, `#hero h1` computes to 56px and case names to 36px; footer cities stack (≤ 450).
- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320 (no horizontal overflow) with the menu closed and with it open.
- [ ] On a touch device (`hover: none`), tapping a case row activates its panel without navigating away.

### Accessibility

- [ ] Tabbing from the top first reaches the visible "Skip to content" link; activating it moves focus to `main#main`.
- [ ] Every focusable control shows a 2px `#FF4940` outline on `:focus-visible`.
- [ ] Body text (`--text-secondary`) composites to ≥ 4.5:1 on `#0E101A`; eyebrows use `#7A83B8` (5.21:1).
- [ ] With `prefers-reduced-motion: reduce`, no letter stagger, reveal translation, parallax, menu wipe or pulse runs, all content is visible immediately, and the dog shows a single still frame.
- [ ] The H1 exposes its full text to assistive tech (`aria-label`) after splitting, and split spans are `aria-hidden`.
- [ ] Inactive case panels are not reachable by Tab (`visibility: hidden`).
- [ ] With JavaScript disabled, all text is visible, the loader does not cover the page, and anchors still scroll.

---

## Sources

- Homepage — https://dogstudio.co/ (via the v1 dump; no network access while writing v2)
- Rendered DOM — `tools/tmp/dogstudio/playwright/homepage.html`
- Screenshots referenced by v1 — `tools/tmp/dogstudio/homepage.png` (1440 × 900), `homepage-fullpage.png` (1440 × 3800)
- Theme static root — https://dogstudio.co/app/themes/portfolio-2018/static/
- Stylesheet — `tools/tmp/dogstudio/css/main__600d6084.css` (mirror of `…/static/css/main.css?v=07022024`)
- Mailchimp form CSS — `tools/tmp/dogstudio/css/form-basic.min__ca94ae20.css`
- Main JS — `tools/tmp/dogstudio/js/main__b5659246.js`
- Dog scene JS — `tools/tmp/dogstudio/js/dog__4b194ca3.js`
- Draco wrapper — `tools/tmp/dogstudio/js/draco_wasm_wrapper__99d1e3c8.js`
- Model — `tools/tmp/dogstudio/models/dog.drc__ac0e69db.glb`
- Sprite — `tools/tmp/dogstudio/svgs/spritesheet__a9a6a20b.svg`
- Detectizr / Modernizr — `tools/tmp/dogstudio/js/detectizr__c3164ea4.js`, `modernizr__58cbc6e6.js`
- Showreel — https://vimeo.com/836218697
- Repository files used for v2: `websites/dogstudio/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/dogstudio/index.html`, `showcase/css/dogstudio/style.css`, `showcase/js/dogstudio/script.js` (cheap build, read only to find ambiguities). No repo-root screenshot belongs to this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; full token block; Google Fonts substitutes (Playfair Display / Heebo / Montserrat); page blueprint with grid placement per breakpoint; component states; Three.js r128 primitive-dog recipe; copy deck; contrast recomputed (v1 overstated body contrast as 7.5:1; it is 4.56:1, and the 0.3-alpha rows are 2.00:1); build "Do not" list from cheap-build drift (serif fallback for labels, drawn logo mark).
- 2026-06-19 — Initial draft by design.md_gen.
