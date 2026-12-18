# Lusion — design.md

> A structured design specification of **https://lusion.co**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/lusion/` (gitignored)
> **Build target:** `showcase/html/lusion/index.html`, `showcase/css/lusion/style.css`, `showcase/js/lusion/script.js`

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

Lusion is the homepage of an independent 3D and interactive-web studio, and the page itself is the portfolio piece: a continuously rendered WebGL scene (Three.js r158, custom GLSL, post-processing) sits behind a sparse Astro-generated DOM. The audience is brands and agencies shopping for real-time 3D, so the design spends almost nothing on decoration and everything on scale, motion and a stark monochrome stage. Surfaces flip between white `#FFFFFF` and near-black `#121416` / `#000000`, one electric blue `#1A2FFB` marks interactive emphasis, and a lime `#C1FF00` appears only as a tiny status highlight. A single grotesk (Aeonik) runs from 11.88px mono-like labels up to 144px display lines, with per-character and per-word reveal animation and tiny `+` crosshair ticks as the recurring graphic motif.

**Category:** Marketing / Portfolio (creative studio)
**Primary surface observed:** Homepage (`/`) — preloader, header, hero canvas, featured statement, reel, project list, approach "tunnel", end call-to-action, footer.
**Tone:** Confident, technical, cinematic, quiet chrome around loud type.
**Framework detected (if any):** Astro (`/_astro/about.CNa9RfUh.css`, `/_astro/hoisted.CJiXW_YI.js`) + bundled Three.js r158 + custom Tween engine + framer-motion (ESM).

### Signature traits (must survive any rebuild)

1. A full-viewport WebGL canvas fixed behind the DOM (`#webgl-canvas`, `--z-canvas`) carrying a floating figure-in-a-cage hero and, later, a camera dolly through a block tunnel in `#approach`; the DOM scrolls over it.
2. Strict monochrome stage: `--color-white` `#FFFFFF` light sections and `--color-black` `#000000` / `--color-footer` `#121416` dark sections, switched per section via `data-theme` and mirrored on `<html class="is-white-bg">`.
3. One grotesk for everything (build: Inter Tight 400/500) at extreme scale contrast — `--fs-small` 11.88px labels against `--fs-mega` 144px (10vw) display lines at 1440px, line-height 1.0, tracking `-0.02em`.
4. Per-character (`.char`) and per-word (`.word`) split text that rises out of an `overflow: hidden` line mask with `--ease-expo-out` and a 20–60ms stagger.
5. Pill chrome in the fixed header: charcoal `#2B2E3A` "talk" pill with a leading dot that turns `#1A2FFB` on hover, and a `#E4E6EF` "menu" pill, both radius `--radius-pill`.
6. The `+` crosshair tick (`.cross`, 10 instances observed) used as section corner marks, scroll-indicator ticks and end-section decoration.
7. A rolling-digit "odometer" preloader (`#preloader`, `--z-preloader` 200) on black, counting 000 → 100 before the page is revealed.
8. Flat surfaces: the only shadow in the system is `--shadow-chip` on white inline CTAs; everything else is shadowless.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (a primitive-geometry Three.js r128 scene with a CSS fallback).
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models, audio or code. Those are replaced as described in
  "Assets → Substitution plan for the build". The build plays no audio.

---

## Visual Language

### Color

The original names its custom properties `--color-*` (observed in the Astro CSS); the build keeps those names and adds role aliases.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` → `--color-white` | `#FFFFFF` | Light sections: `#hero`, `#featured`, `#projects` |
| Background (elevated) | `--bg-elevated` → `--color-off-white` | `#F0F1FA` | Newsletter input pill, project thumbnail frame, menu panel |
| Background (subtle) | `--bg-subtle` → `--color-dark-white` | `#E4E6EF` | Menu pill resting fill, card placeholder base |
| Background (dark) | `--bg-dark` → `--color-black` | `#000000` | Dark sections: `#reel`, `#approach`; preloader |
| Background (footer) | `--bg-footer` → `--color-footer` | `#121416` | `#end-section`, `#footer-section`, `#scroll-nav` pill |
| Surface (charcoal) | `--color-grey-blue` | `#2B2E3A` | Talk pill resting background |
| Surface (slate) | `--color-slate` | `#34393F` | Footer status pill, footer hairlines |
| Text (primary, light bg) | `--text-primary` → `--color-black` | `#000000` | All text on white |
| Text (primary, dark bg) | `--text-inverse` → `--color-white` | `#FFFFFF` | All text on black / footer |
| Text (secondary, light bg) | `--text-secondary` | `#5B5E6B` | (spec) body paragraphs and tags on white; derived from `#2B2E3A` lightened |
| Text (muted, dark bg) | `--text-muted` | `#9EA1AE` | (spec) footer labels, captions on `#121416` |
| Accent | `--accent` → `--color-blue` | `#1A2FFB` | Talk-pill hover, active menu link pill, focus ring, CTA dot |
| Accent (hover) | `--accent-hover` → `--color-dark-blue` | `#071BDF` | Hover on blue surfaces |
| Accent (header) | `--header-color` | `#0016EC` | Observed variable; build uses it only for `::selection` background |
| Highlight (lime) | `--color-green` | `#C1FF00` | Status dot + "available" text in footer; never on white |
| Purple | `--color-purple` | `#8832F7` | Observed on detail pages only; build: second point light tint |
| Magenta | `--color-magenta` | `#FF00FF` | Observed for project-detail logo only; build MUST NOT use it |
| Red | `--color-red` | `#FF4C41` | Observed "hot" action; build: sound-on bar tint only |
| Error | `--color-error` | `#E90000` | Newsletter validation message |
| Translucent panel | `--color-off-white-semi` | `rgba(240, 241, 250, 0.7)` | Header background when menu is open |
| Border (light) | `--border` | `rgba(0, 0, 0, 0.12)` | (spec) hairlines on white |
| Border (dark) | `--border-dark` | `rgba(255, 255, 255, 0.14)` | (spec) hairlines on black/footer |

Contradiction resolved: v1's overview called the base "off-white `#F0F1FA` over black", while its token table says white `#FFFFFF` carries the hero and default sections. The table is the more specific evidence, so `#FFFFFF` is the light base and `#F0F1FA` is reserved for elevated fills.

- **Usage ratios** (at 1440×900, whole page): white 45 %, black 25 %, `#121416` 20 %, text 7 %, `#E4E6EF`/`#F0F1FA` 2 %, blue < 1 %, lime < 0.2 %.
- **Pairings** (WCAG contrast, computed):
  - `#000000` on `#FFFFFF` — 21.00
  - `#000000` on `#F0F1FA` — 18.67
  - `#000000` on `#E4E6EF` — 16.86
  - `#5B5E6B` on `#FFFFFF` — 6.45
  - `#FFFFFF` on `#2B2E3A` — 13.51
  - `#FFFFFF` on `#1A2FFB` — 7.39
  - `#FFFFFF` on `#071BDF` — 9.41
  - `#1A2FFB` on `#FFFFFF` — 7.39 (link text, focus ring)
  - `#FFFFFF` on `#000000` — 21.00
  - `#FFFFFF` on `#121416` — 18.46
  - `#F0F1FA` on `#121416` — 16.41
  - `#9EA1AE` on `#121416` — 7.18
  - `#C1FF00` on `#121416` — 15.45
  - `#C1FF00` on `#34393F` — 9.75
  - `#FFFFFF` on `#34393F` — 11.65
  - `#E90000` on `#FFFFFF` — 4.70 (error text, ≥ 4.5 AA)
  - `#FF4C41` on `#FFFFFF` — 3.30 (fails for text; MUST NOT be used as text)
- **Theme switching:** no user dark-mode toggle exists. Each `<section>` carries `data-theme="light"` or `data-theme="dark"`. The JS sets `html.is-white-bg` when the section under the header's vertical midpoint (y = 40px) is light, and removes it when dark. The header and `#scroll-nav` read their colors from that class (see Behavior → Theme inversion). Section backgrounds themselves are static CSS; only the chrome inverts.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Mega display (`#featured h2`, `#end-section h2`) | `var(--font-sans)` | 400 | `var(--fs-mega)` = `clamp(52px, 10vw, 180px)` | 1.0 | `-0.02em` |
| Display (`#reel h2`, `#approach h2`) | `var(--font-sans)` | 400 | `var(--fs-display)` = `clamp(48px, 8vw, 160px)` | 1.0 | `-0.02em` |
| Hero title (`#hero h1`) | `var(--font-sans)` | 400 | `var(--fs-hero)` = `clamp(40px, 5vw, 80px)` (spec) | 1.05 | `-0.02em` |
| Section lead / H3 | `var(--font-sans)` | 400 | `var(--fs-h3)` = `clamp(26px, 2.667vw, 44px)` | 1.1 | `-0.01em` |
| Card title (`.project-item-line-2`) | `var(--font-sans)` | 400 | `var(--fs-card)` = `clamp(24px, 3vw, 52px)` | 1.0 | `-0.01em` |
| Body L | `var(--font-sans)` | 400 | `var(--fs-body-l)` = `clamp(18px, 1.5vw, 24px)` | 1.3 | `0` |
| Body | `var(--font-sans)` | 400 | `var(--fs-body)` = `16px` | 1.4 | `0` |
| Label / button | `var(--font-sans)` | 500 | `var(--fs-tag)` = `clamp(12px, 1vw, 16px)` | 1.1 | `0` |
| Tag (`.project-item-line-1`) | `var(--font-sans)` | 500 | `var(--fs-tag-s)` = `clamp(11px, 0.9vw, 14px)` | 1.4 | `0.04em` |
| Mono small (status, footer meta, scroll label) | `var(--font-mono)` | 500 | `var(--fs-small)` = `clamp(11px, 0.825vw, 13px)` | 1.4 | `0` |
| Preloader digits | `var(--font-mono)` | 400 | `var(--fs-counter)` = `clamp(64px, 9vw, 140px)` (spec) | 1.0 | `-0.04em` |
| Wordmark | `var(--font-sans)` | 500 | `var(--fs-logo)` = `clamp(20px, 1.75vw, 28px)` (spec) | 1.0 | `-0.03em` |

Resolved px values for the fluid sizes (375 / 768 / 1440 px viewport):

| Token | 375 | 768 | 1440 | Observed anchor |
| --- | --- | --- | --- | --- |
| `--fs-mega` | 52 | 76.8 | 144 | "~144px" featured H4 and `10vw` end title |
| `--fs-display` | 48 | 61.44 | 115.2 | `8vw` ≈ 115.2px reel display |
| `--fs-hero` | 40 | 40 | 72 | (spec) hero line must fit columns 4–8 |
| `--fs-h3` | 26 | 26 | 38.4 | 36–38.4px section lead |
| `--fs-card` | 24 | 24 | 43.2 | 43.2px `.project-item-line-2` |
| `--fs-body-l` | 18 | 18 | 21.6 | 20–21.6px input / big paragraph |
| `--fs-body` | 16 | 16 | 16 | 14.4–16px body |
| `--fs-tag` | 12 | 12 | 14.4 | 14.4px chip md |
| `--fs-tag-s` | 11 | 11 | 12.96 | 12.96px `.project-item-line-1` |
| `--fs-small` | 11 | 11 | 11.88 | 11.88px footer mono |
| `--fs-counter` | 64 | 69.12 | 129.6 | (spec) |
| `--fs-logo` | 20 | 20 | 25.2 | (spec) |

Observed note: the original's sizes are multiples of `1vw` at 1440px (14.4, 21.6, 43.2), i.e. it scales type with the viewport. The clamps above reproduce those values at 1440px and floor them for small screens.

- **text-transform:** uppercase on `.project-item-line-1` tags, button labels in the header (`Let's talk`, `Menu`) stay sentence case (spec), mono labels in `#scroll-nav` and the scroll indicator are uppercase. Everything else sentence case.
- **Numerals:** `font-variant-numeric: tabular-nums` on `.preloader-digit`, `#scroll-nav` index and footer clock (spec) so digits do not jitter.
- **text-wrap:** `balance` on every `h1`/`h2`; `pretty` on body paragraphs.
- **Hyphenation:** `hyphens: manual` everywhere; display lines never hyphenate.
- **Split markup (observed):** the hero title is split into 145 `.char` spans; the reel/goal display copy into 108 `.word` spans. Build markup:
  `h1.hero-title > span.line > span.line-inner > span.word > span.char` and `h2[data-split="words"] > span.line > span.line-inner > span.word`.
  `.line` has `overflow: hidden; display: block`. The split is done by JS at runtime from the plain text; without JS the heading renders unsplit and fully visible.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Aeonik (self-hosted, licensed; 400, 400 italic, 500) | Inter Tight | 400, 400 italic, 500 | `"Inter Tight", "Helvetica Neue", Arial, sans-serif` | Neutral neo-grotesk with tight default spacing like Aeonik; similar large x-height (~0.73) and low stroke contrast; holds up at 144px without quirky glyphs |
| IBMPlexMono (self-hosted copy) | IBM Plex Mono | 400, 500 | `"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` | Same family, available on Google Fonts |
| LusionMono (custom studio face, 400) | IBM Plex Mono | 400 (shared) | same as above | Used only for the preloader digits; a fixed-width face is what the odometer needs, and reusing Plex avoids a third request |

Exact `<link>` (the build MUST use this URL, nothing else for fonts):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
```

The original uses `font-display: block`; the build uses `display=swap` (spec) because the preloader already covers the first paint.

### Spacing & radius

- **Base unit:** 4px (observed). Root `font-size` stays `16px` in the build (spec); the original scales `rem` with the viewport.
- **Scale:**
  - `--space-1: 4px`
  - `--space-2: 8px`
  - `--space-3: 12px`
  - `--space-4: 16px`
  - `--space-5: 24px`
  - `--space-6: 32px`
  - `--space-7: 48px`
  - `--space-8: 72px` (observed 4.5rem gap between major sections)
  - `--space-9: 144px` (observed 9rem above huge display headings)
  - `--space-10: 216px` (spec; top padding of `#approach` copy)
- **Page padding (observed variables):**
  - `--base-padding-y: clamp(30px, 4vw, 50px)` → 30 / 30.72 / 50 at 375 / 768 / 1440.
  - `--base-padding-x: max(5vw, 40px)` default (1440 → 72px; 1280 → 64px; 900 → 45px).
  - `≤ 812px`: `--base-padding-x: 25px`; `≤ 400px`: `15px`.
  - Contradiction resolved: v1 also lists `max(6vw, 60px)` "mid-breakpoint", which would *widen* the gutter on smaller screens and is not supported by any other value; it is dropped.
- **Grid gap:** `--grid-gap: 2vw` (desktop, 28.8px at 1440) → `4vw` at `≤ 812px` (observed).
- **Section padding (spec, built from observed steps):** light/dark content sections use `padding: var(--space-9) var(--base-padding-x) var(--space-8)`; at `≤ 812px` `var(--space-8) var(--base-padding-x) var(--space-7)`.
- **Radii:**
  - `--radius-sm: 3px` — crosshair ticks, tag boxes
  - `--radius-md: 10px` — menu panel links' hover pill on mobile, video panel
  - `--radius-lg: 15px` — project thumbnails (`.project-item-main`)
  - `--radius-xl: 18px` — newsletter input pill
  - `--radius-2xl: 20px` — `--global-border-radius` default; menu panel, video overlay frame
  - `--radius-pill: 100px` — header pills, inline CTAs, scroll-nav, status pill (observed range 6.25em–100px; build uses 100px)
  - `--radius-full: 50%` — dots, sound button, play button
- **Shadows:**
  - `--shadow-chip: 0 6px 10px rgba(0, 0, 0, 0.04), 0 2px 4px rgba(0, 0, 0, 0.04)` — only on white inline CTAs (`.inline-cta`) and the menu panel. Observed as `0 6px 10px #0000000A, 0 2px 4px #0000000A`.
  - Everything else: `box-shadow: none`.
- **Borders / hairlines:** `1px solid var(--border)` under footer rows on light; `1px solid var(--border-dark)` between footer columns and above the footer bottom bar; project cards have no border.
- **Z-index layers:**
  - `--z-canvas: 0` — `#webgl-canvas` (position fixed)
  - `--z-content: 1` — `main`, `footer` (position relative)
  - `--z-scroll-nav: 40` — `#scroll-nav`
  - `--z-header: 52` — `#site-header` (observed 52)
  - `--z-menu: 60` — `#menu-panel`
  - `--z-cursor: 70` — `.reel-cursor`
  - `--z-overlay: 100` — `#video-overlay`
  - `--z-transition: 150` — `#transition-overlay`
  - `--z-preloader: 200` — `#preloader` (observed 200)
  - `--z-skip: 300` — `.skip-link`

### Iconography

- **Style:** outline, monochrome, `stroke="currentColor"`, `stroke-width="1.5"`, `stroke-linecap="square"`, `stroke-linejoin="miter"`, `fill="none"`, viewBox `0 0 24 24`. Observed icons are `currentColor`-driven custom SVG.
- **Library:** custom (no Lucide / Phosphor / Heroicons references observed). Standalone files observed: `arrow-down.svg`, `arrow-right.svg`.
- **Sizes:** 16px in inline CTAs and footer links; 20px in header pills; 24px scroll indicator; 20px play triangle inside the 136×88px `.reel-play` pill.
- **Inventory for the build** (all drawn fresh, simple geometry):

