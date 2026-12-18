# Active Theory — design.md

> A structured design specification of **https://activetheory.net**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/active-theory/` (gitignored)
> **Build target:** `showcase/html/active-theory/index.html`, `showcase/css/active-theory/style.css`, `showcase/js/active-theory/script.js`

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

Active Theory's site is the portfolio of a creative-technology production
studio, delivered as one full-bleed black WebGL stage instead of a stack of
HTML sections: a tiny cyan loader (three blinking dots and a blinking
caret) gives way to a realtime 3D scene, the studio's work is browsed as a
reel of floating project panes, and project detail and contact open as
overlays on top of the same stage. Almost nothing is ordinary DOM — the
in-house "Hydra" framework draws type, panes and UI into the canvas — and
almost nothing is copy: the visual system is pure black `#000000`, white
type, a short neutral ramp (`#161616` → `#CCCCCC`), one azure accent
`#1A6DEA` with its lighter steps `#3787FF` and `#79AEFF`, a cyan `#00FFFF`
used only in the loader, one geometric sans (NB Architekt, self-hosted) in
300/400/700, small radii (4/6/8/12px), a 10px spacing base, a 4px frosted
backdrop blur on overlays, and a fast-out brand easing
`cubic-bezier(.17,.4,.02,.99)`.

**Category:** Marketing / Portfolio (creative-tech studio)
**Primary surface observed:** Homepage (`/`) — single full-bleed canvas `#Stage`; fallback page `/unsupported.html`
**Tone:** confident, technical, restrained; motion and texture instead of words
**Framework detected (if any):** in-house "Hydra" (custom JS app engine wrapping a Three.js subset, WebGL2, a TweenManager and a Web Worker); no React/Vue/Next/Nuxt; no GSAP

### Signature traits (must survive any rebuild)

1. A black, full-viewport, always-moving stage behind everything: the
   build draws a slowly rotating 3D point field on a fixed `<canvas>`
   (Canvas 2D with manual perspective projection, spec) that reacts to
   the pointer and to scroll, on `#000000`.
2. Restraint in color: black ground, white type, one azure accent family
   (`#1A6DEA` fills, `#79AEFF` text and focus), cyan `#00FFFF` used only
   in the loader. No gradients on UI chrome, no other hues except inside
   the fictional project cover art.
3. The loader: three 4px cyan dots flashing in sequence (delays 0s /
   0.5s / 1.5s, 1.5s alternate) beside an 8px blinking cyan caret and a
   13px label, centered on black.
4. One geometric sans everywhere (build: Jost 300/400/700, spec
   substitute for NB Architekt), small sizes for chrome (12–14px,
   uppercase with 0.2rem tracking for HUD labels) and a light, tightly
   tracked display size for the few headlines.
5. A minimal floating HUD over the stage: brand mark top-left, three
   uppercase links and a sound toggle top-right, a reel counter
   bottom-left — no solid header bar, no footer chrome over the stage.
6. Work as a reel of six large panes, one per viewport, that tilt back in
   3D (`rotateX` up to 14deg, spec) when off-center and settle flat when
   centered.
7. Overlays (project detail, contact) are dark panels (`#161616`, 1px
   `#363636` border, 12px radius) over a `blur(4px)` backdrop, opened by
   hash (`#work/<slug>`, `#contact`) and titled `<Project> · <Studio>`.
8. A 30px-tall uppercase ticker strip that scrolls with
   `translate3d(-100%,0,0)` and brightens chips from dim to full on hover
   over 0.4s.
9. Motion uses the brand ease `cubic-bezier(.17,.4,.02,.99)` for UI and
   easeOutCubic for transitions; durations cluster at 300 / 600 / 1200ms.

### What the sample build is (and is not)

The sample is one static page (HTML + CSS + one vanilla JS file) that
reproduces the original's look, layering and motion vocabulary with a
2D-canvas stand-in for the WebGL scene and a real, accessible DOM for
every piece of text. It is NOT a WebGL engine, does not load Three.js or
any CDN script, has no audio files, no video, no 3D models, no AI chat
assistant, no `?playground` debug editor and no real routing. The studio
name, projects, clients and all copy are fictional ("Vantage Loop").
Where the original draws text into the canvas, the build renders it as
DOM over the canvas (spec) so it can be read, selected and focused.

---

## Visual Language

### Color

All UI values below come from the inline `<style>` of the homepage, the
`unsupported.html` stylesheet and the `--color-*` token block inside
`assets/js/app.<cache>.js` (as recorded in v1). The site is dark-only:
there is no light theme and no `prefers-color-scheme` handling.

| Role | Token (build) | Value | Original token / source | Notes |
| --- | --- | --- | --- | --- |
| Stage / page background | `--bg` | `#000000` | `--color-black`, inline `background:#000` on `#Stage`, `body`, `html` | never changes |
| Panel surface | `--surface-1` | `#161616` | `--color-neutral-10` | overlay panels |
| Raised surface | `--surface-2` | `#272727` | `--color-neutral-20` | chips, hovered rows |
| Higher surface | `--surface-3` | `#303030` | `--color-neutral-30` | pressed chips |
| Hairline / divider | `--line` | `#363636` | `--color-neutral-40` | 1px borders |
| Muted (decorative only) | `--text-muted` | `#737373` | `--color-neutral-70` | icons only; 4.43:1 on black — never body text |
| Secondary text | `--text-3` | `#8B8C8A` | `--color-neutral-80` | meta, captions |
| Tertiary / lede text | `--text-2` | `#CCCCCC` | `--color-neutral-90` | ledes, nav at rest |
| Primary text | `--text` | `#FFFFFF` | `--color-white` | headlines, body |
| Accent fill | `--accent` | `#1A6DEA` | `--color-accent-50` | primary button fill, active bars; not for small text on black |
| Accent hover | `--accent-2` | `#3787FF` | `--color-accent-60` | button hover fill |
| Accent text / focus | `--accent-3` | `#79AEFF` | `--color-accent-80` | links, active nav underline, focus ring |
| Accent wash | `--accent-wash` | `rgba(26, 109, 234, 0.24)` | `--color-highlight-transparent` | stage glow, selection |
| Loader signal | `--signal` | `#00FFFF` | inline in loader CSS | loader dots and caret ONLY |
| Loader signal dim | `--signal-dim` | `rgba(200, 255, 255, 0.2)` | inline in loader CSS | dot rest state |
| Error | `--error` | `#E64040` | `--color-error-60` | not used on the sample page; reserved |
| Soft outline | `--line-soft` | `rgba(255, 255, 255, 0.1)` | inline `1px solid rgba(255,255,255,.1)` | ticker band, sound toggle ring |
| Strong outline | `--line-strong` | `rgba(255, 255, 255, 0.3)` | inline `2px solid rgba(255,255,255,.3)` | ghost button border |
| Backdrop tint | `--backdrop` | `rgba(0, 0, 0, 0.6)` (spec) | — | dialog `::backdrop` under the 4px blur |

Cover-art colors (spec): the six fictional project covers in the
Substitution plan reuse swatches that appear in the original bundle's
color-picker palette — `#0B1E3A` (spec, deep navy), `#F4EE42`, `#FDB460`,
`#FFDE7B`, `#ACE6E8`, `#77C4D9`, `#F44141`, `#060606` — so the reel has
color without inventing a new palette. They appear ONLY inside
`.pane__media` and the dialog media, never on text or chrome.

Contrast pairings used by the build (computed with the WCAG 2.x formula):

| Foreground | Background | Ratio | Use | Verdict |
| --- | --- | --- | --- | --- |
| `#FFFFFF` | `#000000` | 21.00:1 | headlines, body | AAA |
| `#CCCCCC` | `#000000` | 13.08:1 | lede, nav at rest | AAA |
| `#8B8C8A` | `#000000` | 6.22:1 | meta, captions, counter | AA (AAA large) |
| `#79AEFF` | `#000000` | 9.31:1 | links, active nav, focus ring | AAA |
| `#3787FF` | `#000000` | 6.07:1 | hover state of fills only | AA |
| `#1A6DEA` | `#000000` | 4.42:1 | fills / 3:1 UI only — NOT text under 24px | fails AA small text |
| `#737373` | `#000000` | 4.43:1 | decorative icons only | fails AA small text |
| `#00FFFF` | `#000000` | 16.75:1 | loader dots and caret (non-text) | ≥ 3:1 UI |
| `#E64040` | `#000000` | 5.17:1 | reserved error text | AA |
| `#FFFFFF` | `#1A6DEA` | 4.75:1 | primary button label | AA |
| `#FFFFFF` | `#161616` | 18.10:1 | dialog headings and body | AAA |
| `#CCCCCC` | `#161616` | 11.27:1 | dialog paragraph | AAA |
| `#8B8C8A` | `#161616` | 5.36:1 | dialog meta labels | AA |
| `#79AEFF` | `#161616` | 8.02:1 | dialog email link, focus ring | AAA |
| `#FFFFFF` | `#272727` | 14.94:1 | role chips | AAA |
| `#8B8C8A` | `#272727` | 4.42:1 | (avoid) | fails — chips use `#FFFFFF` |
| `#FFFFFF` at 40% = `#666666` | `#000000` | 3.66:1 | ticker chips at rest (decorative, `aria-hidden`; the same words exist in the capability list) | decorative only |

Corrections to v1: v1 gave `#E64040` on black as ~4.9:1 (it is 5.17:1),
cyan as ~12.6:1 (16.75:1) and `#79AEFF` as ~9.4:1 (9.31:1). v1's focus
style (`1px solid #1A6DEA`, 4.42:1, offset 0) is too thin for a sample
page; the build uses a 2px `#79AEFF` ring (spec).

### Typography

The original uses one family on every public surface: `nbarchitekt`
(NB Architekt Std), self-hosted as static Light 300, Regular 400 and
Bold 700 (woff2/woff/otf each; only the Regular woff2, 19,428 B, is in
the dump), with the stack `"nbarchitekt", Helvetica, Arial, sans-serif`.
`Manrope` and `Courier New` appear only in the hidden debug panel. Most
visible type on the live homepage is drawn into the WebGL canvas, so
only a few DOM sizes were observed: the unsupported-page `h1` at 18px
with `opacity: 0.8`, loader text at 13px, UI labels at 12px
(`--font-size-base`), plus hard-coded 14 / 11 / 10px, a single
`letter-spacing: 0.2rem` label, a single `text-transform: uppercase`
chip label and weights 400 / 600 / 700. Every size below that is not in
that list is marked (spec).

