# Wonderland — design.md

> A structured design specification of **https://wonderland.studio**, written
> so a human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/wonderland/` (gitignored)
> **Build target:** `showcase/html/wonderland/index.html`, `showcase/css/wonderland/style.css`, `showcase/js/wonderland/script.js`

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

Wonderland is an Amsterdam brand and digital studio whose homepage is not a scrolling page at all but a single full-viewport stage: a Three.js scene in which ten featured projects float as image and video cards above a warm tan "earth" arch, and the visitor's scroll pushes a camera through them on a gentle sinusoidal zigzag while depth fog and bloom soften everything that is not in focus. All interface chrome — a centered 180×15 wordmark, numbered uppercase route links, an orange pill menu button with a pulsing dot, a pulsing "scroll to discover" label, a cream cookie card — floats over the canvas, and the nav uses `mix-blend-mode: exclusion` so its bone-colored type stays legible over any artwork. The palette is two warm neutrals (near-black `#1A191B` with bone `#DED6CB` text, and an eggshell `#ECE4DA` inverted surface) plus one burnt orange `#EC6437`. Type pairs an uppercase grotesk for headings and labels with a high-contrast serif used only for emphasized words, and a light humanist sans for prose. The scroll ends in a cream footer whose large statement rotates in word by word, and a contact sheet drops from the top of the screen with a looping video panel and a greeting whose last word cycles through translations of "friend".

**Category:** Portfolio (studio / agency, WebGL showcase)
**Primary surface observed:** Homepage (`/`) with the WebGL stage, nav, footer, cookie banner and contact modal (`?contact`); CSS and JS for `/works`, `/works/:id`, `/terms`, `/privacy`
**Tone:** confident, warm, restrained, design-literate
**Framework detected (if any):** Nuxt 2.19.5 (Vue 2, Vuex, vue-router 3), SSR + hydration; Three.js r132; GSAP 3.0.1

### Signature traits (must survive any rebuild)

1. **One stage, not a page.** On load the viewport is a single fixed scene (`#1A191B` sky, tan arch, ten floating project cards); scrolling moves through the cards rather than moving the page. The build reproduces this with a sticky stage inside a tall scroll track.
2. **Sinusoidal camera drift.** As progress `p` (0→1) advances, the scene sways horizontally by `sin(−p · π · 10)`, damped by scroll speed (observed formula `x = 1.5 · sin(−p·π·n) · (1 − min(1, 0.02·|Δ|))`); the active card is sharp and lit, cards further away sink into fog.
3. **Exclusion-blended chrome.** The fixed nav (`z-index: 1000`) is bone `#DED6CB` with `mix-blend-mode: exclusion`, so it inverts over the cream footer and the artwork instead of switching classes.
4. **Uppercase grotesk + serif accent words.** Headings are uppercase grotesk (Archivo standing in for Lay Grotesk); words wrapped in `<strong>` switch to a high-contrast serif (Instrument Serif standing in for Serifbabe) at the same size with `line-height: 0.8`.
5. **Orange pill with a pulsing point.** Primary buttons are a `#EC6437` pill (radius 30px) holding an 8px dot that pulses on hover (`pulse`, 700ms `cubic-bezier(0.19, 1, 0.22, 1)`), label 11px uppercase `0.08em`.
6. **Word-by-word rotate-in.** The footer statement's words start at `rotateY(-60deg)` and turn flat over 1600ms `cubic-bezier(0.165, 0.84, 0.44, 1)` while the whole heading rises from `translate3d(0, 90px, 0)` over 1800ms.
7. **Copy-to-clipboard email blocks.** Clicking an email column slides its uppercase label up and a confirmation label in from below (1000ms `cubic-bezier(0.19, 1, 0.22, 1)`).
8. **Contact sheet with a cycling greeting.** The modal drops from `translateY(-110%)` over 1200ms; its title ends with a word that rolls through translations of "friend" (`expo.out`, 1400ms per swap).

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the homepage's stage, nav, menu, footer, cookie
  banner, contact modal and transition overlay described here, with
  original placeholder copy and generated imagery (CSS gradients, CSS
  3D transforms instead of WebGL).
- **Is not:** a copy of the original's text, wordmark, project covers,
  videos, fonts or code, nor a Three.js scene. It does not build the
  other routes (`/works`, case pages, about, careers, ideas, manifesto),
  the per-link anchor sub-nav, the back link, the animated favicon
  sprite, the Tally form or any analytics.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base, dark) | `--black900` | `#1A191B` | observed body background, loading overlay, stage sky |
| Background (inverted surface) | `--white700` | `#ECE4DA` | observed footer, cookie banner, modal panels, close button |
| Background (paper) | `--white500` | `#F7EFE6` | observed `.color--white500`; observed button label color (not used for label in build, see Accessibility) |
| Background (lightest) | `--white300` | `#FFFBF5` | observed; menu link hover wash (spec use) |
| Text (primary on dark) | `--white900` | `#DED6CB` | observed body/nav text |
| Text (primary on light) | `--black900` | `#1A191B` | observed text on cream |
| Text (charcoal) | `--black700` | `#2F2E31` | observed `.color--black700`; card stand-in base |
| Text (warm gray) | `--black500` | `#484749` | observed; 1.90:1 on `#1A191B` → never text on dark in the build |
| Text (subdued on light) | `--black300` | `#5E5C60` | observed; 5.25:1 on `#ECE4DA` |
| Text (muted on dark, build) | `--muted-dark` | `rgba(222, 214, 203, 0.7)` | (spec) renders `#A39D96`; replaces observed 0.5 opacity (4.00:1) |
| Text (muted on light, build) | `--muted-light` | `rgba(26, 25, 27, 0.7)` | (spec) renders `#595654`; replaces observed 0.5 opacity (3.19:1) |
| Accent (primary) | `--orange900` | `#EC6437` | observed button fill, loader percent |
| Accent (hover on dark) | `--orange700` | `#F86430` | observed |
| Accent (soft) | `--orange300` | `#F59371` | observed back-arrow hover; first menu item hover (spec use) |
| Accent (selection / link hover) | `--coral` | `#FF7D50` | observed `::selection` background and page-link hover, image placeholder |
| Alternate hover fill | `--aubergine` | `#33293A` | observed `.button.isBlack` hover |
| Pulse end (green) | `--green` | `#5FE32D` | observed final color of the point pulse |
| Pulse end (lavender) | `--lavender` | `#BB96DE` | observed alternate final color |
| Fog | `--fog` | `#111111` | observed WebGL `uFogColor` |
| Progress bar | `--bar` / `--bar-fill` | `#000000` / `#FFFFFF` | observed transition progress bar |
| Shade over stage | `--shade` | `rgba(0, 0, 0, 0.85)` | observed `.artwork:after` while a modal is open |
| Hairline on dark | `--line-dark` | `#DED6CB` | observed 1px ring on link hover |
| Hairline on light | `--line-light` | `rgba(26, 25, 27, 0.2)` | (spec) footer column rules |

Stage stand-in colors (all (spec), see Substitution plan):

| Token | Value | Token | Value |
| --- | --- | --- | --- |
| `--arch-day` | `#C8A27A` | `--arch-night` | `#8C6E52` |
| `--arch-rim` | `#E3C9A6` | `--fog-day` | `#2A2622` |
| `--s-rust` | `#B5532E` | `--s-clay` | `#D08A5C` |
| `--s-sage` | `#8FA38A` | `--s-moss` | `#4F6146` |
| `--s-sea` | `#3E6E7A` | `--s-ink` | `#23324A` |
| `--s-plum` | `#5B3B5E` | `--s-sand` | `#E2CDA8` |
| `--s-rose` | `#D9A3A0` | `--s-ash` | `#77746F` |

- **Usage ratios (first viewport):** near-black sky ≈ 60 %, tan arch ≈ 20 %,
  project cards ≈ 15 %, bone chrome ≈ 3 %, orange ≈ 1 % (menu pill only),
  cream ≈ 1 % (cookie card). At the end of the scroll the cream footer
  fills the viewport.
- **Pairings (computed WCAG 2.x):**
  - `#DED6CB` on `#1A191B` — 12.17:1 (all chrome and captions on the stage)
  - `#1A191B` on `#ECE4DA` — 13.91:1 (footer, cookie, modal)
  - `#1A191B` on `#F7EFE6` — 15.39:1
  - `#1A191B` on `#EC6437` — 5.38:1 (build button label)
  - `#F7EFE6` on `#EC6437` — 2.86:1 (observed button label — fails; v1 estimated ≈ 4.5:1)
  - `#A39D96` (`--muted-dark`) on `#1A191B` — 6.52:1
  - `#595654` (`--muted-light`) on `#ECE4DA` — 5.78:1
  - `#5E5C60` on `#ECE4DA` — 5.25:1
  - `#EC6437` on `#1A191B` — 5.38:1 (loader percent)
  - `#1A191B` on `#FF7D50` — 6.92:1 (selection)
  - `#DED6CB` on `#33293A` — 9.60:1 (aubergine hover)
  - `#484749` on `#1A191B` — 1.90:1 (decorative only)
- **Theme switching:** no dark/light toggle. Inversion is per surface:
  the footer, cookie banner and modal are cream with near-black text;
  the nav never changes class — exclusion blending does the inversion
  (bone `#DED6CB` over cream `#ECE4DA` resolves to ≈ `#2E3131`,
  near-black). Observed day/night mode (local hour 6–18 = day) changes
  only the scene: the build maps it to arch and fog colors (Behavior →
  Day/night).

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (`.display`) | `var(--font-display)` | 500 | `var(--fs-display)` | `1` | `-0.02em` |
| H1 (footer statement) | `var(--font-display)` | 400 | `var(--fs-h1)` | `1` | `-0.01em` |
| H1 serif (`strong` in H1) | `var(--font-serif)` | 400 | `var(--fs-h1)` | `0.8` | `-0.01em` |
| H2 | `var(--font-display)` | 500 | `var(--fs-h2)` | `1.1` | `0` |
| H3 (project caption title) | `var(--font-display)` | 500 | `var(--fs-h3)` | `1.3` | `0` |
| H4 (modal title, sentence case) | `var(--font-display)` | 500 | `var(--fs-h4)` | `1.1` | `0` |
| H5 (column label) | `var(--font-display)` | 600 | `var(--fs-h5)` | `1.2` | `0.04em` |
| H6 (eyebrow, nav link) | `var(--font-display)` | 500 | `var(--fs-h6)` | `1.2` | `0.08em` |
| H7 (smallest label, nav number) | `var(--font-display)` | 500 | `var(--fs-h7)` | `1.2` | `0.08em` |
| Body XL (lead) | `var(--font-display)` | 500 | `var(--fs-body-xl)` | `1.18` | `0` |
| Body L | `var(--font-display)` | 500 | `var(--fs-body-l)` | `1.48` | `0` |
| Body M (prose, emails, cookie) | `var(--font-prose)` | 300 | `var(--fs-body-m)` | `1.6` | `0` |
| Body S (`body-6`) | `var(--font-prose)` | 300 | `var(--fs-body-s)` | `1.5` | `0.01em` |
| Divider (`.tdivider`, credits, page links) | `var(--font-display)` | 600 | `var(--fs-tdivider)` | `1.97` | `0` |
| Button (`.tbutton`) | `var(--font-display)` | 400 | `var(--fs-tbutton)` | `1.2` | `0.08em` |
| Discover label | `var(--font-display)` | 400 | `12px` | `1.2` | `0.02em` |
| Mono | — | — | — | — | N/A — no monospace |

`text-transform: uppercase` on H1, H2, H3, H5, H6, H7, Divider, Button and
Discover (observed); H4 is sentence case in the build (observed
`text-transform: none` on the modal title; v1's "capitalize" note for
`h4` is not used). Body roles are as written.

Resolved sizes (desktop token applies above 1000 px, mobile token at
1000 px and below):

| Token | Desktop value | Mobile value (≤ 1000px) | 375 px | 768 px | 1440 px |
| --- | --- | --- | --- | --- | --- |
| `--fs-display` | `clamp(56px, 6.1111vw, 118px)` | `clamp(40px, 10.6667vw, 56px)` (spec) | 40 | 56 | 88 |
| `--fs-h1` | `clamp(40px, 4.0278vw, 78px)` | `clamp(24px, 6.9333vw, 40px)` | 26 | 40 | 58 |
| `--fs-h2` | `clamp(29px, 2.9167vw, 56px)` | `clamp(22px, 6.4vw, 29px)` | 24 | 29 | 42 |
| `--fs-h3` | `clamp(22px, 2.2222vw, 43px)` | `clamp(17px, 4.8vw, 22px)` | 18 | 22 | 32 |
| `--fs-h4` | `clamp(26px, 2.5vw, 48px)` | `clamp(22px, 5.8667vw, 26px)` | 22 | 26 | 36 |
| `--fs-h5` | `clamp(12px, 0.9722vw, 19px)` | `clamp(12px, 3.2vw, 14px)` | 12 | 14 | 14 |
| `--fs-h6` | `clamp(11px, 0.7639vw, 15px)` | `clamp(11px, 2.9333vw, 13px)` | 11 | 13 | 11 |
| `--fs-h7` | `clamp(10px, 0.625vw, 12px)` | `clamp(10px, 2.1333vw, 11px)` | 10 | 11 | 10 |
| `--fs-body-xl` | `clamp(26px, 2.5694vw, 49px)` | `clamp(20px, 5.8667vw, 26px)` | 22 | 26 | 37 |
| `--fs-body-l` | `clamp(16px, 1.5278vw, 29px)` | `clamp(16px, 4.8vw, 18px)` | 18 | 18 | 22 |
| `--fs-body-m` | `clamp(16px, 1.25vw, 24px)` | `clamp(15px, 4.2667vw, 18px)` | 16 | 18 | 18 |
| `--fs-body-s` | `clamp(14px, 1.1111vw, 21px)` | `clamp(12px, 2.6667vw, 14px)` | 12 | 14 | 16 |
| `--fs-tdivider` | `clamp(10px, 0.6944vw, 13px)` | `clamp(10px, 2.4vw, 12px)` | 10 | 12 | 10 |
| `--fs-tbutton` | `clamp(11px, 0.7736vw, 15px)` | `clamp(11px, 2.9707vw, 13px)` | 11.14 | 13 | 11.14 |

Notes:

- **Observed formulas:** the original sets `html { font-size: 2.0833333vw; line-height: 1.2; letter-spacing: 0.01em }`
  and writes every size in raw `vw` (desktop values = the middle `vw`
  term of each desktop clamp; mobile values = the middle term of each
  mobile clamp, 375-based). At 1440: H1 58px, H2 42px, H3 32px, H5
  14px, H6 11px, H7 9px, body-m 18px, tdivider 10px, tbutton 11.14px.
- **Contradiction resolved (mobile jump):** the original's mobile sizes
  are `vw` of the current width, so at 1000 px its H1 is 69px — larger
  than at 1440. The build caps every mobile token at the desktop size
  at 1000 px (the clamp maxima) so type never grows when the window
  shrinks (spec).
- **Floors raised (spec):** H7 is observed at 9px (1440) and 8px (375);
  the build floors it at 10px. Body S is observed at 10px on mobile;
  floored at 12px.
- **Modal title** uses `--fs-h4` = observed `2.5vw` desktop / `5.8667vw`
  mobile, weight 500, line-height 1.1 (the observed modal title values;
  the generic `h4` class at `2.6389vw` is not used in the build).