| Icon | Class | viewBox | SVG body |
| --- | --- | --- | --- |
| Arrow right | `.icon-arrow-right` | `0 0 24 24` | `<path d="M4 12H20M14 6L20 12L14 18"/>` |
| Arrow down | `.icon-arrow-down` | `0 0 24 24` | `<path d="M12 4V20M6 14L12 20L18 14"/>` |
| Arrow up | `.icon-arrow-up` | `0 0 24 24` | `<path d="M12 20V4M6 10L12 4L18 10"/>` |
| Arrow up-right (external) | `.icon-arrow-ne` | `0 0 24 24` | `<path d="M7 17L17 7M9 7H17V15"/>` |
| Close | `.icon-close` | `0 0 24 24` | `<path d="M5 5L19 19M19 5L5 19"/>` |
| Play | `.icon-play` | `0 0 24 24` | `<path d="M8 5V19L19 12Z" fill="currentColor" stroke="none"/>` |
| Pause | `.icon-pause` | `0 0 24 24` | `<path d="M7 5H10V19H7ZM14 5H17V19H14Z" fill="currentColor" stroke="none"/>` |
| Cross tick | `.cross` | none — CSS only | two pseudo-elements, see Components → Crosshair |

- The studio wordmark is plain text (see Substitution plan). Never draw or trace the original logo.

---

## Design Tokens

```css
:root {
  /* ---------- color: raw palette (observed names) ---------- */
  --color-black: #000000;
  --color-white: #FFFFFF;
  --color-off-white: #F0F1FA;
  --color-off-white-semi: rgba(240, 241, 250, 0.7);
  --color-dark-white: #E4E6EF;
  --color-grey-blue: #2B2E3A;
  --color-slate: #34393F;
  --color-footer: #121416;
  --color-blue: #1A2FFB;
  --color-dark-blue: #071BDF;
  --header-color: #0016EC;
  --color-green: #C1FF00;
  --color-purple: #8832F7;
  --color-magenta: #FF00FF;
  --color-red: #FF4C41;
  --color-error: #E90000;

  /* ---------- color: roles ---------- */
  --bg-base: var(--color-white);
  --bg-elevated: var(--color-off-white);
  --bg-subtle: var(--color-dark-white);
  --bg-dark: var(--color-black);
  --bg-footer: var(--color-footer);
  --text-primary: var(--color-black);
  --text-inverse: var(--color-white);
  --text-secondary: #5B5E6B;
  --text-muted: #9EA1AE;
  --accent: var(--color-blue);
  --accent-hover: var(--color-dark-blue);
  --border: rgba(0, 0, 0, 0.12);
  --border-dark: rgba(255, 255, 255, 0.14);
  --focus-ring: var(--color-blue);

  /* ---------- type ---------- */
  --font-sans: "Inter Tight", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --fs-mega: clamp(52px, 10vw, 180px);
  --fs-display: clamp(48px, 8vw, 160px);
  --fs-hero: clamp(40px, 5vw, 80px);
  --fs-h3: clamp(26px, 2.667vw, 44px);
  --fs-card: clamp(24px, 3vw, 52px);
  --fs-body-l: clamp(18px, 1.5vw, 24px);
  --fs-body: 16px;
  --fs-tag: clamp(12px, 1vw, 16px);
  --fs-tag-s: clamp(11px, 0.9vw, 14px);
  --fs-small: clamp(11px, 0.825vw, 13px);
  --fs-counter: clamp(64px, 9vw, 140px);
  --fs-logo: clamp(20px, 1.75vw, 28px);
  --lh-tight: 1.0;
  --lh-hero: 1.05;
  --lh-snug: 1.1;
  --lh-body-l: 1.3;
  --lh-body: 1.4;
  --track-display: -0.02em;
  --track-h3: -0.01em;
  --track-logo: -0.03em;
  --track-counter: -0.04em;
  --track-tag: 0.04em;

  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 72px;
  --space-9: 144px;
  --space-10: 216px;
  --base-padding-y: clamp(30px, 4vw, 50px);
  --base-padding-x: max(5vw, 40px);
  --grid-gap: 2vw;
  --header-h: calc(var(--base-padding-y) * 2 + 44px);

  /* ---------- radius ---------- */
  --radius-sm: 3px;
  --radius-md: 10px;
  --radius-lg: 15px;
  --radius-xl: 18px;
  --radius-2xl: 20px;
  --radius-pill: 100px;
  --radius-full: 50%;

  /* ---------- shadow / border ---------- */
  --shadow-chip: 0 6px 10px rgba(0, 0, 0, 0.04), 0 2px 4px rgba(0, 0, 0, 0.04);
  --hairline: 1px solid var(--border);
  --hairline-dark: 1px solid var(--border-dark);

  /* ---------- sizes ---------- */
  --pill-h: 44px;
  --pill-h-sm: 36px;
  --dot: 8px;
  --cross: 11px;
  --play-w: 136px;
  --play-h: 88px;
  --close-btn: 48px;
  --sound-btn: 44px;
  --top-btn: 56px;
  --input-h: 56px;
  --cursor: 96px;

  /* ---------- motion ---------- */
  --ease-material: cubic-bezier(0.4, 0, 0.1, 1);
  --ease-power-in: cubic-bezier(0.35, 0, 0, 1);
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-sharp-out: cubic-bezier(0.4, 0.1, 0, 1);
  --ease-accel: cubic-bezier(0.4, 0, 0, 1);
  --ease-linear-lag: cubic-bezier(0.1, 0, 0.1, 1);
  --dur-micro: 200ms;
  --dur-small: 300ms;
  --dur-medium: 400ms;
  --dur-large: 500ms;
  --dur-page: 600ms;
  --dur-reveal: 1000ms;
  --stagger-char: 20ms;
  --stagger-word: 60ms;

  /* ---------- layers ---------- */
  --z-canvas: 0;
  --z-content: 1;
  --z-scroll-nav: 40;
  --z-header: 52;
  --z-menu: 60;
  --z-cursor: 70;
  --z-overlay: 100;
  --z-transition: 150;
  --z-preloader: 200;
  --z-skip: 300;
}

/* Breakpoints (desktop-first, max-width; use literally in @media):
   --bp-lg:    1280px  (max-width: 1280px)
   --bp-md:     812px  (max-width: 812px)
   --bp-sm:     560px  (max-width: 560px)
   --bp-xs:     400px  (max-width: 400px)
   --bp-xxs:    380px  (max-width: 380px)
   ultra-wide:  (min-aspect-ratio: 21/9) and (min-width: 1600px)
*/
```

Overrides inside media queries (only these variables change):

```css
@media (max-width: 812px) {
  :root { --base-padding-x: 25px; --grid-gap: 4vw; }
}
@media (max-width: 400px) {
  :root { --base-padding-x: 15px; }
}
```

---

## Layout & Grid

- **Max content width:** none — full-bleed sections. The 12-column grid lives inside `--base-padding-x` gutters; at 1440 the content lane is 1296px wide.
- **Page gutter:** `--base-padding-x` = 72px at 1440, 64px at 1280, 40px at 800 (`max(5vw, 40px)` floor), 25px at `≤ 812px`, 15px at `≤ 400px`.
- **Grid:** every `.section-inner` is
  `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap);`
  At 1440: column = (1296 − 11 × 28.8) / 12 = 81.6px. At `≤ 812px` the grid stays 12 columns but most children span `1 / -1`.
- **Breakpoints (desktop-first; the build MUST write base styles for desktop and override with `max-width` queries):**

| Name | Query | Observed? |
| --- | --- | --- |
| lg | `@media (max-width: 1280px)` | yes |
| md | `@media (max-width: 812px)` | yes |
| sm | `@media (max-width: 560px)` | yes |
| xs | `@media (max-width: 400px)` | yes |
| xxs | `@media (max-width: 380px)` | yes |
| ultra-wide | `@media (min-aspect-ratio: 21/9) and (min-width: 1600px)` | yes (`min-aspect-ratio: 21/9` observed; width floor is spec) |

- **Vertical rhythm:** display headings get `margin-top: 0` and their section gets `padding-top: var(--space-9)` (144px); gap between a display heading and its paragraph is `var(--space-7)` (48px) (spec); between major sections `var(--space-8)` (72px) bottom padding.

**Page flow (top → bottom):** `#preloader` (fixed, removed after load) → `#site-header` (fixed) → `#menu-panel` (fixed, hidden) → `#webgl-canvas` (fixed, behind) → `main#main`: `#hero` (light, transparent so canvas shows) → `#featured` (light) → `#reel` (dark) → `#projects` (light) → `#approach` (dark, transparent, tall, canvas tunnel) → `#end-section` (footer-dark) → `footer#footer-section` (footer-dark) → `#scroll-nav` (fixed) → `#video-overlay` (fixed, hidden) → `#transition-overlay` (fixed, decorative).

---
## Page Blueprint

Global rules for every section below:

- Every `<section>` has class `section`, a `data-theme` attribute and one direct child `.section-inner` that carries the 12-column grid (`display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gap); padding-inline: var(--base-padding-x);`).
- Light sections: `background: var(--bg-base); color: var(--text-primary)`. Dark sections: `background: var(--bg-dark); color: var(--text-inverse)`. Footer-dark: `background: var(--bg-footer); color: var(--text-inverse)`. Exceptions: `#hero` and `#approach` have `background: transparent` so the fixed canvas shows through.
- `main` and `footer` are `position: relative; z-index: var(--z-content)`.
- All text is left-aligned unless a section below says "centered". Only `#end-section` is centered.

### 0. Preloader (`#preloader`)

- **Purpose:** cover first paint and count to 100 while fonts and the 3D scene initialise.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-preloader); background: var(--bg-dark); color: var(--text-inverse); display: grid; place-items: center;`.
- **Contents:**
  1. `div.preloader-counter` (`aria-hidden="true"`) — three `span.preloader-digit` columns, each `height: 1em; overflow: hidden; display: inline-block; width: 0.62em;` containing `span.preloader-strip` (a vertical stack of ten `<span>` digits 0–9, each `display: block; height: 1em; line-height: 1`). Type: `--font-mono` 400, `--fs-counter`, tracking `--track-counter`, tabular nums. Followed by `span.preloader-percent` "%" at `0.4em`, vertical-align top, `--text-muted`.
  2. `p.preloader-label` — mono small, uppercase, `--text-muted`, `margin-top: var(--space-5)`, copy `preloader.label`.
  3. Four `span.cross` at `top/left/right/bottom: var(--space-6)` corners.
  4. `p.visually-hidden[role="status"]` copy `preloader.sr` — announces "Loading" once.
- **Decoration:** none other than the crosses.
- **Motion:** `preloader-count` (JS) then `preloader-exit` (JS) — see JS-driven animations.
- **Responsive:** identical at all sizes; counter shrinks via clamp.

### 1. Header (`#site-header`)

- **Purpose:** persistent wordmark + talk / menu / sound / labs controls.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-header); padding: var(--base-padding-y) var(--base-padding-x); display: flex; align-items: center; justify-content: space-between; pointer-events: none;` Every direct interactive child gets `pointer-events: auto`. No background by default; `#header-background` (absolute, inset 0) fades to `--color-off-white-semi` with `backdrop-filter: blur(12px)` only while the menu is open.
- **Contents (left → right):**
  1. `a#header-logo.wordmark` → `href="#hero"`, `aria-label` copy `header.logo_label`; text copy `header.logo`; `--font-sans` 500, `--fs-logo`, tracking `--track-logo`, line-height 1. Color: `var(--text-primary)` when `html.is-white-bg`, else `var(--text-inverse)`; `transition: color var(--dur-medium) var(--ease-material)`.
  2. `div#header-right` — `display: flex; align-items: center; gap: var(--space-2);`
     - `a.header-talk.pill.pill--dark` → `href="#footer-section"`; children `span.pill-dot` + `span.pill-label` (copy `header.talk`).
     - `button#header-menu-btn.pill.pill--light` → `aria-expanded="false" aria-controls="menu-panel"`; `span.pill-label` copy `header.menu` / `header.close`; plus `span.menu-icon` (two 12×1.5px bars, 4px apart, that rotate into an ×).
     - `button#header-sound-btn.sound-btn` → `aria-pressed="false"`, `aria-label` copy `header.sound_label`; four `span.sound-bar`.
     - `a.header-labs` → `href="#"`, text copy `header.labs` + `.icon-arrow-ne` 14px; `--fs-tag` 500; color follows the theme like the wordmark.
- **Grid placement:** flex, not grid. Height resolves to `--header-h` (44px pill + 2 × padding-y = 104px at 375, 144px at 1440).
- **Decoration:** none.
- **Motion:** `header-intro` (pills slide down 16px + fade, after preloader); theme color crossfade 400ms.
- **Responsive:** `≤ 560px`: pills `height: var(--pill-h-sm)`, `padding-inline: var(--space-4)`, `.header-labs` `display: none`. `≤ 380px`: `#header-sound-btn` `display: none`.

### 2. Menu panel (`#menu-panel`)

- **Purpose:** primary navigation (observed `#header-menu-links`).
- **Box:** `nav#menu-panel[aria-label]` (copy `menu.label`), `position: fixed; top: calc(var(--header-h) - var(--space-2)); right: var(--base-padding-x); width: 360px; z-index: var(--z-menu); background: var(--bg-elevated); color: var(--text-primary); border-radius: var(--radius-2xl); padding: var(--space-3); box-shadow: var(--shadow-chip);` Closed: `visibility: hidden; opacity: 0; transform: translateY(-12px);` Open (`.is-open`): `visibility: visible; opacity: 1; transform: none;`.
- **Contents:**
  1. `ul#header-menu-links` — five `li > a.menu-link` (copy `menu.home`, `menu.about`, `menu.work`, `menu.labs`, `menu.contact`), hrefs `#hero`, `#featured`, `#projects`, `#`, `#footer-section`. Each link: `display: flex; justify-content: space-between; align-items: center; position: relative; overflow: hidden; border-radius: var(--radius-pill); padding: 16px 26px; font: 400 26px/1 var(--font-sans); letter-spacing: var(--track-h3);` with a trailing `.icon-arrow-right` 20px that is `opacity: 0` until hover/current.
  2. `div.menu-foot` — `margin-top: var(--space-3); padding: var(--space-4) 26px; border-top: var(--hairline); display: flex; justify-content: space-between;` holding mono small label copy `menu.foot_label` (`--text-secondary`) and `a` copy `menu.foot_email`.
- **Motion:** `menu-open` / `menu-close` (CSS transitions) and link stagger 40ms.
- **Responsive:** `≤ 560px`: `left: 15px; right: 15px; width: auto;` link font 22px, padding `14px 20px`.

### 3. Hero (`#hero`)

- **Purpose:** first impression — the 3D figure-in-a-cage plus a short positioning line.
- **Box:** `data-theme="light"`; `height: 100svh; min-height: 640px; background: transparent; position: relative; overflow: hidden;` `.section-inner` is `height: 100%; padding-top: var(--header-h); padding-bottom: 140px; align-content: end;` (spec).
- **Grid placement:**

| Child | > 1280 | ≤ 1280 | ≤ 812 |
| --- | --- | --- | --- |
| `h1.hero-title` | `4 / span 5` (observed) | `3 / span 7` | `1 / -1` |
| `p.hero-sub` | `10 / span 3`, `align-self: end` | `10 / span 3` | `1 / -1`, row 2, `margin-top: var(--space-5)` |

- **Contents:**
  1. `h1.hero-title[data-split="chars"]` — role Hero title, `--text-primary`, left-aligned, `text-wrap: balance`, max 3 lines at 1440; copy `hero.title` (38 chars). Split into lines → words → chars.
  2. `p.hero-sub` — role Body, `--text-secondary`, max-width 30ch; copy `hero.sub`.
  3. `div.hero-scroll` — `position: absolute; left: 50%; bottom: var(--space-6); transform: translateX(-50%); display: flex; align-items: center; gap: var(--space-4);` children: `span.cross`, `span.hero-scroll-label` (mono small, uppercase, `--text-primary`, copy `hero.scroll`), `span.hero-scroll-arrow` (`.icon-arrow-down` 16px inside a 24×24 box with `overflow: hidden`), `span.cross`.
  4. Four `span.cross.cross--corner` at `top: calc(var(--header-h) + var(--space-5))` / `bottom: var(--space-6)` and `left/right: var(--base-padding-x)`.
- **Decoration:** none in DOM; the 3D scene supplies everything. Fallback without WebGL: `#hero` gets the "hero fallback" recipe from Substitution plan.
- **Motion:** `char-reveal` on `h1` after preloader exit (+200ms); `fade-up` on `.hero-sub` (+600ms); `arrow-animation` loops on `.hero-scroll-arrow svg` (1600ms, infinite); scene `hero-idle`, `hero-parallax`, `hero-exit`.
- **Responsive:** `≤ 812px`: `padding-bottom: 120px`; `≤ 560px`: `.hero-sub` stays visible with `max-width: none`, and `.cross--corner` is hidden. At 320px the title (40px) wraps to ≤ 5 lines and MUST NOT overflow.

