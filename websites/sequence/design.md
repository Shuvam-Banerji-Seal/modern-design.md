# Sequence — design.md

> A structured design specification of **https://sequence.xyz**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/sequence/` (gitignored)
> **Build target:** `showcase/html/sequence/index.html`, `showcase/css/sequence/style.css`, `showcase/js/sequence/script.js`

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

Sequence is a developer-infrastructure company for blockchain apps, selling smart-contract wallets, cross-chain payments and a multi-chain indexer behind one API, and its homepage is a light, roomy product-marketing page aimed at developers and ecosystem teams. The page runs top to bottom as a purple announcement bar, a translucent sticky header with dropdown menus, a tall hero over a softly "breathing" dot-matrix background, a partner logo marquee, three large raised product cards with gradient art, a four-up grid of dark vertical cards, an eggplant customer-story panel, a dark closing call to action and a dark multi-column footer. The visual system is Tailwind v4 through and through: Inter at four weights, a 4px spacing base, pill buttons whose only state change is opacity, 20px-radius cards with a faint violet-grey bloom, and one saturated brand gradient from `#6C00F6` to `#4F46E5`. It feels technical but soft: lots of white, short declarative headings, and color reserved for the brand gradient, product art and the dark lower half of the page. A light/dark theme toggle switches `data-theme` on `<html>`.

**Category:** SaaS / Marketing (developer infrastructure, Web3)
**Primary surface observed:** Homepage (`/`) — rendered DOM in `tools/tmp/sequence/playwright/homepage.html`; product sub-routes linked, not captured.
**Tone:** confident, technical, optimistic, plain-spoken
**Framework detected (if any):** Remix v2 (React 18) + Tailwind CSS v4.1.16

### Signature traits (must survive any rebuild)

1. **Purple announcement bar.** A full-bleed `#6C00F6` bar (64px tall at ≥1024) with one centered 14px white sentence and an underlined inline link, above everything else.
2. **Translucent sticky header.** 80px (≥768) / 64px header, `rgba(255, 255, 255, 0.8)` with `backdrop-filter: blur(12px)` and the two-layer hairline shadow `0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 1px 0 rgba(0, 0, 0, 0.03)`; centered nav with two chevron dropdowns.
3. **Brand-gradient pill buttons.** Primary buttons are full pills (`border-radius: 9999px`) filled with `linear-gradient(to right, #6C00F6, #4F46E5)`, 15px Inter 500 white; every button state change is `opacity: 0.8` over 150ms — no scale, no shadow lift.
4. **Breathing dot matrix.** The hero sits on a grid of small rounded squares whose opacities pulse `0.1 → 0 → 0.1` on desynchronised 2.4s / 3.6s / 4.8s loops, under a faint noise layer and a cyan-violet corner glow.
5. **Bold Inter headlines on white.** `.h1` 52px/1.1 Inter 700 in `#020617` above 640px (32px/1.3 below), sub-copy 16px Inter 500 in slate `#62748E`.
6. **Raised product cards.** Three 20px-radius white cards with a 1px `rgba(0, 0, 0, 0.15)` border and a soft `0 0 24px 0 rgba(98, 116, 142, 0.1)` bloom; one half is gradient art (wallets pink→blue, payments mint→indigo, indexer sky→violet), the other half is copy.
7. **Popbadges.** Small 8px-radius pills with bold 14px violet text on 20 % violet (`#7F22FE33`), used above the hero H1 and each card heading.
8. **Dark lower half.** Vertical cards on deep two-stop gradients, an eggplant story panel (`#321E48 → #1C102B`), a dark end CTA and a dark footer with 50 %-white column headers.

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Scope (spec):** the homepage only, in the section order given in
  Page Blueprint. No blog, docs, forms, cookie dialog, analytics or
  reCAPTCHA.

---

## Visual Language

### Color

Colors in the original are CSS custom properties in
`css/tailwind-B2rDFkA9__c1b50d50.css`, many as `oklch()`. Hex values below
are the observed hex literals or the Tailwind v4 hex equivalent of the
observed `oklch()` (marked "≈ oklch"). The build uses hex only.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#FFFFFF` | `bg-white` on `<html>` (light theme, default) |
| Background (elevated) | `--bg-elevated` | `#FFFFFF` | `data-component=card data-variant=raised` |
| Background (subtle) | `--bg-subtle` | `#F1F5F9` | slate-100 ≈ oklch(96.8% 0.007 247.896); section tints, chip fills |
| Background (header) | `--bg-header` | `rgba(255, 255, 255, 0.8)` | `bg-white/80` + `backdrop-blur-md` |
| Background (dark base) | `--bg-dark` | `#000000` | `data-[theme=dark]:bg-black`; footer base (spec) |
| Background (dark panel) | `--bg-dark-2` | `#0F172A` | slate-900 (observed gradient stop of `chains`); end-CTA base (spec use) |
| Text (primary) | `--text-primary` | `#020617` | slate-950 ≈ oklch(12.9% 0.042 264.695) |
| Text (secondary) | `--text-secondary` | `#62748E` | `--color-text-low` → slate-500 ≈ oklch(55.4% 0.046 257.417) |
| Text (muted) | `--text-muted` | `#45556C` | (spec) slate-600, used where slate-500 would sit on `#F1F5F9` (4.35:1 fails) |
| Text (inverse) | `--text-inverse` | `#FFFFFF` | on brand, dark cards, footer |
| Text (inverse 80) | `--text-inverse-80` | `rgba(255, 255, 255, 0.8)` | footer links (observed "white at 80 %") |
| Text (inverse 50) | `--text-inverse-50` | `rgba(255, 255, 255, 0.5)` | `--color-white-50` `#FFFFFF80`; footer column headers |
| Text (link) | `--text-link` | `#615FFF` | indigo-500 ≈ oklch(58.5% 0.233 277.117) |
| Accent (brand primary) | `--brand-primary` | `#6C00F6` | `--color-brand-primary`; announcement bar, gradient start |
| Accent (brand secondary) | `--brand-secondary` | `#4F46E5` | `--color-brand-secondary`; gradient end (see note) |
| Accent (hover) | `--accent-hover` | `#6D28D9` | `aria-[current=page]:text-[#6D28D9]` nav active |
| Accent (violet) | `--violet` | `#7F22FE` | violet-600; popbadge text, popbadge tint base |
| Accent (violet tint) | `--violet-tint` | `rgba(127, 34, 254, 0.2)` | popbadge `#7F22FE33` |
| Accent (violet text AA) | `--violet-text` | `#6D28D9` | (spec) popbadge text in the build (see Pairings) |
| Accent (violet dark-theme) | `--violet-text-dark` | `#A684FF` | (spec) violet-400, popbadge text in dark theme |
| Accent (indigo) | `--indigo` | `#615FFF` | observed bg of product-card secondary CTA |
| Accent (cyan glow) | `--cyan` | `#45E6FF` | hero glow accent |
| Accent (magenta) | `--magenta` | `#FC5DFF` | wallets accent |
| Accent (mint) | `--mint` | `#57F49E` | payments accent |
| Accent (sky) | `--sky` | `#82A5FF` | `--color-link-blue` (blog rich text); hero glow mid stop (spec use) |
| Border | `--border` | `rgba(0, 0, 0, 0.15)` | `#00000026` card + outline-button border |
| Border (hairline) | `--border-hairline` | `rgba(0, 0, 0, 0.05)` | `#0000000D` |
| Border (dark) | `--border-dark` | `rgba(255, 255, 255, 0.1)` | `#FFFFFF1A` |
| Border (dark subtle) | `--border-dark-subtle` | `rgba(255, 255, 255, 0.02)` | `#FFFFFF05` subtle button |
| Status (success) | `--success` | `#00BC7D` | emerald-500 ≈ oklch(69.6% 0.17 162.48) |
| Status (warning) | `--warning` | `#C2501F` | literal seen in dark CTAs |
| Status (danger) | `--danger` | `#FB2C36` | red-500 ≈ oklch(63.7% 0.237 25.331) |
| Matrix dot | `--matrix-dot` | `#0F172A` | (spec) fill of hero matrix squares, drawn at 0–0.1 opacity |

**Note on `--brand-secondary`:** v1 lists both `#4F46E5` and
`oklch(49.1% 0.27 292.581)` (which is ≈ `#7008E7`, a violet). The
hex literal is the declared brand token, so the build uses `#4F46E5`.

**Section gradient themes** (observed in `js/Marquee-D8SmDYXf__b0f4fe91.js`):

| Theme | Token pair | Start | End | Build use |
| --- | --- | --- | --- | --- |
| `wallets` | `--g-wallets-a` / `-b` | `#FB64B6` | `#2B7FFF` | Product card 1 art |
| `payments` | `--g-payments-a` / `-b` | `#00D492` | `#615FFF` | Product card 2 art |
| `indexer` | `--g-indexer-a` / `-b` | `#51A2FF` | `#8B5CF6` | Product card 3 art |
| `gaming` | `--g-gaming-a` / `-b` | `#312E81` | `#1E1B4B` | Vertical card 1 |
| `defi` | `--g-defi-a` / `-b` | `#4C1D95` | `#2E1065` | Vertical card 2 |
| `stablecoins` | `--g-stable-a` / `-b` | `#1C398E` | `#162456` | Vertical card 3 |
| `chains` | `--g-chains-a` / `-b` | `#334155` | `#0F172A` | Vertical card 4 |
| story panel (inline) | `--g-story-a` / `-b` | `#321E48` | `#1C102B` | `bg-gradient-to-br` |
| mask fade (inline) | `--g-fade` | `#526881` at 50 % → transparent | — | `bg-gradient-to-t opacity-50`; bottom fade of product art |

- **Usage ratios (spec estimate, 1440×900 first viewport):** white ~80 %,
  dot matrix + glow ~8 %, `#020617` text ~6 %, brand purple ~6 %
  (announcement bar + buttons). Whole page: white ~55 %, dark surfaces
  ~35 %, accents ~10 %.
- **Pairings (WCAG contrast, computed):**
  - `#FFFFFF` on `#6C00F6` — 7.07 (announcement bar, primary button left edge)
  - `#FFFFFF` on `#4F46E5` — 6.29 (primary button right edge)
  - `#020617` on `#FFFFFF` — 20.17 (headings, body)
  - `#62748E` on `#FFFFFF` — 4.76 (sub-copy; AA)
  - `#62748E` on `#F1F5F9` — 4.35 (FAILS — use `#45556C`: 6.92)
  - `#7F22FE` on popbadge tint (blended `#E5D3FF`) — 4.24 (observed; FAILS AA for 14px bold)
  - `#6D28D9` on `#E5D3FF` — 5.11 (build popbadge text)
  - `#A684FF` on `#000000` — 7.37 (dark-theme popbadge text)
  - `#FFFFFF` on `#615FFF` — 4.58 (indigo card CTA; AA)
  - `#6D28D9` on `#FFFFFF` — 7.10 (current nav link)
  - `#FFFFFF` on `#334155` / `#4C1D95` / `#1C398E` / `#312E81` — 10.35 / 10.95 / 10.37 / 11.42 (vertical cards, worst stop)
  - `#FFFFFF` on `#321E48` — 14.84; on `#1C102B` — 18.13 (story)
  - `rgba(255,255,255,0.8)` on `#000000` (= `#CCCCCC`) — 13.08 (footer links)
  - `rgba(255,255,255,0.5)` on `#000000` (= `#808080`) — 5.32 (footer headers)
  - `#90A1B9` on `#000000` — 7.98 (dark-theme sub-copy)
  - `#FFFFFF` on `#2B7FFF` — 3.76, on `#00D492` — 1.94, on `#51A2FF` — 2.64: the build MUST NOT put text on product art gradients.
- **Theme switching:** `html[data-theme="light"]` at first paint
  (observed); a header toggle writes `data-theme="light" | "dark"` and
  persists it (original: cookie via js-cookie; build: `localStorage`
  key `seq-theme`, spec). Dark overrides are in Design Tokens
  (`html[data-theme="dark"]` block). Sections that are already dark
  (verticals, story, end CTA, footer) do not change.

### Typography

Single family: Inter (`--font-sans: "Inter", ui-sans-serif, system-ui,
sans-serif, …emoji`). Mono: system mono stack; code blocks use Roboto
Mono (not needed in the sample). Headings `.h1`–`.h6` step up at
`@media (min-width: 40rem)` (640px). Body classes `.body-*` are all 500.

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (`.h1`, hero) | `var(--font-sans)` | 700 | `var(--fs-h1)`: 32px → 52px at ≥640 | 1.3 → 1.1 | `normal` (0) |
| H2 (`.h2`, section titles) | `var(--font-sans)` | 700 | `var(--fs-h2)`: 32px → 52px at ≥640 | 1.3 → 1.1 | `0` |
| H3 (`.h3`, product card titles) | `var(--font-sans)` | 600 | `var(--fs-h3)`: 28px → 42px at ≥640 | 1.3 → 1.2 | `0` |
| H4 (`.h4`, end-CTA sub, story quote mark) | `var(--font-sans)` | 600 | `var(--fs-h4)`: 20px → 32px at ≥640 | 1.3 → 1.2 | `0` |
| H5 (`.h5`, vertical card titles) | `var(--font-sans)` | 600 | `var(--fs-h5)`: 20px → 24px at ≥640 | 1.3 → 1.2 | `0` |
| H6 (`.h6`) | `var(--font-sans)` | 600 | `var(--fs-h6)`: 18px → 20px at ≥640 | 1.4 | `0` |
| Body XL (`.body-20`, story quote) | `var(--font-sans)` | 500 | `1.25rem` (20px) | 1.5 | `0` |
| Body L (`.body-18`, proof line) | `var(--font-sans)` | 500 | `1.125rem` (18px) | 1.5 | `0` |
| Body (`.body-16`, sub-copy) | `var(--font-sans)` | 500 | `1rem` (16px) | 1.4 | `0` |
| Body S (`.body-14`, announcement, footer links) | `var(--font-sans)` | 500 (announcement: 400) | `0.875rem` (14px) | 1.4 | `0` |
| Caption (`.body-12`, column headers) | `var(--font-sans)` | 500 | `0.75rem` (12px) | 1.333 | `0.02px` |
| Fine print (`text-13`) | `var(--font-sans)` | 400 | `0.8125rem` (13px) | 1.5 | `0` |
| Label / button | `var(--font-sans)` | 500 | `0.9375rem` (15px) | 1.4 | `0` |
| Popbadge | `var(--font-sans)` | 700 | `0.875rem` (14px); eyebrow 12px; small 10px uppercase | 1.2 | `0` |
| Mono | `var(--font-mono)` | 400 | `0.875em` | 1.5 | `0` |

