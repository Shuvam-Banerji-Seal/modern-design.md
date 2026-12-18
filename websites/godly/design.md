# godly.website — design.md

> A structured design specification of **https://godly.website**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/godly/` (gitignored)
> **Build target:** `showcase/html/godly/index.html`, `showcase/css/godly/style.css`, `showcase/js/godly/script.js`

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

godly.website is a curated design-inspiration gallery (now rebranded in its chrome as **Recent**, served from the same URL) that surfaces websites, social-media design posts, app icons and App Store screenshots, each card linking out to its creator. Its homepage is pure chrome-as-content: a 220px sticky white sidebar (wordmark, live "online" counter, six filter links, a one-sentence description, a subscribe line, copyright) beside a dense masonry feed laid out with CSS columns that grows from 2 to 9 tracks with the viewport. The interface is achromatic — 13px system sans, `#FFFFFF` page, a neutral OKLCH grey ramp, black only for the active state — so that the only color on screen comes from the media inside the cards. Small dark-glass pills overlay each card (creator name bottom-left, an arrow button bottom-right, slide counts or ratings top-right), and a centered dialog announces the rebrand and collects an email. Motion is almost nil: a pinging status dot, a 300ms dialog fade, a 500ms grid fade on filter change, and the looping videos inside the cards.

**Category:** Gallery (curated design-inspiration index)
**Primary surface observed:** Homepage (`/`) only, post-hydration DOM + computed styles for 31 elements; routes `/x`, `/websites`, `/app-store-screenshots`, `/app-icons`, `/info` are linked but were not loaded
**Tone:** quiet, confident, curator-like, utilitarian
**Framework detected (if any):** Vite + React 19 + React Router 7 (framework mode), Base UI components, Tailwind CSS v4

Naming: the page `<title>` reads "Recent — Design Inspiration", the CDN is `cdn.recent.design`, and the rebrand dialog tells visitors the gallery changed its name. The slug stays `godly`; the build's visible wordmark is the current brand name as plain text.

### Signature traits (must survive any rebuild)

1. A fixed 220px left rail (`.sidebar`, `position: sticky; top: 16px; height: calc(100vh - 32px)`) with tiny 13px type, next to a feed that fills every remaining pixel — no max-width, no hero, no headline above the feed.
2. A CSS-columns masonry (`.feed-grid`, `column-gap: var(--gap)` 16px, `break-inside: avoid`) whose column count steps 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 at 768 / 1024 / 1280 / 1536 / 1728 / 1920 / 2560px.
3. Chrome is achromatic: `--bg-base` `#FFFFFF`, `--neutral-500` `#737373` for idle text, `--neutral-900` `#171717` for body, `#000000` for active; all color comes from card art.
4. Dark-glass pills on every card (`.pill`, 22px tall, fully rounded, translucent grey with a 5-layer inset bevel `--shadow-pill`) holding the creator name bottom-left and a 24px arrow button bottom-right.
5. Cards are flat plates (`--bg-plate` `#F2F2F2`) with media at its intrinsic aspect ratio — no border, no shadow, no hover lift; app icons sit as 22.5 % squircles with a soft drop shadow inside square plates.
6. A sticky white sort bar (`.sortbar`) at the top of the feed: muted "updated" timestamp left, a 32px pressed-in pill button with a double chevron right.
7. A live status line: a black dot with a Tailwind `ping` ring (1s, `cubic-bezier(0, 0, 0.2, 1)`) beside a bold count and the word "online".
8. The rebrand/subscribe dialog: 388px white card, 16px radius, `0 24px 70px rgba(0, 0, 0, 0.18)` shadow, two overlapping 96px circles (black with a white glyph, white with the black mark), centered 19.5px heading, underline-only email form.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery (24 cards painted with CSS gradients and inline SVG).
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build". It does not link to
  real creators, posts or App Store listings.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#FFFFFF` | `html, body`, sidebar, sort bar, dialog |
| Background (plate) | `--bg-plate` | `#F2F2F2` | card plate behind media, icon tile background (observed `bg-[#F2F2F2]`) |
| Background (subtle) | `--neutral-100` | `#F5F5F5` | lightbox caption panel, card focus halo (spec use) |
| Background (button) | `--bg-sort` | `rgba(0, 0, 0, 0.02)` | sort button rest (observed `bg-black/[0.02]`) |
| Background (button hover) | `--bg-sort-hover` | `rgba(0, 0, 0, 0.06)` | sort button hover / open (observed `bg-black/[0.06]`) |
| Scrim | `--scrim` | `rgba(0, 0, 0, 0.1)` | behind dialogs, with `backdrop-filter: blur(2px)` |
| Text (primary) | `--neutral-900` | `#171717` | body copy, card titles in lightbox (Tailwind v4 neutral-900 `oklch(20.5% 0 0)`) |
| Text (active) | `--black` | `#000000` | active nav link, count number, dialog text, brand wordmark |
| Text (muted) | `--neutral-500` | `#737373` | nav idle, subscribe line, description, timestamp, copyright (`oklch(55.6% 0 0)`) |
| Text (strong muted) | `--neutral-600` | `#525252` | rating count (`oklch(43.9% 0 0)`) |
| Decorative grey | `--neutral-400` | `#A1A1A1` | sort chevron icon only (`oklch(70.8% 0 0)`); NOT for text |
| Hairline | `--neutral-200` | `#E5E5E5` | lightbox caption divider (`oklch(92.2% 0 0)`) |
| Input underline | `--line-form` | `rgba(0, 0, 0, 0.1)` | dialog form `border-b border-black/10` |
| Placeholder | `--placeholder` | `rgba(0, 0, 0, 0.55)` | email placeholder (spec: observed `black/40` = 2.85:1, raised) |
| Pill background | `--pill-bg` | `rgba(64, 64, 64, 0.6)` | creator pill, arrow button, badges (spec: observed `rgba(90, 90, 90, 0.4)`, darkened for contrast) |
| Pill text | `--white` | `#FFFFFF` | pill labels and icons |
| Ping dot | `--black` | `#000000` | status dot (ring at `opacity: 0.75`) |
| Art scrim | `--art-scrim` | `linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 35%)` | bottom of every card, under the pills (spec) |
| Tailwind chromatic (declared, unused) | — | `oklch(72.3% 0.219 149.579)` green-500, `oklch(65.6% 0.241 354.308)` pink-500 | not used on the homepage; the build MUST NOT use them |

Resolved contradictions from v1: v1 gave hex approximations for the OKLCH neutrals that do not match the OKLCH values (`#343434`, `#8C8C8C`, `#B5B5B5`, `#707070`, `#EBEBEB`). Converting the observed OKLCH lightness exactly (achromatic: sRGB = gamma(L³)) gives `#171717`, `#737373`, `#A1A1A1`, `#525252`, `#E5E5E5`; this spec uses the converted values. The cheap build copied the wrong approximations (`--ink: #343434`, `--muted: #8C8C8C`).

- **Usage ratios (1440 × 900, feed view):** white chrome ≈ 22 % (sidebar strip + gaps + sort bar), card art ≈ 75 % (all the color), grey text ≈ 1 %, black ≈ < 1 %, pills ≈ 2 %.
- **Pairings (WCAG 2.x, computed):**
  - `#171717` on `#FFFFFF` — 17.93:1
  - `#000000` on `#FFFFFF` — 21.00:1
  - `#737373` on `#FFFFFF` — 4.74:1 (AA at 13px)
  - `#737373` on `#F2F2F2` — 4.24:1 (not used: muted text never sits on the plate)
  - `#525252` on `#FFFFFF` — 7.81:1
  - `#A1A1A1` on `#FFFFFF` — 2.58:1 (icons only; v1 used it for timestamps, the build does not)
  - `rgba(0,0,0,0.55)` on `#FFFFFF` → `#737373` — 4.74:1 (placeholder, spec)
  - `#FFFFFF` on the pill: worst case (pill over white art under the scrim) composites to `#6E6E6E` — 5.10:1. With the observed `rgba(90,90,90,0.4)` and no scrim, white art would give ≈ 2:1, which is why the build changes both.
  - `#FFFFFF` on `#000000` — 21.00:1 (dialog glyph circle)
  - `#171717` on `#F2F2F2` — 16.01:1 (lightbox placeholder text)
- **Theme switching:** none. `color-scheme: light` on `:root`; no `prefers-color-scheme: dark` variant is used on the page. The build MUST NOT add a dark mode.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Body | `--font-sans` | 400 | `--fs-base` 13px | 1.5 (19.5px) | `0` |
| Body strong (count, active) | `--font-sans` | 500 | 13px | 1.5 | `0` |
| Nav link | `--font-sans` | 400 | 13px | 19.5px | `0` |
| Caption / timestamp | `--font-sans` | 400 | 13px | 19.5px | `-0.08px` |
| Dialog H2 | `--font-sans` | 400 | `--fs-dialog` 19.5px | 26px | `-0.02em` |
| Dialog body | `--font-sans` | 400 | 13px | 1.4 (18.2px) | `-0.02em` |
| Button label (subscribe, sort) | `--font-sans` | 400 | 13px | 19.5px | `0` |
| Pill label | `--font-sans` | 400 | 13px | 1 (13px) | `0` |
| Badge digit / rating | `--font-sans` | 500 | 12px (spec) | 1 | `0` |
| Lightbox title (spec) | `--font-sans` | 500 | 13px | 19.5px | `-0.08px` |
| Card art type (inside generated art only) | `--font-sans` | 500 | SVG units (scales with card) | 1 | `-0.04em` |

No fluid sizes: every size is fixed px at all widths (the original never scales type). Resolved px at 375 / 768 / 1440: 13px everywhere; dialog H2 19.5px everywhere.

Rules:

- No `text-transform` anywhere; nav entries are written in Title-ish case as in the copy deck ("Best of X" style), headings in sentence case.
- `font-variant-numeric: tabular-nums` on the online count, the rating and the slide badge digits (observed `tabular-nums` utility on the dialog heading; applied in the build where digits appear).
- `text-wrap: balance` on dialog body paragraphs (observed `text-balance`).
- `-webkit-font-smoothing: antialiased` on `body` (Tailwind `antialiased`).
- No split-text markup, no per-character animation.
- The original declares no `@font-face`; type resolves to the OS stack (`ui-sans-serif, system-ui, sans-serif`, emoji fonts). The mono stack is declared but unused.

Resolved contradiction: v1 reports the root/body at 13px and the dialog `text-2xl` at 19.5px (both computed values, implying a 13px rem), but also translates Tailwind spacing with a 16px rem (`p-4` = 16px, `gap-8` = 32px). The build uses fixed px for everything: type at the computed 13 / 19.5px, spacing at v1's stated px (16 / 24 / 32px). Do not use `rem` in the build.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| System UI stack (`ui-sans-serif, system-ui`; renders as SF Pro on macOS/iOS, Segoe UI on Windows, Roboto on Android) | Inter | 400, 500 | `"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` | Inter shares SF Pro's neutral grotesk proportions and large x-height at 13px; loading it makes the sample look the same on every OS instead of only on Apple devices |

Exact `<link>` the build MUST use:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

### Spacing & radius

- **Base unit:** 4px (Tailwind `--spacing: 0.25rem`).
- **Scale (tokens, px):**

| Token | Value | Used for |
| --- | --- | --- |
| `--space-0-5` | 2px | pill avatar inset |
| `--space-1` | 4px | nav item gap (`gap-1`) |
| `--space-1-5` | 6px | pill internal gap (`gap-1.5`) |
| `--space-2` | 8px | pill horizontal padding (`px-2`), dialog paragraph gap (`mt-2`) |
| `--space-3` | 12px | pill inset from card edge (`bottom-3`/`left-3`/`right-3`/`top-3`), sort button padding (`px-3`) |
| `--space-4` | 16px | page padding (`p-4`), feed gap (`gap-4`, `mb-4`), sidebar column gap (`gap-x-4`), dialog paragraph gap (`mt-4`) |
| `--space-6` | 24px | shell gap below 1024 (`gap-6`), sidebar block gap (spec) |
| `--space-8` | 32px | shell gap ≥ 1024 (`lg:gap-8`), sidebar row gap below 1024 (`gap-y-8`), dialog padding (`p-8`) |
| `--gap` | 16px | masonry column gap and card bottom margin |
| `--sidebar-w` | 220px | sidebar width ≥ 1024 |
| `--sortbar-h` | 48px | sort bar height (spec: holds the 32px button with 8px above and below) |