### 4. Featured statement (`#featured`)

- **Purpose:** a two-line mega statement and the studio's short pitch.
- **Box:** `data-theme="light"`; `background: var(--bg-base); padding-block: var(--space-9) var(--space-8);`
- **Grid placement:**

| Child | > 812 | ≤ 812 |
| --- | --- | --- |
| `span.section-index` | `1 / span 3`, row 1 | `1 / -1`, row 1 |
| `h2.featured-title` | `1 / -1`, row 2 | `1 / -1`, row 2 |
| `p.featured-body` | `7 / span 5`, row 3 | `1 / -1`, row 3 |
| `a.inline-cta` | `7 / span 6`, row 4, `justify-self: start` | `1 / -1`, row 4 |

- **Contents:**
  1. `span.section-index` — mono small uppercase `--text-secondary`, copy `featured.index`, `margin-bottom: var(--space-6)`, preceded by a `span.cross` with `margin-right: var(--space-2)`.
  2. `h2.featured-title[data-split="words"]` — role Mega display, two explicit `span.line` children (copy `featured.line1`, `featured.line2`). Line 2 has `padding-left: 25%` (spec; indents to column 4). Left-aligned.
  3. `p.featured-body` — role Body L, `--text-secondary`, `margin-top: var(--space-7)`, max-width 34ch, copy `featured.body`.
  4. `a.inline-cta` (Inline CTA component) → `href="#approach"`, copy `featured.cta`, `margin-top: var(--space-6)`.
- **Decoration:** none.
- **Motion:** `word-reveal` on the h2 (IO threshold 0.2), `fade-up` on body and CTA (+200ms, +300ms).
- **Responsive:** `≤ 812px`: line-2 `padding-left: 0`; body max-width none.

### 5. Reel (`#reel`)

- **Purpose:** showreel teaser — display headline + a clickable 16:9 media panel.
- **Box:** `data-theme="dark"`; `background: var(--bg-dark); color: var(--text-inverse); padding-block: var(--space-9) var(--space-8);`
- **Grid placement:**

| Child | > 1280 | ≤ 1280 | ≤ 812 |
| --- | --- | --- | --- |
| `h2.reel-title` | `1 / span 5`, `align-self: end` | `1 / span 5` | `1 / -1` |
| `button.reel-media` | `6 / span 7` | `6 / span 7` | `1 / -1`, `margin-top: var(--space-6)` |
| `div.reel-caption` | `6 / span 7`, row 2 | `6 / span 7` | `1 / -1` |

- **Contents:**
  1. `h2.reel-title[data-split="words"]` — role Display, three lines (`span.line` × 3, copy `reel.line1..3`), white, left-aligned.
  2. `button.reel-media` (`aria-haspopup="dialog"`, `aria-controls="video-overlay"`, `aria-label` copy `reel.open_label`) — `position: relative; aspect-ratio: 16 / 9; width: 100%; border-radius: var(--radius-2xl); overflow: hidden; background: <reel poster recipe>; cursor: none` on fine pointers. Children:
     - `canvas.reel-canvas` (absolute inset 0, `aria-hidden`) — animated poster (Behavior → Reel poster).
     - `span.reel-play.pill` — centered (`position: absolute; inset: 0; margin: auto; width: var(--play-w); height: var(--play-h);`), `background: var(--color-white); color: var(--text-primary); border-radius: var(--radius-pill); display: flex; align-items: center; justify-content: center; gap: var(--space-2);` with `.icon-play` 20px + label copy `reel.play` (Label role).
  3. `div.reel-caption` — `display: flex; justify-content: space-between; margin-top: var(--space-4);` mono small uppercase `--text-muted`: left copy `reel.caption_left`, right copy `reel.caption_right`.
  4. `div.reel-cursor` (child of `#reel`, `aria-hidden`) — Custom cursor component, hidden until pointer enters `.reel-media`.
- **Decoration:** two `span.cross` at the media panel's top-left and bottom-right outer corners (offset −16px).
- **Motion:** `word-reveal` on h2; `media-in` (clip-path inset 12% → 0, 1000ms `--ease-expo-out`) on `.reel-media` when 20 % visible; `reel-cursor-follow`.
- **Responsive:** `≤ 812px`: cursor disabled, `.reel-play` always visible; `≤ 560px`: `.reel-play` 112×72px.

### 6. Projects (`#projects`)

- **Purpose:** featured work list — six cards in a staggered two-column grid.
- **Box:** `data-theme="light"`; `background: var(--bg-base); padding-block: var(--space-9) var(--space-8);`
- **Grid placement:**

| Child | > 812 | ≤ 812 |
| --- | --- | --- |
| `h2.projects-title` | `1 / span 6` | `1 / -1` |
| `a.inline-cta` (see all) | `10 / span 3`, `justify-self: end`, `align-self: end` | `1 / -1`, row 3 (after list), `justify-self: start`, `margin-top: var(--space-7)` |
| `ul.project-list` | `1 / -1`, row 2, `margin-top: var(--space-8)` | `1 / -1`, row 2, `margin-top: var(--space-7)` |

- **Contents:**
  1. `h2.projects-title` — role Section lead / H3, copy `projects.title`, preceded on its own line by `span.section-index` copy `projects.index` (same style as featured).
  2. `a.inline-cta` → `href="#"`, copy `projects.cta`.
  3. `ul.project-list` — `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--grid-gap); row-gap: var(--space-8); list-style: none;` Items 2, 4, 6 (`li:nth-child(even)`) get `margin-top: var(--space-9)` (spec stagger). Each `li > a.project-item` is the Project card component, copy `projects.items[0..5]`, image recipe `card-1` … `card-6`.
- **Decoration:** none.
- **Motion:** `card-in` (translateY 60px → 0 + opacity, 1000ms `--ease-expo-out`) per card when 15 % visible; image `scale(1.12) → scale(1)` over 1400ms in the same trigger; hover per component.
- **Responsive:** `≤ 812px`: one column, stagger margin removed, `row-gap: var(--space-7)`.

### 7. Approach tunnel (`#approach`)

- **Purpose:** the scroll-driven camera dolly through a block tunnel, with the approach statement pinned on top.
- **Box:** `data-theme="dark"`; `height: 300svh` (spec — the original consumes ≈ 42 viewports, the sample compresses it); `background: transparent; color: var(--text-inverse); position: relative;` Child `div.approach-sticky` is `position: sticky; top: 0; height: 100svh; overflow: hidden;` and contains the `.section-inner` grid with `height: 100%; padding-top: var(--header-h); padding-bottom: var(--space-8); align-content: space-between;`.
- **Grid placement:**

| Child | > 1280 | ≤ 1280 | ≤ 812 |
| --- | --- | --- | --- |
| `span.section-index` | `1 / span 4`, row 1 | same | `1 / -1` |
| `h2.approach-title` | `1 / span 10`, row 2 | `1 / -1` | `1 / -1` |
| `p.approach-body` | `8 / span 4`, row 3 | `7 / span 6` | `1 / -1` |
| `div.approach-progress` | `1 / span 3`, row 3, `align-self: end` | same | hidden |

- **Contents:**
  1. `span.section-index` — copy `approach.index`, mono small uppercase, `--text-muted`.
  2. `h2.approach-title[data-split="words"]` — role Display, white, left-aligned, copy `approach.title` (3 lines at 1440).
  3. `p.approach-body` — role Body L, `--text-muted`, copy `approach.body`.
  4. `div.approach-progress` — 160px × 1px track `background: var(--border-dark)` with child `span.approach-progress-fill` `background: var(--color-white); transform-origin: left; transform: scaleX(var(--p, 0));` and a mono small label copy `approach.progress` above it.
  5. Two `div.approach-panel` (`aria-hidden`) — `position: absolute; width: 22vw; aspect-ratio: 3 / 2; border-radius: var(--radius-lg);` panel A `left: 8%; top: 24%;` recipe `panel-a`; panel B `right: 6%; bottom: 20%;` recipe `panel-b`. They translate on Y with progress (`panel-drift`).
  6. Four `span.cross.cross--corner` inside `.approach-sticky`.
- **Decoration:** the canvas tunnel (scene phase `tunnel`).
- **Motion:** `word-reveal` on h2 when `.approach-sticky` first pins; `tunnel-dolly` bound to section progress 0 → 1; `panel-drift`; title `opacity` 1 → 0 between progress 0.85 and 1.
- **Responsive:** `≤ 812px`: `height: 200svh`; panels `width: 40vw`, panel B hidden `≤ 560px`. Reduced motion or no WebGL: `height: auto; min-height: 100svh;` sticky removed, CSS tunnel fallback, panels static.

### 8. End call-to-action (`#end-section`)

- **Purpose:** closing question + contact CTA.
- **Box:** `data-theme="dark"` (footer-dark); `background: var(--bg-footer); color: var(--text-inverse); min-height: 100svh; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: var(--space-9) var(--base-padding-x);`
- **Contents:**
  1. `h2.end-title[data-split="words"]` — role Mega display, centered, `max-width: 11ch`, copy `end.title` (2–3 lines).
  2. `a.inline-cta` → `href="#footer-section"`, copy `end.cta`, `margin-top: var(--space-7)`.
  3. `button.back-to-top` → `position: absolute; bottom: var(--space-6); left: 50%; transform: translateX(-50%);` circle `var(--top-btn)`, `border: var(--hairline-dark); border-radius: var(--radius-full); color: var(--text-inverse);` with `.icon-arrow-up` 20px, `aria-label` copy `end.top_label`.
- **Decoration (spec, from observed "crosshatch decoration lines"):** two `span.end-rule` hairlines (`position: absolute; left: 0; right: 0; height: 1px; background: var(--border-dark);`) at `top: 25%` and `top: 75%`; a `span.cross` at each rule's intersection with `left: var(--base-padding-x)` and `right: var(--base-padding-x)` (4 crosses, centred on the line).
- **Motion:** `word-reveal` on h2 (threshold 0.3), rules `scaleX(0) → 1` from the centre (1200ms `--ease-expo-out`), `fade-up` on CTA (+300ms).
- **Responsive:** `≤ 812px`: `min-height: 80svh`; `≤ 560px` `max-width: none` on the title.

### 9. Footer (`#footer-section`)

- **Purpose:** newsletter, contact routes, studio status, socials, legal line.
- **Box:** `footer#footer-section[data-theme="dark"]`; `background: var(--bg-footer); color: var(--text-inverse); border-top: var(--hairline-dark); padding: var(--space-8) var(--base-padding-x) var(--space-6);` Inner `.footer-grid` is the 12-col grid.
- **Grid placement:**

| Child | > 1280 | ≤ 1280 | ≤ 812 |
| --- | --- | --- | --- |
| `.footer-news` | `1 / span 4` | `1 / span 6` | `1 / -1` |
| `.footer-contact` | `6 / span 3` | `8 / span 5` | `1 / -1` |
| `.footer-studio` | `10 / span 3` | `8 / span 5`, row 2 | `1 / -1` |
| `.footer-bottom` | `1 / -1`, last row | same | same |

  `row-gap: var(--space-7)` at all sizes.
- **Contents:**
  1. `.footer-news`: `h2.footer-news-title` role Section lead / H3, copy `footer.news_title`; `p` role Body `--text-muted` copy `footer.news_body`, `margin-top: var(--space-3)`; `form.newsletter` (Newsletter component) `margin-top: var(--space-5)`.
  2. `.footer-contact`: two `div.footer-block`, each `span.footer-label` (mono small uppercase `--text-muted`) + `a.footer-link` (Body L, white, underline on hover). Copy `footer.contact_label1` / `footer.contact_email1`, `footer.contact_label2` / `footer.contact_email2`. Blocks separated by `var(--space-6)`.
  3. `.footer-studio`: `span.footer-label` copy `footer.studio_label`; `address.footer-address` (Body, `--text-muted`, `font-style: normal`) copy `footer.address1`, `footer.address2`; `span.status-pill` (Status pill component) copy `footer.status`, `margin-top: var(--space-5)`.
  4. `.footer-bottom`: `display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-4); padding-top: var(--space-5); border-top: var(--hairline-dark); margin-top: var(--space-8);` left `p.footer-legal` mono small `--text-muted` copy `footer.legal`; right `ul.footer-social` (`display: flex; gap: var(--space-5);`) of three `a` (Label role, white, trailing `.icon-arrow-ne` 14px) copy `footer.social1..3`, hrefs `#`.
- **Decoration:** `span.cross` at the top-left and top-right of `.footer-grid` (`top: -6px` over the border).
- **Motion:** `fade-up` on each column (stagger 80ms) when 10 % visible.
- **Responsive:** `≤ 560px`: `.footer-bottom` stacks (`flex-direction: column; align-items: flex-start`).

### 10. Scroll nav (`#scroll-nav`)

- **Purpose:** observed right-edge "next section" helper; tells the reader where they are and jumps forward.
- **Box:** `button#scroll-nav` `position: fixed; right: var(--base-padding-x); bottom: var(--space-5); z-index: var(--z-scroll-nav); height: var(--pill-h-sm); padding: 0 var(--space-4); display: inline-flex; align-items: center; gap: var(--space-3); background: var(--bg-footer); color: var(--text-inverse); border-radius: var(--radius-pill); font: 500 var(--fs-small)/1 var(--font-mono); text-transform: uppercase;`
- **Contents:** `span.cross` (white), `span.scroll-nav-index` ("02 / 07", tabular), `span.scroll-nav-sep` ("—"), `span.scroll-nav-label` (next section name from `data-nav-label`), `.icon-arrow-down` 14px.
- **Motion:** label text swap = `text-roll` (old label `translateY(0 → -100%)`, new `100% → 0`, 400ms `--ease-material`); hidden (`opacity: 0; transform: translateY(8px)`) during preloader, on `#end-section` and on the footer.
- **Responsive:** `≤ 812px`: `display: none`.

### 11. Overlays (`#video-overlay`, `#transition-overlay`, `.skip-link`)