Resolved sizes (px) at 375 / 768 / 1440 (stepped at 640, not fluid):

| Token | 375 | 768 | 1440 |
| --- | --- | --- | --- |
| `--fs-h1` / `--fs-h2` | 32 | 52 | 52 |
| `--fs-h3` | 28 | 42 | 42 |
| `--fs-h4` | 20 | 32 | 32 |
| `--fs-h5` | 20 | 24 | 24 |
| `--fs-h6` | 18 | 20 | 20 |

Other type rules:

- `text-transform`: none, except popbadge `small` variant (uppercase).
- Only one tracking utility ships: `tracking-tight` (`-0.025em`); the
  build applies it to nothing by default (observed headings are
  `normal`). Do not add negative tracking to headings.
- `font-feature-settings: "cv11", "ss01"` — not observed; the build uses
  Inter defaults (`font-feature-settings: normal`).
- `font-variant-numeric: tabular-nums` on the proof number (spec).
- `text-wrap: balance` on `.h1`, `.h2`, `.h3` (spec); `text-wrap: pretty`
  on `.body-16` paragraphs (spec).
- No split-text markup; no per-letter animation.
- `-webkit-font-smoothing: antialiased` on `html` (Tailwind `antialiased`, spec).

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Inter (Google Fonts CDN in the original) | Inter | 400, 500, 600, 700 | `"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` | Same family; no substitution needed. |
| Roboto Mono (code blocks) | — (not loaded) | — | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` | The sample has no code blocks; mono is the system stack. |

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Spacing & radius

- **Base unit:** 4px (`--spacing: .25rem`, `--base-unit: 16`).
- **Scale (tokens, Tailwind steps):** `--space-1: 4px`, `--space-2: 8px`,
  `--space-3: 12px`, `--space-4: 16px`, `--space-5: 20px`,
  `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`,
  `--space-12: 48px`, `--space-14: 56px`, `--space-16: 64px`,
  `--space-20: 80px`, `--space-24: 96px`, `--space-30: 120px`,
  `--space-40: 160px`.
- **Containers:** `--container-max: 1600px` (`max-w-400`, header/footer
  rows), `--wrapper-lg: 1080px`, `--wrapper-md: 920px`, `--wrapper-sm: 800px`,
  `--content-narrow: 560px` (`max-w-140`), `--container-2xl: 672px`,
  `--blog-text: 680px`, announcement row `--announce-max: 1536px`.
- **Page gutter:** `--gutter: 16px` (<640), `32px` (≥640) — `px-4 sm:px-8`.
- **Section padding (top / bottom):**

| Section | <768 | ≥768 |
| --- | --- | --- |
| `#hero` | `--space-14` (56) / `--space-12` (48) | `--space-40` (160) / `28px` (`pb-7`) |
| `#proof` | `--space-12` / `--space-12` | `--space-20` / `--space-16` |
| `#products` | `--space-12` / `--space-16` | `--space-14` / `--space-24` |
| `#verticals` | `--space-16` / `--space-16` | `--space-24` / `--space-24` |
| `#story` | `--space-12` / `--space-12` | `--space-20` / `--space-20` |
| `#start` | `--space-16` / `--space-16` | `--space-30` / `--space-30` |
| `footer` | `--space-12` / `--space-8` | `--space-20` / `--space-10` |

  (Observed utilities: `py-8 py-12 py-14 py-16 py-20 pt-8 pt-14 pt-20 pt-40 pb-0 pb-7`;
  the per-section assignment above is spec.)
- **Gaps:** `gap-4` 16, `gap-5` 20 (verticals grid), `gap-8` 32,
  `gap-10` 40 (between product cards and inside card text column),
  `gap-12` 48.
- **Radii:** `--radius-sm: 4px` (small badges), `--radius-md: 6px`,
  `--radius-lg: 8px` (popbadge, dropdown items), `--radius-xl: 12px`
  (square button, dropdown panel), `--radius-card: 20px` (cards),
  `--radius-3xl: 24px` (story panel), `--radius-badge-eyebrow: 5.6px`,
  `--radius-pill: 9999px` (buttons, chips).
- **Shadows:**
  - `--shadow-header: 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 1px 0 rgba(0, 0, 0, 0.03)` (light)
  - `--shadow-header-dark: 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 2px 1px 0 rgba(255, 255, 255, 0.04)`
  - `--shadow-raised: 0 0 24px 0 rgba(98, 116, 142, 0.1)` (observed `oklab(55.4391% -0.00887 -0.0397 / 0.1)` = slate-500 at 10 %)
  - `--shadow-badge-white: 0 0 24px 0 rgba(127, 34, 254, 0.15)` (popbadge white variant, spec alpha)
  - `--shadow-dropdown: 0 0 24px 0 rgba(98, 116, 142, 0.1), 0 12px 32px 0 rgba(2, 6, 23, 0.08)` (spec)
- **Blur:** `--blur-md: 12px` (header), `--blur-lg: 16px` (white popbadge),
  `--blur-2xl: 40px`, `--blur-3xl: 64px` (hero glow).
- **Borders:** `1px solid var(--border)` on cards and outline buttons;
  `1px solid var(--border-dark)` on dark surfaces; nav current
  underline `2px solid var(--accent-hover)` (spec width).
- **Z-index layers:**

| Layer | Token | Value |
| --- | --- | --- |
| Hero matrix / glow | `--z-bg` | 0 |
| Content | `--z-1` | 1 |
| Raised content | `--z-2` | 2 |
| Card overlays | `--z-10` | 10 |
| Dropdowns | `--z-20` | 20 |
| Sub-nav (mobile) | `--z-subnav` | 190 |
| Header | `--z-header` | 200 |
| Skip link | `--z-skip` | 1000 |

(Observed: `z-1 z-2 z-10 z-20`, header and sub-nav `z-200`, reCAPTCHA
`z-10000`. Build gives the sub-nav 190 so the header dropdowns overlap
it.)

### Iconography

- **Style:** line icons, 1.5px stroke, round caps/joins, `currentColor`.
- **Library:** none (custom inline SVG; no Lucide/Phosphor/Heroicons).
- **Sizes:** `size-4` 16px inline (arrow), `size-5` 20px (chevron),
  `size-6` 24px (theme toggle glyph).
- **Inventory for the build:**

| Icon | Class | viewBox | Path(s) | Notes |
| --- | --- | --- | --- | --- |
| Chevron | `.icon-chevron` | `0 0 20 20` | `<path d="M7.5 5 12.5 10 7.5 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>` | Points right; rendered `rotate(90deg)` (down); open: `rotate(-90deg)` (up) — observed `rotate-90 in-inert:-rotate-90` |
| Arrow right | `.icon-arrow` | `0 0 24 24` | `<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>` | 16px, after "docs" button and text links |
| Sun | `.icon-sun` | `0 0 24 24` | `<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>` | Shown in light theme |
| Moon | `.icon-moon` | `0 0 24 24` | `<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>` | Shown in dark theme |
| Menu (mobile) | — | — | — | Not used: the original replaces the nav with a sub-nav row, not a burger |
| Popbadge dot | `.popbadge__dot` | CSS | 6×6 circle `background: currentColor` | (spec) |
| Quote mark | `.story__mark` | `0 0 32 24` | `<path d="M0 24V14C0 6 4 1 12 0v5c-4 1-6 4-6 8h6v11H0Zm18 0V14c0-8 4-13 12-14v5c-4 1-6 4-6 8h6v11H18Z" fill="currentColor"/>` | (spec) opacity 0.4 above the quote |

The Sequence wordmark (124×16 SVG in the original) is NOT drawn; the
build uses a text wordmark (Components → Wordmark).

---

## Design Tokens

```css
:root {
  color-scheme: light;
  /* ---------- color: surfaces ---------- */
  --bg-base: #FFFFFF;
  --bg-elevated: #FFFFFF;
  --bg-subtle: #F1F5F9;
  --bg-header: rgba(255, 255, 255, 0.8);
  --bg-dark: #000000;
  --bg-dark-2: #0F172A;
  /* ---------- color: text ---------- */
  --text-primary: #020617;
  --text-secondary: #62748E;
  --text-muted: #45556C;
  --text-inverse: #FFFFFF;
  --text-inverse-80: rgba(255, 255, 255, 0.8);
  --text-inverse-50: rgba(255, 255, 255, 0.5);
  --text-link: #615FFF;
  /* ---------- color: brand & accents ---------- */
  --brand-primary: #6C00F6;
  --brand-secondary: #4F46E5;
  --brand-gradient: linear-gradient(to right, #6C00F6, #4F46E5);
  --accent-hover: #6D28D9;
  --violet: #7F22FE;
  --violet-tint: rgba(127, 34, 254, 0.2);
  --violet-text: #6D28D9;
  --violet-text-dark: #A684FF;
  --indigo: #615FFF;
  --cyan: #45E6FF;
  --magenta: #FC5DFF;
  --mint: #57F49E;
  --sky: #82A5FF;
  --success: #00BC7D;
  --warning: #C2501F;
  --danger: #FB2C36;
  --matrix-dot: #0F172A;
  /* ---------- color: borders ---------- */
  --border: rgba(0, 0, 0, 0.15);
  --border-hairline: rgba(0, 0, 0, 0.05);
  --border-dark: rgba(255, 255, 255, 0.1);
  --border-dark-subtle: rgba(255, 255, 255, 0.02);
  /* ---------- gradients ---------- */
  --g-wallets-a: #FB64B6;  --g-wallets-b: #2B7FFF;
  --g-payments-a: #00D492; --g-payments-b: #615FFF;
  --g-indexer-a: #51A2FF;  --g-indexer-b: #8B5CF6;
  --g-gaming-a: #312E81;   --g-gaming-b: #1E1B4B;
  --g-defi-a: #4C1D95;     --g-defi-b: #2E1065;
  --g-stable-a: #1C398E;   --g-stable-b: #162456;
  --g-chains-a: #334155;   --g-chains-b: #0F172A;
  --g-story-a: #321E48;    --g-story-b: #1C102B;
  --g-fade: linear-gradient(to top, rgba(82, 104, 129, 0.5), rgba(82, 104, 129, 0));
  /* ---------- type ---------- */
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  --fs-h1: 2rem;      /* 32px; 3.25rem (52px) at ≥640 */
  --fs-h2: 2rem;      /* 32px; 3.25rem at ≥640 */
  --fs-h3: 1.75rem;   /* 28px; 2.625rem (42px) at ≥640 */
  --fs-h4: 1.25rem;   /* 20px; 2rem (32px) at ≥640 */
  --fs-h5: 1.25rem;   /* 20px; 1.5rem (24px) at ≥640 */
  --fs-h6: 1.125rem;  /* 18px; 1.25rem (20px) at ≥640 */
  --lh-h1: 1.3;       /* 1.1 at ≥640 */
  --lh-h3: 1.3;       /* 1.2 at ≥640 */
  --fs-20: 1.25rem;
  --fs-18: 1.125rem;
  --fs-16: 1rem;
  --fs-15: 0.9375rem;
  --fs-14: 0.875rem;
  --fs-13: 0.8125rem;
  --fs-12: 0.75rem;
  --fs-10: 0.625rem;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;
  --tracking-tight: -0.025em;
  /* ---------- space ---------- */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-30: 120px;
  --space-40: 160px;
  --gutter: 16px;            /* 32px at ≥640 */
  --container-max: 1600px;
  --announce-max: 1536px;
  --wrapper-lg: 1080px;
  --wrapper-md: 920px;
  --wrapper-sm: 800px;
  --container-2xl: 672px;
  --content-narrow: 560px;
  --header-h: 64px;          /* 80px at ≥768 */
  --announce-h: auto;        /* 64px at ≥1024 */
  /* ---------- radius ---------- */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-card: 20px;
  --radius-3xl: 24px;
  --radius-badge-eyebrow: 5.6px;
  --radius-pill: 9999px;
  /* ---------- shadow & blur ---------- */
  --shadow-header: 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 2px 1px 0 rgba(0, 0, 0, 0.03);
  --shadow-raised: 0 0 24px 0 rgba(98, 116, 142, 0.1);
  --shadow-badge-white: 0 0 24px 0 rgba(127, 34, 254, 0.15);
  --shadow-dropdown: 0 0 24px 0 rgba(98, 116, 142, 0.1), 0 12px 32px 0 rgba(2, 6, 23, 0.08);
  --blur-md: 12px;
  --blur-lg: 16px;
  --blur-2xl: 40px;
  --blur-3xl: 64px;
  --focus-ring: 2px solid #6C00F6;
  --focus-offset: 2px;
  /* ---------- motion ---------- */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-pulse: cubic-bezier(0.4, 0, 0.6, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --dur-fast: 150ms;
  --dur-base: 250ms;          /* (spec) dropdown */
  --dur-slow: 400ms;          /* --transition-duration-400 */
  --dur-marquee: 26s;
  --dur-breathe-a: 2.4s;
  --dur-breathe-b: 3.6s;
  --dur-breathe-c: 4.8s;
  /* ---------- layers ---------- */
  --z-bg: 0;
  --z-1: 1;
  --z-2: 2;
  --z-10: 10;
  --z-20: 20;
  --z-subnav: 190;
  --z-header: 200;
  --z-skip: 1000;
}

html[data-theme="dark"] {
  color-scheme: dark;
  --bg-base: #000000;
  --bg-elevated: #0B0B12;               /* (spec) raised card in dark */
  --bg-subtle: #0F172A;
  --bg-header: rgba(0, 0, 0, 0.8);
  --text-primary: #FFFFFF;
  --text-secondary: #90A1B9;            /* (spec) slate-400 */
  --text-muted: #90A1B9;
  --border: rgba(255, 255, 255, 0.1);
  --border-hairline: rgba(255, 255, 255, 0.04);
  --shadow-header: 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 2px 1px 0 rgba(255, 255, 255, 0.04);
  --shadow-raised: 0 0 24px 0 rgba(127, 34, 254, 0.12);
  --violet-text: #A684FF;
  --matrix-dot: #FFFFFF;
  --focus-ring: 2px solid #A684FF;
}

/* Breakpoints (mobile-first, min-width; cannot be custom properties):
   xs   @media (min-width: 428px)    chips grid 4-up
   sm   @media (min-width: 640px)    heading step-up, gutter 32px
   md   @media (min-width: 768px)    header sticky 80px, cards 2-col
   lg   @media (min-width: 1024px)   centre nav visible, sub-nav hidden, bar 64px
   xl   @media (min-width: 1280px)   hero art width cap
   3xl  @media (min-width: 1936px)   (observed rounded-t-3xl; unused) */
```