**Build substitute (spec):** Jost from Google Fonts, weights 300, 400 and
700 only. NB Architekt is a geometric, circle-and-line construction sans
with single-storey forms and generous proportions; Jost (a Futura-model
geometric) is the closest freely hostable match and ships the same three
weights, so the original's 300/400/700 hierarchy maps one to one. The
original's weight 600 (UI labels) maps to Jost 400 + tracking, because
the build loads no 600 (spec).

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;700&display=swap" rel="stylesheet">
```

Font stack token: `--font: "Jost", "nbarchitekt", Helvetica, Arial, sans-serif;`
(the original family name stays second so a machine that happens to have
it installed is not penalised; nothing loads it).

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (intro `h1`) (spec) | Jost | 300 | `clamp(40px, 5vw, 64px)` → 64px @1440, 40px @375 | 1.05 | -0.02em |
| Section heading `h2` (spec) | Jost | 300 | `clamp(32px, 4vw, 56px)` → 56px @1440, 32px @375 | 1.1 | -0.02em |
| Project title `h3` (spec) | Jost | 400 | `clamp(28px, 3.2vw, 48px)` → 46.08px @1440, 28px @375 | 1.05 | -0.015em |
| Dialog title `h2` (spec) | Jost | 400 | `clamp(28px, 3vw, 40px)` → 40px @1440 | 1.1 | -0.015em |
| Lede (spec) | Jost | 300 | 18px | 1.6 | 0 |
| Body | Jost | 300 | 16px | 1.6 | 0 |
| Body small / meta | Jost | 400 | 14px | 1.5 | 0.01em |
| HUD label / nav / eyebrow | Jost | 400 | 12px | 1.3 | 0.2rem (3.2px), uppercase |
| Button | Jost | 400 | 14px | 1.2 | 0.01em |
| Ticker chip | Jost | 400 | 12px | 30px | 0.1em (spec), uppercase |
| Loader label | Jost | 400 | 13px | 1 | 0.01em |
| Reel counter | Jost | 400 | 12px | 1.3 | 0.2rem, tabular-nums |
| Noscript message | Jost | 400 | 20px | 1.4 | 0 |
| Unsupported headline (reference) | nbarchitekt | 700 (UA `h1`) | 18px, `opacity: 0.8` | normal | normal |

Rules:

- `font-synthesis: none` on `html` so no fake bold or italic appears.
- `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;`
  (white on black).
- Numbers in the counter and the loader percentage use
  `font-variant-numeric: tabular-nums` (spec) so they do not jitter.
- Headlines never exceed 14ch wide; body copy never exceeds 60ch.
- No italic anywhere; no weight above 700; no font other than Jost.

### Spacing & radius

- **Base unit:** 10px (`--spacing`, observed); secondary 8px
  (`--spacing-small`, observed). Observed scale also includes 4, 5, 12,
  14, 16, 20, 22, 24, 32 and 96px.
- **Build scale (spec, drawn from the observed values):**
  `--space-1: 4px`, `--space-2: 8px`, `--space-3: 10px`,
  `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`,
  `--space-7: 48px`, `--space-8: 96px`, `--space-9: 160px`.
- **Gutter (spec):** `--gutter: clamp(16px, 2.5vw, 24px)` → 24px at
  1440, 16px at 375 and 320. All HUD corners sit at `--gutter` from the
  viewport edge plus the matching `env(safe-area-inset-*)`.
- **Radii (observed):** `--radius-xs: 4px` (chips), `--radius-sm: 6px`
  (buttons, inputs), `--radius-md: 8px` (default, media inside panels),
  `--radius-lg: 12px` (overlay panels), `--radius-round: 50%` (dots,
  sound toggle).
- **Reel panes (spec):** `--radius-md` (8px) on `.pane__media`.
- **Shadows:** none on the public surface. The only glow is the loader
  dot halo `0 1px 6px #00FFFF` (observed). The build adds no other
  `box-shadow`.
- **Borders:** 1px solid `#363636` on panels; 1px `rgba(255,255,255,0.1)`
  on the ticker band and sound toggle; 2px `rgba(255,255,255,0.3)` on the
  ghost button (observed values).

### Iconography

The original ships a handful of monochrome UI icons
(`assets/images/ui/arrow.png`, `close.svg`, `globe.png`, `ig.png`,
`in.png`, `star.png`, `tw.png`) at about 20–24px, recolored to the
current text color. The build draws its own inline SVGs (spec), 1.5px
strokes, `stroke="currentColor"`, `fill="none"`, round caps, no external
files. Every icon is `aria-hidden="true"` and `focusable="false"`; the
control around it carries the accessible name.

| Icon | Size | SVG (exact) | Used in |
| --- | --- | --- | --- |
| Studio mark (spec) | 25px (observed small `--logo-size: 25px`) | `<svg viewBox="0 0 24 24" width="25" height="25"><circle cx="12" cy="12" r="9.25" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>` | `.brand` |
| Arrow right | 20px | `<svg viewBox="0 0 20 20" width="20" height="20"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>` | intro CTA, "Next" |
| Arrow left | 20px | same path mirrored: `<path d="M16 10H5M9 5.5 4.5 10 9 14.5" …/>` | "Previous" |
| Arrow down | 20px | `<path d="M10 4v11M5.5 11 10 15.5 14.5 11" …/>` | scroll hint |
| Close | 20px | `<svg viewBox="0 0 20 20" width="20" height="20"><path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>` | dialog close |
| Sound bars | 16px | `<svg viewBox="0 0 16 16" width="16" height="16"><rect class="bar" x="2" y="6" width="2" height="4" rx="1" fill="currentColor"/><rect class="bar" x="7" y="3" width="2" height="10" rx="1" fill="currentColor"/><rect class="bar" x="12" y="5" width="2" height="6" rx="1" fill="currentColor"/></svg>` | sound toggle |

Favicon (spec): data URI of the studio mark, white on transparent:
`<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='9.25' fill='none' stroke='%23FFFFFF' stroke-width='1.5'/%3E%3Ccircle cx='12' cy='12' r='2.5' fill='%23FFFFFF'/%3E%3C/svg%3E">`

### Visual effects

- `backdrop-filter: blur(4px)` (observed, 2×) on overlay backdrops —
  build: on `dialog::backdrop` with the `--backdrop` tint.
- `mix-blend-mode: color-dodge` and `plus-lighter` are observed on
  highlights over canvas content; the build uses neither on text (they
  make contrast unpredictable) and uses `globalCompositeOperation =
  "lighter"` inside the canvas for the accent glow only (spec).
- `filter: brightness(0.8) → brightness(1)` on hover (observed) — build:
  on `.pane__media` hover/focus, 0.1s linear (observed timing).
- A static radial vignette over the canvas (spec):
  `radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.75) 100%)`.

---

## Design Tokens

Paste this block first in `style.css`. It is the only `:root` block;
responsive values are expressed with `clamp()` so no media query redefines
tokens.

```css
:root {
  /* color — UI */
  --bg: #000000;
  --surface-1: #161616;
  --surface-2: #272727;
  --surface-3: #303030;
  --line: #363636;
  --line-soft: rgba(255, 255, 255, 0.1);
  --line-strong: rgba(255, 255, 255, 0.3);
  --text: #FFFFFF;
  --text-2: #CCCCCC;
  --text-3: #8B8C8A;
  --text-muted: #737373;        /* decorative icons only */
  --accent: #1A6DEA;            /* fills only */
  --accent-2: #3787FF;          /* fill hover */
  --accent-3: #79AEFF;          /* accent text + focus */
  --accent-wash: rgba(26, 109, 234, 0.24);
  --signal: #00FFFF;            /* loader only */
  --signal-dim: rgba(200, 255, 255, 0.2);
  --error: #E64040;
  --backdrop: rgba(0, 0, 0, 0.6);
  --focus-ring: #79AEFF;

  /* color — fictional cover art (spec) */
  --art-navy: #0B1E3A;
  --art-ink: #060606;
  --art-lemon: #F4EE42;
  --art-apricot: #FDB460;
  --art-butter: #FFDE7B;
  --art-foam: #ACE6E8;
  --art-lagoon: #77C4D9;
  --art-signal-red: #F44141;

  /* type */
  --font: "Jost", "nbarchitekt", Helvetica, Arial, sans-serif;
  --fs-display: clamp(40px, 5vw, 64px);
  --fs-h2: clamp(32px, 4vw, 56px);
  --fs-h3: clamp(28px, 3.2vw, 48px);
  --fs-dialog: clamp(28px, 3vw, 40px);
  --fs-lede: 18px;
  --fs-body: 16px;
  --fs-small: 14px;
  --fs-loader: 13px;
  --fs-label: 12px;
  --fs-noscript: 20px;
  --lh-tight: 1.05;
  --lh-heading: 1.1;
  --lh-body: 1.6;
  --lh-label: 1.3;
  --track-display: -0.02em;
  --track-title: -0.015em;
  --track-label: 0.2rem;
  --track-chip: 0.1em;

  /* space */
  --spacing: 10px;
  --spacing-small: 8px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 10px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 96px;
  --space-9: 160px;
  --gutter: clamp(16px, 2.5vw, 24px);
  --measure: 60ch;
  --headline-measure: 14ch;

  /* size */
  --logo-size: 25px;
  --dot-size: 4px;
  --caret-width: 8px;
  --hud-height: 44px;
  --tap: 44px;
  --ticker-height: 30px;
  --pane-width: min(72vw, 1080px);
  --pane-ratio: 16 / 9;
  --panel-width: min(960px, calc(100% - 32px));
  --panel-width-narrow: min(560px, calc(100% - 32px));

  /* radius */
  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-round: 50%;

  /* motion */
  --ease-brand: cubic-bezier(.17, .4, .02, .99);
  --ease-out-cubic: cubic-bezier(.33, 1, .68, 1);
  --ease-out-quint: cubic-bezier(.22, 1, .36, 1);
  --ease-out: ease-out;
  --dur-fast: 200ms;
  --dur-base: 300ms;
  --dur-chip: 400ms;
  --dur-medium: 600ms;
  --dur-slow: 800ms;
  --dur-long: 1200ms;
  --dur-fade-in: 2s;
  --dur-loader-cycle: 1.5s;
  --dur-ticker: 36s;            /* spec */

  /* layers */
  --z-stage: 0;
  --z-vignette: 1;
  --z-content: 2;
  --z-hud: 20;
  --z-skip: 200;
  --z-loader: 100;

  /* safe area (observed: feature-detect div exposes these) */
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
}
```

Resolved values the Acceptance Criteria rely on:

| Token | 320 | 375 | 768 | 1440 | 1920 |
| --- | --- | --- | --- | --- | --- |
| `--gutter` | 16px | 16px | 19.2px | 24px | 24px |
| `--fs-display` | 40px | 40px | 40px | 64px | 64px |
| `--fs-h2` | 32px | 32px | 32px | 56px | 56px |
| `--fs-h3` | 28px | 28px | 28px | 46.08px | 48px |
| `--fs-dialog` | 28px | 28px | 28px | 40px | 40px |
| `--pane-width` | 230.4px → overridden to `100%` ≤ 560 | 270px → `100%` | 552.96px | 1036.8px | 1080px |

---

## Layout & Grid

The original is a single full-bleed canvas with absolutely positioned
overlays; there is no 12-column grid and no CSS breakpoint on the public
surface (breakpoints are JS labels XS/MD/LG/XL). The build keeps the
layering but uses normal document flow for the readable content:

1. **Stage layer** — `canvas#stage`, `position: fixed; inset: 0;
   z-index: var(--z-stage)`, plus `div.stage-vignette` (`fixed`, inset
   0, `z-index: 1`, `pointer-events: none`) and `div.stage-fallback`
   (same box, shown only when the canvas cannot draw).
2. **Content layer** — `main#main` in normal flow, `position: relative;
   z-index: var(--z-content)`, transparent background so the stage shows
   through. Sections are full width (`width: 100%`, never `100vw`).
3. **HUD layer** — `header.hud` (top) and `div.hud-index` (bottom-left),
   `position: fixed; z-index: var(--z-hud)`, `pointer-events: none` on
   the wrapper and `pointer-events: auto` on its controls.
4. **Overlay layer** — native `<dialog>` elements (top layer; no
   z-index needed).
5. **Loader** — `div#loader`, `position: fixed; inset: 0;
   z-index: var(--z-loader)`.