- **Serif swap:** `strong { font-family: var(--font-serif); font-weight: 400; line-height: 0.8; display: inline }`
  inside headings (observed). Archivo's uppercase and Instrument
  Serif's uppercase are set in the same `font-size`.
- **text-wrap:** `balance` (spec) on H1, H2, H4.
- **Rendering:** `-webkit-font-smoothing: antialiased`; `font-kerning: normal`.
- **Selection:** `::selection { background: #FF7D50; color: #1A191B }` (observed).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Lay Grotesk 400 / 500 / 600 (self-hosted) | Archivo | 400, 500, 600 | `"Archivo", "Helvetica Neue", Arial, sans-serif` | sturdy grotesk whose uppercase holds up at both 10px labels and 88px display; has all three weights |
| Serifbabe Alpha Trial 400 (self-hosted, trial) | Instrument Serif | 400 | `"Instrument Serif", "Times New Roman", Georgia, serif` | narrow high-contrast display serif; reads as a deliberate accent next to a grotesk at the same size |
| NB International Pro Light 300 (+ italic) | Inter | 300 | `"Inter", -apple-system, "Segoe UI", sans-serif` | neutral light humanist sans for prose; the italic is not used on the homepage |

- **Exact link (only this one):**
  `https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Instrument+Serif&family=Inter:wght@300&display=swap`

### Spacing & radius

- **Base unit:** none fixed; sizes are fluid `vw` on a 1440 reference
  (observed) and 375 reference below 1000 px. Common steps at 1440:
  3, 4, 8, 10, 12, 20, 30, 35, 40, 46, 51, 65, 78, 129, 155, 350 px.
- **Page gutter:** `--gutter: clamp(20px, 2.0833vw, 40px)` → 30px at
  1440 (observed `2.0833vw` nav padding); mobile `6.4vw` → 24px at 375.
- **Spacing tokens (observed `vw`; px at 1440 / 375):**

| Token | Desktop | Mobile (≤ 1000px) | Used for |
| --- | --- | --- | --- |
| `--nav-pad-y` | `2.2222vw` (32) | `6.4vw` (24) | nav top padding |
| `--gutter` | `clamp(20px, 2.0833vw, 40px)` (30) | `6.4vw` (24) | nav sides, footer bottom strip, stage caption |
| `--footer-pad-top` | `8.9583vw` (129) | `21.3333vw` (80) | footer top padding |
| `--footer-pad-bottom` | `2.4306vw` (35) | `4.2667vw` (16) | footer bottom padding |
| `--footer-indent` | `10.7639vw` (155) | `6.4vw` (24) | footer heading and columns left offset |
| `--col-w` | `24.3056vw` (350) | `100%` | footer columns |
| `--col-gap-b` | `3.5417vw` (51) | `10.6667vw` (40) | footer column margin-bottom |
| `--discover-b` | `5.4167vw` (78) | `20.8vw` (78) | discover label bottom offset |
| `--cookie-pad` | `1.3889vw 2.7778vw` (20 / 40) | `4vw 5.3333vw` (15 / 20) | cookie padding |
| `--cookie-off` | `1.3889vw` bottom, `2.7778vw` right | `4vw` both | cookie position |
| `--modal-top` | `0.2083vw` (3) | `0` | modal and menu sheet top |
| `--modal-w` | `71.5972vw` (1031) | `100%` | modal container |
| `--modal-left-w` | `34.7917vw` (501) | hidden | video panel |
| `--modal-right-w` | `36.5972vw` (527) | `100%` | text panel |
| `--modal-gap` | `0.2083vw` (3) | `2.1333vw` (8) | gap between panels and buttons |
| `--modal-pad` | `1.7361vw 3.1944vw` (25 / 46) | `10.6667vw 6.9333vw 4.2667vw` | right panel padding |
| `--close` | `3.5417vw` (51) | `9.6vw` (36) | close button diameter |
| `--btn-big-h` | `4.5139vw` (65) | `12.8vw` (48) | big buttons |
| `--point` | `0.5556vw` (8) | `2.1333vw` (8) | button dot |
| `--anchor-dot` | `0.2778vw` (4) | `1.0667vw` (4) | nav active dot |
| `--logo-w` × `--logo-h` | `12.5vw × 1.0417vw` (180 × 15) | observed `48vw × 4vw` (180 × 15 at 375); build `clamp(150px, 48vw, 240px)` × `w / 12` (spec cap, else 368px wide at 768) | wordmark |

- **Button inner padding:** `8px 16px` (observed).
- **Radii (observed):** `--r-xs: 0.2778vw` (4), `--r-sm: 0.6944vw` (10;
  big buttons, modal panels, menu sheet), `--r-md: 0.8333vw` (12; link
  ring, noColor buttons), `--r-pill: 30px` (default button inner),
  `--r-lg: 2.0833vw` (30), mobile `--r-sm` becomes `2.6667vw` (10 at 375),
  `--r-round: 50%` (point, anchor dot, close button). Project cards
  (spec) `--r-card: 0.6944vw` (10).
- **Shadows:** none on the homepage (the only observed shadow belongs to
  the third-party form embed). `--shadow-none: none`. Project cards use
  a glow stand-in (`--glow`) instead of bloom (spec).
- **Borders / hairlines:** 1px `#DED6CB` ring on link hover (observed);
  1px `rgba(26, 25, 27, 0.2)` rules in the footer (spec); the
  newsletter loading bar is 1px tall (observed).
- **Z-index layers:**

| Layer | Token | Value | Source |
| --- | --- | --- | --- |
| Stage (artwork) | `--z-stage` | 0 | observed |
| Stage caption + discover | `--z-stage-ui` | 5 | spec |
| Footer (in flow) | `--z-footer` | 10 | spec |
| Transition overlay | `--z-transition` | 100 | observed |
| Loading overlay | `--z-loading` | 900 | observed |
| Menu sheet | `--z-menu` | 950 | spec (below nav so the toggle stays on top) |
| Nav | `--z-nav` | 1000 | observed |
| Cookie banner | `--z-cookie` | 10000 | observed |
| Contact modal | `--z-modal` | 10000 | observed (later in DOM than cookie) |
| Skip link | `--z-skip` | 20000 | spec |

### Iconography

- **Style:** hand-made inline SVG, 1px strokes, round joins; no icon
  library (observed).
- **Inventory for the build (generic geometry written for the build):**

1. **Arrow** (11×10; used in project caption and page links):

```html
<svg class="ico-arrow" width="11" height="10" viewBox="0 0 11 10" aria-hidden="true" focusable="false">
  <path d="M10 5L5.8 1M10 5L5.8 9M10 5H0" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
</svg>
```

   Points right (the observed back arrow points left; the build only
   needs forward arrows). Hover: `translateX(35%)`, 700ms `--ease-expo`
   (observed distance and timing, mirrored direction).
2. **Cross** (close button, 14×14):
   `<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`.
3. **Burger** — two `<span>` lines (Components → Menu toggle), not SVG.
4. **Wordmark** — text, not SVG (Components → Wordmark). The original's
   letter-cut SVG is not reproduced.
5. **Social links** — text labels, no icons (spec; the original uses
   CMS-hosted icon images).
6. **Favicon** (inline data URI, spec): `viewBox="0 0 32 32"`,
   `<rect width="32" height="32" rx="8" fill="#1A191B"/><circle cx="16" cy="16" r="6" fill="#EC6437"/>`.
   Static — the original animates its favicon from a sprite every
   second; the build does not.

---

## Design Tokens

```css
:root {
  /* color — observed */
  --black900: #1A191B;
  --black700: #2F2E31;
  --black500: #484749;
  --black300: #5E5C60;
  --white900: #DED6CB;
  --white700: #ECE4DA;
  --white500: #F7EFE6;
  --white300: #FFFBF5;
  --orange900: #EC6437;
  --orange700: #F86430;
  --orange300: #F59371;
  --coral: #FF7D50;
  --aubergine: #33293A;
  --green: #5FE32D;
  --lavender: #BB96DE;
  --fog: #111111;
  --bar: #000000;
  --bar-fill: #FFFFFF;
  --shade: rgba(0, 0, 0, 0.85);
  --line-dark: #DED6CB;
  /* color — spec */
  --muted-dark: rgba(222, 214, 203, 0.7);
  --muted-light: rgba(26, 25, 27, 0.7);
  --line-light: rgba(26, 25, 27, 0.2);
  --arch-day: #C8A27A;
  --arch-night: #8C6E52;
  --arch-rim: #E3C9A6;
  --fog-day: #2A2622;
  --s-rust: #B5532E;
  --s-clay: #D08A5C;
  --s-sage: #8FA38A;
  --s-moss: #4F6146;
  --s-sea: #3E6E7A;
  --s-ink: #23324A;
  --s-plum: #5B3B5E;
  --s-sand: #E2CDA8;
  --s-rose: #D9A3A0;
  --s-ash: #77746F;
  --arch: var(--arch-night);          /* JS sets data-mode on <body> */
  --fog-now: var(--fog);

  /* type */
  --font-display: "Archivo", "Helvetica Neue", Arial, sans-serif;
  --font-serif: "Instrument Serif", "Times New Roman", Georgia, serif;
  --font-prose: "Inter", -apple-system, "Segoe UI", sans-serif;
  --fs-display: clamp(56px, 6.1111vw, 118px);
  --fs-h1: clamp(40px, 4.0278vw, 78px);
  --fs-h2: clamp(29px, 2.9167vw, 56px);
  --fs-h3: clamp(22px, 2.2222vw, 43px);
  --fs-h4: clamp(26px, 2.5vw, 48px);
  --fs-h5: clamp(12px, 0.9722vw, 19px);
  --fs-h6: clamp(11px, 0.7639vw, 15px);
  --fs-h7: clamp(10px, 0.625vw, 12px);
  --fs-body-xl: clamp(26px, 2.5694vw, 49px);
  --fs-body-l: clamp(16px, 1.5278vw, 29px);
  --fs-body-m: clamp(16px, 1.25vw, 24px);
  --fs-body-s: clamp(14px, 1.1111vw, 21px);
  --fs-tdivider: clamp(10px, 0.6944vw, 13px);
  --fs-tbutton: clamp(11px, 0.7736vw, 15px);
  --fs-discover: 12px;
  --ls-label: 0.08em;
  --ls-h5: 0.04em;
  --ls-h1: -0.01em;
  --ls-display: -0.02em;

  /* space */
  --gutter: clamp(20px, 2.0833vw, 40px);
  --nav-pad-y: 2.2222vw;
  --footer-pad-top: 8.9583vw;
  --footer-pad-bottom: 2.4306vw;
  --footer-indent: 10.7639vw;
  --col-w: 24.3056vw;
  --col-gap-b: 3.5417vw;
  --discover-b: 5.4167vw;
  --cookie-pad-y: 1.3889vw;
  --cookie-pad-x: 2.7778vw;
  --cookie-b: 1.3889vw;
  --cookie-r: 2.7778vw;
  --modal-top: 0.2083vw;
  --modal-w: 71.5972vw;
  --modal-left-w: 34.7917vw;
  --modal-right-w: 36.5972vw;
  --modal-gap: 0.2083vw;
  --modal-pad-y: 1.7361vw;
  --modal-pad-x: 3.1944vw;
  --close: 3.5417vw;
  --btn-big-h: 4.5139vw;
  --btn-pad-y: 8px;
  --btn-pad-x: 16px;
  --point: 0.5556vw;
  --anchor-dot: 0.2778vw;
  --logo-w: 12.5vw;
  --logo-h: 1.0417vw;
  --heading-rise: 90px;
  --card-w: 22vw;                    /* spec */
  --card-step: 46svh;                /* spec: vertical distance between cards */
  --track-step: 70svh;               /* spec: scroll length per project */

  /* radius, shadow, border */
  --r-xs: 0.2778vw;
  --r-sm: 0.6944vw;
  --r-md: 0.8333vw;
  --r-lg: 2.0833vw;
  --r-pill: 30px;
  --r-round: 50%;
  --r-card: 0.6944vw;
  --shadow-none: none;
  --ring: 1px solid var(--line-dark);
  --rule-light: 1px solid var(--line-light);
  --glow: radial-gradient(closest-side, rgba(236, 100, 55, 0.35), rgba(236, 100, 55, 0));

  /* motion */
  --ease-expo: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-reveal: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-pop: cubic-bezier(0.22, 1.45, 0.36, 1);
  --ease-load: cubic-bezier(0.455, 0.03, 0.515, 0.955);
  --ease-css: ease;
  --dur-micro: 170ms;
  --dur-nav: 250ms;
  --dur-fade: 300ms;
  --dur-page: 500ms;
  --dur-pulse: 700ms;
  --dur-copy: 1000ms;
  --dur-burger: 400ms;
  --dur-modal: 1200ms;
  --dur-word-swap: 1400ms;
  --dur-word: 1600ms;
  --dur-heading: 1800ms;
  --dur-load: 2000ms;
  --dur-discover: 2000ms;
  --word-stagger: 40ms;              /* spec */
  --lerp: 0.06;                      /* spec, read by JS */

  /* layers */
  --z-stage: 0;
  --z-stage-ui: 5;
  --z-footer: 10;
  --z-transition: 100;
  --z-loading: 900;
  --z-menu: 950;
  --z-nav: 1000;
  --z-cookie: 10000;
  --z-modal: 10000;
  --z-skip: 20000;

  /* breakpoints (desktop-first; use literally in @media):
     mobile   : (max-width: 1000px)
     small    : (max-width: 750px)
     short    : (max-height: 1000px)  -> modal max-height
     touch    : (hover: none)                                         */
}

body[data-mode="day"] {
  --arch: var(--arch-day);
  --fog-now: var(--fog-day);
}
```

Mobile overrides (inside `@media (max-width: 1000px)`):

```css
:root {
  --fs-display: clamp(40px, 10.6667vw, 56px);
  --fs-h1: clamp(24px, 6.9333vw, 40px);
  --fs-h2: clamp(22px, 6.4vw, 29px);
  --fs-h3: clamp(17px, 4.8vw, 22px);
  --fs-h4: clamp(22px, 5.8667vw, 26px);
  --fs-h5: clamp(12px, 3.2vw, 14px);
  --fs-h6: clamp(11px, 2.9333vw, 13px);
  --fs-h7: clamp(10px, 2.1333vw, 11px);
  --fs-body-xl: clamp(20px, 5.8667vw, 26px);
  --fs-body-l: clamp(16px, 4.8vw, 18px);
  --fs-body-m: clamp(15px, 4.2667vw, 18px);
  --fs-body-s: clamp(12px, 2.6667vw, 14px);
  --fs-tdivider: clamp(10px, 2.4vw, 12px);
  --fs-tbutton: clamp(11px, 2.9707vw, 13px);
  --gutter: 6.4vw;
  --nav-pad-y: 6.4vw;
  --footer-pad-top: 21.3333vw;
  --footer-pad-bottom: 4.2667vw;
  --footer-indent: 6.4vw;
  --col-w: 100%;
  --col-gap-b: 10.6667vw;
  --discover-b: 20.8vw;
  --cookie-pad-y: 4vw;
  --cookie-pad-x: 5.3333vw;
  --cookie-b: 4vw;
  --cookie-r: 4vw;
  --modal-top: 0;
  --modal-w: 100%;
  --modal-gap: 2.1333vw;
  --close: 9.6vw;
  --btn-big-h: 12.8vw;
  --point: 2.1333vw;
  --anchor-dot: 1.0667vw;
  --logo-w: clamp(150px, 48vw, 240px);
  --logo-h: calc(var(--logo-w) / 12);
  --r-sm: 2.6667vw;
  --r-md: 3.2vw;
  --r-card: 2.6667vw;
  --card-w: 64vw;
  --card-step: 52svh;
  --track-step: 60svh;
}
```