---

## Layout & Grid

- **Max content width:** header/footer rows `1600px`; section content
  `1080px` (`--wrapper-lg`); hero copy column `672px` (`--container-2xl`)
  inside it; card copy `560px` max (`--content-narrow`).
- **Page gutter:** `16px` (<640), `32px` (≥640), applied as
  `padding-inline: var(--gutter)` on every `.container`.
- **Grid:**
  - Product card: `display: grid; grid-template-columns: 1fr;` at
    ≥768 `grid-template-columns: repeat(2, minmax(0, 1fr));`
    (`grid md:grid-cols-2`).
  - Verticals: `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px;`
    at ≥768 `repeat(4, minmax(0, 1fr))` (`grid-cols-2 md:grid-cols-4 gap-5`).
  - Footer links: `repeat(2, minmax(0, 1fr))` (<768), `repeat(3, …)`
    (768–1023), `repeat(5, minmax(0, 1fr))` (≥1024), gap `32px 24px` (spec).
  - Header row: `display: grid; grid-template-columns: 1fr auto 1fr;
    align-items: center;` (spec — keeps the nav truly centered).
- **Breakpoints (observed Tailwind v4 + custom):** `xs` 428, `sm` 640,
  `md` 768, `lg` 1024, `xl` 1280, `3xl-splash` 1936. The build is
  **mobile-first** (`min-width`) exactly like Tailwind.

| Name | Query |
| --- | --- |
| xs | `@media (min-width: 428px)` |
| sm | `@media (min-width: 640px)` |
| md | `@media (min-width: 768px)` |
| lg | `@media (min-width: 1024px)` |
| xl | `@media (min-width: 1280px)` |

- **Vertical rhythm:** all spacing is a multiple of 4px.

**Page flow, top to bottom:** `.skip-link` → `.announce` →
`header.site-header` (with dropdowns) → `nav.sub-nav` (<1024 only) →
`main#main`: `#hero` → `#proof` (sentence + logo marquee) →
`#products` (3 cards) → `#verticals` (4 dark cards) → `#story` →
`#start` → `footer.site-footer`.

**Resolved contradiction:** v1 places the partner logo marquee in three
different spots (in the hero, under the indexer card, and between the
story and end CTA). The build uses ONE marquee, directly under the
social-proof sentence in `#proof` (spec), where the keyframe table
places it ("homepage hero" area).

---

## Page Blueprint

### 0. Skip link (`.skip-link`)

- `a.skip-link[href="#main"]`, `position: absolute; left: var(--gutter);
  top: -60px; z-index: var(--z-skip);` focus → `top: 8px`. Style: primary
  button (Components → Button, `bold`). Copy `a11y.skip`.

### 1. Announcement bar (`div.announce`, `role="region"`, `aria-label` = `a11y.announce`)

- **Purpose:** one-line news with a link.
- **Box:** full-bleed; `background: var(--brand-primary); color: var(--text-inverse);`
  `padding: var(--space-4)` (<1024, `max-lg:p-4`); at ≥1024 `height: 64px;
  padding: 0 var(--gutter); display: flex; align-items: center; justify-content: center;`
- **Contents:** `p.announce__text` (`max-width: var(--announce-max)`,
  `margin: 0 auto; text-align: center;` 14px Inter 400, line-height 1.4)
  containing copy `announce.text` + `a.announce__link` (inherits white,
  `text-decoration: underline; text-underline-offset: 2px;
  text-decoration-thickness: 1px; font-weight: 600`) copy
  `announce.link`, href `#products`.
- **Decoration:** none. No dismiss button (none observed).
- **Motion:** link hover → `opacity: 0.8` (150ms `--ease-default`).
- **Responsive:** <1024 wraps to 2–3 lines; still centered.

### 2. Header (`header.site-header`)

- **Purpose:** logo, primary nav with two dropdowns, theme toggle, CTA.
- **Box:** `position: relative` (<768) → `position: sticky; top: 0`
  (≥768); `z-index: var(--z-header);` `min-height: 64px` (<768),
  `80px` (≥768); `background: var(--bg-header);
  backdrop-filter: blur(var(--blur-md)); -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--shadow-header);`
- **Inner (`.site-header__row`):** `max-width: var(--container-max);
  margin: 0 auto; padding: 0 var(--gutter); min-height: inherit;`
  grid `1fr auto 1fr` (≥1024) / `1fr auto` (<1024).
- **Contents:**
  1. `a.wordmark` (left, `justify-self: start`, href `#top`) — see Components.
  2. `nav.main-nav[aria-label="Main"]` (center; `display: none` <1024,
     `display: flex; gap: var(--space-8)` ≥1024) — `ul` of five items:
     - `li.has-menu` → `button.nav-trigger[aria-expanded][aria-controls="dd-products"]`
       text `nav.products` + chevron; panel `div.dropdown#dd-products` with
       four `a.dropdown__link` (`nav.products.1..4`, hrefs `#products`).
     - `li.has-menu` → `button.nav-trigger` `nav.solutions` + chevron;
       panel `#dd-solutions` with four links (`nav.solutions.1..4`,
       hrefs `#verticals`).
     - `li > a.nav-link` `nav.docs` (href `#start`).
     - `li > a.nav-link` `nav.blog` (href `#story`).
     - `li > a.nav-link` `nav.chains` (href `#proof`).
     No link has `aria-current` on the homepage.
  3. `div.header-actions` (right, `justify-self: end; display: flex;
     gap: var(--space-3); align-items: center`): `button.theme-toggle`
     (Components) and `a.btn.btn--bold` copy `cta.primary` (href `#start`).
- **Motion:** dropdown open/close (Behavior → Dropdowns).
- **Responsive:** <768 header scrolls away; sub-nav takes over.

### 3. Sub-nav (`nav.sub-nav[aria-label="Sections"]`, <1024 only)

- **Purpose:** small-screen replacement for the center nav (observed
  second `<nav>` rendered for `<lg` as a sticky row).
- **Box:** `display: block` <1024, `display: none` ≥1024;
  `position: sticky; top: 0` (<768) / `top: 80px` (768–1023);
  `z-index: var(--z-subnav); background: var(--bg-header);
  backdrop-filter: blur(12px); box-shadow: var(--shadow-header);
  height: 48px;`
- **Contents:** `ul.sub-nav__list` — `display: flex; gap: var(--space-6);
  overflow-x: auto; scrollbar-width: none; padding: 0 var(--gutter);
  height: 100%; align-items: center;` six `a.sub-nav__link` (14px Inter 500,
  `--text-primary`, `white-space: nowrap`): copy `subnav.1..6` →
  `#products`, `#products`, `#verticals`, `#story`, `#start`, `#proof`.
  Right edge fade: `mask-image: linear-gradient(to right, #000000 85%, transparent)`.

### 4. Hero (`section#hero.hero`)

- **Purpose:** headline, proof of momentum, two CTAs, product picture.
- **Box:** `position: relative; overflow: hidden; min-height: calc(100svh - 64px)`
  (≥768: `min-height: 100svh`); padding per Spacing table;
  `background: var(--bg-base)`. Content centered (spec — see note).
- **Layers (in order, all `aria-hidden="true"`):**
  1. `div.hero__matrix` — `position: absolute; inset: 0; z-index: var(--z-bg);`
     holds a JS-generated `<svg>` of rounded squares (Behavior → Dot matrix).
  2. `div.hero__noise` — `position: absolute; inset: 0; opacity: 0.35;
     mix-blend-mode: multiply;` background = SVG noise recipe (Substitution plan).
  3. `div.hero__glow` — `position: absolute; width: 900px; height: 900px;
     top: -300px; right: -320px; border-radius: 50%;
     background: radial-gradient(circle at 50% 50%, rgba(69, 230, 255, 0.35) 0%, rgba(130, 165, 255, 0.25) 30%, rgba(166, 132, 255, 0.18) 55%, rgba(255, 255, 255, 0) 72%);
     filter: blur(var(--blur-2xl));` (spec recipe for the observed cyan glow).
  4. `div.hero__fade` — bottom 160px `background: linear-gradient(to bottom, rgba(255,255,255,0), var(--bg-base))` so the matrix dissolves into `#proof`.
- **Content (`.hero__content`, `position: relative; z-index: var(--z-1);
  max-width: var(--wrapper-lg); margin: 0 auto; padding: 0 var(--gutter);
  display: flex; flex-direction: column; align-items: center;
  text-align: center; gap: var(--space-6);`):**
  1. `span.popbadge.popbadge--violet` — dot + copy `hero.badge`.
  2. `h1.h1.hero__title#hero-title` — `--fs-h1`, 700, `--text-primary`,
     `max-width: 15ch` at ≥640 (wraps to 2–3 lines at 1440), copy `hero.title`.
  3. `p.body-16.hero__lede` — 16px 500, `--text-secondary`,
     `max-width: var(--container-2xl)` (672px; ~2 lines), copy `hero.lede`.
  4. `div.hero__cta` — `display: flex; gap: var(--space-3); flex-wrap: wrap;
     justify-content: center;` → `a.btn.btn--bold.btn--lg` (`cta.primary`,
     `#start`) and `a.btn.btn--outline.btn--lg` (`hero.cta2` + arrow icon,
     `#products`).
  5. `div.hero-art` — `width: min(100%, 880px); aspect-ratio: 16 / 9;
     margin-top: var(--space-10);` (spec stand-in for `home-hero@2x.webp`,
     recipe in Substitution plan).
- **Alignment note (spec):** v1 gives the hero container the class prefix
  `max-w-140 md:max-w-wrapper-lg px-4`, which on the card text column is
  followed by `flex flex-col items-center mx-auto`. The build centers the
  hero. The v1 build left-aligned it; that is not allowed.
- **Motion:** matrix breathing; hero content has no entrance animation
  (observed: no reveal). Glow is static.
- **Responsive:** <640 title 32px/1.3, buttons stack full-width
  (`.hero__cta { flex-direction: column; width: 100% }`,
  `.btn--lg { width: 100% }`); hero-art aspect `4 / 3`.

### 5. Social proof + marquee (`section#proof.proof`)

- **Box:** padding per Spacing; `background: var(--bg-base)`.
- **Contents:**
  1. `p.body-18.proof__line` — 18px 500, `--text-secondary`, centered,
     `max-width: var(--wrapper-sm)`, margin `0 auto`; copy `proof.line`
     with `strong` (600, `--text-primary`) around `proof.number`.
  2. `div.marquee[data-animate="true"]` (`style="--speed: 26s"`),
     margin-top `--space-10` — see Components → Marquee. Items:
     `proof.logo.1..8` as text logos.
- **Responsive:** marquee edge fade width 64px (<768) / 160px (≥768).

### 6. Product cards (`section#products.products`)

- **Box:** `max-width: var(--wrapper-lg); margin: 0 auto;
  padding: … var(--gutter);` `display: flex; flex-direction: column;
  gap: var(--space-10);` (observed `gap-10`).
- **Heading:** `h2.visually-hidden` copy `products.heading`.
- **Three `article.card.card--raised.product`** (Components → Product
  card), in this order: wallets (`data-theme-art="wallets"`),
  payments, indexer. Copy keys `product.N.badge`, `.title`, `.body`,
  `.cta`, `.link`.
- **Grid placement:** <768 art on top (`aspect-ratio: 4 / 3`), text below;
  ≥768 two equal columns, art in column 1, text in column 2, both
  stretch to the same height (card `min-height: 440px`, spec).
- **Motion:** none on scroll (observed none). Button opacity hover only.

### 7. Verticals (`section#verticals.verticals`)

