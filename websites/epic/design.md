# EPIC Agency — design.md

> A structured design specification of **https://www.epic.net**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/epic/` (gitignored)
> **Build target:** `showcase/html/epic/index.html`, `showcase/css/epic/style.css`, `showcase/js/epic/script.js`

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

EPIC is a Belgian branding and web agency whose homepage reads like a night-time editorial: a deep aubergine background `#271A47` with pale lilac `#DBC9FF` text, a very heavy high-contrast display serif for case titles and calls to action, and tiny uppercase Inter labels tracked 5px apart. The page opens on a full-viewport case carousel (big serif project title bottom-left, a short journal list on the right) that recolors the whole page per case and auto-advances every 8 seconds; then comes a rounded-corner showreel, and a pinned, scroll-scrubbed About section in which the words of a paragraph scatter in 3D while three key verbs assemble into a one-line slogan over a procedurally built WebGL castle that visitors can recolor. It closes with a three-line serif call to action next to a slowly spinning circular text button, and a dense footer. Everything is ghost-styled (pill outlines, no fills, no shadows) and driven by two CSS custom properties, `--c-foreground` and `--c-background`, so the whole page can change palette in one move.

**Category:** Marketing / Agency portfolio
**Primary surface observed:** Homepage (`/en/`) and its mega-menu overlay (rendered DOM, computed styles, CSS/JS bundles in the dump). No screenshot of this site is in the repository.
**Tone:** Confident, editorial, slightly mysterious, crafted
**Framework detected (if any):** Vue 3.3.13 (Composition API, SFCs, SSR `data-server-rendered="true"`) + Vue Router 4 + Pinia 2, Vite code-split bundles; WordPress as headless CMS

### Signature traits (must survive any rebuild)

1. The whole page is colored by two custom properties on `<html>`: `--c-background` (default `#271A47`) and `--c-foreground` (default `#DBC9FF`); every text, border, icon and button uses only these two (plus their alpha variants), and switching case cross-fades both over 1200ms.
2. Heavy high-contrast display serif at weight 900 (`--font-display`, Playfair Display 900 in the build) for case titles (`--fs-display`, 80px at 1440), the three-line CTA and mega-menu links; everything else is Inter.
3. Tiny uppercase overline labels: Inter 400, 10px, line-height 30px, letter-spacing 5px (`.section-label`).
4. Ghost pill buttons only: `border: 1px solid currentColor; border-radius: 30px; background: transparent`, with a trailing arrow that slides 0.5rem right on hover in 150ms.
5. Circular text buttons (`.ring`, 156×156 viewBox): uppercase Inter 700 text on a circular path with 3px tracking, spinning 360° every 30s linear, with an icon in the center.
6. Full-viewport case carousel (`#work`): project title bottom-left in the serif, journal list (30 % width) bottom-right with 1px top rules, auto-advance every 8000ms, per-case palette.
7. Pinned About section (`#about`, 3 extra viewport heights of scroll): paragraph words scatter in 3D (`translateY ≈ -300px`, `rotateZ 15–90°`) while the three bold verbs fly to a centered one-line slogan, over a slowly rotating procedural castle.
8. Rounded showreel frame (`.video`, radius 10px) between thin full-width rules.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color system, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (CSS gradients, an SVG fallback and an optional Three.js r128
  primitive castle).
- **Is not:** a copy of the original's text, logo artwork, photos, case
  covers, Vimeo reel, GLSL shaders, mini-games or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

---

## Visual Language

### Color

The site uses a two-token theme on `<html>`: `--c-foreground`, `--c-background` and `--c-foreground-rgb` (for alpha borders). The homepage sets `<html style="--c-background: #271A47">` (hex uppercased here). A `color-change` event on case change rewrites both tokens. The root declares `color-scheme: light`, but every observed surface is dark.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base, themed) | `--c-background` | `#271A47` | Default homepage aubergine; per-case override (see palettes) |
| Text (primary, themed) | `--c-foreground` | `#DBC9FF` | Default pale lilac; per-case override |
| Foreground RGB triplet | `--c-foreground-rgb` | `219, 201, 255` | Used as `rgba(var(--c-foreground-rgb), α)` |
| Brand ecru | `--c-ecru` | `#C0AE7F` | `rgb(192, 174, 127)`; case palette 2 foreground; mega-menu text |
| Brand tan | `--c-tan` | `#BC994E` | `rgb(188, 153, 78)`; header logo color, social icons, case palette 3 |
| Mega-menu surface | `--c-menu` | `#323336` | `rgb(50, 51, 54)`; `.mega-menu-inner` background |
| Footer surface | `--c-footer` | `#271A47` | Footer keeps the default aubergine regardless of case |
| Black | `--c-black` | `#000000` | Case palettes 2 and 3 background |
| Loader fill | `--c-loader` | `#010101` | Pre-app background |
| Border (utility, dashed) | `--c-border-utility` | `#6F7175` | Dashed utility borders (not used in the build) |
| Border (card) | `--c-border-card` | `#404040` | Not used in the build |
| Text (muted) | `--c-muted` | `#A3A4A7` | Muted captions on black/grey surfaces |
| Text (placeholder) | `--c-placeholder` | `#A0A0A0` | Form placeholders (no form in the build) |
| Surface (code/input) | `--c-surface-input` | `#1C1B1B` | Highlight.js dark surface (not used) |
| Chip highlight | `--c-chip` | `#E3FCFF` | Rare highlight; case palette 4 foreground (spec use) |
| Success | `--c-success` | `#76C490` | hljs addition (not used) |
| Error | `--c-error` | `#DE7176` | hljs deletion (not used) |
| Danger | `--c-danger` | `#D90B0B` | Destructive (not used) |
| Overlay | `--c-overlay` | `rgba(0, 0, 0, 0.4)` | Modal/cookie dim (not used) |
| Soft border | `--c-line` | `rgba(var(--c-foreground-rgb), 0.5)` | Universal soft border (`.polaroid`, `.blog__links__item`) |
| Faint border | `--c-line-faint` | `rgba(var(--c-foreground-rgb), 0.2)` | 2px utility borders; build uses it for `hr` |

**Case palettes** (the carousel cycles these; 1–3 are observed palettes, 4 is spec built from observed colors):

| Case | `--c-foreground` | `--c-background` | `--c-foreground-rgb` | Ratio |
| --- | --- | --- | --- | --- |
| 1 (default) | `#DBC9FF` | `#271A47` | `219, 201, 255` | 10.42 |
| 2 (ecru) | `#C0AE7F` | `#000000` | `192, 174, 127` | 9.60 |
| 3 (tan) | `#BC994E` | `#000000` | `188, 153, 78` | 7.80 |
| 4 (steel, spec) | `#E3FCFF` | `#323336` | `227, 252, 255` | 11.81 |

- **Usage ratios** (1440×900, hero in view): background 85 %, foreground type and lines 13 %, cover gradient glow ≤ 15 % (inside the hero only), tan logo < 0.5 %. No saturated blue/green/red ever appears in the UI.
- **Pairings and WCAG contrast** (computed):

| Text | Background | Ratio | Use |
| --- | --- | --- | --- |
| `#DBC9FF` | `#271A47` | 10.42 | Default text, labels, titles |
| `#271A47` | `#DBC9FF` | 10.42 | Inverted ring/button hover, play icon on lilac |
| `#C0AE7F` | `#000000` | 9.60 | Case 2 |
| `#BC994E` | `#000000` | 7.80 | Case 3 |
| `#E3FCFF` | `#323336` | 11.81 | Case 4 |
| `#C0AE7F` | `#323336` | 5.78 | Mega-menu links and labels |
| `#BC994E` | `#271A47` | 5.89 | Logo wordmark, footer social icons |
| `#BC994E` | `#323336` | 4.69 | Social icons inside the mega menu (icons only) |
| `#A3A4A7` | `#323336` | 5.07 | Muted text in the mega menu |
| `#A3A4A7` | `#000000` | 8.43 | Muted text on black |
| `#C0AE7F` | `#271A47` | 7.25 | Ecru on default aubergine |
| fg @ 0.7 (`#A594C8`) | `#271A47` | 5.79 | Secondary text (blog dates) — lowest alpha allowed for text |
| fg @ 0.6 (`#9383B5`) | `#271A47` | 4.64 | Allowed only for ≥ 14px bold or ≥ 18px text |
| fg @ 0.5 (`#8172A3`) | `#271A47` | 3.67 | FAILS for text: borders only |

- **Theme switching:** JS sets `--c-foreground`, `--c-background`, `--c-foreground-rgb` on `document.documentElement.style`. Both color tokens are registered with `@property` (syntax `<color>`, `inherits: true`) so `html { transition: --c-background 1200ms var(--ease-in-out), --c-foreground 1200ms var(--ease-in-out) }` cross-fades them (observed 1.2s `backgroundColor` tween). Browsers without `@property` switch instantly. The footer and the mega menu define their own fixed values and never change.

### Typography

The original self-hosts two families from `/fonts/` with preload: Inter v11 (400, 600, 700) and Sang Bleu Empire WebS (Regular 400, Black 900). Stacks in the bundle: `font-family: inter, sans-serif` and `font-family: sang-bleu, sans-serif`. The table below names the build stacks.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Case title (`.case__title`) | `var(--font-display)` Playfair Display | 900 | `var(--fs-display)` = `clamp(35px, calc(4.33vw + 21.15px), 80px)` | 1 (80px at 1440) | `0` |
| CTA word (`.cta__word`) | `var(--font-display)` | 900 | `var(--fs-cta)` = `clamp(48px, calc(4.33vw + 21.15px), 80px)` | 1.2 (96px at 1440) | `0` |
| Mega-menu link | `var(--font-display)` | 900 | `var(--fs-menu)` = `clamp(36px, calc(2.5vw + 14px), 50px)` | 1.2 (60px at 1440) | `0` |
| About paragraph (`.about__text`) | `var(--font-display)` | 400 (key verbs 900) | `var(--fs-about)` = `clamp(24px, 2.92vw, 42px)` | 1.65 (69.3px at 1440) | `0` |
| Slogan (`.slogan`) | `var(--font-display)` | 900 | `var(--fs-about)` | 1.65 | `0` |
| Section label (`.section-label`) | `var(--font-body)` Inter | 400 | `10px` | `30px` (3.0) | `5px`, UPPERCASE |
| Body / default | `var(--font-body)` Inter | 400 | `18px` | `29.7px` (1.65) | `0` |
| Body medium (`.p-medium`) | `var(--font-body)` | 400 | `16px` | `25px` (1.5625) | `0` |
| Body small / footer | `var(--font-body)` | 400 | `14px` | `23.1px` (1.65) | `0.5px` |
| Footer column title | `var(--font-body)` | 700 | `14px` | `23.1px` | `0.5px` |
| Button default (`.btn--default`) | `var(--font-body)` | 400 | `18px` | `29.7px` | `0` |
| Button small (`.btn--small`) | `var(--font-body)` | 400 | `14px` | `23.1px` | `0` |
| Button tiny (`.btn--tiny`) | `var(--font-body)` | 400 | `11px` | `18.15px` | `0` |
| Button label strong (`.btn__label`) | `var(--font-body)` | 700 | inherits button size | 1.4 | `0` |
| Ring text (`.ring__text`) | `var(--font-body)` | 700 | `13px` in SVG units (spec; v1 lists `1.3rem` with `scale: 0.9`) | — | `3px`, UPPERCASE |
| Lang switcher | `var(--font-body)` | 600 | `13px` | `21.45px` | `0` |
| Caption / metadata | `var(--font-body)` | 400 | `12px` | `15.6px` (1.3) | `0` |
| Services chip (hidden by default) | `var(--font-body)` | 500 | `13px` (spec for `1.3rem`) | 1.3 | `0`, UPPERCASE |
| Visually hidden H1 | `var(--font-display)` | 900 | `120px` | `144px` | `0` |

Resolved fluid sizes:

| Token | 375px | 768px | 1440px | 1920px |
| --- | --- | --- | --- | --- |
| `--fs-display` | 37.39px | 54.40px | 80px (cap; formula 83.5) | 80px |
| `--fs-cta` | 48px (min) | 54.40px | 80px | 80px |
| `--fs-menu` | 36px (min) | 36px (formula 33.2) | 50px | 50px |
| `--fs-about` | 24px (min) | 24px (formula 22.4) | 42.05px | 42px (cap) |

Rules:
- `text-transform: uppercase` on `.section-label`, ring text and services chips only. Case titles and CTA words keep their source case (CTA words are Title/sentence case: "Start / something / new.").
- `font-feature-settings: "lnum" 1` on the display serif (spec, so figures in titles align); Inter uses defaults.
- `text-wrap: balance` on `.case__title`; `text-wrap: pretty` on paragraphs.
- The About paragraph size `42px / 69.3px` is **inferred**: the observed slogan offsets (`translate(518px, -34.64px)`, `(262.5px, 34.65px)`, `(-359.5px, 103.95px)`) step by 69.3px vertically, which equals 42px × 1.65 (the site-wide body line-height ratio).
- Split markup: case titles split into `.split-word` spans (the original splits lines/words/chars with a custom `SplitText`); the About paragraph splits into `.about__word` spans (one per word) and three `.about__key` spans (the verbs).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Sang Bleu Empire (self-hosted, licensed) | Playfair Display | 400, 900 | `"Playfair Display", "Didot", "Bodoni 72", Georgia, serif` | High-contrast serif with hairline serifs, a true Black 900 cut and a large x-height; it carries the same heavy editorial "Empire" color at 80px. Bodoni Moda was rejected because its hairlines break up at 35px on mobile |
| Inter v11 (self-hosted) | Inter | 400, 500, 600, 700 | `"Inter", "Helvetica Neue", Arial, sans-serif` | Same family as the original (Inter is on Google Fonts) |