---

## Layout & Grid

- **Max content width:** none — fluid (observed).
- **Page gutter:** `--gutter` (30px at 1440, 24px at 375).
- **Grid:** no CSS grid in the original. Recipes the build MUST use:
  - Nav: `display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; padding: var(--nav-pad-y) var(--gutter) 0` (spec arrangement of the observed parts: back-link slot, centered wordmark, links + toggle).
  - Stage: `position: sticky; top: 0; height: 100svh; overflow: hidden` inside `#track` (`height: calc(100svh + 9 * var(--track-step))`) (spec stand-in for the fixed WebGL canvas plus custom scroller).
  - Footer columns: `display: flex; flex-wrap: wrap; padding-left: var(--footer-indent)`; each column `width: var(--col-w); margin-bottom: var(--col-gap-b)` → three columns per row at 1440 (155 + 3 × 350 = 1205 px), one column on mobile.
  - Modal: `display: flex; justify-content: flex-end; gap: var(--modal-gap); width: var(--modal-w); margin: 0 auto`.
- **Breakpoints (the build MUST use these exact strings):**

| Name | Query | Source |
| --- | --- | --- |
| desktop | default (> 1000px) | observed |
| mobile | `@media (max-width: 1000px)` | observed (CSS and `vue-mq` `md: 1000`) |
| small | `@media (max-width: 750px)` | observed (`vue-mq` `sm: 750`), used for minor tweaks (spec) |
| short | `@media (max-height: 1000px)` | observed (modal max-height) |
| touch | `@media (hover: none)` | spec |

- **Vertical rhythm:** none; sections are the stage (100svh, sticky)
  and the footer (auto height).

Page flow, top to bottom:
`.skip` → `#loading` (fixed overlay) → `#nav` (fixed) → `#menu` (fixed
sheet, hidden) → `main#main` > `#track` > `#stage` (sticky) →
`footer#footer` → `#cookie` (fixed) → `#transition` (fixed, hidden) →
`#contact` (fixed modal, hidden).

---

## Page Blueprint

### 1. Skip link (`.skip`)

- **Purpose:** keyboard bypass (build improvement).
- **Box:** `position: fixed; top: 12px; left: 12px; z-index: var(--z-skip); padding: 8px 16px; border-radius: var(--r-pill); background: var(--orange900); color: var(--black900); font: 400 var(--fs-tbutton)/1.2 var(--font-display); letter-spacing: var(--ls-label); text-transform: uppercase; transform: translateY(-200%)`;
  `:focus` → `translateY(0)`, transition `transform var(--dur-page) var(--ease-expo)`.
- **Contents:** `<a class="skip" href="#footer">` key `skip` (skips the
  stage, which is long to scroll through).

### 2. Loading overlay (`#loading`)

- **Purpose:** covers the page until the stage is ready (observed
  `.loading-overlay`, `#1A191B`, `z-index: 900`).
- **Box:** `position: fixed; inset: 0; z-index: var(--z-loading); background: var(--black900); display: grid; place-items: center; transition: opacity var(--dur-page) linear, visibility 0s linear var(--dur-page)`.
  `.is-done` → `opacity: 0; visibility: hidden`.
- **Contents:** `p.loader` (H7 role at 11px fixed, observed `11px`,
  weight 500, `letter-spacing: 0.08em`, color `--orange900`): text key
  `loader.label` + `span.loader-n` (the percent, `font-variant-numeric: tabular-nums`,
  animation `pulse-infinite 1s linear infinite`, observed).
- **Motion:** Intro timeline steps 0–2.
- **No-JS:** `html:not(.js) #loading { display: none }`.

### 3. Nav (`#nav`)

- **Purpose:** wordmark, route links, menu toggle.
- **Box:** `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-nav); display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; padding: var(--nav-pad-y) var(--gutter) 0; color: var(--white900); mix-blend-mode: exclusion; pointer-events: none; opacity: 0; visibility: hidden; transition: opacity var(--dur-micro) linear, visibility var(--dur-micro) linear`.
  `.show` → `opacity: 1; visibility: visible` (observed). Interactive
  children set `pointer-events: auto`.
- **Contents (DOM order):**
  1. `div.nav-left` — empty on the homepage (the original's back link
     lives here on sub-routes; not built). Holds `p.nav-tag` (H7 role,
     color inherited, so it blends like the rest of the nav) key
     `nav.tag`, desktop only (spec, gives the left column a purpose).
  2. `a.wordmark[href="#stage"]` — centered, `width: var(--logo-w); height: var(--logo-h)`
     (180 × 15 at both 1440 and 375, observed); Components → Wordmark.
  3. `div.nav-right` (`display: flex; justify-content: flex-end; align-items: flex-start; gap: 24px` (spec)):
     `ul.links` (Components → Nav link; keys `nav.1`–`nav.6`;
     `display: flex; gap: 4px` (spec)) and `button.toggle`
     (Components → Menu toggle).
- **Responsive:** ≤ 1000 px: `.nav-tag` and `ul.links` hidden; grid
  becomes `1fr auto 1fr` with the wordmark centered and the toggle in
  the right cell.
- **Blend note:** because of `mix-blend-mode: exclusion` the build MUST
  NOT give `#nav` a background, and MUST keep it a direct child of
  `<body>` so it blends with the stage and footer behind it.

### 4. Menu sheet (`#menu`)

- **Purpose:** full route list at every width (spec stand-in: the
  original's burger state is observed but its open panel is not
  recorded in the dump; the build reuses the contact sheet's geometry
  and easing).
- **Box:** `position: fixed; top: var(--modal-top); left: 50%; width: var(--modal-w); z-index: var(--z-menu); transform: translateX(-50%) translateY(-110%); background: var(--white700); color: var(--black900); border-radius: var(--r-sm); padding: calc(var(--nav-pad-y) + 48px) var(--modal-pad-x) var(--modal-pad-x); visibility: hidden; transition: transform var(--dur-modal) var(--ease-expo), visibility 0s linear var(--dur-modal)`.
  `.is-open` → `transform: translateX(-50%) translateY(0); visibility: visible; transition-delay: 0s`.
- **Contents:** `nav[aria-label="Menu"] ol.menu-list` — 7 items, each
  `a.menu-link` = `span.menu-n` (H7) + `span.menu-t` (H2 role,
  uppercase); keys `menu.1`–`menu.7`. `p.menu-foot` (Divider role,
  `--muted-light`) key `menu.foot`.
- **Motion:** Behavior → Menu; items fade in with 50ms stagger starting
  at 250ms (observed anchor stagger `.25s, .3s, .35s…`).
- **Responsive:** ≤ 1000 px: `width: 100%; left: 0; transform: translateY(-110%)`
  (no X centering), `border-radius: 0 0 var(--r-sm) var(--r-sm)`,
  `max-height: 100svh; overflow-y: auto`.

### 5. Track and stage (`#track`, `#stage`)

- **Purpose:** the scroll-driven project carousel (stand-in for the
  WebGL artwork).
- **Track box:** `main#main > section#track[aria-label]`:
  `position: relative; height: calc(100svh + 9 * var(--track-step))`
  (10 projects → 9 steps). Inside it, 10 invisible snap markers
  `span.snap` at `top: calc(var(--i) * var(--track-step))`,
  `height: 1px; position: absolute; scroll-snap-align: start` (used on
  mobile only).
- **Stage box:** `div#stage` — `position: sticky; top: 0; height: 100svh; overflow: hidden; background: var(--black900); perspective: 1200px; z-index: var(--z-stage)`.
  `#stage::after` (observed `.artwork:after`) — `content: ""; position: absolute; inset: 0; background: var(--shade); opacity: 0; pointer-events: none; transition: opacity var(--dur-page) linear`;
  `body.is-shaded #stage::after { opacity: 1 }` while the menu or modal is open.
- **Layers (DOM order inside `#stage`):**
  1. `div.sky` — `position: absolute; inset: 0; background: radial-gradient(120% 80% at 50% 110%, var(--fog-now) 0%, var(--black900) 60%)`.
  2. `div.arch` — the earth arch: `position: absolute; left: 50%; top: 64svh; width: 170vw; height: 170vw; margin-left: -85vw; border-radius: 50%; background: radial-gradient(closest-side, var(--arch-rim) 0%, var(--arch) 38%, var(--black700) 70%, var(--black900) 100%); transform: rotate(var(--arch-rot, 0deg)); transition: background var(--dur-page) linear`
     (spec; `--arch-rot` = `p × -24deg`, set by JS).
  3. `div.glow` — `position: absolute; left: 50%; top: 50%; width: 60vw; height: 60vw; margin: -30vw 0 0 -30vw; background: var(--glow); pointer-events: none` (bloom stand-in, spec).
  4. `ol.cards` — `position: absolute; inset: 0; list-style: none; margin: 0; padding: 0; transform-style: preserve-3d; transform: translateX(var(--sway, 0px))`;
     10 `li.card-li`, each holding `button.card` (Components → Project
     card), absolutely centered: `left: 50%; top: 50%; width: var(--card-w); margin-left: calc(var(--card-w) / -2); aspect-ratio: 4 / 5; translate: 0 -50%`.
     Per-card transform is written by JS (Behavior → Stage).
  5. `div.fog` — `position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, var(--black900) 0%, transparent 22%, transparent 78%, var(--black900) 100%)` (depth-fog stand-in, spec).
  6. `div.caption` (Components → Project caption) — `position: absolute; left: var(--gutter); bottom: var(--gutter); z-index: var(--z-stage-ui)`.
  7. `p.counter` — `position: absolute; right: var(--gutter); bottom: var(--gutter); z-index: var(--z-stage-ui)`; H7 role; text `03 / 10` style (`aria-hidden="true"`; the live caption announces).
  8. `button.discover` (Components → Discover label) — centered,
     `bottom: var(--discover-b)`.
  9. `h1.hidden-visually` key `seo.h1` (observed: the homepage H1 is
     visually hidden).
- **Motion:** Intro (cards rise in); Stage behavior (scroll mapping,
  sway, lerp); day/night.
- **Responsive:** ≤ 1000 px: card width 64vw; caption moves above the
  discover label (`bottom: calc(var(--discover-b) + 48px)`, centered,
  `text-align: center`); counter hidden; `html { scroll-snap-type: y proximity }` (spec stand-in for the observed vertical Swiper with `speed: 500`).

### 6. Footer (`#footer`)

- **Purpose:** studio statement, contact columns, newsletter, credits.
- **Box:** `position: relative; z-index: var(--z-footer); background: var(--white700); color: var(--black900); padding: var(--footer-pad-top) 0 var(--footer-pad-bottom)` (observed).
- **Contents (DOM order):**
  1. `div.f-top` (`padding: 0 var(--gutter) 0 var(--footer-indent); margin-bottom: 7.0833vw` (spec, 102px)):
     `h2.heading` (H1 role; Components → Word heading) key `footer.h`;
     `max-width: 72vw` (spec); serif words wrapped in `<strong>`.
  2. `div.f-content` — flex-wrap columns (Layout recipe); five
     `div.col`:
     1. `button.mail-col` (Components → Email column) keys `footer.c1.label`, `footer.c1.mail`.
     2. `button.mail-col` keys `footer.c2.label`, `footer.c2.mail`.
     3. `form.news-col` (Components → Newsletter field) keys `footer.c3.*`.
     4. `div.col-address`: `p.col-label` (H5) key `footer.c4.label`;
        `address` (Body M, `font-style: normal`, color `--muted-light`)
        keys `footer.c4.l1`, `footer.c4.l2`.
     5. `div.col-social`: `p.col-label` (H5) key `footer.c5.label`;
        `ul` of 4 `a.social` (Body M; keys `footer.social.1`–`4`;
        `opacity: 1 → 0.5` on hover, 170ms linear, observed).
  3. `div.f-bottom` (`display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; padding: 30px var(--gutter) 0; border-top: var(--rule-light); margin: 0 var(--gutter)` (spec rule; observed padding values)):
     `p.credits` (Divider role, `--muted-light`) key `footer.credits`;
     `button.motion-toggle` (Divider role; Components → Motion toggle)
     key `footer.motion.on` / `footer.motion.off`;
     `ul.pages` (`display: flex; gap: 0.625vw` (observed `0.625vw`
     left margin), each `a.page-link` Divider role, color `--black900`,
     hover `--coral` + underline) keys `footer.page.1`–`3`.
- **Motion:** Footer reveal (Behavior).
- **Responsive:** ≤ 1000 px columns full width, `f-bottom` stacks
  (`flex-direction: column; align-items: flex-start`).

### 7. Cookie banner (`#cookie`)

- **Box:** `aside#cookie[aria-label="Cookie notice"]` — `position: fixed; right: var(--cookie-r); bottom: var(--cookie-b); z-index: var(--z-cookie); display: flex; align-items: center; gap: 24px; padding: var(--cookie-pad-y) var(--cookie-pad-x); background: var(--white700); color: var(--black900); border-radius: var(--r-sm) (spec); opacity: 0; visibility: hidden; transform: translateY(12px); transition: opacity var(--dur-page) linear, transform var(--dur-modal) var(--ease-expo), visibility 0s linear var(--dur-page)`.
  `.show` → visible, `translateY(0)`, no visibility delay.
- **Contents:** `p` (Body M, observed `NB International Pro` 18px
  / 1.6) key `cookie.text`; `button.btn` (default variant) key
  `cookie.ok`, starting `opacity: 0` and fading in over 1000ms linear
  once the banner shows (observed).
- **Behavior:** Cookie (Behavior → Cookie).
- **Responsive:** ≤ 1000 px `left: var(--cookie-r)` too (full width
  minus offsets).

### 8. Transition overlay (`#transition`)

- **Purpose:** the project-open transition (observed
  `.transition-work`), played when the active card is pressed.
- **Box:** `section#transition[aria-hidden="true"]` — `position: fixed; left: 0; bottom: 0; width: 100%; height: 100svh; z-index: var(--z-transition); padding: 0 var(--gutter); opacity: 0; visibility: hidden; transition: opacity var(--dur-page) linear, padding var(--dur-heading) var(--ease-expo)`.
  `.show` → `opacity: 1; visibility: visible; padding: 0` (observed:
  padding 2.0833vw → 0 over 1.8s).