- **Box:** `background: var(--bg-base)`; inner `max-width: var(--wrapper-lg); margin: 0 auto; padding-inline: var(--gutter)`.
- **Contents:**
  1. `div.section-head` (centered, `max-width: var(--container-2xl)`,
     margin `0 auto var(--space-12)`): `span.popbadge.popbadge--violet.popbadge--eyebrow`
     (`verticals.badge`), `h2.h2#verticals-title` (`verticals.title`,
     margin-top `--space-4`), `p.body-16` `--text-secondary` (`verticals.lede`,
     margin-top `--space-4`).
  2. `ul.verticals__grid` (2 / 4 columns, gap 20px) of four
     `li > a.vcard` (Components → Vertical card): themes gaming, defi,
     stablecoins, chains; copy `vertical.N.title`, `vertical.N.body`;
     hrefs `#start`.
- **Responsive:** 2×2 at <768, 4×1 at ≥768.

### 8. Customer story (`section#story.story`)

- **Box (outer):** `padding: … var(--gutter);` `background: var(--bg-base)`.
- **Panel (`.story__panel`):** `max-width: var(--wrapper-lg); margin: 0 auto;
  border-radius: var(--radius-3xl); overflow: hidden; position: relative;
  background: linear-gradient(to bottom right, #321E48, #1C102B);
  color: var(--text-inverse); padding: var(--space-10) var(--space-6)`
  (<768) / `var(--space-16) var(--space-16)` (≥768).
- **Grid:** ≥768 `grid-template-columns: 5fr 7fr; gap: var(--space-12);
  align-items: center;` <768 single column, gap `--space-8`.
- **Contents:**
  - Left `.story__brand`: `p.story__logo` (text logo: 24px Inter 700,
    `letter-spacing: -0.01em`, white, copy `story.client`) and
    `dl.story__stats` with two rows: `dt` (12px 500 `--text-inverse-50`)
    / `dd` (32px Inter 700 white, `tabular-nums`) — copy `story.stat.1.*`,
    `story.stat.2.*`.
  - Right `.story__quote`: `svg.story__mark` (32×24, `--violet-text-dark`,
    opacity 0.6), `blockquote > p.body-20` (white, 20px 500, line-height
    1.5) copy `story.quote`, `p.story__by` (14px 500,
    `--text-inverse-80`) copy `story.by`, `a.text-link.text-link--inverse`
    copy `story.link` + arrow (href `#start`).
- **Decoration:** `.story__panel::before` — glow `radial-gradient(600px circle at 90% 10%, rgba(127, 34, 254, 0.35), rgba(127, 34, 254, 0) 60%)`,
  `position: absolute; inset: 0; pointer-events: none` (stand-in for
  `bkgr-somnia.webp`).

### 9. End CTA (`section#start.start`)

- **Box:** `position: relative; overflow: hidden;
  background: var(--bg-dark-2); color: var(--text-inverse);`
  padding per Spacing; text centered.
- **Layers:** `.start__glow` (`aria-hidden`) — `position: absolute;
  inset: 0; background: radial-gradient(70% 120% at 100% 50%, rgba(108, 0, 246, 0.45), rgba(79, 70, 229, 0.15) 45%, rgba(15, 23, 42, 0) 70%);`
  then `.start__scrim` — `background: linear-gradient(to left, rgba(15, 23, 42, 0), #0F172A);`
  (observed `bg-gradient-to-l from-transparent to-slate-900`).
- **Content (`position: relative; z-index: var(--z-1); max-width: var(--container-2xl); margin: 0 auto;`):**
  `h2.h2` white copy `start.title`; `p.body-18` `--text-inverse-80`
  copy `start.lede` (margin-top `--space-4`); `div.start__cta`
  (margin-top `--space-8`, flex, gap `--space-4`, centered, wrap):
  `a.btn.btn--bold.btn--lg` (`cta.primary`) + `a.btn.btn--subtle.btn--lg`
  (`start.secondary`, href `#top`).

### 10. Footer (`footer.site-footer`)

- **Box:** `background: #000000` with `.site-footer__art` (aria-hidden)
  backdrop recipe (Substitution plan); `color: var(--text-inverse)`;
  padding per Spacing; inner `max-width: var(--container-max); margin: 0 auto;
  padding-inline: var(--gutter)`.
- **Contents:**
  1. `div.site-footer__top` — `a.wordmark.wordmark--inverse` + `p.body-14`
     `--text-inverse-80` copy `footer.tagline` (max-width 320px); flex
     row at ≥768 (`justify-content: space-between; align-items: flex-start`),
     stacked <768 with gap `--space-4`.
  2. `div.site-footer__cols` (grid 2 / 3 / 5 columns, margin-top
     `--space-12`) — five `div.fcol`, each `h2.fcol__title` (12px 500,
     `--text-inverse-50`, `letter-spacing: 0.02px`, margin-bottom
     `--space-4`) + `ul` of 3–5 `a.fcol__link` (14px 500,
     `--text-inverse-80`, line-height 1.4, `display: inline-block;
     padding: 4px 0`). Copy keys `footer.col.N.title`, `footer.col.N.links`.
  3. `p.site-footer__fine` — 13px 400 `--text-inverse-50`, margin-top
     `--space-12`, `border-top: 1px solid var(--border-dark);
     padding-top: var(--space-6)`; copy `footer.fine` with an inline
     `a` (`footer.privacy`, href `#`, underline).
- **Responsive:** columns per grid rule.

### DOM skeleton

```html
<body id="top">
  <a class="skip-link" href="#main"></a>
  <div class="announce" role="region" aria-label="">
    <p class="announce__text"><a class="announce__link" href="#products"></a></p>
  </div>
  <header class="site-header">
    <div class="site-header__row">
      <a class="wordmark" href="#top" aria-label=""><span class="wordmark__text"></span></a>
      <nav class="main-nav" aria-label="Main">
        <ul class="main-nav__list">
          <li class="has-menu">
            <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="dd-products"><span></span><svg class="icon-chevron"></svg></button>
            <div class="dropdown" id="dd-products" hidden><ul><li><a class="dropdown__link" href="#products"></a></li><!-- ×4 --></ul></div>
          </li>
          <li class="has-menu">
            <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="dd-solutions"><span></span><svg class="icon-chevron"></svg></button>
            <div class="dropdown" id="dd-solutions" hidden><ul><li><a class="dropdown__link" href="#verticals"></a></li><!-- ×4 --></ul></div>
          </li>
          <li><a class="nav-link" href="#start"></a></li>
          <li><a class="nav-link" href="#story"></a></li>
          <li><a class="nav-link" href="#proof"></a></li>
        </ul>
      </nav>
      <div class="header-actions">
        <button class="theme-toggle" type="button" aria-pressed="false" aria-label=""><svg class="icon-sun"></svg><svg class="icon-moon"></svg></button>
        <a class="btn btn--bold" href="#start"></a>
      </div>
    </div>
  </header>
  <nav class="sub-nav" aria-label="Sections"><ul class="sub-nav__list"><li><a class="sub-nav__link" href="#products"></a></li><!-- ×6 --></ul></nav>
  <main id="main">
    <section class="hero" id="hero" aria-labelledby="hero-title">
      <div class="hero__matrix" aria-hidden="true"></div>
      <div class="hero__noise" aria-hidden="true"></div>
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="hero__fade" aria-hidden="true"></div>
      <div class="hero__content">
        <span class="popbadge popbadge--violet"><span class="popbadge__dot"></span></span>
        <h1 class="h1 hero__title" id="hero-title"></h1>
        <p class="body-16 hero__lede"></p>
        <div class="hero__cta"><a class="btn btn--bold btn--lg" href="#start"></a><a class="btn btn--outline btn--lg" href="#products"><svg class="icon-arrow"></svg></a></div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-art__card hero-art__card--back"></div>
          <div class="hero-art__card hero-art__card--mid"></div>
          <div class="hero-art__card hero-art__card--front">
            <div class="hero-art__head"><span class="hero-art__avatar"></span><span class="hero-art__lines"><i></i><i></i></span><span class="chip chip--success"></span></div>
            <div class="hero-art__balance"><span class="hero-art__amount"></span><span class="hero-art__unit"></span></div>
            <div class="hero-art__actions"><span class="chip"></span><span class="chip"></span><span class="chip"></span></div>
          </div>
        </div>
      </div>
    </section>
    <section class="proof" id="proof" aria-label="">
      <p class="body-18 proof__line"><strong></strong></p>
      <div class="marquee" data-animate="true" style="--speed: 26s">
        <ul class="marquee__track"><li class="marquee__item"></li><!-- ×8, then ×8 clones aria-hidden --></ul>
      </div>
    </section>
    <section class="products" id="products" aria-labelledby="products-title">
      <h2 class="visually-hidden" id="products-title"></h2>
      <article class="card card--raised product" data-theme-art="wallets">
        <div class="product__art" aria-hidden="true"><span class="art-shape art-shape--a"></span><span class="art-shape art-shape--b"></span><span class="art-noise"></span><span class="art-fade"></span><div class="art-ui"></div></div>
        <div class="product__body">
          <span class="popbadge popbadge--violet popbadge--eyebrow"></span>
          <h3 class="h3"></h3>
          <p class="body-16"></p>
          <div class="product__cta"><a class="btn btn--indigo" href="#start"></a><a class="text-link" href="#start"><svg class="icon-arrow"></svg></a></div>
        </div>
      </article>
      <!-- payments, indexer -->
    </section>
    <section class="verticals" id="verticals" aria-labelledby="verticals-title">
      <div class="section-head"><span class="popbadge popbadge--violet popbadge--eyebrow"></span><h2 class="h2" id="verticals-title"></h2><p class="body-16"></p></div>
      <ul class="verticals__grid"><li><a class="vcard vcard--gaming" href="#start"><h3 class="h5"></h3><p class="body-14"></p><svg class="icon-arrow"></svg></a></li><!-- defi, stablecoins, chains --></ul>
    </section>
    <section class="story" id="story" aria-labelledby="story-title">
      <h2 class="visually-hidden" id="story-title"></h2>
      <div class="story__panel">
        <div class="story__brand"><p class="story__logo"></p><dl class="story__stats"><div><dt></dt><dd></dd></div><div><dt></dt><dd></dd></div></dl></div>
        <figure class="story__quote"><svg class="story__mark"></svg><blockquote><p class="body-20"></p></blockquote><figcaption class="story__by"></figcaption><a class="text-link text-link--inverse" href="#start"></a></figure>
      </div>
    </section>
    <section class="start" id="start" aria-labelledby="start-title">
      <div class="start__glow" aria-hidden="true"></div><div class="start__scrim" aria-hidden="true"></div>
      <div class="start__content"><h2 class="h2" id="start-title"></h2><p class="body-18"></p><div class="start__cta"><a class="btn btn--bold btn--lg" href="#start"></a><a class="btn btn--subtle btn--lg" href="#top"></a></div></div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="site-footer__art" aria-hidden="true"></div>
    <div class="site-footer__inner">
      <div class="site-footer__top"><a class="wordmark wordmark--inverse" href="#top"></a><p class="body-14"></p></div>
      <div class="site-footer__cols"><div class="fcol"><h2 class="fcol__title"></h2><ul><li><a class="fcol__link" href="#"></a></li></ul></div><!-- ×5 --></div>
      <p class="site-footer__fine"><a href="#"></a></p>
    </div>
  </footer>
  <script src="../../js/sequence/script.js" defer></script>
</body>
```

---

## Components

### Wordmark (`a.wordmark`)

- **Anatomy:** `a.wordmark > span.wordmark__text` — copy `brand.name`,
  Inter 700, 20px, `letter-spacing: -0.02em` (spec), `--text-primary`
  (inverse variant: white). Optional decorative `span.wordmark__glyph`
  (spec): 18×18 `border-radius: 5px; background: var(--brand-gradient);`
  margin-right 8px — a plain gradient square, not the original mark.
- **Height:** 24px row; `display: inline-flex; align-items: center`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | none | none | `opacity var(--dur-fast) var(--ease-default)` |
| Hover | none | same | none | none; `opacity: 0.8` | same |
| Focus-visible | none | same | `outline: var(--focus-ring); outline-offset: 4px; border-radius: 4px` | none | — |
| Active | none | same | none | none; `opacity: 0.8` | — |
| Current | n/a | n/a | n/a | n/a | n/a |

### Button (`.btn`, observed `data-component="button"`)

- **Base:** `display: inline-flex; align-items: center; justify-content: center;
  gap: var(--space-2); padding: 8px 16px; min-height: 40px (spec);
  font: 500 15px/1.4 var(--font-sans); white-space: nowrap;
  border: 1px solid transparent; border-radius: var(--radius-pill);
  transition: opacity var(--dur-fast) var(--ease-default); text-decoration: none; cursor: pointer;`
- **Sizes:** default (above); `.btn--lg` (spec, hero/end CTA):
  `min-height: 48px; padding: 12px 24px; font-size: 16px;`
  `.btn--square`: `min-height: 48px; padding: 8px 12px; border-radius: var(--radius-xl);`
- **Variants:**

| Variant | Background | Text | Border |
| --- | --- | --- | --- |
| `.btn--bold` | `var(--brand-gradient)` | `#FFFFFF` | transparent |
| `.btn--outline` | transparent | `var(--text-primary)` | `1px solid rgba(0, 0, 0, 0.15)` (dark theme `rgba(255,255,255,0.1)`) |
| `.btn--subtle` | `rgba(255, 255, 255, 0.1)` | `#FFFFFF` | `1px solid rgba(255, 255, 255, 0.02)` |
| `.btn--raised` | `var(--bg-elevated)` | `var(--text-primary)` | `var(--border)` + `box-shadow: var(--shadow-raised)` |
| `.btn--transparent` | transparent | `currentColor` | transparent |
| `.btn--indigo` | `#615FFF` | `#FFFFFF` | transparent (observed product-card CTA color) |