- **Section padding:** shell `padding: 16px` at all widths; feed has no extra padding; sidebar has none (its content sits flush in its 220px box).
- **Radii:**

| Token | Value | Where |
| --- | --- | --- |
| `--radius-card` | 6px | cards (spec: not recorded in v1; `rounded-md`) |
| `--radius-lg` | 8px | lightbox art (spec) |
| `--radius-xl` | 12px | dialog circles' container none; sort menu popup (spec) |
| `--radius-2xl` | 16px | dialog (`rounded-2xl`) |
| `--radius-full` | 9999px | pills, arrow button, badges, sort button, status dot, avatars (Tailwind `rounded-full` = `3.40282e38px`) |
| `--radius-icon` | 22.5% | app icon squircle (`border-radius` + `clip-path: inset(0 round 22.5%)`) |

- **Shadows:**

| Token | Value | Where |
| --- | --- | --- |
| `--shadow-pill` | `0 -1px 0 rgba(255, 255, 255, 0.35), 1px 0 0 rgba(255, 255, 255, 0.15), -1px 0 0 rgba(255, 255, 255, 0.15), 0 1px 0 rgba(255, 255, 255, 0.3), 0 1px 1px rgba(0, 0, 0, 0.2)` | pills, arrow button, badges (observed; applied as `box-shadow: inset …` for the four highlight layers — see Components) |
| `--shadow-sort` | `inset 0 -1px 0 rgba(0, 0, 0, 0.2), inset 1px 0 0 rgba(0, 0, 0, 0.05), inset -1px 0 0 rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(0, 0, 0, 0.1)` | sort button (observed values; inset) |
| `--shadow-dialog` | `0 24px 70px rgba(0, 0, 0, 0.18)` | dialog, lightbox panel, sort menu popup |
| `--shadow-icon` | `drop-shadow(0 6px 18px rgba(0, 0, 0, 0.12))` | app icon (a `filter`, not `box-shadow`) |
| `--shadow-menu-item` | `0 -1px 0 rgba(255, 255, 255, 0.4), 0 1px 0 rgba(255, 255, 255, 0.3)` | highlighted sort option (observed on a white-on-dark item) |

  Precise application of `--shadow-pill` (the observed stack mixes outer edges): `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 1px 0 0 rgba(255, 255, 255, 0.15), inset -1px 0 0 rgba(255, 255, 255, 0.15), inset 0 -1px 0 rgba(255, 255, 255, 0.3), 0 1px 1px rgba(0, 0, 0, 0.2);` — a light top/side bevel, a light bottom lip and a 1px dark drop. Use exactly this line.
- **Borders / hairlines:** only `1px solid var(--line-form)` under the dialog form, and `1px solid var(--neutral-200)` above the lightbox caption (spec). Cards, sidebar and sort bar have no borders.
- **Z-index layers:**

| Token | Value | Layer |
| --- | --- | --- |
| `--z-card-art` | 0 | card art |
| `--z-card-overlay` | 10 | pills, badges (observed `z-10`) |
| `--z-sortbar` | 20 | sticky sort bar (observed `z-20`) |
| `--z-sidebar` | 30 | sticky sidebar (spec) |
| `--z-menu` | 40 | sort listbox popup (spec) |
| `--z-scrim` | 998 | dialog scrim (observed `z-[998]`) |
| `--z-dialog` | 999 | dialog (observed `z-[999]`) |
| `--z-skip` | 1000 | skip link |

### Iconography