- `#video-overlay` — see Components → Video overlay. Fixed, hidden by default (`hidden` attribute), `role="dialog" aria-modal="true" aria-labelledby="video-overlay-title"`.
- `#transition-overlay` — `position: fixed; inset: 0; z-index: var(--z-transition); background: var(--color-black); opacity: 0; pointer-events: none; transition: opacity var(--dur-large) var(--ease-power-in);` `.is-active` → `opacity: 1`.
- `.skip-link` — first focusable element; see Accessibility.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#main"></a>
  <div id="preloader">
    <div class="preloader-counter" aria-hidden="true">
      <span class="preloader-digit"><span class="preloader-strip"><span></span>×10</span></span> ×3
      <span class="preloader-percent"></span>
    </div>
    <p class="preloader-label"></p>
    <p class="visually-hidden" role="status"></p>
    <span class="cross cross--tl"></span><span class="cross cross--tr"></span>
    <span class="cross cross--bl"></span><span class="cross cross--br"></span>
  </div>
  <canvas id="webgl-canvas" aria-hidden="true"></canvas>
  <header id="site-header">
    <div id="header-background"></div>
    <a id="header-logo" class="wordmark" href="#hero"></a>
    <div id="header-right">
      <a class="header-talk pill pill--dark" href="#footer-section"><span class="pill-dot"></span><span class="pill-label"></span></a>
      <button id="header-menu-btn" class="pill pill--light" aria-expanded="false" aria-controls="menu-panel"><span class="pill-label"></span><span class="menu-icon"></span></button>
      <button id="header-sound-btn" class="sound-btn" aria-pressed="false"><span class="sound-bar"></span>×4</button>
      <a class="header-labs" href="#"><svg class="icon-arrow-ne"></svg></a>
    </div>
  </header>
  <nav id="menu-panel" aria-label="">
    <ul id="header-menu-links"><li><a class="menu-link" href="#hero"><span class="menu-link-label"></span><svg class="icon-arrow-right"></svg></a></li> ×5</ul>
    <div class="menu-foot"><span></span><a href="mailto:hello@studio.example"></a></div>
  </nav>
  <main id="main">
    <section id="hero" class="section" data-theme="light" data-nav-label="">
      <div class="section-inner">
        <h1 class="hero-title" data-split="chars"></h1>
        <p class="hero-sub"></p>
      </div>
      <div class="hero-scroll"><span class="cross"></span><span class="hero-scroll-label"></span><span class="hero-scroll-arrow"><svg class="icon-arrow-down"></svg></span><span class="cross"></span></div>
      <span class="cross cross--corner"></span> ×4
    </section>
    <section id="featured" class="section" data-theme="light" data-nav-label="">
      <div class="section-inner">
        <span class="section-index"><span class="cross"></span></span>
        <h2 class="featured-title" data-split="words"><span class="line"></span><span class="line"></span></h2>
        <p class="featured-body"></p>
        <a class="inline-cta" href="#approach"><span class="inline-cta-dot"></span><span class="inline-cta-label"></span><span class="inline-cta-icon"><svg class="icon-arrow-right"></svg><svg class="icon-arrow-right"></svg></span></a>
      </div>
    </section>
    <section id="reel" class="section" data-theme="dark" data-nav-label="">
      <div class="section-inner">
        <h2 class="reel-title" data-split="words"><span class="line"></span>×3</h2>
        <button class="reel-media" aria-haspopup="dialog" aria-controls="video-overlay">
          <canvas class="reel-canvas" aria-hidden="true"></canvas>
          <span class="reel-play pill"><svg class="icon-play"></svg><span></span></span>
        </button>
        <div class="reel-caption"><span></span><span></span></div>
      </div>
      <div class="reel-cursor" aria-hidden="true"><span class="reel-cursor-label"></span></div>
    </section>
    <section id="projects" class="section" data-theme="light" data-nav-label="">
      <div class="section-inner">
        <div class="projects-head"><span class="section-index"></span><h2 class="projects-title"></h2></div>
        <a class="inline-cta" href="#"></a>
        <ul class="project-list">
          <li><a class="project-item" href="#">
            <div class="project-item-main"><div class="project-item-image card-1"></div></div>
            <p class="project-item-line-1"></p>
            <h3 class="project-item-line-2"><span></span><svg class="project-item-line-2-icon icon-arrow-right"></svg></h3>
          </a></li> ×6
        </ul>
      </div>
    </section>
    <section id="approach" class="section" data-theme="dark" data-nav-label="">
      <div class="approach-sticky">
        <div class="section-inner">
          <span class="section-index"></span>
          <h2 class="approach-title" data-split="words"></h2>
          <div class="approach-progress"><span class="approach-progress-label"></span><span class="approach-progress-track"><span class="approach-progress-fill"></span></span></div>
          <p class="approach-body"></p>
        </div>
        <div class="approach-panel approach-panel--a" aria-hidden="true"></div>
        <div class="approach-panel approach-panel--b" aria-hidden="true"></div>
        <span class="cross cross--corner"></span> ×4
      </div>
    </section>
    <section id="end-section" class="section" data-theme="dark" data-nav-label="">
      <span class="end-rule end-rule--top"></span><span class="end-rule end-rule--bottom"></span>
      <span class="cross"></span> ×4
      <h2 class="end-title" data-split="words"></h2>
      <a class="inline-cta" href="#footer-section"></a>
      <button class="back-to-top"><svg class="icon-arrow-up"></svg></button>
    </section>
  </main>
  <footer id="footer-section" data-theme="dark">
    <div class="footer-grid">
      <div class="footer-news"><h2 class="footer-news-title"></h2><p></p>
        <form class="newsletter" novalidate>
          <label class="visually-hidden" for="newsletter-email"></label>
          <input id="newsletter-email" type="email" name="email" autocomplete="email" required>
          <button type="submit" class="newsletter-submit"><svg class="icon-arrow-right"></svg></button>
          <p class="newsletter-msg" aria-live="polite"></p>
        </form>
      </div>
      <div class="footer-contact"><div class="footer-block"><span class="footer-label"></span><a class="footer-link"></a></div>×2</div>
      <div class="footer-studio"><span class="footer-label"></span><address class="footer-address"></address><span class="status-pill"><span class="status-dot"></span><span class="status-text"></span></span></div>
      <div class="footer-bottom"><p class="footer-legal"></p><ul class="footer-social"><li><a href="#"></a></li>×3</ul></div>
    </div>
  </footer>
  <button id="scroll-nav"><span class="cross"></span><span class="scroll-nav-index"></span><span class="scroll-nav-sep"></span><span class="scroll-nav-label"></span><svg class="icon-arrow-down"></svg></button>
  <div id="video-overlay" role="dialog" aria-modal="true" aria-labelledby="video-overlay-title" hidden>
    <h2 id="video-overlay-title" class="visually-hidden"></h2>
    <div class="video-frame"><canvas class="video-canvas" aria-hidden="true"></canvas></div>
    <div class="video-controls">
      <button class="video-play" aria-pressed="true"></button>
      <div class="video-progress"><span class="video-progress-fill"></span></div>
      <span class="video-time"></span>
      <button class="video-mute" aria-pressed="false"></button>
    </div>
    <button class="video-close"><svg class="icon-close"></svg></button>
  </div>
  <div id="transition-overlay" aria-hidden="true"></div>
</body>
```

`×N` means "repeat this element N times"; it is not markup.

---

## Components

### Pill button (`.pill`, `.pill--dark`, `.pill--light`)

- **Anatomy:** `<a|button class="pill pill--dark">` → optional `span.pill-dot` (8×8px circle) → `span.pill-label`. Inside the label the text is doubled for the text-roll: `span.pill-label > span.roll > span.roll-a + span.roll-b` (both the same text; `.roll` has `display: inline-block; height: 1.1em; overflow: hidden;` and its children are `display: block`).
- **Sizes:** `height: var(--pill-h)` (44px), `padding: 0 var(--space-5)` (0 24px), `gap: var(--space-2)`, `border-radius: var(--radius-pill)`, label role Label / button (500, `--fs-tag`). `≤ 560px`: `height: var(--pill-h-sm)`, `padding: 0 var(--space-4)`.
- **Tokens:** dark — bg `--color-grey-blue`, text `--color-white`, dot `--color-white`; light — bg `--color-dark-white`, text `--color-black`.
- **States (`.pill--dark`):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#2B2E3A` | `#FFFFFF` | none | none | `background-color var(--dur-medium) var(--ease-material), color var(--dur-medium) var(--ease-material)` |
| Hover | `#1A2FFB` | `#FFFFFF` | none | dot `scale(1.15)`; label roll `translateY(-100%)` | dot `transform var(--dur-small) var(--ease-material) 100ms`; roll `transform var(--dur-medium) var(--ease-material)` |
| Focus-visible | `#2B2E3A` | `#FFFFFF` | `outline: 2px solid var(--focus-ring); outline-offset: 3px` | none | — |
| Active / pressed | `#071BDF` | `#FFFFFF` | none | `scale(0.97)` | `transform var(--dur-micro) var(--ease-material)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

- **States (`.pill--light`):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#E4E6EF` | `#000000` | none | none | `background-color var(--dur-medium) var(--ease-material)` |
| Hover | `#FFFFFF` | `#000000` | none | label roll `translateY(-100%)` | as dark |
| Focus-visible | `#E4E6EF` | `#000000` | `outline: 2px solid var(--focus-ring); outline-offset: 3px` | none | — |
| Active / pressed | `#F0F1FA` | `#000000` | none | `scale(0.97)` | `transform var(--dur-micro) var(--ease-material)` |
| Disabled / current (`aria-expanded="true"`) | `#000000` | `#FFFFFF` | none | `.menu-icon` bars rotate ±45° into × | `var(--dur-medium) var(--ease-material)` |

```html
<a class="header-talk pill pill--dark" href="#footer-section">
  <span class="pill-dot" aria-hidden="true"></span>
  <span class="pill-label"><span class="roll"><span class="roll-a">Start a chat</span><span class="roll-b" aria-hidden="true">Start a chat</span></span></span>
</a>
```

### Inline CTA (`.inline-cta`)

- **Anatomy (observed):** `a.inline-cta` → `span.inline-cta-dot` (6×6px black circle) → `span.inline-cta-label` → `span.inline-cta-icon` (16×16px box, `overflow: hidden`, containing two `.icon-arrow-right` stacked horizontally for the arrow roll).
- **Sizes:** observed padding `14.4px 21.6px 14.4px 23.4px` → build `padding: 14px 22px 14px 23px`; `gap: var(--space-3)`; `border-radius: var(--radius-pill)`; `display: inline-flex; align-items: center;` label role Label / button.
- **Tokens:** bg `--color-white`, text `--color-black`, shadow `--shadow-chip`. On dark sections the same white pill is used (it reads as a chip on black).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#FFFFFF` | `#000000` | none; `box-shadow: var(--shadow-chip)` | none | `background-color var(--dur-medium) var(--ease-material)` |
| Hover | `#FFFFFF` | `#000000`; icon color `#1A2FFB` | same shadow | icon arrows `translateX(0 → 100%)` (first exits right, second enters from left); dot `scale(1.4)` and `#1A2FFB` | `color var(--dur-large)` (observed 0.5s), `transform var(--dur-medium) var(--ease-material)` |
| Focus-visible | `#FFFFFF` | `#000000` | `outline: 2px solid var(--focus-ring); outline-offset: 3px` | none | — |
| Active / pressed | `#F0F1FA` | `#000000` | shadow removed | `scale(0.97)` | `var(--dur-micro)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

Light-section variant on `#FFFFFF` backgrounds: the chip still shows its shadow; on `#featured` and `#projects` add `border: var(--hairline)` (spec) so the white chip is visible against white.

### Menu link (`.menu-link`)

- **Anatomy:** `a.menu-link` (`position: relative; overflow: hidden; isolation: isolate;`) → `::before` background pill (`position: absolute; inset: 0; border-radius: var(--radius-pill); background: var(--accent); transform: scale(0); z-index: -1; transition: transform var(--dur-medium) var(--ease-material);`) → `span.menu-link-label` → `.icon-arrow-right` 20px.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `#000000` | none | `::before scale(0)`; icon `opacity: 0; translateX(-8px)` | `color var(--dur-medium) var(--ease-material)` |
| Hover | `::before` `#1A2FFB` | `#FFFFFF` | none | `::before scale(1)`; icon `opacity: 1; translateX(0)` | `transform var(--dur-medium) var(--ease-material)` |
| Focus-visible | as hover | `#FFFFFF` | `outline: 2px solid var(--color-black); outline-offset: 2px` | as hover | — |
| Active / pressed | `::before` `#071BDF` | `#FFFFFF` | none | none | `var(--dur-micro)` |
| Current (`aria-current="true"`) | `::before` `#E4E6EF`, `scale(1)` | `#000000` | none | icon visible | — |

### Project card (`.project-item`)

- **Anatomy (observed class names):** `a.project-item` → `div.project-item-main` (frame) → `div.project-item-image` (gradient art, absolute inset 0) → `p.project-item-line-1` (tags) → `h3.project-item-line-2` (`span` title + `svg.project-item-line-2-icon`).
- **Sizes:** frame `aspect-ratio: 20 / 13` (observed 65 % padding ratio), `border-radius: var(--radius-lg)`, `overflow: hidden`, `background: var(--bg-elevated)`. Line-1: `margin-top: var(--space-4)`, role Tag (uppercase, `--text-secondary`), tags separated by " · ". Line-2: `margin-top: var(--space-2)`, role Card title, `display: flex; align-items: center; gap: var(--space-3)`; icon 0.6em.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | frame `#F0F1FA` + recipe | `#000000` / tags `#5B5E6B` | none | image `scale(1)`; icon `opacity: 0; translateX(-12px)` | `transform 800ms var(--ease-expo-out)` |
| Hover | same | same | none | image `scale(1.04)`; frame `border-radius: 24px`; icon `opacity: 1; translateX(0)` | image 800ms `--ease-expo-out`; radius 400ms `--ease-material` |
| Focus-visible | same | same | frame `outline: 2px solid var(--focus-ring); outline-offset: 4px` | as hover | — |
| Active / pressed | same | same | none | frame `scale(0.99)` | `var(--dur-micro)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

### Sound button (`.sound-btn`)

- **Anatomy:** `button.sound-btn` 44×44px circle (`--sound-btn`), bg `--color-dark-white`, four `span.sound-bar` (2px wide, 4px gap, centred, heights 6/10/14/8px, bg `--color-black`, `border-radius: 1px`).
- **Behavior:** visual only — the build plays no audio. `aria-pressed="true"` = "on": bars animate with `sound-bars` keyframes (each bar delay 0/120/240/360ms), the tallest bar (3rd) turns `--color-red` `#FF4C41` (the only build use of red), and the button background turns `--color-white` (spec). Off: all bars static at 2px height, black. Default state is off.
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (off) | `#E4E6EF` | bars `#000000`, height 2px | none | none | `background-color var(--dur-medium) var(--ease-material)` |
| Hover | `#FFFFFF` | bars `#000000` | none | none | same |
| Focus-visible | `#E4E6EF` | — | `outline: 2px solid var(--focus-ring); outline-offset: 3px` | none | — |
| Active / pressed | `#F0F1FA` | — | none | `scale(0.94)` | `var(--dur-micro)` |
| On (`aria-pressed="true"`) | `#FFFFFF` | bars animate (`sound-bars`) | none | none | — |

### Crosshair (`.cross`)

- **Anatomy (observed technique):** `span.cross` `display: inline-block; position: relative; width: var(--cross); height: var(--cross);` with `::before` (`position: absolute; left: 50%; top: 0; width: 1px; height: 100%; transform: translateX(-50%); background: currentColor;`) and `::after` (`top: 50%; left: 0; width: 100%; height: 1px; transform: translateY(-50%); background: currentColor;`).
- Color inherits (`currentColor`), so it is black on light sections and white on dark ones. `opacity: 0.6` (spec) except inside `#scroll-nav` (1).
- `.cross--corner` adds `position: absolute;` plus one of `--tl/--tr/--bl/--br` positions given per section.
- **States:** decorative, no states. In `#end-section` the four crosses scale `0 → 1` with the rules.

### Custom reel cursor (`.reel-cursor`)

- **Anatomy:** `div.reel-cursor` `position: fixed; top: 0; left: 0; width: var(--cursor); height: var(--cursor); margin: calc(var(--cursor) / -2) 0 0 calc(var(--cursor) / -2); border-radius: var(--radius-full); background: var(--color-white); color: var(--color-black); display: grid; place-items: center; pointer-events: none; z-index: var(--z-cursor); transform: translate3d(x, y, 0) scale(0);` label mono small uppercase copy `reel.cursor`.
- **States:** hidden `scale(0)`; over `.reel-media` `scale(1)` (400ms `--ease-expo-out`); pressed `scale(0.9)`. Never rendered on `(hover: none)` devices.

### Newsletter form (`.newsletter`)

- **Anatomy:** `form.newsletter` `position: relative; display: flex; align-items: center; height: var(--input-h); background: var(--bg-elevated); border-radius: var(--radius-xl); padding: 0 var(--space-2) 0 var(--space-5);` → `input#newsletter-email` (`flex: 1; height: 100%; background: transparent; border: 0; color: var(--color-black); font: 400 var(--fs-body-l)/1 var(--font-sans);` placeholder `#5B5E6B`, copy `footer.news_placeholder`) → `button.newsletter-submit` 40×40 circle `background: var(--accent); color: var(--color-white);` with `.icon-arrow-right` 18px → `p.newsletter-msg` (`position: absolute; top: calc(100% + 8px); left: var(--space-5);` mono small).
- **States:**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#F0F1FA` | `#000000` | none | none | `box-shadow var(--dur-small)` |
| Hover | `#FFFFFF` | `#000000` | none | submit `translateX(2px)` | `var(--dur-small) var(--ease-material)` |
| Focus-visible (`:focus-within`) | `#FFFFFF` | `#000000` | `box-shadow: 0 0 0 2px var(--focus-ring)` | none | `var(--dur-small)` |
| Active (submit pressed) | `#FFFFFF` | — | — | submit `scale(0.92)` | `var(--dur-micro)` |
| Error / success | `#F0F1FA` | error message `#FFFFFF` with a 6px `#E90000` dot before it; success message `#C1FF00` | error: `box-shadow: 0 0 0 2px #E90000` | none | — |

Contrast note: `#E90000` on `#121416` is 3.93 (fails for small text), so the error message text stays white with a red dot marker (spec).

### Status pill (`.status-pill`)

- **Anatomy:** `span.status-pill` `display: inline-flex; align-items: center; gap: var(--space-2); height: 28px; padding: 0 var(--space-3); border-radius: var(--radius-pill); background: var(--color-slate);` → `span.status-dot` 8px circle `background: var(--color-green)` with `status-pulse` keyframes → `span.status-text` mono small, `color: var(--color-green)`.
- **States:** static; no interaction.

### Video overlay (`#video-overlay`)

- **Anatomy:** fixed `inset: 0; z-index: var(--z-overlay); background: var(--color-black); display: grid; place-items: center; padding: var(--space-8) var(--base-padding-x);` → `div.video-frame` (`width: min(1280px, 100%); aspect-ratio: 16 / 9; border-radius: var(--radius-2xl); overflow: hidden; background: <reel poster recipe>;`) containing `canvas.video-canvas` → `div.video-controls` (`width: min(1280px, 100%); margin-top: var(--space-4); display: flex; align-items: center; gap: var(--space-4); color: var(--color-white); font: 500 var(--fs-small)/1 var(--font-mono);`): `button.video-play` (40px circle, border `--hairline-dark`, `.icon-pause` / `.icon-play`), `div.video-progress` (`flex: 1; height: 2px; background: var(--border-dark);` fill `span.video-progress-fill` white, `transform-origin: left`), `span.video-time` ("00:12 / 01:24", tabular), `button.video-mute` (text copy `video.mute` / `video.unmute`) → `button.video-close` (`position: absolute; top: var(--space-5); right: var(--base-padding-x); width: var(--close-btn); height: var(--close-btn); border-radius: var(--radius-full); background: var(--color-dark-white); color: var(--color-black);` `.icon-close` 20px, `aria-label` copy `video.close`).
- **States (close button):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#E4E6EF` | `#000000` | none | none | `transform var(--dur-medium) var(--ease-material)` |
| Hover | `#FFFFFF` | `#000000` | none | `rotate(90deg)` | same |
| Focus-visible | `#E4E6EF` | `#000000` | `outline: 2px solid var(--color-white); outline-offset: 3px` | none | — |
| Active / pressed | `#F0F1FA` | `#000000` | none | `rotate(90deg) scale(0.94)` | `var(--dur-micro)` |
| Disabled / current | n/a | n/a | n/a | n/a | n/a |