Exact link:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;900&display=swap" rel="stylesheet">
```

No other families. Mono is not used anywhere.

### Spacing & radius

- **Base unit:** 4px (custom-property scale); several observed values are 5-based (5, 10, 15, 30, 50, 80, 95, 120) and kept as observed.
- **Scale (tokens):** `--space-1: 4px`, `--space-2: 8px`, `--space-2h: 10px`, `--space-3: 12px`, `--space-3h: 15px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-7h: 30px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12h: 50px`, `--space-15: 60px`, `--space-20: 80px`, `--space-24: 95px`, `--space-30: 120px`.
- **Wrapper margins (observed formula):** `margin: 0 20px` below 320px; `margin: 0 calc(9.615vw - 10.77px)` from 320px; `margin: 0 120px` from 85em (1360px, where the formula reaches 120px); `max-width: 1200px`. v1 said "120px from 1024px", but the formula only equals 120 at 1360px; the build uses 85em (see Changelog). From 100em (1600px) the build centers the wrapper with `margin-inline: auto` (spec).

| Viewport | Wrapper side margin | Wrapper width |
| --- | --- | --- |
| 375 | 25.29px | 324.4px |
| 768 | 63.07px | 641.9px |
| 1024 | 87.69px | 848.6px |
| 1360 | 120px | 1120px |
| 1440 | 120px | 1200px (max) |
| 1920 | auto (360px) | 1200px |

- **Section padding:** `.home-about`, `.cta-outer`, `#showreel`: `margin: 80px 0` (observed `80px` top and bottom); header `padding: 32px 0`; footer `padding: 80px 0 0; margin-bottom: 60px`; mega menu `padding: 95px 0`. Mobile (< 48em): sections `margin: 60px 0` (spec).
- **Grid gutter:** `--gutter-width: 1rem` (spec value for the observed variable; `.5rem` per side observed), `--half-gutter-width: 0.5rem`, `--gutter-compensation: -0.5rem`; gutter `0` at the smallest breakpoint.
- **Radii:** `--radius-5: 5px` (cookie bar buttons; not built), `--radius-8: 8px` (cookie bar; not built), `--radius-video: 10px` (`.video`), `--radius-lang: 20px` (lang pill), `--radius-pill: 30px` (all buttons), `--radius-track: 40px` (slider track), `--radius-round: 50%` (social links, drag icon, menu trigger), `--radius-100: 100px` (menu trigger, observed value).
- **Shadows:** none in the build. The only observed shadow is a hard offset on `.polaroid` (`box-shadow: 10px 10px …`, value truncated in the dump; not on the homepage). MUST NOT add shadows.
- **Borders / hairlines:** buttons `1px solid currentColor`; blog items `border-top: 1px solid var(--c-foreground)` (observed); section rules `hr` `1px solid var(--c-line-faint)` (spec, from the observed 20 % utility border); ring knock-out stroke 5px in `--c-background`.
- **Z-index layers:**

| Token | Value | Element |
| --- | --- | --- |
| `--z-base` | 0 | page content |
| `--z-stage` | 1 | `#about .about__stage` content above the canvas |
| `--z-page-transition` | 1999 | `.page-transition` (observed; not built) |
| `--z-veil` | 10000 | `.veil` with the fixed header (observed) |
| `--z-menu` | 10001 | `.mega-menu` (spec: above the veil, observed "higher than page transition") |
| `--z-loader` | 10002 | `.loader` |
| `--z-skip` | 10003 | `.skip-link` |

### Iconography

- **Style:** single-stroke outline icons, stroke 2px on a 24px grid (`stroke-linecap: round; stroke-linejoin: round; fill: none`), social icons filled on a 16px grid.
- **Library:** none; a custom Vue `<SvgSprite>` injects one inline sprite (`#__svg__icons__dom__`) with ids such as `ui-arrow`, `ui-arrow-elbow-up`, `icons-castle`, `icons-paper`, `icons-visibility`, `social-facebook`, `social-linkedin`, `social-instagram`, `social-dribbble`. Plyr adds its own sprite.
- **Sizes (observed):** social 16px, UI arrows 20px, paper-plane CTA 28px, logo 35×35, drag icon 81×81.
- **Inventory for the build** (one inline `<svg class="sprite" aria-hidden="true">` with `<symbol>`s, used through `<use href="#i-…">`; generic shapes):

| Symbol id | viewBox | Shapes | Used in |
| --- | --- | --- | --- |
| `i-arrow` | `0 0 24 24` | `<path d="M4 12 H19 M13 6 L19 12 L13 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` | buttons, blog CTA |
| `i-elbow` | `0 0 24 24` | `<path d="M7 17 L17 7 M9 7 H17 V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` | "Visit project" button |
| `i-eye` | `0 0 24 24` | `<path d="M2 12 C5 6.5 8.5 5 12 5 C15.5 5 19 6.5 22 12 C19 17.5 15.5 19 12 19 C8.5 19 5 17.5 2 12 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/>` | blog item "Read" meta |
| `i-castle` | `0 0 24 24` | `<path d="M4 21 V9 H6 V6 H8 V9 H10 V6 H14 V9 H16 V6 H18 V9 H20 V21 Z M10 21 V16 A2 2 0 0 1 14 16 V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` | large ring center, loader |
| `i-paper` | `0 0 24 24` | `<path d="M22 2 L11 13 M22 2 L15 22 L11 13 L2 9 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` | CTA ring center, newsletter pill |
| `i-shuffle` | `0 0 24 24` | `<path d="M4 7 H8 L16 17 H20 M4 17 H8 L10.5 13.9 M13.5 10.1 L16 7 H20 M17 4 L20 7 L17 10 M17 14 L20 17 L17 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` | shaker ring center |
| `i-plus` | `0 0 10 10` | `<path d="M4 0 H6 V4 H10 V6 H6 V10 H4 V6 H0 V4 H4 Z"/>` | lang caret substitute (rotates 45° when open) |
| `i-play` | `0 0 24 24` | `<path d="M8 5 L19 12 L8 19 Z"/>` | showreel play |
| `i-pause` | `0 0 24 24` | `<rect x="7" y="5" width="3.5" height="14"/><rect x="13.5" y="5" width="3.5" height="14"/>` | showreel pause |
| `i-social-a` … `i-social-d` | `0 0 16 16` | generic glyphs: a: `<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/>`; b: `<rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/>`; c: `<path d="M2 14 L8 2 L14 14 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>`; d: `<path d="M3 3 H13 V13 H3 Z M3 8 H13" fill="none" stroke="currentColor" stroke-width="1.6"/>` | `.socials` (four abstract marks with visually hidden network names; MUST NOT draw real network logos) |
| `i-drag` | `0 0 81 81` | `<circle cx="40.5" cy="40.5" r="39" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 6"/><path d="M22 40.5 H59 M28 34.5 L22 40.5 L28 46.5 M53 34.5 L59 40.5 L53 46.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>` | drag hint on the castle |

The original EPIC logo (a geometric mark in the sprite as `epic-logo`) is **not** reproduced; the build uses a text wordmark (see Substitution plan).

---

## Design Tokens

```css
@property --c-background { syntax: "<color>"; inherits: true; initial-value: #271A47; }
@property --c-foreground { syntax: "<color>"; inherits: true; initial-value: #DBC9FF; }

:root {
  /* ---------- color (themed) ---------- */
  --c-background: #271A47;
  --c-foreground: #DBC9FF;
  --c-foreground-rgb: 219, 201, 255;
  --c-line: rgba(var(--c-foreground-rgb), 0.5);
  --c-line-faint: rgba(var(--c-foreground-rgb), 0.2);
  --c-text-soft: rgba(var(--c-foreground-rgb), 0.7);

  /* ---------- color (fixed) ---------- */
  --c-ecru: #C0AE7F;
  --c-tan: #BC994E;
  --c-menu: #323336;
  --c-footer: #271A47;
  --c-footer-fg: #DBC9FF;
  --c-black: #000000;
  --c-loader: #010101;
  --c-border-utility: #6F7175;
  --c-border-card: #404040;
  --c-muted: #A3A4A7;
  --c-placeholder: #A0A0A0;
  --c-surface-input: #1C1B1B;
  --c-chip: #E3FCFF;
  --c-success: #76C490;
  --c-error: #DE7176;
  --c-danger: #D90B0B;
  --c-overlay: rgba(0, 0, 0, 0.4);

  /* ---------- case palettes ---------- */
  --case1-fg: #DBC9FF;  --case1-bg: #271A47;
  --case2-fg: #C0AE7F;  --case2-bg: #000000;
  --case3-fg: #BC994E;  --case3-bg: #000000;
  --case4-fg: #E3FCFF;  --case4-bg: #323336;   /* (spec) */

  /* ---------- generated imagery (spec) ---------- */
  --cover-1: radial-gradient(80% 90% at 70% 35%, #6B4FB8 0%, #3A2A6B 45%, #271A47 80%);
  --cover-2: radial-gradient(50% 60% at 65% 40%, rgba(192, 174, 127, 0.35) 0%, rgba(192, 174, 127, 0) 70%), linear-gradient(160deg, #3A3326 0%, #15120C 55%, #000000 100%);
  --cover-3: radial-gradient(60% 70% at 72% 38%, rgba(188, 153, 78, 0.45) 0%, rgba(188, 153, 78, 0) 70%), linear-gradient(200deg, #2B2214 0%, #000000 70%);
  --cover-4: radial-gradient(70% 80% at 68% 36%, #5C6A70 0%, #3E4245 45%, #323336 80%);
  --reel-poster: radial-gradient(60% 80% at 25% 35%, rgba(192, 174, 127, 0.35) 0%, rgba(192, 174, 127, 0) 70%), radial-gradient(55% 70% at 80% 70%, rgba(107, 79, 184, 0.55) 0%, rgba(107, 79, 184, 0) 70%), linear-gradient(135deg, #1A1033 0%, #271A47 50%, #120B24 100%);
  --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");

  /* ---------- type ---------- */
  --font-display: "Playfair Display", "Didot", "Bodoni 72", Georgia, serif;
  --font-body: "Inter", "Helvetica Neue", Arial, sans-serif;
  --fs-display: clamp(35px, calc(4.33vw + 21.15px), 80px);
  --fs-cta: clamp(48px, calc(4.33vw + 21.15px), 80px);
  --fs-menu: clamp(36px, calc(2.5vw + 14px), 50px);
  --fs-about: clamp(24px, 2.92vw, 42px);
  --fs-body: 18px;
  --fs-medium: 16px;
  --fs-small: 14px;
  --fs-lang: 13px;
  --fs-caption: 12px;
  --fs-tiny: 11px;
  --fs-label: 10px;
  --lh-body: 1.65;
  --lh-medium: 1.5625;
  --lh-display: 1;
  --lh-cta: 1.2;
  --lh-label: 30px;
  --ls-label: 5px;
  --ls-ring: 3px;
  --ls-small: 0.5px;

  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-2h: 10px;
  --space-3: 12px;
  --space-3h: 15px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7h: 30px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12h: 50px;
  --space-15: 60px;
  --space-20: 80px;
  --space-24: 95px;
  --space-30: 120px;
  --wrapper-max: 1200px;
  --wrapper-margin: calc(9.615vw - 10.77px);
  --header-height: 102px;          /* observed negative margin on <html> */
  --gutter-width: 1rem;
  --half-gutter-width: 0.5rem;
  --gutter-compensation: -0.5rem;
  --ring-lg: 156px;
  --ring-sm: 96px;                 /* (spec) */
  --pin-length: 300vh;             /* observed end: "+=300%" */

  /* ---------- radius, border, shadow ---------- */
  --radius-5: 5px;
  --radius-8: 8px;
  --radius-video: 10px;
  --radius-lang: 20px;
  --radius-pill: 30px;
  --radius-track: 40px;
  --radius-100: 100px;
  --radius-round: 50%;
  --border-btn: 1px solid currentColor;
  --shadow-none: none;
  --focus-ring: 2px solid var(--c-foreground);
  --focus-offset: 4px;

  /* ---------- motion ---------- */
  --ease-out: cubic-bezier(0.215, 0.61, 0.355, 1);      /* power3.out */
  --ease-in: cubic-bezier(0.55, 0.055, 0.675, 0.19);    /* power3.in */
  --ease-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);  /* power3.inOut */
  --ease-path: cubic-bezier(0.22, 1, 0.36, 1);          /* observed for CSS SVG paths */
  --dur-arrow: 150ms;
  --dur-fast: 250ms;
  --dur-case: 350ms;
  --dur-loader: 350ms;
  --dur-page: 500ms;
  --dur-radius: 500ms;
  --dur-color: 1200ms;
  --dur-ring: 30s;
  --dur-shaker: 5s;
  --case-interval: 8000ms;
  --stagger-case: 100ms;

  /* ---------- layers ---------- */
  --z-base: 0;
  --z-stage: 1;
  --z-page-transition: 1999;
  --z-veil: 10000;
  --z-menu: 10001;
  --z-loader: 10002;
  --z-skip: 10003;
}

/* Breakpoints (cannot be custom properties):
   xxxs  @media (min-width: 20em)   320px  wrapper margin becomes fluid
   s     @media (min-width: 48em)   768px  header tagline shown, menu 2 columns, footer 3 columns
   m     @media (min-width: 60em)   960px  (nav) blog list rows wider
   l     @media (min-width: 64em)   1024px hero becomes a row (case 70 % / blog 30 %)
   xl    @media (min-width: 85em)   1360px wrapper margin fixed at 120px, hero gap 20px
   xxxl  @media (min-width: 100em)  1600px wrapper centered (spec)
   below-xl @media (max-width: 84.99em) socials centered in footer
*/
```

---

## Layout & Grid

- **Max content width:** `--wrapper-max: 1200px` inside `.wrapper`; full-bleed modifiers (`.wrapper--full`) for the hero background and the pinned About stage.
- **Page gutter:** wrapper side margin per the table under Spacing & radius (20px → fluid → 120px).
- **Grid:** the original uses a 12-column flex grid (`.row` + `.col-{bp}-{n}`). The build uses CSS grid where columns matter: footer `grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 2rem` ≥ 48em; mega menu `grid-template-columns: 1fr 1fr` ≥ 48em (observed `.col-xxs-12 .col-s-6`); hero `display: flex` row ≥ 64em with `.case { flex: 0 0 70% }`, `.blog { flex: 0 0 30% }` minus gap (observed `width: 30%`).
- **Breakpoints:** **mobile-first** `min-width` queries in `em` exactly as listed at the end of the tokens block (observed scale: 20, 48, 60, 64, 80, 85, 100em). The build uses 20em, 48em, 64em, 85em, 100em and `(max-width: 84.99em)`.
- **Vertical rhythm:** 80px between major sections (observed), section labels 30px line boxes, body 29.7px.
- **Header offset:** the original pulls the page up by the header height (`margin-top: -102px` on `<html>`) so the hero bleeds under the fixed header; the build instead gives `#work` `padding-top: var(--header-height)` and leaves `<html>` alone (spec, same result).

Page flow: `.skip-link` → `.loader` → `.veil > header.header` (fixed) → `#menu.mega-menu` (hidden) → `main#main` → `#work` (hero carousel) → `hr.rule` → `#showreel` → `hr.rule` → `#about` (pinned, 400svh tall) → `#contact` (CTA) → `footer.footer`.

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Purpose:** keyboard bypass to `#main`.
- **Box:** `position: fixed; top: 12px; left: 12px; z-index: var(--z-skip); padding: 8px 16px; border-radius: var(--radius-pill); background: var(--c-foreground); color: var(--c-background); font: 700 14px/1.4 var(--font-body)`; `transform: translateY(-200%)` until `:focus-visible`.
- **Contents:** `a.skip-link[href="#main"]` → `skip.label`.