- **States (all variants):**

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | per variant | per variant | per variant | none | `opacity 150ms cubic-bezier(0.4, 0, 0.2, 1)` |
| Hover | unchanged | unchanged | unchanged | none; `opacity: 0.8` | same |
| Focus-visible | unchanged | unchanged | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` + `opacity: 0.8` (observed opacity; outline is the build's improvement) | none | same |
| Active / pressed | unchanged | unchanged | unchanged | none; `opacity: 0.8` | same |
| Disabled (`[aria-disabled="true"]`, `:disabled`) | unchanged | unchanged | unchanged | `opacity: 0.2; pointer-events: none` | — |

- **Do not** add scale, translate, shadow or background-color changes on hover.

### Nav trigger and nav link (`.nav-trigger`, `.nav-link`)

- **Anatomy:** `button.nav-trigger > span + svg.icon-chevron` (20px,
  `transform: rotate(90deg)`); `a.nav-link`. Both: `font: 500 15px/1.4
  var(--font-sans); color: var(--text-primary); padding: 8px 4px;
  border-bottom: 2px solid transparent; background: none;`

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-primary` | bottom 2px transparent | chevron `rotate(90deg)` | `opacity 150ms`, chevron `transform 150ms var(--ease-default)` |
| Hover | none | same, `opacity: 0.8` | same | — | same |
| Focus-visible | none | same | `outline: var(--focus-ring); outline-offset: 2px; border-radius: 4px` | — | — |
| Active / open (`aria-expanded="true"`) | none | `--text-primary` | same | chevron `rotate(-90deg)` | same |
| Current (`aria-current="page"`) | none | `#6D28D9` | bottom `2px solid #6D28D9` | — | — (never on the homepage) |

### Dropdown (`div.dropdown`)

- **Box:** `position: absolute; top: calc(100% + 8px); left: 50%;
  transform: translateX(-50%); min-width: 240px; padding: var(--space-2);
  background: var(--bg-elevated); border: 1px solid var(--border);
  border-radius: var(--radius-xl); box-shadow: var(--shadow-dropdown);
  z-index: var(--z-20);` (Radix popper in the original; position is spec).
- **Items:** `a.dropdown__link` — `display: block; padding: 10px 12px;
  border-radius: var(--radius-lg); font: 500 15px/1.4 var(--font-sans);
  color: var(--text-primary);`
- **Motion:** open: `opacity 0 → 1`, `translateX(-50%) translateY(-4px) → translateX(-50%) translateY(0)`,
  150ms `--ease-default` (observed `data-entering`/`data-exiting` lifecycle).

| State (item) | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-primary` | none | none | `background-color 150ms` |
| Hover | `--bg-subtle` | `--text-primary` | none | none | same |
| Focus-visible | `--bg-subtle` | same | `outline: var(--focus-ring); outline-offset: -2px` | none | — |
| Active | `--bg-subtle` | `#6D28D9` | none | none | — |
| Disabled | n/a | n/a | n/a | n/a | n/a |

### Theme toggle (`button.theme-toggle`)

- 36×36 circle (`border-radius: var(--radius-pill); border: 1px solid var(--border);
  background: transparent; color: var(--text-primary);`), icon 18px.
  Light theme shows `.icon-sun`, dark shows `.icon-moon`.
  `aria-pressed="true"` in dark; `aria-label` = `a11y.theme`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-primary` | `1px solid var(--border)` | none | `opacity 150ms` |
| Hover | same | same | same | `opacity: 0.8` | same |
| Focus-visible | same | same | `outline: var(--focus-ring); outline-offset: 2px` | — | — |
| Active | same | same | same | `opacity: 0.8` | — |
| Pressed (dark) | same | `#FFFFFF` | `rgba(255,255,255,0.1)` | — | — |

### Popbadge (`.popbadge`, observed `data-component="popbadge"`)

- **Base:** `display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 12px; border-radius: var(--radius-lg);
  font: 700 14px/1.2 var(--font-sans);`
- **Variants:** `--violet` → `background: var(--violet-tint); color: var(--violet-text);`
  (observed text `#7F22FE`; build darkens to `#6D28D9` for 5.11:1).
  `--white` → `background: rgba(255, 255, 255, 0.75); color: var(--violet-text);
  box-shadow: var(--shadow-badge-white); backdrop-filter: blur(16px);`
  `--eyebrow` → `font-size: 12px; padding: 2px 6px; border-radius: 5.6px;`
  `--small` → `font-size: 10px; text-transform: uppercase; padding: 2px 6px; border-radius: 4px;`
- **Dot:** `.popbadge__dot` 6×6 circle `background: currentColor`,
  `animation: seq-pulse 2s var(--ease-pulse) infinite` (spec use of the
  observed `pulse` keyframes).
- **States:** static, not interactive (no hover/focus/active/disabled).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `rgba(127, 34, 254, 0.2)` | `#6D28D9` | none | none | none |
| Hover / focus / active / disabled | n/a (not interactive) | — | — | — | — |

### Card (`.card`, observed `data-component="card"`)

- **Base:** `display: flex; flex-direction: column; border: 1px solid var(--border);
  border-radius: var(--radius-card); overflow: hidden; background: var(--bg-elevated);`
- **`.card--raised`:** `box-shadow: var(--shadow-raised);`

### Product card (`article.card.card--raised.product`)

- **Anatomy:** `.product__art` (theme art) + `.product__body`.
- **Grid:** `display: grid; grid-template-columns: 1fr;` ≥768
  `repeat(2, minmax(0, 1fr))`; `min-height: 440px` at ≥768 (spec).
- **`.product__art`:** `position: relative; overflow: hidden;
  aspect-ratio: 4 / 3` (<768; ≥768 `aspect-ratio: auto; min-height: 100%`);
  layered children stacked with `grid-area: 1 / 1` (observed
  `*:col-start-1 *:row-start-1`). Recipe: Substitution plan.
- **`.product__body`:** `display: flex; flex-direction: column;
  justify-content: center; align-items: flex-start; gap: var(--space-4);
  padding: var(--space-8)` (<768) / `var(--space-10)` (≥768);
  `max-width: var(--content-narrow);` text left-aligned inside the card
  (spec: cards are left-aligned, unlike the centered hero).
  Children: eyebrow popbadge; `h3.h3` (`--fs-h3`, 600, `--text-primary`);
  `p.body-16` `--text-secondary`; `.product__cta` (flex, gap 16px, wrap,
  margin-top `--space-2`) with `a.btn.btn--indigo` and `a.text-link`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | `--bg-elevated` | `--text-primary` | `1px solid var(--border)`, `--shadow-raised` | none | none |
| Hover | unchanged (cards are not links) | — | — | none | — |
| Focus-within | unchanged | — | inner controls show their own rings | none | — |
| Active / disabled | n/a | — | — | — | — |

### Text link (`a.text-link`)

- `display: inline-flex; align-items: center; gap: 6px; font: 500 15px/1.4 var(--font-sans);
  color: var(--text-link); text-decoration: underline; text-decoration-color: transparent;
  text-underline-offset: 4px; transition: text-decoration-color 150ms var(--ease-default);`
  Inverse variant: `color: #FFFFFF`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#615FFF` | underline transparent | arrow `translateX(0)` | as above |
| Hover | none | same | `text-decoration-color: #6C00F6` (observed `hover:decoration-brand-primary`) | arrow `translateX(2px)` (spec) | 150ms |
| Focus-visible | none | same | `outline: var(--focus-ring); outline-offset: 2px; border-radius: 4px` | — | — |
| Active | none | `#6D28D9` | underline visible | — | — |
| Disabled | n/a | — | — | — | — |

### Vertical card (`a.vcard`)

- **Box:** `display: flex; flex-direction: column; justify-content: flex-end;
  gap: var(--space-2); min-height: 240px; padding: var(--space-6);
  border-radius: var(--radius-card); color: #FFFFFF; position: relative; overflow: hidden;
  border: 1px solid var(--border-dark);`
  background `linear-gradient(135deg, var(--g-X-a), var(--g-X-b))` for X
  = gaming / defi / stable / chains.
- **Decoration:** `::before` — matrix of 4px dots: `background-image:
  radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1.5px);
  background-size: 16px 16px; mask-image: linear-gradient(to bottom, #000000, transparent 70%);`
  inset 0 (spec, echoes the hero matrix).
- **Contents:** `h3.h5` (white), `p.body-14` (`--text-inverse-80`),
  `svg.icon-arrow` 16px at `position: absolute; top: 24px; right: 24px`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | theme gradient | white | `1px solid rgba(255,255,255,0.1)` | arrow `translateX(0)` | `opacity 150ms`, arrow `transform 150ms` |
| Hover | same | same | border `1px solid rgba(255,255,255,0.2)` (spec) | card opacity stays 1; arrow `translate(2px, -2px)` | 150ms |
| Focus-visible | same | same | `outline: 2px solid #A684FF; outline-offset: 2px` | as hover | — |
| Active | same | same | same | arrow `translate(1px,-1px)` | — |
| Disabled | n/a | — | — | — | — |

### Marquee (`div.marquee`, observed `data-component="marquee"`, CSS flavour)

- **Box:** `overflow: hidden; position: relative; mask-image:
  linear-gradient(to right, transparent, #000000 64px, #000000 calc(100% - 64px), transparent);`
  (≥768: 160px).
- **Track:** `ul.marquee__track { display: flex; width: max-content;
  gap: var(--space-12); animation: seq-scroll-left var(--speed) linear infinite forwards; }`
  The track holds the 8 items twice (second set `aria-hidden="true"`),
  so `translateX(-50%)` loops seamlessly.
- **Item:** `li.marquee__item` — text logo: Inter 600, 20px,
  `letter-spacing: -0.01em`, `color: var(--text-muted)`, opacity 0.7,
  `display: inline-flex; align-items: center; gap: 8px; height: 40px;`
  preceded by a 20×20 decorative shape (`.marquee__shape`, circle /
  square / triangle via `border-radius` or `clip-path`, `background: currentColor`).
- **Pause:** `.marquee:hover .marquee__track, .marquee:focus-within .marquee__track { animation-play-state: paused; }` (spec).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `#45556C` @ 0.7 | none | track scrolling | keyframes |
| Hover | none | same | none | paused | — |
| Focus-visible | n/a (items not focusable) | — | — | — | — |
| Active / disabled | n/a | — | — | — | — |

### Chip (`.chip`, inside hero art)

- `display: inline-flex; align-items: center; gap: 6px; height: 28px;
  padding: 0 12px; border-radius: var(--radius-pill); background: var(--bg-subtle);
  font: 500 12px/1 var(--font-sans); color: var(--text-muted);`
  `.chip--success`: `background: rgba(0, 188, 125, 0.12); color: #007A55;`
  (spec) with a 6px `#00BC7D` dot. Decorative only.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Remix | 2.x | `entry.client-D7NJFvuQ.js`, `ReactDOM.hydrateRoot` | Route tree + hydration |
| React / React DOM | 18.x | `useState`, `useEffect`, `forwardRef`, `useId`, `createPortal` in chunks | UI |
| Radix UI (Popper, DismissableLayer) | 1.x | `data-radix-popper-content-wrapper`, `DismissableLayer`, `PopperContent` in `index-D6Di3smm.js` | Dropdown positioning, Escape/outside-click dismissal |
| Floating UI (react-dom) | 1.x | `floating-ui.react-dom-C40icg98.js` (23,838 B) | Positioning middleware |
| Tailwind CSS | 4.1.16 | license header in `tailwind-B2rDFkA9.css`; `@layer`, `@property`, `color-mix` | All styling |
| Zod | 3.x | `ZodError-Cjpc-MGv.js` (117,088 B) | Form validation |
| js-cookie | 3.0.5 | license comment in `root-DtiJywcg.js` | Theme + analytics cookies |
| useColorScheme hook | in-house | `useColorScheme-DPzDulpU.js` (242 B) | Writes `data-theme` |
| react-gtm helper | 0.x | `useGTM` in `root-DtiJywcg.js` | GTM events |
| Databeat | vendor | `databeat-Bzh_PXhf.js` (15,877 B) | Analytics |
| Google reCAPTCHA v3 | — | `recaptcha/api.js?render=…` | Invisible badge |
| Google Tag Manager / gtag (Ads, GA4) | — | `googletagmanager.com/gtm.js`, `gtag/js` | Tracking |
| ID5 sync, LinkedIn Insight | — | `id5-api.js`, `insight.min.js` | Ad tracking |
| Medium widget, Twitter widget iframe | — | chunk name, iframe | Blog embeds |

**Not detected:** GSAP, Framer Motion, Lottie, Three.js, WebGL, Barba,
Swup. Motion is CSS plus SVG `<animate>`.

**Build allowances:**

- No libraries. The build is vanilla JS (spec): dropdowns, theme toggle,
  dot matrix and marquee need no framework.
- MUST NOT load React, Radix, Tailwind's CDN/play script, analytics,
  tag managers, reCAPTCHA or any third-party script.
- With JS disabled: the page renders in light theme; dropdown panels
  stay `hidden` but their trigger buttons are hidden too
  (`html:not(.js) .has-menu { display: none }`) and the sub-nav
  remains usable at <1024; the hero shows the static noise + glow
  without matrix squares; the marquee (pure CSS) still scrolls.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `spin` | `css/tailwind-B2rDFkA9__c1b50d50.css:~13430` | 1s | `linear infinite` | `animate-spin` loaders (not on `/`; not built) |