- **Max widths:** headline 14ch; body 60ch; panes `--pane-width`
  (1080px cap); dialog panel 960px (narrow 560px).
- **Horizontal rhythm:** every section uses `padding-inline:
  calc(var(--gutter) + var(--safe-left))` / `+ var(--safe-right)`.
- **Vertical rhythm:** sections use `--space-9` (160px) block padding at
  ≥ 900px wide, `--space-8` (96px) below (spec).
- **Overflow:** `html, body { overflow-x: clip; }` (spec) and nothing may
  exceed the viewport width at 320px.

| Layer | Element | z-index | Position |
| --- | --- | --- | --- |
| Stage | `canvas#stage` | 0 | fixed, inset 0 |
| Vignette | `div.stage-vignette` | 1 | fixed, inset 0 |
| Content | `main#main`, `footer.site-footer` | 2 | relative |
| HUD | `header.hud`, `div.hud-index` | 20 | fixed |
| Loader | `div#loader` | 100 | fixed, inset 0 |
| Skip link | `a.skip-link` | 200 | fixed when focused |
| Dialogs | `dialog.overlay` | top layer | modal |

---

## Page Blueprint

Section order, top to bottom. Heights are at 1440×900 unless stated.

### 1. Skip link (`a.skip-link`)

- First focusable element in `<body>`; text "Skip to content";
  `href="#main"`.
- Hidden off-screen (`position: fixed; top: -100px; left: 16px`) until
  focused, then `top: 16px`, `background: #FFFFFF; color: #000000;
  padding: 8px 16px; border-radius: var(--radius-sm); font-size: 14px;
  z-index: var(--z-skip)`.

### 2. Loader (`#loader`)

- Full-viewport, `background: #000000`, flex centered.
- Row (`.loader__row`, `display: flex; align-items: center; gap: 6px`
  (spec)): three `span.loader__dot` (4×4px, `border-radius: 50%`),
  a `span.loader__caret` (8px wide × 13px tall, observed width 8px), then
  `span.loader__label` 13px `#FFFFFF` with 8px left margin (spec):
  "Loading" + two spaces + a three-digit percentage (`000` → `100`).
- Dots: `animation: dot-flashing 1.5s infinite alternate` with
  `animation-delay: 0s, 0.5s, 1.5s` (observed — the third delay really is
  1.5s, not 1s). Caret: `animation: cursor-blink 1.5s infinite`.
- `role="status"`, `aria-live="polite"`, `aria-label="Loading"`; the
  percentage span is `aria-hidden="true"` so screen readers hear
  "Loading" once, then nothing until the page is ready.
- Exit: `opacity: 1 → 0` over 300ms ease-out, then `hidden`. Total time
  on screen ≤ 1600ms (spec). Under `.no-js` or reduced motion the loader
  is `display: none` from the start.

### 3. Stage (`canvas#stage`, `.stage-vignette`, `.stage-fallback`)

- Fixed full-viewport canvas behind everything, `background: #000000`,
  `aria-hidden="true"`, `tabindex` absent.
- Draws the point field described in Behavior & State → Stage. The
  vignette sits on top of it. `.stage-fallback` (hidden by default)
  shows `radial-gradient(60% 50% at 50% 45%, rgba(26,109,234,0.24) 0%,
  rgba(0,0,0,0) 70%), #000000` when the canvas cannot get a 2D context
  or JS is off.

### 4. HUD top (`header.hud`)

- `position: fixed; top: calc(var(--gutter) + var(--safe-top));
  left: calc(var(--gutter) + var(--safe-left)); right: calc(var(--gutter)
  + var(--safe-right)); height: var(--hud-height); display: flex;
  align-items: center; justify-content: space-between`. No background,
  no border (the stage shows through).
- Left: `a.brand[href="#intro"]` = studio mark (25px) + wordmark
  "Vantage Loop" in 12px uppercase, tracking 0.2rem, `#FFFFFF`, gap 10px.
  `aria-label="Vantage Loop — back to top"`.
- Right: `nav.hud__nav[aria-label="Primary"]` → `ul` with three items:
  `a[href="#work"]` "Work", `a[href="#about"]` "About",
  `button.js-open-contact` "Contact"; then `button.sound-toggle`.
  Items 12px uppercase, tracking 0.2rem, `#CCCCCC`, gap 24px; each has a
  44px tall hit area (`padding-block: 14px`).
- Sound toggle: 44×44px circle, `border: 1px solid var(--line-soft)`,
  `border-radius: 50%`, icon 16px `#CCCCCC`; `aria-pressed="false"`,
  `aria-label="Sound"`.
- A legibility band (spec): `header.hud::before` is a fixed 120px tall
  strip at the top with `linear-gradient(180deg, rgba(0,0,0,0.6) 0%,
  rgba(0,0,0,0) 100%)`, `pointer-events: none`, so HUD text stays
  readable over bright panes.

### 5. Intro (`section#intro`)

- `min-height: 100svh` (fallback `100vh`), `display: grid;
  align-content: end`, padding: `0 var(--gutter) var(--space-8)` (96px
  bottom) with safe-area insets.
- Content column (`.intro__inner`, max-width 760px (spec)):
  1. `p.eyebrow` — 12px uppercase, tracking 0.2rem, `#8B8C8A`,
     margin-bottom 24px.
  2. `h1.intro__title` — display size, weight 300, `#FFFFFF`,
     `max-width: 14ch`, margin 0 0 24px.
  3. `p.intro__lede` — 18px/1.6 weight 300, `#CCCCCC`, `max-width: 44ch`,
     margin 0 0 32px.
  4. `.intro__actions` — flex, gap 16px, wrap: `a.btn.btn--primary`
     ("See the work", `href="#work"`, arrow icon) and
     `button.btn.btn--ghost.js-open-contact` ("Start a conversation").
- Bottom-right: `a.scroll-hint[href="#work"]` — 12px uppercase label
  "Scroll" above a 1px × 48px line (`span.scroll-hint__line`,
  `background: #FFFFFF`, `transform-origin: top`, animated by
  `hint-line`), positioned `absolute; right: var(--gutter);
  bottom: var(--space-8)`. Hidden ≤ 560px.
- Entrance (JS): eyebrow, title, lede, actions fade + rise in sequence
  after the loader leaves (see JS-driven animations).

### 6. Work reel (`section#work`)

