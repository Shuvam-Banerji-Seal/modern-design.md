# <site-name> — design.md

> A structured design specification of **<original URL>**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** YYYY-MM-DD · **Author:** <handle>
> **Source dump:** `tmp/<site-slug>/` (gitignored)
> **Build target:** `showcase/html/<slug>/index.html`, `showcase/css/<slug>/style.css`, `showcase/js/<slug>/script.js`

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

One paragraph (4–6 sentences): what the site is, who it is for, and what
its design is trying to do. No marketing copy from the original site.

**Category:** SaaS / Docs / Marketing / Portfolio / Gallery / Other
**Primary surface observed:** Homepage + <other pages>
**Tone:** e.g. confident, technical, playful, minimal
**Framework detected (if any):** Next.js / Nuxt / Astro / Webflow / none

### Signature traits (must survive any rebuild)

The 5–8 things that make this design recognisable. A build that misses
any of these has failed, whatever else it gets right. Each trait is one
line and names the exact token, component or animation that carries it.

1. e.g. Monochrome `#000000` / `#F0F1FA` surfaces with a single electric
   blue `#1A2FFB` accent used only on active states.
2. …

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (base) | `--bg-base` | `#XXXXXX` | Closest name; where used |
| Background (elevated) | `--bg-elevated` | `#XXXXXX` | |
| Background (subtle) | `--bg-subtle` | `#XXXXXX` | |
| Text (primary) | `--text-primary` | `#XXXXXX` | |
| Text (secondary) | `--text-secondary` | `#XXXXXX` | |
| Text (muted) | `--text-muted` | `#XXXXXX` | |
| Accent | `--accent` | `#XXXXXX` | |
| Accent (hover) | `--accent-hover` | `#XXXXXX` | |
| Border | `--border` | `#XXXXXX` | |

Every color in uppercase `#RRGGBB`. Keep `rgba()` rows as `rgba()`.
After the table, list:

- **Usage ratios** — roughly how much of a typical viewport each color
  covers (e.g. base 70 %, text 20 %, accent < 3 %).
- **Pairings** — which text color sits on which background, with the
  WCAG contrast ratio of each pairing (computed, two decimals).
- **Theme switching** — dark/light or section-level inversions, and the
  exact trigger (class name, scroll position, media query).

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (H1) | `<stack>` | 700 | `clamp(2.5rem, 5vw, 4rem)` | 1.05 | `-0.02em` |
| H2 | `<stack>` | 600 | `2.25rem` | 1.15 | `-0.015em` |
| H3 | `<stack>` | 600 | `1.5rem` | 1.25 | `-0.01em` |
| Body L | `<stack>` | 400 | `1.125rem` | 1.6 | `0` |
| Body | `<stack>` | 400 | `1rem` | 1.6 | `0` |
| Body S / caption | `<stack>` | 400 | `0.875rem` | 1.5 | `0` |
| Label / button | `<stack>` | 500 | `0.875rem` | 1.2 | `0.005em` |
| Mono | `<stack>` | 400 | `0.9em` | 1.5 | `0` |

This table keeps the column order above (tooling parses it). Every row
gives all six values; `clamp()` sizes also give the resolved px at 375,
768 and 1440 px viewport widths in a note under the table.

Also state: text-transform per role, `font-feature-settings` /
`font-variant-numeric`, `text-wrap` (balance/pretty), hyphenation, and
any per-character or per-word split markup used for animation.

#### Font sourcing for the build

| Original family | Build family (Google Fonts) | Weights to load | Fallback stack | Why this substitute |
| --- | --- | --- | --- | --- |
| Aeonik (self-hosted, licensed) | Space Grotesk | 400, 500 | `"Space Grotesk", "Helvetica Neue", Arial, sans-serif` | closest geometric grotesk with similar x-height |

Give the exact `<link>` URL the build must use. Only families on Google
Fonts (or system stacks) may be used in the build.

### Spacing & radius

- **Base unit:** 4px (or as observed)
- **Scale:** every step with its token name, e.g. `--space-1: 4px` …
- **Section padding:** top/bottom and left/right per breakpoint.
- **Radii:** every radius with token and where it is used.
- **Shadows:** every shadow, full value, and where it is used.
- **Borders / hairlines:** width, color, style, where used.
- **Z-index layers:** every layer from canvas to modal, with values.