### 1. Loader (`.loader`)

- **Purpose:** pre-app cover (original: `#010101` with a 118×118 animated castle GIF in `mix-blend-mode: screen`).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loader); background: var(--c-loader); display: grid; place-items: center; transition: opacity var(--dur-loader) ease-in 500ms` (observed `opacity 0.35s ease-in 0.5s`).
- **Contents:** `svg.loader__icon` 72×72 using `#i-castle`, `color: var(--c-foreground)`, `stroke-dasharray: 80; animation: loader-draw 1200ms var(--ease-path) infinite alternate`; `p.section-label.loader__label` `loader.label` 12px below.
- **Motion:** on `window.load` (or 2500ms max) add `.is-hidden` (opacity 0); on `transitionend` set `hidden`.

### 2. Header (`.veil > header.header`)

- **Purpose:** wordmark, tagline, language switch, menu trigger.
- **Box:** `.veil { position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-veil); pointer-events: none }`; `.header { pointer-events: auto; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 32px 0; margin: 0 var(--wrapper-margin) }` (observed `padding: 32px 0`, `margin: 0 120px` at desktop). Height 102px at 1440 (observed `--header-height`). Background transparent; `.header.is-scrolled` (scrollY > 40) → `padding: 16px 0` and `.veil` background `var(--c-background)` (spec; v1 reports an `.is-sticky` change without values).
- **Contents:**
  1. `a.header__logo[href="#main"]` — text wordmark `header.wordmark`: `--font-display` 900, 26px, line-height 35px, letter-spacing 0.02em, `color: var(--c-tan)` (observed logo color `#BC994E`); box 35px tall.
  2. `p.header__title.section-label` — `header.tagline`, `color: var(--c-foreground)`; `flex: 1; text-align: center`. Hidden < 48em (spec).
  3. `.header__menu-outer` (`display: flex; align-items: center; gap: 12px`):
     - `.lang` → `button.lang__trigger[aria-haspopup="listbox"][aria-expanded="false"]` (component Language pill) + `ul.lang__list[role="listbox"][hidden]`.
     - `button.menu-trigger[aria-controls="menu"][aria-expanded="false"]` (component Menu trigger).
- **Motion:** fades to `opacity: 0` in 250ms while the castle configurator is open (observed); `is-scrolled` padding change 300ms `--ease-out`.
- **Responsive:** < 48em tagline hidden, header `padding: 20px 0`, margins 20px → fluid.

### 3. Mega menu (`#menu.mega-menu`)

- **Purpose:** full-screen navigation overlay (original `.mega-menu-inner`, `display: none` → `display: flex`, instant).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--c-menu); --c-foreground: #C0AE7F; --c-foreground-rgb: 192, 174, 127; --c-background: #323336; color: var(--c-foreground); padding: 95px 0` (observed); `overflow-y: auto`; `[hidden]` when closed.
- **Grid placement:** `.mega-menu__grid.wrapper` — 1 column < 48em; `grid-template-columns: 1fr 1fr; column-gap: 2rem` ≥ 48em.
- **Contents:**
  1. Left: `nav[aria-label="Main"] > ul.mega-menu__primary > li > a` × 6 (`menu.primary[1..6]`), `--font-display` 900 `--fs-menu`, line-height 1.2, `color: var(--c-foreground)`; hover underline (component Menu link).
  2. Right: `p.section-label` `menu.secondaryLabel`; `ul.mega-menu__secondary.p-medium > li > a` × 4 (`menu.secondary[1..4]`), Inter 16/25, `color: var(--c-muted)` hover `var(--c-foreground)`; `.socials` (4 × 32px round links, icons `#BC994E`); `a.btn.btn--tiny` `menu.cta`.
  3. `button.ring.ring--small.mega-menu__close[aria-label]` — 96×96, ring text `menu.closeRing`, center icon `i-plus` rotated 45° (an ×); `position: absolute; top: 24px; right: var(--wrapper-margin)`.
- **Motion:** opens and closes instantly (observed); ring spins.
- **Responsive:** < 48em single column, primary links 36px, close ring 72px (spec).

### 4. Hero case carousel (`#work`)

- **Purpose:** show one case at a time, full viewport, with the journal list; recolor the page per case.
- **Box:** `position: relative; min-height: 100vh; min-height: 100svh; padding-top: var(--header-height); display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; background: var(--c-background)` (observed `min-height: calc(100 * var(--vh))`).
- **Layers:**
  1. `.case-cover[aria-hidden="true"]` — `position: absolute; inset: 0; z-index: 0; background: var(--cover-N)` (N = current case), plus `::before` pointer light `background: radial-gradient(360px circle at var(--mx, 70%) var(--my, 40%), rgba(var(--c-foreground-rgb), 0.16), rgba(var(--c-foreground-rgb), 0) 70%)` and `::after` grain + bottom fade `background: linear-gradient(0deg, var(--c-background) 0%, rgba(0, 0, 0, 0) 55%), var(--grain); opacity: 1` with the grain tiled at 160px and `mix-blend-mode: soft-light` on a separate `.case-cover__grain` child (opacity 0.12). The cover is spec: the dump only shows each case shipping an albedo/effects/normals image triplet, which implies a relit WebGL cover; the build fakes the relight with the pointer radial.
  2. `.case-outer.wrapper` — `position: relative; z-index: 1; display: flex; flex-direction: column; gap: 50px; padding-bottom: 80px` (spec bottom); ≥ 64em `flex-direction: row; justify-content: space-between; align-items: flex-end` (observed); ≥ 85em `gap: 20px` (observed).
- **Contents of `.case` (left, `flex: 0 0 70%` ≥ 64em):**
  1. `button.shaker[aria-label]` (`case.shuffle`) — component Ring (small, 96px) with rotating arrows text `case.shakerRing` and `i-shuffle` center; `margin-bottom: 24px`.
  2. `h2.case__title[data-split]` — `cases[n].title`, `--font-display` 900, `--fs-display`, line-height 1, `color: var(--c-foreground)`, `max-width: 12ch`, `margin: 0 0 30px`, left aligned.
  3. `ul.case__services` — `hidden` (observed `display: none` by default); kept empty and `hidden` (spec: the original hides it by default).
  4. `.case__ctas` (`display: flex; flex-wrap: wrap; gap: 12px`): `a.btn.btn--small` `case.visit` + `#i-elbow` icon; `a.btn.btn--small.btn--no-outline` `case.read`.
  5. `p.case__counter.section-label` — `"0N / 04"` (spec; gives the carousel position), margin-top 24px, `aria-live="polite"` region lives here and announces `case.announce`.
- **Contents of `aside.blog` (right, `flex: 0 0 calc(30% - 50px)` ≥ 64em, full width below; observed `width: 30%`):**
  1. `.blog__header` — `display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px`: `p.section-label` `blog.label`; `a.btn.btn--default.btn--no-outline.blog__cta` `blog.cta` + `#i-arrow` 20px.
  2. `ul.blog__links > li > a.blog__item` × 3 (component Blog item): date `blog.items[n].date` + title `blog.items[n].title`.
- **Decoration:** cover gradient, pointer light, grain, bottom fade to background.
- **Motion:** `case-swap` timeline every 8000ms (`Case carousel` behavior); pointer light follows the mouse (rAF lerp 0.1); title words reveal on first load.
- **Responsive:** < 64em stacked (case, then blog), `padding-bottom: 60px`; < 48em the title is 37px, the shaker ring 72px.

### 5. Rule (`hr.rule.wrapper`)

- `border: 0; height: 1px; background: var(--c-line-faint); margin: 0 var(--wrapper-margin)` (spec values for the observed `<hr>` dividers), max-width 1200px.

### 6. Showreel (`#showreel`)

- **Purpose:** the studio reel (original: Vimeo via Plyr, autoplay on enter, palette-aware controls).
- **Box:** `.wrapper`, `margin: 80px var(--wrapper-margin)` (observed `margin: 80px 120px` at desktop); mobile `60px` vertical.
- **Contents:**
  1. `p.section-label` `reel.label`, `margin: 0 0 30px` (observed section title margin).
  2. `figure.video` — `position: relative; aspect-ratio: 16 / 9; border-radius: var(--radius-video); overflow: hidden; background: var(--reel-poster); background-size: 160% 160%; transition: border-radius var(--dur-radius)` (observed 0.5s radius transition); hover (`hover: hover`) `border-radius: 24px` (spec).
     - `.video__grain` (absolute inset 0, `background: var(--grain)`, opacity 0.12, `mix-blend-mode: soft-light`).
     - `p.video__title` — `reel.title`, `--font-display` 900, `clamp(28px, 4vw, 56px)`, centered, `color: var(--c-foreground)`, `opacity: 0.9`.
     - `button.video__play[aria-label]` — 80×80 circle, `background: var(--c-foreground); color: var(--c-background)`, `#i-play` 28px; centered (`position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%)`).
     - `.video__controls` (hidden until first play) — `position: absolute; left: 16px; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 12px; background: transparent` (observed `--plyr-video-controls-background: transparent`): `button.video__toggle` (36px, icon play/pause), `.video__bar[role=slider]` (track 4px, `border-radius: var(--radius-track)`, `background: var(--c-line-faint)`, fill `var(--c-foreground)`), `span.video__time` (Inter 12px tabular, `reel.duration` total `1:30`).
     - `figcaption.visually-hidden` `reel.caption`.
- **Motion:** `reel-drift` on the poster while playing; auto-play stand-in starts when the frame is 50 % in view and pauses when it leaves (observed `onEnter play / onLeave pause`), unless the user paused it or reduced motion is set.
- **Responsive:** full wrapper width at all sizes; play button 64px < 48em.

### 7. About, pinned (`#about`)

- **Purpose:** the signature scroll scene: paragraph → slogan, over the castle; entry to the configurator.
- **Box:** `section#about.home-about { position: relative; height: calc(100svh + var(--pin-length)); margin: 80px 0 }` (observed pin length +300 %); child `.about__stage { position: sticky; top: 0; height: 100svh; overflow: hidden }` (spec: CSS sticky replaces the GSAP pin).
- **Layers inside `.about__stage`:**
  1. `canvas#castle.about__canvas[aria-hidden="true"]` — `position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; touch-action: pan-y; cursor: grab` (observed canvas `height: 900px` at 900 tall).
  2. `svg.about__fallback[aria-hidden="true"]` — shown only when WebGL is unavailable (Substitution plan), centered, `width: min(60vw, 520px)`, `color: var(--c-foreground)`, `opacity: 0.35`.
  3. `.about__copy.wrapper` — `position: absolute; inset: 0; z-index: var(--z-stage); display: grid; place-items: center; pointer-events: none`:
     - `p.section-label.about__label` — `about.label`, `position: absolute; top: calc(var(--header-height) + 20px); left: 0`.
     - `p.about__text` — `about.text` split into `.about__word` and `.about__key` spans; `--font-display` 400 `--fs-about`, line-height 1.65, `max-width: 22em; text-align: left; perspective: 800px`; key verbs weight 900.
     - `p.slogan[aria-hidden="true"]` — `position: absolute; inset: 0; display: flex; align-items: center; justify-content: center` (observed), contains `strong.slogan__word` × 3 (`slogan.words[1..3]`) and `span.slogan__sep` × 3 (`slogan.seps`); `--font-display` 900 `--fs-about`; separators start `opacity: 0`.
  4. `svg.about__drag` (`#i-drag`, 81×81, observed size) — `position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); color: var(--c-foreground); opacity: 0.8`; hidden after the first drag.
  5. `button.ring.ring--large.about__ring[aria-label][aria-pressed="false"]` — 156×156, ring text `about.ring` (configurator closed) / `about.ringDone` (open), center `#i-castle` 34px; `position: absolute; right: var(--wrapper-margin); bottom: 40px; z-index: 2`.
- **Hidden heading:** `h2.visually-hidden` `about.heading` before the stage; the slogan's full text is given by the paragraph (the slogan is `aria-hidden`).
- **Motion:** `about-scroll` (scroll-scrubbed, see Behavior), castle idle spin, drag-to-rotate, configurator toggle.
- **Responsive:** < 48em `--pin-length: 200vh` (spec), the paragraph `max-width: 100%`, ring 96px at `right: 20px; bottom: 24px`, drag icon shrinks to 56px (spec).

### 8. CTA (`#contact`)

- **Purpose:** closing invitation (original `.cta-outer`: three `.cta__word` lines, `.cta__headline` overline, large ring).
- **Box:** `.wrapper; margin: 80px var(--wrapper-margin); display: grid; gap: 30px` mobile; ≥ 64em `grid-template-columns: 1fr auto; align-items: end`.
- **Contents:**
  1. `p.section-label.cta__headline` — `cta.headline` (observed `margin: 0 0 15px`), spans the full row.
  2. `h2.cta__title` — three `span.cta__word` (`display: block`): `cta.words[1..3]`; `--font-display` 900 `--fs-cta`, line-height 1.2, `color: var(--c-foreground)`; ≥ 48em the 2nd line indents `padding-left: 1.2em`, the 3rd `padding-left: 2.4em` (spec, staggered editorial setting).
  3. `a.ring.ring--large.cta__ring[href="#contact"]` — ring text `cta.ring`, center `#i-paper` 30px; `aria-label` `cta.ringLabel`; on click opens `mailto:` of `cta.email` (fictional).
  4. `p.cta__baseline.section-label` — `cta.baseline` (observed `.cta__baseline` class).
- **Motion:** words rise in on enter (`fade-rise`, 600ms, stagger 120ms); ring spins.
- **Responsive:** < 64em ring sits under the words, left-aligned.

### 9. Footer (`footer.footer`)

- **Purpose:** contact, newsletter, navigation, experiments, legal.
- **Box:** `--c-background: #271A47; --c-foreground: #DBC9FF; --c-foreground-rgb: 219, 201, 255; background: var(--c-footer); color: var(--c-footer-fg); padding: 80px 0 0; margin: 0 var(--wrapper-margin) 60px` (observed), `max-width: 1200px`; font Inter 14/23.1, tracking 0.5px.
- **Grid placement:** `.footer__cols` 1 column < 48em (gap 40px), 3 columns ≥ 48em.
- **Contents:**
  1. `.footer-links.footer-info`: `strong.footer-links__title` `footer.visitTitle` (Inter 700, `margin: 0 0 15px`); `address` `footer.address` (2 lines, `font-style: normal`); `a.footer-links__map` `footer.map` + arrow.
  2. `.footer-links.footer-cta`: `strong.footer-links__title` `footer.newsTitle`; `a.btn.btn--default` `footer.newsletter` + `#i-paper` 28px; `a.footer-links__phone` `footer.phone` (`margin: 15px 0 0`); `.socials` (4 round links, gap 1.5rem, icons 16px `#BC994E`).
  3. `nav.footer-links.footer-nav[aria-label="Footer"]`: title `footer.navTitle`; `ul` × 4 links `footer.nav[1..4]`.
  4. `nav.footer-experiments[aria-label]` — `p.section-label` `footer.expLabel`; `ul` inline list of 4 `footer.experiments[1..4]`, separated by 24px gaps; `margin-top: 60px`.
  5. `.footer-legals` — `display: flex; flex-wrap: wrap; gap: 8px 24px; padding: 24px 0; border-top: 1px solid var(--c-line-faint); margin-top: 40px`: 3 links `footer.legals[1..3]` + `p` `footer.rights` (pushed right with `margin-left: auto`).