- Open: overlay `opacity 0 → 1` 400ms `--ease-material`; frame `scale(0.94) → 1` 600ms `--ease-expo-out`.

### Back-to-top (`.back-to-top`) and scroll nav (`#scroll-nav`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent / `#121416` | `#FFFFFF` | `1px solid rgba(255, 255, 255, 0.14)` / none | none | `background-color var(--dur-medium) var(--ease-material)` |
| Hover | `#FFFFFF` / `#1A2FFB` | `#000000` / `#FFFFFF` | none | arrow `arrow-animation` once | `var(--dur-medium) var(--ease-material)` |
| Focus-visible | as default | `#FFFFFF` | `outline: 2px solid var(--color-white); outline-offset: 3px` | none | — |
| Active / pressed | `#F0F1FA` / `#071BDF` | as hover | none | `scale(0.94)` | `var(--dur-micro)` |
| Disabled / current | hidden on footer | — | — | `opacity: 0; translateY(8px)` | `var(--dur-medium)` |

---
## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Astro | 4.x (inferred) | `/_astro/about.CNa9RfUh.css`, `/_astro/hoisted.CJiXW_YI.js` | Static shell + one 1.25 MB hoisted ESM bundle |
| Three.js | r158 | `<canvas data-engine="three.js r158">`; `WebGLRenderer` 157, `Scene` 37, `PerspectiveCamera` 20 matches | Hero, tunnel and end-section scene |
| Custom GLSL | — | `ShaderMaterial` 100 matches | Bespoke materials for figure, tunnel, crosses |
| EXRLoader | bundled | 12 matches | Loads `matcap__553dc3e2.exr` |
| PMREMGenerator | bundled | 3 matches | Image-based lighting |
| ACESFilmicToneMapping | bundled | 3 matches | Output tone mapping |
| MeshStandardMaterial / MeshPhysicalMaterial | bundled | 10 / 2 matches | Figure, greeble, earth card |
| InstancedMesh | bundled | 13 matches | Tunnel wall tiles, greeble |
| BufferGeometry | bundled | 59 matches | All geometry arrives as `.buf` binary buffers |
| postprocessing (vanruesc) | `0.1.17` string seen (uncertain) | `Pass` 72, `postprocessing` 23 matches | Effect composer; SMAA textures present |
| SMAA | — | `smaa-area.png` (113 KB), `smaa-search.png` (33 KB) | Anti-aliasing pass |
| Custom Tween engine | — | `Tween` 46, `requestAnimationFrame` 3, `getDelta` 3 matches | `new Tween(obj).to({...}).start()` style |
| framer-motion | 11.x (ESM, inferred) | 23 pattern matches | Small UI transitions |
| Web Audio | — | `AudioContext` references + 16 `.ogg` files | Sound toggle, hover/click/focus SFX triplets |
| Draco / KTX2 | — | 0 matches | Not used |
| GSAP / Lottie / PixiJS / Barba | — | 0 matches | Not used |
| Cloudflare Turnstile | — | 2 fetch errors to `challenges.cloudflare.com` | Bot check on the entry HTML; irrelevant to the design |

**Build allowances**

| Library | Exact URL | Used for | If it fails to load |
| --- | --- | --- | --- |
| Three.js r128 (UMD) | `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` | Hero figure-in-cage scene and approach tunnel (Behavior → WebGL scene) | `typeof THREE === "undefined"` → add `html.no-webgl`, hide the canvas, apply the CSS fallbacks; no console errors |

- Load it with `<script src="…/r128/three.min.js" defer></script>` placed before `<script src="../../js/lusion/script.js" defer></script>` so it executes first.
- Why r128 and not r158: r128 is the last release with a long-standing UMD `three.min.js` on cdnjs under the `r###` path; r158's UMD build is deprecated. Use only APIs present in r128: `renderer.outputEncoding = THREE.sRGBEncoding` (not `outputColorSpace`), no `CapsuleGeometry`.
- No other library. No GSAP, no Lenis, no framer-motion. All tweens are vanilla (`requestAnimationFrame` + CSS transitions).
- No audio, no Web Audio API, no `<video>` element.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `arrow-animation` | `css/about.CNa9RfUh__ef97230a.css` (observed) | 600ms (spec) | `var(--ease-material)` | hover on `.back-to-top`, `#scroll-nav` |
| `text-animation` | `css/about.CNa9RfUh__ef97230a.css` (observed) | 600ms (spec) | `var(--ease-material)` | kept for parity; build uses it on `.hero-scroll-label` hover |
| `arrow-loop` | build (spec) | 1600ms | `var(--ease-material)` | infinite on `.hero-scroll-arrow svg` |
| `sound-bars` | build (spec) | 900ms | `ease-in-out`, `alternate` | infinite on `.sound-btn[aria-pressed="true"] .sound-bar` |
| `status-pulse` | build (spec) | 2000ms | `var(--ease-linear-lag)` | infinite on `.status-dot` |
| `rule-grow` | build (spec) | 1200ms | `var(--ease-expo-out)` | `#end-section.is-in .end-rule` |

```css
/* observed bodies (3-step "drop" used with doubled content) */
@keyframes arrow-animation {
  0%   { transform: translateZ(0); }
  33%  { transform: translate3d(0, 1em, 0); }
  100% { transform: translate3d(0, 1em, 0); }
}
@keyframes text-animation {
  0%   { transform: translateZ(0); }
  33%  { transform: translate3d(0, 1.5em, 0); }
  100% { transform: translate3d(0, 1.5em, 0); }
}

/* (spec) bodies written for the build */
@keyframes arrow-loop {
  0%   { transform: translate3d(0, -100%, 0); }
  35%  { transform: translate3d(0, 0, 0); }
  65%  { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(0, 100%, 0); }
}
@keyframes sound-bars {
  0%   { transform: scaleY(0.25); }
  100% { transform: scaleY(1); }
}
@keyframes status-pulse {
  0%   { box-shadow: 0 0 0 0 rgba(193, 255, 0, 0.55); }
  70%  { box-shadow: 0 0 0 8px rgba(193, 255, 0, 0); }
  100% { box-shadow: 0 0 0 0 rgba(193, 255, 0, 0); }
}
@keyframes rule-grow {
  0%   { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
```

Usage notes:
- `arrow-animation` is applied to a 2-icon stack: the wrapper has `overflow: hidden; height: 1em;`, the first icon sits at 0, the second at `-1em` (above). Running the animation on both drops the first out and the second in.
- `.sound-bar` uses `transform-origin: 50% 100%`, `animation: sound-bars 900ms ease-in-out infinite alternate;` delays 0 / 120 / 240 / 360ms.

### CSS transition curves (observed) and their tokens

| Curve | Token | Used for |
| --- | --- | --- |
| `cubic-bezier(.4, 0, .1, 1)` | `--ease-material` | header pills, menu link pill scale, colors |
| `cubic-bezier(.35, 0, 0, 1)` | `--ease-power-in` | preloader exit, transition overlay, page-leave |
| `cubic-bezier(.16, 1, .3, 1)` | `--ease-expo-out` | text reveals, card-in, media-in |
| `cubic-bezier(.4, .1, 0, 1)` | `--ease-sharp-out` | menu panel open |
| `cubic-bezier(.4, 0, 0, 1)` | `--ease-accel` | `#header-background` fill |
| `cubic-bezier(.1, 0, .1, 1)` | `--ease-linear-lag` | video overlay fade, status pulse |

Durations observed: .2s, .3s, .4s, .5s, .6s → `--dur-micro` … `--dur-page`. Delays of .3–.5s chain on menu links (observed).

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| Custom Tween (observed) | Odometer preloader | page load | Build: `preloader-count` |
| Custom Tween (observed) | `.char` letter reveal (145 spans) | after load / in view | Build: `char-reveal` |
| Custom Tween (observed) | `.word` reveal (108 spans) | in view | Build: `word-reveal` |
| Custom Tween (observed) | Camera dolly through tunnel | scroll in `#home-goal` | Build: `tunnel-dolly` |
| Custom Tween (observed) | Figure in / idle / out (`.buf` animation swaps) | load / scroll | Build: `hero-idle`, `hero-exit` |
| Custom Tween (observed) | Broken-glass shatter | hero scroll | Build: shards spread in `hero-exit` |
| framer-motion (observed) | UI micro-animations | hover / scroll | Build: CSS transitions |
| Web Audio (observed) | Sound-button analyser bars | sound on | Build: `sound-bars` keyframes (no audio) |

Build timelines (all vanilla; times relative to the trigger; "→" = from → to):

**`preloader-count`** (trigger: `DOMContentLoaded`)
1. 0ms: digits show `000`.
2. Every 110ms set the value to the next item of `[0, 6, 13, 21, 28, 37, 45, 52, 61, 70, 77, 85, 91, 96, 100]` (14 steps → 1540ms).
3. Each digit strip: `transform: translateY(calc(-1em * d))` where d is that digit; `transition: transform var(--dur-small) var(--ease-material)`. The hundreds digit shows 0 until the value is 100, then 1; at 100 the tens/units roll to 0.
4. Hold at 100 until `document.fonts.ready` and `window` `load` have both resolved (max extra wait 2500ms, then continue anyway).

**`preloader-exit`** (trigger: end of `preloader-count`)
1. 0ms → 500ms: `.preloader-counter`, `.preloader-label` — `opacity 1 → 0`, `translateY(0 → -40px)`, `--ease-power-in`, stagger 60ms.
2. 200ms → 1000ms: `#preloader` — `transform: translateY(0 → -100%)`, `--ease-power-in` (800ms).
3. 1000ms: `#preloader` gets `hidden`; `html` gains `is-ready`, loses `is-loading`.
4. 600ms: start `header-intro`. 800ms: start `char-reveal` on `#hero h1`. 1400ms: `fade-up` on `.hero-sub` and `.hero-scroll`.

**`header-intro`**
- `#header-logo`, `.header-talk`, `#header-menu-btn`, `#header-sound-btn`, `.header-labs` — `opacity 0 → 1`, `translateY(-16px → 0)`, 600ms `--ease-expo-out`, stagger 60ms left→right.

**`char-reveal`** (`[data-split="chars"]`)
- Each `.char`: `transform: translateY(110%) → translateY(0)`, 1000ms `--ease-expo-out`, `transition-delay: index × var(--stagger-char)` (20ms) counted across the whole heading. The `.line` mask clips it. No opacity change.

**`word-reveal`** (`[data-split="words"]`, IntersectionObserver threshold 0.2, `rootMargin: 0px 0px -10% 0px`, once)
- Each `.word`: `translateY(110%) → 0`, 1000ms `--ease-expo-out`, delay `index × var(--stagger-word)` (60ms).

**`fade-up`** (`[data-reveal="fade-up"]`, threshold 0.15, once)
- `opacity 0 → 1`, `translateY(32px → 0)`, 1000ms `--ease-expo-out`; optional `data-delay` in ms.

**`card-in`** (`.project-item`, threshold 0.15, once)
- Card: `opacity 0 → 1`, `translateY(60px → 0)`, 1000ms `--ease-expo-out`; even cards +120ms.
- `.project-item-image`: `scale(1.12) → scale(1)`, 1400ms `--ease-expo-out`, same start.

**`media-in`** (`.reel-media`, threshold 0.2, once)
- `clip-path: inset(12% 12% 12% 12% round 20px) → inset(0 0 0 0 round 20px)`, 1000ms `--ease-expo-out`.

**`end-rules`** (`#end-section`, threshold 0.3, once)
- `.end-rule` `rule-grow` 1200ms; `.cross` inside `#end-section` `scale(0) → 1`, 600ms `--ease-expo-out`, delay 400ms, stagger 80ms.

**`menu-open` / `menu-close`** (CSS transitions toggled by `.is-open`)
- Open: panel `opacity 0 → 1`, `translateY(-12px → 0)`, 400ms `--ease-sharp-out`; links `opacity 0 → 1`, `translateY(12px → 0)`, 400ms `--ease-expo-out`, delays 80 / 120 / 160 / 200 / 240ms.
- Close: panel reverse in 300ms `--ease-power-in`, links no delay; `visibility: hidden` applied after 300ms (`transition: visibility 0s linear 300ms`).

**`text-roll`** (`#scroll-nav` label change)
- Old label `translateY(0 → -100%)`, new label `translateY(100% → 0)`, 400ms `--ease-material`, simultaneous.

**WebGL timelines** (see Behavior → WebGL scene for the full algorithm)
- `hero-intro`: on `is-ready`, `heroGroup.scale 0.6 → 1` and `rotation.y -0.8 → 0`, 1800ms, easeOutExpo (`1 - 2^(-10t)`).
- `hero-idle`: continuous; figure `position.y = sin(t × 0.6) × 0.15`; `heroGroup.rotation.y += 0.0015 × (dt / 16.67)`; each shard rotates by its own `spin` vector.
- `hero-parallax`: camera `x,y` lerp toward `pointer.x × 0.6`, `-pointer.y × 0.4` (pointer normalised −1…1), factor 0.05 per frame.
- `hero-exit`: `h = clamp(scrollY / innerHeight, 0, 1)`; `heroGroup.scale = 1 − 0.35h`; `heroGroup.position.y = 2.2h`; shard radius multiplier `1 + 0.8h`.
- `tunnel-dolly`: `camera.position.z = lerp(4, −80, easeInOutCubic(p))`; `camera.rotation.z = p × 0.6`; clear/fog color → `#000000`.
- `panel-drift`: panel A `translateY(lerp(15vh, −25vh, p))`, panel B `translateY(lerp(30vh, −15vh, p))` (CSS transform set from JS each frame).

### Page transitions

The original has `#transition-overlay` (observed) animated with `transition: background cubic-bezier(.35,0,0,1) .5s`, used between Astro routes. The one-page sample uses it only for menu-link jumps:

1. Click on `.menu-link` → `preventDefault`, close menu, add `.is-active` to `#transition-overlay` (opacity 0 → 1, 500ms `--ease-power-in`).
2. After 500ms: `window.scrollTo({ top: target.offsetTop, behavior: "instant" })`, move focus to the target section (`tabindex="-1"`).
3. Remove `.is-active` (opacity 1 → 0, 500ms).
4. Reduced motion: no overlay; jump immediately.

---

## Behavior & State

### Bootstrap

- **Elements:** `html`, `body`.
- **State:** `html` starts with class `is-loading` (in the HTML source). JS adds `js` immediately (first line of the IIFE). CSS hides split/reveal start states only under `html.js` so the page is fully visible without JS.
- **Events:** `DOMContentLoaded` → `init()`.
- **Pseudo-code:**
  1. `document.documentElement.classList.add("js")`.
  2. `const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;` `const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;`
  3. Call in order: `splitText()`, `initPreloader()`, `initTheme()`, `initMenu()`, `initSound()`, `initReveals()`, `initReel()`, `initVideoOverlay()`, `initScrollNav()`, `initNewsletter()`, `initFooterClock()`, `initScene()`.
  4. Wrap each call in `try { … } catch (e) { /* keep page usable */ }` so one failure does not stop the rest.
- **Edge cases:** no-JS → `is-loading` must NOT hide anything; the preloader is `display: none` unless `html.js` is present (CSS: `html:not(.js) #preloader { display: none; }`).

### Split text

- **Elements:** `[data-split="chars"]`, `[data-split="words"]`.
- **State:** none after run; sets `aria-label` on the heading to its original text and `aria-hidden="true"` on every generated span.
- **Pseudo-code:**
  1. For each heading: read the text of each existing `span.line` child (or treat the whole heading as one line if none).
  2. Rebuild each line as `span.line > span.line-inner` containing words; each word is `span.word` (`display: inline-block; white-space: nowrap;`) followed by a normal space text node.
  3. For `chars`: each word's letters become `span.char` (`display: inline-block;`).
  4. Set `--i` custom property on each animated span (`style.setProperty("--i", n)`), counting across the heading.
  5. CSS: `html.js [data-split] .char, html.js [data-split="words"] .word { transform: translateY(110%); transition: transform var(--dur-reveal) var(--ease-expo-out); transition-delay: calc(var(--i) * var(--stagger-char)); }` (use `--stagger-word` for words) and `.is-in` on the heading resets `transform: none`.
- **Edge cases:** resize does not re-split (lines are explicit spans or natural wraps inside `.line`, so wrapping still works because words are inline-blocks). Reduced motion: skip transforms (`.is-in` is added immediately and transitions are `none`).

### Preloader