- **Style:** inline SVG only; filled glyphs use `fill="currentColor"`, stroked glyphs use `stroke="currentColor"` at 1 or 1.25 with round caps and joins.
- **Library (if observable):** none (hand-inlined JSX); no sprite, no Lucide/Phosphor/Heroicons import (the star resembles Lucide's).
- **Sizes:** arrow 16×16 inside a 24px button; chevron 12×14; star 12×12 (spec render size); dialog glyph 64×64 in a 96px circle; brand mark 28×28 (not reproduced; replaced by a text wordmark).
- **Inventory for the build** (inline each SVG where used; `aria-hidden="true"`, `focusable="false"`):

| Icon | viewBox | Markup | Where |
| --- | --- | --- | --- |
| Arrow up-right | `0 0 16 16` | `<path d="M5 11 L11 5" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><path d="M6 5 H11 V10" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>` | `.pill--icon` arrow button |
| Double chevron | `0 0 12 14` | `<path d="M3 5.5 L6 2.5 L9 5.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 8.5 L6 11.5 L9 8.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>` | sort button |
| Star (filled) | `0 0 24 24` | `<path d="M12 2.5 L14.9 8.6 L21.5 9.3 L16.6 13.8 L18 20.3 L12 17 L6 20.3 L7.4 13.8 L2.5 9.3 L9.1 8.6 Z" fill="currentColor"/>` | rating badge |
| Close (spec) | `0 0 16 16` | `<path d="M4 4 L12 12 M12 4 L4 12" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>` | dialog + lightbox close |
| Spark glyph (spec, replaces the rebrand "flash") | `0 0 64 64` | `<path d="M32 8 L36 28 L56 32 L36 36 L32 56 L28 36 L8 32 L28 28 Z" fill="currentColor"/>` | dialog black circle |
| Check (spec) | `0 0 16 16` | `<path d="M3.5 8.5 L6.5 11.5 L12.5 4.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>` | selected sort option, form success |

The brand mark (a pill-and-bar monogram) MUST NOT be traced or approximated; the sidebar shows the text wordmark and the dialog's white circle shows the wordmark's first letter (see Substitution plan).

---

## Design Tokens

```css
:root {
  color-scheme: light;
  /* color — surfaces */
  --bg-base: #FFFFFF;
  --bg-plate: #F2F2F2;
  --bg-sort: rgba(0, 0, 0, 0.02);
  --bg-sort-hover: rgba(0, 0, 0, 0.06);
  --scrim: rgba(0, 0, 0, 0.1);
  --white: #FFFFFF;
  --black: #000000;
  /* color — neutral ramp (Tailwind v4 neutral, OKLCH converted) */
  --neutral-100: #F5F5F5;
  --neutral-200: #E5E5E5;
  --neutral-400: #A1A1A1;
  --neutral-500: #737373;
  --neutral-600: #525252;
  --neutral-900: #171717;
  /* color — overlays */
  --line-form: rgba(0, 0, 0, 0.1);
  --placeholder: rgba(0, 0, 0, 0.55);
  --pill-bg: rgba(64, 64, 64, 0.6);
  --art-scrim: linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 35%);

  /* type */
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --fs-base: 13px;
  --fs-badge: 12px;
  --fs-dialog: 19.5px;
  --lh-base: 1.5;
  --lh-dialog: 26px;
  --lh-dialog-body: 1.4;
  --tr-caption: -0.08px;
  --tr-dialog: -0.02em;
  --fw-regular: 400;
  --fw-medium: 500;

  /* space */
  --space-0-5: 2px;
  --space-1: 4px;
  --space-1-5: 6px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --gap: 16px;
  --sidebar-w: 220px;
  --sortbar-h: 48px;
  --pill-h: 22px;
  --pill-btn: 24px;
  --sort-h: 32px;
  --dialog-w: 388px;
  --dialog-circle: 96px;

  /* radius, shadow */
  --radius-card: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-full: 9999px;
  --radius-icon: 22.5%;
  --shadow-pill: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 1px 0 0 rgba(255, 255, 255, 0.15), inset -1px 0 0 rgba(255, 255, 255, 0.15), inset 0 -1px 0 rgba(255, 255, 255, 0.3), 0 1px 1px rgba(0, 0, 0, 0.2);
  --shadow-sort: inset 0 -1px 0 rgba(0, 0, 0, 0.2), inset 1px 0 0 rgba(0, 0, 0, 0.05), inset -1px 0 0 rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(0, 0, 0, 0.1);
  --shadow-dialog: 0 24px 70px rgba(0, 0, 0, 0.18);
  --shadow-icon: drop-shadow(0 6px 18px rgba(0, 0, 0, 0.12));
  --shadow-menu-item: 0 -1px 0 rgba(255, 255, 255, 0.4), 0 1px 0 rgba(255, 255, 255, 0.3);
  --blur-scrim: blur(2px);

  /* motion */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-pulse: cubic-bezier(0.4, 0, 0.6, 1);
  --dur-fast: 150ms;
  --dur-dialog: 300ms;
  --dur-grid: 500ms;
  --dur-ping: 1s;
  --dur-pulse: 2s;
  --dur-art: 9s;

  /* layers */
  --z-card-art: 0;
  --z-card-overlay: 10;
  --z-sortbar: 20;
  --z-sidebar: 30;
  --z-menu: 40;
  --z-scrim: 998;
  --z-dialog: 999;
  --z-skip: 1000;
}

/* Breakpoints (mobile-first, min-width; Tailwind v4 defaults + custom):
   sm  (min-width: 640px)   md  (min-width: 768px)   lg  (min-width: 1024px)
   xl  (min-width: 1280px)  2xl (min-width: 1536px)
   3xl (min-width: 1728px)  4xl (min-width: 1920px)  5xl (min-width: 2560px)
   Hover styles only inside @media (hover: hover). */
```

---

## Layout & Grid

- **Max content width:** none — full-bleed. The feed takes `100vw − 16px − 220px − 32px − 16px` at ≥ 1024 (1156px at 1440).
- **Page gutter:** 16px on all four sides of `.shell` at every width.
- **Shell:** `.shell { display: flex; flex-direction: column; gap: var(--space-6); padding: var(--space-4); min-height: 100vh; }` and at `(min-width: 1024px)` `flex-direction: row; gap: var(--space-8);`. The sidebar is `flex: none; width: var(--sidebar-w)`; the feed is `flex: 1 1 auto; min-width: 0`.
- **Grid (masonry):** `.feed-grid { column-count: N; column-gap: var(--gap); }`, each `.card { break-inside: avoid; margin: 0 0 var(--gap); display: block; width: 100%; }`. N per breakpoint:

| Viewport | Media query | Columns | Column width at the low edge |
| --- | --- | --- | --- |
| < 768px | default | 2 (spec: v1 is ambiguous below 640; the cheap build used 1) | 375: (343 − 16) / 2 = 163.5px |
| ≥ 768px | `@media (min-width: 768px)` | 3 | 768: (736 − 32) / 3 = 234.7px |
| ≥ 1024px | `@media (min-width: 1024px)` | 4 | 1024: (740 − 48) / 4 = 173px |
| ≥ 1280px | `@media (min-width: 1280px)` | 5 | 1280: (996 − 64) / 5 = 186.4px; 1440: (1156 − 64) / 5 = 218.4px |
| ≥ 1536px | `@media (min-width: 1536px)` | 6 | 1536: (1252 − 80) / 6 = 195.3px |
| ≥ 1728px | `@media (min-width: 1728px)` | 7 | 1728: (1444 − 96) / 7 = 192.6px |
| ≥ 1920px | `@media (min-width: 1920px)` | 8 | 1920: (1636 − 112) / 8 = 190.5px |
| ≥ 2560px | `@media (min-width: 2560px)` | 9 | 2560: (2276 − 128) / 9 = 238.7px |

  Feed width = viewport − 32px below 1024, and viewport − 284px (16 + 220 + 32 + 16) from 1024 up. The observed `sm:columns-2` at 640 equals the build's default of 2.
- **Card heights:** every card has `aspect-ratio` set inline from its media (`style="aspect-ratio: 1440 / 2012"` etc.), so the masonry is stable before paint.
- **Breakpoints:** mobile-first `min-width` queries at 640 (no change in the build), 768, 1024, 1280, 1536, 1728, 1920, 2560. The build MUST be mobile-first.
- **Vertical rhythm:** 16px card gaps; 19.5px text line; no section rhythm (one screen-filling feed).

Page flow, top to bottom (ids from Page Blueprint):

1. `.skip-link` (hidden until focused)
2. `.shell` → `aside.sidebar` (wordmark + online status, filter nav, description + subscribe + copyright)
3. `.shell` → `main#main.feed` → `.sortbar` (sticky) → `.feed-grid` (24 cards)
4. Portals at the end of `<body>`: `#subscribe-dialog`, `#lightbox`, sort listbox popup lives inside `.sortbar`

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- **Box:** `position: fixed; top: 8px; left: 8px; z-index: var(--z-skip); padding: 6px 10px; border-radius: var(--radius-full); background: var(--black); color: var(--white); font: 500 13px/1 var(--font-sans); transform: translateY(-150%);` → `transform: none` on `:focus-visible`.
- **Contents:** `<a class="skip-link" href="#feed-grid">` text `a11y.skip`.

### 1. Sidebar (`aside.sidebar`)

- **Purpose:** identity, live status, filters, description, subscribe entry, copyright.
- **Box (< 1024):** `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--space-4); row-gap: var(--space-8);` background transparent (page white), not sticky.
- **Box (≥ 1024):** `position: sticky; top: var(--space-4); align-self: flex-start; height: calc(100vh - 32px); width: var(--sidebar-w); display: flex; flex-direction: column; gap: var(--space-6); z-index: var(--z-sidebar); overflow-y: auto;`
- **Grid placement:**

| Child | < 1024 | ≥ 1024 |
| --- | --- | --- |
| `.sidebar__brand` | row 1, col 1 | first block |
| `nav.sidebar__nav` | row 1, col 2 | second block |
| `.sidebar__foot` | row 2, col 1 / span 2 | last block, `margin-top: auto` (pinned to the bottom of the rail) |

- **Contents:**
  1. `div.sidebar__brand` (`display: flex; flex-direction: column; gap: var(--space-2); align-items: flex-start;`):
     - `a.wordmark[href="#main"]` — text `brand.wordmark`, 13px, weight 500, `--black`, `aria-label` `brand.home_label`. (spec: replaces the 28×28 vector mark; same footprint: height 28px, `display: inline-flex; align-items: center;`.)
     - `p.status` (`display: inline-flex; align-items: center; gap: var(--space-2);` 13px) with `aria-label` = `status.aria` built from the count: `span.status__dot` (8px box, `position: relative`) containing `span.status__ping` (absolute inset 0, `--black`, radius full, `opacity: 0.75`, `animation: ping var(--dur-ping) var(--ease-out) infinite`) and `span.status__core` (relative 8×8 black circle); then `strong.status__count` (500, `--black`, tabular-nums, text `status.count`) and `span.status__label` (`--neutral-500`, text `status.label`). (Dot size spec 8px: v1 says "2 × 2" which reads as Tailwind `size-2` = 8px.)
  2. `nav.sidebar__nav[aria-label="Filters"]` — `ul` (`display: flex; flex-direction: column; gap: var(--space-1);` no bullets) with six `li > a.nav-link`: `nav.all` (href `#all`, `data-filter="all"`, `aria-current="page"`), `nav.x` (`data-filter="x"`), `nav.websites` (`data-filter="website"`), `nav.screens` (`data-filter="screens"`), `nav.icons` (`data-filter="icon"`), `nav.info` (href `#info`, no filter). Each 13px/19.5px `--neutral-500`; current `--black`.
  3. `div.sidebar__foot#info` (`display: flex; flex-direction: column; gap: var(--space-4); max-width: 220px;` 13px/19.5px `--neutral-500`):
     - `p.sidebar__about` — `side.about`.
     - `p.sidebar__subscribe` — `button.link-button[data-open-dialog]` (text `side.subscribe_btn`, underlined, `aria-haspopup="dialog"`, `aria-controls="subscribe-dialog"`, `aria-expanded="false"`) followed by text `side.subscribe_rest`.
     - `p.sidebar__copy` — `side.copyright` (the year is filled by JS from `new Date().getFullYear()`).
- **Decoration:** none.
- **Motion:** status ping (infinite). Nav color transitions 150ms.
- **Responsive:** see table. At 320px the two-column top row gives each column 136px: the nav labels (longest `nav.screens`, 15 chars ≈ 100px at 13px) fit without wrapping.

### 2. Feed (`main#main.feed`)

- **Box:** `flex: 1 1 auto; min-width: 0; position: relative;` contains a visually hidden `h1#feed-title` (`a11y.h1`), the sort bar and the grid. `aria-labelledby="feed-title"`.

### 3. Sort bar (`.sortbar`)

- **Purpose:** freshness stamp + sort control.
- **Box:** `position: sticky; top: 0; z-index: var(--z-sortbar); height: var(--sortbar-h); display: flex; align-items: center; justify-content: space-between; background: var(--bg-base); margin-bottom: 0;` — cards scroll underneath; the bar is opaque white.
- **Contents:**
  1. `p.sortbar__updated` — Caption role, `--neutral-500`, text `sort.updated` with the relative part in `<time datetime="…">` (`sort.updated_rel`).
  2. `div.sort` (`position: relative`):
     - `button.sort__button[role="combobox"][aria-haspopup="listbox"][aria-expanded="false"][aria-controls="sort-list"]` — `height: var(--sort-h); padding: 0 var(--space-3); display: inline-flex; align-items: center; gap: var(--space-1-5); border: 0; border-radius: var(--radius-full); background: var(--bg-sort); box-shadow: var(--shadow-sort); backdrop-filter: saturate(1.5); color: var(--black); font: 400 13px/19.5px var(--font-sans);` label `span.sort__label` (current option, `sort.opt_recent`) + chevron SVG 12×14 in `--neutral-400`.
     - `ul#sort-list.sort__list[role="listbox"][hidden]` — `position: absolute; right: 0; top: calc(100% + 6px); min-width: 160px; padding: var(--space-1); background: var(--bg-base); border-radius: var(--radius-xl); box-shadow: var(--shadow-dialog); z-index: var(--z-menu);` three `li[role="option"]` (`sort.opt_recent` selected, `sort.opt_popular`, `sort.opt_shuffle`), each `height: 30px; padding: 0 10px; display: flex; align-items: center; justify-content: space-between; border-radius: var(--radius-lg); font: 13px var(--font-sans); color: var(--neutral-900);` with a check SVG on the selected one. (spec: v1 did not capture the options.)
- **Responsive:** identical at all widths.

### 4. Feed grid (`#feed-grid.feed-grid`)

- **Purpose:** the gallery.
- **Box:** see Layout & Grid. `transition: opacity var(--dur-grid) var(--ease-default);` `opacity: 1`. While filtering, JS sets `.is-swapping` → `opacity: 0` (300ms), swaps, removes it (500ms fade in).
- **Contents:** 24 `article.card` in this DOM order (full data in Assets → Card art table). Each card:

```html
<article class="card card--site" data-type="website" data-likes="128" style="aspect-ratio: 1440 / 2012; --c1:#F4EFE6; --c2:#1F3D2B; --c3:#111111; --c4:#C9A86A">
  <button class="card__open" type="button" aria-label="Halden Studio — open preview">
    <span class="art art--site" aria-hidden="true"></span>
  </button>
  <a class="pill pill--creator" href="#" aria-label="Halden on the original site (demo link)">
    <span class="pill__avatar" style="--h: 150" aria-hidden="true"></span><span class="pill__name">Halden</span>
  </a>
  <a class="pill pill--icon" href="#" aria-label="View post (demo link)"><svg …arrow…></svg></a>
</article>
```

  Optional top-right badge (exactly one or none): `span.badge.badge--slides[aria-label="5 slides"]` with the digit, or `span.badge.badge--rating` with star + score + `span.badge__count` (count). Badges are `pointer-events: none`.
- **Card box:** `position: relative; overflow: hidden; border-radius: var(--radius-card); background: var(--bg-plate);` — no border, no shadow, no transform on hover. `.card__open` is `position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; background: none; cursor: zoom-in;` and holds the art (`.art { position: absolute; inset: 0; display: block; }`). `.card::after` (spec) paints `--art-scrim` across the card (`position: absolute; inset: 0; pointer-events: none; z-index: 1;`).
- **Overlay positions (observed):** creator pill `position: absolute; left: var(--space-3); bottom: var(--space-3); z-index: var(--z-card-overlay); max-width: calc(100% - 24px - 24px - 8px);` arrow button `right: var(--space-3); bottom: var(--space-3);` badge `top: var(--space-3); right: var(--space-3);`.
- **Motion:** video-type art drifts (`art-drift`) only while the card is on screen and the user allows motion.
- **Responsive:** columns per Layout table; pill text truncates with `text-overflow: ellipsis` when narrow (< 170px columns hide nothing, the name truncates).

### 5. Subscribe dialog (`#subscribe-dialog`)

- **Purpose:** rebrand announcement + email capture (opens on first visit and from the sidebar button).
- **Box:** `div.dialog-root[hidden]` containing `div.scrim[data-close]` (`position: fixed; inset: 0; z-index: var(--z-scrim); background: var(--scrim); backdrop-filter: var(--blur-scrim);`) and `div#subscribe-dialog.dialog[role="dialog"][aria-modal="true"][aria-labelledby="dialog-title"][aria-describedby="dialog-desc"]` (`position: fixed; z-index: var(--z-dialog); left: 50%; top: 50%; transform: translate(-50%, -50%); width: var(--dialog-w); max-width: calc(100vw - 32px); padding: var(--space-8); background: var(--bg-base); border-radius: var(--radius-2xl); box-shadow: var(--shadow-dialog); display: flex; flex-direction: column; align-items: center; text-align: center;`). Below 640px: `top: auto; bottom: calc(16px + env(safe-area-inset-bottom)); transform: translateX(-50%);` (observed mobile placement).
- **Contents:**
  1. `button.dialog__close[data-close]` (spec) — `position: absolute; top: 12px; right: 12px; width: 28px; height: 28px; border-radius: var(--radius-full); background: var(--bg-sort); color: var(--neutral-500);` close icon 16×16; `aria-label` `dialog.close`.
  2. `div.dialog__mark` (`display: flex; justify-content: center; margin-bottom: var(--space-6);`): `span.circle.circle--dark` (96×96, `--black`, white spark glyph 64×64 centered, `margin-right: -16px`, `z-index: 1`) and `span.circle.circle--light` (96×96, `--white`, `box-shadow: 0 0 0 1px var(--neutral-200)` (spec), black letter `brand.initial` in 500 weight 40px centered).
  3. `h2#dialog-title.dialog__title` — Dialog H2 role, `--black`, `dialog.title`.
  4. `p#dialog-desc.dialog__body` — Dialog body role, `--black`, `margin-top: var(--space-2); width: 288px; max-width: 100%; text-wrap: balance;` `dialog.p1`.
  5. `p.dialog__body` — same, `margin-top: var(--space-4);` `dialog.p2`.
  6. `form.dialog__form[novalidate]` — `margin-top: var(--space-6); width: 100%; display: flex; align-items: center; gap: var(--space-2); border-bottom: 1px solid var(--line-form); padding-bottom: var(--space-2);` containing `label.sr-only[for="email"]` (`dialog.label`), `input#email[type="email"][name="email"][required][autocomplete="email"]` (`flex: 1; min-width: 0; border: 0; background: transparent; font: 13px/19.5px var(--font-sans); color: var(--black); padding: 4px 0;` placeholder `dialog.placeholder` in `--placeholder`), `button.dialog__submit[type="submit"]` (`border: 0; background: none; color: var(--black); font: 13px/19.5px var(--font-sans); padding: 4px 0;` `dialog.submit`; `:disabled { opacity: 0.3 }`).
  7. `p.dialog__status[role="status"]` — 13px `--neutral-500`, `margin-top: var(--space-2); min-height: 19.5px;` empty until submit.
- **Motion:** `dialog-fade` (opacity 0 → 1, 300ms `--ease-default`) on scrim and dialog together.
- **Responsive:** see Box.

### 6. Lightbox (`#lightbox`) (spec)

- **Purpose:** what a card click opens (the original's card button opens an unobserved preview; this spec defines a minimal one).
- **Box:** same scrim as the dialog; panel `div#lightbox.lightbox[role="dialog"][aria-modal="true"][aria-labelledby="lightbox-title"]` — `position: fixed; inset: 32px; z-index: var(--z-dialog); display: grid; grid-template-rows: minmax(0, 1fr) auto; background: var(--bg-base); border-radius: var(--radius-2xl); box-shadow: var(--shadow-dialog); padding: var(--space-6); gap: var(--space-4);` ≤ 640: `inset: 16px; padding: var(--space-4);`.
- **Contents:** `div.lightbox__stage` (`display: grid; place-items: center; min-height: 0;`) holding a clone of the card's `.art` inside `div.lightbox__art` (`height: 100%; max-height: 100%; aspect-ratio: <card ratio>; max-width: 100%; border-radius: var(--radius-lg); overflow: hidden; position: relative; background: var(--bg-plate);`); `div.lightbox__caption` (`border-top: 1px solid var(--neutral-200); padding-top: var(--space-4); display: flex; justify-content: space-between; gap: var(--space-4);`) with `h2#lightbox-title` (Lightbox title role, `--neutral-900`) + `p` creator (`--neutral-500`); `button.dialog__close[data-close]` top-right.
- **Motion:** `dialog-fade` 300ms.

### DOM skeleton

```html
<body>
  <a class="skip-link" href="#feed-grid"></a>
  <div class="shell">
    <aside class="sidebar" aria-label="Site">
      <div class="sidebar__brand">
        <a class="wordmark" href="#main"></a>
        <p class="status" aria-label=""><span class="status__dot"><span class="status__ping"></span><span class="status__core"></span></span><strong class="status__count"></strong><span class="status__label"></span></p>
      </div>
      <nav class="sidebar__nav" aria-label="Filters">
        <ul>
          <li><a class="nav-link is-current" href="#all" data-filter="all" aria-current="page"></a></li>
          <li><a class="nav-link" href="#x" data-filter="x"></a></li>
          <li><a class="nav-link" href="#websites" data-filter="website"></a></li>
          <li><a class="nav-link" href="#screens" data-filter="screens"></a></li>
          <li><a class="nav-link" href="#icons" data-filter="icon"></a></li>
          <li><a class="nav-link" href="#info"></a></li>
        </ul>
      </nav>
      <div class="sidebar__foot" id="info">
        <p class="sidebar__about"></p>
        <p class="sidebar__subscribe"><button class="link-button" type="button" data-open-dialog aria-haspopup="dialog" aria-controls="subscribe-dialog" aria-expanded="false"></button> …</p>
        <p class="sidebar__copy">© <span class="js-year"></span> …</p>
      </div>
    </aside>
    <main class="feed" id="main" aria-labelledby="feed-title">
      <h1 class="sr-only" id="feed-title"></h1>
      <div class="sortbar">
        <p class="sortbar__updated">… <time datetime=""></time></p>
        <div class="sort">
          <button class="sort__button" type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="sort-list"><span class="sort__label"></span><svg>…chevron…</svg></button>
          <ul class="sort__list" id="sort-list" role="listbox" aria-label="Sort" hidden>
            <li role="option" aria-selected="true" data-sort="recent" tabindex="-1"></li>
            <li role="option" aria-selected="false" data-sort="popular" tabindex="-1"></li>
            <li role="option" aria-selected="false" data-sort="shuffle" tabindex="-1"></li>
          </ul>
        </div>
      </div>
      <div class="feed-grid" id="feed-grid" tabindex="-1">
        <article class="card card--site" data-type="website" data-index="1" data-likes="" style="aspect-ratio:…;--c1:…">
          <button class="card__open" type="button" aria-label=""><span class="art art--site" aria-hidden="true"></span></button>
          <a class="pill pill--creator" href="#"><span class="pill__avatar"></span><span class="pill__name"></span></a>
          <a class="pill pill--icon" href="#" aria-label="View post (demo link)"><svg>…arrow…</svg></a>
        </article>
        <!-- ×24, types per the card table -->
      </div>
    </main>
  </div>
  <div class="dialog-root" id="subscribe-root" hidden>
    <div class="scrim" data-close></div>
    <div class="dialog" id="subscribe-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-desc">
      <button class="dialog__close" type="button" data-close aria-label=""><svg>…close…</svg></button>
      <div class="dialog__mark"><span class="circle circle--dark"><svg>…spark…</svg></span><span class="circle circle--light"></span></div>
      <h2 class="dialog__title" id="dialog-title"></h2>
      <p class="dialog__body" id="dialog-desc"></p>
      <p class="dialog__body"></p>
      <form class="dialog__form" novalidate><label class="sr-only" for="email"></label><input id="email" type="email" required><button class="dialog__submit" type="submit"></button></form>
      <p class="dialog__status" role="status"></p>
    </div>
  </div>
  <div class="dialog-root" id="lightbox-root" hidden>
    <div class="scrim" data-close></div>
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <button class="dialog__close" type="button" data-close aria-label=""></button>
      <div class="lightbox__stage"><div class="lightbox__art"></div></div>
      <div class="lightbox__caption"><h2 id="lightbox-title"></h2><p class="lightbox__creator"></p></div>
    </div>
  </div>
  <script src="../../js/godly/script.js"></script>
</body>
```

---

## Components

### Nav link (`.nav-link`)

- **Anatomy:** `a.nav-link` inside `li`; 13px/19.5px, `--neutral-500`, `text-decoration: none`, `display: inline-block`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--neutral-500` `#737373` | none | none | `color var(--dur-fast) var(--ease-default)` |
| Hover (`@media (hover: hover)` only) | none | `--black` | none | none | 150ms |
| Focus-visible | none | `--black` | `outline: 2px solid var(--black); outline-offset: 2px; border-radius: 2px` | none | — |
| Active / pressed | none | `--black` | none | none | — |
| Current (`aria-current="page"`, `.is-current`) | none | `--black` | none | none | — |

### Link button (`.link-button`, sidebar "Subscribe")

- **Anatomy:** `button.link-button` reset to inline text: `border: 0; background: none; padding: 0; font: inherit; color: var(--neutral-500); text-decoration: underline; text-underline-offset: 2px; cursor: pointer;`

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--neutral-500`, underlined | none | none | `color 150ms` |
| Hover (`hover: hover`) | none | `--black`, `text-decoration: none` | none | none | 150ms |
| Focus-visible | none | `--black` | `outline: 2px solid var(--black); outline-offset: 2px` | none | — |
| Active / pressed | none | `--black` | none | none | — |
| Expanded (`aria-expanded="true"`) | none | `--black`, no underline | none | none | — |

### Status line (`.status`)

- **Anatomy:** see Page Blueprint §1. Ping ring keyframe `ping` scales the ring to 2× and fades it; the core dot is static.
- **Markup:**

```html
<p class="status" aria-label="47 people browsing now">
  <span class="status__dot" aria-hidden="true"><span class="status__ping"></span><span class="status__core"></span></span>
  <strong class="status__count">47</strong>
  <span class="status__label">online</span>
</p>
```

- **States:** none interactive. Reduced motion: ping hidden (`display: none`), core dot remains.

### Sort button (`.sort__button`) and listbox

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-sort` `rgba(0,0,0,0.02)` | `--black`, chevron `--neutral-400` | `--shadow-sort` (inset bevel) | none | `background-color 150ms var(--ease-default)` |
| Hover (`hover: hover`) | `--bg-sort-hover` `rgba(0,0,0,0.06)` | `--black` | same | none | 150ms |
| Focus-visible | `--bg-sort` | `--black` | `--shadow-sort` + `outline: 2px solid var(--black); outline-offset: 2px` | none | — |
| Active / pressed | `--bg-sort-hover` | `--black` | same | `scale(0.98)` (spec) | 100ms |
| Open (`aria-expanded="true"`) | `--bg-sort-hover` (observed `data-[popup-open]`) | `--black`, chevron `--black` | same | none | — |

Option (`li[role="option"]`) states: default transparent / `--neutral-900`; active-descendant or hover → background `--neutral-100`; selected → check icon visible (16×16, `--black`) and weight 500. The popup appears with opacity 0 → 1 and `translateY(-4px) → 0` over 150ms `--ease-out` (spec).

### Card (`article.card`)

- **Anatomy:** plate + `button.card__open` (full-bleed, holds `.art`) + `::after` scrim + creator pill + arrow button + optional badge. See Page Blueprint §4.
- **Sizes:** width = column width; height from `aspect-ratio`; radius `--radius-card` 6px.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-plate` + art | — | none | none | — |
| Hover (`hover: hover`) | unchanged (observed: no hover styling) | — | none | none | — |
| Focus-visible (on `.card__open`) | unchanged | — | `.card:has(.card__open:focus-visible) { outline: 2px solid var(--black); outline-offset: 2px; }`; fallback: `.card__open:focus-visible { box-shadow: inset 0 0 0 2px var(--black), inset 0 0 0 4px var(--white); }` | none | — |
| Active / pressed | unchanged | — | none | none | — |
| Filtered out | `hidden` attribute (not rendered) | — | — | — | grid fade (Behavior) |

Cursor on `.card__open`: `zoom-in` (observed `cursor-zoom-in`).

### Pill (`.pill`) — creator pill, arrow button, badges

- **Base:** `display: inline-flex; align-items: center; height: var(--pill-h); min-width: var(--pill-h); border-radius: var(--radius-full); background: var(--pill-bg); box-shadow: var(--shadow-pill); backdrop-filter: saturate(1.5) blur(6px); -webkit-backdrop-filter: saturate(1.5) blur(6px); color: var(--white); font: 400 13px/1 var(--font-sans); text-decoration: none; text-shadow: 0 1px 1px rgba(0, 0, 0, 0.25); z-index: var(--z-card-overlay); position: absolute;` (blur 6px and the text shadow are spec additions for legibility; observed only `saturate-150`).
- **Creator pill (`.pill--creator`):** `gap: var(--space-1-5); padding: 0 var(--space-2) 0 0;` avatar `span.pill__avatar` 22×22 circle (`flex: none; border-radius: 50%; background: conic-gradient(from 180deg, hsl(var(--h) 65% 62%), hsl(calc(var(--h) + 70) 70% 42%), hsl(var(--h) 65% 62%));`), name `span.pill__name` (`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`). Without avatar (`.pill--noavatar`): `padding: 0 var(--space-2);`.
- **Arrow button (`.pill--icon`):** `width: var(--pill-btn); height: var(--pill-btn); justify-content: center; padding: 0;` arrow SVG 16×16.
- **Slides badge (`.badge--slides`):** same base, 24×24, centered digit, `font-weight: 500; font-size: var(--fs-badge); font-variant-numeric: tabular-nums; pointer-events: none;`.
- **Rating badge (`.badge--rating`):** same base, `height: 22px; padding: 0 var(--space-2); gap: 4px;` star 12×12 `--white`, score 12px 500, count 12px 400 `opacity: 0.8`; `pointer-events: none`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--pill-bg` | `--white` | `--shadow-pill` | none | — |
| Hover (`hover: hover`, links only) | `rgba(40, 40, 40, 0.7)` (spec; observed: no hover change) | `--white` | same | none | `background-color 150ms` |
| Focus-visible | `--pill-bg` | `--white` | `outline: 2px solid var(--white); outline-offset: 2px; box-shadow: var(--shadow-pill), 0 0 0 4px var(--black)` | none | — |
| Active / pressed | `rgba(20, 20, 20, 0.75)` | `--white` | same | `scale(0.96)` | 100ms |
| Disabled / current | — | — | — | — | badges are non-interactive |

### App icon tile (`.art--icon`)

- **Anatomy:** square plate (`--bg-plate`) → `i.ico` (absolute; `left: 28%; top: 28%; width: 44%; height: 44%; filter: var(--shadow-icon);`) → `b.ico__face` (`position: absolute; inset: 0; border-radius: var(--radius-icon); clip-path: inset(0 round 22.5%); background: linear-gradient(145deg, var(--c1) 0%, var(--c2) 100%);`) → glyph via `b.ico__face::before` (centered circle `left: 27%; top: 27%; width: 46%; height: 46%; border-radius: 50%; background: var(--c3);`) and `::after` (`left: 56%; top: 22%; width: 18%; height: 18%; border-radius: 50%; background: var(--c1); box-shadow: 0 0 0 3px var(--c3);`).
- The drop shadow sits on the wrapper because a `clip-path` on the same element would clip its own `drop-shadow` (the observed markup put both on the `<img>`; the build separates them so the shadow shows).

### Dialog (`.dialog`)

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Closed | — | — | — | — | root `hidden` |
| Opening (`.is-open` added next frame) | `--bg-base` | `--black` | `--shadow-dialog` | none | `opacity 0 → 1` 300ms `--ease-default` (dialog + scrim) |
| Closing | same | same | same | none | `opacity 1 → 0` 300ms, then `hidden` |
| Submit disabled (empty input) | — | submit `opacity: 0.3` | — | — | 150ms |
| Submitted | — | input `opacity: 0.6` + disabled; status line shows `dialog.success` | — | — | — |

Submit button and close button states: default `--black` / `--neutral-500`; hover (`hover: hover`) `opacity: 0.6` / `--black`; focus-visible `outline: 2px solid var(--black); outline-offset: 2px`; active `opacity: 0.4`.

### Lightbox (`.lightbox`) (spec)

Same states as the dialog. The art inside is a `cloneNode(true)` of the clicked card's `.art` plus the card's inline custom properties (`--c1…--c4`) copied onto `.lightbox__art`.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Vite (bundler) | not pinned | `__vite__mapDeps` in `index-CmzO1DfM.js` | hashed chunks (`app-CpizTGcq.css`, `_app-DttUZrIP.js`) |
| React | 19.x | `react.activity`, `react.transitional` symbols in `composite-CQITlhV_.js`; `jsx-runtime-DVpe7PXp.js` | new JSX runtime |
| React Router 7 (framework mode) | not pinned | `useLoaderData`, `useNavigate`, `useParams` in route bundles | Remix-derived routing |
| Base UI (`@base-ui-components/react`) | not pinned | `data-base-ui-portal`, `data-base-ui-inert`, `data-base-ui-focus-guard` attributes | Dialog, Menu/Select primitives |
| Tailwind CSS | v4 | `@property` tokens, `color-mix(in oklab, …)`, `oklch()`, `rounded-full: 3.40282e38px` | 32KB CSS bundle |
| Framer Motion | not pinned | `framer-motion` strings in `composite-CQITlhV_.js` | no call sites on the homepage |
| Cloudflare Web Analytics | beacon 2024.11.0 | `static.cloudflareinsights.com/beacon.min.js` + `data-cf-beacon` | RUM |
| visitors.now | not pinned | `cdn.visitors.now/v.js` returning `{"count":47}` | live counter in the sidebar |
| @vitejs/plugin-react | inferred | auto-injected JSX runtime | — |

Not present: GSAP, Lottie, Three.js/WebGL, Lenis/Locomotive, a video player library (HTML5 `<video>` only), Web Animations API calls.

**Build allowances:** none. The sample MUST be vanilla HTML/CSS/JS with no CDN scripts (no React, no Tailwind CDN, no Base UI, no analytics, no visitors.now). Only the Google Fonts stylesheet is external. If the font fails, the system stack renders (the original's own behavior).

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `ping` | `playwright/css/app-CpizTGcq__89cee7dd.css:1196` (Tailwind built-in) | 1s, infinite | `cubic-bezier(0, 0, 0.2, 1)` | always, on `.status__ping` |
| `pulse` | same file `:1201` (Tailwind built-in) | 2s, infinite | `cubic-bezier(0.4, 0, 0.6, 1)` | declared; not used on the homepage; the build does not use it |
| `art-drift-a` | build (spec) | `--dur-art` 9s, infinite alternate | `ease-in-out` | `.card--video.is-playing` blob A (stands in for the autoplaying video loops) |
| `art-drift-b` | build (spec) | 11s, infinite alternate | `ease-in-out` | blob B |
| `menu-in` | build (spec) | 150ms | `--ease-out` | sort listbox open |

```css
@keyframes ping {
  75%, 100% { transform: scale(2); opacity: 0; }
}

@keyframes pulse { /* declared by the original; not used by the build */
  50% { opacity: 0.5; }
}

@keyframes art-drift-a { /* (spec) */
  0%   { transform: translate(0, 0) scale(1); }
  100% { transform: translate(18%, 12%) scale(1.15); }
}

@keyframes art-drift-b { /* (spec) */
  0%   { transform: translate(0, 0) scale(1.1); }
  100% { transform: translate(-16%, -10%) scale(0.95); }
}

@keyframes menu-in { /* (spec) */
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

Video-art blobs run paused by default: `.card--video .art i { animation-play-state: paused; }` and `.card--video.is-playing .art i { animation-play-state: running; }`.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| Base UI Dialog (observed) → class toggle (build) | `dialog-fade` | open / close | `data-[starting-style]:opacity-0` / `data-[ending-style]:opacity-0` + `transition-opacity` 300ms |
| CSS `transition-opacity` on the grid wrapper (observed) → JS class (build) | `grid-swap` | filter or sort change | 300ms out, 500ms in |
| `<video autoplay loop>` (observed) → CSS keyframes (build) | `art-drift` | card enters viewport | IntersectionObserver toggles `.is-playing` |
| visitors.now (observed) → `setInterval` (build) | `count-tick` | every 4000ms | number changes, no tween |

**`dialog-fade` steps:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `.dialog-root` | `hidden` removed | — | — |
| 16 (next frame) | 300 | `.dialog-root .scrim` | `opacity 0 → 1` | `--ease-default` | — |
| 16 | 300 | `.dialog`, `.lightbox` | `opacity 0 → 1` | `--ease-default` | — |
| close: 0 | 300 | both | `opacity 1 → 0` | `--ease-default` | — |
| close: 300 | 0 | `.dialog-root` | `hidden` set | — | — |

**`grid-swap` steps:**

| Start (ms) | Duration (ms) | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- |
| 0 | 300 | `.feed-grid` | `opacity 1 → 0` (class `.is-swapping`, `transition-duration: 300ms`) | `--ease-default` | — |
| 300 | 0 | `.card` | set/clear `hidden` or re-append in new order | — | — |
| 300 | 500 | `.feed-grid` | `opacity 0 → 1` (class removed, `transition-duration: 500ms`) | `--ease-default` | — |

### Page transitions

None observed (route changes are full navigations; the grid fade is the only transition). The sample is one page; filters are in-page and use `grid-swap`.

---

## Behavior & State

### Boot

- **Elements:** `html`, `.js-year`.
- **State:** `reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches`; `html.js` added first.
- **Pseudo-code:** add `js` class; fill year; init status ticker, filters (read `location.hash`), sort, dialogs, lightbox, video observer, demo-link guard; open the subscribe dialog if first visit.
- **Edge cases:** wrap each init in `try { … } catch (e) {}` so one failure never blanks the page. Without JS the grid shows all 24 cards, the dialog never opens, and the subscribe button does nothing (acceptable).

### Live status ticker

- **Elements:** `.status`, `.status__count`.
- **State:** `count = 47` (observed snapshot value), bounds 38–61 (spec).
- **Events:** `setInterval(tick, 4000)`.
- **Pseudo-code:** `count = clamp(count + randInt(-2, 2), 38, 61)`; `countEl.textContent = count`; `status.setAttribute('aria-label', count + ' people browsing now')`.
- **Edge cases:** pause the interval when `document.hidden`; no animation on the number.

### Filters

- **Elements:** `.nav-link[data-filter]`, `.card[data-type]`, `.feed-grid`.
- **State:** `filter = 'all'`; map hash → filter: `#all` → all, `#x` → x, `#websites` → website, `#screens` → screens, `#icons` → icon.
- **Events:** click on a filter link → `preventDefault()` → `setFilter(f, true)`; `hashchange` → `setFilter(fromHash, false)`.
- **Pseudo-code:**
  1. If `f === filter` return.
  2. Update `aria-current="page"` + `.is-current` on the clicked link; remove from the others.
  3. `history.replaceState(null, '', '#' + hashFor(f))`.
  4. `swap(() => cards.forEach(c => c.hidden = !(f === 'all' || c.dataset.type === f)))`.
  5. `swap(fn)`: add `.is-swapping` (300ms); after 300ms run `fn()`; remove `.is-swapping`; reduced motion → run `fn()` immediately with no class.
- **Edge cases:** "Info" has no `data-filter`: it is an ordinary anchor to `#info` (scrolls to the sidebar foot on mobile; harmless on desktop). Focus stays on the clicked link.

### Sort listbox

- **Elements:** `.sort__button`, `#sort-list`, `[role=option]`.
- **State:** `open = false`, `activeIndex = 0`, `sortKey = 'recent'`.
- **Events:**
  - button click / Enter / Space / ArrowDown → open; ArrowUp on the button → open with the last option active.
  - while open: ArrowDown/ArrowUp move `activeIndex` (wraps), Home/End jump, Enter/Space select, Escape closes (focus stays on button), Tab closes.
  - click on an option → select; click outside → close.
- **Pseudo-code:** open: `list.hidden = false`; `aria-expanded="true"`; give each option an id `sort-opt-N`; set `button.setAttribute('aria-activedescendant', id)`; add `.is-active` to the active option. select(key): set `aria-selected`, update `.sort__label`, close, then `swap(() => reorder(key))`. `reorder('recent')`: sort cards by `data-index` asc; `'popular'`: by `data-likes` desc; `'shuffle'`: Fisher–Yates; append each card back into `.feed-grid` in the new order.
- **Edge cases:** reduced motion → no `menu-in`. Re-applying the active filter is unnecessary (hidden cards keep `hidden`).

### Subscribe dialog

- **Elements:** `#subscribe-root`, `#subscribe-dialog`, `[data-open-dialog]`, `[data-close]`, `#email`, `.dialog__submit`, `.dialog__status`.
- **State:** `lastFocus`, `isOpen`, `localStorage['godly-dialog-seen']`.
- **Events:**
  - load → if the key is absent, `setTimeout(open, 600)` (spec; observed: the dialog is open on first paint).
  - `[data-open-dialog]` click → open.
  - `[data-close]` click, Escape → close.
  - Tab/Shift+Tab → trap focus inside the dialog.
  - input `input` event → `submit.disabled = !input.value.trim()`.
  - form `submit` → `preventDefault()`; if `!input.checkValidity()` → status `dialog.error`, focus input; else status `dialog.success`, `input.disabled = submit.disabled = true`, write the key. No network request.
- **Pseudo-code (open):** `lastFocus = document.activeElement`; `root.hidden = false`; `html.classList.add('is-locked')` (`overflow: hidden`, observed `body overflow: hidden`); `requestAnimationFrame(() => root.classList.add('is-open'))`; set `aria-expanded="true"` on the trigger; focus `#email`. Mark the main content inert: `document.querySelector('.shell').inert = true` (observed `data-base-ui-inert` on the background).
- **Pseudo-code (close):** remove `.is-open`; after 300ms `root.hidden = true`; `.shell.inert = false`; remove `is-locked`; trigger `aria-expanded="false"`; write the key; `lastFocus.focus()` (if the dialog opened automatically, focus `.wordmark`).
- **Edge cases:** storage blocked → dialog opens once per page load. Reduced motion → no fade (opacity switches instantly).

### Lightbox

- **Elements:** `.card__open`, `#lightbox-root`.
- **Pseudo-code:** on click: read the card's `aria-label` title, creator name, inline `style` custom properties and `aspect-ratio`; empty `.lightbox__art`; append `card.querySelector('.art').cloneNode(true)`; copy the `--c1…--c4` and `aspect-ratio` values; fill caption; open with the same open/close/trap logic as the dialog (focus the close button). Video art inside the lightbox always runs unless reduced motion.
- **Edge cases:** Escape closes; focus returns to the card button.

### Video-art playback

- **Elements:** `.card--video`.
- **Pseudo-code:** `IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-playing', e.isIntersecting)), { threshold: 0.25 })` (mirrors `preload="none"` + autoplay-when-visible). Reduced motion → never add `.is-playing`.

### Demo-link guard

- **Elements:** `.pill--creator`, `.pill--icon` (all `href="#"`).
- **Pseudo-code:** delegate `click` on `.feed-grid`; if the target is inside `a.pill`, `preventDefault()` (keeps the page from jumping to top). The links stay focusable and announce "(demo link)".

---

## Assets

### 3D models

N/A — none in the dump (`models/` empty).

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| System UI stack | OS | OS | `ui-sans-serif, system-ui, sans-serif` + emoji fonts | no (no `@font-face`, `fonts/` empty) |

### Images

All gallery media is served from `https://cdn.recent.design/…`; the dump holds 29 sample files (3.6MB).

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `playwright/images/0__8c7b45bb.jpg` | JPEG | 1440 × 2012 | 430KB | `…/items/<slug>/desktop/card/{360,720,1440}.jpg` | website screenshot card (srcset 360/720/1440) |
| `playwright/images/0__f4d0c0ea.png` | PNG | 2400 × 1350 | 126KB | `…/items/<slug>/0.png` | landscape post image |
| `playwright/images/shot-01__8e553d67.jpg` | JPEG | 1284 × 2778 | 569KB | `…/apps/<slug>/shot-01.jpg` | App Store portrait screenshot |
| `playwright/images/shot-01__4989d47e.jpg` | JPEG | 1242 × 2688 | 593KB | `…/apps/<slug>/shot-01.jpg` | App Store portrait screenshot |
| `playwright/images/shot-01__bdabfc91.jpg` | JPEG | 1284 × 2778 | 199KB | `…/apps/<slug>/shot-01.jpg` | App Store portrait screenshot |
| `playwright/images/icon__595ad133.jpg`, `icon__075f570f.png`, `icon__a895d70c.jpg` (+ dupes) | JPEG/PNG | 1:1 | 16–443KB | `…/apps/<slug>/icon.{jpg,png}` | app icons (squircle tiles) |
| `playwright/images/1__*.jpg` (6) | JPEG | 16:9 posters | 16–115KB | `…/items/<slug>/1.jpg` | video posters |
| `playwright/images/avatar__b928e955.jpg` | JPEG | 22 × 22 | 7KB | `…/creators/<uuid>/avatar.jpg` | creator avatar |
| `playwright/images/icon__*.jpg` (15) | JPEG | 22 × 22 | ~6KB each | `…/entities/<uuid>/icon.jpg` | creator entity avatars |

Observed aspect ratios the build reuses: 1440 / 2012 (websites), 16 / 9 (videos and 2400 × 1350 posts), 1284 / 2778 (App Store screenshots), 1 / 1 (icons). The 0.462 / 1 ratio v1 mentions is 1284 / 2778.

### SVGs & icons

Five inline SVGs (no files): brand mark (`0 0 32 32`), rebrand flash glyph (`0 0 64 64`), sort double chevron (`61 5 12 14`, stroke 1.25), arrow up-right (`0 0 16 16`, stroke 1), filled star (`0 0 24 24`). `/favicon.svg` is referenced but not in the dump.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/media/0__d3887a0f.mp4` | MP4, 8KB | silent loop, `autoplay loop playsinline preload="none"` with poster |
| `playwright/media/0__a28bba80.mp4` | MP4, 8KB | silent loop |
| `playwright/media/0__dd9c3bce.mp4` | MP4, 15KB | silent loop |
| `playwright/media/0__c1db234d.mp4` | MP4, 12KB | silent loop |
| `playwright/media/0__4e08edf1.mp4` | MP4, 21KB | silent loop |
| `playwright/media/0__96643233.mp4` | MP4, 32KB | silent loop |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Website screenshot (1440 × 2012) | `.art--site` with 8 `<i>` blocks | see "Art recipes → site" |
| Video loop (16:9) | `.art--video` with 3 `<i>` layers + keyframes | see "Art recipes → video" |
| App icon (1:1) | `.art--icon` squircle | see Components → App icon tile |
| App Store screenshot (1284 × 2778) | `.art--phone` with 6 `<i>` blocks | see "Art recipes → phone" |
| Landscape post image (2400 × 1350) | `.art--poster` inline SVG type specimen | see "Art recipes → poster" |
| UI post image (4:5) | `.art--ui` with 7 `<i>` blocks | see "Art recipes → ui" |
| Creator avatar (22 × 22) | `.pill__avatar` conic gradient | `conic-gradient(from 180deg, hsl(var(--h) 65% 62%), hsl(calc(var(--h) + 70) 70% 42%), hsl(var(--h) 65% 62%))`; `--h` per card from the table |
| Brand mark (sidebar) | text wordmark | `brand.wordmark`, 13px 500 `#000000` |
| Brand mark (dialog white circle) | letter | `brand.initial`, 40px 500 `#000000`, centered |
| Rebrand flash glyph | spark SVG | Iconography → Spark glyph |
| Favicon | data URI | `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23000000'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23FFFFFF'/%3E%3C/svg%3E` |

**Art recipes.** Every `.art` is `position: absolute; inset: 0; overflow: hidden; background: var(--c1);` and every child `i` is `position: absolute; display: block;` with the box below (percent of the art box).

`site` (8 children, base `--c1`):

| # | left | top | width | height | background | extra |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 7% | 3% | 16% | 1.2% | `var(--c3)` | logo bar |
| 2 | 63% | 3% | 30% | 1.2% | `var(--c3)` | `opacity: 0.5` (nav) |
| 3 | 7% | 10% | 78% | 3.6% | `var(--c3)` | headline line 1 |
| 4 | 7% | 15.5% | 54% | 3.6% | `var(--c3)` | headline line 2 |
| 5 | 7% | 24% | 86% | 30% | `linear-gradient(135deg, var(--c2) 0%, var(--c4) 100%)` | `border-radius: 4px` (hero image) |
| 6 | 7% | 58% | 41.5% | 20% | `var(--c2)` | `border-radius: 3px` |
| 7 | 51.5% | 58% | 41.5% | 20% | `var(--c4)` | `border-radius: 3px` |
| 8 | 7% | 84% | 60% | 1% | `var(--c3)` | `opacity: 0.4` (footer line) |

`video` (3 children, base `--c1`):

| # | left | top | width | height | background | extra |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | -10% | -20% | 70% | 120% | `radial-gradient(circle at 50% 50%, var(--c2) 0%, rgba(0, 0, 0, 0) 65%)` | `animation: art-drift-a var(--dur-art) ease-in-out infinite alternate` |
| 2 | 45% | 10% | 65% | 110% | `radial-gradient(circle at 50% 50%, var(--c3) 0%, rgba(0, 0, 0, 0) 62%)` | `animation: art-drift-b 11s ease-in-out infinite alternate` |
| 3 | 0 | 0 | 100% | 100% | `repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0 1px, rgba(0, 0, 0, 0) 1px 8.333%)` | 12 hairline columns, static |

`phone` (6 children, base `--c1`):

| # | left | top | width | height | background | extra |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 10% | 5% | 80% | 2.6% | `var(--c3)` | caption line 1, `border-radius: 2px` |
| 2 | 20% | 9% | 60% | 2.6% | `var(--c3)` | caption line 2, `opacity: 0.6` |
| 3 | 12% | 15% | 76% | 80% | `var(--c3)` | device body, `border-radius: 9% / 4.2%` |
| 4 | 15% | 16.6% | 70% | 76.8% | `linear-gradient(180deg, var(--c2) 0%, var(--c1) 100%)` | screen, `border-radius: 7.5% / 3.5%` |
| 5 | 21% | 45% | 58% | 14% | `var(--c1)` | in-screen card, `border-radius: 6% / 2.8%; opacity: 0.92` |
| 6 | 21% | 84% | 58% | 4.5% | `var(--c3)` | in-screen button, `border-radius: 9999px` |

`ui` (7 children, base `--c1`):

| # | left | top | width | height | background | extra |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 12% | 16% | 76% | 68% | `var(--c2)` | panel, `border-radius: 8%; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08)` |
| 2 | 20% | 26% | 60% | 6% | `var(--c1)` | input, `border-radius: 9999px` |
| 3 | 20% | 38% | 44% | 4% | `var(--c3)` | `opacity: 0.8; border-radius: 2px` |
| 4 | 20% | 46% | 52% | 4% | `var(--c3)` | `opacity: 0.35; border-radius: 2px` |
| 5 | 20% | 54% | 36% | 4% | `var(--c3)` | `opacity: 0.35; border-radius: 2px` |
| 6 | 20% | 68% | 28% | 8% | `var(--c4)` | button, `border-radius: 9999px` |
| 7 | 66% | 68% | 14% | 8% | `var(--c4)` | toggle, `opacity: 0.25; border-radius: 9999px` |

`poster` (one inline SVG filling the art):

```html
<svg class="art-svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <rect class="p-bg" width="160" height="90"/>
  <circle class="p-dot" cx="128" cy="26" r="14"/>
  <text class="p-type" x="10" y="70">Aa</text>
  <rect class="p-rule" x="10" y="78" width="64" height="1.5"/>
</svg>
```

```css
.art-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.p-bg { fill: var(--c1); }
.p-dot { fill: var(--c3); }
.p-type { fill: var(--c2); font-family: var(--font-sans); font-weight: 500; font-size: 58px; letter-spacing: -0.04em; }
.p-rule { fill: var(--c2); opacity: 0.5; }
```

The `<text>` content comes from the card table's Glyph column.

**Card table** (DOM order = "recent" order; all names fictional; `data-index` = #):

| # | Class / `data-type` | aspect-ratio | Title (`aria-label` prefix) | Creator (pill) | `--h` | `--c1` | `--c2` | `--c3` | `--c4` | Badge | Glyph | `data-likes` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `card--site` / website | 1440 / 2012 | Halden Studio | Halden | 150 | `#F4EFE6` | `#1F3D2B` | `#111111` | `#C9A86A` | — | — | 128 |
| 2 | `card--video` / x | 16 / 9 | Liquid Grid | Noor Haddad | 250 | `#0B0B12` | `#5B5BFF` | `#FF7AD9` | `#0B0B12` | — | — | 342 |
| 3 | `card--icon` / icon | 1 / 1 | Tidy | Tidy Labs | 30 | `#FFB547` | `#FF6A3D` | `#FFFFFF` | `#FF6A3D` | rating 4.8 (3.2K) | — | 96 |
| 4 | `card--phone` / screens | 1284 / 2778 | Pocket Ledger | Ledgerly | 220 | `#E9F0FF` | `#2F5BFF` | `#0B1B3F` | `#2F5BFF` | slides 5 | — | 210 |
| 5 | `card--poster` / x | 16 / 9 | Variable Specimen | Ines Varga | 0 | `#111111` | `#F5F5F5` | `#FF5B2E` | `#111111` | — | Aa | 415 |
| 6 | `card--site` / website | 1440 / 2012 | Northlight | Northlight | 15 | `#0E0E0E` | `#FF5B2E` | `#FFFFFF` | `#3A3A3A` | — | — | 187 |
| 7 | `card--icon` / icon | 1 / 1 | Moss | Moss Co. | 120 | `#2F6B45` | `#9BD67A` | `#FFFFFF` | `#2F6B45` | rating 4.6 (980) | — | 64 |
| 8 | `card--video` / x | 16 / 9 | Paper Fold | Kai Mendes | 10 | `#F2E8DA` | `#E0533A` | `#2B2B2B` | `#F2E8DA` | — | — | 233 |
| 9 | `card--ui` / x | 4 / 5 | Command Palette | Sam Okafor | 265 | `#EDEDED` | `#FFFFFF` | `#171717` | `#7C5CFF` | — | — | 301 |
| 10 | `card--phone` / screens | 1284 / 2778 | Sleep Notes | Lull | 245 | `#14132B` | `#6E5BFF` | `#F5F5F5` | `#6E5BFF` | slides 6 | — | 152 |
| 11 | `card--site` / website | 1440 / 2012 | Kiln and Co. | Kiln | 25 | `#EADBC8` | `#8A4B2A` | `#2A1A12` | `#D9B48F` | — | — | 119 |
| 12 | `card--poster` / x | 16 / 9 | Gradient Study | Ola Brandt | 280 | `#FF9A62` | `#FFFFFF` | `#6A5CFF` | `#FF9A62` | — | Rg | 276 |
| 13 | `card--icon` / icon | 1 / 1 | Orbit | Orbit Apps | 50 | `#101010` | `#3D3D3D` | `#FFD23F` | `#101010` | rating 4.9 (21K) | — | 388 |
| 14 | `card--video` / x | 16 / 9 | Card Flip | Leon Petit | 160 | `#0D1F1A` | `#34D399` | `#F5F5F5` | `#0D1F1A` | — | — | 199 |
| 15 | `card--phone` / screens | 1284 / 2778 | Trailhead | Trailhead | 140 | `#F3F7F1` | `#2E7D4F` | `#18221B` | `#2E7D4F` | slides 4 | — | 88 |
| 16 | `card--ui` / x | 4 / 5 | Pricing Table | Rhea Kapoor | 200 | `#F7F7F7` | `#FFFFFF` | `#171717` | `#0A84FF` | — | — | 167 |
| 17 | `card--site` / website | 1440 / 2012 | Lumen Archive | Lumen | 0 | `#FFFFFF` | `#000000` | `#000000` | `#E5E5E5` | — | — | 254 |
| 18 | `card--icon` / icon | 1 / 1 | Drift | Drift Studio | 205 | `#5AC8FA` | `#0A84FF` | `#FFFFFF` | `#0A84FF` | rating 4.5 (640) | — | 73 |
| 19 | `card--video` / x | 16 / 9 | Type in Motion | Mira Solis | 5 | `#F5F5F5` | `#171717` | `#FF3B30` | `#F5F5F5` | — | — | 359 |
| 20 | `card--poster` / x | 16 / 9 | Chart Kit | Tomas Reyes | 195 | `#0F172A` | `#38BDF8` | `#F472B6` | `#0F172A` | — | 42% | 141 |
| 21 | `card--phone` / screens | 1284 / 2778 | Recipe Box | Pantry | 35 | `#FFF4E5` | `#FF8A00` | `#3B2200` | `#FF8A00` | slides 5 | — | 102 |
| 22 | `card--site` / website | 1440 / 2012 | Field Office | Field Office | 95 | `#DDE3D5` | `#34452E` | `#101410` | `#F2F2F2` | — | — | 176 |
| 23 | `card--ui` / x | 4 / 5 | Toggle Set | Yuki Arai | 135 | `#E8E8E8` | `#FFFFFF` | `#171717` | `#34C759` | — | — | 222 |
| 24 | `card--icon` / icon | 1 / 1 | Hue | Hue Tools | 345 | `#FF2D55` | `#FF9500` | `#FFFFFF` | `#FF9500` | rating 4.7 (5.4K) | — | 131 |

Card `aria-label` = `<Title> — open preview`. Every card has the creator pill (with avatar) and the arrow button. Icon-tile art uses `--c1`/`--c2` for the squircle gradient and `--c3` for the glyph, on the `--bg-plate` square.

The build MUST NOT hotlink or copy any asset from the original site (no `cdn.recent.design` URLs, no MP4s, no avatars, no brand mark).

---

## Motion & Interaction

### Principles

- UI motion is sparing: only the status ping, dialog fades, the grid swap and the stand-in video art move.
- Default easing `--ease-default` `cubic-bezier(0.4, 0, 0.2, 1)` at `--dur-fast` 150ms for color/background; `--dur-dialog` 300ms for dialogs; `--dur-grid` 500ms for the grid fade-in; `--ease-out` for the ping.
- Hover effects exist only inside `@media (hover: hover)` (observed `[@media(hover:hover)]:hover:` utilities).
- No hover lift, scale or shadow on cards.

### Specific behaviors

- **Nav link hover:** `#737373 → #000000`, 150ms.
- **Subscribe link hover:** color to black and underline removed, 150ms.
- **Sort button hover/open:** background `rgba(0,0,0,0.02) → rgba(0,0,0,0.06)`, 150ms.
- **Card click:** opens the lightbox (spec); cursor `zoom-in`.
- **Pill hover:** darkens slightly (spec), 150ms.
- **Status dot:** ring scales 1 → 2 and fades 0.75 → 0 over 1s, forever.
- **Dialog:** opacity fade 300ms with the scrim; body scroll locked.
- **Filter/sort:** grid fades out 300ms, content swaps, fades in 500ms.
- **Video cards:** two color blobs drift slowly while on screen.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .status__ping { display: none; }
  .card--video .art i { animation: none !important; }
}
```

JS: `swap()` runs synchronously without the fade; the video observer is not created; dialogs open/close without waiting 300ms. The original had no reduced-motion handling (its videos and ping always ran); the build fixes that.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile (default) | none (< 640px) | 16px | 2 | sidebar is a 2-col block above the feed; dialog pinned to the bottom |
| sm | `@media (min-width: 640px)` | 16px | 2 | dialog centered vertically |
| md | `@media (min-width: 768px)` | 16px | 3 | — |
| lg | `@media (min-width: 1024px)` | 16px + 32px shell gap | 4 | shell becomes a row; sidebar 220px sticky full-height rail |
| xl | `@media (min-width: 1280px)` | same | 5 | — |
| 2xl | `@media (min-width: 1536px)` | same | 6 | — |
| 3xl | `@media (min-width: 1728px)` | same | 7 | — |
| 4xl | `@media (min-width: 1920px)` | same | 8 | — |
| 5xl | `@media (min-width: 2560px)` | same | 9 | — |
| Hover-capable | `@media (hover: hover)` | — | — | all hover styles live here |

Per section:

- **Sidebar:** < 1024 → grid (brand | nav) over (foot spanning both); not sticky. ≥ 1024 → sticky column, foot pinned to the bottom with `margin-top: auto`.
- **Sort bar:** same at all widths; sticky at `top: 0` (on mobile it sticks once the sidebar block has scrolled away).
- **Grid:** column count table; pills never wrap (names ellipsize).
- **Dialog:** < 640 → bottom sheet position (`bottom: calc(16px + env(safe-area-inset-bottom))`), width `calc(100vw - 32px)`; ≥ 640 → centered.
- **Lightbox:** inset 32px → 16px below 640.
- **320px rule:** at 320 × 568, no horizontal overflow: the shell is 288px wide, two columns of 136px, pill names truncate, the dialog is 288px wide with 32px padding (224px content; the 288px paragraph width is capped by `max-width: 100%`).
- **Touch:** no hover-only information exists; pills are always visible (observed `opacity-100`); hover styles are confined to `(hover: hover)`.

---

## Content & Voice

- **Tone:** quiet, curatorial, matter-of-fact; the UI never sells.
- **Sentence length:** single words for filters; one sentence for the description; two short sentences in the dialog.
- **Capitalization:** filters capitalize each significant word (two-word labels like "App Icons"); sentences in sentence case.
- **Punctuation:** em dash only in the document title; numbers as digits; relative times ("3h ago").
- **CTA vocabulary:** Subscribe, View post, filter nouns, sort adjectives.
- **Attribution:** every card names its creator in a pill; names are short (person names or studio names).

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Recent — Design Inspiration (design.md sample) | 46 |
| `meta.description` | meta description | A sample rebuild of a quiet design-inspiration gallery: sticky sidebar, masonry feed, dark-glass pills. | 104 |
| `a11y.skip` | skip link | Skip to feed | 12 |
| `a11y.h1` | hidden `h1` | Design inspiration feed | 23 |
| `brand.wordmark` | sidebar wordmark | Recent | 6 |
| `brand.initial` | dialog white circle | R | 1 |
| `brand.home_label` | wordmark `aria-label` | Recent, home | 12 |
| `status.count` | status number | 47 | 2 |
| `status.label` | status word | online | 6 |
| `status.aria` | status `aria-label` | 47 people browsing now | 22 |
| `nav.all` | filter 1 | All | 3 |
| `nav.x` | filter 2 | Best of X | 9 |
| `nav.websites` | filter 3 | Websites | 8 |
| `nav.screens` | filter 4 | App Screenshots | 15 |
| `nav.icons` | filter 5 | App Icons | 9 |
| `nav.info` | filter 6 | Info | 4 |
| `side.about` | sidebar description | Fresh interface and web design, picked by hand from around the internet every day. | 83 |
| `side.subscribe_btn` | sidebar button | Subscribe | 9 |
| `side.subscribe_rest` | text after the button | for one short email a week, with 512 new readers this month. | 61 |
| `side.copyright` | sidebar copyright | © 2026 Recent | 13 |
| `sort.updated` | sort bar left | Updated | 7 |
| `sort.updated_rel` | `<time>` text | 3h ago | 6 |
| `sort.opt_recent` | option 1 / button label | Recent | 6 |
| `sort.opt_popular` | option 2 | Popular | 7 |
| `sort.opt_shuffle` | option 3 | Shuffle | 7 |
| `card.view` | arrow `aria-label` | View post (demo link) | 21 |
| `card.creator_suffix` | creator pill `aria-label` suffix | (demo link) | 11 |
| `card.slides` | slide badge `aria-label` | {n} slides | 8 |
| `card.rating` | rating badge `aria-label` | Rated {score}, {count} ratings | 28 |
| `dialog.title` | dialog H2 | Godly has a new name | 20 |
| `dialog.p1` | dialog paragraph 1 | Same feed, same taste, now called Recent. | 41 |
| `dialog.p2` | dialog paragraph 2 | It now covers apps and icons too. Get the best finds in one weekly email. | 73 |
| `dialog.label` | hidden label | Email address | 13 |
| `dialog.placeholder` | input placeholder | you@studio.example | 18 |
| `dialog.submit` | submit button | Subscribe | 9 |
| `dialog.success` | status after submit | Thanks — you are on the list. | 29 |
| `dialog.error` | status on invalid email | Please enter a valid email. | 27 |
| `dialog.close` | close `aria-label` | Close | 5 |
| `lightbox.close` | close `aria-label` | Close preview | 13 |

Card titles and creator names are in the card table (all fictional).

---

## Information Architecture

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | all items, masonry feed (observed) | the page; `#all` |
| `/x` | items from X posts | filter `x` → `#x` |
| `/websites` | website screenshots | filter `website` → `#websites` |
| `/app-store-screenshots` | App Store screenshots | filter `screens` → `#screens` |
| `/app-icons` | app icon tiles | filter `icon` → `#icons` |
| `/info` | about / contact (not loaded) | anchor to `#info` (sidebar foot) |
| Card click | preview (not observed) | lightbox (spec) |
| Creator pill / arrow | external creator profile / post | `href="#"` demo links, click prevented |

No login, no settings, no per-item page in the sample.

---

## Accessibility

- **Color contrast (computed):**

| Text | Background | Ratio | Result |
| --- | --- | --- | --- |
| `#171717` body | `#FFFFFF` | 17.93 | AAA |
| `#000000` active / dialog | `#FFFFFF` | 21.00 | AAA |
| `#737373` muted (nav, description, timestamp) | `#FFFFFF` | 4.74 | AA |
| `#525252` rating count (lightbox use) | `#FFFFFF` | 7.81 | AAA |
| placeholder `rgba(0,0,0,0.55)` → `#737373` | `#FFFFFF` | 4.74 | AA |
| `#FFFFFF` pill text, worst case | `#6E6E6E` (pill over white art + scrim) | 5.10 | AA |
| `#FFFFFF` glyph | `#000000` | 21.00 | AAA |

  `#A1A1A1` (2.58) is used only for the chevron icon, which is duplicated by the visible label.
- **Focus indicators:** `:focus-visible { outline: 2px solid var(--black); outline-offset: 2px; }` globally; on pills `outline: 2px solid #FFFFFF` plus a 4px black outer ring (works on any art); card buttons ring the whole card via `:has()` with an inset double-ring fallback. The original relied on UA focus rings and set `focus:outline-none` on the dialog; the build styles every focus state.
- **Keyboard:** order = skip link → wordmark → filters ×6 → Subscribe → sort button → per card (open button, creator pill, arrow) × 24. Sort: full listbox keys (Behavior). Dialogs: focus moves in, Tab trapped, Escape closes, focus returns. The background `.shell` is `inert` while a dialog is open.
- **Landmarks:** `aside[aria-label="Site"]` (complementary), `nav[aria-label="Filters"]`, `main#main` (`aria-labelledby="feed-title"` with a visually hidden H1), dialogs with `role="dialog"`, `aria-modal`, `aria-labelledby`. Do not nest `main` (the original wrapped everything in an inert `<main>` and nested another; the build uses one).
- **Names:** card buttons `"<Title> — open preview"`; arrow `card.view`; creator pills `"<Creator> (demo link)"`; badges `aria-label` (`5 slides`, `Rated 4.8, 3.2K ratings`) with inner text `aria-hidden`.
- **Forms:** the email input gets a visually hidden `<label>` (the original had none) and `autocomplete="email"`; status messages use `role="status"`.
- **Motion:** see Reduced motion. Video-art stops under reduced motion (the original's autoplaying videos did not).
- **Alt text:** no `<img>`; all art is `aria-hidden="true"` and described by the card button label.
- **`.sr-only` utility:** `position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;`

---

## Build Specification

### Files

- `showcase/html/godly/index.html` — links `../../css/godly/style.css`
  and `../../js/godly/script.js` (two levels up, exactly).
- `showcase/css/godly/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/godly/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Recent — Design Inspiration (design.md sample)</title>
  <meta name="description" content="A sample rebuild of a quiet design-inspiration gallery: sticky sidebar, masonry feed, dark-glass pills.">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,…(Substitution plan)…">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/godly/style.css">
</head>
```

`<script src="../../js/godly/script.js" defer></script>` may go in the head or at the end of `<body>`; no other scripts.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton: sidebar, sort bar, the 24 cards in card-table order (classes, `data-*`, inline `aspect-ratio` and `--c*`/`--h` custom properties, correct child count per art type), both dialog roots.
2. Paste the Design Tokens `:root` block at the top of `style.css`.
3. Base: reset, `html, body { margin: 0; background: var(--bg-base); color: var(--neutral-900); font: 400 var(--fs-base)/var(--lh-base) var(--font-sans); -webkit-font-smoothing: antialiased; }`, `.sr-only`, `.skip-link`, `:focus-visible`, `html.is-locked { overflow: hidden; }`.
4. Shell + sidebar (mobile grid first, then the `min-width: 1024px` row + sticky rail).
5. Sort bar, sort button, listbox.
6. Feed grid columns (default 2, then each `min-width` query in ascending order).
7. Card, art base, the five art recipes (site, video, phone, ui, poster) and the icon tile.
8. Pills, arrow button, badges, scrim `::after`.
9. Dialog + lightbox styles and the mobile bottom placement.
10. Keyframes (`ping`, `art-drift-a`, `art-drift-b`, `menu-in`), `(hover: hover)` block, reduced-motion block last.
11. JS: boot, year, status ticker, filters with hash sync and `swap()`.
12. JS: sort listbox with full keyboard support and reorder.
13. JS: subscribe dialog (auto-open once, trap, inert, form), lightbox, video observer, demo-link guard.
14. Verify every Acceptance Criteria item at 1440×900, 1024×768, 768×1024, 375×812 and 320×568; run `node --check`.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not add a hero, headline, eyebrow or stats chips above the feed (the cheap build added an H1 "running feed" block and count chips); the sort bar is the first thing in the feed column and the H1 is visually hidden.
- Do not trace or approximate the brand monogram or the rebrand flash in SVG (the cheap build drew both); use the text wordmark, the letter in the white circle and the generic spark glyph.
- Do not use the v1 hex approximations `#343434`, `#8C8C8C`, `#B5B5B5`, `#707070`; use `#171717`, `#737373`, `#A1A1A1`, `#525252`.
- Do not use `#A1A1A1` for any text.
- Do not add borders, shadows, hover lifts or scale effects to cards.
- Do not set any UI type size other than 13px, 12px (badges) and 19.5px (dialog title) — the only exceptions are the 40px letter in the dialog circle and the SVG text inside poster art — and do not use `rem` units.
- Do not constrain the feed with a max-width or center it; it fills the space right of the 220px rail.
- Do not use CSS grid or JS for the masonry; use `column-count` with `break-inside: avoid`.
- Do not load React, Tailwind, any CDN script, or any `cdn.recent.design` / `visitors.now` URL.
- Do not use color in the chrome (no accent color for links, buttons or focus).
- Do not hide pills behind hover; they are always visible.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `body` computes to background `rgb(255, 255, 255)`, color `rgb(23, 23, 23)`, font-size 13px, line-height 19.5px, family starting with Inter.
- [ ] At 1440×900, `.sidebar` is 220px wide, its left edge at x = 16px, and the feed column starts at x = 268px with width 1156px.
- [ ] At 1440×900, `.feed-grid` computes `column-count: 5` and `column-gap: 16px`; each card is ≈ 218.4px wide.
- [ ] Idle `.nav-link` computes `rgb(115, 115, 115)`; the current link computes `rgb(0, 0, 0)`.
- [ ] `.sort__button` is 32px tall, fully rounded, background `rgba(0, 0, 0, 0.02)`, with an inset bevel shadow.
- [ ] Each card has a `#F2F2F2` plate, 6px radius, no border and no box-shadow; card heights follow their aspect ratios (website 1440/2012, phone 1284/2778, video/poster 16/9, ui 4/5, icon 1/1).
- [ ] Every card shows a 22px-tall creator pill 12px from the bottom-left and a 24px arrow button 12px from the bottom-right, white text on translucent grey with the bevel shadow.
- [ ] Icon cards show a 44 %-wide squircle (22.5 % radius) centered on the plate with a soft drop shadow, and a rating badge top-right.
- [ ] The subscribe dialog is 388px wide, 16px radius, 32px padding, shadow `0 24px 70px rgba(0, 0, 0, 0.18)`, two overlapping 96px circles, title 19.5px/26px with −0.02em tracking.
- [ ] The only saturated colors on the page are inside card art.

### Structure

- [ ] There is exactly one `main` (`#main`), one `aside.sidebar`, one `nav` with six links, and a visually hidden `h1` inside `main`.
- [ ] `.feed-grid` contains 24 `article.card` elements: 5 website, 4 video, 5 icon, 4 phone, 3 poster, 3 ui, in the card-table order.
- [ ] No `<img>`, `<video>` or `<iframe>` exists, and no URL in the build contains `recent.design`, `godly.website` or `visitors.now`.
- [ ] `index.html` links exactly `../../css/godly/style.css` and `../../js/godly/script.js` and the Inter Google Fonts URL; no other external script.
- [ ] `style.css` starts with `:root` tokens, uses `column-count` for the grid, and contains `min-width` media queries at 768, 1024, 1280, 1536, 1728, 1920 and 2560px plus `prefers-reduced-motion`.

### Behavior

- [ ] On first visit the subscribe dialog fades in (300ms) about 600ms after load; after closing it does not auto-open on reload.
- [ ] Escape, the close button and a scrim click each close the dialog, and focus returns to the trigger (or the wordmark after auto-open).
- [ ] Submitting an invalid email shows the error status; a valid one shows the success status and disables the input (opacity 0.6) and button (opacity 0.3), with no network request.
- [ ] Clicking "App Icons" fades the grid out, shows only the 5 icon cards, fades in over 500ms, marks that link `aria-current="page"`, and sets the URL hash to `#icons`; loading the page with `#icons` starts filtered.
- [ ] The sort button opens a listbox; ArrowDown/ArrowUp move the highlight, Enter selects; "Popular" reorders cards by `data-likes` descending and the button label updates.
- [ ] The status count changes by at most 2 every 4 seconds and stays within 38–61; the black dot's ring pings every second.
- [ ] Clicking a card opens the lightbox with an enlarged copy of that card's art and its title and creator.
- [ ] Video-card blobs move only while the card is in the viewport.

### Responsive

- [ ] At 375×812 the grid has 2 columns, the sidebar shows brand+status left and filters right, with the description below, and nothing is sticky except the sort bar.
- [ ] At 768×1024 the grid has 3 columns; at 1024×768 it has 4 and the sidebar is a sticky 220px rail whose foot sits at the bottom of the viewport.
- [ ] At 1920×1080 the grid has 8 columns.
- [ ] At 320×568 `document.documentElement.scrollWidth` is 320 and long creator names end with an ellipsis inside their pill.
- [ ] Below 640px the dialog sits 16px above the bottom edge instead of centered.

### Accessibility

- [ ] Tab first reaches the "Skip to feed" link; activating it moves focus into the grid.
- [ ] Every interactive element shows a visible focus ring (black 2px outline; white + black ring on pills; full-card ring on card buttons).
- [ ] Muted text is `#737373` (4.74:1 on white); no text uses `#A1A1A1`.
- [ ] While a dialog is open, `.shell` is `inert`, Tab cycles only inside the dialog, and the page does not scroll.
- [ ] The email input has an associated label; status messages are announced via `role="status"`.
- [ ] With `prefers-reduced-motion: reduce`, the ping ring is hidden, video blobs are static, and filter/sort/dialog changes happen without fades.

---

## Sources

- Homepage — https://godly.website/ (resolves to the Recent gallery; via the v1 dump, no network access while writing v2)
- Rendered DOM — `tools/tmp/godly/playwright/homepage.html`
- Stylesheet — `tools/tmp/godly/playwright/css/app-CpizTGcq__89cee7dd.css` (Tailwind v4 bundle; `ping` at line 1196, `pulse` at 1201)
- Computed styles — `tools/tmp/godly/playwright/computed-styles.json` (31 elements)
- Live counter response — `tools/tmp/godly/playwright/other/online__c2c35f79` (`{"count":47}`)
- Manifest — `tools/tmp/godly/manifest.json` (54 files, 6.2MB)
- JS bundles — `index-CmzO1DfM.js`, `composite-CQITlhV_.js`, `_app-wYTC7HVU.js`, `_app-DttUZrIP.js`, `jsx-runtime-DVpe7PXp.js`
- Gallery CDN (referenced, not fetched) — https://cdn.recent.design/
- Repository files used for v2: `websites/godly/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/godly/index.html`, `showcase/css/godly/style.css`, `showcase/js/godly/script.js` (cheap build, read only to find ambiguities). No repo-root screenshot belongs to this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; OKLCH neutrals converted exactly (v1 approximations were off by up to 30 levels); px-only spacing decision for the 13px-rem contradiction; 24-card generated art system with exact recipes; pill contrast fix; filters, sort listbox, dialog and lightbox behaviors specified; Do-not list from cheap-build drift (added hero, traced logo, 1-column mobile).
- 2026-06-20 — Initial draft by sub-agent from the Playwright dump of godly.website.