- **Responsive:** < 85em socials `justify-content: center` (observed `max-width: 84.99em`); < 48em single column and legals stack.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <div class="loader" aria-hidden="true"><svg class="loader__icon" viewBox="0 0 24 24"><use href="#i-castle"/></svg><p class="section-label loader__label"></p></div>
  <svg class="sprite" aria-hidden="true" style="display:none"><!-- symbols from Iconography --></svg>
  <div class="veil">
    <header class="header">
      <a class="header__logo" href="#main"></a>
      <p class="header__title section-label"></p>
      <div class="header__menu-outer">
        <div class="lang">
          <button class="lang__trigger" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="lang-list"><span class="lang__current"></span><svg viewBox="0 0 10 10"><use href="#i-plus"/></svg></button>
          <ul class="lang__list" id="lang-list" role="listbox" aria-label="" hidden>
            <li role="option" aria-selected="true" tabindex="-1"></li>
            <li role="option" aria-selected="false" tabindex="-1"></li>
          </ul>
        </div>
        <button class="menu-trigger" type="button" aria-controls="menu" aria-expanded="false" aria-label=""><span class="menu-trigger__line"></span><span class="menu-trigger__line"></span></button>
      </div>
    </header>
  </div>
  <div class="mega-menu" id="menu" role="dialog" aria-modal="true" aria-label="" hidden>
    <div class="mega-menu__grid wrapper">
      <nav aria-label="Main"><ul class="mega-menu__primary"><li><a href="#work"></a></li><!-- ×6 --></ul></nav>
      <div class="mega-menu__side">
        <p class="section-label"></p>
        <ul class="mega-menu__secondary p-medium"><li><a href="#work"></a></li><!-- ×4 --></ul>
        <div class="socials"><a class="socials__link" href="#contact"><svg viewBox="0 0 16 16"><use href="#i-social-a"/></svg><span class="visually-hidden"></span></a><!-- ×4 --></div>
        <a class="btn btn--tiny" href="#contact"><span class="btn__label"></span><svg class="btn__icon" viewBox="0 0 24 24"><use href="#i-arrow"/></svg></a>
      </div>
    </div>
    <button class="ring ring--small mega-menu__close" type="button" aria-label=""><!-- ring markup --></button>
  </div>
  <main id="main" tabindex="-1">
    <h1 class="visually-hidden"></h1>
    <section id="work" class="home-case" aria-labelledby="case-title" aria-roledescription="carousel">
      <div class="case-cover" aria-hidden="true"><span class="case-cover__grain"></span></div>
      <div class="case-outer wrapper">
        <article class="case">
          <button class="shaker ring ring--small" type="button" aria-label=""><!-- ring markup --></button>
          <h2 class="case__title" id="case-title" data-split></h2>
          <ul class="case__services" hidden></ul>
          <div class="case__ctas">
            <a class="btn btn--small" href="#work"><span class="btn__label"></span><svg class="btn__icon" viewBox="0 0 24 24"><use href="#i-elbow"/></svg></a>
            <a class="btn btn--small btn--no-outline" href="#about"><span class="btn__label"></span></a>
          </div>
          <p class="case__counter section-label" aria-live="polite"></p>
        </article>
        <aside class="blog" aria-labelledby="blog-label">
          <div class="blog__header">
            <p class="section-label" id="blog-label"></p>
            <a class="btn btn--default btn--no-outline blog__cta" href="#work"><span class="btn__label"></span><svg class="btn__icon" viewBox="0 0 24 24"><use href="#i-arrow"/></svg></a>
          </div>
          <ul class="blog__links">
            <li><a class="blog__item" href="#work"><span class="blog__item__content"><span class="section-label blog__date"></span><span class="p-medium blog__title"></span></span><span class="blog__item__meta"><svg viewBox="0 0 24 24"><use href="#i-eye"/></svg><span class="btn__label"></span></span></a></li>
            <!-- ×3 -->
          </ul>
        </aside>
      </div>
    </section>
    <hr class="rule wrapper">
    <section id="showreel" class="showreel wrapper" aria-labelledby="reel-label">
      <p class="section-label" id="reel-label"></p>
      <figure class="video">
        <span class="video__grain" aria-hidden="true"></span>
        <p class="video__title" aria-hidden="true"></p>
        <button class="video__play" type="button" aria-label=""><svg viewBox="0 0 24 24"><use href="#i-play"/></svg></button>
        <div class="video__controls" hidden>
          <button class="video__toggle" type="button" aria-label=""></button>
          <div class="video__bar" role="slider" tabindex="0" aria-label="" aria-valuemin="0" aria-valuemax="90" aria-valuenow="0"><span class="video__fill"></span></div>
          <span class="video__time"></span>
        </div>
        <figcaption class="visually-hidden"></figcaption>
      </figure>
    </section>
    <hr class="rule wrapper">
    <section id="about" class="home-about" aria-labelledby="about-heading">
      <h2 class="visually-hidden" id="about-heading"></h2>
      <div class="about__stage">
        <canvas id="castle" class="about__canvas" aria-hidden="true"></canvas>
        <svg class="about__fallback" viewBox="0 0 240 160" aria-hidden="true" hidden></svg>
        <div class="about__copy wrapper">
          <p class="section-label about__label"></p>
          <p class="about__text"><!-- .about__word / .about__key spans --></p>
          <p class="slogan" aria-hidden="true"><strong class="slogan__word"></strong><span class="slogan__sep"></span><!-- ×3 --></p>
        </div>
        <svg class="about__drag" viewBox="0 0 81 81" aria-hidden="true"><use href="#i-drag"/></svg>
        <button class="ring ring--large about__ring" type="button" aria-pressed="false" aria-label=""><!-- ring markup --></button>
      </div>
    </section>
    <section id="contact" class="cta-outer wrapper" aria-labelledby="cta-title">
      <p class="section-label cta__headline"></p>
      <h2 class="cta__title" id="cta-title"><span class="cta__word"></span><span class="cta__word"></span><span class="cta__word"></span></h2>
      <a class="ring ring--large cta__ring" href="mailto:hello@studio.example" aria-label=""><!-- ring markup --></a>
      <p class="section-label cta__baseline"></p>
    </section>
  </main>
  <footer class="footer wrapper">
    <div class="footer__cols">
      <div class="footer-links footer-info"><strong class="footer-links__title"></strong><address></address><a class="footer-links__map" href="#contact"></a></div>
      <div class="footer-links footer-cta"><strong class="footer-links__title"></strong><a class="btn btn--default" href="#contact"></a><a class="footer-links__phone" href="#contact"></a><div class="socials"></div></div>
      <nav class="footer-links footer-nav" aria-label="Footer"><strong class="footer-links__title"></strong><ul><li><a href="#work"></a></li><!-- ×4 --></ul></nav>
    </div>
    <nav class="footer-experiments" aria-label=""><p class="section-label"></p><ul><li><a href="#about"></a></li><!-- ×4 --></ul></nav>
    <div class="footer-legals"><a class="footer-legals__link" href="#main"></a><!-- ×3 --><p class="footer-legals__rights"></p></div>
  </footer>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="../../js/epic/script.js" defer></script>
</body>
```

---

## Components

### Ghost pill button (`.btn`)

- **Anatomy:** `a.btn > span.btn__label + svg.btn__icon` (icon optional). Original `GAction`/`GBtn` with variants `btn--default`, `btn--small`, `btn--tiny`, `btn--no-outline`.
- **Base:** `display: inline-flex; align-items: center; gap: 0.5em; border: 1px solid currentColor; border-radius: 30px; background: transparent; color: var(--c-foreground); text-decoration: none; cursor: pointer; white-space: nowrap`.
- **Sizes:**

| Variant | Font | Padding | Icon | Min height |
| --- | --- | --- | --- | --- |
| `.btn--default` | 18px / 29.7px | `0.5rem 1rem` (observed for blog CTA) | 20px | 44px |
| `.btn--small` | 14px / 23.1px | `4.9px 17.5px` (observed) | 18px | 34px (+ 5px transparent hit margin via `::before inset -5px`) |
| `.btn--tiny` | 11px / 18.15px | `3.85px 13.75px` (observed) | 14px | 26px (+ 9px hit margin) |
| `.btn--no-outline` | inherits | `padding-inline: 0` | inherits | `border-color: transparent` |

- **Label:** `.btn__label { font-weight: 700; line-height: 1.4 }` (observed capsule label 700).
- **Icon:** `transition: transform var(--dur-arrow)` (observed 0.15s); hover `transform: translateX(0.5rem)` (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `var(--c-foreground)` | 1px `currentColor` (none for `--no-outline`) | icon `translateX(0)` | icon 150ms |
| Hover | transparent | `var(--c-foreground)`; `filter: brightness(1.2)` (spec, matching blog items) | same | icon `translateX(0.5rem)` | 150ms |
| Focus-visible | transparent | `var(--c-foreground)` | `outline: 2px solid var(--c-foreground); outline-offset: 4px` | icon `translateX(0.5rem)` | none |
| Active | `rgba(var(--c-foreground-rgb), 0.12)` (spec) | `var(--c-foreground)` | same | `scale(0.98)` (spec) | 100ms |
| Disabled | transparent | `rgba(var(--c-foreground-rgb), 0.5)` | dashed | none | — (not used on the page) |

### Ring button (`.ring`)

- **Anatomy:** a `button` or `a` with class `ring ring--large|ring--small`, containing one SVG and a center icon:

```html
<button class="ring ring--large about__ring" type="button" aria-pressed="false" aria-label="Design your castle">
  <svg class="ring__svg" viewBox="0 0 156 156" aria-hidden="true">
    <defs><path id="ring-path-castle" d="M78 78 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0"/></defs>
    <circle class="ring__bg" cx="78" cy="78" r="76"/>
    <g class="ring__spin">
      <text class="ring__text"><textPath href="#ring-path-castle" startOffset="0">DESIGN YOUR CASTLE · DESIGN YOUR CASTLE · </textPath></text>
    </g>
  </svg>
  <svg class="ring__icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-castle"/></svg>
</button>
```

- **Sizes:** `--ring-lg` 156×156 (observed viewBox and size); `--ring-sm` 96×96 (spec, for shaker and menu close); 72px below 48em for small rings.
- **CSS:** `.ring { position: relative; display: inline-grid; place-items: center; width: var(--ring-lg); aspect-ratio: 1; border: 0; padding: 0; border-radius: 50%; background: transparent; color: var(--c-foreground); cursor: pointer }`; `.ring__svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible }`; `.ring__bg { fill: none; stroke: var(--c-background); stroke-width: 5 }` (observed knock-out ring); `.ring__spin { transform-origin: 78px 78px; animation: ring-spin var(--dur-ring) linear infinite }` (observed 30s); `.ring__text { fill: currentColor; font: 700 13px var(--font-body); letter-spacing: 3px; text-transform: uppercase }` (observed tracking 3px, bold, uppercase); `.ring__icon { width: 34px; height: 34px; position: relative }`. Each ring gets a unique path id. Ring text = the phrase repeated twice (observed `repeat: 2`), `startOffset` 0 (observed `offset: 25` is in the original's own units; not reproduced).
- **Shaker variant:** `.shaker .ring__spin { animation: ring-spin-rev var(--dur-shaker) linear infinite }` (observed small CTA arrows rotate -360° every 5s); text is a row of arrows `case.shakerRing`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent; `.ring__bg` stroke `--c-background` | text & icon `var(--c-foreground)` | none | spin running | color 300ms |
| Hover | disc fill `var(--c-foreground)` via `.ring::before { content: ""; position: absolute; inset: 22px; border-radius: 50%; background: var(--c-foreground); transform: scale(0); transition: transform 300ms var(--ease-out) }` → `scale(1)` | icon `var(--c-background)`; text unchanged | none | icon `scale(1.1)` | 300ms `--ease-out` |
| Focus-visible | same as hover | same as hover | `outline: 2px solid var(--c-foreground); outline-offset: 6px` | — | none |
| Active | disc `scale(0.92)` | — | — | — | 100ms |
| Pressed / current (`aria-pressed="true"`) | disc filled permanently | icon `var(--c-background)` | — | text swaps to the "done" phrase | — |

### Language pill (`.lang`)

- **Trigger:** `button.lang__trigger` — Inter 600 13/21.45, `padding: 4px 12px`, `border-radius: 20px`, `background: var(--c-footer)` (observed `rgb(39, 26, 71)`), `color: var(--c-foreground)`, `border: 1px solid var(--c-line)` (spec, so it reads on the default background which is the same color), contents `EN` + `#i-plus` 8px rotating to 45° when open.
- **List:** `ul.lang__list[role=listbox]` — `position: absolute; top: calc(100% + 6px); right: 0; min-width: 100%; padding: 4px; border-radius: 16px; background: var(--c-footer); border: 1px solid var(--c-line)`; options 13px/28px, `padding: 0 12px; border-radius: 12px`; `[aria-selected="true"]` has `background: rgba(var(--c-foreground-rgb), 0.15)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#271A47` | `var(--c-foreground)` | 1px `--c-line` | icon `rotate(0)` | 200ms |
| Hover | `rgba(var(--c-foreground-rgb), 0.12)` over `#271A47` | same | 1px `--c-foreground` | — | 200ms |
| Focus-visible | same | same | `outline: 2px solid var(--c-foreground); outline-offset: 3px` | — | none |
| Active / open (`aria-expanded="true"`) | same | same | 1px `--c-foreground` | icon `rotate(45deg)` | 200ms |
| Option selected | `rgba(var(--c-foreground-rgb), 0.15)` | `var(--c-foreground)` | — | — | — |

### Menu trigger (`.menu-trigger`)