| `pulse` | `…:~13433` | 2s | `cubic-bezier(0.4, 0, 0.6, 1) infinite` | `animate-pulse`; build: popbadge dot as `seq-pulse` |
| `scroll-left` | `…:~13436` | 26s (`--speed`) | `linear infinite forwards` | brand marquee `data-animate="true"`; build: `seq-scroll-left` |
| `seq-breathe` | (spec) build CSS, from the observed SVG `<animate values="0.1;0;0.1">` | 2.4s / 3.6s / 4.8s | `linear` infinite | hero matrix squares |
| `seq-dropdown-in` | (spec) | 150ms | `var(--ease-default)` | dropdown open |

```css
/* observed bodies (renamed with seq- prefix) */
@keyframes seq-spin { to { transform: rotate(360deg); } }
@keyframes seq-pulse { 50% { opacity: 0.5; } }
@keyframes seq-scroll-left { to { transform: translateX(-50%); } }

/* (spec) written for the build */
@keyframes seq-breathe {
  0%, 100% { opacity: var(--o, 0.1); }
  50%      { opacity: 0; }
}
@keyframes seq-dropdown-in {
  from { opacity: 0; transform: translateX(-50%) translateY(-4px); }
  to   { opacity: 1; transform: translateX(-50%) translateY(0); }
}
```

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| SVG SMIL `<animate>` | rect `opacity` `values="0.1;0;0.1"`, `dur` 2.4s / 3.6s / 4.8s, `repeatCount="indefinite"` | load | In `svgs/matrix__ae6c4025.svg` (4096×2288); desynchronised "breathing" grid |
| Radix lifecycle | `data-entering` → `data-entered` → `data-exiting` → `data-exited`; variants like `data-entering:translate-x-0`, `data-exiting:translate-x-16` | popper mount/unmount | Dropdown/popover transitions |
| CSS transition | chevron `rotate-90 in-inert:-rotate-90 transition-all` | disclosure open | Chevron swing |

Build timelines (spec):

**Dot matrix build (on `DOMContentLoaded` and debounced resize):**

| Step | Start ms | Dur ms | Selector | Property from → to | Easing | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | — | `.hero__matrix` | inject `<svg>` sized to hero, `rect` every 64px (12×12, `rx="3"`) | — | — |
| 2 | 0 | 2400 / 3600 / 4800 | `rect.b-a / .b-b / .b-c` (45 % of rects, split evenly, seeded random) | opacity `var(--o)` → 0 → `var(--o)` (`seq-breathe`) | linear | `animation-delay` random 0–4800ms (negative) |
| 3 | 0 | — | remaining `rect` (static) | opacity 0.04 | — | — |

**Dropdown open:** step 1 (0ms) remove `hidden`, set `aria-expanded="true"`;
step 2 (0ms, 150ms) `seq-dropdown-in`; chevron `rotate(90deg) → rotate(-90deg)`
150ms. **Close:** opacity 1 → 0, 100ms, then `hidden`.

**Theme switch:** no animation (instant swap of `data-theme`), matching
the observed hard swap; `color-scheme` updates scrollbars.

### Page transitions

None. The original does hard cuts between Remix routes; the sample is
one page. In-page anchors scroll with `scroll-behavior: smooth` (spec)
and `scroll-margin-top: 96px` on sections (≥768; 56px below) so the
sticky header never covers a heading.

---

## Behavior & State

### Boot

- **Elements:** `html`.
- **State:** add `html.js` as the first statement. `reduced =
  matchMedia("(prefers-reduced-motion: reduce)")`.
- **Pseudo-code:** `initTheme(); initDropdowns(); initMatrix();
  initMarquee(); initYear();` each wrapped in `try { … } catch (e) {
  console.warn(e); }`.

### Theme toggle

- **Elements:** `html`, `.theme-toggle`.
- **State:** `theme` = `localStorage.getItem("seq-theme")` if it is
  `"light"` or `"dark"`, else `"light"` (observed default light; the
  build does NOT follow `prefers-color-scheme`, spec).
- **Events:** click → `theme = theme === "dark" ? "light" : "dark"` →
  `document.documentElement.dataset.theme = theme` →
  `localStorage.setItem("seq-theme", theme)` (in `try`) →
  `aria-pressed = theme === "dark"` → update `<meta name="theme-color">`
  to `#FFFFFF` / `#000000`.
- **Pseudo-code:** to avoid a flash, an inline `<script>` in `<head>`
  (3 lines) reads `localStorage` and sets `data-theme` before paint;
  `script.js` then wires the button.
- **Edge cases:** storage blocked → keep in-memory state.

### Dropdowns

- **Elements:** `.nav-trigger`, `.dropdown`, `.has-menu`.
- **State:** `openId = null`. Only ONE dropdown may be open at a time
  (the v1 build left both open and overlapping).
- **Events:**
  - `click .nav-trigger` → if its panel is open, close it; else close
    any open panel, then open this one.
  - `pointerenter .has-menu` (only when `matchMedia("(hover: hover)")`)
    → open after 0ms; `pointerleave .has-menu` → close after 150ms
    unless the pointer re-enters (clear timer).
  - `keydown Escape` (document) → close open panel and focus its trigger.
  - `keydown ArrowDown` on an open trigger → focus first link in panel;
    ArrowDown/ArrowUp inside panel move focus; Home/End jump.
  - `click` outside `.has-menu` → close.
  - `focusout .has-menu` where `relatedTarget` is outside → close.
- **Pseudo-code (open):** `panel.hidden = false; trigger.setAttribute("aria-expanded","true");
  panel.classList.add("is-open")` (animation `seq-dropdown-in`).
- **Edge cases:** resize below 1024 → close all (nav hidden);
  reduced motion → no animation; touch → click only.

### Dot matrix

- **Elements:** `.hero__matrix`, `#hero`.
- **State:** `cell = 64`, `size = 12`, `radius = 3`.
- **Pseudo-code:**
  1. `w = hero.clientWidth; h = hero.clientHeight;`
  2. `cols = Math.ceil(w / cell) + 1; rows = Math.ceil(h / cell) + 1;`
     cap total at 600 rects (if exceeded, `cell = 80`).
  3. Build an SVG string: `<svg width="100%" height="100%" viewBox="0 0 w h"
     preserveAspectRatio="xMidYMid slice">` + for each cell
     `<rect x="c*cell + 26" y="r*cell + 26" width="12" height="12" rx="3" class="…" style="--o:0.1;animation-delay:-Xs"/>`.
  4. Class: random `b-a` / `b-b` / `b-c` for 45 % of rects, none for the
     rest. Use a seeded PRNG (`mulberry32(7)`) so layouts are stable.
  5. `rect { fill: var(--matrix-dot); opacity: 0.04; }`
     `rect.b-a { animation: seq-breathe 2.4s linear infinite; }` etc.
  6. Rebuild on resize (debounced 200ms) only if width changed by > 64px.
- **Edge cases:** reduced motion → no animation classes (all static at
  0.06); dark theme → `--matrix-dot: #FFFFFF`; no JS → no matrix.

### Marquee

- **Elements:** `.marquee`, `.marquee__track`.
- **Pseudo-code:** CSS-only. JS duplicates the 8 `li` items once,
  setting `aria-hidden="true"` on the copies (or the HTML ships both
  sets; either is fine).
- **Edge cases:** reduced motion → `animation: none; flex-wrap: wrap;
  justify-content: center; width: auto;` and the clones hidden.

### Sticky offsets

- `section[id] { scroll-margin-top: 112px; }` at ≥1024 (80 header +
  32), `136px` at 768–1023 (80 + 48 sub-nav + 8), `56px` at <768
  (48 sub-nav + 8).

### Footer year

- `.js-year` span text = `new Date().getFullYear()`.

---

## Assets

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |
| — | — | — | — | None observed. |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| Inter | 400, 500, 600, 700 | woff2 | Google Fonts CDN (no `<link>` survived the dump) | No |
| Roboto Mono | 400 | woff2 | `tools/tmp/sequence/playwright/fonts/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3yUBA__fb5169d9.woff2` (40,128 B) | Google CSS2 file cached in dump |
| System mono | — | — | CSS stack | n/a |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `…/playwright/images/home-hero@2x__20d68ec2.webp` | WebP | intrinsic, not measured | 48,526 B | `https://sequence.xyz/home-hero@2x.webp` | Hero illustration |
| `…/playwright/images/home-footer@2x__facaf6f2.webp` | WebP | footer-wide | 100,870 B | `/home-footer@2x.webp` | Footer dark backdrop (preloaded) |
| `…/playwright/images/payments-hero@2x__e4d7e01a.webp` | WebP | card | 95,570 B | `/products-payments/payments-hero@2x.webp` | Payments card |
| `…/playwright/images/indexer-hero@2x__3e777f1f.webp` | WebP | card | 64,810 B | `/products-indexer/indexer-hero@2x.webp` | Indexer card |
| `…/playwright/images/wallets-demo-sign-in@2x__a904f980.webp` | WebP | card | 103,132 B | `/products-wallets/wallets-demo-sign-in@2x.webp` | Wallets card (sign-in UI) |
| `…/playwright/images/bkgr-somnia__b5a5516b.webp` | WebP | block | 125,258 B | case-study background | Story panel |
| `…/playwright/images/logo-somnia__9fcd7a21.webp` | WebP | logo | 17,472 B | `/customer-stories/logo-somnia.webp` | Story client logo |
| `…/playwright/images/bg-noise@2x__df933916.webp` | WebP | tile | 816 B | `/bg-noise@2x.webp` | Noise, `mix-blend-multiply` over card art |
| `…/playwright/images/brand-tapnation__c421e5d5.webp` | WebP | logo | 4,614 B | `/products-indexer/brand-tapnation.webp` | Partner logo |
| `…/playwright/images/logo_48__c1452452.png` | PNG | 48×48 | 2,228 B | — | Favicon alt |
| `…/playwright/images/preview-sequence-home__35e339ff.png` | PNG | OG | — | `/preview-sequence-home.png` | OG preview |
| `…/images/*.webp` (24 files) | WebP | 32×32 | ~2 KB each | `/chains/<hash>-32x32.webp` | Chain token icons |

### SVGs & icons

- `svgs/sequence-wordmark__4fcc3778.svg` (124×16, 10,670 B) and
  `sequence-wordmark-light__fafaebc9.svg` (10,684 B) — logo lockups.
- `svgs/matrix__ae6c4025.svg` — 4096×2288 dot matrix, each `rect` with its
  own `<animate attributeName="opacity">` (`dur` 2.4s, 3.6s, 4.8s …).
- `svgs/favicon__55f1b0ec.svg` — 512×512 with embedded PNG.
- `svgs/brand-*.svg` — 11 partner/chain wordmarks, 1.8–9.8 KB each.
- One inline chevron/arrow SVG in the visible markup; product-card
  decorative SVGs injected by `Marquee-D8SmDYXf.js`; hero background SVG
  rendered at 1662×1662, offset `top: -420px; left: -420px`.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| — | — | None observed. |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Sequence wordmark SVG | Text wordmark | `brand.name`, Inter 700 20px, `letter-spacing: -0.02em`; optional 18×18 radius-5 square filled `linear-gradient(to right, #6C00F6, #4F46E5)`. Never trace the logo. |
| `matrix.svg` animated grid | JS-generated SVG of rects | Behavior → Dot matrix: 12×12 rects, `rx="3"`, every 64px, fill `#0F172A`, opacity 0.04 static / 0.1↔0 breathing on 2.4/3.6/4.8s. |
| `bg-noise@2x.webp` | SVG turbulence data URI | `background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size: 160px 160px; mix-blend-mode: multiply;` |
| Hero glow | Radial gradient div | Page Blueprint §4 layer 3 recipe. |
| `home-hero@2x.webp` | `.hero-art` stacked cards (HTML/CSS) | Container `position: relative; aspect-ratio: 16 / 9`. `.hero-art__card` all `position: absolute; border-radius: 20px; border: 1px solid var(--border); background: var(--bg-elevated); box-shadow: var(--shadow-raised);`. `--back`: `inset: 8% 22% 18% 22%; transform: translateY(-10%) scale(0.88); opacity: 0.5;` `--mid`: `inset: 8% 18% 14% 18%; transform: translateY(-5%) scale(0.94); opacity: 0.8;` `--front`: `inset: 8% 14% 10% 14%; padding: 24px; display: flex; flex-direction: column; gap: 20px; text-align: left;` Head row: 36px avatar circle `background: linear-gradient(135deg, #FB64B6, #2B7FFF)`, two grey lines (`height: 8px; border-radius: 4px; background: var(--bg-subtle)`, widths 120px / 80px), `.chip.chip--success` copy `art.status`. Balance: `art.amount` Inter 700 40px `tabular-nums` `--text-primary`; `art.unit` 14px `--text-secondary`. Actions: three `.chip` copy `art.a1..3`. Below the front card a 2px ring: `.hero-art::after { content: ""; position: absolute; width: 120px; height: 120px; right: 9%; bottom: 2%; border-radius: 50%; border: 6px solid transparent; background: linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(135deg, #6C00F6, #4F46E5) border-box; }` (dark theme: padding-box `#0B0B12`). |
| Wallets card art (`wallets-demo-sign-in@2x.webp` + theme SVG) | Gradient shapes + mini sign-in UI | `.product__art` background `#FFFFFF` (dark: `#0B0B12`). `.art-shape--a`: `width: 70%; aspect-ratio: 1; border-radius: 50%; left: -10%; top: 10%; background: linear-gradient(135deg, #FB64B6, #2B7FFF); filter: blur(var(--blur-3xl)); opacity: 0.55;` `.art-shape--b`: `width: 55%; aspect-ratio: 1; border-radius: 40%; right: -12%; bottom: -15%; background: linear-gradient(315deg, #FB64B6, #2B7FFF); filter: blur(40px); opacity: 0.45;` `.art-noise` = noise recipe at 0.5 opacity multiply. `.art-fade` = `var(--g-fade)` on bottom 40 %. `.art-ui` = centered white card 260×180, radius 16, border `var(--border)`, shadow `var(--shadow-raised)`, holding three stacked 36px-high pill rows (`background: var(--bg-subtle)`) and one 36px gradient pill (`var(--brand-gradient)`). |
| Payments card art | Same layout, payments colors | Shapes use `#00D492` → `#615FFF`; `.art-ui` shows two rows "From"/"To" as 48px rows with 24px colored circles (`#00D492`, `#615FFF`) and a centered 32px circle with an arrow icon between them. |
| Indexer card art | Same layout, indexer colors | Shapes use `#51A2FF` → `#8B5CF6`; `.art-ui` shows a 6-row table: each row 24px high with three grey bars (widths 30 % / 40 % / 20 %) and a 6px dot (`#00BC7D`). |
| Partner/chain logos (marquee, 11 SVG + 24 WebP) | Text logos with simple shapes | `proof.logo.1..8` fictional names; 20×20 shape before each (circle, square radius 4, triangle `clip-path: polygon(50% 0, 100% 100%, 0 100%)`, diamond `rotate(45deg)` square) cycling in that order. |
| `bkgr-somnia.webp` | Radial violet glow | Page Blueprint §8 `::before` recipe. |
| `logo-somnia.webp` | Text logo | `story.client`, Inter 700 24px white. |
| `home-footer@2x.webp` | Gradient backdrop | `.site-footer__art { position: absolute; inset: 0; background: radial-gradient(80% 60% at 15% 0%, rgba(50, 30, 72, 0.9), rgba(0, 0, 0, 0) 70%), radial-gradient(60% 50% at 100% 100%, rgba(79, 70, 229, 0.35), rgba(0, 0, 0, 0) 70%), #000000; }` + `.site-footer { position: relative; }` and inner `position: relative; z-index: 1`. |
| Favicon | Inline SVG data URI | `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%236C00F6'/%3E%3C/svg%3E">` |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles

- **Opacity is the interaction.** Buttons, nav links, theme toggle and
  logo all change only `opacity` (1 → 0.8) over `--dur-fast` (150ms)
  with `--ease-default` `cubic-bezier(0.4, 0, 0.2, 1)` (Tailwind
  default). No scale, no lift, no color fades on buttons.
- **Ambient, not narrative.** The only continuous motion is the hero
  matrix breathing and the logo marquee. No scroll-triggered reveals,
  no parallax, no page transitions (all observed absent).
- **Durations:** 150ms micro (default), 400ms (`--dur-slow`) available
  for longer fades; marquee 26s per loop; breathing 2.4 / 3.6 / 4.8s.

### Specific behaviors

| Interaction | Property | From → to | Duration | Easing |
| --- | --- | --- | --- | --- |
| Button hover / focus / active | opacity | 1 → 0.8 | 150ms | `--ease-default` |
| Nav link hover | opacity | 1 → 0.8 | 150ms | `--ease-default` |
| Chevron on open | transform | `rotate(90deg)` → `rotate(-90deg)` | 150ms | `--ease-default` |
| Dropdown open | opacity; translateY | 0 → 1; -4px → 0 | 150ms | `--ease-default` |
| Dropdown item hover | background | transparent → `--bg-subtle` | 150ms | `--ease-default` |
| Text link hover | underline color; arrow | transparent → `#6C00F6`; 0 → 2px | 150ms | `--ease-default` |
| Vertical card hover | border color; arrow | 0.1 → 0.2 white; translate(2px, -2px) | 150ms | `--ease-default` |
| Matrix squares | opacity | 0.1 → 0 → 0.1 | 2.4 / 3.6 / 4.8s loop | linear |
| Popbadge dot | opacity | 1 → 0.5 → 1 | 2s loop | `--ease-pulse` |
| Marquee | translateX | 0 → -50% | 26s loop | linear |

Cursor: system default; `cursor: pointer` on buttons and links. The
header never changes on scroll (observed: no scroll-state class).

### Reduced motion

The original has none; the build adds:

```css
@media (prefers-reduced-motion: reduce) {
  .hero__matrix rect { animation: none !important; opacity: 0.06; }
  .marquee__track { animation: none; width: auto; flex-wrap: wrap; justify-content: center; row-gap: 16px; }
  .marquee__item[aria-hidden="true"] { display: none; }
  .popbadge__dot { animation: none; }
  .dropdown.is-open { animation: none; }
  html { scroll-behavior: auto; }
  * { transition-duration: 1ms !important; }
}
```

JS checks the same query before adding breathing classes in
`initMatrix()`.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Base | default | 16px | 1 (verticals 2, footer 2) | Header 64px not sticky; sub-nav sticky top 0; announce padded 16px; hero buttons full width; product art on top 4:3 |
| xs | `@media (min-width: 428px)` | 16px | — | Hero buttons side by side (`flex-direction: row; width: auto`) |
| sm | `@media (min-width: 640px)` | 32px | — | Headings step up (h1/h2 52px, h3 42px, h4 32px, h5 24px, h6 20px), line-heights 1.1/1.2 |
| md | `@media (min-width: 768px)` | 32px | product cards 2, verticals 4, footer 3 | Header sticky 80px; sub-nav sticky `top: 80px`; story 2-col; marquee fade 160px |
| lg | `@media (min-width: 1024px)` | 32px | footer 5 | Center nav + dropdowns shown; sub-nav hidden; announce fixed 64px tall |
| xl | `@media (min-width: 1280px)` | 32px | — | Hero art width capped at 880px (no change otherwise) |

Per section:

- **Announcement:** wraps freely below 1024; never truncated.
- **Header:** grid `1fr auto` below 1024 (wordmark | actions), `1fr auto 1fr` at ≥1024.
  Below 428 the header CTA text shortens to `cta.short`.
- **Hero:** centered at every width; `.hero__title` max 15ch at ≥640,
  none below; min-height drops to content at <768.
- **Products:** art above text (<768), side by side (≥768).
- **Verticals:** 2×2 → 4×1. Card min-height 200px (<768) / 240px.
- **Story:** stacked (<768) / `5fr 7fr` (≥768).
- **Footer:** 2 / 3 / 5 columns.
- **320px rule:** at 320×640 `document.documentElement.scrollWidth`
  MUST equal 320. Requirements: header actions fit (toggle 36 + gap 12 +
  CTA with `cta.short` ≤ 110px); hero art `width: 100%`; dropdowns are
  hidden below 1024; sub-nav scrolls inside itself (`overflow-x: auto`);
  marquee and glow are clipped by `overflow: hidden` parents; long
  strings use `overflow-wrap: anywhere` only in the footer fine print.
- **Touch:** dropdowns open on tap only (no hover intent); hover-only
  arrow nudges are skipped under `@media (hover: none)`; marquee pause
  on hover does not apply.

---

## Content & Voice

- **Tone:** confident, technical, optimistic; product-led statements
  rather than slogans.
- **Sentence length:** headlines 4–8 words; sub-copy one sentence of
  15–25 words, a benefit clause then a short feature list.
- **Capitalization:** sentence case everywhere (headings, buttons, nav).
- **Punctuation:** em-dash allowed in the announcement; no exclamation
  marks; no rhetorical questions; typographic apostrophes (’) in visible
  copy.
- **CTA vocabulary:** "Get started", "Read the docs", "Talk to us",
  "Learn more"-style plain verbs; the primary CTA label is the same
  everywhere on the page.

### Copy deck for the build

Original copy; client, partner and person names are fictional.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Sequence — sample homepage | 26 |
| `meta.description` | meta description | A study build of a developer-infrastructure homepage: gradient pills, a breathing dot grid, raised product cards and a dark footer. | 128 |
| `a11y.skip` | skip link | Skip to content | 15 |
| `a11y.announce` | announcement region label | Announcement | 12 |
| `a11y.home` | wordmark aria-label | Sequence home | 13 |
| `a11y.theme` | theme toggle aria-label | Toggle dark theme | 17 |
| `brand.name` | wordmark | Sequence | 8 |
| `announce.text` | announcement bar | We just shipped instant settlement across twelve more networks — | 64 |
| `announce.link` | announcement link | see what changed | 16 |
| `nav.products` | trigger | Products | 8 |
| `nav.products.1` | dropdown | Smart accounts | 14 |
| `nav.products.2` | dropdown | One-tap payments | 16 |
| `nav.products.3` | dropdown | Chain indexer | 13 |
| `nav.products.4` | dropdown | Builder console | 15 |
| `nav.solutions` | trigger | Solutions | 9 |
| `nav.solutions.1` | dropdown | Games | 5 |
| `nav.solutions.2` | dropdown | Finance apps | 12 |
| `nav.solutions.3` | dropdown | Stable assets | 13 |
| `nav.solutions.4` | dropdown | Networks | 8 |
| `nav.docs` | nav link | Docs | 4 |
| `nav.blog` | nav link | Blog | 4 |
| `nav.chains` | nav link | Chains | 6 |
| `subnav.1` … `subnav.6` | sub-nav | Accounts · Payments · Solutions · Stories · Docs · Chains | 6–9 each |
| `cta.primary` | bold buttons | Get started | 11 |
| `cta.short` | header CTA <428px | Start | 5 |
| `hero.badge` | hero popbadge | Fresh release | 13 |
| `hero.title` | `#hero h1` | Wallet rails for every app and every chain | 42 |
| `hero.lede` | hero paragraph | Give users accounts they never have to manage, move value between networks in one tap, and query clean on-chain data — all from one API. | 135 |
| `hero.cta2` | outline button | Browse the docs | 15 |
| `art.status` | hero art chip | Linked | 6 |
| `art.amount` | hero art | 2,480.16 | 8 |
| `art.unit` | hero art | USDX across four networks | 25 |
| `art.a1` / `art.a2` / `art.a3` | hero art chips | Send / Swap / Bridge | 4 / 4 / 6 |
| `proof.number` | strong inside proof line | 40 million | 10 |
| `proof.line` | proof paragraph | Trusted for {proof.number} on-chain actions a month by teams shipping real products. | 82 |
| `proof.logo.1` … `proof.logo.8` | marquee | Northwind Labs · Kitepoint · Orbitale · Fernway · Quanta Ridge · Bluebell Games · Halcyon Pay · Mosaic Grid | 7–14 each |
| `products.heading` | hidden h2 | Products | 8 |
| `product.1.badge` | card 1 eyebrow | Accounts | 8 |
| `product.1.title` | card 1 h3 | Sign-in that feels like any other app | 37 |
| `product.1.body` | card 1 body | Email or social login creates a self-custodial smart account in seconds, with gas handled for the user. | 104 |
| `product.1.cta` | card 1 button | Explore accounts | 16 |
| `product.1.link` | card 1 link | See the demo | 12 |
| `product.2.badge` | card 2 eyebrow | Payments | 8 |
| `product.2.title` | card 2 h3 | Pay from any chain, settle on yours | 35 |
| `product.2.body` | card 2 body | Users spend whatever token they hold; you receive the asset you want, routed and settled in one step. | 101 |
| `product.2.cta` | card 2 button | Explore payments | 16 |
| `product.2.link` | card 2 link | Read the guide | 14 |
| `product.3.badge` | card 3 eyebrow | Indexer | 7 |
| `product.3.title` | card 3 h3 | Every balance and event, already indexed | 40 |
| `product.3.body` | card 3 body | Query wallets, tokens and transfers across dozens of networks through one fast, consistent endpoint. | 100 |
| `product.3.cta` | card 3 button | Explore the indexer | 19 |
| `product.3.link` | card 3 link | View the schema | 15 |
| `verticals.badge` | eyebrow | Solutions | 9 |
| `verticals.title` | `#verticals h2` | Made for the apps people use | 28 |
| `verticals.lede` | sub-copy | The same building blocks, tuned for the way each kind of product moves value. | 77 |
| `vertical.1.title` / `.body` | gaming card | Games / Item stores, player wallets and rewards without a crypto detour. | 5 / 67 |
| `vertical.2.title` / `.body` | defi card | Finance apps / Gasless flows and batched actions for busy traders. | 12 / 50 |
| `vertical.3.title` / `.body` | stablecoins card | Stable assets / Checkout and payouts in digital dollars, globally. | 13 / 50 |
| `vertical.4.title` / `.body` | chains card | Networks / Launch with wallets, payments and data on day one. | 8 / 50 |
| `story.heading` | hidden h2 | Customer story | 14 |
| `story.client` | text logo | Lumora Chain | 12 |
| `story.stat.1.label` / `.value` | stat 1 | Accounts created / 1.2M | 16 / 4 |
| `story.stat.2.label` / `.value` | stat 2 | Time to launch / 6 weeks | 14 / 7 |
| `story.quote` | blockquote | We went from whiteboard to a live ecosystem wallet in six weeks, and our builders never had to think about keys. | 112 |
| `story.by` | figcaption | Dana Ortiz, Head of Platform, Lumora Chain | 42 |
| `story.link` | story link | Read the full story | 19 |
| `start.title` | `#start h2` | Start building today | 20 |
| `start.lede` | sub-copy | Free to try, with docs and starter kits for web, mobile and game engines. | 73 |
| `start.secondary` | subtle button | Talk to us | 10 |
| `footer.tagline` | footer top | Infrastructure for apps that move value on-chain. | 49 |
| `footer.col.1.title` / `.links` | column 1 | Products / Smart accounts, One-tap payments, Chain indexer, Builder console | — |
| `footer.col.2.title` / `.links` | column 2 | Solutions / Games, Finance apps, Stable assets, Networks | — |
| `footer.col.3.title` / `.links` | column 3 | Company / About, Careers, Contact, Press kit | — |
| `footer.col.4.title` / `.links` | column 4 | Resources / Docs, Blog, Status, Support, Partners | — |
| `footer.col.5.title` / `.links` | column 5 | Social / Code, Video, Community | — |
| `footer.fine` | fine print | This sample uses no cookies. © 2026 Sample build, not affiliated. | 64 |
| `footer.privacy` | fine-print link | Privacy | 7 |