### Iconography

- **Style:** outline / filled, stroke width, viewBox, cap/join.
- **Library (if observable):** Lucide / custom / …
- **Sizes:** per context.
- **Inventory for the build:** each icon the page needs, its viewBox and
  an SVG path written for the build (simple geometric paths only; never
  a traced logo).

---

## Design Tokens

A complete, paste-ready `:root` block. Every color, size, space, radius,
shadow, duration, easing and z-index used anywhere in this file appears
here exactly once, with the same name used everywhere else in the file.

```css
:root {
  /* color */
  --bg-base: #XXXXXX;
  /* type */
  --font-display: "Space Grotesk", "Helvetica Neue", Arial, sans-serif;
  --fs-display: clamp(2.5rem, 5vw, 4rem);
  /* space */
  --space-1: 4px;
  /* radius, shadow */
  --radius-md: 10px;
  /* motion */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-fast: 150ms;
  /* layers */
  --z-header: 50;
}
```

Breakpoints cannot be custom properties inside `@media`; list them in a
comment at the end of the block and repeat them in Layout & Grid.

---

## Layout & Grid

- **Max content width:** e.g. `1440px` (or "none — full-bleed").
- **Page gutter:** per breakpoint.
- **Grid:** columns, gutter, and the exact `grid-template-columns`.
- **Breakpoints:** named, in px, with the media query string to use
  (e.g. `@media (max-width: 812px)`). Mobile-first or desktop-first:
  state which; the build MUST follow it.
- **Vertical rhythm:** section spacing, baseline.

Then a short prose summary of the page flow, top to bottom, naming each
section by the id used in Page Blueprint.

---

## Page Blueprint

The page, section by section, in DOM order. This is the part a builder
follows most closely. For **each** section:

### <n>. <Section name> (`#section-id`)

- **Purpose:** one line.
- **Box:** height (e.g. `100svh`, `auto`), background token, padding
  tokens, `position`, overflow.
- **Grid placement:** which columns each child occupies at each
  breakpoint (desktop / tablet / mobile).
- **Contents:** every element in order — tag, class, type role from the
  Typography table, color token, exact size or aspect ratio, alignment,
  and its placeholder text from the Copy deck (by key).
- **Decoration:** lines, crosses, gradients, noise, blend modes.
- **Motion:** which catalog entries apply (by name) and their trigger.
- **Responsive:** what changes at each breakpoint.

After the sections, give the **DOM skeleton**: an indented outline (or a
trimmed HTML block, no text content) of every landmark, section and
component with its id/class names, so the build's markup can be written
directly from it.

---

## Components

For each component: purpose, anatomy (with class names), exact sizes,
tokens used, and a **states table**:

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | | | | | |
| Hover | | | | | |
| Focus-visible | | | | | |
| Active / pressed | | | | | |
| Disabled / current | | | | | |

Add a minimal markup snippet for any component whose structure is not
obvious (nested spans for text-roll effects, SVG masks, etc.).

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| GSAP | 3.12 | `gsap.min.js` | Used for hero scroll |

Then **Build allowances**: which libraries the sample MAY load from
`https://cdnjs.cloudflare.com` (exact URL and version), what each is
used for, and the behavior if it fails to load (the page must still
render fully, without errors). Prefer vanilla JS; allow a library only
where it carries a signature trait.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `fadeInUp` | `css/hero__abc.css:42` | 600ms | `ease-out` | page load |

Follow with the full `@keyframes` body for every entry the build needs,
in a `css` code block (observed bodies when they are generic transforms;
otherwise written for the build and marked `(spec)`).

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| GSAP | `hero-intro` | DOMContentLoaded | pins for 2s |

For each timeline the build needs: a step list with start time (ms),
duration (ms), target selector, property from → to, easing, and stagger.

### Page transitions

What happens between routes, or N/A for a one-page sample.

---

## Behavior & State

Every piece of JavaScript behavior the sample needs, written so a small
model can implement it without guessing:

### <Behavior name>

- **Elements:** selectors involved.
- **State:** variables and initial values; classes toggled on which
  element (e.g. `html.is-loaded`, `.menu.is-open`).
- **Events:** event → handler → effect, in order.
- **Pseudo-code:** a short numbered algorithm or JS-like sketch.
- **Edge cases:** resize, reduced motion, touch, no-JS fallback.

Typical entries: preloader, menu open/close, scroll-linked reveals
(IntersectionObserver thresholds and rootMargin), custom cursor, marquee,
canvas/WebGL scene, theme inversion, filters, carousels, forms.

---

## Assets

Inventory of every asset in the dump (from the manifest), then the plan
for replacing each one in the build.

### 3D models

| Local path | Format | Size | Source URL | Notes |
| --- | --- | --- | --- | --- |

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |

### Images

| Local path | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |

### SVGs & icons

Inline and standalone SVGs: count and role.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |

### Substitution plan for the build

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Hero photo, 16:9 | CSS gradient panel | `linear-gradient(135deg, #1A2FFB 0%, #071BDF 60%, #000000 100%)`, `aspect-ratio: 16 / 9`, radius `--radius-lg` |
| Logo wordmark | Text set in `--font-display` | weight 500, 28px, tracking -0.02em |

The build MUST NOT hotlink or copy any asset from the original site.

---

## Motion & Interaction

### Principles
- Default easing and durations, by token name.

### Specific behaviors
- Link hover, button press, reveals, cursor, scroll effects — each with
  duration, easing, property and distance.

### Reduced motion
- Exactly what changes under `@media (prefers-reduced-motion: reduce)`
  and in the JS (`matchMedia` check).

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Desktop | default | | | |
| Tablet | `(max-width: 1024px)` | | | |
| Mobile | `(max-width: 640px)` | | | |

Then per section: what reflows, hides, stacks or changes size. State the
behavior at 320px width (nothing may overflow horizontally) and on touch
devices (hover-only effects need a tap or static equivalent).

---

## Content & Voice

- **Tone, sentence length, capitalization, punctuation, CTA vocabulary.**
  Paraphrase; never paste the site's taglines.

### Copy deck for the build

Every string the sample needs, keyed, written originally for the build
in the site's voice. Same length class as the original (give a character
count for display lines). Project, client and person names are
fictional.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `hero.title` | `#hero h1` | <original placeholder> | 24 |

---

## Information Architecture

Routes observed and their purpose; which of them the one-page sample
represents and how links to other routes behave (in-page anchors or
`#` placeholders).

---

## Accessibility

- **Color contrast:** every text/background pairing used, with ratio.
- **Focus indicators:** exact `:focus-visible` style.
- **Keyboard:** tab order, skip link, menu focus trap, Escape behavior.
- **Landmarks:** header, nav, main, footer, with labels.
- **Motion:** reduced-motion handling (see above).
- **Alt text:** convention for images and decorative SVG.
- Note where the original falls short and what the build does instead.

---

## Build Specification

The contract for the sample implementation.

### Files

- `showcase/html/<slug>/index.html` — links `../../css/<slug>/style.css`
  and `../../js/<slug>/script.js` (two levels up, exactly).
- `showcase/css/<slug>/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/<slug>/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

- `<!doctype html>`, `lang`, charset, viewport, `<title>`, meta
  description, `theme-color` value, the Google Fonts `<link>`, optional
  CDN `<script defer>` tags from Build allowances.

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

A numbered list (8–15 steps) a builder follows in order, from tokens to
final polish.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- (Site-specific pitfalls, e.g. "do not center the hero title; it is
  left-aligned to column 4".)

---

## Acceptance Criteria

Checks a reviewer can verify by opening the sample. Each is pass/fail
and names a value, selector or viewport.

### Visual
- [ ] …

### Structure
- [ ] …

### Behavior
- [ ] …

### Responsive
- [ ] …

### Accessibility
- [ ] …

---

## Sources

Every URL actually opened while writing this, plus the dump paths and
repository files used.

---

## Changelog

- YYYY-MM-DD — Initial draft by <handle>.