- **Elements:** `#preloader`, `.preloader-strip` × 3, `.preloader-label`, `[role="status"]`.
- **State:** `value = 0`; `loaded = false` (fonts + load); `counted = false`.
- **Events:** `DOMContentLoaded` → start `preloader-count`; `document.fonts.ready.then(...)` + `window.addEventListener("load", ...)` → `loaded = true`; when `counted && loaded` → `preloader-exit`; safety timeout 4000ms after start → exit regardless.
- **Pseudo-code:**
  1. `setDigits(v)`: `const s = String(v).padStart(3, "0");` for i in 0..2 → `strips[i].style.transform = "translateY(" + (-Number(s[i])) + "em)"`.
  2. Step through the value list with `setTimeout` 110ms apart.
  3. On exit: run the exit timeline, then `preloader.hidden = true`, `html.classList.replace("is-loading", "is-ready")`, dispatch `CustomEvent("lusion:ready")`.
  4. While the preloader is visible: `document.body.style.overflow = "hidden"`; restore on exit.
- **Edge cases:** reduced motion → skip counting, show "100" for 300ms, fade out 300ms. Back/forward cache restore (`pageshow` with `persisted`) → ensure preloader is hidden.

### Theme inversion (`html.is-white-bg`)

- **Elements:** `html`, every `section[data-theme]`, `footer[data-theme]`, `#site-header`.
- **State:** `html.is-white-bg` (initially present, because `#hero` is light).
- **Events:** `scroll` (passive, rAF-throttled) and `resize`.
- **Pseudo-code:**
  1. `const probeY = 40;`
  2. On each throttled frame: find the first themed element whose `getBoundingClientRect()` has `top <= probeY && bottom > probeY`.
  3. `html.classList.toggle("is-white-bg", el.dataset.theme === "light")`.
  4. CSS: `html.is-white-bg #header-logo, html.is-white-bg .header-labs { color: var(--text-primary); }` default (no class) is `var(--text-inverse)`.
- **Edge cases:** menu open → header colors are forced dark-on-light (panel and blur background are light) regardless of the class.

### Menu open / close

- **Elements:** `#header-menu-btn`, `#menu-panel`, `.menu-link`, `#header-background`.
- **State:** `open = false`; `#menu-panel.is-open`; button `aria-expanded`; `html.menu-open`.
- **Events:**
  - `click` on button → toggle.
  - `keydown` `Escape` (document) while open → close and return focus to the button.
  - `click` outside the panel and button while open → close.
  - `keydown` `Tab` / `Shift+Tab` while open → keep focus inside `[#header-menu-btn, ...panel links]` (wrap at ends).
  - `click` on `.menu-link` → close, then the page-transition jump.
- **Pseudo-code (open):** set `aria-expanded="true"`, label roll to copy `header.close`, add `.is-open` to panel and `html.menu-open`, move focus to the first `.menu-link` after 50ms. **Close:** reverse; focus returns to button only when closed by Escape or the button.
- **Edge cases:** resize while open → keep open; `≤ 560px` the panel becomes full width. Reduced motion → no translate, opacity only (150ms).

### Sound toggle

- **Elements:** `#header-sound-btn`.
- **State:** `soundOn = false` (also stored in `sessionStorage["lusion-sound"]`).
- **Events:** `click` → toggle `aria-pressed` and storage.
- **Edge cases:** reduced motion → bars change height (on = 6/10/14/8px static) without animating. No audio is ever played.

### Scroll reveals

- **Elements:** `[data-split]` (except the hero h1), `[data-reveal]`, `.project-item`, `.reel-media`, `#end-section`.
- **State:** class `.is-in` added once per element.
- **Events:** one `IntersectionObserver` per threshold group: `{ threshold: 0.2, rootMargin: "0px 0px -10% 0px" }` for headings/media/end; `{ threshold: 0.15 }` for fade-up and cards. `unobserve` after adding `.is-in`.
- **Edge cases:** elements already in view on load get `.is-in` after the `lusion:ready` event (not before the preloader leaves). Reduced motion → add `.is-in` to everything at once; CSS transitions are disabled.

### WebGL scene (`#webgl-canvas`)

- **Elements:** `canvas#webgl-canvas` (`position: fixed; inset: 0; width: 100%; height: 100%; z-index: var(--z-canvas); pointer-events: none;`), `#hero`, `#approach`.
- **State:** `renderer, scene, camera, heroGroup, figure, cage, shards[], tunnel`; `pointer = {x: 0, y: 0}`; `clearCol = new THREE.Color(0xFFFFFF)`; `active = true` (any of hero/approach visible); `running = true`.
- **Setup (exact values):**
  - `renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" })`; `setPixelRatio(Math.min(devicePixelRatio, 2))`; `setSize(innerWidth, innerHeight, false)`; `outputEncoding = THREE.sRGBEncoding`; `toneMapping = THREE.ACESFilmicToneMapping`; `toneMappingExposure = 1.0`; `setClearColor(0xFFFFFF, 1)`.
  - `scene.fog = new THREE.Fog(0xFFFFFF, 14, 40)`.
  - `camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 200)`; `position.set(0, 0, 12)`; `lookAt(0, 0, 0)`. If `innerWidth <= 812` use `fov = 45`.
  - Lights: `HemisphereLight(0xFFFFFF, 0xE4E6EF, 0.9)`; `DirectionalLight(0xFFFFFF, 1.2)` at `(5, 8, 6)`; `PointLight(0x1A2FFB, 1.4, 30)` at `(-5, -2, 4)`; `PointLight(0x8832F7, 0.6, 30)` at `(5, -3, -2)`.
  - Materials: `white = MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.35, metalness: 0.05 })`; `visor = MeshStandardMaterial({ color: 0x1A2FFB, roughness: 0.12, metalness: 0.8 })`; `pack = MeshStandardMaterial({ color: 0xE4E6EF, roughness: 0.6, metalness: 0.1 })`; `node = MeshStandardMaterial({ color: 0x000000, roughness: 0.4 })`; `glass = MeshStandardMaterial({ color: 0xF0F1FA, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.85 })`; `block = MeshStandardMaterial({ color: 0x2B2E3A, roughness: 0.8, metalness: 0.1 })`; `ring = MeshBasicMaterial({ color: 0x1A2FFB })`.
  - **figure** (`Group`, `scale 0.9`, `rotation.set(-0.1, 0, 0.12)`):
    - helmet `SphereGeometry(1, 48, 32)` + `white`, at `(0, 0.4, 0)`.
    - visor `SphereGeometry(1.01, 48, 32, Math.PI / 2 - 0.9, 1.8, 0.95, 0.75)` + `visor`, at `(0, 0.4, 0)` (faces +Z).
    - torso `CylinderGeometry(0.7, 0.85, 1.4, 32)` + `white`, at `(0, -1.15, 0)`.
    - pack `BoxGeometry(1.1, 1.2, 0.5)` + `pack`, at `(0, -1.05, -0.7)`.
    - arms: two `CylinderGeometry(0.22, 0.22, 1.1, 16)` + `white` at `(±0.95, -1.0, 0)`, `rotation.z = ±0.5`.
  - **cage**: `new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(3.2, 1)), new THREE.LineBasicMaterial({ color: 0x2B2E3A, transparent: true, opacity: 0.55 }))`; plus 12 nodes `OctahedronGeometry(0.09)` + `node` at the vertices of `IcosahedronGeometry(3.2, 0)` (read its `position` attribute; de-duplicate).
  - **shards**: 36 `Mesh(TetrahedronGeometry(size), glass)`, using a seeded PRNG `mulberry32(7)`: `size = 0.08 + r() * 0.14`; direction = random unit vector; `baseRadius = 3.8 + r() * 2.7`; `spin = (r() − 0.5) × 0.02` per axis.
  - `heroGroup` = figure + cage + nodes + shards, at origin.
  - **tunnel** (`Group`, `visible = false`): `InstancedMesh(BoxGeometry(1, 1, 1), block, 384)`: for ring `i` in 0..23 and block `j` in 0..15: `a = j / 16 × 2π + (i % 2) × π / 16`; position `(cos a × 6, sin a × 6, −20 − 3i)`; scale `(1.6, 0.6 + r() × 1.4, 2.4)`; `rotation.z = a`. Plus 6 `Mesh(TorusGeometry(5.2, 0.015, 8, 96), ring)` at `z = −20 − 12k` for k in 0..5.
- **Loop (requestAnimationFrame):**
  1. If `!running` return (do not request the next frame until resumed).
  2. `dt = clock.getDelta()`; `t = clock.elapsedTime`.
  3. `ap = approach.getBoundingClientRect()`; `inTunnel = ap.top < innerHeight && ap.bottom > 0`; `p = clamp(-ap.top / (ap.height - innerHeight), 0, 1)`.
  4. Target color = `inTunnel ? 0x000000 : 0xFFFFFF`; `clearCol.lerp(target, 0.08)`; `renderer.setClearColor(clearCol)`; `scene.fog.color.copy(clearCol)`; fog near/far = `inTunnel ? (6, 60) : (14, 40)`.
  5. If `inTunnel`: `heroGroup.visible = false; tunnel.visible = true;` apply `tunnel-dolly` with `p`; camera looks down −Z (`camera.rotation.set(0, 0, p × 0.6)` after setting position `(px × 0.4, py × 0.4, z)`).
  6. Else: `heroGroup.visible = true; tunnel.visible = false;` camera `position.z = 12`, `rotation` reset, `lookAt(0,0,0)`; apply `hero-idle`, `hero-parallax`, `hero-exit`.
  7. `renderer.render(scene, camera)`.
- **Events:** `pointermove` (window, passive) → `pointer.x = e.clientX / innerWidth × 2 − 1`, `pointer.y = e.clientY / innerHeight × 2 − 1`. `resize` → update aspect/fov, `updateProjectionMatrix()`, `setSize`. `IntersectionObserver` on `#hero` and `#approach` (threshold 0) → `running = heroVisible || approachVisible`; resume the loop when it turns true. `visibilitychange` → pause when hidden.
- **Fallback (`html.no-webgl`):** triggered when `typeof THREE === "undefined"`, when `new THREE.WebGLRenderer` throws, or when `canvas.getContext("webgl")` is null. Canvas `display: none`; `#hero` gets the "hero fallback" recipe; `#approach` gets the "tunnel fallback" recipe and `height: auto; min-height: 100svh;`, `.approach-sticky { position: relative; }`.
- **Edge cases:** reduced motion → render a single frame of the hero (no idle, no parallax), and use the no-webgl approach layout (no dolly). Touch → no pointer parallax (pointer stays 0,0). Mobile (`≤ 812px`) → shard count 18, tunnel rings 16, pixel ratio max 1.5. Context lost (`webglcontextlost`) → switch to `no-webgl`.

### Reel poster and custom cursor

- **Elements:** `.reel-media`, `canvas.reel-canvas`, `.reel-cursor`, `.reel-play`.
- **State:** `cursor = {x, y, tx, ty, visible: false}`.
- **Poster pseudo-code (2D canvas, spec):** size canvas to its box × `min(devicePixelRatio, 2)`; each frame draw `linear-gradient` base (see recipe "reel poster"), then 3 soft circles (radial gradients) of `#1A2FFB` (r = 0.45w, alpha 0.55), `#8832F7` (r = 0.3w, alpha 0.35), `#FFFFFF` (r = 0.12w, alpha 0.25) whose centres move on Lissajous paths: `x = w(0.5 + 0.3 sin(t × 0.4 + k))`, `y = h(0.5 + 0.25 cos(t × 0.3 + 2k))` for k = 0, 1, 2; then a 2px grid of `rgba(255,255,255,0.04)` lines every 24px. Pause when `.reel-media` is off-screen (IntersectionObserver). Reduced motion: draw one frame.
- **Cursor events (fine pointer only):** `pointerenter` on `.reel-media` → `visible = true`, add `.is-active` to `.reel-cursor` (scale 1), add `.has-cursor` to `.reel-media` (hides `.reel-play`: `opacity: 0`); `pointermove` → set `tx, ty`; rAF loop lerps `x += (tx − x) × 0.18`; `pointerleave` → remove both classes; `pointerdown` → cursor `scale(0.9)`.
- **Edge cases:** keyboard focus on `.reel-media` shows `.reel-play` (focus-visible outline on the media). Touch / coarse pointer: cursor element never shown.

### Video overlay

- **Elements:** `#video-overlay`, `.video-canvas`, `.video-play`, `.video-mute`, `.video-progress-fill`, `.video-time`, `.video-close`, opener `.reel-media`.
- **State:** `open = false`, `playing = true`, `muted = false`, `elapsed = 0` (s), `duration = 84` (s, spec).
- **Events:** opener `click` → open; `.video-close` `click` / `Escape` → close; `.video-play` `click` → toggle `playing` (`aria-pressed`, icon swap, label copy `video.pause` / `video.play`); `.video-mute` `click` → toggle `muted` (visual only); click on the overlay background (not the frame) → close.
- **Pseudo-code:** open: remove `hidden`, add `.is-open` next frame, `body.style.overflow = "hidden"`, focus `.video-close`, start fake playback loop: each frame if `playing` `elapsed = (elapsed + dt) % duration`, fill `scaleX(elapsed / duration)`, time text `mm:ss / 01:24`, draw the same poster animation on `.video-canvas` at 1.4× speed. Close: remove `.is-open`, after 400ms set `hidden`, restore overflow, focus back to opener. Focus trap between `.video-play`, `.video-mute`, `.video-close`.
- **Edge cases:** reduced motion → no scale-in; fake playback still advances the progress bar.

### Scroll nav

- **Elements:** `#scroll-nav`, all `[data-nav-label]` sections.
- **State:** `current` index (0-based), `total = 7` (hero, featured, reel, projects, approach, end, footer).
- **Events:** IntersectionObserver (threshold 0.5) on sections → update `current`; `click` → scroll to section `current + 1` (`scrollIntoView({ behavior: reduced ? "auto" : "smooth" })`).
- **Pseudo-code:** index text = `String(current + 1).padStart(2, "0") + " / 07"`; label = next section's `data-nav-label`; run `text-roll` on change; hide (`.is-hidden`) when `current >= 5` or while preloader/menu/overlay is open.
- **Edge cases:** `≤ 812px` not rendered (CSS `display: none`); the observer still runs harmlessly.

### Newsletter

- **Elements:** `form.newsletter`, `#newsletter-email`, `.newsletter-msg`.
- **State:** `form.classList` `.is-error` / `.is-success`.
- **Events:** `submit` → `preventDefault`; validate with `input.checkValidity()` (type email + required).
- **Pseudo-code:** invalid → `.is-error`, message copy `footer.news_error`, `aria-invalid="true"`, focus stays on input. Valid → `.is-success`, message copy `footer.news_success`, clear input, no network request.
- **Edge cases:** typing after an error removes `.is-error`.

### Footer status clock

- **Elements:** `.status-text`.
- **State:** none.
- **Pseudo-code:** every 30s render copy `footer.status` with `{time}` = current local time `HH:MM` (24h, `toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })`). Static text without JS: copy `footer.status_nojs`.

### Back to top and in-page links

- `.back-to-top` `click` → `window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })`, then focus `#header-logo`.
- Every `a[href^="#"]` that is not a menu link scrolls with the same rule; `href="#"` links `preventDefault` and do nothing.

---
## Assets

Inventory from the v1 dump (`tools/tmp/lusion/playwright/`), condensed. None of it may be used by the build.

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| `other/astronaut_animations__eaf6fd66.buf` | binary buffer | 328 KB | runtime only | figure idle loop |
| `other/astronaut_in_animation__9005dea2.buf` / `astronaut_out_animation__0eec8eeb.buf` | binary buffer | 2 KB / 3 KB | runtime only | figure entry / exit |
| `other/astronaut_helmet__83bff209.buf` + `astronaut_helmet_glass__68baa504.buf` | binary buffer | 169 KB + 6 KB | runtime only | helmet + visor |
| `other/astronaut_glove_shoes__a498ebf5.buf`, `astronaut_wearpack__696f90c4.buf` | binary buffer | 118 KB, 189 KB | runtime only | gloves/boots, pack |
| `other/broken_glass__80b92809.buf` + `broken_glass_animation__67c4bd9a.buf` | binary buffer | 133 KB + 305 KB | runtime only | shards + shatter keys |
| `other/cross__b5c9946e.buf` | binary buffer | 276 KB | runtime only | end-section cross shards |
| `other/diamond__d393b984.buf`, `earth_card__7bb09005.buf` | binary buffer | 5 KB, 14 KB | runtime only | goal-section props |
| `other/grid_base_hd__454df79e.buf`, `grid_base_ld__77a353bf.buf`, `grid_structure_hd__6fcdf629.buf`, `grid_structure_ld__ff11d4de.buf` | binary buffer | 89 / 2 / 3 / 12 KB | runtime only | hero cage structure, two LODs |
| `other/tunnel_block_base__4f038ee2.buf`, `tunnel_block_wall__52211c1c.buf` | binary buffer | 9 KB, 356 KB | runtime only | tunnel, instanced wall |
| `other/line_goal__f194d0b1.buf`, `line_reel__e9e2bb08.buf` | binary buffer | 13 KB each | runtime only | accent lines |

All geometry is custom `.buf` buffers — no `.glb`/`.gltf`/`.obj`/`.fbx`, no Draco/KTX2.