---

## Information Architecture

| Route | Purpose | Sample behavior |
| --- | --- | --- |
| `/` | Homepage | the sample |
| `/products/wallets`, `/products/payments`, `/products/indexer` | Product pages (from cards and Products dropdown) | `#products` |
| `/chains` | Supported chains | nav "Chains" → `#proof` |
| `/blog` | Blog | nav "Blog" → `#story` |
| `/about`, `/careers`, `/contact` | Company (footer) | `href="#"` |
| `/partner-directory`, `/privacy`, `/terms` | Resources / legal (footer) | `href="#"` |
| External docs site (Docs, SDK, API reference, Guides) | Documentation | nav "Docs" → `#start` |
| External builder console, support centre, code host, social page, demo hub | Off-site | `href="#"` |

No in-page link has `aria-current`; all footer links are `href="#"`
placeholders and MUST NOT point to the original domain.

---

## Accessibility

- **Color contrast (computed):**

| Text | Background | Ratio | Passes |
| --- | --- | --- | --- |
| `#FFFFFF` | `#6C00F6` | 7.07 | AAA |
| `#FFFFFF` | `#4F46E5` | 6.29 | AA |
| `#020617` | `#FFFFFF` | 20.17 | AAA |
| `#62748E` | `#FFFFFF` | 4.76 | AA |
| `#45556C` | `#F1F5F9` | 6.92 | AA |
| `#6D28D9` | `#E5D3FF` (badge on white) | 5.11 | AA |
| `#7F22FE` | `#E5D3FF` | 4.24 | FAIL (original) — not used |
| `#FFFFFF` | `#615FFF` | 4.58 | AA |
| `#6D28D9` | `#FFFFFF` | 7.10 | AAA |
| `#FFFFFF` | `#321E48` / `#1C102B` | 14.84 / 18.13 | AAA |
| `#FFFFFF` | `#334155` (lightest vertical stop) | 10.35 | AAA |
| `#CCCCCC` (white 80 %) | `#000000` | 13.08 | AAA |
| `#808080` (white 50 %) | `#000000` | 5.32 | AA |
| `#90A1B9` | `#000000` (dark theme) | 7.98 | AAA |
| `#A684FF` | `#000000` (dark badge) | 7.37 | AAA |

- **Focus indicators:** original uses only `opacity: .8` on
  `:focus-visible` (too weak). Build: `:focus-visible { outline: 2px solid #6C00F6;
  outline-offset: 2px; }` (`#A684FF` in dark theme and on dark sections:
  `.verticals a, .story a, .start a, .site-footer a { outline-color: #A684FF; }`),
  keeping the observed opacity change too.
- **Keyboard:** skip link → announcement link → wordmark → Products
  trigger → Solutions trigger → Docs → Blog → Chains → theme toggle →
  header CTA → (sub-nav links <1024) → hero buttons → product card
  buttons/links → vertical cards → story link → end CTA buttons →
  footer links. Dropdowns: Enter/Space toggles, ArrowDown enters,
  Escape closes and returns focus, Tab out closes.
- **Landmarks:** `div.announce[role="region"]` labelled, `header`
  (banner), `nav[aria-label="Main"]`, `nav[aria-label="Sections"]`,
  `main#main`, one `section` per block with `aria-labelledby` (or
  `aria-label` for `#proof`), `footer` (contentinfo). Headings: one `h1`,
  `h2` per section (some visually hidden), `h3` for cards; footer column
  titles are `h2` (spec) because they label link groups.
- **Motion:** reduced-motion rules above; the marquee pauses on hover
  and focus-within; no autoplaying media.
- **Alt text:** no `<img>` in the build; all art is decorative
  `aria-hidden="true"`. The original left partner logos with empty alt
  and the hero image without alt; the build's text logos are real text.
- **Theme toggle:** `aria-pressed` reflects dark mode; label constant.
- **Target size:** all buttons ≥ 36×36 (toggle) / 40px high (buttons).

---

## Build Specification

### Files

- `showcase/html/sequence/index.html` — links `../../css/sequence/style.css`
  and `../../js/sequence/script.js` (two levels up, exactly).
- `showcase/css/sequence/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/sequence/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sequence — sample homepage</title>
  <meta name="description" content="(meta.description)">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%236C00F6'/%3E%3C/svg%3E">
  <script>try{var t=localStorage.getItem("seq-theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t;}catch(e){}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/sequence/style.css">
  <script src="../../js/sequence/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every string from the
   Copy deck; product cards in order wallets, payments, indexer;
   vertical cards gaming, defi, stablecoins, chains.
2. Paste the `:root` and `html[data-theme="dark"]` blocks verbatim.
3. Base: reset, `html { font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }`,
   `body { margin: 0; background: var(--bg-base); color: var(--text-primary); font-size: 16px; }`,
   `.visually-hidden`, `.skip-link`, `:focus-visible`, `.container`.
4. Type utilities `.h1`–`.h6`, `.body-12`–`.body-20` with the 640px step-up.
5. Components: `.btn` + variants, `.popbadge`, `.card`, `.text-link`,
   `.chip`, `.wordmark`, `.theme-toggle`.
6. Announcement bar and header (sticky, blur, hairline shadow, grid
   `1fr auto 1fr`), dropdown panels, sub-nav.
7. Hero layers (matrix container, noise, glow, fade) and centered
   content; hero art recipe.
8. Proof line and marquee (track duplicated, 26s).
9. Product cards with theme art recipes.
10. Verticals grid, story panel, end CTA, footer with backdrop.
11. Keyframes and reduced-motion block; responsive queries
    (428 / 640 / 768 / 1024 / 1280).
12. `script.js`: boot, theme toggle, dropdowns (single-open, Escape,
    arrows, outside click), dot matrix generator, marquee clones,
    footer year; every init in `try/catch` with `console.warn`.
13. Verify at 320, 375, 768, 1024, 1440 in both themes; run the tests.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site (including the original hero headline and partner names).
- Do not left-align the hero; it is a centered column.
- Do not open both dropdowns at once or let them overlap; one open
  panel at a time, centered under its trigger.
- Do not mark any nav link `aria-current` on the homepage (the v1 build
  marked "Docs" current).
- Do not add hover scale, lift or shadow to buttons; the only state
  change is `opacity: 0.8`.
- Do not use `#7F22FE` for 14px badge text on its 20 % tint (4.24:1);
  use `#6D28D9`.
- Do not place text over product-art gradients.
- Do not use a burger menu on small screens; use the scrolling sub-nav row.
- Do not load React, Tailwind CDN, analytics, reCAPTCHA or any script
  besides `script.js` (and the 1-line inline theme script).
- Do not change the header background on scroll.
- Do not use letter-spacing on headings or weights outside 400–700.
- Do not use any font except Inter (and the system mono stack).
- Do not add scroll-reveal animations to sections (none observed).

---

## Acceptance Criteria

### Visual

- [ ] `.announce` background computes to `rgb(108, 0, 246)`, text white 14px Inter 400, and the bar is 64px tall at 1440 wide.
- [ ] At 1440, `.site-header` is 80px tall, background `rgba(255, 255, 255, 0.8)`, `backdrop-filter: blur(12px)`, box-shadow equal to `--shadow-header`.
- [ ] `.btn--bold` background-image is `linear-gradient(to right, rgb(108, 0, 246), rgb(79, 70, 229))`, border-radius ≥ 9999px, font 15px Inter 500.
- [ ] At 1440, `#hero h1` computes to Inter 700, 52px, line-height 57.2px, color `rgb(2, 6, 23)`, `text-align: center`.
- [ ] At 375, `#hero h1` is 32px with line-height 41.6px.
- [ ] `.hero__lede` is 16px Inter 500 in `rgb(98, 116, 142)`, max-width 672px.
- [ ] The hero shows rounded 12×12 squares on a 64px grid, at least some of them visibly fading on different rhythms (2.4s / 3.6s / 4.8s).
- [ ] Each `.product` card has `border-radius: 20px`, `1px solid rgba(0, 0, 0, 0.15)` border and box-shadow `0 0 24px 0 rgba(98, 116, 142, 0.1)`.
- [ ] The three product art panels use pink→blue, mint→indigo and sky→violet gradients in that order.
- [ ] `.popbadge--violet` has background `rgba(127, 34, 254, 0.2)`, radius 8px, text 14px 700 `rgb(109, 40, 217)`.
- [ ] Vertical cards use the gaming, defi, stablecoins, chains gradients in that order with white text.
- [ ] `.story__panel` has radius 24px and `linear-gradient(to right bottom, rgb(50, 30, 72), rgb(28, 16, 43))`.
- [ ] Footer column titles are 12px at 50 % white; footer links 14px at 80 % white.

### Structure

- [ ] DOM order inside `main`: `#hero`, `#proof`, `#products`, `#verticals`, `#story`, `#start`; exactly one `h1`.
- [ ] `#products` contains exactly three `article.product`; `.verticals__grid` contains exactly four `.vcard`.
- [ ] The header nav has exactly two `.nav-trigger` buttons and three `.nav-link` anchors; none has `aria-current`.
- [ ] The marquee track contains 16 items, 8 of them `aria-hidden="true"`.
- [ ] No `<img>`, `<video>`, `<iframe>` or external script; only Google Fonts URLs are external.
- [ ] HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; `node --check` passes.

### Behavior

- [ ] Clicking "Products" opens only `#dd-products`; then clicking "Solutions" closes Products and opens `#dd-solutions`; the two panels are never visible together.
- [ ] Escape closes an open dropdown and returns focus to its trigger; clicking outside closes it.
- [ ] The chevron of an open trigger is rotated -90deg; closed +90deg.
- [ ] Clicking `.theme-toggle` sets `html[data-theme="dark"]`, page background becomes `rgb(0, 0, 0)`, and a reload keeps dark.
- [ ] Hovering any `.btn` changes only its opacity to 0.8 within 150ms (no transform).
- [ ] The marquee loops continuously with no visible jump and pauses on hover.
- [ ] With JS disabled, the page renders fully in light theme without dropdown triggers and with no console errors.

### Responsive

- [ ] At 320×640, `document.documentElement.scrollWidth` equals 320 in both themes.
- [ ] At 375, the center nav is hidden and the `.sub-nav` row is visible and sticky at the top while scrolling.
- [ ] At 768, product cards show art and text side by side, and the header is sticky at 80px with the sub-nav sticky at `top: 80px`.
- [ ] At 1024, `.sub-nav` is `display: none` and the center nav is visible and horizontally centered in the header.
- [ ] At 375, vertical cards are 2×2; at 768 they are 4 in a row.

### Accessibility

- [ ] Every focusable element shows a 2px solid outline (`#6C00F6` on light, `#A684FF` on dark) with 2px offset on keyboard focus.
- [ ] The skip link appears on first Tab and moves focus to `main`.
- [ ] Every text/background pair in the page is ≥ 4.5:1 (popbadge text uses `#6D28D9`).
- [ ] With `prefers-reduced-motion: reduce`, matrix squares and the marquee are static.
- [ ] Theme toggle exposes `aria-pressed` that matches the active theme.

---

## Sources

- Homepage — https://sequence.xyz/ (via the dump; network blocked for v2)
- Asset URLs recorded in the dump (hero, footer, product art, noise tile,
  story images, wordmarks, chain icons) — see Assets.
- Linked routes recorded in the dump: `/about`, `/blog`, `/careers`,
  `/chains`, `/contact`, `/partner-directory`, `/privacy`, `/terms`,
  `/products/*`, the documentation site, builder console, support centre,
  code host, social page and demo hub (URLs in v1).
- Third-party scripts detected in the dump: reCAPTCHA v3, Google Tag
  Manager, gtag (Ads, GA4), ID5, LinkedIn Insight (IDs omitted).
- Dump files: `tools/tmp/sequence/playwright/homepage.html`,
  `tools/tmp/sequence/css/tailwind-B2rDFkA9__c1b50d50.css`,
  `tools/tmp/sequence/js/Marquee-D8SmDYXf__b0f4fe91.js`,
  `tools/tmp/sequence/js/entry.client-…js`, `root-DtiJywcg.js`,
  `useColorScheme-DPzDulpU.js`, `tools/tmp/sequence/svgs/*`,
  `tools/tmp/sequence/playwright/images/*`.
- Repository files used for v2: `websites/sequence/design.md` (v1),
  `template/design.md`, `tests/run-tests.js`,
  `showcase/html/sequence/index.html`, `showcase/css/sequence/style.css`,
  `showcase/js/sequence/script.js` (v1 build, read for drift only),
  `seq-desktop-top.png`. Note: `seq-desktop-top.png` shows the v1
  sample build (paraphrased announcement, both dropdowns open and
  overlapping, "Docs" marked current, left-aligned hero), not the
  original; it was used only to identify drift, and no facts were
  taken from it.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure,
  hex token block with dark-theme overrides, page blueprint with DOM
  skeleton, component state tables, build timelines (matrix,
  dropdowns), substitution recipes for every image, original copy deck,
  computed contrast, acceptance criteria. Resolved: brand-secondary
  hex `#4F46E5` kept over the conflicting oklch value; one logo marquee
  placed under the proof line (v1 named three locations); popbadge
  text darkened to `#6D28D9` for AA; hero centered (spec).
- 2026-06-20 — Initial draft by opencode agent, sourced from
  `tools/tmp/sequence/` (254 files, 11.97 MB), Playwright viewport 1440×900.