- **Anatomy:** `button.menu-trigger > span.menu-trigger__line × 2`. 48×48 (spec), `border-radius: var(--radius-100)` (observed 100px round trigger), `border: 1px solid var(--c-line)`, transparent; lines 18×1.5px `background: currentColor`, 5px apart, centered.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | lines `var(--c-foreground)` | 1px `--c-line` | lines at ±2.5px | 250ms `--ease-out` |
| Hover | `var(--c-foreground)` | lines `var(--c-background)` | 1px `--c-foreground` | lines spread to ±4px | 250ms |
| Focus-visible | as hover | as hover | `outline: 2px solid var(--c-foreground); outline-offset: 3px` | — | none |
| Active | as hover | as hover | — | `scale(0.94)` | 100ms |
| Expanded | hidden under the menu overlay | — | — | — | — |

### Menu link (`.mega-menu__primary a`)

- Serif 900 `--fs-menu`, line-height 1.2, `color: var(--c-foreground)` (ecru inside the menu), `text-decoration: none`; underline via `background: linear-gradient(currentColor, currentColor) 0 92% / 0 2px no-repeat`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | underline `0 2px` | `#C0AE7F` | — | none | background-size 400ms `--ease-path` |
| Hover | underline `100% 2px` | `#C0AE7F` | — | `translateX(8px)` (spec) | 400ms |
| Focus-visible | underline `100% 2px` | `#C0AE7F` | `outline: 2px solid #C0AE7F; outline-offset: 4px` | — | none |
| Active | underline `100% 2px` | `#E3FCFF` | — | — | 100ms |
| Current (`aria-current="true"`) | underline `100% 2px` permanently | `#C0AE7F` | — | — | — |

### Blog item (`.blog__item`)

- **Anatomy:** `a.blog__item > span.blog__item__content (span.section-label.blog__date + span.p-medium.blog__title) + span.blog__item__meta (svg #i-eye 16px + span.btn__label "Read")`.
- **Box:** `display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 10px 0; border-top: 1px solid var(--c-foreground); color: var(--c-foreground); text-decoration: none` (observed padding and border). Content: `display: flex; flex-direction: column`. Date color `var(--c-text-soft)` (fg @ 0.7, 5.79:1).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `var(--c-foreground)` | top 1px fg | meta `translateX(0)` | filter 200ms |
| Hover | transparent | `filter: brightness(1.2)` (observed) | same | meta `translateX(4px)` (spec) | 200ms |
| Focus-visible | transparent | same | `outline: 2px solid var(--c-foreground); outline-offset: 2px` | — | none |
| Active | `rgba(var(--c-foreground-rgb), 0.08)` | same | same | — | 100ms |
| Disabled | n/a | — | — | — | — |

### Social link (`.socials__link`)