- **Contents:** `div.t-fill` (`position: absolute; inset: 0; background: var(--card-bg)` — the pressed card's gradient, copied into a custom property);
  `div.t-progress` (`position: absolute; top: 50%; left: 50%; width: 50%; height: 2px; transform: translate(-50%, -50%); background: var(--bar); z-index: 10; animation: loadOpacity 1.2s ease forwards`)
  > `div.t-inner` (`height: 100%; background: var(--bar-fill); transform: scaleX(0); transform-origin: left; transition: transform var(--dur-modal) ease`; `.show .t-inner { transform: scaleX(1) }`) — all observed;
  `p.t-title` (H2 role, `--white900`, centered below the bar, `margin-top: 40px` (spec)).
- **Behavior:** Transition overlay (Behavior).

### 9. Contact modal (`#contact`)

- **Box:** `div#contact[role="dialog"][aria-modal="true"][aria-labelledby="contact-title"]` —
  `position: fixed; top: var(--modal-top); left: 50%; width: 100vw; z-index: var(--z-modal); pointer-events: none; visibility: hidden`;
  inner `div.c-inner` `transform: translateX(-50%) translateY(-110%) translateZ(0); opacity: 0; transition: transform 0s var(--ease-expo) var(--dur-modal), opacity var(--dur-page) linear 0s` (observed hidden-state transition: snaps back after 1.2s);
  `.show .c-inner` → `transform: translateX(-50%) translateZ(0); opacity: 1; transition: transform var(--dur-modal) var(--ease-expo), opacity var(--dur-fade) linear` (observed).
  `div.c-inner` is `position: absolute; left: 50%; top: 0; width: 100%`
  (so the X translate centers it).
- **Contents:** `div.c-container` (Modal recipe):
  1. `div.c-left` (`width: var(--modal-left-w); background: var(--white700); border-radius: var(--r-sm); overflow: hidden; aspect-ratio: 501 / 640` (spec)) →
     `div.c-video` (video stand-in, `--media-loop`, animated `drift`).
  2. `div.c-right` (`position: relative; width: var(--modal-right-w); background: var(--white700); color: var(--black900); border-radius: var(--r-sm); padding: var(--modal-pad-y) var(--modal-pad-x); display: flex; flex-direction: column; gap: 32px` (spec gap)):
     - `h2#contact-title.c-title` (H4 role) — key `contact.title`
       followed by `span.c-word-mask` (`display: inline-block; overflow: hidden; vertical-align: bottom; height: 1.1em`)
       > `span.c-word` (cycling word; keys `contact.words`).
     - two `button.mail-col` (keys `contact.c1.*`, `contact.c2.*`).
     - `ul.c-social` (row, `gap: 16px`, keys `footer.social.1`–`4`).
     - `div.c-buttons` (`display: flex; gap: var(--modal-gap)`): two
       `a.btn.btn--big.btn--nocolor` keys `contact.b1`, `contact.b2`.
  3. `button.c-close[aria-label]` key `contact.close` — Components →
     Close button; sits on the seam between the two panels: inside
     `.c-container` (`position: relative`) at
     `position: absolute; top: var(--modal-pad-y); left: calc(var(--modal-left-w) - var(--close) / 2)`
     (spec simplification of the observed `left: 34.8611vw`).
  - Columns inside `.c-right` fade in at 300ms, 500ms, 700ms after
    open (observed stagger).
- **Responsive:** ≤ 1000 px `.c-left` hidden; `.c-right` full width,
  `border-radius: 0 0 var(--r-sm) var(--r-sm)`; close button
  `top: 2.1333vw; right: 8.5333vw; left: auto` (observed);
  `@media (max-height: 1000px) { .c-right { max-height: 100svh; overflow-y: auto } }`
  (observed query, spec value).

### DOM skeleton

```html
<body data-mode="night">
  <a class="skip" href="#footer"></a>
  <div id="loading" aria-hidden="true"><p class="loader"><span class="loader-l"></span> <span class="loader-n">0%</span></p></div>
  <nav id="nav" aria-label="Primary">
    <div class="nav-left"><p class="nav-tag"></p></div>
    <a class="wordmark" href="#stage" aria-label="Wonderland, home"><span aria-hidden="true">WONDERLAND</span></a>
    <div class="nav-right">
      <ul class="links">
        <li><a class="nav-link" href="#stage"><span class="nav-n">02</span><span class="nav-t">Work</span><span class="nav-dot"></span></a></li>
        <!-- ×6 -->
      </ul>
      <button class="btn toggle" type="button" aria-expanded="false" aria-controls="menu">
        <span class="inner tbutton"><span class="burger" aria-hidden="true"><i></i><i></i></span><span class="toggle-l">Menu</span></span>
      </button>
    </div>
  </nav>
  <div id="menu" aria-hidden="true">
    <nav aria-label="Menu"><ol class="menu-list"><li><a class="menu-link" href="#stage"><span class="menu-n"></span><span class="menu-t"></span></a></li><!-- ×7 --></ol></nav>
    <p class="menu-foot"></p>
  </div>
  <main id="main">
    <section id="track" aria-label="Featured projects">
      <span class="snap" style="--i:0"></span><!-- ×10 -->
      <div id="stage">
        <div class="sky"></div>
        <div class="arch"></div>
        <div class="glow"></div>
        <ol class="cards">
          <li class="card-li"><button class="card" type="button" style="--card-bg: var(--p1)" aria-label=""><span class="card-fill"></span><span class="card-n">01</span></button></li>
          <!-- ×10 -->
        </ol>
        <div class="fog"></div>
        <div class="caption" aria-live="polite"><p class="cap-n"></p><p class="cap-t"></p><p class="cap-d"></p></div>
        <p class="counter" aria-hidden="true"></p>
        <button class="discover" type="button"></button>
        <h1 class="hidden-visually"></h1>
      </div>
    </section>
  </main>
  <footer id="footer">
    <div class="f-top"><h2 class="heading"><span class="w"><span class="wi">We</span></span> … <span class="w"><span class="wi"><strong>curious</strong></span></span> …</h2></div>
    <div class="f-content">
      <div class="col"><button class="mail-col" type="button" data-copy="hello@studio.example">…</button></div>
      <div class="col"><button class="mail-col" type="button" data-copy="join@studio.example">…</button></div>
      <div class="col"><form class="news-col" novalidate>…</form></div>
      <div class="col col-address"><p class="col-label"></p><address></address></div>
      <div class="col col-social"><p class="col-label"></p><ul>…×4</ul></div>
    </div>
    <div class="f-bottom"><p class="credits"></p><button class="motion-toggle" type="button" aria-pressed="true"></button><ul class="pages">…×3</ul></div>
  </footer>
  <aside id="cookie" aria-label="Cookie notice"><p></p><button class="btn" type="button">…</button></aside>
  <section id="transition" aria-hidden="true"><div class="t-fill"></div><div class="t-progress"><div class="t-inner"></div></div><p class="t-title"></p></section>
  <div id="contact" role="dialog" aria-modal="true" aria-labelledby="contact-title" aria-hidden="true">
    <div class="c-inner">
      <div class="c-container">
        <div class="c-left"><div class="c-video"></div></div>
        <div class="c-right">
          <h2 id="contact-title" class="c-title"><span class="c-lead"></span> <span class="c-word-mask"><span class="c-word"></span></span></h2>
          <button class="mail-col" type="button" data-copy="hello@studio.example">…</button>
          <button class="mail-col" type="button" data-copy="join@studio.example">…</button>
          <ul class="c-social">…×4</ul>
          <div class="c-buttons"><a class="btn btn--big btn--nocolor" href="#footer">…</a><a class="btn btn--big btn--nocolor" href="#footer">…</a></div>
        </div>
        <button class="c-close" type="button" aria-label="Close contact"><svg>…</svg></button>
      </div>
    </div>
  </div>
  <script src="../../js/wonderland/script.js" defer></script>
</body>
```

---

## Components

### Wordmark (`a.wordmark`)

- **Anatomy:** `a.wordmark` (`display: block; width: var(--logo-w); height: var(--logo-h); color: inherit; text-decoration: none`) > `span` (`display: block; font: 600 var(--logo-h)/1 var(--font-display); letter-spacing: 0.32em; text-align: center; white-space: nowrap; margin-right: -0.32em`).
  Text `WONDERLAND` (the studio's name; typed text, not a traced logo).
  The letter-spacing (spec) is tuned so the word spans ≈ 180 px at
  15 px cap size; the builder MAY adjust `letter-spacing` between
  `0.28em` and `0.36em` so `scrollWidth` ≈ the box width.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#DED6CB` (exclusion) | none | none | — |
| Hover | none | same | none | `opacity: 0.6` | `opacity var(--dur-micro) linear` |
| Focus-visible | none | same | `outline: 2px solid currentColor; outline-offset: 6px` | none | — |
| Active | none | same | none | none | — |
| Current | n/a | — | — | — | — |

### Nav link (`a.nav-link`)

Observed: number + title, a hairline ring `::before` that fades in on
hover/active, and a 4px anchor dot that scales in.

- **Anatomy:** `a.nav-link` (`position: relative; display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; color: inherit; text-decoration: none; text-transform: uppercase; letter-spacing: var(--ls-label)`)
  > `span.nav-n` (H7 role, `font-variant-numeric: tabular-nums`) + `span.nav-t` (H6 role) + `span.nav-dot` (`width: var(--anchor-dot); height: var(--anchor-dot); border-radius: var(--r-round); background: currentColor; transform: scale(0); transition: transform var(--dur-pulse) var(--ease-expo)`).
  `::before` — `content: ""; position: absolute; inset: 0; border: var(--ring); border-radius: var(--r-md); opacity: 0; transition: opacity var(--dur-micro) linear`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | inherit | ring `opacity: 0` | dot `scale(0)` | — |
| Hover | none | inherit | ring `opacity: 1` | dot `scale(1)` | ring 170ms linear, dot 700ms `--ease-expo` |
| Focus-visible | none | inherit | ring `opacity: 1` + `outline: 2px solid currentColor; outline-offset: 3px` | dot `scale(1)` | same |
| Active / pressed | none | inherit | ring `opacity: 1` | dot `scale(1)` | — |
| Current (`aria-current="true"`, Work while on stage) | none | inherit | ring `opacity: 1` | dot `scale(1)` | — |

```html
<li><a class="nav-link" href="#stage" aria-current="true"><span class="nav-n">02</span><span class="nav-t">Work</span><span class="nav-dot" aria-hidden="true"></span></a></li>
```

### Button (`.btn`)

Observed `<button class="button">` with variants `isBlack`, `isBig`,
`noColor`; the inner pill carries the color.

- **Anatomy:** `.btn` (`display: inline-flex; align-items: center; padding: 0; border: 0; background: none; cursor: pointer; text-decoration: none; transition: opacity var(--dur-page) ease, visibility var(--dur-page) ease`)
  > `span.inner.tbutton` (`display: inline-flex; align-items: center; gap: 8px; padding: var(--btn-pad-y) var(--btn-pad-x); border-radius: var(--r-pill); background: var(--orange900); color: var(--black900); font: 400 var(--fs-tbutton)/1.2 var(--font-display); letter-spacing: var(--ls-label); text-transform: uppercase; transition: background var(--dur-page) ease, color var(--dur-page) ease`)
  > `span.point` (`width: var(--point); height: var(--point); border-radius: var(--r-round); background: currentColor`) + `span.label`.
- **Label color (deviation, spec):** observed `#F7EFE6` on `#EC6437`
  is 2.86:1; the build uses `#1A191B` (5.38:1) for the label and point.
- **Variants:**

| Variant | Inner default | Inner hover | Size | Radius |
| --- | --- | --- | --- | --- |
| default | `#EC6437` bg, `#1A191B` text | `#F86430` bg; point runs `pulse` | auto (≈ 30px tall at 1440) | `30px` |
| `.btn--black` (observed `isBlack`) | `#1A191B` bg, `#EC6437` text | `#33293A` bg, `#DED6CB` text; point `pulse` | auto | `30px` |
| `.btn--big` (observed `isBig`) | full width, `height: var(--btn-big-h)`, centered label, no point | see `--nocolor` | 65px at 1440, 48px at 375 | `var(--r-sm)` |
| `.btn--nocolor` (observed `noColor`) | transparent with 1px `#1A191B` ring (`box-shadow: inset 0 0 0 1px var(--black900)`) | `#1A191B` bg, `#DED6CB` text | — | `var(--r-md)` |

- **States (default variant):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `#EC6437` | `#1A191B` | none | point `scale(1)` | — |
| Hover | `#F86430` | `#1A191B` | none | point `pulse` (700ms `--ease-expo`, forwards) | `background 500ms ease` |
| Focus-visible | `#F86430` | `#1A191B` | `outline: 2px solid #EC6437; outline-offset: 3px` on `.inner` | as hover | same |
| Active / pressed | `#F86430` | `#1A191B` | none | `.inner` `scale(0.97)` (spec); point `pulse-infinite` (observed on active) | 120ms |
| Disabled (`:disabled`, `[aria-disabled="true"]`) | `#EC6437` | `#1A191B` | none | `opacity: 0.5; pointer-events: none` (observed) | — |

```html
<button class="btn" type="button"><span class="inner tbutton"><span class="point" aria-hidden="true"></span><span class="label">OK</span></span></button>
```

### Menu toggle (`button.btn.toggle`)

- **Anatomy:** a default `.btn` whose `.point` is replaced by `span.burger`
  (`position: relative; width: 12px; height: 9px`) with two `<i>`
  lines (`position: absolute; left: 0; width: 100%; height: 1px; background: currentColor`; first `top: 0`, second `bottom: 0`) — two lines because the observed keyframes animate two (`burger-to-cross-1/2`); label `span.toggle-l` key `nav.menu` / `nav.close`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (closed) | `#EC6437` | `#1A191B` | none | lines parallel | `cross-to-burger-1/2` 400ms linear (after a close) |
| Hover | `#F86430` | `#1A191B` | none | none | 500ms ease |
| Focus-visible | `#F86430` | `#1A191B` | `outline: 2px solid #EC6437; outline-offset: 3px` | none | — |
| Open (`aria-expanded="true"`) | `#1A191B` (spec, `--black` look) | `#ECE4DA` | none | `burger-to-cross-1/2` 400ms linear forwards; label `Close` | 500ms ease |
| Active | `#F86430` | `#1A191B` | none | `scale(0.97)` | 120ms |

Note: the nav is exclusion-blended, so the orange pill renders as its
exclusion with the background (over `#1A191B` it reads ≈ `#F57D52`,
over cream ≈ dark blue-gray). The original pill sits in the same
blended nav (observed `position: absolute; top: 0; right: 0` inside
`.nav`); keep it inside `#nav`.

### Project card (`button.card`)

Stand-in for the WebGL project planes (spec).

- **Anatomy:** `button.card` (`position: absolute; inset: 0; padding: 0; border: 0; border-radius: var(--r-card); overflow: hidden; cursor: pointer; background: var(--black700); transform-style: preserve-3d; will-change: transform, opacity, filter`)
  > `span.card-fill` (`position: absolute; inset: -8%; background: var(--card-bg); background-size: 200% 200%; animation: drift 22s linear infinite; transition: transform var(--dur-modal) var(--ease-expo)`)
  + `span.card-n` (H7 role, `position: absolute; left: 12px; top: 10px; color: var(--white500); mix-blend-mode: difference`).
  `aria-label` = "Open project: <title>" (key `card.aria` + title).
- **Per-frame transform** (Behavior → Stage): `transform`, `opacity`,
  `filter: brightness()`, `z-index`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (inactive, \|d\| ≥ 0.5) | gradient | number `#F7EFE6` | none | JS position; `filter: brightness(≤ 0.85)` | per frame |
| Active (\|d\| < 0.5, `.is-active`, `aria-current="true"`) | gradient | same | none | JS position; brightness 1; `.card-fill` `scale(1.04)` | fill 1200ms `--ease-expo` |
| Hover (active card) | gradient | same | none | `.card-fill` `scale(1.08)` | 1200ms `--ease-expo` |
| Focus-visible | gradient | same | `outline: 2px solid #FF7D50; outline-offset: 4px` | focusing scrolls it active | — |
| Pressed (active card) | gradient | same | none | starts Transition overlay | — |
| Inactive pressed | — | — | — | scrolls to that card instead | smooth scroll |

### Project caption (`div.caption`)

- **Anatomy:** `div.caption[aria-live="polite"]` > `p.cap-n` (H7 role,
  `--muted-dark`, pattern key `cap.n`, e.g. `03 — 10`, spec) + `p.cap-t` (H3 role, `--white900`, project title,
  uppercase) + `p.cap-d` (H6 role, `--muted-dark`, disciplines and year).
  All `max-width: 32vw` (mobile `100%`).
- **Change animation (spec):** when the active index changes, the
  three lines swap: old text `opacity 1 → 0` + `translateY(0 → -8px)`
  over 250ms linear, then new text `opacity 0 → 1` + `translateY(8px → 0)`
  over 500ms `--ease-expo`. Reduced motion: instant.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#DED6CB` / `--muted-dark` | none | none | — |
| Swapping (`.is-swap`) | none | same | none | `translateY(-8px)`, `opacity: 0` | 250ms linear |
| Focus / Hover / Active / Disabled | n/a (not interactive) | — | — | — | — |

### Discover label (`button.discover`)

Observed `.discover`: 12px grotesk 400, uppercase, `0.02em`, centered,
`bottom: 5.4167vw`; `discover-pulse 2s ease 2s 3 forwards` once shown.

- **Anatomy:** `button.discover` (`position: absolute; left: 50%; bottom: var(--discover-b); transform: translateX(-50%); z-index: var(--z-stage-ui); padding: 12px 16px; background: none; border: 0; color: var(--white900); font: 400 var(--fs-discover)/1.2 var(--font-display); letter-spacing: 0.02em; text-transform: uppercase; opacity: 0; transition: opacity var(--dur-page) linear`).
  `.show` → `opacity: 1; animation: discover-pulse var(--dur-discover) ease 2s 3 forwards`.
  `.is-gone` (after progress > 0.02) → `opacity: 0; animation: none`.
- **Click:** scrolls to the next card (one `--track-step`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (shown) | none | `#DED6CB` | none | `translateX(-50%)` | 500ms linear |
| Hover | none | `#FFFBF5` | none | same | 170ms linear |
| Focus-visible | none | `#DED6CB` | `outline: 2px solid currentColor; outline-offset: 2px` | same | — |
| Active | none | same | none | same | — |
| Hidden (`.is-gone`) | none | — | none | — | 500ms linear |

### Word heading (`h2.heading`)

Observed `.heading` with per-word `span.word-anim > span.word-anim-inner`.

- **Anatomy:** `h2.heading` (H1 role; `perspective: 1000px`) > words
  `span.w` (`display: inline-block; overflow: visible; margin-right: 0.24em`)
  > `span.wi` (`display: inline-block; transform-origin: 0% 50%; will-change: transform; backface-visibility: hidden`). Serif words are `<strong>` inside `.wi`.
- **Start state:** heading `opacity: 0; transform: translate3d(0, var(--heading-rise), 0)`;
  each `.wi` `transform: rotateY(-60deg)`; `opacity: 0` (spec addition,
  so rotated words are not seen edge-on).
- **Revealed** (`.show` on the heading, `.start-rotate` on words):
  heading `opacity: 1` (170ms linear) and `translate3d(0, 0, 0)` (1800ms `--ease-expo`);
  `.wi` `rotateY(0)` + `opacity: 1` over 1600ms `--ease-reveal`, delay
  `index × 40ms` (spec stagger; observed single trigger).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden | none | `#1A191B` | none | heading `translateY(90px)`; words `rotateY(-60deg)` | — |
| Shown | none | `#1A191B` | none | none | 1800ms / 1600ms as above |
| Hover / Focus / Active / Disabled | n/a | — | — | — | — |

### Email column (`button.mail-col`)

Observed `.heading-email` (a clickable `div` in the original; a
`<button>` in the build).

- **Anatomy:** `button.mail-col` (`display: block; width: 100%; padding: 0; background: none; border: 0; text-align: left; color: inherit; cursor: pointer`)
  > `span.mc-title` (H5 role, `display: block; position: relative; height: 1.2em; overflow: hidden`)
  > three stacked spans: `span.mc-label` (key `*.label`), `span.mc-copy`
  (key `copy.hint`, hover hint, starts `translateY(100%)`),
  `span.mc-done` (key `copy.done`, starts `translateY(100%)`), all
  `position: absolute; left: 0; top: 0; transition: transform var(--dur-copy) var(--ease-expo), opacity var(--dur-page) linear`
  + `span.mc-text` (Body M, `display: block; margin-top: 0.6944vw` (observed; mobile `2.1333vw`), color `--muted-light` on cream).
  On dark backgrounds n/a (only used on cream).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | label `#1A191B`, text `--muted-light` | none | label `0`, copy/done `100%` | — |
| Hover | none | text `#1A191B` | none | label `-100%`, copy hint `0` | 1000ms `--ease-expo` |
| Focus-visible | none | as hover | `outline: 2px solid #1A191B; outline-offset: 6px` | as hover | same |
| Copied (`.copied`, 2400ms) | none | same | none | label `-100%`, hint `-100%`, done `0` | 1000ms `--ease-expo` |
| Active | none | same | none | none | — |

### Newsletter field (`form.news-col`)

- **Anatomy:** `form.news-col` > `p.col-label` (H5, three-span title as
  the email column, keys `footer.c3.label`, `footer.c3.done`) +
  `label.hidden-visually[for="nl-email"]` key `footer.c3.a11y` +
  `div.input-wrap` (`position: relative; margin-top: 0.6944vw`) >
  `input#nl-email[type="email"][name="email"][required][autocomplete="email"]`
  (Body M; `all: unset` then `display: block; width: 100%; padding: 6px 0; border-bottom: var(--rule-light); color: var(--black900)`;
  placeholder key `footer.c3.ph`, placeholder color `--muted-light`)
  + `button.nl-send` (Divider role, `position: absolute; right: 0; bottom: 8px`, key `footer.c3.send`).
  `.input-wrap::after` — `content: ""; position: absolute; left: 0; bottom: 0; height: 1px; width: 0; background: var(--black900)`;
  `.is-sending .input-wrap::after { animation: load var(--dur-load) var(--ease-load) infinite }` (observed).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#1A191B`, placeholder `--muted-light` | bottom rule `rgba(26,25,27,0.2)` | — | — |
| Hover | none | same | rule `#1A191B` | — | 170ms linear |
| Focus-visible | none | same | rule `#1A191B` + `outline: 2px solid #1A191B; outline-offset: 4px` | — | — |
| Invalid (on submit) | none | same | rule `#B5532E` (`--s-rust`, spec); message key `footer.c3.err` in `p.nl-msg` | — | — |
| Sending (`.is-sending`) | none | same | 1px `load` bar | — | 2000ms loop |
| Done (`.is-done`) | none | same | — | title swaps to `footer.c3.done` | 1000ms `--ease-expo` |
| Disabled (while sending) | none | `opacity: 0.5` | — | — | — |

### Close button (`button.c-close`)

Observed: cream circle, cross icon, hover `rotate(90deg)` 1s
`--ease-expo`, pop-in with `--ease-pop`.

- **Anatomy:** `button.c-close` (`position: absolute; width: var(--close); height: var(--close); border-radius: var(--r-round); border: 0; background: var(--white700); color: var(--black900); display: grid; place-items: center; transform: scale(0); transition: transform var(--dur-modal) var(--ease-pop)`)
  > cross SVG (`transition: transform var(--dur-copy) var(--ease-expo)`).
  `#contact.show .c-close { transform: scale(1); transition-delay: 400ms }` (spec delay).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (open) | `#ECE4DA` | `#1A191B` | none | `scale(1)` | pop 1200ms `--ease-pop` |
| Hover | `#ECE4DA` | `#1A191B` | none | icon `rotate(90deg)` | 1000ms `--ease-expo` |
| Focus-visible | `#ECE4DA` | `#1A191B` | `outline: 2px solid #EC6437; outline-offset: 3px` | icon `rotate(90deg)` | same |
| Active | `#ECE4DA` | `#1A191B` | none | `scale(0.94)` | 120ms |
| Hidden | — | — | — | `scale(0)` | — |

### Menu link (`a.menu-link`)

- **Anatomy:** `a.menu-link` (`position: relative; display: flex; align-items: baseline; gap: 14px; padding: 6px 12px; color: var(--black900); text-decoration: none`)
  + `::before` ring (as Nav link, `border-color: var(--black900)`).
  `span.menu-n` (H7) + `span.menu-t` (H2 role, uppercase).
  Items start `opacity: 0; transform: translateY(12px)`; `.is-open` →
  `opacity: 1; translateY(0)` with `transition: opacity var(--dur-nav) linear, transform var(--dur-modal) var(--ease-expo)` and
  `transition-delay: calc(250ms + var(--i) * 50ms)`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#1A191B` | ring `opacity: 0` | — | — |
| Hover | none | `#1A191B` | ring `opacity: 1` | number `color: #B5532E` (spec) | 170ms linear |
| Focus-visible | none | `#1A191B` | ring + `outline: 2px solid #1A191B; outline-offset: 2px` | — | — |
| Current (`aria-current="page"`, Home) | none | `#1A191B` | ring `opacity: 1` | — | — |
| Active | none | `#1A191B` | ring | — | — |

### Motion toggle (`button.motion-toggle`)

Observed feature: an animation toggle that adds `body.no-animation`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| On (`aria-pressed="true"`) | none | `#1A191B`, label key `footer.motion.on` | underline 1px | — | — |
| Off (`aria-pressed="false"`) | none | `#1A191B`, label `footer.motion.off` | underline 1px | — | — |
| Hover | none | `#1A191B` | underline color `#FF7D50` | — | 170ms linear |
| Focus-visible | none | `#1A191B` | `outline: 2px solid #1A191B; outline-offset: 3px` | — | — |
| Disabled | n/a | — | — | — | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Nuxt | 2.19.5 | `/_nuxt/static/1738522044/` prefix, `window.__NUXT__`, chunked scripts | SSR + hydration, `out-in` page transitions |
| Vue / Vuex / vue-router | 2.x / 3.x / 3.x | bundle | store modules `commonData`, `nav`, `transitions` |
| vue-mq | — | inlined `MqLayout`, breakpoints `sm: 750`, `md: 1000`, `lg: Infinity` | switches WebGL vs Swiper |
| @nuxtjs/device | — | `$device.isDesktop` etc. | device sniffing |
| Three.js | r132 (`window.__THREE__ = "132"`) | custom scene, planes, bloom/fog/tone-map shaders | the stage |
| GSAP | 3.0.1 | `registerPlugin`, `to/fromTo/timeline`, `ticker` | scene timelines, contact word swap (`expo.out`), page transitions |
| SplitText (GSAP) | bundled | `type: "lines", linesClass: "contact-line-split"` | modal title lines |
| smooth-scrollbar | — | `init(scrollArea, { damping: 0.01 })`, `addListener` | desktop scroll → `scrollProgress` |
| Swiper | — | `slidesPerView: 1, loop: true, direction: "vertical", speed: 500` | mobile stage |
| datocms-client | 2.19.5 | bundle strings | content API (CMS) |
| IntersectionObserver polyfill | — | `cdb61e7.js` | rarely used |
| Favicon sprite animator | in-house | class in main bundle | redraws favicon each second |
| Analytics / tag manager / form embed | — | head scripts | loaded after cookie consent; not built |

Not present (searched in v1): Lottie, Framer Motion, AOS, anime.js,
ScrollTrigger, Lenis, Locomotive Scroll.

**Build allowances:**

- Vanilla JS only; the build MUST NOT load GSAP, Three.js, Swiper or any
  CDN script (the first sample build loaded GSAP from a CDN — remove).
- WebGL is replaced by CSS 3D transforms written per frame from one
  `requestAnimationFrame` loop (Behavior → Stage).
- `expo.out` for JS tweens = CSS `cubic-bezier(0.19, 1, 0.22, 1)`; use
  CSS transitions toggled by classes instead of JS tweens.
- If `script.js` fails: loading overlay hidden (`html:not(.js)`), nav
  visible, cards laid out as a static vertical column centered on the
  stage (the CSS default: card *i* at `translateY(calc(var(--i) * 110%))` inside a scrollable `.cards` — spec no-JS fallback), footer
  heading shown, cookie hidden, modal unreachable (contact links point
  to `#footer`).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `discover-pulse` | inline `<style>` (scoped `data-v-6b0ee5e6`) | 2000ms | `ease` | `.discover.show`, delay 2s, 3 iterations, forwards |
| `pulse` | button scoped CSS (`data-v-2e1defa2`) | 700ms | `cubic-bezier(0.19, 1, 0.22, 1)` | `.btn:hover .point`, forwards |
| `pulse-infinite` (button) | button scoped CSS (`data-v-2e1defa2`) | 700ms | `ease` | `.btn:active .point` |
| `pulse-infinite` (loader) | nav scoped CSS (`data-v-37161225`) | 1000ms | `linear`, infinite | loader percent |
| `load` | heading-email scoped CSS (`data-v-0c77ad74`) | 2000ms | `cubic-bezier(0.455, 0.03, 0.515, 0.955)`, infinite | newsletter sending |
| `loadOpacity` | transition scoped CSS (`data-v-e9753f04`, `data-v-0174eb38`) | 1200ms | `ease`, forwards | `#transition.show .t-progress` |
| `burger-to-cross-1` / `-2` | nav scoped CSS (`data-v-37161225`) | 400ms | `linear`, forwards | menu opens |
| `cross-to-burger-1` / `-2` | nav scoped CSS (`data-v-37161225`) | 400ms | `linear`, forwards | menu closes |
| `drift` | (spec) | 22000ms | `linear`, infinite | card and video stand-ins |
| `rise` | (spec) | 1600ms | `cubic-bezier(0.19, 1, 0.22, 1)` | intro card entrance |

The form-embed keyframes listed in v1 (spin, wave, heartBeat, flash,
bounce, rubberBand, headShake, tada) belong to the third-party embed and
are not built. In the build, drop the `-data-v-…` suffixes.

Bodies the build MUST use (observed motion; bodies marked (spec) where
the dump records only names, durations and end values):

```css
@keyframes discover-pulse {        /* (spec body) */
  0%   { opacity: 1; }
  50%  { opacity: 0.3; }
  100% { opacity: 1; }
}
@keyframes pulse {                 /* observed end colors; (spec) scale path */
  0%   { transform: scale(1);   background-color: currentColor; }
  45%  { transform: scale(1.9); background-color: #5FE32D; }
  100% { transform: scale(1);   background-color: #5FE32D; }
}
@keyframes pulse-alt {             /* used by .btn--black; observed lavender end */
  0%   { transform: scale(1);   background-color: currentColor; }
  45%  { transform: scale(1.9); background-color: #BB96DE; }
  100% { transform: scale(1);   background-color: #BB96DE; }
}
@keyframes pulse-infinite {        /* (spec body) */
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.25; }
}
@keyframes load {                  /* observed: width 0 -> 100% -> 0 */
  0%   { width: 0;    left: 0; }
  50%  { width: 100%; left: 0; }
  100% { width: 0;    left: 100%; }
}
@keyframes loadOpacity {           /* observed: 0 -> 1 */
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes burger-to-cross-1 {     /* observed: translateY(0) -> (4px) -> (4px) rotate(45deg) */
  0%   { transform: translateY(0); }
  50%  { transform: translateY(4px); }
  100% { transform: translateY(4px) rotate(45deg); }
}
@keyframes burger-to-cross-2 {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-4px); }
  100% { transform: translateY(-4px) rotate(-45deg); }
}
@keyframes cross-to-burger-1 {
  0%   { transform: translateY(4px) rotate(45deg); }
  50%  { transform: translateY(4px); }
  100% { transform: translateY(0); }
}
@keyframes cross-to-burger-2 {
  0%   { transform: translateY(-4px) rotate(-45deg); }
  50%  { transform: translateY(-4px); }
  100% { transform: translateY(0); }
}
@keyframes drift {                 /* (spec) gradient stand-ins */
  0%   { background-position: 0% 40%; }
  50%  { background-position: 100% 60%; }
  100% { background-position: 0% 40%; }
}
@keyframes rise {                  /* (spec) applied to .card-li during the intro */
  from { opacity: 0; transform: translateY(30svh); }
  to   { opacity: 1; transform: translateY(0); }
}
```

The burger lines are 8px apart (`height: 9px` box), so ±4px brings them
to the center before rotating. Keyframes use `animation-fill-mode: forwards`.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla (timers + classes) | `intro` | `DOMContentLoaded` | loader count, overlay fade, nav show, cards rise, discover, cookie |
| vanilla (rAF) | `stage` | scroll / resize | progress lerp, card transforms, sway, arch rotation |
| vanilla (IntersectionObserver) | `footer-reveal` | footer heading 20 % visible | `.show` + `.start-rotate` |
| vanilla (classes) | `menu` | toggle / Escape | sheet drop, link stagger, burger keyframes |
| vanilla (classes + interval) | `contact` | contact links / close / Escape | sheet drop, columns stagger, word cycle |
| vanilla (classes + timers) | `transition` | press active card | overlay, progress bar, title |
| vanilla (classes) | `copy` | email column click | label slide |

**Timeline `intro`** (t = 0 at `DOMContentLoaded`):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | — | `html` | add `.js`; set `body[data-mode]` from local hour (Behavior → Day/night) | — | — |
| 1 | 0 | 1200 (spec) | `.loader-n` | text `0%` → `100%` (integer steps on rAF, ease-out cubic) | `1 − (1 − t)³` | — |
| 2 | 1300 | 500 | `#loading` | `opacity 1 → 0`, then `visibility: hidden` | `linear` | — |
| 3 | 1300 | 170 (observed) | `#nav` | add `.show`: `opacity 0 → 1` | `linear` | — |
| 4 | 1400 | 1600 | `.card-li` | `rise` (opacity 0 → 1, `translateY(30svh) → 0`) — stand-in for the observed 2s opening timeline | `--ease-expo` | 60ms × index, nearest-to-active first |
| 5 | 2200 | 500 | `.discover` | add `.show`; then `discover-pulse` from 4200ms, 3 times (observed 2s delay) | `linear` / `ease` | — |
| 6 | 2600 | 500 / 1200 | `#cookie` | add `.show` (if not accepted); its button fades in over 1000ms linear | `linear` / `--ease-expo` | — |
| 7 | 2600 | — | `html` | add `.is-ready`; start the stage loop's normal mode | — | — |

**Timeline `contact-open`** (observed unless marked):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 500 | `#stage::after` | `opacity 0 → 1` (85 % black) | `linear` | — |
| 2 | 0 | 1200 | `.c-inner` | `translateY(-110%) → 0` | `--ease-expo` | — |
| 3 | 0 | 300 | `.c-inner` | `opacity 0 → 1` | `linear` | — |
| 4 | 300 / 500 / 700 | 500 | `.c-right > *` (title, emails, socials+buttons) | `opacity 0 → 1`, `translateY(10px) → 0` (spec distance) | `linear` / `--ease-expo` | 200ms |
| 5 | 400 | 1200 | `.c-close` | `scale(0) → scale(1)` | `--ease-pop` | — |
| 6 | 500 (observed delay 0.5s) | 1400 per swap | `.c-word` | out: `translateY(0) → 100%`; in: `translateY(-100%) → 0` with the next word | `--ease-expo` | every 2400ms (spec) |

**Timeline `contact-close`:** `.c-inner` `opacity 1 → 0` over 500ms
linear, then (at 1200ms, observed transition delay) transform snaps back
to `translateY(-110%)` with 0s duration; shade fades out over 500ms;
word interval cleared; focus returns to the opener.

**Timeline `transition`** (card press; observed values, spec sequencing):

| Step | Start ms | Duration ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 500 | `#transition` | `.show`: `opacity 0 → 1`; padding `var(--gutter) → 0` over 1800ms | `linear` / `--ease-expo` | — |
| 2 | 0 | 1200 | `.t-progress` | `loadOpacity` | `ease` | — |
| 3 | 0 | 1200 | `.t-inner` | `scaleX(0 → 1)` | `ease` | — |
| 4 | 300 | 500 | `.t-title` | `opacity 0 → 1` | `linear` | — |
| 5 | 2000 | 500 | `#transition` | remove `.show`: `opacity 1 → 0` (no case page exists in the sample) | `linear` | — |
| 6 | 2500 | — | focus | return focus to the pressed card | — | — |

### Page transitions

Observed: Nuxt `out-in` with `.page-enter-active, .page-leave-active { transition: opacity 0.5s ease, background 0.5s ease, color 0.5s ease, visibility 0.5s ease }`,
enter delayed 0.5s; a Vuex state machine for work and contact
overlays. The sample is one page: only the transition overlay and the
contact sheet are built.

---

## Behavior & State

### Intro

- **Elements:** `#loading`, `.loader-n`, `#nav`, `.card-li`, `.discover`, `#cookie`.
- **State:** `html.js`, `html.is-ready`; `#loading.is-done`; `#nav.show`; `.card-li.is-in`; `.discover.show`; `#cookie.show`.
- **Events:** `DOMContentLoaded` → `intro()`.
- **Pseudo-code:**
  1. Add `html.js`; `setMode()`; build stage (cache cards).
  2. If reduced motion (media query or stored motion-off): set
     `.loader-n` to `100%`, add every end-state class immediately,
     skip `rise`; go to 6.
  3. rAF counter: `n = Math.round(100 * (1 - Math.pow(1 - t, 3)))`
     for `t = elapsed / 1200`; write `n + '%'`.
  4. At 1300ms: `#loading.is-done`, `#nav.show`; at 1400ms add
     `.is-in` to cards (CSS `animation: rise … calc(var(--order) * 60ms) both`,
     `--order` = distance from the active card).
  5. At 2200ms `.discover.show`; at 2600ms `showCookie()`.
  6. Start the stage loop.
- **Edge cases:** if the page loads mid-track (restored scroll), the
  active card is whichever matches the restored progress; the intro
  still plays. No-JS: overlay hidden, nav shown via
  `html:not(.js) #nav { opacity: 1; visibility: visible }`.

### Stage (scroll → cards)

- **Elements:** `#track`, `#stage`, `.cards`, `.card`, `.arch`, `.caption`, `.counter`, `.discover`.
- **State:** `n = 10`; `target` (0–1), `p` (lerped progress), `prevP`,
  `delta`, `active` (integer index), `vh`, `trackTop`, `trackLen`.
- **Events:** `scroll` (passive) → update `target`; `resize` →
  recache; rAF loop always running while the stage intersects the
  viewport (stop it with an IntersectionObserver when the footer covers
  the stage).
- **Pseudo-code (per frame):**
  ```js
  target = clamp((scrollY - trackTop) / trackLen, 0, 1);   // trackLen = track.offsetHeight - innerHeight
  p += (target - p) * LERP;                                  // LERP = 0.06 (spec; observed scroller damping 0.01)
  delta = (p - prevP) * 1000; prevP = p;
  const pos = p * (n - 1);                                   // fractional card index
  const damp = 1 - Math.min(1, 0.02 * Math.abs(delta) * 10); // observed shape: 1 - min(1, 0.02|Δ|)
  stage.style.setProperty('--sway', (Math.sin(-p * Math.PI * n) * 0.06 * innerWidth * damp).toFixed(1) + 'px');
  stage.style.setProperty('--arch-rot', (p * -24).toFixed(2) + 'deg');
  cards.forEach((card, i) => {
    const d = i - pos, ad = Math.abs(d);
    const y = d * stepPx;                                    // stepPx = 0.46 * innerHeight (mobile 0.52)
    const z = -ad * 260;                                     // px
    const rx = Math.max(-30, Math.min(30, d * -10));         // deg
    card.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${rx}deg)`;
    card.style.opacity = String(Math.max(0, 1 - Math.max(0, ad - 0.4) * 0.45));
    card.style.filter = `brightness(${(1 - Math.min(ad, 2) * 0.28).toFixed(3)})`;
    card.style.zIndex = String(100 - Math.round(ad * 10));
    card.toggleAttribute('inert', ad > 2.6);                 // far cards not focusable
  });
  const a = Math.round(pos);
  if (a !== active) { active = a; updateCaption(a); }       // also toggles .is-active / aria-current
  if (target > 0.02) discover.classList.add('is-gone');
  ```
- **Card press:** if `i === active` → Transition overlay; else
  `scrollTo({ top: trackTop + i * stepScroll, behavior })` where
  `stepScroll = trackLen / (n - 1)`.
- **Card focus (keyboard):** on `focus` of a non-active card, scroll to
  it the same way (instant under reduced motion).
- **Keyboard on stage:** native page scrolling (arrows, Page Down, Space)
  drives the track; no keys are intercepted.
- **Edge cases:** `inert` is applied with `toggleAttribute`; if
  unsupported, set `tabindex="-1"` instead. Resize: recompute
  `trackTop`, `trackLen`, `stepPx`; do not reset `p`. When `#contact` or
  `#menu` is open, the loop keeps running but `html` has
  `overflow: hidden`.

### Day/night

- **Pseudo-code:** `const h = new Date().getHours(); document.body.dataset.mode = (h >= 6 && h < 18) ? 'day' : 'night';`
  (observed rule; observed effect is on exposure, fog and bloom — the
  build maps it to `--arch` and `--fog-now`, spec). Re-check every 10
  minutes (spec).
- **Edge cases:** none; CSS transitions the arch background over 500ms.

### Footer reveal

- **Elements:** `#footer .heading`, its `.wi` words.
- **Pseudo-code:** IntersectionObserver on the heading,
  `threshold: 0.2`; on first intersect add `.show` to the heading and,
  60ms later, `.start-rotate` to it (CSS applies to `.wi` with
  `transition-delay: calc(var(--k) * 40ms)`, `--k` set per word at
  build time in HTML). One-shot.
- **Edge cases:** reduced motion → classes added at load, transitions
  off. No-JS: `html:not(.js) .heading, html:not(.js) .wi { opacity: 1; transform: none }`.

### Copy email

- **Elements:** every `button.mail-col[data-copy]`.
- **Pseudo-code:**
  ```js
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); } catch (e) { /* fall through: still show the hint text */ }
    btn.classList.add('copied');
    clearTimeout(btn._t); btn._t = setTimeout(() => btn.classList.remove('copied'), 2400);
  });
  ```
  A visually hidden live region `#sr-status[aria-live="polite"]`
  receives key `copy.done` + the address.
- **Edge cases:** clipboard unavailable (file://, permissions): the
  `catch` keeps silent and the label still swaps (the address is
  visible to copy by hand). No `console.error`.

### Newsletter

- **Pseudo-code:** `submit` → `preventDefault`; if `!input.checkValidity()`
  → show `footer.c3.err`, add `.is-invalid`, focus input; else add
  `.is-sending`, disable input and button; after 1600ms (spec) remove
  `.is-sending`, add `.is-done`, write `footer.c3.done` to the live
  region, reset the input. No network request.

### Cookie

- **Pseudo-code:** `showCookie()`: `let ok = false; try { ok = localStorage.getItem('wl-cookie') === '1'; } catch (e) {}`
  — if not ok, add `.show`. OK click → try to set `'1'`; remove `.show`.
  No analytics are loaded either way.
- **Edge cases:** storage blocked → banner shows each visit; the OK
  click still hides it.

### Menu

- **Elements:** `button.toggle`, `#menu`, `.menu-link`.
- **State:** `open`; `body.menu-open`, `body.menu-was-open`, `body.is-shaded`; `aria-expanded`; `#menu[aria-hidden]`.
- **Events:** toggle click; `Escape`; menu-link click (close, then
  follow the anchor; Contact link opens the contact modal instead).
- **Pseudo-code:** open → add `#menu.is-open`, `body.menu-open`,
  `body.is-shaded`, `html.style.overflow = 'hidden'`, label → key
  `nav.close`, `aria-expanded="true"`, focus the first menu link after
  300ms; trap Tab between the toggle and the last menu link. Close →
  remove those, add `body.menu-was-open` (runs `cross-to-burger`),
  label → `nav.menu`, focus the toggle.
- **Edge cases:** opening the contact modal from the menu closes the
  menu first (no stacked sheets). Reduced motion: instant.

### Contact modal

- **Elements:** `#contact`, `.c-word`, `.c-close`, all `[data-contact]` links (nav Contact, menu Contact, footer page link "Contact").
- **State:** `open`, `wordIndex`, `wordTimer`, `opener`.
- **Events:** `[data-contact]` click → `openContact(e.currentTarget)`;
  `.c-close` click and `Escape` → `closeContact()`; click on
  `#contact` outside `.c-container` → close. `history.replaceState`
  adds/removes `?contact` (observed query-param modal; spec use of
  `replaceState`), and on load `?contact` opens it after the intro.
- **Pseudo-code:** open → `#contact.show`, `aria-hidden="false"`,
  `body.is-shaded`, `html` overflow hidden, focus `.c-close` after
  400ms, start word cycle (`setInterval` 2400ms: add `.out` to the
  current word span, swap text when the 1400ms transition ends, add
  `.in`), trap focus. Close → reverse; clear interval; focus `opener`.
- **Word cycle markup:** a single `span.c-word` whose text changes;
  CSS: `.c-word { display: inline-block; transition: transform var(--dur-word-swap) var(--ease-expo) }`,
  `.c-word.out { transform: translateY(100%) }`, `.c-word.pre { transform: translateY(-100%); transition: none }`.
  Sequence: add `.out` → after 700ms swap text, set `.pre` (no
  transition), force reflow, remove `.pre` and `.out` → slides in.
- **Edge cases:** reduced motion or motion off → the word changes every
  2400ms with no movement (observed fallback sets opacity only).

### Transition overlay

- **Pseudo-code:** `play(card)`: copy `card.style.getPropertyValue('--card-bg')`
  to `#transition` (`--card-bg`); set `.t-title` to the project title;
  add `.show`, `aria-hidden="false"`; after 2000ms remove `.show`; after
  2500ms focus the card. Ignore presses while playing.
- **Edge cases:** reduced motion → show for 1200ms without the bar
  animation.

### Motion toggle

- **Pseudo-code:** click → toggle `body.no-animation`; `aria-pressed`
  flips; label swaps; store `wl-motion` in `localStorage` (try/catch);
  the stage loop sets `LERP = 1` and skips sway when motion is off.
  CSS: `body.no-animation *, body.no-animation *::before, body.no-animation *::after { transition: none !important; animation: none !important; }`
  plus `.wi { opacity: 1 !important; transform: none !important }` (observed rule).
- **Edge cases:** the `prefers-reduced-motion` query sets the toggle's
  initial state to off (spec; the original ignores the query).

### No-JS baseline

`html:not(.js)`: loading overlay `display: none`; nav visible; `#track`
height `auto`; `#stage` `position: relative; height: auto; overflow: visible`;
`.cards` `position: relative; display: grid; gap: 24px; justify-items: center; padding: 140px 0 80px`;
each card `position: relative; transform: none`; caption, counter and
discover hidden; footer heading and words visible; cookie hidden; modal
hidden.

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | none; the scene is procedural planes and an arch built in code |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Lay Grotesk | 400, 500, 600 | woff2, woff | `tools/tmp/wonderland/fonts/LayGrotesk-Regular__8bd921eb.woff2`, `LayGrotesk-Medium__9bf8bcab.woff2`, `LayGrotesk-Semibold__3fd755bc.woff2` | yes |
| Serifbabe Alpha Trial | 400 | woff2, woff | `tools/tmp/wonderland/fonts/SerifbabeAlpha-Regular__bf9f60e5.woff2` | yes (trial license) |
| NB International Pro | 300, 300 italic | woff2, woff | `tools/tmp/wonderland/fonts/NBInternationalPro-Lig__03e26ffa.woff2` (italic referenced) | yes |

All declared with `font-display: swap`.

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `tools/tmp/wonderland/images/favicon-sprite__af1a55c3.png` | PNG | 96×96 (3×3 tiles of 32×32) | 8,945 B | `https://wonderland.studio/sprites/favicon-sprite.png` | animated favicon frames |
| (referenced) project covers | JPG / MP4 / WebM | various | — | CMS asset host | ten homepage cards; not in the dump |
| (referenced) favicon PNGs | PNG | 16–192 | — | CMS asset host | static favicon |
| (referenced) OG image | PNG | 1200 w | — | CMS asset host | share image |
| (referenced) social icons | PNG/SVG | small | — | CMS asset host | contact modal |

### SVGs & icons

- Inline wordmark SVG (`viewBox="0 0 180 15"`, letter paths filled
  `#DED6CB`) — replaced by text in the build.
- Inline back arrow (`11×10`, 1px stroke) — the build draws its own
  forward arrow (Iconography 1).
- Cross icon component in the close button — the build draws its own
  (Iconography 2).
- No icon library; no standalone SVG files in the dump.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `tools/tmp/wonderland/media/1662986514-m-final__9689e1b5.webm` | WebM, 660 KB | contact modal left-panel loop (`playsinline loop muted`) |
| (referenced) same clip as MP4 | MP4 | fallback source |
| (referenced) project cover videos | MP4/WebM | WebGL card textures |

No audio.

### Substitution plan for the build

Card and video stand-ins (spec). Define on `:root`; every `.card-fill`
and `.c-video` also gets `background-size: 200% 200%` and
`animation: drift 22s linear infinite` (paused when motion is off).

| Token | Recipe |
| --- | --- |
| `--p1` | `linear-gradient(150deg, var(--s-clay) 0%, var(--s-rust) 55%, var(--black700) 100%)` |
| `--p2` | `radial-gradient(90% 80% at 30% 20%, var(--s-sand) 0%, transparent 60%), linear-gradient(180deg, var(--s-sea) 0%, var(--s-ink) 100%)` |
| `--p3` | `linear-gradient(135deg, var(--s-sage) 0%, var(--s-moss) 70%, var(--black700) 100%)` |
| `--p4` | `radial-gradient(70% 70% at 70% 30%, var(--s-rose) 0%, transparent 65%), linear-gradient(160deg, var(--s-plum) 0%, var(--black900) 100%)` |
| `--p5` | `linear-gradient(200deg, var(--white700) 0%, var(--s-sand) 40%, var(--s-clay) 100%)` |
| `--p6` | `linear-gradient(120deg, var(--s-ink) 0%, var(--s-sea) 60%, var(--s-sage) 100%)` |
| `--p7` | `radial-gradient(80% 80% at 50% 40%, var(--orange300) 0%, var(--orange900) 45%, var(--aubergine) 100%)` |
| `--p8` | `linear-gradient(170deg, var(--s-ash) 0%, var(--black700) 100%)` |
| `--p9` | `linear-gradient(140deg, var(--s-moss) 0%, var(--s-sand) 100%)` |
| `--p10` | `radial-gradient(90% 90% at 20% 80%, var(--lavender) 0%, transparent 60%), linear-gradient(180deg, var(--s-plum) 0%, var(--s-ink) 100%)` |
| `--media-loop` | `radial-gradient(60% 60% at 30% 30%, var(--orange300) 0%, transparent 60%), radial-gradient(70% 70% at 70% 70%, var(--s-sage) 0%, transparent 60%), linear-gradient(160deg, var(--s-sand) 0%, var(--s-clay) 100%)` |

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Three.js scene (planes, arch, bloom, fog) | CSS 3D stage | `.sky`, `.arch`, `.glow`, `.cards`, `.fog` as Page Blueprint §5 |
| 10 project covers (image/video textures) | `.card-fill` gradients | cards 1–10 use `--p1`…`--p10`, drift animation |
| Contact video loop | `.c-video` | `--media-loop`, drift animation |
| Wordmark SVG | text `WONDERLAND` | Components → Wordmark |
| Back arrow / cross | own SVGs | Iconography 1–2 |
| Social icon images | text links | Body M labels |
| Favicon sprite animation | static SVG data URI | Iconography 6 |
| Lay Grotesk / Serifbabe / NB International Pro | Archivo / Instrument Serif / Inter | link in Font sourcing |
| Smooth scroller + Swiper | native scroll + sticky stage + lerp; `scroll-snap-type: y proximity` ≤ 1000px | Behavior → Stage |
| Form embed, analytics | none | — |

The build MUST NOT hotlink or copy any asset from the original (no
`wonderland.studio`, `wonderlandams.com` or CMS asset-host URL).

---

## Motion & Interaction

### Principles

- One signature curve, `cubic-bezier(0.19, 1, 0.22, 1)` (expo-out), for
  almost every move: sheets, rings, dots, labels, card zoom.
- `cubic-bezier(0.165, 0.84, 0.44, 1)` only for the word rotate-in;
  `cubic-bezier(0.22, 1.45, 0.36, 1)` only for the close button pop;
  `cubic-bezier(0.455, 0.03, 0.515, 0.955)` only for the loading bar.
- Linear for opacity and color micro-changes (170ms); `ease` for
  button color (500ms).
- Durations: 170 (micro), 250 (nav fades), 400 (burger), 500 (page,
  button color), 700 (dot pulse, arrow), 1000 (copy labels, close
  rotate), 1200 (sheets, progress), 1400 (word swap), 1600 (word
  rotate, card rise), 1800 (heading rise), 2000 (pulse, loading bar).
- The stage is continuous: lerped progress, never stepped (except the
  mobile proximity snap).

### Specific behaviors

- **Nav link hover:** ring fades in 170ms linear; 4px dot scales in
  700ms expo.
- **Button hover:** pill color 500ms ease; dot `pulse` (scale to 1.9,
  ends green) 700ms expo, forwards.
- **Arrow hover:** `translateX(35%)` 700ms expo.
- **Card focus/hover:** fill zoom to 1.08 over 1200ms expo.
- **Scroll on stage:** cards travel vertically 46svh per project, sink
  back 260px per step of distance, tilt ±10° per step, dim by 28 % per
  step; the scene sways horizontally (6 % of viewport width) on a sine
  of progress, damped when scrolling fast.
- **Footer heading:** rises 90px over 1800ms expo while each word turns
  from −60° to 0 over 1600ms, 40ms apart.
- **Sheets (menu, contact):** drop from −110 % over 1200ms expo; stage
  darkens behind with an 85 % black shade over 500ms linear.
- **Email column:** label slides up, hint or confirmation slides in from
  below, 1000ms expo.
- **Social links:** opacity 1 → 0.5 on hover, 170ms linear.

### Reduced motion

The original has no `prefers-reduced-motion` handling, only an opt-in
animation toggle that sets `body.no-animation`. The build supports
both:

- `@media (prefers-reduced-motion: reduce)`: the same rules as
  `body.no-animation` (transitions and animations off, words visible),
  plus `html { scroll-behavior: auto }`; JS starts with motion off.
- Motion off in JS: no intro counter (shows 100 %), no card `rise`,
  `LERP = 1` and no sway (cards still reposition with scroll, which is
  the content), discover label static, contact word swaps without
  movement, transition overlay without the bar animation,
  `drift` paused.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default (> 1000px) | `2.0833vw` (30px @1440) | footer 3 per row | nav links visible; card 22vw; modal two panels |
| Mobile | `@media (max-width: 1000px)` | `6.4vw` (24px @375) | footer 1 | mobile type tokens; nav links + tag hidden; card 64vw; caption centered above discover; counter hidden; proximity snap; modal single panel; menu full width |
| Small | `@media (max-width: 750px)` | `6.4vw` | 1 | cookie banner full width with the button below the text (`flex-direction: column; align-items: flex-start`) (spec) |
| Short | `@media (max-height: 1000px)` | — | — | modal right panel `max-height: 100svh; overflow-y: auto` |
| Touch | `@media (hover: none)` | — | — | no hover rings; active card shows the zoom state permanently; social links full opacity |

Per region at ≤ 1000px: nav = wordmark (180×15) centered, toggle right;
stage cards 64vw wide (≈ 240 × 300 px at 375), vertical step 52svh;
caption 3 lines centered at `bottom: calc(20.8vw + 48px)`; footer
heading 26px at 375 with `--footer-indent` 24px; columns stacked with
40px gaps; bottom strip stacked; cookie at 15px insets.

**320 px rule:** at 320×568 `document.documentElement.scrollWidth` MUST
equal 320. Watch: the wordmark is 154px (fits); the arch is wider than the
viewport but sits inside `#stage { overflow: hidden }`; the footer
heading's words are separate inline-blocks, so lines wrap between
words — never put `white-space: nowrap` on the heading; email
addresses use `overflow-wrap: anywhere`; the modal and menu are
`width: 100%` with `box-sizing: border-box`.

**Touch equivalents:** scroll (swipe) drives the stage; tap the active
card to play the transition, tap another card to bring it forward; the
email columns copy on tap; no hover-only information (the copy hint
also appears on focus).

---

## Content & Voice

- **Tone:** warm, confident, slightly playful; studio speaks as "we".
- **Sentence length:** statements of 10–18 words; labels of one to three
  words.
- **Capitalization:** headings, labels, nav and buttons uppercase via
  CSS; the source text in HTML is sentence case. Body copy and the
  modal title are sentence case.
- **Punctuation:** spaced em dash in credits and captions (`2016 — 2026`);
  no exclamation marks; no full stop on labels.
- **CTA vocabulary:** short verbs: OK, Menu, Close, Send, plus two-word
  phrases on big buttons.
- **Emphasis:** two or three words per statement set in the serif via
  `<strong>`; never a whole sentence.

### Copy deck for the build

All project, client and person names are fictional; original copy is
not reused.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Wonderland — Brand and Digital Studio (sample build) | 52 |
| `meta.description` | meta description | Sample rebuild of a one-screen studio homepage: projects floating over a warm arch, driven by scroll. | 101 |
| `skip` | `.skip` | Skip to contact details | 23 |
| `loader.label` | `.loader-l` | Loading | 7 |
| `seo.h1` | hidden H1 | Wonderland, a brand and digital studio in Amsterdam | 51 |
| `nav.tag` | `.nav-tag` | Brand and digital studio | 24 |
| `nav.1`–`nav.6` | `.links` (numbers 02–07) | Work · About · Studio life · Principles · Journal · Contact | 4–11 |
| `nav.menu` / `nav.close` | toggle label | Menu / Close | 4 / 5 |
| `menu.1`–`menu.7` | `.menu-list` (01–07) | Home · Work · About · Studio life · Principles · Journal · Contact | 4–11 |
| `menu.foot` | `.menu-foot` | Amsterdam — working with teams everywhere | 41 |
| `discover` | `.discover` | Scroll to explore | 17 |
| `card.aria` | card `aria-label` prefix | Open project: | 13 |
| `p.1` | card 1 title / line | Saltmarsh / Identity · Packaging — 2025 | 9 / 28 |
| `p.2` | card 2 | Northbound / Digital platform — 2025 | 10 / 25 |
| `p.3` | card 3 | Fernway / Strategy · Naming — 2024 | 7 / 23 |
| `p.4` | card 4 | Quietroom / Spatial · Retail — 2024 | 9 / 24 |
| `p.5` | card 5 | Lumen Oat / Identity · Campaign — 2024 | 9 / 27 |
| `p.6` | card 6 | Tidepool / Product design — 2023 | 8 / 23 |
| `p.7` | card 7 | Amber Hall / Venue identity — 2023 | 10 / 23 |
| `p.8` | card 8 | Orchard Lab / Research · Strategy — 2023 | 11 / 29 |
| `p.9` | card 9 | Paper Kite / Digital · Motion — 2022 | 10 / 25 |
| `p.10` | card 10 | Driftwood Bank / Identity · Digital — 2022 | 14 / 28 |
| `cap.n` | `.cap-n` pattern | 03 — 10 | 7 |
| `footer.h` | `.heading` (serif words in brackets) | We team up with [curious] brands and [bold] founders to make work people [remember]. | 81 |
| `footer.c1.label` / `footer.c1.mail` | column 1 | General questions / hello@studio.example | 17 / 20 |
| `footer.c2.label` / `footer.c2.mail` | column 2 | Join the studio / join@studio.example | 15 / 19 |
| `copy.hint` | email hover hint | Click to copy | 13 |
| `copy.done` | email confirmation | Address copied | 14 |
| `footer.c3.label` | newsletter title | Monthly notes | 13 |
| `footer.c3.ph` | placeholder | Your e-mail address | 19 |
| `footer.c3.a11y` | hidden label | E-mail address for monthly notes | 32 |
| `footer.c3.send` | send button | Send | 4 |
| `footer.c3.err` | error | Please enter a valid e-mail address | 35 |
| `footer.c3.done` | success title | Thanks — see you soon | 21 |
| `footer.c4.label` | column 4 | Visit | 5 |
| `footer.c4.l1` / `footer.c4.l2` | address lines | Studio address line / Amsterdam, NL | 19 / 13 |
| `footer.c5.label` | column 5 | Elsewhere | 9 |
| `footer.social.1`–`4` | social links | Instagram · Dribbble · LinkedIn · Newsletter archive | 8–18 |
| `footer.credits` | `.credits` | 2016 — 2026 © Wonderland, sample build | 38 |
| `footer.motion.on` / `footer.motion.off` | motion toggle | Motion: on / Motion: off | 10 / 11 |
| `footer.page.1`–`3` | `.pages` | Privacy · Terms · Contact | 5–7 |
| `cookie.text` | cookie | We use a few cookies to see what works. | 39 |
| `cookie.ok` | cookie button | OK | 2 |
| `contact.title` | modal title lead | Got something in mind? Say hello, | 33 |
| `contact.words` | cycling word list | friend · Freund · amico · ystävä · venn · prijatelj · arkadaş · barát | 4–9 each |
| `contact.c1.label` / `.mail` | modal column 1 | New projects / hello@studio.example | 12 / 20 |
| `contact.c2.label` / `.mail` | modal column 2 | Careers / join@studio.example | 7 / 19 |
| `contact.b1` | big button 1 | Book an intro call | 18 |
| `contact.b2` | big button 2 | Studio deck | 11 |
| `contact.close` | close `aria-label` | Close contact | 13 |
| `transition.title` | `.t-title` | the pressed project's title | — |
| `sr.copied` | live region | Address copied: <address> | — |

---

## Information Architecture

Observed routes: `/`, `/works`, `/works/:id`, `/about`, `/being-here`,
`/culture`, `/ideas`, `/ideas/:id`, `/manifesto`, `/talent-program`,
`/jobs/:id?`, `/service/:id?`, `/privacy`, `/terms`, `/everything`, a
custom 404, and the `?contact` query-param modal over any route.

The sample is the homepage only. Link targets in the sample:

| Link | Target |
| --- | --- |
| Wordmark, nav Work, menu Home / Work | `#stage` (top of the track) |
| Nav / menu About, Studio life, Principles, Journal | `#footer` (spec; no other pages exist) |
| Nav / menu / footer Contact (`[data-contact]`) | opens `#contact`; `href="#footer"` fallback |
| Footer Privacy, Terms | `#footer` with `aria-label` suffix "(sample link)" |
| Social links, contact big buttons | `#footer` with `aria-label` suffix "(sample link)" |
| Email columns | copy to clipboard (no `mailto:`) |

No link leaves the page.

---

## Accessibility

- **Color contrast (computed):**

| Text | Background | Ratio | Where |
| --- | --- | --- | --- |
| `#DED6CB` | `#1A191B` | 12.17:1 | nav, caption, discover |
| `#A39D96` (`--muted-dark`) | `#1A191B` | 6.52:1 | caption number and disciplines |
| `#1A191B` | `#ECE4DA` | 13.91:1 | footer, cookie, modal, menu |
| `#595654` (`--muted-light`) | `#ECE4DA` | 5.78:1 | addresses, credits, email text |
| `#1A191B` | `#EC6437` | 5.38:1 | button labels (build) |
| `#F7EFE6` | `#EC6437` | 2.86:1 | observed button label — NOT used |
| `#EC6437` | `#1A191B` | 5.38:1 | loader percent, `.btn--black` label |
| `#1A191B` | `#FF7D50` | 6.92:1 | selection |
| `#7C7873` (observed 50 % bone) | `#1A191B` | 4.00:1 | NOT used |
| `#837E7A` (observed 50 % near-black) | `#ECE4DA` | 3.19:1 | NOT used |

  Page-link hover `#FF7D50` on cream is a hover color only and is paired
  with an underline, so color is not the only cue.
- **Focus indicators:** the original sets `outline: 0` on buttons and
  inputs. The build MUST show `:focus-visible` outlines: 2px solid
  `currentColor` on the stage and nav, `#1A191B` on cream surfaces,
  `#EC6437` around orange buttons and the close button, `#FF7D50` around
  cards, never removed without a replacement. Nav-link rings also
  appear on focus.
- **Keyboard:** order = skip → wordmark → nav links → menu toggle →
  cards (only those within 2.6 steps of the active one; others `inert`)
  → discover → footer controls → cookie → (modal when open). Email
  columns are `<button>`s (the original used clickable `div`s). Menu
  and contact are dialogs: focus moves in, Tab is trapped, `Escape`
  closes, focus returns to the opener.
- **Landmarks:** `<nav aria-label="Primary">`, `<main id="main">` with
  `section#track[aria-label]`, `<footer id="footer">`,
  `<aside id="cookie" aria-label>`, the menu as `nav[aria-label="Menu"]`
  inside `#menu`, the contact sheet as `role="dialog"` with
  `aria-modal="true"` and `aria-labelledby` (the original marked it
  `role="complementary"`).
- **Live regions:** `.caption[aria-live="polite"]` announces the active
  project (debounced: only after the active index has been stable for
  400ms, spec); `#sr-status[aria-live="polite"]` announces copy and
  newsletter results.
- **Headings:** one visually hidden `h1` (observed pattern), footer
  statement `h2`, modal title `h2`.
- **Hidden-visually utility:** `.hidden-visually { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(100%); white-space: nowrap; border: 0 }` (observed pattern).
- **Motion:** `prefers-reduced-motion` honored and the observed motion
  toggle kept (Reduced motion).
- **Alt text:** stand-ins are CSS backgrounds; cards carry
  `aria-label`s; decorative SVGs `aria-hidden="true" focusable="false"`;
  the wordmark link has `aria-label="Wonderland, home"`.
- **Shortfalls fixed:** focus outlines restored; 2.86:1 button labels →
  5.38:1; 50 % muted text → 70 %; clickable divs → buttons; modal role
  and focus trap; reduced-motion query; skip link.

---

## Build Specification

### Files

- `showcase/html/wonderland/index.html` — links
  `../../css/wonderland/style.css` and `../../js/wonderland/script.js`.
- `showcase/css/wonderland/style.css` — tokens, mobile overrides,
  stand-in gradients, reset/base, utilities (`.hidden-visually`),
  keyframes, components, regions in Page Blueprint order, media
  queries, reduced motion + `body.no-animation`, no-JS rules.
- `showcase/js/wonderland/script.js` — one IIFE, `'use strict'`, no
  modules, no libraries.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Wonderland — Brand and Digital Studio (sample build)</title>
  <meta name="description" content="Sample rebuild of a one-screen studio homepage: projects floating over a warm arch, driven by scroll.">
  <meta name="theme-color" content="#1A191B">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231A191B'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23EC6437'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Instrument+Serif&family=Inter:wght@300&display=swap">
  <link rel="stylesheet" href="../../css/wonderland/style.css">
</head>
```

`<script src="../../js/wonderland/script.js" defer></script>` before
`</body>`. `body { margin: 0; background: var(--black900); color: var(--white900); font: 300 var(--fs-body-m)/1.6 var(--font-prose); letter-spacing: 0.01em }`.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with all copy-deck strings,
   ten cards (`--card-bg: var(--pN)`, title and line in `data-title`,
   `data-line`), footer words wrapped `.w > .wi` with `--k` indices.
2. Paste tokens, mobile overrides, `body[data-mode="day"]` overrides
   and `--p1`…`--p10`, `--media-loop`.
3. Base: reset, fonts, selection, `.hidden-visually`, skip link,
   focus-visible rules.
4. Components: wordmark, nav link, button (4 variants), menu toggle,
   card, caption, discover, word heading, email column, newsletter,
   close button, menu link, motion toggle — with every state.
5. Regions: loading overlay, nav (exclusion), menu sheet.
6. Track and stage: sticky stage, sky, arch, glow, cards, fog, caption,
   counter, discover, `#stage::after` shade.
7. Footer: heading, five columns, bottom strip.
8. Cookie, transition overlay, contact modal.
9. Keyframes (`discover-pulse`, `pulse`, `pulse-alt`, `pulse-infinite`,
   `load`, `loadOpacity`, burger ×4, `drift`, `rise`).
10. JS: intro timeline, day/night, stage loop (lerp, sway, cards,
    caption, inert), card press/focus.
11. JS: menu, contact (word cycle, `?contact`), transition overlay.
12. JS: copy email, newsletter, cookie, motion toggle, footer reveal.
13. Media queries 1000 / 750 / height 1000 / hover none; check 320 px.
14. Reduced motion, `body.no-animation`, no-JS rules; run the
    Acceptance Criteria at 1440×900, 1024×768, 768×1024, 375×812,
    320×568.

### Do not

- Do not build a long scrolling page of content sections (work grid,
  about, principles, journal blocks); the first sample build did. The
  homepage is the stage, then the footer.
- Do not show a visible hero headline over the stage; the homepage H1
  is visually hidden and the cards are the content.
- Do not reuse the original's footer sentence, contact greeting or its
  list of greeting words; use the copy deck.
- Do not use real addresses, emails or social URLs (the first build
  used the studio's real addresses); emails are `hello@studio.example`
  and `join@studio.example`, copied to the clipboard, not `mailto:`.
- Do not load GSAP, Three.js, Swiper or any CDN script; do not draw on a
  `<canvas>`.
- Do not draw the wordmark as SVG paths or trace any logo; it is text.
- Do not give `#nav` a background or move it inside another stacking
  context (exclusion blending must reach the stage and footer).
- Do not use cream text on the orange button; labels are `#1A191B`.
- Do not use 50 % opacity for body text; use the 70 % tokens.
- Do not remove focus outlines or make the email columns non-focusable.
- Do not animate the favicon or add analytics, a form embed or a tag
  manager.
- Do not let mobile type grow past the desktop size at 1000 px; use the
  clamp caps.
- Do not use shadows to separate surfaces; surfaces are flat cream on
  near-black.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 after the intro, the viewport shows the near-black stage (`#1A191B`) with a tan arch occupying the lower third and one sharp, fully bright card centered, with dimmer cards above and below.
- [ ] `#nav` computes `mix-blend-mode: exclusion`, `position: fixed`, `z-index: 1000`, color `rgb(222, 214, 203)`; the wordmark box is 180×15 px at 1440.
- [ ] The menu toggle pill computes `border-radius: 30px`, `padding: 8px 16px`, background `rgb(236, 100, 55)`, label `font-size` ≈ 11.14px, uppercase, `letter-spacing` ≈ 0.89px, color `rgb(26, 25, 27)`.
- [ ] `.discover` is horizontally centered with its bottom 78px above the viewport bottom at 1440, 12px uppercase.
- [ ] `#footer` has background `rgb(236, 228, 218)` and padding-top 129px at 1440; its heading computes `font-size: 58px`, `line-height: 58px`, uppercase, with three words in Instrument Serif.
- [ ] Footer columns are 350px wide at 1440 and start 155px from the left edge; three fit on the first row.
- [ ] The cookie card sits 20px from the bottom and 40px from the right at 1440, cream background, 18px prose text.
- [ ] No element has a non-`none` `box-shadow`; no text uses `rgba(…, 0.5)` opacity colors.

### Structure

- [ ] `main#main > section#track` contains `#stage` with exactly 10 `button.card` elements inside `ol.cards`, and 10 `.snap` markers.
- [ ] The page has exactly one `h1`, visually hidden, plus `h2.heading` in the footer and `h2#contact-title` in the modal.
- [ ] `#contact` has `role="dialog"`, `aria-modal="true"` and `aria-labelledby="contact-title"`; `#menu` contains `nav[aria-label="Menu"]` with 7 links.
- [ ] The footer has five columns: two `button.mail-col`, one `form.news-col` with a labelled email input, one address block, one list of 4 social links.
- [ ] No build file references `wonderland.studio`, `wonderlandams.com`, a CMS asset host, GSAP, Three.js or Swiper, and no `<canvas>` exists.

### Behavior

- [ ] On load the loader counts from 0% to 100% in about 1.2 s, the overlay fades, the nav appears, and the cards rise in.
- [ ] Scrolling through `#track` changes the active card one by one from card 1 to card 10; the caption text updates to each fictional project title; the stage drifts left and right while scrolling.
- [ ] Clicking a non-active card brings it to the center; clicking the active card shows `#transition` with a white progress bar filling a 50 %-wide black track over 1.2 s, then hides it after about 2 s.
- [ ] Clicking the menu toggle drops the cream menu sheet over 1.2 s, the burger lines turn into an ×, the label reads `Close`; Escape closes it and returns focus to the toggle.
- [ ] Clicking any Contact link drops the contact sheet, darkens the stage with an 85 % black shade, and the greeting's last word changes about every 2.4 s; Escape or the close button closes it.
- [ ] Clicking an email column copies its address (where permitted) and the label slides to `Address copied` for about 2.4 s.
- [ ] Submitting the newsletter with an invalid address shows an error; with a valid one shows the 1px loading bar and then the thank-you title.
- [ ] Pressing OK on the cookie card hides it, and a reload keeps it hidden when storage is available.
- [ ] Scrolling to the footer rotates its heading words in from −60° and raises the heading from 90px below.

### Responsive

- [ ] At 768×1024 the footer heading computes 40px, nav links are hidden, and the centered wordmark box is 240×20 px (the mobile cap).
- [ ] At 375×812 cards are 240px wide (64vw), the caption is centered above the discover label, the counter is hidden and the modal shows a single full-width panel.
- [ ] At 375×812 `html` computes `scroll-snap-type: y proximity`.
- [ ] At 320×568 `document.documentElement.scrollWidth` equals 320 with the menu closed and with the contact modal open.
- [ ] At 1001px the footer heading is ≥ 40px and at 1000px it is ≤ 40px (no jump upward when crossing the breakpoint).

### Accessibility

- [ ] The first Tab focuses the skip link, which becomes visible and targets `#footer`.
- [ ] Every interactive element shows a visible `:focus-visible` outline; none of the original's `outline: 0` rules remain without a replacement.
- [ ] Cards more than 2.6 steps from the active one are not focusable (`inert` or `tabindex="-1"`).
- [ ] With `prefers-reduced-motion: reduce`, no keyframe animation runs, the footer words are visible immediately, the stage does not sway, and the motion toggle reads `Motion: off`.
- [ ] Every text pairing in use is ≥ 4.5:1 (lowest: `#1A191B` on `#EC6437` at 5.38:1).
- [ ] With JS disabled the cards are visible as a static column, the footer is fully readable and no overlay blocks the page.

---

## Sources

- Rendered homepage and bundles — `tools/tmp/wonderland/` (Playwright
  capture; HTML, scoped CSS, Nuxt chunks)
- Fonts — `tools/tmp/wonderland/fonts/LayGrotesk-Regular__8bd921eb.woff2`, `LayGrotesk-Medium__9bf8bcab.woff2`, `LayGrotesk-Semibold__3fd755bc.woff2`, `SerifbabeAlpha-Regular__bf9f60e5.woff2`, `NBInternationalPro-Lig__03e26ffa.woff2`
- Favicon sprite — `tools/tmp/wonderland/images/favicon-sprite__af1a55c3.png`
- Contact video — `tools/tmp/wonderland/media/1662986514-m-final__9689e1b5.webm`
- Live site — https://wonderland.studio/ (canonical https://wonderlandams.com/)
- Nuxt static base — https://wonderland.studio/_nuxt/static/1738522044/
- Repository files used for v2: `websites/wonderland/design.md` (v1),
  `template/design.md`, `tests/run-tests.js`, and
  `showcase/html/wonderland/index.html`,
  `showcase/css/wonderland/style.css`,
  `showcase/js/wonderland/script.js` (drift check only). No repo-root
  screenshot belongs to this site; the local dump was not present, so
  every observed value comes from v1.

---

## Changelog

- 2026-06-20 — Initial draft by opencode from the `tools/tmp/wonderland/` dump.
- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready format;
  token block with capped clamp() sizes (mobile type no longer jumps
  above desktop at 1000 px) and raised floors for 9px labels; Google
  substitutes Archivo / Instrument Serif / Inter; WebGL stage replaced
  by a sticky CSS 3D stage with the observed sine-sway formula;
  contrast fixes (orange button label 2.86:1 → 5.38:1, 50 % muted text
  → 70 %); keyframe bodies; behaviors for stage, menu, contact,
  transition overlay, copy, newsletter, cookie, motion toggle; copy deck
  rewritten with fictional projects and contacts; removed the real
  studio address, social URLs, analytics IDs and a CMS credential string
  that v1 had copied; Do-not list targets the first build's long
  multi-section page, visible hero headline, real addresses and CDN GSAP.