PBR / HDR textures (observed): `matcap__553dc3e2.exr` (OpenEXR, 589 KB), `white_matcap__63660879.jpg` (68 KB), `white_block__e679256c.webp` (185 KB), astronaut helmet / wearpack / glove-shoes each as `_base` + `_arm` (AO/roughness/metal packed) + `_nor` WebP maps (172–450 KB each), greeble `_base/_arm/_nor` (194–346 KB), `earth__8b0b2675.webp` (1.6 KB), `earth_landscape__29cc4713.jpg` (239 KB), nine `home__*.webp` scene captures (21–268 KB) and eight `home_depth__*.webp` depth maps (5–55 KB).

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Aeonik | 400, 400 italic, 500 | woff2 + woff | `tools/tmp/lusion/fonts/Aeonik-*` | yes (licensed) |
| IBMPlexMono | 400, 500 | woff2 + woff | `tools/tmp/lusion/fonts/IBMPlexMono-*` | yes |
| LusionMono | 400 | woff2 + woff | `tools/tmp/lusion/fonts/LusionMono.*` | yes (custom studio face) |

All declared with `font-display: block` (observed).

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `images/apple-touch-icon__c377a817.png` | PNG | 180×180 | 854 B | `https://lusion.co/assets/meta/apple-touch-icon.png` | iOS icon |
| `images/favicon__1a340ca4.ico` / `favicon__dca1e251.ico` | ICO | 32×32 | 15 KB each | `/assets/meta/favicon.ico`, `/assets/meta/dark/favicon.ico` | light / dark favicons (`prefers-color-scheme`) |
| `images/favicon-16x16__*.png`, `favicon-32x32__*.png` | PNG | 16×16, 32×32 | ~450 B | `/assets/meta/…` and `/assets/meta/dark/…` | light / dark |
| `images/social_sharing__013658bd.jpg` | JPEG | 1200×630 | 91 KB | `https://lusion.co/assets/meta/social_sharing.jpg` | OG image |
| `images/back__424925b4.png` | PNG | — | 49 KB | `https://lusion.co/assets/images/cards/back.png` | card back, CSS-loaded |
| `images/smaa-area.png`, `smaa-search.png` | PNG | — | 113 KB, 33 KB | runtime | SMAA lookup textures |

### SVGs & icons

- Inline SVGs in the DOM (observed): wordmark, arrow-down, arrow-right, scroll-indicator crosses, contact close cross, video cursor (`#video-overlay-cursor-svg`), back arrow — all monochrome `currentColor`.
- Standalone files: `svgs/arrow-down__3ea70f03.svg` (312 B), `svgs/arrow-right__a5157973.svg` (701 B), `svgs/safari-pinned-tab__3b416ce5.svg` (3.2 KB).
- `+` crosshair: 10 DOM instances (`.home-hero-scroll-container-cross`, `.scroll-nav-cross`, `.end-section-content-cross`, …), drawn with pseudo-elements, not SVG.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `media/desktop__249e57ec.mp4` | MP4 H.264, 32 KB | reel loop placeholder |
| `media/cinematic_0/2/3__*.ogg` | OGG, 100–214 KB | ambient layers |
| `media/generic__be6ef515.ogg`, `generic_end__9f552416.ogg` | OGG, 231 KB, 465 KB | stings |
| `media/glass_broken__e2776886.ogg` | OGG, 30 KB | shatter SFX |
| `media/focus_0..2`, `hover_0..2`, `click_0..1`, `page_0..1` `__*.ogg` | OGG, 6–21 KB | UI SFX in variant triplets (random pick per event) |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Wordmark SVG logo | Text wordmark | `a#header-logo` text "Lusion", Inter Tight 500, `--fs-logo`, tracking `-0.03em`, color by theme. No SVG, no tracing. |
| Astronaut + cage + glass (`.buf` + PBR maps) | Three.js r128 primitives | Behavior → WebGL scene (figure from spheres/cylinders/box, `IcosahedronGeometry(3.2, 1)` edge cage, 36 tetrahedron shards) |
| Tunnel blocks + lines | Three.js r128 InstancedMesh | 24 rings × 16 boxes `#2B2E3A` + 6 `#1A2FFB` torus rings |
| Matcap / HDR environment | Lights only | Hemisphere + directional + two coloured point lights (values in Behavior → WebGL scene) |
| Hero (no WebGL) | "hero fallback" CSS | `#hero` `background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F0F1FA 38%, #E4E6EF 62%, #FFFFFF 100%);` plus `#hero::before` a centred 46vmin circle `border: 1px solid rgba(43, 46, 58, 0.35); border-radius: 50%; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);` and `#hero::after` a 30vmin circle `background: radial-gradient(circle at 35% 30%, #FFFFFF 0%, #E4E6EF 55%, #1A2FFB 140%); border-radius: 50%;` centred the same way |
| Tunnel (no WebGL / reduced motion) | "tunnel fallback" CSS | `#approach` `background: repeating-radial-gradient(circle at 50% 50%, #000000 0 38px, #121416 38px 40px, #000000 40px 76px), radial-gradient(circle at 50% 50%, #2B2E3A 0%, #000000 70%); background-blend-mode: screen;` |
| Reel video (Vimeo + MP4) | Animated 2D canvas poster | Base `linear-gradient(135deg, #000000 0%, #071BDF 55%, #1A2FFB 75%, #8832F7 100%)` + Lissajous glows (Behavior → Reel poster). Static CSS fallback = the same gradient on `.reel-media`. |
| Project thumbnails | CSS gradient art, recipes `card-1` … `card-6` | See list below; each sits on `.project-item-image` |
| Goal panels (image in/out) | CSS gradients `panel-a`, `panel-b` | `panel-a`: `linear-gradient(160deg, #E4E6EF 0%, #F0F1FA 40%, #1A2FFB 100%)`; `panel-b`: `conic-gradient(from 210deg at 60% 40%, #2B2E3A, #8832F7, #000000, #2B2E3A)` |
| UI sound effects, ambient audio | none | Sound button is visual only |
| Favicons | inline SVG data URI | `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%231A2FFB'/%3E%3C/svg%3E">` |
| OG image | omitted | no `og:image` meta |

Card art recipes (`.project-item-image.card-N`):

| Class | Recipe |
| --- | --- |
| `card-1` | `radial-gradient(circle at 30% 35%, #1A2FFB 0%, #071BDF 30%, #000000 75%)` |
| `card-2` | `linear-gradient(120deg, #E4E6EF 0%, #FFFFFF 45%, #C1FF00 100%)` |
| `card-3` | `conic-gradient(from 90deg at 50% 50%, #000000, #2B2E3A, #8832F7, #000000)` |
| `card-4` | `linear-gradient(200deg, #F0F1FA 0%, #9EA1AE 55%, #2B2E3A 100%)` |
| `card-5` | `radial-gradient(ellipse at 70% 80%, #8832F7 0%, #1A2FFB 35%, #121416 80%)` |
| `card-6` | `repeating-linear-gradient(90deg, #121416 0 18px, #2B2E3A 18px 20px), linear-gradient(180deg, #121416 0%, #1A2FFB 100%)` with `background-blend-mode: screen` |

Every card image also gets a centred `::after` cross (Crosshair component, white, `opacity: 0.5`) so the grid reads as one family.

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- Easing: chrome uses `--ease-material`; reveals use `--ease-expo-out`; exits use `--ease-power-in`. No `linear` for color or transform (observed); `linear` only for the visibility delay trick.
- Durations: micro `--dur-micro` 200ms (press), small `--dur-small` 300ms (digit roll, input), medium `--dur-medium` 400ms (hover color, menu), large `--dur-large` 500ms (overlays), page `--dur-page` 600ms (header intro), reveal `--dur-reveal` 1000ms (text and cards).
- Staggers: chars 20ms, words 60ms, menu links 40ms, header items 60ms, footer columns 80ms.
- Distances: reveals rise from 110 % of their own line (masked) or 32px (fade-up) or 60px (cards); hovers move ≤ 12px.

### Specific behaviors

- **Talk pill hover:** background `#2B2E3A → #1A2FFB` 400ms `--ease-material`; dot `scale(1 → 1.15)` 300ms with 100ms delay; label rolls up one line (400ms).
- **Menu pill hover:** background `#E4E6EF → #FFFFFF`; label roll; when open, black fill and × icon.
- **Menu link hover:** `::before` pill `scale(0 → 1)` 400ms `--ease-material`, text `#000000 → #FFFFFF`, arrow slides in 8px.
- **Inline CTA hover:** arrow pair slides one icon-width to the right (400ms), arrow color → `#1A2FFB` (500ms), dot `scale(1.4)` and blue.
- **Project card hover:** image `scale(1.04)` 800ms `--ease-expo-out`; frame radius 15 → 24px; title arrow fades/slides in 12px.
- **Reel:** custom cursor follows with lerp 0.18; clicking opens the overlay.
- **Hero:** pointer parallax on the 3D camera (±0.6 x, ±0.4 y units); scroll lifts and shrinks the figure, shards spread.
- **Approach:** scroll scrubs the camera through 72 units of tunnel; progress bar `scaleX(p)`; panels drift.
- **Scroll nav:** label rolls when the section changes.
- **Theme:** header text color crossfades 400ms on section change.

### Reduced motion

`@media (prefers-reduced-motion: reduce)`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
    scroll-behavior: auto !important;
  }
  html.js [data-split] .char,
  html.js [data-split] .word,
  html.js [data-reveal],
  html.js .project-item { transform: none !important; opacity: 1 !important; }
  #approach { height: auto; min-height: 100svh; }
  .approach-sticky { position: relative; }
  .reel-cursor { display: none; }
}
```

JS (`const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches`): preloader skips counting; reveals added at once; WebGL renders a single static hero frame and the approach uses the tunnel fallback; reel/video canvases draw one frame; smooth scrolling off; no page-transition overlay. Listen for `change` on the media query and reload the motion settings without a page refresh (spec: simply re-read the flag inside each loop).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default (> 1280px) | `max(5vw, 40px)` (72px at 1440) | 12, gap `2vw` | as specified |
| lg | `(max-width: 1280px)` | `max(5vw, 40px)` (64px at 1280) | 12, gap `2vw` | hero h1 `3 / span 7`; approach title `1 / -1`, body `7 / span 6`; footer 2 columns |
| md | `(max-width: 812px)` | `25px` | 12, gap `4vw`; most children `1 / -1` | single-column stacks; projects 1 column; `#scroll-nav` hidden; reel cursor off; approach `200svh`; section padding `72px / 48px` |
| sm | `(max-width: 560px)` | `25px` | 12 | pills 36px tall, labs link hidden, menu panel full width, hero corner crosses hidden, approach panel B hidden, footer bottom stacks |
| xs | `(max-width: 400px)` | `15px` | 12 | all mega/display text at clamp floors (52 / 48px) |
| xxs | `(max-width: 380px)` | `15px` | 12 | sound button hidden |
| Ultra-wide | `(min-aspect-ratio: 21/9) and (min-width: 1600px)` | as desktop | 12 | (observed alternate layout) hero h1 `4 / span 4`; featured body `8 / span 4` |

Per section:

- **Header:** never wraps; at 320px the visible row is wordmark (20px) + talk pill + menu pill = ≤ 290px wide (talk label may shorten to copy `header.talk_short` "Chat" at `≤ 380px`).
- **Hero:** title stays left-aligned at every width; at 320px: 40px type, ≤ 5 lines, `padding-bottom: 120px`, scroll indicator at bottom 32px.
- **Featured:** line-2 indent removed `≤ 812px`; mega text 52px floor.
- **Reel:** media full width `≤ 812px`; play pill 112×72px `≤ 560px`.
- **Projects:** single column `≤ 812px`, no stagger.
- **Approach:** `200svh` `≤ 812px`; panel widths 40vw; progress bar hidden.
- **End:** `min-height: 80svh` `≤ 812px`; title can run 3–4 lines.
- **Footer:** stacks to one column `≤ 812px`.
- **320px rule:** `html, body { overflow-x: hidden; }` is NOT enough on its own — every element MUST fit: no fixed widths above 288px except `#menu-panel` (switches to `left/right: 15px` at `≤ 560px`); `.reel-media` uses `width: 100%`; long emails in the footer get `overflow-wrap: anywhere`.
- **Touch (`(hover: none)`):** hover-only effects have static equivalents — project titles always show their arrow icon; `.reel-play` always visible; menu links show the arrow for the current item only; no custom cursor; no pointer parallax.

---

## Content & Voice

- **Tone:** confident and technical, never salesy; it shows rather than tells. Short declaratives in the chrome; one medium paragraph per section at most.
- **Sentence length:** chrome labels 1–3 words; display lines 2–8 words; body 18–30 words.
- **Capitalization:** sentence case for headings and buttons; uppercase only for mono labels and tags.
- **Punctuation:** em dash (—) for asides and in index labels ("01 — Studio"); question marks allowed in the closing line; no exclamation marks; no Oxford comma.
- **CTA vocabulary (paraphrased, build wording):** "Start a chat", "Menu", "Close", "How we work", "All projects", "Play reel", "Start a project", "Back to top".
- Never paste the original's taglines; the copy below is written for the build.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Lusion — studio sample build | 28 |
| `meta.description` | meta description | A one-page study of a 3D web studio homepage: monochrome stage, giant type and a scroll-driven WebGL scene. | 107 |
| `skip` | `.skip-link` | Skip to content | 15 |
| `preloader.label` | `.preloader-label` | Loading the studio | 18 |
| `preloader.sr` | preloader status | Loading page | 12 |
| `header.logo` | `#header-logo` | Lusion | 6 |
| `header.logo_label` | `#header-logo` aria-label | Lusion, back to top | 19 |
| `header.talk` | `.header-talk` | Start a chat | 12 |
| `header.talk_short` | `.header-talk` ≤ 380px | Chat | 4 |
| `header.menu` | `#header-menu-btn` | Menu | 4 |
| `header.close` | `#header-menu-btn` open | Close | 5 |
| `header.sound_label` | `#header-sound-btn` aria-label | Interface sound | 15 |
| `header.labs` | `.header-labs` | Labs | 4 |
| `menu.label` | `#menu-panel` aria-label | Main | 4 |
| `menu.home` | menu link 1 | Home | 4 |
| `menu.about` | menu link 2 | Studio | 6 |
| `menu.work` | menu link 3 | Work | 4 |
| `menu.labs` | menu link 4 | Labs | 4 |
| `menu.contact` | menu link 5 | Contact | 7 |
| `menu.foot_label` | `.menu-foot span` | NEW WORK | 8 |
| `menu.foot_email` | `.menu-foot a` | hello@studio.example | 20 |
| `hero.title` | `#hero h1` | We build worlds people want to step into | 40 |
| `hero.sub` | `.hero-sub` | A small studio making real-time 3D, motion and web work for brands that enjoy a little risk. | 92 |
| `hero.scroll` | `.hero-scroll-label` | SCROLL TO EXPLORE | 17 |
| `featured.index` | `#featured .section-index` | 01 — STUDIO | 11 |
| `featured.line1` | `.featured-title .line` 1 | Sharp ideas, | 12 |
| `featured.line2` | `.featured-title .line` 2 | made tangible | 13 |
| `featured.body` | `.featured-body` | We pair art direction with engineering from the first day, so the thing you approve is the thing that ships: quick, odd and built to last. | 138 |
| `featured.cta` | `#featured .inline-cta` | How we work | 11 |
| `reel.line1` | `.reel-title .line` 1 | Made | 4 |
| `reel.line2` | `.reel-title .line` 2 | to | 2 |
| `reel.line3` | `.reel-title .line` 3 | move | 4 |
| `reel.open_label` | `.reel-media` aria-label | Open the studio reel | 20 |
| `reel.play` | `.reel-play` | Play reel | 9 |
| `reel.cursor` | `.reel-cursor-label` | PLAY | 4 |
| `reel.caption_left` | `.reel-caption` left | STUDIO REEL — 2026 | 18 |
| `reel.caption_right` | `.reel-caption` right | 01:24 | 5 |
| `projects.index` | `#projects .section-index` | 02 — WORK | 9 |
| `projects.title` | `.projects-title` | Recent projects | 15 |
| `projects.cta` | `#projects .inline-cta` | All projects | 12 |
| `projects.items[0]` | card 1 title / tags | Driftline Atlas / WEBGL · PRODUCT LAUNCH | 15 / 22 |
| `projects.items[1]` | card 2 | Kiln & Ferro / 3D · ART DIRECTION | 12 / 18 |
| `projects.items[2]` | card 3 | Northwind Echo / INSTALLATION · SOUND | 14 / 20 |
| `projects.items[3]` | card 4 | Paper Comet / INTERACTIVE · CAMPAIGN | 11 / 22 |
| `projects.items[4]` | card 5 | Halcyon Bench / REAL-TIME · R&D | 13 / 15 |
| `projects.items[5]` | card 6 | Orbit Choir / WEB · MOTION | 11 / 12 |
| `approach.index` | `#approach .section-index` | 03 — APPROACH | 13 |
| `approach.title` | `.approach-title` | We prototype in the browser before we polish anything | 53 |
| `approach.body` | `.approach-body` | Every project starts as a rough, playable sketch. Clients steer by touching it instead of reading decks, and the craft piles on once the idea holds. | 148 |
| `approach.progress` | `.approach-progress-label` | DEPTH | 5 |
| `end.title` | `.end-title` | Got a strange idea? Let's build it. | 35 |
| `end.cta` | `#end-section .inline-cta` | Start a project | 15 |
| `end.top_label` | `.back-to-top` aria-label | Back to top | 11 |
| `footer.news_title` | `.footer-news-title` | Notes from the lab | 18 |
| `footer.news_body` | `.footer-news p` | One short email a month: experiments and releases, nothing else. | 64 |
| `footer.news_label` | newsletter `<label>` | Email address | 13 |
| `footer.news_placeholder` | input placeholder | Your email | 10 |
| `footer.news_submit` | submit aria-label | Subscribe | 9 |
| `footer.news_error` | `.newsletter-msg` | Check that address and try again. | 33 |
| `footer.news_success` | `.newsletter-msg` | Thanks, you are on the list. | 28 |
| `footer.contact_label1` | footer label | GENERAL | 7 |
| `footer.contact_email1` | footer link | hello@studio.example | 20 |
| `footer.contact_label2` | footer label | NEW BUSINESS | 12 |
| `footer.contact_email2` | footer link | projects@studio.example | 23 |
| `footer.studio_label` | footer label | STUDIO | 6 |
| `footer.address1` | `.footer-address` line 1 | Unit 4, Harbour Yard | 20 |
| `footer.address2` | `.footer-address` line 2 | Northbridge, Elsewhere | 22 |
| `footer.status` | `.status-text` | OPEN — {time} LOCAL | 19 |
| `footer.status_nojs` | `.status-text` without JS | OPEN WEEKDAYS | 13 |
| `footer.legal` | `.footer-legal` | © 2026 LUSION — SAMPLE BUILD | 28 |
| `footer.social1` | social link | X / Twitter | 11 |
| `footer.social2` | social link | Instagram | 9 |
| `footer.social3` | social link | LinkedIn | 8 |
| `video.title` | `#video-overlay-title` | Studio reel | 11 |
| `video.play` / `video.pause` | `.video-play` aria-label | Play / Pause | 4 / 5 |
| `video.mute` / `video.unmute` | `.video-mute` text | MUTE / UNMUTE | 4 / 6 |
| `video.close` | `.video-close` aria-label | Close reel | 10 |
| `nav.hero` … `nav.footer` | `data-nav-label` | INTRO, STUDIO, REEL, WORK, APPROACH, CONTACT, FOOTER | — |