- 32×32 round (`border-radius: 50%`, observed), `border: 1px solid rgba(188, 153, 78, 0.5)`, icon 16px `color: var(--c-tan)` (observed `#BC994E`), `padding: 0`, centered; container `.socials { display: flex; gap: 1.5rem; flex-wrap: wrap }`. Each has `span.visually-hidden` with the network name (`social.names[1..4]`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | icon `#BC994E` | 1px tan @ 0.5 | none | 200ms |
| Hover | `#BC994E` | icon `#271A47` | 1px `#BC994E` | none | 200ms |
| Focus-visible | `#BC994E` | icon `#271A47` | `outline: 2px solid #BC994E; outline-offset: 3px` | — | none |
| Active | `#BC994E` | icon `#271A47` | — | `scale(0.94)` | 100ms |
| Disabled | n/a | — | — | — | — |

### Video stand-in (`.video`)

- See Page Blueprint 6 for anatomy. Play button states:

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `var(--c-foreground)` | icon `var(--c-background)` | none | `translate(-50%, -50%) scale(1)` | 300ms `--ease-out` |
| Hover | `var(--c-foreground)` | same | `box-shadow: 0 0 0 8px rgba(var(--c-foreground-rgb), 0.2)` (a halo, not a drop shadow) | `scale(1.06)` | 300ms |
| Focus-visible | same | same | `outline: 2px solid var(--c-foreground); outline-offset: 6px` | — | none |
| Active | same | same | — | `scale(0.95)` | 100ms |
| Hidden (playing) | — | — | — | — | `opacity: 0; pointer-events: none`, 250ms |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Vue | 3.3.13 | `js/index-23ea50f5__3fbef8d0.js` runtime; `data-v-…` scope ids; `data-server-rendered="true"` | SFCs, SSR |
| Vue Router | 4.x | router symbols in `index-*.js`; `router-link-active` classes | History mode |
| Pinia | 2.x | `pinia` in `index-23ea50f5.js`; `__INITIAL_STATE__` hydration | `chrome` store (address, cta, socials, legals, newsletter flag) |
| GSAP | 3.11.0 | `3.11.0` banner in `js/SplitText-82e4fcea__9c6c1a83.js`; `timeline()`, `fromTo()`, `registerPlugin()` in `js/Homepage-7318c47b__b71e42ad.js` | Case swaps, slogan, header fades |
| ScrollTrigger | bundled with GSAP 3.11 | `create({ trigger, start, end, scrub, pin })` in `Homepage.js`, `Case.js`, `About.js` | About pin `end: "+=300%"`, `scrub: true` |
| SplitText (custom) | — | `js/SplitText-82e4fcea__9c6c1a83.js` (lines / words / chars) | Case title, slogan |
| Three.js | r139 | `data-engine="three.js r139"` on `<canvas id="castle">`; `THREE.*` symbols in `index-23ea50f5.js` | Procedural castle with custom GLSL (`js/World-8c2633c2__04af4104.js`: `vUv`, uniforms `primaryColor`, `secondaryColor`, `hover`, `time`, radial sin-stroke pattern) |
| Plyr | 3.x | `js/plyr.min-d2156373__df25938a.js`; `data-plyr-provider="vimeo"` | Transparent controls, palette-aware `--plyr-color-main` |
| Vimeo Player API | — | `player.vimeo.com/api/player.js` | One reel |
| vue-i18n | 9.x (likely) | `useI18n()`, keys `case-random`, `video-play`, `video-support` | EN/FR |
| @vueuse/core (`useRaf`) | — | `js/useRaf-13615104__e3dbb6c0.js` | Castle render loop |
| uuid v4 | — | `js/v4-cf522c50__5a248efe.js` | ARIA ids |
| Google Tag Manager / GA4 | — | inline GTM snippet, gtag script | Analytics (not built) |
| Cloudflare Turnstile | — | `challenges.cloudflare.com/turnstile/v0/api.js` | Anti-bot (not built) |
| epic-cookies-manager | WP plugin | plugin JS/CSS from the CMS | Cookie bar (not built) |

Homepage-relevant chunks: `Homepage-7318c47b.js` (view), `splitTitle-91410398.js`, `SplitText-82e4fcea.js`, `World-8c2633c2.js` (castle), `useRaf-13615104.js`, `Video-9b33e2dc.js` (Plyr wrapper, ScrollTrigger play/pause), `hold-small-b6c20ee3.js` and `read-case-large-e8993ce9.js` / `read-case-small-63a2703c.js` (ring CTAs), `icons-a9e7e353.js` (sprite), `Page-f4f32463.js` (page transition). Mini-game chunks (four advergaming games) are linked from the footer only.

**Build allowances:**

- MAY load **Three.js r128** from cdnjs, and nothing else: `<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>` placed **before** `script.js` (both `defer`, so order is kept). It is used only for the castle (signature trait 7).
- If `window.THREE` is undefined, or `WebGLRenderer` throws, or `canvas.getContext('webgl')` is null: hide the canvas, un-hide `.about__fallback` (SVG castle), keep every other behavior. No error may reach the console outside a `catch`.
- GSAP is NOT loaded: the About pin is CSS `position: sticky` and the scroll scrub is computed in vanilla JS; case swaps use CSS transitions toggled by classes and `setTimeout`.
- No Vimeo, Plyr, analytics, Turnstile or cookie scripts.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `spin-1acebfae` → build `ring-spin` | `css/index-474f7edd__66390765.css:1` | 30s | linear | infinite on every ring |
| `rotate-13f04004` → build `ring-spin-rev` | `css/hold-small-16e76c1f__c64d782b.css:1` | 5s | linear | infinite on the shaker ring |
| `plyr-fade-in`, `plyr-popup`, `plyr-progress` | `css/plyr-673fa1d7__cbfd693b.css:1` | Plyr defaults | ease | vendor (not built) |
| `loader-draw` (spec) | build only | 1200ms | `--ease-path` | loader, alternate infinite |
| `fade-rise` (spec) | build only | 600ms | `--ease-out` | `.is-in` on CTA words, case title words on load |
| `reel-drift` (spec) | build only | 20s | linear | `.video.is-playing` |

```css
@keyframes ring-spin {            /* observed body */
  0%   { transform: rotate(0); }
  100% { transform: rotate(360deg); }
}

@keyframes ring-spin-rev {        /* observed body */
  0%   { transform: rotate(0); }
  100% { transform: rotate(-360deg); }
}

@keyframes loader-draw {          /* (spec) */
  0%   { stroke-dashoffset: 80; }
  100% { stroke-dashoffset: 0; }
}

@keyframes fade-rise {            /* (spec) */
  0%   { opacity: 0; transform: translateY(24px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes reel-drift {           /* (spec) */
  0%   { background-position: 0% 0%; }
  50%  { background-position: 100% 100%; }
  100% { background-position: 0% 0%; }
}
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP + ScrollTrigger (original) | Slogan scatter / assemble | About pin, `start: "center center"`, `end: "+=300%"`, `scrub: true` | Build: `about-scroll` (vanilla) |
| GSAP (original) | Case fade-out `L()` / fade-in `O()` | case change | Build: `case-swap` |
| GSAP (original) | Color cross-fade (`backgroundColor` 1.2s + `color-change` emit) | case change | Build: `@property` transition 1200ms |
| setTimeout (original `G()`) | Auto-advance case | every 8000ms while `#work` is in view | Build: same |
| GSAP (original) | Configurator open: about block opacity 0.3s yoyo, header fade 0.25s | ring click | Build: `configurator` |
| GSAP (original) | Scroll-to-section `scrollTo` 0.5s `power2.inOut` | CTA click | Build: native smooth scroll |
| GSAP (original) | Video play/pause on enter/leave (`start: "center bottom"`) | scroll | Build: IntersectionObserver |
| CSS (original) | Blog CTA arrow `translate(0.5rem)` 0.15s; blog item `brightness(1.2)` | hover | Build: same |
| Inline JS (original) | Loader `opacity 0.35s ease-in 0.5s` | app ready | Build: same |
| useRaf + Three.js (original) | Castle render loop | always | Build: `castle` behavior |

**Timeline `case-swap`** (t = 0 when the swap starts; the original's GSAP calls translated to ms):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 350 | `.case__ctas > *`, `.case__counter` | `translateX(0) → 20px`, `opacity 1 → 0` | `--ease-out` (power3.out) | 100ms |
| 250 | 350 | `.case__title .split-word` | `translateY(0) → -20px`, `opacity 1 → 0` | `--ease-out` | 40ms (spec; original staggers lines by 100ms) |
| 600 | 0 | `.case__title`, `.case__counter`, `.case-cover` | swap text and `--cover-N`; set `--c-foreground`, `--c-background`, `--c-foreground-rgb` on `<html>` | — | — |
| 600 | 1200 | `html` | `--c-background`, `--c-foreground` cross-fade (registered properties) | `--ease-in-out` | — |
| 650 | 350 | `.case__title .split-word` (new) | `translateY(-20px) → 0`, `opacity 0 → 1` | `--ease-out` | 40ms |
| 1000 | 350 | `.case__ctas > *`, `.case__counter` | `translateX(-20px) → 0`, `opacity 0 → 1` | `--ease-out` | 100ms |
| 1350 | — | `#work` | remove `.is-swapping`; accept the next swap | — | — |

**Timeline `about-scroll`** (scrubbed by progress `p` ∈ [0, 1] across the pinned stage; derived from the original GSAP: scatter `duration 2, stagger 0.08, power3.in`; assemble `duration 2, stagger 0.1, power3.inOut`; punctuation `duration 0.25, stagger 0.3, power3.out`):

| p start | p length | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0.00 | 0.30 | `.about__word` (i of n) | `opacity 1 → 0`; `translate3d(0,0,0) → (100 + r1·50 px, -300 + r2·50 px, 50 + r3·50 px)`; `rotateX 0 → 15 + r4·25 deg`; `rotateZ 0 → 15 + r5·75 deg` | power3.in (`t³`) | start offset `i · 0.15 / (n − 1)` |
| 0.00 | 0.45 | `.about__label` | `opacity 1 → 0` | linear | — |
| 0.45 | 0.24 | `.slogan__word` (j = 0..2) | `translate(dx_j, dy_j) → (0, 0)` (dx/dy measured, see Behavior) | power3.inOut | start offset `j · 0.03` |
| 0.80 | 0.04 | `.slogan__sep` (k = 0..2) | `opacity 0 → 1` | power3.out | start offset `k · 0.04` |
| 0.00 | 1.00 | castle group | `rotation.y += p · 1.5π` | linear | — |
| 0.92 | 0.08 | `.about__ring` | `opacity 0.6 → 1`, `scale 0.9 → 1` | power3.out | — |

`r1…r5` are per-word pseudo-random numbers in [0, 1): `rand(i, k) = fract(sin(i * 12.9898 + k * 78.233) * 43758.5453)` with `k` = 1…5 (deterministic, so scrubbing back and forth is stable).

**Timeline `configurator-open`** (ring click when closed):

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 250 | `.header`, `.about__copy`, `.about__drag` | `opacity 1 → 0` (observed 0.25s) | ease | — |
| 0 | 300 + 300 | `.about__stage` | `opacity 1 → 0 → 1` (observed 0.3s yoyo) | ease | — |
| 300 | 0 | castle | `switchConfig()` at the yoyo midpoint (observed `onRepeat`) | — | — |
| 300 | 0 | `.about__ring` | `aria-pressed="true"`, ring text → `about.ringDone` | — | — |

`configurator-close` runs the same steps in reverse (header and copy fade back in 250ms).

### Page transitions

N/A for the one-page sample. The original fades a fixed `.page-transition` overlay (`z-index: 1999`, `background: var(--c-background)`) to opacity 1 over 500ms before each route change, then back to 0; it never runs on first paint (SSR).

---

## Behavior & State

### Loader

- **Elements:** `.loader`, `html`.
- **State:** `html.is-loading` (markup) → removed; `.loader.is-hidden`; `hidden`.
- **Events:** `window` `load` → `hide()`; safety `setTimeout(hide, 2500)`.
- **Pseudo-code:** `hide(){ if (done) return; done = true; loader.classList.add('is-hidden'); root.classList.remove('is-loading'); loader.addEventListener('transitionend', () => loader.hidden = true, { once: true }); setTimeout(() => loader.hidden = true, 1000); startIntro(); }`.
- **Edge cases:** reduced motion → `hidden = true` immediately; no JS → `.no-js .loader { display: none }`.

### Case carousel

- **Elements:** `#work`, `.case-cover`, `.case__title`, `.case__ctas`, `.case__counter`, `.shaker`.
- **State:** `cases` array (4 entries: `title`, `fg`, `bg`, `rgb`, `cover`), `index = 0`, `timer = null`, `inView = false`, `paused = false` (hover/focus inside `#work`), `busy = false`.
- **Events:**
  1. `IntersectionObserver` on `#work` (threshold 0.25) → `inView`; start or clear the timer.
  2. `setTimeout(next, 8000)` re-armed after every swap while `inView && !paused && !reduced && !document.hidden` (observed 8000ms).
  3. `.shaker` click → `next()` immediately (clears and re-arms the timer).
  4. `#work` `mouseenter`/`focusin` → `paused = true`; `mouseleave`/`focusout` (when focus leaves `#work`) → `paused = false` and re-arm (spec, WCAG 2.2.2).
  5. `#work` `pointermove` (fine pointers) → set `--mx`, `--my` (percent) on `.case-cover` with a rAF lerp of 0.1.
- **Pseudo-code:** `next(){ if (busy) return; busy = true; index = (index + 1) % cases.length; work.classList.add('is-out'); setTimeout(() => { applyCase(cases[index]); work.classList.remove('is-out'); work.classList.add('is-in'); }, 600); setTimeout(() => { work.classList.remove('is-in'); busy = false; arm(); }, 1350); }` — `applyCase(c){ title.textContent = c.title; splitWords(title); counter.textContent = pad(index + 1) + ' / 04'; cover.style.setProperty('--cover', 'var(--cover-' + (index + 1) + ')'); root.style.setProperty('--c-foreground', c.fg); root.style.setProperty('--c-background', c.bg); root.style.setProperty('--c-foreground-rgb', c.rgb); themeMeta.content = c.bg; }`.
- **CSS contract:** `.is-out .case__ctas > *` and `.is-out .case__title .split-word` get the "to" values of the out steps with `transition-delay: calc(var(--i) * 100ms)` (ctas) / `calc(250ms + var(--i) * 40ms)` (words); `.is-in` items start from the "from" values via `@keyframes`-free trick: set them in JS with a forced reflow, or simply use `animation: fade-rise` variants (allowed).
- **Edge cases:** reduced motion → no auto-advance, swap is instant (no translate, 0ms color transition); hidden tab → no timer; resize → nothing.

### Header state

- **Elements:** `.veil`, `.header`.
- **State:** `.header.is-scrolled` when `scrollY > 40` (spec); `.header.is-hidden` while the configurator is open.
- **Events:** `scroll` (passive, rAF-throttled).
- **Edge cases:** the header is always visible otherwise (no hide-on-scroll on the original).

### Language switch

- **Elements:** `.lang__trigger`, `#lang-list`, its `li[role=option]`.
- **State:** `open = false`; `current = 'en'`; `aria-expanded`; `aria-selected`.
- **Events:** trigger click → toggle; ArrowDown on the trigger → open and focus the selected option; inside the list ArrowUp/ArrowDown move focus, Enter/Space select, Escape closes and returns focus to the trigger; click outside closes.
- **Pseudo-code:** `select(code){ current = code; trigger.querySelector('.lang__current').textContent = code.toUpperCase(); options.forEach(o => o.setAttribute('aria-selected', String(o.dataset.lang === code))); root.lang = code; close(); }` (no translation; spec).
- **Edge cases:** the open list must not be clipped by the header (absolute, z inherits the veil).

### Mega menu

- **Elements:** `.menu-trigger`, `#menu`, `.mega-menu__close`, all links inside `#menu`.
- **State:** `menuOpen`; `#menu[hidden]`; `body.menu-open { overflow: hidden }`; trigger `aria-expanded`; `lastFocus`.
- **Events:** trigger click → `open()`; close ring click → `close()`; any link inside → `close()` then follow the anchor; Escape → `close()`; Tab/Shift+Tab trapped inside `#menu`.
- **Pseudo-code:** `open(){ lastFocus = document.activeElement; menu.hidden = false; trigger.setAttribute('aria-expanded','true'); document.body.classList.add('menu-open'); menu.querySelector('.mega-menu__primary a').focus(); }` — `close(){ menu.hidden = true; trigger.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open'); (lastFocus || trigger).focus(); }`. Opening is instant (observed `display: none → flex`).
- **Edge cases:** no JS → `.no-js .menu-trigger { display: none }`; the footer nav provides the same links.

### Showreel stand-in

- **Elements:** `.video`, `.video__play`, `.video__controls`, `.video__toggle`, `.video__bar`, `.video__fill`, `.video__time`.
- **State:** `playing = false`, `t = 0`, `duration = 90` (s, spec), `userPaused = false`.
- **Events:** play click → `play()`; toggle click → toggle (sets `userPaused` when pausing); IntersectionObserver (threshold 0.5) → enter: `play()` if `!userPaused && !reduced`; leave: `pause()` (observed play on enter / pause on leave); bar pointer and keys as a slider (ArrowLeft/Right ±5s, Home/End).
- **Pseudo-code:** rAF loop adds elapsed seconds; `fill.style.width = (t / duration * 100) + '%'`; `time.textContent = fmt(t) + ' / 1:30'`; `video.classList.toggle('is-playing', playing)`; toggle `aria-label` `reel.pause` / `reel.play`.
- **Edge cases:** reduced motion → never auto-plays, `reel-drift` off; the first manual play reveals `.video__controls` (`hidden = false`).

### About scroll scene

- **Elements:** `#about`, `.about__stage`, `.about__word`, `.about__key`, `.slogan__word`, `.slogan__sep`, `.about__label`, `.about__ring`.
- **State:** `p` (0–1), `offsets[]` for the 3 slogan words, `rand` cache per word, `needsMeasure = true`.
- **Setup (once fonts are ready):**
  1. Split `.about__text`: wrap each word in `span.about__word` (inline-block, `transform-style: preserve-3d`), except the three verbs, which are `span.about__key` (weight 900).
  2. Measure: for each verb j, `dx_j = keyRect.left - sloganWordRect.left`, `dy_j = keyRect.top - sloganWordRect.top` (with no transforms applied). These reproduce the observed kind of offsets (e.g. `518px, -34.64px` at 1440).
  3. Set `.about__key { visibility: hidden }` — the slogan words, translated by `(dx_j, dy_j)`, sit exactly on top of them and stand in for them.
- **Events:** `scroll` (passive, rAF) → `p = clamp(-section.getBoundingClientRect().top / (section.offsetHeight - innerHeight), 0, 1)` → `render(p)`; `resize` (debounced 150ms) → re-measure, `render(p)`.
- **Pseudo-code `render(p)`:**
  1. For each `.about__word` i: `s = i * 0.15 / (n - 1)`; `t = clamp((p - s) / 0.30, 0, 1)`; `e = t * t * t`; `el.style.opacity = 1 - e`; `el.style.transform = 'translate3d(' + e*(100 + r1*50) + 'px,' + e*(-300 + r2*50) + 'px,' + e*(50 + r3*50) + 'px) rotateX(' + e*(15 + r4*25) + 'deg) rotateZ(' + e*(15 + r5*75) + 'deg)'`.
  2. `label.style.opacity = 1 - clamp(p / 0.45, 0, 1)`.
  3. For each slogan word j: `t = clamp((p - 0.45 - j*0.03) / 0.24, 0, 1)`; `e = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2`; `el.style.transform = 'translate(' + (1 - e)*dx_j + 'px,' + (1 - e)*dy_j + 'px)'`.
  4. For each separator k: `sep.style.opacity = 1 - Math.pow(1 - clamp((p - 0.80 - k*0.04) / 0.04, 0, 1), 3)`.
  5. `castle.scrollRotation = p * Math.PI * 1.5`.
- **Edge cases:** reduced motion → `#about` height `100svh` (no pin), paragraph hidden, slogan shown in its final state (all offsets 0, separators visible). No JS → paragraph visible, slogan hidden, no pin (`.no-js #about { height: auto }`, `.no-js .about__stage { position: relative; height: auto; min-height: 100svh }`). 320px → slogan wraps onto two lines (`flex-wrap: wrap`), measurement still valid.

### Castle (Three.js stand-in)

- **Elements:** `canvas#castle`, `.about__fallback`, `.about__drag`, `.about__ring`.
- **State:** `renderer`, `scene`, `camera`, `group`, `uniforms = { time: {value: 0}, hover: {value: 0}, primaryColor: {value: new THREE.Color(0xC0AE7F)}, secondaryColor: {value: new THREE.Color(0x3A2A6B)} }`, `configIndex = 0`, `dragRot = 0`, `idleRot = 0`, `scrollRotation = 0`, `running` (stage in view), `configOpen = false`.
- **Scene recipe:**
  - `renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setClearColor(0x000000, 0)`.
  - `camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100); camera.position.set(7, 5.5, 10); camera.lookAt(0, 1.2, 0)`; below 48em `position.set(9, 7, 13)`.
  - One `THREE.ShaderMaterial` shared by all parts, `side: THREE.FrontSide`:
    - vertex: `varying vec2 vUv; varying vec3 vNormal; void main(){ vUv = uv; vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
    - fragment: `uniform vec3 primaryColor; uniform vec3 secondaryColor; uniform float time; uniform float hover; varying vec2 vUv; varying vec3 vNormal; void main(){ float d = distance(vUv, vec2(0.5)); float s = 0.5 + 0.5 * sin(d * 40.0 - time * 1.5); vec3 col = mix(secondaryColor, primaryColor, smoothstep(0.35, 0.65, s)); float l = 0.55 + 0.45 * max(dot(normalize(vNormal), normalize(vec3(0.5, 1.0, 0.7))), 0.0); col *= l; col = mix(col, primaryColor, hover * 0.25); gl_FragColor = vec4(col, 1.0); }` (reconstructs the observed uniforms and the "radial-distance sin-stroke pattern").
  - Geometry, all added to `group` (units are scene units):

| Part | Geometry | Position | Rotation |
| --- | --- | --- | --- |
| Ground disc | `CylinderGeometry(4.2, 4.2, 0.1, 48)` | (0, -0.05, 0) | — |
| Curtain wall | `BoxGeometry(4, 1.2, 4)` | (0, 0.6, 0) | — |
| Keep | `BoxGeometry(1.6, 2.4, 1.6)` | (0, 2.4, 0) | — |
| Keep roof | `ConeGeometry(1.25, 1.4, 4)` | (0, 4.3, 0) | y = π/4 |
| Towers ×4 | `CylinderGeometry(0.45, 0.45, 2.6, 16)` | (±2, 1.3, ±2) | — |
| Tower roofs ×4 | `ConeGeometry(0.62, 1.0, 16)` | (±2, 3.1, ±2) | — |
| Merlons ×16 | `BoxGeometry(0.3, 0.3, 0.3)` | 4 per side at x or z ∈ {-1.2, -0.4, 0.4, 1.2}, y = 1.35, on the wall edge (±2) | — |
| Gate | `BoxGeometry(0.8, 0.8, 0.1)` | (0, 0.4, 2.01) | — |

  - Configs (cycled by `switchConfig()`, spec): 0 `primary 0xC0AE7F, secondary 0x3A2A6B, roofs visible`; 1 `primary 0xDBC9FF, secondary 0x4A3A7A, roofs visible`; 2 `primary 0xBC994E, secondary 0x1C1B1B, tower roofs hidden (flat towers)`.
- **Events:** rAF loop while `running`: `uniforms.time.value += dt`; `idleRot += dt * 0.1` (rad/s); `group.rotation.y = idleRot + scrollRotation + dragRot`; render. `pointerdown` on the canvas → capture; `pointermove` → `dragRot += dx * 0.01`, hide `.about__drag` after 20px; `pointerup` → release; hovering the canvas (fine pointer) eases `hover` 0 → 1 over 300ms. `resize` → update size and `camera.aspect`. IntersectionObserver on `#about` → `running`.
- **Ring click:** if closed → run `configurator-open`, call `switchConfig()` at 300ms (`configIndex = (configIndex + 1) % 3`, update uniforms and roof visibility), set `configOpen = true`, `document.body.style.overflow = 'hidden'` (observed: scroll disabled while configuring). If open → run `configurator-close`, restore `overflow`, `configOpen = false` (observed: clicking again reverses); the chosen config stays.
- **Fallback:** on any failure show `.about__fallback` (SVG, see Substitution plan) and keep the ring working: it then cycles a CSS class on the SVG (`data-config="0|1|2"`) that recolors it with the same three primary colors.
- **Edge cases:** reduced motion → no idle spin, no scroll rotation; drag still works. Touch → `touch-action: pan-y` keeps vertical scroll; horizontal drag rotates. Context lost → switch to fallback.

### Reveal on scroll

- **Elements:** `.cta__word`, `.cta__headline`, `.blog__item`, `#showreel .section-label`.
- **Events:** one IntersectionObserver (`threshold: 0.2`, `rootMargin: "0px 0px -10% 0px"`) adds `.is-in` → `fade-rise` 600ms with delay `var(--i) * 120ms`.
- **Edge cases:** reduced motion and no-IO → `.is-in` everywhere at once.

### Touch equivalents

- Pointer light and canvas hover are fine-pointer only.
- Ring hover fill does not trigger on touch; `:active` gives the pressed feedback.
- Castle rotates by horizontal drag; vertical drag scrolls.

---

## Assets

### 3D models

N/A — no `.glb`, `.gltf`, `.obj`, `.fbx` or `.usdz` in the dump. The castle is procedural geometry with a custom shader (`js/World-8c2633c2__04af4104.js`); the four mini-games also build their scenes from primitives.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Inter (v11) | 400, 600, 700 | woff2 | `/fonts/inter-v11-latin-*.woff2` | yes |
| Sang Bleu Empire (WebS) | 400 (Regular), 900 (Black) | woff2 | `/fonts/SangBleuEmpire-*-WebS.woff2` | yes |

All five files are preloaded (`<link rel="preload" as="font" type="font/woff2" crossorigin>`).

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/castleLoader__c6e14b43.gif` | GIF (animated) | 118×118 (rendered) | 272 KB | `/images/loader/castleLoader.gif` | Preloader, `mix-blend-mode: screen` |
| `images/gov-35123cd1__453590e0.png` | PNG | not extracted | 29 KB | `/assets/gov-35123cd1.png` | Footer badge |
| `images/favicon__c630f151.ico`, `favicon-16x16__*.png`, `favicon-32x32__*.png`, `apple-touch-icon__*.png` | ICO/PNG | 16–180 | 0.8–15 KB | `/favicon/` | Favicon set |
| `playwright/images/*-cover*__*.jpg`, `*albedo*`, `*effects*`, `*normals*` (≈ 15 files) | JPG/PNG | not extracted | 4.5–51 KB | CMS Thumbor | Case covers shipped as albedo + effects + normals triplets (implies a relit WebGL cover) |
| `playwright/images/paper-fold-1__ddf44426.jpg` | JPG | not extracted | — | CMS | Paper-fold case |
| `playwright/images/noise-1__b5a5b10f.png` | PNG | not extracted | — | CMS | Grain texture overlay |

### SVGs & icons

- Inline: Plyr sprite (~10 KB), EPIC icon sprite (`epic-logo`, `dev-error`, `dev-rounded-arrow`, `icons-castle`, `icons-paper`, `icons-visibility`, four social marks, `ui-arrow`, `ui-advergaming-overlay-arrow-key`, `ui-arrow-elbow-up`), header logo (35×35 via `<use>`), ring CTAs (156×156), drag icon (81×81), cookie toggles (10×10), paper plane (28×28).
- Standalone: `svgs/bcorp-009b4432__b83b1660.svg` (15 KB, footer badge), `svgs/safari-pinned-tab__8ba46a48.svg` (2 KB), `playwright/svgs/plyr__6d18be0e.svg`.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| (none) | — | No audio in the dump |
| (remote Vimeo) | MP4 via Vimeo | One showreel, loaded when the section enters the viewport |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| EPIC logo mark (header, favicon) | Text wordmark | `header.wordmark` in Playfair Display 900, 26px, `#BC994E`; favicon = data-URI SVG: 32×32 rect `#271A47` + centered text-free generic diamond `<path d='M16 5 L27 16 L16 27 L5 16 Z' fill='#BC994E'/>`. MUST NOT trace the original mark |
| Case covers (albedo/effects/normals) | Gradient covers + pointer light | `--cover-1` … `--cover-4` (tokens) on `.case-cover`; `::before` radial light at `--mx/--my`; grain `--grain` at 0.12 with `mix-blend-mode: soft-light`; bottom fade `linear-gradient(0deg, var(--c-background) 0%, rgba(0, 0, 0, 0) 55%)` |
| Noise texture PNG | SVG turbulence | `--grain` data URI, `background-size: 160px 160px` |
| Castle loader GIF | Line-drawn castle icon | `#i-castle` 72px, `loader-draw` |
| Vimeo showreel | Gradient poster + timer | `.video` `background: var(--reel-poster); background-size: 160% 160%`; `reel-drift` 20s while playing; title text `reel.title` |
| WebGL castle (GLSL) | Three.js r128 primitives + ShaderMaterial | `Castle` behavior recipe |
| Castle when WebGL fails | Inline SVG silhouette | `viewBox="0 0 240 160"`, `fill: currentColor`: `<path d="M20 150 V70 H36 V58 H44 V70 H52 V58 H60 V70 H68 V150 Z M172 150 V70 H180 V58 H188 V70 H196 V58 H204 V70 H220 V150 Z M68 150 V96 H172 V150 Z M96 96 V40 H104 V30 H112 V40 H128 V30 H136 V40 H144 V96 Z M108 150 V124 A12 12 0 0 1 132 124 V150 Z" fill-rule="evenodd"/>`; `data-config` recolors to `#C0AE7F` / `#DBC9FF` / `#BC994E` |
| Social network logos | Abstract marks | `i-social-a` … `i-social-d` + visually hidden names |
| B Corp / government badges | omitted | — |
| Mini-game links | Text links | fictional names (`footer.experiments`) pointing to `#about` |
| Plyr sprite | Inline symbols | `i-play`, `i-pause` |

The build MUST NOT hotlink or copy any asset from the original site (no `epic.net`, `cms.epic.net`, `cdn.epic.net` or `vimeo.com` URLs).

---

## Motion & Interaction

### Principles

- Easing by token: `--ease-out` (power3.out) for component moves, `--ease-in` (power3.in) for things leaving, `--ease-in-out` (power3.inOut) for things traveling and color cross-fades, `--ease-path` for SVG strokes, linear for rings.
- Durations: `--dur-arrow` 150ms (arrow nudge), `--dur-fast` 250ms (header fade, menu trigger), `--dur-case` 350ms (each case step), `--dur-loader` 350ms (+500ms delay), `--dur-page` 500ms (page transition, not built), `--dur-radius` 500ms (video radius), `--dur-color` 1200ms (palette), `--dur-ring` 30s, `--dur-shaker` 5s, `--case-interval` 8000ms.
- The only ambient motion is the ring spin, castle idle and the reel poster; everything else follows a click, a timer or the scroll position.

### Specific behaviors

- **Buttons:** arrow translates 0.5rem right on hover (150ms); no fill change.
- **Blog items:** `brightness(1.2)` on hover, meta slides 4px.
- **Rings:** continuous 30s rotation of the text group; hover fills the center disc with the foreground color (300ms).
- **Case swap:** CTAs slide 20px right and fade (350ms, 100ms stagger), title words rise 20px and fade, colors cross-fade 1200ms, new words drop in from -20px, CTAs slide in from -20px.
- **About:** paragraph words fly up-right and tumble while fading (power3.in), verbs travel to a centered line (power3.inOut), commas and the period fade in last.
- **Menu:** instant open/close (observed); link underline grows in 400ms.
- **Scroll to anchors:** `html { scroll-behavior: smooth }` (original: GSAP `scrollTo` 0.5s power2.inOut).
- **Cursor:** native everywhere; `grab`/`grabbing` on the castle canvas.

### Reduced motion

The original only sets `@media (prefers-reduced-motion: reduce) { html:focus-within { scroll-behavior: auto } }`. The build does more, in CSS and via `matchMedia('(prefers-reduced-motion: reduce)')` in JS:

- `html { scroll-behavior: auto }`; `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important }` (rings stop).
- Case carousel never auto-advances; swaps (shaker click) are instant; palette changes without transition.
- `#about` is not pinned (`height: auto`, stage `position: relative`), the paragraph is hidden and the slogan shows in its final state.
- Castle: no idle spin or scroll rotation (static pose `rotation.y = 0.6`), drag still allowed.
- Showreel never auto-plays.
- Loader is removed immediately.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Base (< 320) | none | 20px | 1 | Everything stacked; rings 72px (small) / 120px (large) |
| xxxs | `@media (min-width: 20em)` | `calc(9.615vw - 10.77px)` | 1 | Fluid wrapper margin (25px at 375) |
| s | `@media (min-width: 48em)` | fluid (63px at 768) | 2 (menu), 3 (footer) | Header tagline visible; menu two columns; footer three columns; small rings 96px; large rings 156px; CTA line indents; pin length 300vh |
| l | `@media (min-width: 64em)` | fluid (88px at 1024) | hero row 70/30 | Hero case + blog side by side, bottom-aligned; CTA grid `1fr auto` |
| xl | `@media (min-width: 85em)` | 120px | — | Wrapper margin fixed 120px; hero gap 20px |
| below xl | `@media (max-width: 84.99em)` | — | — | Footer socials centered |
| xxxl | `@media (min-width: 100em)` | auto | — | Wrapper centered (spec) |
| hover | `@media (hover: hover) and (pointer: fine)` | — | — | Pointer light, ring hover fill, video radius hover, menu link shift |

Per section:

- **Header:** < 48em: wordmark + lang + trigger only, padding 20px 0.
- **Hero:** < 64em the blog list sits under the case CTAs with 50px gap; title 37px at 375 (max 12ch, wraps to 2–3 lines); `padding-bottom: 60px`.
- **Showreel:** 16:9 at every width; controls stay one row (time hides < 360px).
- **About:** pin 200vh < 48em (spec); paragraph 24px; slogan wraps; ring 96px bottom-right; camera farther.
- **CTA:** words 48px at 375; no indents < 48em; ring under the words.
- **Footer:** one column < 48em; legals wrap.

**320px rule:** at 320×568 nothing overflows horizontally (`document.documentElement.scrollWidth === 320`): wrapper margin 20px → content 280px; longest case title word ("Orchard" at 35px ≈ 150px) fits; buttons wrap within `.case__ctas` (`flex-wrap: wrap`); ring 72px; slogan wraps; scattered words may travel outside the stage but `.about__stage { overflow: hidden }` clips them.

**Touch:** hover-only effects live in the hover query; every control has a ≥ 44×44 hit area (pill buttons via `::before` inset expansion; lang pill 30px tall gets `::before { inset: -7px 0 }`).

---

## Content & Voice

- **Tone:** confident, editorial, slightly mysterious; few words, lots of air.
- **Sentence length:** labels of 1–3 words; titles of 2–3 words; body sentences 15–30 words.
- **Capitalization:** labels all caps via CSS; case titles in Title Case; CTA words sentence case across three lines ending with a period; body sentence case.
- **Punctuation:** the tagline is three verbs separated by commas and closed with a period (a design element, reused in the slogan); no exclamation marks; middle dot `·` separates repeated ring phrases.
- **CTA vocabulary:** visit, read, view all, design, write to us, subscribe.
- **Original copy:** MUST NOT be pasted (that includes the original three-verb tagline). The copy deck below is written for the build.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `skip.label` | `.skip-link` | Skip to content | 15 |
| `loader.label` | `.loader__label` | Loading | 7 |
| `header.wordmark` | `.header__logo` | EPIC | 4 |
| `header.tagline` | `.header__title` | Sketch, Craft, Share. | 21 |
| `lang.label` | `#lang-list` `aria-label` | Language | 8 |
| `lang.options` | options | EN · FR | 2 each |
| `menu.open` | `.menu-trigger` `aria-label` | Open menu | 9 |
| `menu.label` | `#menu` `aria-label` | Site menu | 9 |
| `menu.primary[1..6]` | primary links | Work · Services · Agency · Journal · Careers · Contact | 4–8 each |
| `menu.secondaryLabel` | menu right label | Also here | 9 |
| `menu.secondary[1..4]` | secondary links | Branding · Websites · Campaigns · Playable work | 8–13 each |
| `menu.cta` | `.btn--tiny` | Get in touch | 12 |
| `menu.closeRing` | close ring text | Close · Close · Close · Close · | 32 |
| `menu.close` | close ring `aria-label` | Close menu | 10 |
| `social.names[1..4]` | hidden names | Network one · Network two · Network three · Network four | 11–13 each |
| `h1` | `main h1` (hidden) | EPIC — branding and web studio, sample page | 43 |
| `case.shuffle` | `.shaker` `aria-label` | Show another project | 20 |
| `case.shakerRing` | shaker ring text | → → → → → → → → → → → → | 23 |
| `cases[1].title` | `.case__title` | Lumen Atlas | 11 |
| `cases[2].title` | `.case__title` | Harbor Night Run | 16 |
| `cases[3].title` | `.case__title` | Quiet Orchard | 13 |
| `cases[4].title` | `.case__title` | Paper Fox Club | 14 |
| `case.visit` | first CTA | Visit project | 13 |
| `case.read` | second CTA | Read the case | 13 |
| `case.counter` | `.case__counter` | 01 / 04 (02, 03, 04) | 7 |
| `case.announce` | live region (visually hidden part) | Now showing: {title} | ≤ 30 |
| `blog.label` | blog header label | Notes | 5 |
| `blog.cta` | `.blog__cta` | All articles | 12 |
| `blog.items[1].date` | item 1 | Nov 28, 2026 | 12 |
| `blog.items[1].title` | item 1 | Why every identity starts with a pencil | 39 |
| `blog.items[2].date` | item 2 | Oct 09, 2026 | 12 |
| `blog.items[2].title` | item 2 | Building a reel that plays in any light | 39 |
| `blog.items[3].date` | item 3 | Aug 21, 2026 | 12 |
| `blog.items[3].title` | item 3 | Naming a product in five conversations | 38 |
| `blog.read` | item meta | Read | 4 |
| `reel.label` | `#showreel .section-label` | Showreel | 8 |
| `reel.title` | `.video__title` | Twelve months, one cut | 22 |
| `reel.play` | play / toggle label | Play showreel | 13 |
| `reel.pause` | toggle label (playing) | Pause showreel | 14 |
| `reel.seek` | bar label | Seek | 4 |
| `reel.duration` | time total | 1:30 | 4 |
| `reel.caption` | figcaption | Animated stand-in for the studio showreel. | 41 |
| `about.heading` | hidden `h2` | About the studio | 16 |
| `about.label` | `.about__label` | The studio | 10 |
| `about.text` | `.about__text` | We are a branding and web studio. We **sketch** ideas until they hold, we **craft** them into identities and sites people remember, and we **share** the stories that made them. | 164 |
| `slogan.words[1..3]` | `.slogan__word` | sketch · craft · share | 5–6 each |
| `slogan.seps` | `.slogan__sep` | ", " · ", " · "." | 1–2 |
| `about.ring` | ring text (closed) | Design your castle · Design your castle · | 42 |
| `about.ringLabel` | ring `aria-label` (closed) | Design your castle | 18 |
| `about.ringDone` | ring text (open) | Back to the story · Back to the story · | 40 |
| `about.ringDoneLabel` | ring `aria-label` (open) | Back to the story | 17 |
| `cta.headline` | `.cta__headline` | Have a project in mind? Tell us where it should go. | 51 |
| `cta.words[1..3]` | `.cta__word` | Start · something · new. | 5 / 9 / 4 |
| `cta.ring` | CTA ring text | Write to us · Write to us · Write to us · | 42 |
| `cta.ringLabel` | CTA ring `aria-label` | Write to us | 11 |
| `cta.email` | mailto target | hello@studio.example | 20 |
| `cta.baseline` | `.cta__baseline` | Replies within two working days | 31 |
| `footer.visitTitle` | col 1 title | Visit | 5 |
| `footer.address` | col 1 | 1 Example Street · 0000 Sample City | 35 |
| `footer.map` | col 1 link | Open the map | 12 |
| `footer.newsTitle` | col 2 title | Stay in touch | 13 |
| `footer.newsletter` | col 2 button | Get the newsletter | 18 |
| `footer.phone` | col 2 | +00 0 000 00 00 | 15 |
| `footer.navTitle` | col 3 title | Explore | 7 |
| `footer.nav[1..4]` | col 3 links | Work · Services · Agency · Contact | 4–8 each |
| `footer.expLabel` | experiments label | Playground | 10 |
| `footer.experiments[1..4]` | experiments | Hop Tower · Mole Patrol · Wave Rider · Night Runner | 9–12 each |
| `footer.legals[1..3]` | legal links | Privacy · Terms · Cookies | 5–7 each |
| `footer.rights` | legal row | © 2026 Studio sample. All rights reserved. | 42 |
| `meta.title` | `<title>` | EPIC — design study | 19 |
| `meta.description` | meta description | Sample build of a night-violet agency homepage: recoloring case carousel, rounded showreel, pinned castle scene and spinning ring buttons. | 137 |

All project names, addresses and numbers are fictional. The `**bold**` markers in `about.text` mark the three `.about__key` spans; do not print the asterisks.

---

## Information Architecture

| Route | Purpose | Primary component | In the sample |
| --- | --- | --- | --- |
| `/` | Locale redirect | server | — |
| `/en/`, `/fr/` | Homepage | `Homepage.vue` | Built as the one page |
| `/en/work/`, `/en/work/{slug}/` | Works index, case study | `Works.vue`, `Case.vue` | Case CTAs and menu "Work" → `#work` |
| `/en/services/`, `/en/services/{slug}/` | Services, sub-service | `Services.vue`, `SubService.vue` | Menu "Services" → `#work` |
| `/en/blog/`, `/en/blog/{slug}/` | Journal | `Blog.vue`, `SingleBlog.vue` | Blog links → `#work` |
| `/en/careers/`, `/en/careers/{slug}/` | Careers | `Careers.vue`, `SingleJob.vue` | Menu "Careers" → `#contact` |
| `/en/contact/` | Contact / registration | `Contact.vue`, `Registration.vue` | Menu "Contact" → `#contact` |
| `/en/agency` | Agency page | `Default.vue` | Menu "Agency" → `#about` |
| `/advergaming/{game}/` | Four mini-games | game components | Footer experiments → `#about` |

All links resolve in-page (`#main`, `#work`, `#showreel`, `#about`, `#contact`); the only non-anchor link is the fictional `mailto:` on the CTA ring.

---

## Accessibility

- **Color contrast:** every text pairing in the build is ≥ 4.5:1 (table under Color); the lowest text pairing is `#BC994E` on `#323336` (4.69, icons only) and fg @ 0.7 on `#271A47` (5.79). fg @ 0.5 is used for borders only.
- **Focus indicators:** global `:focus-visible { outline: 2px solid var(--c-foreground); outline-offset: 4px }` — it follows the active palette, so it always contrasts with the background (≥ 7.8:1). Rings: `outline-offset: 6px`. `:focus:not(:focus-visible) { outline: none }`. The original defines no focus style.
- **Keyboard:** order = skip link → wordmark → lang → menu trigger → shaker → Visit → Read → blog CTA → 3 blog items → play → (controls) → castle ring → CTA ring → footer links. Menu: focus to first link, trap, Escape closes, focus returns to the trigger. Language list: arrow keys, Enter, Escape. Video bar: slider keys. The castle has no keyboard rotation; the ring is the keyboard path to the configurator (spec: ArrowLeft/ArrowRight on the focused ring also rotate the castle by 0.3 rad).
- **Landmarks:** `header` (banner) inside `.veil`; `#menu` `role="dialog"` with `nav[aria-label="Main"]`; `main#main`; sections labelled by headings; `#work` has `aria-roledescription="carousel"`; footer (contentinfo) with labelled navs.
- **Live region:** `.case__counter` (`aria-live="polite"`) announces the new project title on manual swaps only; during auto-advance it sets `aria-live="off"` (spec) to avoid chatter.
- **Motion:** see Reduced motion; additionally the carousel pauses on hover and focus.
- **Headings:** one visually hidden `h1`; `h2` for the case title, showreel label is a `p` (label), hidden `h2` for About, `h2` for the CTA.
- **Alt text:** no `<img>`; decorative SVGs `aria-hidden="true"`; social links carry visually hidden names; the castle canvas is decorative (`aria-hidden`) and the configurator ring explains itself with `aria-pressed` and its label.
- **Original shortfalls fixed:** no focus style; reduced motion only disables smooth scroll; auto-rotating carousel with no pause; images without `alt` (badges). The build fixes each.

---

## Build Specification

### Files

- `showcase/html/epic/index.html` — links `../../css/epic/style.css`
  and `../../js/epic/script.js` (two levels up, exactly).
- `showcase/css/epic/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/epic/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js is-loading">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>EPIC — design study</title>
  <meta name="description" content="Sample build of a night-violet agency homepage: recoloring case carousel, rounded showreel, pinned castle scene and spinning ring buttons.">
  <meta name="theme-color" content="#271A47">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23271A47'/%3E%3Cpath d='M16 5 L27 16 L16 27 L5 16 Z' fill='%23BC994E'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/epic/style.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="../../js/epic/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; at least one
`@keyframes`; no `console.error` outside a `catch` block; the HTML must
contain `../../css/epic/style.css` and `../../js/epic/script.js`.

### Build order

1. Write `index.html` from the DOM skeleton with every string from the Copy deck (4 case titles live in a JS array; the HTML starts with case 1).
2. Inline the SVG sprite (Iconography inventory) right after `<body>`.
3. Paste the `@property` rules and the `:root` block at the top of `style.css`; add `html { transition: --c-background 1200ms var(--ease-in-out), --c-foreground 1200ms var(--ease-in-out); background: var(--c-background); color: var(--c-foreground) }`.
4. Base: reset, `body { margin: 0; font: 400 18px/1.65 var(--font-body); background: var(--c-background); color: var(--c-foreground) }`, `.wrapper` margins per breakpoint, `.section-label`, `.p-medium`, `.visually-hidden`, focus rules, `hr.rule`.
5. Components: `.btn` (+ variants), `.ring` (+ sizes, spin), `.lang`, `.menu-trigger`, `.blog__item`, `.socials__link`.
6. Header + veil, mega menu (hidden state first), skip link, loader.
7. Hero `#work`: cover layers, case block, blog list, desktop row at 64em.
8. Showreel block with poster, play button and hidden controls.
9. About: pinned stage (section height, sticky stage), canvas, fallback SVG, copy layer, slogan, drag icon, ring.
10. CTA and footer.
11. Media queries (20em, 48em, 64em, 85em, 100em, max 84.99em, hover), reduced-motion block, `@keyframes`.
12. `script.js`: IIFE, `no-js` → `js`, helpers (`qs`, `qsa`, `clamp`, `rand`, `reduced`), loader, header state, lang list, mega menu, case carousel, reveal observer, showreel stand-in, About split + measure + scroll render, castle (with `try/catch` and fallback), configurator.
13. Verify every Acceptance Criterion at 1440×900, 1024×768, 768×1024, 375×812 and 320×568, with and without WebGL (block the CDN to test the fallback), and with reduced motion; run `node tests/run-tests.js`.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site; do not reuse the original three-verb tagline, CTA lines, ring phrases or mini-game names.
- Do not trace the EPIC logo mark; use the text wordmark.
- Do not use real social-network logos; use the four abstract marks with hidden names.
- Do not put a real-looking street address or phone number in the footer (the previous build invented a plausible street in the studio's real city); use the fictional Copy deck values.
- Do not use filled buttons or drop shadows; every button is a 1px ghost pill (radius 30px) or a ring.
- Do not hard-code text colors: every themed element uses `var(--c-foreground)` / `var(--c-background)` (or their `rgba(var(--c-foreground-rgb), α)` variants) so the case palette recolors the whole page; the only fixed colors are the tan wordmark and socials, the menu, the footer and the loader.
- Do not center the case title; it is bottom-left, and the journal list is bottom-right at ≥ 64em.
- Do not show the slogan as static text on load; it assembles from the paragraph while scrolling (unless reduced motion).
- Do not load GSAP, Vimeo, Plyr or any CDN script other than Three.js r128 from cdnjs.
- Do not let the page throw when Three.js or WebGL is missing; show the SVG fallback.
- Do not auto-advance the carousel while the pointer or focus is inside `#work`, or under reduced motion.
- Do not use Playfair Display below weight 900 for titles, CTA words or menu links, and do not use Inter for them.
- Do not uppercase case titles or CTA words.

---

## Acceptance Criteria

### Visual

- [ ] On load at 1440×900, `html` computes `--c-background` `#271A47` and `--c-foreground` `#DBC9FF`; `body` background is `rgb(39, 26, 71)` and text `rgb(219, 201, 255)`.
- [ ] `.case__title` computes to Playfair Display 900, 80px, line-height 80px at 1440 (37.4px ±0.5 at 375), left-aligned, bottom-left of the hero.
- [ ] `.section-label` computes to Inter 400, 10px, line-height 30px, letter-spacing 5px, uppercase.
- [ ] Every `.btn` has `border-radius: 30px`, a 1px `currentColor` border (except `.btn--no-outline`) and a transparent background; no element has a `box-shadow` other than the play-button hover halo.
- [ ] The header wordmark is Playfair Display 900 in `#BC994E`; no SVG copy of the original logo is present.
- [ ] Each `.ring` is 156×156 (large) or 96×96 (small ≥ 48em) and its text group rotates 360° in 30s linear (the shaker's rotates -360° in 5s).
- [ ] `.video` has a 16:9 aspect ratio and `border-radius: 10px`.
- [ ] `#menu` background is `#323336` with primary links in Playfair Display 900 at 50px (1440) colored `#C0AE7F`.
- [ ] The footer background is `#271A47` and its socials are `#BC994E` icons in 32px circles.
- [ ] Only Inter and Playfair Display are requested from Google Fonts, with the exact `<link>` given.

### Structure

- [ ] `main#main` contains, in order: `#work`, `hr.rule`, `#showreel`, `hr.rule`, `#about`, `#contact`; `footer.footer` follows `main`.
- [ ] Exactly one `h1` exists and it is visually hidden.
- [ ] `.blog__links` holds exactly 3 `.blog__item` links, each with a date and a title, each with a 1px top border.
- [ ] `.slogan` contains exactly 3 `.slogan__word` and 3 `.slogan__sep`; `.about__text` contains exactly 3 `.about__key`.
- [ ] The HTML references `../../css/epic/style.css`, `../../js/epic/script.js` and, as the only external script, `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`.
- [ ] No string from the original site appears; every visible string matches the Copy deck.

### Behavior

- [ ] With the pointer outside `#work`, the case changes every 8 seconds; the full swap (out, recolor, in) completes in about 1350ms and the page colors cross-fade over about 1200ms (where `@property` is supported).
- [ ] Clicking the shaker ring advances to the next case immediately; after case 4 comes case 1.
- [ ] Hovering a `.btn` moves its arrow 0.5rem to the right within 150ms; hovering a `.blog__item` brightens it.
- [ ] Scrolling through `#about` keeps the stage pinned for 300vh at ≥ 768px; the paragraph words fly away and fade, then the three verbs line up centered in one line, then the commas and period fade in; scrolling back reverses exactly.
- [ ] The castle renders (Three.js) with towers, keep and roofs, rotates slowly, rotates with scroll and with horizontal drag; with the CDN blocked, the SVG castle shows and no uncaught error appears.
- [ ] Clicking the castle ring fades the header and copy out (250ms), flashes the stage, changes the castle colors, sets `aria-pressed="true"` and swaps the ring text; clicking again restores the header and copy.
- [ ] The menu trigger opens `#menu` instantly; Escape and the close ring close it.
- [ ] The showreel stand-in starts when half of `.video` is visible (unless reduced motion), pauses when it leaves, and its timer advances toward `1:30`.

### Responsive

- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320.
- [ ] At 375px the wrapper side margin is 25px (±1px); at 1440 it is 120px; at 1920 the 1200px wrapper is centered.
- [ ] Below 1024px the blog list sits under the case block; at ≥ 1024px they share one row (70 % / 30 %) aligned to the bottom.
- [ ] Below 768px the header tagline is hidden and the footer is one column; at ≥ 768px the footer has three columns and the menu two.
- [ ] On touch devices the castle canvas lets the page scroll vertically (`touch-action: pan-y`).

### Accessibility

- [ ] The first Tab focuses the skip link; every focusable element shows a 2px outline in the current foreground color.
- [ ] With the menu open, focus stays inside `#menu`; Escape closes it and returns focus to the trigger, whose `aria-expanded` toggles.
- [ ] The language listbox works with ArrowUp/ArrowDown/Enter/Escape and updates `aria-selected`.
- [ ] Hovering or focusing inside `#work` pauses the carousel; with `prefers-reduced-motion: reduce` it never auto-advances.
- [ ] With reduced motion, `#about` is not pinned, the slogan is shown complete, rings do not spin and the castle does not auto-rotate.
- [ ] All text pairings measure ≥ 4.5:1 in every case palette (lowest text pair fg @ 0.7 on `#271A47` = 5.79).

---

## Sources

- Homepage — https://www.epic.net/en/ (opened during the v1 scrape; not re-opened for v2: network blocked)
- Dump — `tools/tmp/epic/playwright/homepage.html`, `homepage.png`, `homepage-fullpage.png`, `computed-styles.json`
- CSS — `css/index-474f7edd__66390765.css` (tokens, stacks, rings), `css/hold-small-16e76c1f__c64d782b.css` (shaker), `css/plyr-673fa1d7__cbfd693b.css`, `Video-f3ad2b79.css`
- JS — `js/index-23ea50f5__3fbef8d0.js`, `js/Homepage-7318c47b__b71e42ad.js`, `js/SplitText-82e4fcea__9c6c1a83.js`, `js/splitTitle-91410398.js`, `js/World-8c2633c2__04af4104.js`, `js/useRaf-13615104__e3dbb6c0.js`, `js/Video-9b33e2dc.js`, `js/icons-a9e7e353__77fc2144.js`, `js/plyr.min-d2156373__df25938a.js`
- Fonts — `/fonts/SangBleuEmpire-Regular-WebS.woff2`, `/fonts/SangBleuEmpire-Black-WebS.woff2`, `/fonts/inter-v11-latin-{regular,600,700}.woff2` (paths from the dump)
- Repository files — `websites/epic/design.md` (v1), `showcase/html|css|js/epic/*` (previous build, read for drift only), `template/design.md`, `tests/run-tests.js`. No screenshot of this site exists in the repository.

---

## Changelog

- 2026-06-20 — Initial draft by design.md-gen (v1), extracted from `tools/tmp/epic/`.
- 2026-12-18 — v2 by design.md-gen v2: rewritten to the build-ready template. Added the full token block with `@property` color registration, four case palettes (three observed, one spec), Google Fonts plan (Playfair Display 900 + Inter), page blueprint with DOM skeleton, component state tables, the case-swap and about-scroll timelines translated to ms/progress, a buildable Three.js r128 castle recipe with SVG fallback, substitution plan, original copy deck and acceptance criteria. Resolved: (1) wrapper margin — v1 said 120px from 1024px, but its own formula `calc(9.615vw - 10.77px)` reaches 120px at 1360px (85em), so 85em is used; (2) About paragraph size 42px/69.3px inferred from the observed slogan offsets; (3) removed the verbatim logo path, the studio's street address, phone number and map link. Drift fixed from the previous build: reproduced tagline and slogan words, real-network social logos, a plausible real-city street address, statically placed slogan.