- Header row (`.work__head`, padding `var(--space-9) var(--gutter) 0`):
  `p.eyebrow` "Selected work" + `h2.work__title` ("Six worlds, one
  engine room" — Copy deck) in `--fs-h2`, weight 300, max-width 14ch;
  then `p.work__note` 14px `#8B8C8A`.
- `ol.reel` (no list style, `margin: 0; padding: 0`), six
  `li.reel__item`:
  - `min-height: 100svh; display: grid; place-items: center;
    padding: var(--space-8) var(--gutter); perspective: 1200px`.
  - Inside: `article.pane[data-slug]` (`width: var(--pane-width)`;
    `transform-style: preserve-3d`; `will-change: transform`), which
    holds:
    1. `button.pane__open` covering the media, `aria-haspopup="dialog"`,
       `aria-label="Open project: <title>"`; it contains
       `div.pane__media` (aspect 16/9, `border-radius: 8px`,
       `overflow: hidden`, background = the project's cover recipe,
       `filter: brightness(0.8)` at rest).
    2. `div.pane__meta` below the media, `display: grid;
       grid-template-columns: auto 1fr auto; gap: 24px;
       align-items: baseline; margin-top: 24px`:
       `span.pane__index` ("01", 12px, tracking 0.2rem, `#8B8C8A`),
       `div` with `h3.pane__title` (`--fs-h3`, 400, `#FFFFFF`) and
       `p.pane__client` (14px `#8B8C8A`, "Client · Year"),
       `ul.pane__tags` (12px uppercase, tracking 0.2rem, `#CCCCCC`,
       items separated by " · " via `li + li::before`).
- Scroll-linked tilt (JS, spec): each pane rotates back up to 14deg and
  scales to 0.92 as it moves away from the viewport center; meta fades to
  0.4. See Behavior & State → Reel tilt.

### 7. About (`section#about`)

- Padding `var(--space-9) var(--gutter)`; two-column grid at ≥ 900px:
  `grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 48px`;
  one column below.
- Left: `p.eyebrow` "Studio", `h2.about__title` (`--fs-h2`, 300,
  max-width 14ch), `p.about__body` ×2 (16px/1.6, `#CCCCCC`, max 60ch,
  16px between).
- Right: `h3.about__list-title` (12px uppercase eyebrow style,
  `#8B8C8A`, "What we make"), `ul.capabilities` with six `li`
  (14px, `#FFFFFF`, `padding: 14px 0`, `border-top: 1px solid
  var(--line)`; last item also `border-bottom`).

### 8. Ticker band (`div.ticker-band`)

- Full width, `height: var(--ticker-height)` (30px), `overflow: hidden`,
  `border-block: 1px solid var(--line-soft)`, `margin-top: 96px`,
  `aria-hidden="true"`.
- Inside `.ticker` (`display: flex; width: max-content`): two identical
  `div.ticker__seq` (`display: flex; flex-shrink: 0`), each animated by
  `ticker var(--dur-ticker) linear infinite`. Each seq holds the six
  capability words as `span.chip` (12px uppercase, tracking 0.1em,
  line-height 30px, `padding-inline: 20px`, `opacity: 0.4`) separated by
  `span.chip-sep` "·" (`opacity: 0.4`).
- Hover on a chip: `opacity: 1` over `0.4s ease-out` (observed). Hover
  over the band pauses the animation (`animation-play-state: paused`,
  spec).

### 9. Site footer (`footer.site-footer`)

- Padding `var(--space-8) var(--gutter) calc(var(--space-7) +
  var(--safe-bottom))`; `display: flex; flex-wrap: wrap;
  justify-content: space-between; gap: 24px; align-items: end`.
- Left: `p.footer__big` — "Have a world in mind?" (`--fs-h2`, weight
  300, max 14ch) and below it `button.btn.btn--primary.js-open-contact`
  "Write to us".
- Right: `ul.socials` (three text links, 12px uppercase, tracking
  0.2rem, `#CCCCCC`, gap 24px) and `p.footer__legal` 12px `#8B8C8A`
  ("© 2026 Vantage Loop. A fictional studio.").

### 10. HUD index (`div.hud-index`)

- `position: fixed; left: calc(var(--gutter) + var(--safe-left));
  bottom: calc(var(--gutter) + var(--safe-bottom))`, 12px uppercase,
  tracking 0.2rem, `#8B8C8A`, tabular numbers, `aria-hidden="true"`.
- Text: `01 / 06` while a reel item is the most centered; `opacity: 0`
  outside `#work` (transition 300ms). Current number in `#FFFFFF`.

### 11. Project dialog (`dialog#project`)

- `<dialog id="project" class="overlay" aria-labelledby="project-title">`.
- `::backdrop`: `background: var(--backdrop); backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px)`.
- Panel (the dialog box itself): `width: var(--panel-width);
  max-height: calc(100svh - 64px); overflow: auto; padding: 32px;
  background: #161616; color: #FFFFFF; border: 1px solid #363636;
  border-radius: 12px; margin: auto`.
- Inside: header row (`span.overlay__eyebrow` "Project 03 of 06" 12px
  uppercase `#8B8C8A`, and `button.overlay__close` 44×44 with the close
  icon, `aria-label="Close"`), `div.overlay__media` (16/9, 8px radius,
  cover recipe, margin-block 24px), `h2#project-title` (`--fs-dialog`),
  `dl.overlay__facts` (Client / Year / Role, 3 columns ≥ 560px:
  `dt` 12px uppercase `#8B8C8A`, `dd` 14px `#FFFFFF`, margin 0),
  `p.overlay__body` (16px/1.6 `#CCCCCC`, max 60ch), `ul.overlay__chips`
  (role chips: 12px, `padding: 4px 10px`, `background: #272727`,
  `border-radius: 4px`, gap 8px), and a footer row with
  `button.overlay__prev` ("Previous", arrow-left) and
  `button.overlay__next` ("Next", arrow-right) as ghost buttons.

### 12. Contact dialog (`dialog#contact`)

- Same component, `width: var(--panel-width-narrow)`;
  `aria-labelledby="contact-title"`.
- Inside: header row (eyebrow "Contact", close button), `h2#contact-title`
  "Start a conversation", `p` (16px `#CCCCCC`), `a.overlay__mail`
  `hello@studio.example` (`mailto:`), 24px weight 400 `#79AEFF`,
  underline 1px offset 6px; `p.overlay__note` 14px `#8B8C8A`
  ("Remote-first · replies within two working days"); `ul.socials`
  repeated.

### 13. Noscript message

- `<noscript><p class="noscript-note">…</p></noscript>` right after the
  loader: 20px `#FFFFFF` on black (observed size and colors), centered,
  `padding: 24px`. Copy: "This page runs without JavaScript; the moving
  stage needs it." (spec). The rest of the page remains fully readable
  with JS off.

### DOM skeleton

```html
<!doctype html>
<html lang="en" class="no-js">
<head>… see Build Specification → Head …</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <div id="loader" class="loader" role="status" aria-live="polite" aria-label="Loading">
    <div class="loader__row">
      <span class="loader__dot"></span><span class="loader__dot"></span><span class="loader__dot"></span>
      <span class="loader__caret" aria-hidden="true"></span>
      <span class="loader__label">Loading<span class="loader__pct" aria-hidden="true">&nbsp;&nbsp;000</span></span>
    </div>
  </div>
  <noscript><p class="noscript-note">This page runs without JavaScript; the moving stage needs it.</p></noscript>

  <canvas id="stage" aria-hidden="true"></canvas>
  <div class="stage-fallback" aria-hidden="true"></div>
  <div class="stage-vignette" aria-hidden="true"></div>

  <header class="hud">
    <a class="brand" href="#intro" aria-label="Vantage Loop — back to top">
      <svg …studio mark…></svg><span class="brand__word">Vantage Loop</span>
    </a>
    <div class="hud__right">
      <nav class="hud__nav" aria-label="Primary">
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><button type="button" class="js-open-contact" aria-haspopup="dialog">Contact</button></li>
        </ul>
      </nav>
      <button type="button" class="sound-toggle" aria-pressed="false" aria-label="Sound"><svg …sound bars…></svg></button>
    </div>
  </header>

  <main id="main" tabindex="-1">
    <section id="intro" class="intro" aria-labelledby="intro-title">
      <div class="intro__inner">
        <p class="eyebrow" data-intro>…</p>
        <h1 id="intro-title" class="intro__title" data-intro>…</h1>
        <p class="intro__lede" data-intro>…</p>
        <div class="intro__actions" data-intro>
          <a class="btn btn--primary" href="#work">See the work <svg …arrow…></svg></a>
          <button type="button" class="btn btn--ghost js-open-contact" aria-haspopup="dialog">Start a conversation</button>
        </div>
      </div>
      <a class="scroll-hint" href="#work"><span>Scroll</span><span class="scroll-hint__line" aria-hidden="true"></span></a>
    </section>

    <section id="work" class="work" aria-labelledby="work-title">
      <div class="work__head">
        <p class="eyebrow">Selected work</p>
        <h2 id="work-title" class="work__title">…</h2>
        <p class="work__note">…</p>
      </div>
      <ol class="reel">
        <li class="reel__item">
          <article class="pane" data-slug="glasshouse-tides" aria-labelledby="p1-title">
            <button type="button" class="pane__open" aria-haspopup="dialog" aria-label="Open project: Glasshouse Tides">
              <span class="pane__media pane__media--1"></span>
            </button>
            <div class="pane__meta">
              <span class="pane__index">01</span>
              <div><h3 id="p1-title" class="pane__title">Glasshouse Tides</h3><p class="pane__client">…</p></div>
              <ul class="pane__tags"><li>…</li><li>…</li></ul>
            </div>
          </article>
        </li>
        <!-- 5 more, --2 … --6 -->
      </ol>
    </section>

    <section id="about" class="about" aria-labelledby="about-title">
      <div class="about__text">
        <p class="eyebrow">Studio</p>
        <h2 id="about-title" class="about__title">…</h2>
        <p class="about__body">…</p><p class="about__body">…</p>
      </div>
      <div class="about__list">
        <h3 class="about__list-title">What we make</h3>
        <ul class="capabilities"><li>…</li> ×6</ul>
      </div>
    </section>

    <div class="ticker-band" aria-hidden="true">
      <div class="ticker">
        <div class="ticker__seq"><span class="chip">…</span><span class="chip-sep">·</span> …</div>
        <div class="ticker__seq">…identical…</div>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div><p class="footer__big">Have a world in mind?</p>
      <button type="button" class="btn btn--primary js-open-contact" aria-haspopup="dialog">Write to us</button></div>
    <div><ul class="socials">…3 links…</ul><p class="footer__legal">…</p></div>
  </footer>

  <div class="hud-index" aria-hidden="true"><span class="hud-index__current">01</span> / 06</div>

  <dialog id="project" class="overlay" aria-labelledby="project-title">…</dialog>
  <dialog id="contact" class="overlay overlay--narrow" aria-labelledby="contact-title">…</dialog>

  <script src="../../js/active-theory/script.js" defer></script>
</body>
</html>
```

---

## Components

### Button (`.btn`)

Base: `display: inline-flex; align-items: center; gap: 10px;
min-height: 44px; padding: 0 20px; font: 400 14px/1.2 var(--font);
letter-spacing: 0.01em; border-radius: 6px; cursor: pointer;
transition: background-color 300ms var(--ease-brand), border-color 300ms
var(--ease-brand), color 300ms var(--ease-brand)`. The arrow icon moves
4px right on hover (`transform: translateX(4px)`, 300ms brand ease).

| State | `.btn--primary` | `.btn--ghost` |
| --- | --- | --- |
| Rest | bg `#1A6DEA`, text `#FFFFFF`, border 1px `#1A6DEA` | bg transparent, text `#FFFFFF`, border 2px `rgba(255,255,255,0.3)` (padding 0 19px to keep size) |
| Hover | bg `#3787FF`, border `#3787FF` | border `#FFFFFF` |
| Focus-visible | `outline: 2px solid #79AEFF; outline-offset: 3px` | same |
| Active | bg `#1A6DEA`, `transform: translateY(1px)` (spec) | bg `rgba(255,255,255,0.1)` |
| Disabled | not used | not used |

### HUD nav item (`.hud__nav a`, `.hud__nav button`)

| State | Style |
| --- | --- |
| Rest | 12px uppercase, tracking 0.2rem, `#CCCCCC`, no underline; `::after` 1px bar under the text, `background: #79AEFF`, `transform: scaleX(0)`, `transform-origin: left` |
| Hover | color `#FFFFFF`; `::after` `scaleX(1)` over 400ms `var(--ease-brand)` |
| Current (`aria-current="location"`) | color `#FFFFFF`; `::after` `scaleX(1)` |
| Focus-visible | 2px `#79AEFF` outline, offset 3px, radius 4px |
| Active | color `#79AEFF` |

The Contact button uses the same look (reset button styles:
`background: none; border: 0; font: inherit; color: inherit`).

### Brand link (`.brand`)

| State | Style |
| --- | --- |
| Rest | mark + wordmark `#FFFFFF`, `opacity: 1` |
| Hover | `opacity: 0.7` over 200ms `var(--ease-brand)` (observed logo hover `opacity 0.2s`) |
| Focus-visible | ring as above |

### Sound toggle (`.sound-toggle`)

| State | Style |
| --- | --- |
| Off (`aria-pressed="false"`) | 44×44, border 1px `rgba(255,255,255,0.1)`, icon `#CCCCCC`, bars static at their drawn heights |
| Hover | border `rgba(255,255,255,0.3)`, icon `#FFFFFF` |
| On (`aria-pressed="true"`) | border `#79AEFF`, icon `#79AEFF`, `.bar` elements animate `eq` (see keyframes) |
| Focus-visible | 2px `#79AEFF` outline, offset 3px |
| Reduced motion | bars static even when on |

### Project pane (`article.pane`)

| State | Style |
| --- | --- |
| Rest (centered) | `transform: rotateX(0) scale(1)`; media `filter: brightness(0.8)`; meta opacity 1 |
| Off-center | `rotateX(d × 14deg) scale(1 − |d| × 0.08)`, meta opacity `1 − |d| × 0.6`, where d ∈ [−1, 1] (see Behavior) |
| Hover / focus-within | media `filter: brightness(1)` over 100ms linear (observed); `.pane__title` color `#79AEFF` over 300ms |
| Focus-visible (button) | `outline: 2px solid #79AEFF; outline-offset: 6px; border-radius: 8px` |
| Active | media `transform: scale(0.99)` 200ms |
| Reduced motion | no tilt, no scale; brightness change only |

### Overlay dialog (`dialog.overlay`)

| State | Style |
| --- | --- |
| Closed | not rendered (native `dialog`) |
| Opening | dialog `opacity: 0 → 1` over 300ms ease-out; panel content `translateY(24px) → 0` over 600ms `var(--ease-out-cubic)`; backdrop fades 300ms |
| Open | as Page Blueprint §11; `body` gets `.is-locked` (`overflow: hidden`) |
| Closing | reverse fade 300ms, then `close()` |
| Close button hover | bg `#272727`, radius 50% |
| Close focus-visible | ring 2px `#79AEFF`, offset 2px |
| Reduced motion | no translate; opacity 0 → 1 over 1ms |

### Role chip (`.overlay__chips li`)

| State | Style |
| --- | --- |
| Rest | 12px, `#FFFFFF` on `#272727`, `padding: 4px 10px`, radius 4px |
| Hover | none (not interactive) |

### Ticker chip (`.chip`)

| State | Style |
| --- | --- |
| Rest | `opacity: 0.4` (observed 0.4 on `.ticker`) |
| Hover | `opacity: 1`, `transition: opacity 0.4s ease-out` (observed) |
| Band hover | whole ticker pauses (spec) |
| Reduced motion | no animation; first seq only, left-aligned, `overflow-x: auto` not needed (content clipped is acceptable because decorative) |

### Social link (`.socials a`)

| State | Style |
| --- | --- |
| Rest | 12px uppercase, tracking 0.2rem, `#CCCCCC`, `text-decoration: none` |
| Hover | `#FFFFFF`, `text-decoration: underline; text-underline-offset: 4px` |
| Focus-visible | ring 2px `#79AEFF` |

### Mail link (`.overlay__mail`)

| State | Style |
| --- | --- |
| Rest | 24px, `#79AEFF`, underline 1px, offset 6px |
| Hover | `#FFFFFF` |
| Focus-visible | ring 2px `#79AEFF`, offset 4px |

### Loader (`#loader`)

| State | Style |
| --- | --- |
| Visible | as Page Blueprint §2 |
| Leaving (`.is-leaving`) | `opacity: 0`, 300ms ease-out |
| Gone | `hidden` attribute; `display: none` |
| `.no-js` / reduced motion | `display: none` |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Hydra (in-house app framework) | bundle `app.1780406240914.js` (~1.8 MB) | `window.Hydra`, `window.Main`, `window._HYDRA_BEFORE_READY`, `Hydra.ready`, `Hydra.LOCAL` | owns DOM, canvas, routing, events |
| Three.js subset (bundled) | not visible | `World.SCENE/CAMERA/RENDERER`, `Raycaster` (19×), `GLTFLoader` (6×), `TransformControls` | scene graph; not a CDN copy |
| WebGL2 renderer | — | `Renderer.WEBGL`, `Renderer.UBO`, `Renderer.extensions`; types NORMAL / WEBVR / WEBAR / MAGIC_WINDOW | realtime scenes |
| TweenManager (in-house) | — | `TweenManager.tween(target, props, ms, ease)`; easeOutCubic default | all JS motion |
| Custom Scroll (in-house) | — | wheel scale per OS (0.25–10×), inertia `*= .9`/frame, keys mapped to deltas | scroll inertia over the stage |
| Hydra worker thread | — | `assets/js/hydra/hydra-thread.js` | off-main-thread work |
| Draco / Basis (KTX2) transcoders | — | `_draco/`, `basis_transcoder.{js,wasm}` | compressed geometry and textures |
| Google Resonance Audio | bundled | `assets/js/lib/_resonance/resonance-audio.min.js` | spatial audio |
| UIL (in-house UI library) | — | `--color-*` tokens, `UILInput/UILButton/UILFolder`, `Manrope` | debug panel on `?playground` only |
| AI assistant / chat UI | — | `InteractAIAssistant`, `ChatUIResponse`, `SpeechRecognition` bindings | conversational helper; not reproduced |
| Google Analytics (gtag) | — | `gtag/js` payload in dump | analytics only; not reproduced |

**Build allowances:** none. The sample MUST NOT load Three.js, GSAP, any
CDN script or any analytics. Everything below is vanilla JS in one IIFE
in `script.js`: Canvas 2D for the stage, `requestAnimationFrame` for the
loops, `IntersectionObserver` for section state, native `<dialog>` for
overlays, the Web Audio API for the optional drone, and `history` /
`hashchange` for the overlay hashes. If `script.js` fails or is blocked,
`html` keeps `no-js`: CSS hides the loader and the canvas, shows
`.stage-fallback`, shows all intro elements in their final state and the
reel panes flat; dialogs simply never open, and every piece of text is
still on the page (the project dialog copy is duplicated in each pane's
`.pane__client` + tags, so nothing essential lives only in a dialog).

---

## Animations (Catalog)

### CSS @keyframes

Four keyframes are observed (all inside template strings in the bundle or
the unsupported page); two more are spec additions and are labelled.

```css
/* observed — unsupported page h1; build: noscript note and .stage-fallback */
@keyframes fadeInOpacity {
  0%   { opacity: 0; }
  100% { opacity: 1; }
}
/* usage: animation: fadeInOpacity 2s ease-in 1 both; */

/* observed — loader dots */
@keyframes dot-flashing {
  0%   { background-color: #00FFFF; box-shadow: 0 1px 6px #00FFFF; }
  50%,
  100% { background-color: rgba(200, 255, 255, 0.2); box-shadow: 0 1px 6px rgba(0, 255, 255, 0); }
}
/* usage: .loader__dot { animation: dot-flashing 1.5s infinite alternate; }
          .loader__dot:nth-child(2) { animation-delay: .5s; }
          .loader__dot:nth-child(3) { animation-delay: 1.5s; } */

/* observed — loader caret */
@keyframes cursor-blink {
  0%   { background-color: transparent; }
  50%  { background-color: #00FFFF; }
  75%  { background-color: #00FFFF; }
  100% { background-color: transparent; }
}
/* usage: .loader__caret { animation: cursor-blink 1.5s infinite; } */

/* observed — ticker strips */
@keyframes ticker {
  0%   { transform: translate3d(0, 0, 0); visibility: visible; }
  100% { transform: translate3d(-100%, 0, 0); }
}
/* usage: .ticker__seq { animation: ticker 36s linear infinite; }   (duration spec) */

/* spec — scroll hint line */
@keyframes hint-line {
  0%   { transform: scaleY(0); transform-origin: top; }
  45%  { transform: scaleY(1); transform-origin: top; }
  55%  { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
}
/* usage: .scroll-hint__line { animation: hint-line 2.4s var(--ease-brand) infinite; } */

/* spec — sound bars while on */
@keyframes eq {
  0%, 100% { transform: scaleY(0.4); }
  50%      { transform: scaleY(1); }
}
/* usage: .sound-toggle[aria-pressed="true"] .bar { transform-box: fill-box;
          transform-origin: center; animation: eq 900ms ease-in-out infinite; }
          .bar:nth-child(2) { animation-delay: -300ms; }
          .bar:nth-child(3) { animation-delay: -600ms; } */
```

| Name | Duration | Easing | Iterations | Trigger | Origin |
| --- | --- | --- | --- | --- | --- |
| `fadeInOpacity` | 2s | ease-in | 1 | element mount | observed |
| `dot-flashing` | 1.5s | default (ease), alternate | infinite | loader visible | observed |
| `cursor-blink` | 1.5s | default | infinite | loader visible | observed |
| `ticker` | 36s (spec) | linear | infinite | always (paused on hover) | observed keyframe |
| `hint-line` | 2.4s | brand ease | infinite | intro visible | spec |
| `eq` | 900ms | ease-in-out | infinite | sound on | spec |

### JS-driven animations

All JS motion uses `requestAnimationFrame` and is written as small
tweens or per-frame lerps; the lerp factor is normalized for frame rate
the way the original's `Math.framerateNormalizeLerpAlpha` does
(observed name; implementation spec):

```js
// alpha is the per-frame factor at 60 Hz; dt in ms
function lerpAlpha(alpha, dt) { return 1 - Math.pow(1 - alpha, dt / (1000 / 60)); }
// easeOutCubic used by every tween (observed default ease)
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
```

**Timeline A — boot (spec, ≤ 1600ms total):**

1. `t = 0` (DOMContentLoaded): replace `no-js` with `js`; read
   `matchMedia("(prefers-reduced-motion: reduce)")`. If reduced: hide
   loader immediately, add `is-ready`, render one stage frame, stop.
2. `t = 0 → 1200ms`: tween the loader percentage 0 → 100 with
   easeOutCubic; write it zero-padded to three digits into `.loader__pct`
   on every frame. In parallel start the stage loop.
3. `t = 1200ms`: add `.is-leaving` to `#loader` (CSS fades opacity to 0
   over 300ms ease-out).
4. `t = 1500ms`: set `#loader.hidden = true`; add `is-ready` to `html`.
5. `t = 1500ms →`: each `[data-intro]` element goes from
   `opacity: 0; transform: translateY(16px)` to `opacity: 1;
   transform: none` over 800ms `var(--ease-brand)`, staggered 120ms in
   DOM order (eyebrow 0, title 120, lede 240, actions 360ms) — done in CSS
   with `transition-delay` set from JS via `--i`.
6. If `location.hash` matches `#work/<slug>` or `#contact`, open that
   dialog right after step 4.

**Timeline B — stage loop (per frame):** see Behavior & State → Stage.

**Timeline C — reel tilt (per frame while `#work` intersects):**

1. For each `.pane` compute `rect = getBoundingClientRect()`,
   `d = clamp((rect.top + rect.height / 2 − innerHeight / 2) /
   innerHeight, −1, 1)`.
2. Lerp a stored `cur` toward `d` with `lerpAlpha(0.15, dt)`.
3. Write `transform: rotateX(${cur * 14}deg) scale(${1 − Math.abs(cur) *
   0.08})` and `--meta-opacity: ${1 − Math.abs(cur) * 0.6}` (meta reads
   the variable).
4. The pane with the smallest `|d|` sets the HUD index to its number.

**Timeline D — dialog open:** `showModal()`; add `.is-open` on the next
frame (CSS: dialog opacity 0 → 1 300ms ease-out, `.overlay__inner`
`translateY(24px) → 0` 600ms easeOutCubic); move focus to the close
button. Close: remove `.is-open`, wait 300ms, `close()`.

**Timeline E — sound ramp:** on toggle on, gain 0 → 0.04 over 600ms
(`linearRampToValueAtTime`); off, 0.04 → 0 over 300ms, then
`ctx.suspend()`.

### Page transitions

The original cross-fades WebGL scenes on route change (`Router/state`,
`ViewController/navigate`, ~600ms easeOutCubic) while the DOM stays
still. The build has no routes: hash changes only open or close
dialogs (Timeline D). In-page anchor links scroll with
`scroll-behavior: smooth` (disabled under reduced motion).

---

## Behavior & State

### Loader

- **State:** `idle → counting → leaving → gone`.
- **Trigger:** DOMContentLoaded (Timeline A). Never waits on network:
  there are no assets to load besides the font, and the font is
  `display=swap`.
- **Failure:** if anything throws before step 4, a `setTimeout(…, 2000)`
  safety net set at start forces `gone` + `is-ready`.

### Stage (point field)

Canvas 2D, manual perspective projection (spec). Exact numbers:

- **Canvas size:** CSS `100%` × `100%` of the viewport;
  backing store `innerWidth × dpr` by `innerHeight × dpr` with
  `dpr = Math.min(devicePixelRatio || 1, 2)` (the original reads a DPR
  value, `World.DPR`; the cap is spec). `ctx.setTransform(dpr, 0, 0, dpr,
  0, 0)` after each resize.
- **Point count:** 1,200 when `innerWidth ≥ 900`, 700 when ≥ 561, else 450.
- **Positions:** seeded PRNG `mulberry32(7)` so every load looks the
  same. Fibonacci sphere: for `i` in `0..N−1`,
  `y = 1 − (i + 0.5) / N × 2`, `r = sqrt(1 − y²)`,
  `θ = i × 2.399963` (golden angle), base point `(cos θ × r, y,
  sin θ × r)`, multiplied by a radius jitter `0.85 + rand() × 0.3`.
- **Color:** every 12th point (`i % 12 === 0`) is accent `#79AEFF`,
  the rest `#FFFFFF`.
- **Camera:** distance `D = 3.2`; focal scale
  `F = Math.min(w, h) × 0.42`; center `cx = w / 2`, `cy = h × 0.45`.
- **Rotation:** `rotY += 0.06 rad/s × dt`; `rotX` base 0.35 rad.
  Pointer (`pointermove`, normalized `px, py ∈ [−1, 1]`) adds
  `0.4 × px` to rotY and `0.25 × py` to rotX through `lerpAlpha(0.08)`.
  On touch devices the pointer offset stays 0.
- **Scroll response:** `s = clamp(scrollY / (document height −
  innerHeight), 0, 1)`; while `#work` is in view the field radius scales
  `1 → 1.6` and global alpha `1 → 0.55` (lerped with
  `lerpAlpha(0.06)`); outside `#work` it returns to 1 / 1.
- **Projection per point:** rotate by rotY then rotX, `z' = z + D`,
  `sx = cx + x × F / z'`, `sy = cy + y × F / z'`, size
  `= 1.6 × D / z'` px (clamped 0.6–3px), alpha
  `= clamp(1.25 − z' / D × 0.55, 0.15, 1) × globalAlpha`.
- **Draw:** `fillStyle = "#000000"; fillRect(0, 0, w, h)` every frame,
  then `fillRect` squares (not arcs, for speed) per point. Accent points
  draw with `globalCompositeOperation = "lighter"` and a second 3× size
  pass at alpha × 0.15 for a soft glow, then reset to `"source-over"`.
- **Pause:** stop the loop on `document.hidden`; resume on visible.
- **Resize:** debounce 150ms; recompute size, F, count (regenerate
  points only if the count bucket changed).
- **No canvas:** if `getContext("2d")` returns null, add
  `.no-stage` to `html` (CSS shows `.stage-fallback`).
- **Reduced motion:** draw exactly one frame at rotY 0.6, rotX 0.35;
  redraw once on resize; no pointer or scroll response.

### Reel tilt and index

- Driven by Timeline C; active only while an `IntersectionObserver` on
  `#work` (`rootMargin: "0px"`, threshold 0) reports intersection.
- HUD index `opacity: 1` while `#work` intersects at ≥ 20% of the
  viewport (`threshold: 0.2`), else 0.
- Reduced motion: no transforms; the index still updates (it is a
  number, not motion).

### Section state and nav current

- `IntersectionObserver` with `rootMargin: "-45% 0px -45% 0px"` on
  `#intro`, `#work`, `#about`: the intersecting section's nav link gets
  `aria-current="location"`; the others lose it. `#intro` has no nav
  link, so none is current there.

### Project dialog and hash

- **Open:** click on `.pane__open` (or Enter/Space on it), or a hash
  `#work/<slug>` on load or on `hashchange`. Fill the dialog from a JS
  array of the six projects (Copy deck), set
  `document.title = "<Project> · Vantage Loop"` (pattern observed:
  `${data.title} · Active Theory`), `history.replaceState(null, "",
  "#work/<slug>")`, then Timeline D.
- **Prev / Next:** cycle with wrap-around (06 → 01); update content,
  title, hash and the eyebrow "Project NN of 06"; the media cross-fades
  200ms (spec). Arrow keys Left/Right do the same while the dialog is
  open.
- **Close:** close button, Escape (native `cancel` event — prevent the
  default, run the closing fade, then `close()`), or click on the
  backdrop (click target is the dialog element itself). Restore the
  original `document.title`, `history.replaceState(null, "", "#work")`,
  and return focus to the pane button that opened it (or `#work-title`
  if opened from a hash).
- **Focus:** native modal `dialog` makes the rest of the page inert;
  focus starts on the close button.

### Contact dialog

- Opened by any `.js-open-contact` or hash `#contact`; same open/close
  rules; title `Contact · Vantage Loop`; on close, hash becomes empty
  (`history.replaceState(null, "", location.pathname)`) and focus
  returns to the opener.

### Sound toggle

- Off by default. First click creates an `AudioContext` (never before a
  user gesture) with two sine oscillators at 110Hz and 164.81Hz into one
  `GainNode` (Timeline E), sets `aria-pressed="true"`.
- Second click ramps down and suspends; `aria-pressed="false"`.
- If `AudioContext` is missing, the button gets `hidden`.
- State is not persisted (spec).

### Ticker

- Pure CSS; pauses on hover; under reduced motion the animation is
  `none`.

### Keyboard

- Native scrolling handles Up/Down/PageUp/PageDown/Home/End/Space (the
  original remaps these into its own scroll; the build MUST NOT).
- Escape closes an open dialog; Left/Right step projects in the project
  dialog.

---

## Assets

### 3D models

None in the dump: the original loads its meshes (`.glb`/`.gltf`, Draco
compressed) from a CMS payload at runtime. The build uses no 3D files;
the point field is generated in code.

### Fonts

| Family | Weights | Format | Source | Build |
| --- | --- | --- | --- | --- |
| nbarchitekt (NB Architekt Std) | 300, 400, 700 | woff2 / woff / otf per weight | self-hosted `assets/fonts/NBArchitektStd-*-export/` (only Regular woff2, 19,428 B, in dump) | NOT loaded; replaced by Jost |
| Manrope | — | — | `--font-primary` in debug UIL only | not used |
| Courier New | — | system | debug UIL only | not used |
| Jost (spec substitute) | 300, 400, 700 | woff2 via Google Fonts | `fonts.googleapis.com` link in Typography | loaded once |

### Images

| Original asset | Type | Dimensions | Notes |
| --- | --- | --- | --- |
| `assets/images/unsupported-bg.jpg` | JPG | 1600×1200 | fallback-page plate, 192 KB |
| `assets/meta/apple-touch-icon.png` | PNG | 180×180 | icon |
| `assets/meta/favicon-32x32.png`, `favicon-16x16.png` | PNG | 32, 16 | icons |
| `assets/video/reel-frame.jpg` | JPG | — | reel poster (not in dump) |
| PBR / matcap / light-volume textures | PNG/JPG | — | runtime textures (not in dump) |
| `assets/images/ui/{arrow,globe,ig,in,star,tw}.png` | PNG | ~24px | UI icons |

The build uses none of these files.

### SVGs & icons

- Original: `assets/images/ui/close.svg` plus raster icons; a Safari
  pinned-tab SVG (the dump's copy is a misclassified HTML file).
- Build: inline SVGs from Iconography only; favicon as a data URI.

### Audio & video

- Original: `assets/video/reel.mp4` (main reel) and eight licensed music
  tracks under `assets/music/`, positioned with Resonance Audio.
- Build: no media files. The optional drone is synthesized with two
  oscillators (Behavior → Sound toggle).

### Substitution plan for the build

Never hotlink, download or trace anything from `activetheory.net` or its
storage bucket.

| Original | Build replacement (spec) |
| --- | --- |
| WebGL2 scene graph (Hydra + Three.js subset) | Canvas 2D point field with manual projection (Behavior → Stage) |
| NB Architekt | Jost 300/400/700 from Google Fonts |
| Project scenes / reel video | six CSS cover recipes below on `.pane__media--N` and `.overlay__media` |
| UI icon PNGs, close.svg | inline SVGs (Iconography) |
| Logo / favicons | studio mark SVG and data-URI favicon |
| Music tracks + spatial audio | optional 2-oscillator drone, off by default |
| `unsupported-bg.jpg` | `.stage-fallback` radial gradient |
| AI assistant / contact tool | static contact dialog with `hello@studio.example` |
| Awards copy, studio history | fictional copy deck (no awards, no dates, no city) |

Cover recipes (paste as `background` on `.pane__media--N`; the dialog
media reuses the same class):

| N | Project | `background` |
| --- | --- | --- |
| 1 | Glasshouse Tides | `radial-gradient(120% 80% at 70% 20%, #79AEFF 0%, rgba(121, 174, 255, 0) 55%), linear-gradient(160deg, #0B1E3A 0%, #1A6DEA 60%, #3787FF 100%)` |
| 2 | Paper Orbit | `radial-gradient(circle at 32% 42%, #F4EE42 0 9%, rgba(244, 238, 66, 0) 9.5%), radial-gradient(circle at 32% 42%, rgba(255, 255, 255, 0) 0 22%, rgba(255, 255, 255, 0.16) 22.3% 22.8%, rgba(255, 255, 255, 0) 23.1%), linear-gradient(180deg, #161616 0%, #303030 100%)` |
| 3 | Night Market Radio | `linear-gradient(90deg, rgba(0, 255, 255, 0) 0%, rgba(0, 255, 255, 0.45) 50%, rgba(0, 255, 255, 0) 100%) 0 62% / 100% 2px no-repeat, linear-gradient(200deg, #060606 0%, #161616 50%, #0B1E3A 100%)` |
| 4 | Saltline | `linear-gradient(180deg, #ACE6E8 0%, #77C4D9 48%, #272727 48.2%, #000000 100%)` |
| 5 | Atlas of Small Lights | `radial-gradient(circle at 20% 30%, #FFDE7B 0 1.2%, rgba(0, 0, 0, 0) 1.6%), radial-gradient(circle at 64% 58%, #FDB460 0 1%, rgba(0, 0, 0, 0) 1.4%), radial-gradient(circle at 82% 22%, #FFFFFF 0 0.8%, rgba(0, 0, 0, 0) 1.2%), radial-gradient(circle at 40% 76%, #79AEFF 0 1%, rgba(0, 0, 0, 0) 1.4%), linear-gradient(160deg, #000000 0%, #161616 100%)` |
| 6 | Copper Choir | `linear-gradient(0deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 60%), conic-gradient(from 210deg at 50% 60%, #F44141 0deg, #FDB460 90deg, #272727 200deg, #F44141 360deg)` |

Each `.pane__media` also gets a 1px inner hairline (spec):
`box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1)` — this is the one
permitted inset shadow; it is a border substitute, not elevation.

---

## Motion & Interaction

### Principles

- **The stage never stops** (except under reduced motion or when the tab
  is hidden): something is always slowly rotating behind the content.
- **GPU-friendly only:** CSS animates `transform` and `opacity` (and the
  observed `filter: brightness`); the canvas does the rest.
- **Two eases:** UI micro-motion uses `cubic-bezier(.17,.4,.02,.99)`;
  entrances and dialogs use easeOutCubic. Durations come from the
  observed set: 200, 300, 400, 600, 800, 1200ms.
- **Inertia, not springs:** lerps toward targets with frame-normalized
  alpha; nothing overshoots or bounces.
- **Native scroll:** the original replaces scrolling with its own
  inertial engine; the build keeps the browser's scroll and only reads
  it.

### Specific behaviors

- **Link hover:** nav underline grows left → right 400ms brand ease;
  social links underline instantly.
- **Button hover:** fill lightens to `#3787FF` 300ms; arrow nudges 4px.
- **Pane hover:** brightness 0.8 → 1 in 100ms linear; title turns
  `#79AEFF` in 300ms.
- **Pane scroll:** tilt and scale settle as the pane reaches center.
- **Chip hover:** 0.4 → 1 opacity in 400ms ease-out; band pauses.
- **Logo hover:** opacity 1 → 0.7 in 200ms.
- **Dialog:** fade 300ms + panel rise 24px in 600ms; close fade 300ms.
- **Loader:** dots flash cyan in sequence; caret blinks; label counts to
  100; fade out 300ms.
- **Cursor:** system cursors only — `pointer` on interactive elements,
  `default` elsewhere (observed `Stage.cursor("pointer")` usage). No
  custom cursor element.

### Reduced motion

`@media (prefers-reduced-motion: reduce)` (spec — the original has no
reduced-motion handling at all):

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .loader { display: none; }
  [data-intro] { opacity: 1; transform: none; transition: none; }
  .pane { transform: none !important; }
  .pane__meta { opacity: 1 !important; }
  .ticker__seq,
  .scroll-hint__line,
  .sound-toggle .bar,
  .loader__dot,
  .loader__caret { animation: none; }
  .overlay, .overlay__inner { transition: none; transform: none; }
  .btn svg, .hud__nav a::after { transition: none; }
}
```

JS mirrors this: when the query matches (also listen for `change`), the
stage renders one static frame, Timeline C does not run, and dialogs
open without transitions.

---

## Responsive Behavior

The original has no CSS breakpoints (it switches JS labels XS/MD/LG/XL).
The build uses two max-width queries (spec), desktop-first:

| Breakpoint | Media query | Gutter | Changes |
| --- | --- | --- | --- |
| Desktop | default (≥ 901px) | 24px | full HUD nav; about in 2 columns; 1,200 stage points; panes 72vw (max 1080px), 16/9 |
| Tablet | `(max-width: 900px)` | 19.2–22.5px | about single column; section padding 96px; footer stacks; 700 points; pane meta grid becomes `auto 1fr` with tags on a second row |
| Phone | `(max-width: 560px)` | 16px | HUD nav shows only "Work" and "Contact" (About hidden, still in the page) and the wordmark hides (mark only); panes `width: 100%`, media aspect `4 / 5`; reel items `min-height: auto; padding-block: 48px`; scroll hint hidden; dialog padding 20px, facts in 1 column; 450 points; buttons full width in `.intro__actions` |

Per section:

- **HUD:** at ≤ 560 the gap between nav items is 16px; every control
  keeps a 44×44px hit area.
- **Intro:** `align-content: end` at all sizes; bottom padding 96px
  (≥ 561) / 64px (≤ 560).
- **Reel:** at ≤ 560 the tilt still runs but with 8deg max (spec) so
  tall panes do not clip.
- **Dialogs:** `max-height: calc(100svh - 32px)` at ≤ 560; the panel
  scrolls internally.
- **320px rule:** at 320 wide, H1 is 40px; the longest word in the
  intro title ("through.", 8 characters ≈ 0.55em each ≈ 176px) fits the
  288px content width; the HUD (mark 25px + two 12px labels + 44px
  toggle) fits in 288px; `document.documentElement.scrollWidth` MUST
  equal 320. Use `width: 100%` everywhere, never `100vw`.
- **Touch:** no hover-only content — pane titles, tags and meta are
  always visible; chip opacity stays 0.4 (decorative); pointer parallax
  is ignored for `pointerType === "touch"`; `touch-action` is left at
  default (the original sets `touch-action: none`; the build MUST NOT,
  it would block scrolling).
- **Safe areas:** HUD, footer and index add `env(safe-area-inset-*)`
  (observed feature-detect div exposes these); include
  `viewport-fit=cover` in the viewport meta.

---

## Content & Voice

The original says almost nothing on screen: no marketing headline over
the stage, short meta descriptions, sentence case, no exclamation marks,
no emoji. Its longest visible text is the meta description. Voice for the
build: short declarative sentences about craft and engineering, sentence
case, plain words, no superlatives, no award counts, no founding year,
no city.

- **Capitalization:** sentence case for headings and body; HUD labels
  and eyebrows are uppercased by CSS (`text-transform: uppercase`), the
  source text stays sentence case.
- **Numbers:** two-digit project indices ("01"–"06").
- **Punctuation:** middle dot " · " between meta items; en dash only in
  ranges; no "--".
- **Title pattern:** `Vantage Loop · Realtime studio` (home),
  `<Project> · Vantage Loop` (project dialog), `Contact · Vantage Loop`.

### Copy deck for the build

All strings are original to this spec; the studio, projects, clients and
people are fictional. Do not substitute any wording from the original
site.

| Key | String |
| --- | --- |
| `meta.title` | Vantage Loop · Realtime studio |
| `meta.description` | A fictional studio sample: realtime web worlds, installations and tools, drawn on a single black stage. |
| `loader.label` | Loading |
| `skip` | Skip to content |
| `brand.word` | Vantage Loop |
| `brand.aria` | Vantage Loop — back to top |
| `nav.work` | Work |
| `nav.about` | About |
| `nav.contact` | Contact |
| `sound.aria` | Sound |
| `intro.eyebrow` | Realtime studio |
| `intro.title` | We build worlds you can walk through. |
| `intro.lede` | Vantage Loop is a small team making realtime web experiences, installations and tools, engineered from the first frame to the last. |
| `intro.cta.primary` | See the work |
| `intro.cta.secondary` | Start a conversation |
| `intro.scroll` | Scroll |
| `work.eyebrow` | Selected work |
| `work.title` | Six worlds, one engine room |
| `work.note` | Open any pane for the story behind it. |
| `pane.open.aria` | Open project: {title} |
| `about.eyebrow` | Studio |
| `about.title` | Small team, long render queue. |
| `about.body.1` | We design and engineer in the same room, so ideas reach the screen without a handoff. Every project starts as a prototype that runs in a browser tab. |
| `about.body.2` | Our tools are our own, refined over many launches, and they let a handful of people ship work that feels like it took a crowd. |
| `about.list.title` | What we make |
| `capabilities` | Realtime 3D for the web · Physical installations · Audio-reactive systems · Product configurators · Data you can explore · Prototypes and tools |
| `footer.big` | Have a world in mind? |
| `footer.cta` | Write to us |
| `footer.legal` | © 2026 Vantage Loop. A fictional studio. |
| `socials` | Instagram · LinkedIn · Vimeo (hrefs `https://www.example.com/vantage-loop/instagram` etc., `rel="noopener"`, opened in the same tab) |
| `contact.eyebrow` | Contact |
| `contact.title` | Start a conversation |
| `contact.body` | Tell us what you want people to feel, and we will tell you what it takes to build it. |
| `contact.mail` | hello@studio.example |
| `contact.note` | Remote-first · replies within two working days |
| `dialog.close` | Close |
| `dialog.prev` | Previous |
| `dialog.next` | Next |
| `dialog.eyebrow` | Project {NN} of 06 |
| `dialog.facts` | Client · Year · Role |
| `noscript` | This page runs without JavaScript; the moving stage needs it. |

Projects (used by panes and the dialog):

| # | Slug | Title | Client (fictional) | Year | Tags (pane) | Roles (dialog chips) | Dialog body |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `glasshouse-tides` | Glasshouse Tides | Meridian Aquarium Trust | 2026 | Installation · Realtime 3D | Concept, Engineering, Sound | A wall of light that follows the tide tables of a harbor town, rendered live and readable from across the hall. |
| 02 | `paper-orbit` | Paper Orbit | Folio Press Collective | 2026 | Microsite · Shaders | Design, Shaders | A launch site for an art-book series where each page folds into a small moon as you scroll. |
| 03 | `night-market-radio` | Night Market Radio | Lantern FM | 2025 | Audio-reactive · Live data | Engineering, Audio | A station identity that draws its waveform from the live broadcast, one stall light per listener. |
| 04 | `saltline` | Saltline | Northwake Outfitters | 2025 | Configurator · Commerce | Design, Engineering | A jacket configurator lit like a coastline at dusk, fast enough to run on a five-year-old phone. |
| 05 | `atlas-of-small-lights` | Atlas of Small Lights | Civic Night Observatory | 2024 | Data · Exploration | Research, Design, Engineering | A map of a city's lit windows over one year, explorable by hour, street and season. |
| 06 | `copper-choir` | Copper Choir | Halverson Hall | 2024 | Spatial audio · XR | Sound, Engineering | A concert hall's acoustics rebuilt in the browser so remote listeners can choose their seat. |

---

## Information Architecture

Original (observed): flat and hash/JS-routed — `/` (intro scene + Work
reel), `/Work/:project-slug` (project scene, title
`<title> · Active Theory`), `/contact` (overlay view controller),
`/?playground` (hidden debug editor), `/unsupported.html` (fallback),
plus query flags such as `?noui` and `?nomusic`. No blog, no services or
team pages; studio facts live in an AI assistant's tool description.

Build (spec): one page, `index.html`.

| Original | Build |
| --- | --- |
| `/` intro scene | `section#intro` |
| Work reel | `section#work` (`ol.reel`, 6 items) |
| `/Work/:slug` | `dialog#project` + hash `#work/<slug>` |
| `/contact` | `dialog#contact` + hash `#contact` |
| Studio facts (assistant) | `section#about` + ticker |
| `/unsupported.html` | `.stage-fallback` + `<noscript>` note |
| `/?playground` | not built |

Primary nav: Work, About, Contact. In-page anchors only; no external
navigation except the three placeholder social links.

---

## Accessibility

The original disables pinch-zoom-like behaviors (`touch-action: none`,
`-ms-content-zooming: none`, `user-select: none` on everything under
`#Stage`), exposes no landmarks, gives the canvas no label and ignores
reduced motion. The build reverses each of these (spec).

- **Color contrast:** see the pairing table under Color. All text is
  ≥ 4.5:1 except decorative ticker chips (`aria-hidden`, duplicated in
  the accessible capability list). `#1A6DEA` is never used for text under
  24px (4.42:1 on black); accent text is `#79AEFF` (9.31:1). White on the
  primary button fill is 4.75:1. Pane meta text sits on black below the
  cover art, never on top of it; the dialog text sits on `#161616`.
- **Focus indicators:** global `:focus-visible { outline: 2px solid
  #79AEFF; outline-offset: 3px; }` (9.31:1 against black, 8.02:1 against
  `#161616`). Never `outline: none` without a replacement.
- **Keyboard order:** skip link → brand → Work → About → Contact →
  sound → intro primary → intro secondary → scroll hint → six pane
  buttons → (about has no controls) → footer CTA → three socials.
  Dialogs: focus starts on Close; Tab cycles within (native modal);
  Escape closes; focus returns to the opener.
- **Skip link:** `a.skip-link[href="#main"]`, visible on focus;
  `main#main` has `tabindex="-1"` so focus lands there.
- **Landmarks:** `header.hud` (banner), `nav[aria-label="Primary"]`,
  `main#main`, `section`s with `aria-labelledby`, `footer.site-footer`
  (contentinfo), `dialog`s with `aria-labelledby`.
- **Headings:** one `h1` (intro); `h2` for Work, About, footer is a `p`
  (not a heading), dialogs `h2`; `h3` per project and for the list title.
- **Canvas:** `aria-hidden="true"`; it carries no information.
- **Live regions:** loader `role="status"` announces "Loading" once;
  nothing else is live.
- **Text selection and zoom:** do not set `user-select: none`; do not set
  `maximum-scale` or `user-scalable=no`.
- **Motion:** reduced-motion block above; the stage still shows one
  frame; no auto-playing audio, the drone only starts on a click and is
  announced by `aria-pressed`.
- **Toggle semantics:** sound toggle `aria-pressed`; dialog openers
  `aria-haspopup="dialog"`.
- **Target size:** every interactive element ≥ 44×44px.
- **Language:** `<html lang="en">`.

---

## Build Specification

### Files

- `showcase/html/active-theory/index.html` — links
  `../../css/active-theory/style.css` and
  `../../js/active-theory/script.js` (two levels up, exactly).
- `showcase/css/active-theory/style.css` — tokens first, then reset and
  base, stage layers, loader, HUD, sections (intro, work, about, ticker,
  footer), components (buttons, panes, dialogs), keyframes, the two
  media queries, the reduced-motion block, `.no-js` rules last.
- `showcase/js/active-theory/script.js` — one IIFE, `"use strict"`, no
  modules, no build step, no globals.

### Head

- `<!doctype html>`, `<html lang="en" class="no-js">`,
  `<meta charset="utf-8">`,
  `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`,
  `<title>Vantage Loop · Realtime studio</title>`, meta description from
  the Copy deck, `<meta name="theme-color" content="#000000">`,
  `<meta name="color-scheme" content="dark">`, favicon data URI, the two
  preconnects and the single Google Fonts link (Jost 300;400;700), then
  the stylesheet.
- `<script src="../../js/active-theory/script.js" defer></script>` as
  the last element of `<body>`. No other `<script>` tags. First
  statement in the IIFE:
  `document.documentElement.classList.replace("no-js", "js")`.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Paste the `:root` block from Design Tokens; add `.visually-hidden`,
   a box-sizing reset, `html { background: #000000; color: #FFFFFF;
   font-family: var(--font); font-synthesis: none; scroll-behavior:
   smooth; overflow-x: clip }`, `body { margin: 0; font: 300 16px/1.6
   var(--font) }`, global `:focus-visible`, skip link.
2. Write the HTML from the DOM skeleton with every Copy deck string, all
   six panes, both dialogs (empty project dialog shell, full contact
   dialog) and the inline SVGs.
3. Stage layers: canvas, fallback, vignette (fixed, z 0/1), `.no-js` and
   `.no-stage` rules that show the fallback.
4. Loader: layout, dots, caret, label, `.is-leaving`, `[hidden]`.
5. HUD: header layout, legibility band, brand, nav with underline,
   sound toggle; HUD index.
6. Intro section, buttons (`.btn--primary`, `.btn--ghost`), scroll hint,
   `[data-intro]` initial and `.is-ready` states.
7. Work head, reel items, panes, the six cover recipes, meta grid.
8. About grid, capability list, ticker band and chips; footer.
9. Dialogs: `::backdrop` with blur, panel, header row, media, facts,
   chips, prev/next, mail link; `.is-open` transitions.
10. `@keyframes` (fadeInOpacity, dot-flashing, cursor-blink, ticker,
    hint-line, eq) and their usage rules.
11. Media queries `(max-width: 900px)` then `(max-width: 560px)`, then
    the reduced-motion block.
12. `script.js` part 1: no-js swap, reduced-motion flag, helpers
    (`clamp`, `lerpAlpha`, `easeOutCubic`, `mulberry32`), loader
    Timeline A with the 2s safety net.
13. `script.js` part 2: stage (points, projection, loop, resize,
    visibility, pointer, scroll response, reduced-motion single frame).
14. `script.js` part 3: reel tilt + HUD index, section observer and
    `aria-current`, dialogs with hash handling, prev/next, Escape,
    focus return, sound toggle.
15. Check every Acceptance Criterion at 320, 375, 768, 1440 and with JS
    disabled.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site. In particular do not use the studio's real name in the
  page copy, its awards counts, founding year, city, meta description or
  assistant text — the cheap build used "Los Angeles · Est. 2012" and
  award figures.
- Do not load Three.js (the cheap build loaded `three@0.149.0` from
  jsdelivr), GSAP, any other CDN script, or analytics.
- Do not use Chakra Petch, IBM Plex Mono or any techno/monospace face;
  use Jost 300/400/700 only, from one Google Fonts link.
- Do not add a custom cursor (ring/dot followers) or `cursor: none`; the
  original uses system cursors.
- Do not hijack scrolling (no wheel listeners that call
  `preventDefault`, no `scrollTo` loops, no `touch-action: none`, no
  smooth-scroll library).
- Do not use cyan `#00FFFF` outside the loader, and do not use
  `#1A6DEA` for text smaller than 24px.
- Do not put pane titles or meta on top of the cover art; meta sits on
  black below the media.
- Do not add sections the original lacks: no awards wall, client-logo
  grid, testimonials, stats counters, team grid, newsletter or contact
  form. The cheap build added an awards section and studio stats.
- Do not add drop shadows, glassmorphism cards in the page flow, neon
  glows on text or gradients on buttons; the only blur is the dialog
  backdrop.
- Do not draw the stage with CSS animations or a background video; it
  is a `<canvas>` redrawn by `requestAnimationFrame`.
- Do not leave the loader up longer than 1.6s, or block the page when JS
  fails.
- Do not use `100vw` widths; use `100%`.
- Do not set `user-select: none`, `user-scalable=no` or
  `maximum-scale=1`.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `html` and `body` compute `background-color: rgb(0, 0, 0)` and `canvas#stage` covers the viewport (1440×900 CSS px) at `position: fixed`.
- [ ] `canvas#stage` backing store equals `innerWidth × min(devicePixelRatio, 2)` by `innerHeight × min(devicePixelRatio, 2)`.
- [ ] During the loader, `.loader__dot` elements are 4×4px, `border-radius: 50%`, and their computed `animation-delay` values are `0s`, `0.5s`, `1.5s`; `.loader__caret` is 8px wide.
- [ ] `h1.intro__title` computes Jost 300, 64px at 1440 and 40px at 375, `letter-spacing: -1.28px` at 1440, color `rgb(255, 255, 255)`.
- [ ] HUD nav items compute 12px, `text-transform: uppercase`, `letter-spacing: 3.2px`, color `rgb(204, 204, 204)` at rest.
- [ ] `.btn--primary` computes background `rgb(26, 109, 234)`, text `rgb(255, 255, 255)`, `border-radius: 6px`, height ≥ 44px; on hover background `rgb(55, 135, 255)`.
- [ ] At 1440 each `.pane` is 1036.8px wide and `.pane__media` has aspect ratio 16/9 (583.2px tall) and `border-radius: 8px`.
- [ ] The six `.pane__media--N` backgrounds match the Substitution plan recipes (each computed `background-image` contains its listed first color).
- [ ] An open dialog computes background `rgb(22, 22, 22)`, `border: 1px solid rgb(54, 54, 54)`, `border-radius: 12px`; its `::backdrop` has `backdrop-filter: blur(4px)`.
- [ ] `.ticker-band` is 30px tall with 1px top and bottom borders `rgba(255, 255, 255, 0.1)`; `.chip` rests at opacity 0.4.

### Structure

- [ ] Exactly one `h1`; `main#main` contains `#intro`, `#work`, `#about` in that order; `#work` holds `ol.reel` with exactly 6 `li.reel__item`.
- [ ] `header.hud` contains `nav[aria-label="Primary"]` with Work, About, Contact; exactly one `footer` element.
- [ ] `dialog#project` and `dialog#contact` exist with `aria-labelledby` pointing at their `h2`.
- [ ] Fonts load from one `fonts.googleapis.com` link requesting only `Jost` 300, 400, 700; no other font files are requested.
- [ ] The only `<script>` is `../../js/active-theory/script.js` (deferred); no request goes to `cdn.jsdelivr.net`, `cdnjs`, `unpkg`, `googletagmanager` or `activetheory.net`.
- [ ] No Copy deck slot is replaced with wording from the original (no "126", "Cannes", "2012", "Los Angeles", "story, art & technology").
- [ ] The contact email is exactly `hello@studio.example`; no real address or phone appears.

### Behavior

- [ ] Within 1700ms of DOMContentLoaded, `#loader` has the `hidden` attribute and `html` has `is-ready`; the percentage reached `100` before it faded.
- [ ] After `is-ready`, the four `[data-intro]` elements end at opacity 1 with transition delays 0, 120, 240, 360ms.
- [ ] The stage canvas pixels change between two frames 500ms apart (the field rotates); with the tab hidden no rAF callback runs.
- [ ] Scrolling a pane from the bottom edge to the viewport center changes its computed transform from a non-zero `rotateX` to the identity matrix (± 0.5deg).
- [ ] `.hud-index` shows `03 / 06` when the third pane is the most centered, and is at opacity 0 while `#intro` fills the viewport.
- [ ] Clicking the second pane opens `dialog#project` showing "Paper Orbit", sets `location.hash` to `#work/paper-orbit` and `document.title` to `Paper Orbit · Vantage Loop`; focus is on Close.
- [ ] In the project dialog, Next on 06 shows 01; ArrowLeft on 01 shows 06.
- [ ] Escape closes the dialog, restores the home title, sets the hash to `#work`, and returns focus to the pane button that opened it.
- [ ] Loading the page with `#contact` opens the contact dialog after the loader leaves.
- [ ] The sound toggle creates no `AudioContext` before the first click; after a click `aria-pressed="true"` and the bars animate; a second click sets `aria-pressed="false"`.
- [ ] With JS disabled: the loader and canvas are not shown, `.stage-fallback` is visible, the intro is fully visible, the panes are flat, and the noscript note appears.

### Responsive

- [ ] At 900 wide, `#about` is a single column; at 901 it has two columns.
- [ ] At 375 wide, the wordmark text is hidden (mark visible), the About nav item is hidden, `.pane` is 100% of the content width and `.pane__media` is 4/5.
- [ ] At 320×640, `document.documentElement.scrollWidth === 320` and every HUD control is fully inside the viewport.
- [ ] At 375 all interactive elements have a bounding box ≥ 44×44px.
- [ ] Touch emulation: moving a finger does not change stage rotation offset, and vertical swipes scroll the page normally.

### Accessibility

- [ ] Every interactive element shows a 2px `rgb(121, 174, 255)` outline on keyboard focus; none has `outline: none` without a replacement.
- [ ] The skip link is the first Tab stop, becomes visible, and moves focus to `main#main`.
- [ ] Under `prefers-reduced-motion: reduce`: no loader, `.ticker__seq`, `.scroll-hint__line` and `.loader__dot` compute `animation-name: none`, panes have `transform: none`, and the canvas draws once and stops.
- [ ] `canvas#stage`, `.stage-vignette`, `.stage-fallback`, `.ticker-band` and `.hud-index` carry `aria-hidden="true"`.
- [ ] No text under 24px computes color `rgb(26, 109, 234)` or `rgb(0, 255, 255)`; all text other than the hidden ticker measures ≥ 4.5:1 against its background.
- [ ] `user-select` is not `none` on body text and the viewport meta allows zooming.

---

## Sources

- Dump (as recorded by v1): `tools/tmp/active-theory/` —
  `playwright/html/asset_0__adac22d2` (homepage HTML with inline
  `<style>`), `html/unsupported__d59c5307`,
  `playwright/computed-styles.json`,
  `js/app.1780406240914__653ea3bd.js` (main bundle: token block,
  keyframes, Hydra classes, event names),
  `fonts/NBArchitektStd-Regular__197a5501.woff2`, `images/` (fallback
  plate, icons), `manifest.json`; the GA `gtag/js` payload was set aside
  as non-site code.
- Repository: `websites/active-theory/design.md` (v1, 2026-06-20),
  `template/design.md` (v2), `tools/validate_design.py`,
  `tests/run-tests.js`, `showcase/html/active-theory/index.html`,
  `showcase/css/active-theory/style.css`,
  `showcase/js/active-theory/script.js` (cheap build, read only for
  drift).
- No URL was opened for v2 (network access to the original is blocked);
  no repo-root screenshot exists for this site. Contrast ratios were
  computed locally from the hex values above.

---

## Changelog

- 2026-06-20 — Initial draft (v1) by dump-miner from the dump.
- 2026-12-18 — v2 rewrite by design.md-gen v2: single `:root` token
  block with clamp guards; Jost substitute for NB Architekt; Canvas 2D
  point-field stand-in with exact projection numbers replacing the WebGL
  engine; DOM HUD, reel, about, footer and two dialogs specified for an
  accessible build; corrected v1 contrast figures (cyan 16.75:1, error
  5.17:1, light accent 9.31:1) and replaced the 1px `#1A6DEA` focus ring;
  added reduced-motion handling the original lacks; fictional copy deck
  (Vantage Loop) and cover-art recipes; Do-not list targeting the cheap
  build's Three.js CDN load, Chakra Petch font, custom cursor, awards
  section and reused studio facts; removed the analytics id and music
  track names that v1 listed.