Project names, the address and the emails are fictional. The only real name in the copy is the studio wordmark.

---

## Information Architecture

Observed routes: `/` (the only route fully captured), `/about` (via `#about-us`), `/projects`, `/contact` (the talk button opens a contact panel), `/labs` (sibling R&D site), `/website` (meta reference). The homepage project list referenced ten project IDs (e.g. a train world, an AI product, a car dream machine), implying a ten-item featured grid.

The sample represents `/` only:

| Original destination | Build link |
| --- | --- |
| Home | `#hero` |
| About | `#featured` |
| Projects / project detail | `#projects` / `#` (cards) |
| Labs | `#` |
| Contact / talk panel | `#footer-section` |
| Socials | `#` |

All `href="#"` links call `preventDefault()` so the page does not jump to the top.

---

## Accessibility

- **Color contrast (computed):** `#000000`/`#FFFFFF` 21.00; `#5B5E6B`/`#FFFFFF` 6.45; `#5B5E6B`/`#F0F1FA` 5.73; `#000000`/`#E4E6EF` 16.86; `#FFFFFF`/`#2B2E3A` 13.51; `#FFFFFF`/`#1A2FFB` 7.39; `#FFFFFF`/`#000000` 21.00; `#9EA1AE`/`#000000` 8.16; `#FFFFFF`/`#121416` 18.46; `#9EA1AE`/`#121416` 7.18; `#C1FF00`/`#34393F` 9.75; `#E90000`/`#FFFFFF` 4.70. Avoided pairings: `#FF4C41` as text anywhere (3.30 on white); `#E90000` on `#121416` (3.93); `#1A2FFB` outline on black (2.84).
- **Focus indicators:** the original sets `*:focus { outline: 0 }` with no replacement (observed miss). The build MUST use:

```css
:focus { outline: none; }
:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; }
[data-theme="dark"] :focus-visible,
#video-overlay :focus-visible,
html:not(.is-white-bg) #site-header :focus-visible { outline-color: var(--color-white); }
```

  Blue ring on white = 7.39:1; white ring on black = 21:1.
- **Keyboard:** tab order = skip link → wordmark → talk → menu → sound → labs → main content in DOM order → footer → scroll nav. Menu: focus moves to the first link on open, Tab cycles inside menu + button, Escape closes and returns focus to `#header-menu-btn`. Video overlay: `role="dialog"`, `aria-modal="true"`, focus on close button, trap inside, Escape closes, focus returns to `.reel-media`. Every clickable is a native `<a>` or `<button>`.
- **Skip link (not observed; added):** `a.skip-link[href="#main"]` `position: fixed; top: var(--space-3); left: var(--space-3); z-index: var(--z-skip); padding: var(--space-3) var(--space-4); background: var(--color-black); color: var(--color-white); border-radius: var(--radius-pill); transform: translateY(-200%);` and `:focus-visible` → `transform: none`. `#main` has `tabindex="-1"`.
- **Landmarks:** `header#site-header` (banner), `nav#menu-panel[aria-label="Main"]`, `main#main`, `footer#footer-section` (contentinfo). Each `section` has `aria-labelledby` pointing to its heading id (`hero-title`, `featured-title`, `reel-title`, `projects-title`, `approach-title`, `end-title`).
- **Headings:** one `h1` (hero). Section titles are `h2`; project titles `h3`; footer newsletter title `h2`.
- **Split text:** headings keep an `aria-label` with the full sentence; generated spans are `aria-hidden="true"`.
- **Motion:** see Motion & Interaction → Reduced motion. Nothing flashes more than 3 times per second.
- **Alt text:** no `<img>` in the build. Decorative canvases, crosses, panels and card art are `aria-hidden="true"`. `.reel-media` has an `aria-label`; icon-only buttons have `aria-label`s from the copy deck.
- **Forms:** newsletter input has a visually hidden `<label>`, `autocomplete="email"`, `aria-describedby` pointing to `.newsletter-msg`, which is `aria-live="polite"`.
- **Where the original falls short:** no focus ring (fixed above), no skip link (added), no reduced-motion handling (added), sound effects on hover without a visible default-off state (build: sound off by default and silent), `font-display: block` hiding text (build: `swap`).

---

## Build Specification

### Files

- `showcase/html/lusion/index.html` — links `../../css/lusion/style.css` and `../../js/lusion/script.js` (two levels up, exactly).
- `showcase/css/lusion/style.css` — order: tokens (`:root` exactly as in Design Tokens) → reset/base → typography utilities → layout (`.section`, `.section-inner`) → components (pill, inline CTA, menu, cross, cards, newsletter, status pill, cursor, overlay) → sections in DOM order → states (`html.js`, `.is-in`, `.is-open`, `html.no-webgl`) → media queries (1280, 812, 560, 400, 380, ultra-wide) → reduced motion.
- `showcase/js/lusion/script.js` — one IIFE `(function () { "use strict"; … })();`, no modules, no build step.

### Head

```html
<!doctype html>
<html lang="en" class="is-loading is-white-bg">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lusion — studio sample build</title>
  <meta name="description" content="A one-page study of a 3D web studio homepage: monochrome stage, giant type and a scroll-driven WebGL scene.">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%231A2FFB'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/lusion/style.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="../../js/lusion/script.js" defer></script>
</head>
```

(`meta.title` in the copy deck is the `<title>` text.)

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write the `<head>` exactly as above and the full DOM skeleton from Page Blueprint, filling every text node from the Copy deck (no other text).
2. Paste the `:root` block from Design Tokens, then the base reset (`box-sizing: border-box`, margins 0, `body { font: 400 var(--fs-body)/var(--lh-body) var(--font-sans); background: var(--bg-base); color: var(--text-primary); -webkit-font-smoothing: antialiased; }`).
3. Build `.section` / `.section-inner` grid and section backgrounds with `data-theme`; check the desktop grid at 1440 (12 × 81.6px, 28.8px gaps, 72px gutters).
4. Style sections in DOM order (hero → footer) with the grid placements from the tables; confirm the hero title starts on column 4 and is left-aligned.
5. Build components: pills (with text roll), inline CTA, menu panel + links, crosses, project cards + six card recipes, sound button, newsletter, status pill, back-to-top, scroll nav, video overlay.
6. Add the fixed header and theme classes (`html.is-white-bg`), and the skip link + focus styles.
7. Write the JS bootstrap, split text and the preloader (count + exit).
8. Add IntersectionObserver reveals (char, word, fade-up, card-in, media-in, end-rules).
9. Add menu behavior (toggle, Escape, outside click, focus trap) and the transition-overlay jump.
10. Add the WebGL scene (hero figure, cage, shards; tunnel; loop; pause; fallback). Test with the Three.js `<script>` removed to verify `html.no-webgl`.
11. Add reel poster canvas, custom cursor and video overlay (fake playback, focus trap).
12. Add scroll nav, newsletter validation, footer clock, back-to-top.
13. Add all media queries (1280 → 380, ultra-wide) and the touch rules; test 1440, 1024, 768, 375 and 320 widths.
14. Add reduced-motion CSS + JS paths; run `node tests/run-tests.js --slug lusion`.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the original site.
- Do not reuse the original headings (its statement, tunnel and closing lines); use only the Copy deck.
- Do not put `Aeonik`, `LusionMono` or `IBMPlexMono` (no space) in any `font-family` stack — the build cannot load them. Use exactly `--font-sans` and `--font-mono`.
- Do not center the hero title or the featured/reel/approach headings; only `#end-section` is centered. The hero `h1` starts at grid column 4 on desktop.
- Do not wrap the hero in `display: flex; align-items: center; text-align: center`.
- Do not widen the gutter on tablet (no `max(6vw, 60px)`): it is 25px at `≤ 812px`.
- Do not load Three.js from any path other than the r128 cdnjs URL, and do not use r150+ APIs (`outputColorSpace`, `CapsuleGeometry`).
- Do not use `mix-blend-mode` on the header wordmark; switch its color with `html.is-white-bg`.
- Do not use magenta `#FF00FF` or purple text; purple appears only as light/gradient color.
- Do not add a `<video>`, `<audio>` or any sound playback.
- Do not leave `:focus { outline: 0 }` without the `:focus-visible` rule from Accessibility.
- Do not give every section the same padding and background — follow the per-section box rules (`#hero` and `#approach` transparent).
- Do not add box-shadows other than `--shadow-chip`.
- Do not hide content when JS is off: reveal start states apply only under `html.js`.

---

## Acceptance Criteria

### Visual
- [ ] At 1440×900, `#hero h1` computes to Inter Tight 400, 72px, line-height 75.6px (1.05), letter-spacing −1.44px, color `#000000`, left-aligned, and its left edge sits at x = 72 + 3 × (81.6 + 28.8) = 403.2px (±2px).
- [ ] At 1440 wide, `.featured-title` computes to 144px, weight 400, line-height 144px; its second `.line` is indented 25 % of the content width.
- [ ] At 1440 wide, `.reel-title` and `.approach-title` compute to 115.2px.
- [ ] `.project-item-line-2` computes to 43.2px at 1440 and 24px at 375.
- [ ] `#featured` and `#projects` backgrounds are `#FFFFFF`; `#reel` is `#000000`; `#end-section` and `#footer-section` are `#121416`.
- [ ] `.header-talk` rests at `#2B2E3A` with white text and turns `#1A2FFB` on hover within 400ms; its dot scales to 1.15.
- [ ] `#header-menu-btn` rests at `#E4E6EF`, `border-radius` 100px, height 44px at 1440.
- [ ] Project thumbnails have `aspect-ratio` 20 / 13 and `border-radius` 15px; six distinct gradient recipes are visible.
- [ ] The only `box-shadow` values in the CSS are `--shadow-chip` and the focus/error rings.
- [ ] At least 10 `.cross` elements render as 11×11px plus signs with 1px arms.
- [ ] `.status-dot` is `#C1FF00` on a `#34393F` pill and pulses.

### Structure
- [ ] The page has exactly one `h1`, and sections appear in the order hero, featured, reel, projects, approach, end-section, then `footer#footer-section`.
- [ ] Every `section` has `data-theme` and `aria-labelledby`.
- [ ] `index.html` links `../../css/lusion/style.css` and `../../js/lusion/script.js`, loads the exact Google Fonts URL from Typography and the Three.js r128 cdnjs URL, and nothing else external.
- [ ] `:root` contains every token from Design Tokens with identical names and values (uppercase hex).
- [ ] No text from the original site appears; all visible strings match the Copy deck.
- [ ] `tests/run-tests.js --slug lusion` passes (HTML ≥ 100, CSS ≥ 300, JS ≥ 100 lines, `node --check` OK).

### Behavior
- [ ] On load, `#preloader` shows a black screen counting `000` → `100` in ~1.5s, then slides up (800ms) and is set `hidden`; `html` ends with `is-ready`.
- [ ] After the preloader, the hero title's characters rise from their line masks one by one (20ms stagger) within ~1.8s.
- [ ] Scrolling `#featured` into view reveals its title word by word (60ms stagger); the reveal runs once.
- [ ] With Three.js loaded, `#webgl-canvas` shows a white sphere head with a blue visor inside a dark wireframe icosahedron, surrounded by pale shards, slowly rotating.
- [ ] Moving the mouse over the hero shifts the 3D camera (parallax); scrolling down lifts and shrinks the figure.
- [ ] Scrolling through `#approach` moves the camera down a black tunnel of dark blocks and blue rings, and `.approach-progress-fill` grows from 0 to 1.
- [ ] Removing the Three.js script adds `html.no-webgl`, hides the canvas, shows the hero and tunnel CSS fallbacks, and logs no errors.
- [ ] Clicking `#header-menu-btn` opens `#menu-panel`, sets `aria-expanded="true"`, changes the label to "Close" and focuses the first link; Escape closes it and returns focus to the button.
- [ ] Hovering a `.menu-link` grows a `#1A2FFB` pill behind it and turns its text white.
- [ ] `html.is-white-bg` is present over light sections and absent over `#reel`, `#approach`, `#end-section` and the footer; the wordmark turns white over dark sections.
- [ ] Clicking `.reel-media` opens `#video-overlay` (dialog), focus lands on the close button, the progress bar advances, and Escape closes it and refocuses `.reel-media`.
- [ ] Submitting the newsletter with "abc" shows the error message without reloading; a valid address shows the success message and clears the field.
- [ ] `#header-sound-btn` toggles `aria-pressed` and animates its bars; no audio plays.

### Responsive
- [ ] At 320px wide there is no horizontal scrollbar (`document.documentElement.scrollWidth === 320`).
- [ ] At 375px the hero h1 is 40px, spans the full content width (25px gutters) and stays left-aligned.
- [ ] At 768px `.project-list` is one column and `#scroll-nav` is not displayed.
- [ ] At 560px the `.header-labs` link is hidden and pills are 36px tall; at 380px the sound button is hidden.
- [ ] At 1280px the hero h1 spans columns 3–9.
- [ ] On a touch device (`hover: none`) project title arrows are visible without hover and no custom cursor appears.

### Accessibility
- [ ] Tabbing from page load focuses the skip link first; activating it moves focus to `#main`.
- [ ] Every focusable element shows a 2px outline (`#1A2FFB` on light, `#FFFFFF` on dark) with 3px offset on `:focus-visible`.
- [ ] With `prefers-reduced-motion: reduce`, the preloader does not count, text appears without movement, the 3D scene is static, and `#approach` is not taller than its content.
- [ ] All icon-only buttons (`#header-sound-btn`, `.back-to-top`, `.video-close`, `.newsletter-submit`) have accessible names.
- [ ] No text/background pairing used in the build is below 4.5:1 (checked against the Accessibility list).
- [ ] With JavaScript disabled, all headings and text are visible, the preloader is not shown, and the page scrolls normally.

---

## Sources

- Homepage — https://lusion.co/ (rendered DOM after the Cloudflare check, via the v1 dump)
- CSS bundle — https://lusion.co/_astro/about.CNa9RfUh.css
- JS bundle — https://lusion.co/_astro/hoisted.CJiXW_YI.js
- Site manifest — https://lusion.co/assets/meta/site.webmanifest
- OG image — https://lusion.co/assets/meta/social_sharing.jpg
- Safari pinned tab — https://lusion.co/assets/meta/safari-pinned-tab.svg
- Dump: `tools/tmp/lusion/playwright/homepage.html` and asset folders (v1 inventory)
- Repository files: `websites/lusion/design.md` (v1), `template/design.md` (v2 template), `tests/run-tests.js`, `showcase/html/lusion/index.html`, `showcase/css/lusion/style.css`, `showcase/js/lusion/script.js` (cheap build, read only to find gaps)
- No live URL was opened for v2 (network access to the original is blocked); no repo-root screenshot exists for this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready tokens, Page Blueprint with DOM skeleton, component state tables, Three.js r128 stand-in scene with fallback, copy deck, responsive and accessibility rules, acceptance criteria. Resolved: light base is `#FFFFFF` (not `#F0F1FA`); dropped the contradictory `max(6vw, 60px)` mid gutter.
- 2026-06-19 — Initial draft by design.md-gen (Lusion batch).
