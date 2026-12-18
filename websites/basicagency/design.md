# BASIC/DEPT® — design.md

> A structured design specification of **https://basicagency.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/basicagency/` (gitignored; the static pass hit a Cloudflare JS challenge, so every rendered asset comes from the Playwright pass in `tools/tmp/basicagency/playwright/`)
> **Build target:** `showcase/html/basicagency/index.html`, `showcase/css/basicagency/style.css`, `showcase/js/basicagency/script.js`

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

BASIC/DEPT® is the site of an independent brand, experience-design and engineering agency, and its homepage is a portfolio front door for prospective clients and hires: a full-bleed showreel with a pink "play" cursor, a huge uppercase capabilities statement, a draggable carousel of tall case-study cards, a wall of client marks, a dark press-quote section, a short news row and a dark footer with a contact link and a newsletter field. The design reads like a printed annual report: one tight grotesque family set in uppercase with negative tracking everywhere, a warm off-white `#F4F4F4` page, near-black "tuatara" `#252422` text and a single soft "azalea" pink `#F9CDCD` that marks interaction (cursors, dots, hovers). Structure comes from a strict 6/12-column grid and 1px `currentColor` hairlines with small uppercase "meta bars" above each section, never from boxes or shadows. Motion is a disciplined library of masked text rises, trace underlines, image wipes and a pill-button fill, all on a handful of named cubic-béziers, and a fixed film-grain layer jitters over everything so the flat colour never feels digital.

**Category:** Marketing / agency portfolio
**Primary surface observed:** Homepage (`/`) and About (`/about`) rendered; Services, News, Thinking, Careers, Contact, case-study and Promise modules observed in the route bundles.
**Tone:** confident, editorial, culturally literate; playful only through the `●` glyph and registered marks.
**Framework detected (if any):** Next.js (Pages Router; `__NEXT_DATA__`, `pages/[slug]`, `pages/about`, `pages/case-studies/[slug]`, `pages/blog/[slug]` chunks) with content from Sanity CMS. No GSAP, Three.js, Lottie or WebGL; all motion is CSS `@keyframes` and transitions driven by React state, plus `requestAnimationFrame` for cursors, carousel progress and one scroll-linked panel.

### Signature traits (must survive any rebuild)

1. Three surfaces and one accent: page `--bg-light` `#F4F4F4`, inverted sections and footer `--bg-dark` `#252422`, copyright bar `--bg-deep` `#191918`; the only chromatic colour is azalea `--pink` `#F9CDCD`, used for cursors, the case-study section's background and secondary text on dark.
2. One grotesque family (`--font-sans`; Inter Tight in the build) set UPPERCASE for every heading, nav item, label and meta row, with negative tracking at every size (`-0.01em` to `-0.05em`) and a display size of `6.25vw` (90px at 1440) at line-height `0.9`.
3. A strict grid: 6 columns below 1280px, 12 at and above, outer padding `5.4vw` → 80px, gutter 16px → 20px; every section begins with a meta bar — a full-width 1px `currentColor` line, then a small uppercase row with a label on the left and a value on the right.
4. A circular azalea cursor (120px) that replaces the pointer over the showreel ("play" label) and the case-study carousel ("drag" label, shrinking to 70px with ‹ › carets while dragging).
5. The page background re-themes per section as you scroll (light → pink → light → dark → light), transitioning over 650ms; the header text flips with it and is white while it sits over the dark showreel.
6. Interaction affordances are all motion, never colour blocks: the trace underline (`translate3d(-101%,0,0) → 0` in, `→ 101%` out, 250ms), the pill button whose fill slides up from below (250ms), and masked headline lines that rise from `translateY(103%)`.
7. A fixed full-viewport film-grain layer (`.noise`, tiled 100×100 texture) that jitters with `steps(2)` every second above all content, `pointer-events: none`.
8. No shadows, no rounded cards: the only radii are the pill (16px) and circles (cursors, menu button, close button).

### What the sample build is (and is not)

- **Is:** a single static page (`index.html` + one CSS + one JS file)
  that reproduces the layout, type, color, spacing, components and
  motion described here, with original placeholder copy and generated
  imagery.
- **Is not:** a copy of the original's text, logo artwork, photos,
  videos, 3D models or code. Those are replaced as described in
  "Assets → Substitution plan for the build".
- **Is not:** a video player. The showreel is a CSS-animated stand-in whose "playing" state is simulated (a counting timecode and a progress bar); no `<video>`, `<canvas>` or WebGL.
- **Is not:** a multi-page app. The original's client-side route transitions and its Promise-page scroll panel are out of scope; the menu's links and all cards point to in-page anchors or `#`.

---

## Visual Language

### Color

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Background (page base) | `--bg-light` | `#F4F4F4` | `body` default, overview, clients, news; observed `--bd-color-background-light` |
| Background (inverted) | `--bg-dark` | `#252422` | spotlight section, footer, mobile menu panel, showreel base; observed `--bd-color-background-dark` |
| Background (deep) | `--bg-deep` | `#191918` | copyright bar; observed `--bd-color-background-footer-secondary-light` |
| Background (subtle) | `--bg-subtle` | `#EAEAEA` | observed "gallery"; build uses it for the empty carousel progress track on light (spec) |
| Background (pink theme) | `--pink` | `#F9CDCD` | case-study section theme (spec placement, see Behavior & State → Section themes) and the cursors |
| Panel (desktop menu) | `--white` | `#FFFFFF` | the white panel that slides in from the right at ≥ 1280 |
| Text (primary on light) | `--ink` | `#252422` | all text on `--bg-light`, `--pink`, `--white` |
| Text (primary on dark) | `--paper` | `#F4F4F4` | footer text (observed `--bd-color-text-footer-base`) |
| Text (inverse) | `--white` | `#FFFFFF` | text in the spotlight section and over the showreel |
| Text (inverse secondary) | `--pink` | `#F9CDCD` | labels, meta rows and menu links on dark |
| Text (copyright, observed) | `--grey-copy-observed` | `#5E5E5E` | observed copyright colour on `#191918` = 2.71:1 — fails; not used |
| Text (copyright, build) | `--grey-copy` | `#8C8A86` | (spec) copyright row on `--bg-deep`, 5.11:1 |
| Text (placeholder on dark) | `--grey-placeholder` | `#8C8C8B` | (spec) newsletter placeholder on `--bg-dark`, 4.61:1 |
| Border (base) | `currentColor` | — | every hairline is `1px solid currentColor` (observed `.1rem`) |
| Scrim | `--scrim` | `rgba(37, 36, 34, 0.75)` | menu backdrop behind the desktop panel |
| Disabled | — | `opacity: 0.25` | pill button disabled |
| Spot colours (not on the homepage) | `--green` / `--red` | `#088843` / `#D64121` | Promise-page accents; listed for completeness, MUST NOT appear in the sample |
| Error text (build) | `--pink` | `#F9CDCD` | (spec) newsletter error message on `--bg-dark` (10.81:1), prefixed with `●` |
| Focus ring | `--focus` | `currentColor` | (spec) 2px outline, offset 4px |

- **Usage ratios:** first viewport: showreel stand-in ≈ 95 % (dark), header text and cursor ≈ 5 %. Mid-page light viewport: `--bg-light` ≈ 70 %, imagery ≈ 25 %, `--ink` type ≈ 5 %. While the case-study section is themed: `--pink` ≈ 60 %, cards ≈ 35 %. Footer viewport: `--bg-dark` ≈ 85 %, `--bg-deep` bar ≈ 8 %.
- **Pairings** (computed WCAG 2.x):

| Text | Background | Ratio | Use | Verdict |
| --- | --- | --- | --- | --- |
| `#252422` | `#F4F4F4` | 14.10:1 | all body copy and headings on light | AAA |
| `#252422` | `#F9CDCD` | 10.81:1 | case-study section text, cursor labels | AAA |
| `#252422` | `#FFFFFF` | 15.51:1 | desktop menu panel | AAA |
| `#252422` | `#EAEAEA` | 12.89:1 | text over the subtle surface | AAA |
| `#F4F4F4` | `#252422` | 14.10:1 | footer text | AAA |
| `#FFFFFF` | `#252422` | 15.51:1 | spotlight text, header over the showreel base | AAA |
| `#F9CDCD` | `#252422` | 10.81:1 | meta rows and menu links on dark | AAA |
| `#F4F4F4` | `#191918` | 16.00:1 | copyright wordmark | AAA |
| `#5E5E5E` | `#191918` | 2.71:1 | observed copyright text | fails — replaced |
| `#8C8A86` | `#191918` | 5.11:1 | copyright text (build) | AA |
| `#8C8C8B` | `#252422` | 4.61:1 | newsletter placeholder (build) | AA |

- **Theme switching:** there is no light/dark toggle. Each section may carry `data-theme` (`light`, `pink`, `dark`); the page's `--background-color` and `--text-color` follow the section that crosses the viewport's middle line (observed JS names `updateColorScheme`, `setRendering`; the original swaps `--background-color` on the case-study block — the per-section mapping below is the build's, marked (spec)). Dark modules set `data-theme-is-dark` in the original; the build uses `data-theme="dark"`.
- **Selection (observed):** `::selection` swaps foreground and background: `color: var(--bg-light); background: var(--ink)`.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (`.display`, overview h1) | `var(--font-sans)` | 700 | `var(--fs-display)` = 40px → 64px (spec) → `6.25vw` (90px at 1440) | 0.9 | `-0.05em` |
| H2 (`.h2`, section titles, footer contact link) | `var(--font-sans)` | 700 | `var(--fs-h2)` = 24px → 42px | 1.1 | `-0.05em` |
| H3 / intro (`.intro`, overview paragraph) | `var(--font-sans)` | 400 | `var(--fs-intro)` = 22px → 38px | 1.1 (42px at 1440) | `-0.035em` |
| H4 (`.h4`, news titles) | `var(--font-sans)` | 700 | `var(--fs-h4)` = 20px → 28px | 1.2 | `-0.02em` |
| H5 (`.h5`, card titles, initiative titles) | `var(--font-sans)` | 700 | `var(--fs-h5)` = 18px → 22px | 1.1 | `-0.02em` |
| Pull quote (`.pullquote`) | `var(--font-sans)` | 400 | `var(--fs-quote)` = 28px → 70px | 1.06 | `-0.04em` |
| Body L (`.body-l`, footer tagline, card blurbs ≥ 1280) | `var(--font-sans)` | 400 | `var(--fs-body-l)` = 18px → 22px | 1.45 | `-0.04em` |
| Body (`.body`, card blurbs, news excerpts) | `var(--font-sans)` | 400 | `var(--fs-body)` = 14px → 18px | 1.4 | `-0.01em` |
| Meta / small (`.meta`, meta rows, captions, copyright) | `var(--font-sans)` | 400 | `var(--fs-small)` = 11px → 14px | 1.14 | `-0.02em` |
| Label / button (`.label`, pill, nav) | `var(--font-sans)` | 700 | `var(--fs-label)` = 12px | 1 | `-0.02em` |
| Nav link (header, ≥ 1280) | `var(--font-sans)` | 700 | `var(--fs-nav)` = 14px (spec) | 1 | `-0.02em` |
| Menu link (mobile panel) | `var(--font-sans)` | 700 | `var(--fs-menu)` = 18px → 24px (≥ 720) | 1.1 | `-0.02em` |
| Cursor label (`.cursor__label`) | `var(--font-sans)` | 700 | `var(--fs-label)` = 12px | 1 | `-0.02em` |
| Wordmark (spec) | `var(--font-sans)` | 700 | 18px → 22px | 1 | `-0.05em` |
| Big number (not on homepage) | `var(--font-sans)` | 700 | 30px → 100px | 1 | `0` |

Resolved sizes (mobile-first; the larger value applies from `(min-width: 1280px)` unless a 720 value is given):

| Token | 375px | 720px | 1024px | 1280px | 1440px | 1680px |
| --- | --- | --- | --- | --- | --- | --- |
| `--fs-display` | 40px | 64px | 64px | 80px | 90px | 105px |
| `--fs-h2` | 24px | 32px (spec) | 32px | 42px | 42px | 42px |
| `--fs-intro` | 22px | 28px (spec) | 28px | 38px | 38px | 38px |
| `--fs-h4` | 20px | 24px (spec) | 24px | 28px | 28px | 28px |
| `--fs-h5` | 18px | 20px (spec) | 20px | 22px | 22px | 22px |
| `--fs-quote` | 28px | 44px (spec) | 44px | 70px | 70px | 70px |
| `--fs-body-l` | 18px | 20px (spec) | 20px | 22px | 22px | 22px |
| `--fs-body` | 14px | 16px (spec) | 16px | 18px | 18px | 18px |
| `--fs-small` | 11px | 12px (spec) | 12px | 14px | 14px | 14px |

- **Computed samples (observed, 1440×900):** `body a` 18px / 400 / line-height 25.2px / letter-spacing `-0.18px`; `h1` 90px / 700 / line-height 90px / `-4.5px`; `h2` 42px / 700 / `-2.1px`; intro paragraph 38px / 400 / line-height 42px / `-1.33px`. Smallest text observed: 11px (copyright, eyebrows).
- **Weights:** the original loads three faces and aliases them confusingly: `--font-weight-regular: 300`, `--font-weight-medium: 400`, `--font-weight-bold: 700`. Body text renders in the 400 face. The build loads 300, 400 and 700 but uses only 400 and 700; 300 is reserved and MUST NOT be needed for any sample element.
- **Text-transform:** `uppercase` on display, h2, h4, h5, labels, nav, menu links, meta rows, cursor labels, the wordmark and the footer contact link. Sentence case for the intro paragraph, body, card blurbs, pull quote and the footer tagline.
- **Numerals:** `font-variant-numeric: tabular-nums` on the reel timecode, the carousel index and the news counter (spec).
- **text-wrap:** `balance` on `.display` and `.h2` (spec); `pretty` on `.intro`, `.pullquote` and `.body` (spec).
- **Hyphenation:** none. Long display words wrap whole; at 320px the longest display word in the copy deck MUST fit (see Responsive Behavior).
- **Split markup:** masked headlines are written one `<span class="mask"><span class="line">` per visual line (see Components → Masked headline).
- **Base:** `html { font-size: 62.5%; }` is observed (1rem = 10px); every size in this file is given in px for the build (spec). `body { font-family: var(--font-sans); font-size: var(--fs-body); line-height: 1.4; letter-spacing: -0.01em; color: var(--text-color); background: var(--background-color); -webkit-font-smoothing: antialiased; }`.
- **Reconciled contradiction (line-height):** v1's computed `h1` sample reports a 90px line-height (ratio 1) while the display token is `0.9`. The build uses the token: 0.9 (81px at 1440). Masks add `0.06em` bottom padding so descenders are not clipped.
- **Reconciled contradiction (rem):** v1 recorded `--rem-base: 0.5vw` at ≥ 1280px, which would make 1rem 7.2px at 1440 and contradicts every computed sample above (all of which imply 1rem = 10px at 1440). The build follows the computed samples; the only fluid type is `--fs-display` (`6.25vw` at ≥ 1280).

#### Font sourcing for the build

- Observed: SctoGroteskA, self-hosted woff2 (`SctoGroteskA-Regular`, `-Medium`, `-Bold` under `/_next/static/media/`), `font-display: swap`, no italics. It is a commercial face and MUST NOT be copied.
- Substitute (spec): **Inter Tight** from Google Fonts — a narrow-spaced grotesque that holds `-0.05em` tracking at display sizes without letters colliding, with true 300/400/700 weights.
- Exact link:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;700&display=swap" rel="stylesheet">
```

- Stack: `--font-sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;`
- No second family. The original's only other visible face ("Times New Roman") came from a third-party accessibility widget and is not part of the design.

### Spacing & radius

All values in px (observed rem × 10 unless marked).

| Token | Mobile (< 1280) | Desktop (≥ 1280) | Use |
| --- | --- | --- | --- |
| `--grid-padding` | `5.4vw` (20.25px at 375) | 80px | left/right padding of every section, header and footer |
| `--grid-gutter` | 16px | 20px | column gap |
| `--grid-cols` | 6 | 12 | column count |
| `--page-section` | `12.5vw` (46.9px at 375) | `12.5vw` (180px at 1440) | vertical space between homepage sections |
| `--meta-top` | 60px | 85px | space above a meta bar inside a section |
| `--meta-gap` | 20px | 20px | line → meta row |
| `--meta-bottom` | 60px (spec) | 90px | meta row → section content |
| `--intro-small` | 60px | `4.1vw` (59px at 1440) | space under the overview display heading |
| `--intro-large` | 60px | `7.8vw` (112px at 1440) | space above the overview display heading (spec use) |
| `--header-h` | `calc(18px + (15px + 2.5vw) * 2)` (66.75px at 375) | 128px | fixed header height |
| `--header-pad` | `calc(15px + 2.5vw)` | 50px | header top/bottom padding |
| `--cursor-size` | 120px | 120px | showreel and carousel cursor |
| `--cursor-size-drag` | 70px | 70px | carousel cursor while dragging |
| `--pill-h` | 30px | 30px | pill button height (2px top padding + 28px line) |
| `--btn-round` | 40px | 40px | menu close button diameter (observed `4rem`) |

- **Radii:** `--radius-pill: 16px` (`.pill`), `--radius-round: 50%` (cursors, menu button, close button, the cursor's inner dot). Everything else `0`.
- **Shadows:** none, anywhere.
- **Hairlines:** `1px solid currentColor`, drawn by a `<span class="meta-bar__line">` (observed `<figure class="meta-bar__line">`; the build uses a `span` because a figure needs content) or by `border-top` on list items.
- **Grid helper (observed formula):** `grid(N) = (100vw + gutter − 2 × padding) / cols × N − gutter`. The build uses CSS grid (`repeat(var(--grid-cols), 1fr)` + `column-gap`) for layout and the `--col` custom property (one column + gutter) for carousel card widths: `--col: calc((100vw - 2 * var(--grid-padding) + var(--grid-gutter)) / var(--grid-cols))`, so `grid(N) = calc(var(--col) * N - var(--grid-gutter))`.

Resolved grid values:

| Viewport | Padding | Gutter | Cols | `--col` | grid(3) | grid(4) | grid(6) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 375 | 20.25px | 16px | 6 | 58.42px | 159.25px | 217.67px | 334.50px |
| 720 | 38.88px | 16px | 6 | 109.71px | 313.12px | 422.83px | 642.24px |
| 1024 | 55.30px | 16px | 6 | 154.90px | 448.70px | 603.60px | 913.40px |
| 1440 | 80px | 20px | 12 | 108.33px | 305px | 413.33px | 630px |
| 1680 | 80px | 20px | 12 | 128.33px | 365px | 493.33px | 750px |

### Iconography

- **Style:** minimal monochrome line or solid glyphs, `fill`/`stroke: currentColor`, all hand-drawn inline SVG; no icon library.
- **Glyph system:** the black circle `●` (U+25CF) is the brand's bullet: before section labels in meta rows, before figure captions (`figcaption::before`), before menu meta text, and as the dot variant of a meta bar (`data-dot-only`). The registered mark `®` follows the wordmark and the names of the agency's initiatives.
- **Icons the sample needs (all inline SVG, `aria-hidden="true"`, `focusable="false"`):**

| Icon | viewBox | Drawing | Size | Where |
| --- | --- | --- | --- | --- |
| Menu dots | `0 0 26 10` | two circles `r=4` at `cx=5` and `cx=21`, `cy=5`, fill `currentColor` | 26×10 | header menu button; dots move ±2px apart on hover (observed `±.2rem`) |
| Close × | `0 0 12 12` | two lines corner to corner, stroke 1.4 | 12×12 | menu close button |
| Arrow → | `0 0 12 12` | `M2 6h8M6 2l4 4-4 4`, stroke 1.4, no fill | 9×9 in the pill, 18×18 in the newsletter submit | pill caret, newsletter submit |
| Caret › | `0 0 8 12` | `M2 1l5 5-5 5`, stroke 1.4 | 8×12 | menu links (rotated `-90deg` in the original's mobile menu; the build keeps it pointing right, spec) |
| Play ▶ | `0 0 12 14` | `M1 1l10 6-10 6z`, fill | 12×14 | inside the reel cursor label (spec) |
| Drag carets ‹ › | text `‹ ›` | U+2039 / U+203A with an en space between | 12px label | carousel cursor while dragging |

- **Default size:** icons in nav and meta rows are 12–16px; nothing is larger than 18px.
- **Social icons:** the original's share icons live on article pages only; the sample footer uses text links, not icons.

---

## Design Tokens

One `:root` block, then the breakpoint overrides and the section themes. Paste verbatim at the top of `style.css`. Values are observed unless the comment says (spec).

```css
:root {
  /* Color — surfaces */
  --bg-light: #F4F4F4;
  --bg-dark: #252422;
  --bg-deep: #191918;
  --bg-subtle: #EAEAEA;
  --white: #FFFFFF;
  --pink: #F9CDCD;

  /* Color — text */
  --ink: #252422;
  --paper: #F4F4F4;
  --grey-copy: #8C8A86;          /* (spec) replaces observed #5E5E5E on #191918 */
  --grey-placeholder: #8C8C8B;   /* (spec) placeholder on --bg-dark */
  --scrim: rgba(37, 36, 34, 0.75);

  /* Live theme (rebound by body[data-theme]) */
  --background-color: var(--bg-light);
  --text-color: var(--ink);
  --text-secondary: var(--ink);
  --cursor-bg: var(--pink);
  --cursor-text: var(--ink);

  /* Type */
  --font-sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --fw-regular: 400;
  --fw-bold: 700;
  --fs-display: 40px;
  --fs-h2: 24px;
  --fs-intro: 22px;
  --fs-h4: 20px;
  --fs-h5: 18px;
  --fs-quote: 28px;
  --fs-body-l: 18px;
  --fs-body: 14px;
  --fs-small: 11px;
  --fs-label: 12px;
  --fs-nav: 14px;                /* (spec) */
  --fs-menu: 18px;
  --fs-wordmark: 18px;           /* (spec) */
  --lh-display: 0.9;
  --lh-tight: 1.1;
  --lh-h4: 1.2;
  --lh-quote: 1.06;
  --lh-body-l: 1.45;
  --lh-body: 1.4;
  --lh-small: 1.14;
  --ls-display: -0.05em;
  --ls-intro: -0.035em;
  --ls-quote: -0.04em;
  --ls-ui: -0.02em;
  --ls-body: -0.01em;

  /* Grid & spacing */
  --grid-cols: 6;
  --grid-gutter: 16px;
  --grid-padding: 5.4vw;
  --col: calc((100vw - 2 * var(--grid-padding) + var(--grid-gutter)) / var(--grid-cols));
  --page-section: 12.5vw;
  --meta-top: 60px;
  --meta-gap: 20px;
  --meta-bottom: 60px;           /* (spec) mobile value */
  --intro-small: 60px;
  --header-pad: calc(15px + 2.5vw);
  --header-h: calc(18px + var(--header-pad) * 2);
  --cursor-size: 120px;
  --cursor-size-drag: 70px;
  --progress-w: 33%;             /* (spec) mobile progress bar width */
  --card-span: 5;                /* (spec) carousel card width in columns */
  --news-span: 5;                /* (spec) */

  /* Radius */
  --radius-pill: 16px;
  --radius-round: 50%;

  /* Z-index */
  --z-header: 800;
  --z-scrim: 900;
  --z-menu: 1000;
  --z-noise: 1100;               /* (spec) above content and menu */
  --z-intro: 1200;               /* (spec) */
  --z-skip: 1300;                /* (spec) */

  /* Easing (observed names and values) */
  --ease-out: cubic-bezier(0.28, 0.44, 0.49, 1);
  --ease-out-soft: cubic-bezier(0.28, 0, 0.49, 1);
  --ease-in-out-soft: cubic-bezier(0.72, 0, 0.28, 1);
  --ease-in-out-hard: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-garret: cubic-bezier(0.5, 0, 0, 1);
  --bounce: cubic-bezier(0.6, 0, 0.1, 1.4);

  /* Durations and delays (observed token values) */
  --t-100: 100ms;
  --t-250: 250ms;
  --t-350: 350ms;
  --t-500: 500ms;
  --t-650: 650ms;
  --t-750: 750ms;
  --t-1000: 1000ms;
  --d-25: 25ms;
  --d-100: 100ms;
  --d-250: 250ms;
  --d-375: 375ms;
  --d-500: 500ms;
  --d-750: 750ms;
  --d-1000: 1000ms;
  --initial-animation-delay: 500ms;
}

@media (min-width: 720px) {
  :root {
    --fs-display: 64px;          /* (spec) */
    --fs-h2: 32px;               /* (spec) */
    --fs-intro: 28px;            /* (spec) */
    --fs-h4: 24px;               /* (spec) */
    --fs-h5: 20px;               /* (spec) */
    --fs-quote: 44px;            /* (spec) */
    --fs-body-l: 20px;           /* (spec) */
    --fs-body: 16px;             /* (spec) */
    --fs-small: 12px;            /* (spec) */
    --fs-menu: 24px;
    --card-span: 3;              /* (spec) */
    --news-span: 3;              /* (spec) */
    --progress-w: 240px;         /* (spec) */
  }
}

@media (min-width: 1280px) {
  :root {
    --grid-cols: 12;
    --grid-gutter: 20px;
    --grid-padding: 80px;
    --page-section: 12.5vw;
    --fs-display: 6.25vw;
    --fs-h2: 42px;
    --fs-intro: 38px;
    --fs-h4: 28px;
    --fs-h5: 22px;
    --fs-quote: 70px;
    --fs-body-l: 22px;
    --fs-body: 18px;
    --fs-small: 14px;
    --fs-wordmark: 22px;         /* (spec) */
    --meta-top: 85px;
    --meta-bottom: 90px;
    --intro-small: 4.1vw;
    --header-pad: 50px;
    --header-h: 128px;
    --card-span: 4;              /* (spec) */
    --news-span: 4;
    --progress-w: 400px;         /* observed 40rem */
  }
}

/* Section themes (spec mapping; mechanism in Behavior & State → Section themes) */
body[data-theme="light"] { --background-color: var(--bg-light); --text-color: var(--ink); --text-secondary: var(--ink); }
body[data-theme="pink"]  { --background-color: var(--pink); --text-color: var(--ink); --text-secondary: var(--ink); --cursor-bg: var(--ink); --cursor-text: var(--pink); }
body[data-theme="dark"]  { --background-color: var(--bg-dark); --text-color: var(--white); --text-secondary: var(--pink); }
```

- `--cursor-bg` flips to `--ink` while the page is pink (spec) so the pink cursor never vanishes on the pink section; `--ink` on `--pink` and the reverse are both 10.81:1.
- `--grid-padding: 5.4vw` is kept below 1280 at every width (observed); at 1279px it is 69px, at 1280 it snaps to 80px.

---

## Layout & Grid

- **Model:** every section is `display: grid; grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr)); column-gap: var(--grid-gutter); padding-inline: var(--grid-padding);` (spec equivalent of the observed `flex: 0 0 grid(N)` helper). Children set `grid-column` explicitly.
- **Columns:** 6 below 1280px, 12 at and above (observed). No max-width: the grid always spans `100vw` minus padding, and at 1680px+ everything simply grows (display type is `6.25vw`).
- **Breakpoints used by the build** (mobile-first, observed set 480 / 720 / 1024 / 1280 / 1440 / 1680; the build needs four): `(min-width: 720px)`, `(min-width: 1024px)`, `(min-width: 1280px)`, `(min-width: 1680px)`. 1280 is the main inflection: 12 columns, header nav appears, desktop menu panel, footer goes three-column.
- **Vertical rhythm:** sections are separated by `padding-top: var(--page-section)`; inside each section the meta bar sits first (line, `--meta-gap`, row), then `--meta-bottom` to the content. The last section before the footer adds `padding-bottom: var(--page-section)`.
- **Header:** `position: fixed; inset: 0 0 auto 0; height: var(--header-h); z-index: var(--z-header)`; the first section (showreel) starts at `top: 0` beneath it (no offset), every later section scrolls under it.
- **Full-bleed exceptions:** the showreel (`100vw`), the carousel track (scrolls edge to edge; its first card aligns to the grid padding), the news track below 1280, the copyright bar background.
- **Column map (desktop ≥ 1280 / tablet 720–1279 / mobile < 720):**

| Element | ≥ 1280 (12 cols) | 720–1279 (6 cols) | < 720 (6 cols) |
| --- | --- | --- | --- |
| Meta bar | 1 / -1 | 1 / -1 | 1 / -1 |
| Overview display h1 | 1 / -1 | 1 / -1 | 1 / -1 |
| Overview intro + pill | 1 / span 6 | 1 / span 5 (spec) | 1 / -1 |
| Section title row (h2 + index) | 1 / -1, flex space-between | same | same |
| Carousel card | width `grid(4)` | width `grid(3)` | width `grid(5)` |
| Client cell | span 4 (3 per row) | span 3 (2 per row) | span 3 (2 per row) |
| Spotlight figure | 1 / span 6 | 1 / -1 | 1 / -1 |
| Spotlight quote + cite + pill | 8 / span 5 | 1 / -1 | 1 / -1 |
| News item | span 4 (3 across, no scroll) | width `grid(3)` in a scrolling track | width `grid(5)` in a scrolling track |
| Footer contact column | 1 / span 6 | 1 / -1 | 1 / -1 |
| Footer newsletter | 7 / span 3 | 1 / span 3 (spec) | 1 / -1 |
| Footer meta lists | 10 / span 3 | 4 / span 3 (spec) | 1 / -1 |

---

## Page Blueprint

Order in the DOM: skip link → intro overlay → noise → header → menu → `main` (showreel, overview, case studies, clients, spotlight, news) → footer. Copy is referenced by key from Content & Voice → Copy deck.

### 1. Skip link (`#skip`)

- **Purpose:** first focusable element; jumps to `#main`.
- **Box:** `position: fixed; top: 12px; left: 12px; z-index: var(--z-skip); transform: translateY(-200%)`; on `:focus-visible` `transform: none`. Background `--ink`, text `--bg-light`, `padding: 10px 16px`, label role, uppercase, radius `--radius-pill` (spec: reuses the pill).
- **Contents:** `<a id="skip" class="skip pill" href="#main">` text `skip.label`.
- **Motion:** `transform` 250ms `--ease-out`.

### 2. Intro overlay (`#intro`, `.intro-takeover`)

- **Purpose:** the observed "logo take-over" entry: the wordmark rises into a clip window, then the window and the wordmark slide past each other and the overlay leaves.
- **Box:** `position: fixed; inset: 0; z-index: var(--z-intro); background: var(--bg-dark); display: grid; place-items: center; pointer-events: none`.
- **Contents:** `.intro-takeover__mask` (`width: 35vw; overflow: hidden; text-align: center`) containing `.intro-takeover__word` — `brand.wordmark` in the wordmark style at `font-size: 5vw` (spec; min 28px), color `--white`, `white-space: nowrap`, with the `®` in a `<sup>` at `0.42em`.
- **Motion:** Animations (Catalog) → JS-driven → Intro timeline. Total 1650ms. Skipped entirely under reduced motion and when JS is off (the overlay has `hidden` in the HTML and JS removes the attribute only when it will play — no-JS users never see it).
- **Responsive:** at < 720 the mask is `70vw` and the word `10vw` (spec) so it stays legible.

### 3. Film grain (`.noise`)

- **Purpose:** the full-viewport grain layer over everything.
- **Box:** `position: fixed; top: -100px; left: -100px; width: calc(100vw + 200px); height: calc(100vh + 200px); z-index: var(--z-noise); pointer-events: none; background-repeat: repeat; background-size: 100px 100px; opacity: 1` (the texture's own alpha carries the strength).
- **Contents:** empty `<div class="noise" aria-hidden="true">`; its `background-image` is a 100×100 PNG generated at boot (Assets → Substitution plan → Grain).
- **Motion:** `noise` keyframes, 1000ms `steps(2)` infinite (observed). Paused under reduced motion.

### 4. Header (`#site-header`, `.header`)

- **Purpose:** wordmark, primary nav (≥ 1280), menu button.
- **Box:** fixed, `height: var(--header-h)`, `padding: var(--header-pad) var(--grid-padding)`, `display: flex; align-items: center; justify-content: space-between`; `color: var(--text-color)`. A child `.header__bg` (`position: absolute; inset: 0; background: var(--background-color); z-index: -1; opacity: 1`) carries the fill; `transition: opacity var(--t-500) var(--ease-out-soft), background-color var(--t-650) var(--ease-out)`.
- **States:** `data-transparent="true"` while the header overlaps the showreel → `.header__bg { opacity: 0 }`, `color: var(--white)`; otherwise `false` → fill visible, text follows the theme. See Behavior & State → Header.
- **Contents (left → right):**
  1. `<a class="header__logo wordmark" href="#main" aria-label="header.home">` — text `brand.wordmark` with `<sup>®</sup>`, wordmark role, `--fs-wordmark`.
  2. `<nav class="header__nav" aria-label="Primary">` (hidden below 1280: `display: none`) → `<ul>` of 6 `<li>` with `<a class="trace">` `nav.1`…`nav.6`, nav-link role, uppercase, `padding: 0 30px` per item (observed `0 3rem`), the last item `padding-right: 40px` (spec gap before the button).
  3. `<button class="menu-btn" aria-expanded="false" aria-controls="site-menu">` — 40×40 circle (spec size), `border: 1px solid currentColor`, `border-radius: 50%`, holding the menu-dots SVG; visually hidden text `header.menu_open`.
- **Motion:** `header-in` stagger on load (logo, then nav items `100ms + N × 25ms`, then the button) after `--initial-animation-delay`; trace underline on hover; dots part on hover.
- **Responsive:** below 1280 only wordmark + button; height `--header-h`.

### 5. Menu (`#site-menu`, `.menu`)

- **Purpose:** site navigation on small screens; the agency's initiatives on large screens.
- **Box (< 1280):** `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--bg-dark); color: var(--pink); padding: calc(var(--header-h) + 40px) var(--grid-padding) 40px; display: flex; flex-direction: column; justify-content: space-between; opacity: 0; visibility: hidden`; open: `opacity: 1; visibility: visible` over `--t-500` `--ease-out-soft`.
- **Box (≥ 1280):** the element becomes a transparent fixed layer; `.menu__scrim` (`position: fixed; inset: 0; background: var(--scrim); opacity: 0`) fades to 1 over 500ms; `.menu__panel` (`position: fixed; top: 0; right: 0; height: 100%; width: calc(var(--col) * 8 - var(--grid-gutter) + var(--grid-padding)); background: var(--white); color: var(--ink); padding: var(--header-h) var(--grid-padding) 60px var(--grid-gutter); transform: translateX(100%)`) slides to `translateX(0)` over 1000ms `--ease-in-out-hard`. At every width the closed menu is `visibility: hidden` (`transition: visibility 0s linear var(--t-1000)` on close, `0s` on open) so its links are never focusable while closed.
- **Contents:**
  1. `<button class="menu__close">` — 40px circle, `1px solid currentColor`, × icon, `aria-label` = `header.menu_close`, `position: absolute; top: var(--header-pad); right: var(--grid-padding)`.
  2. `.menu__links` (< 1280 only) — `<nav aria-label="Menu">` → 6 links `nav.1`…`nav.6`, menu-link role, uppercase, each a full-width row `padding: 14px 0; border-top: 1px solid currentColor; display: flex; justify-content: space-between` with the caret icon at the right; last row also `border-bottom`.
  3. `.menu__initiatives` (≥ 1280 only) — meta row `menu.initiatives_label`, then `<ol>` of 5 `.initiative` cards in a 3-column grid (`gap: 40px var(--grid-gutter)`): number `01`–`05` (meta role), `.initiative__thumb` (4:3, gradient art `art.menu.N`), title `menu.init.N.title` (h5 role, uppercase), label `menu.init.N.label` (meta role).
  4. `.menu__meta` — `menu.contact` (meta role, `● ` prefix), at the panel bottom.
- **Motion:** menu links / initiatives stagger in with `header-in` at `100ms + N × 25ms` after open; close reverses opacity (no stagger out).
- **Focus:** trap inside the panel while open; `Escape` closes; focus returns to `.menu-btn`.

### 6. Showreel (`#reel`, `.home-intro`)

- **Purpose:** full-bleed brand reel; the "play" affordance is a following circular cursor.
- **Box:** `position: relative; height: max(560px, 100svh)` (spec; observed full-bleed video with poster), `overflow: hidden; background: var(--bg-dark); color: var(--white); cursor: none` (only on `(hover: hover)`); no padding. `data-theme="dark"`.
- **Contents:**
  1. `.reel-art` — the CSS stand-in (Assets → Substitution plan → Showreel), `position: absolute; inset: 0`, `aria-hidden="true"`; animations paused until playing.
  2. `<button class="reel__hit" aria-pressed="false">` — `position: absolute; inset: 0; background: none; border: 0`, accessible name `reel.play_sr` (switches to `reel.pause_sr` when playing).
  3. `.cursor.cursor--reel` — the 120px azalea circle (Components → Follow cursor) with label `reel.cursor_play` (switches to `reel.cursor_pause` while playing) and caption `reel.caption` under the label.
  4. `.reel__bar` — `position: absolute; left: var(--grid-padding); right: var(--grid-padding); bottom: 30px; display: flex; align-items: center; gap: 20px` (meta role, `--white`): left `reel.caption` (always visible), then `.seeker` (flex 1, 1px track `rgba(255, 255, 255, 0.35)` with a 1px `--white` fill scaled by `scaleX(progress)`, origin left) and `.seeker__time` `MM:SS / 01:36` (`tabular-nums`). Seeker and time have `opacity: 0` until playing (250ms fade).
- **Decoration:** the grain layer above; a bottom gradient `linear-gradient(to top, rgba(37, 36, 34, 0.6), rgba(37, 36, 34, 0) 30%)` under `.reel__bar` for legibility (spec).
- **Motion:** `fade-in` of the hit layer and cursor at `--d-500 + --initial-animation-delay` (observed `page-intro_fade-in`, 250ms linear); play/pause per Behavior & State → Reel player.
- **Responsive:** on `(hover: none)` the cursor is static, centred (`left: 50%; top: 50%; transform: translate(-50%, -50%)`), and is the visible tap target.

### 7. Overview (`#overview`, `.home-overview`)

- **Purpose:** the capabilities statement.
- **Box:** grid section, `padding-top: var(--meta-top)`, transparent background (`data-theme="light"`).
- **Contents:**
  1. Meta bar (Components → Meta bar): label `overview.meta`, value `(01)`.
  2. `<h1 class="display masked">` — `overview.h1` written as three `.mask > .line` spans (one word each), uppercase, grid `1 / -1`, `margin-bottom: var(--intro-small)`.
  3. `<p class="intro reveal">` — `overview.intro`, columns per the map, sentence case, `--fs-intro`, `max-width` none.
  4. `<a class="pill reveal" href="#work">` — `overview.cta` + arrow, `margin-top: 40px` (spec), `justify-self: start`.
- **Motion:** h1 lines `rise` with 80ms stagger (spec) when the section enters; intro and pill `fade-in` at `--d-500` after the h1 starts (observed `home-overview_fade-in` delay).
- **Responsive:** display 40 → 64 → `6.25vw`; at < 720 the intro is full width.

### 8. Case studies (`#work`, `.home-cases`)

- **Purpose:** the draggable carousel of selected work.
- **Box:** grid section, `padding-top: var(--page-section)`, `data-theme="pink"`; the track breaks out of the padding (`grid-column: 1 / -1; margin-inline: calc(var(--grid-padding) * -1)`).
- **Contents:**
  1. Meta bar: label `work.meta`, value `(02)`.
  2. `.section-head` (`grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px`): `<h2 class="h2 masked">` `work.h2` + `.carousel__index` meta role `(01/06)`.
  3. `.carousel` (`position: relative; cursor: none` on hover devices) → `<ul class="carousel__track">` (`display: flex; gap: var(--grid-gutter); overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding-inline: var(--grid-padding); padding-inline: var(--grid-padding); scrollbar-width: none`; `::-webkit-scrollbar { display: none }`) → 6 `<li class="card">` (Components → Case card), each `flex: 0 0 calc(var(--col) * var(--card-span) - var(--grid-gutter)); scroll-snap-align: start`.
  4. `.cursor.cursor--drag` inside `.carousel` — label `work.cursor`, carets hidden until dragging.
  5. `.carousel__foot` (`grid-column: 1 / -1; margin-top: 40px; display: flex; align-items: center; gap: 20px`): `.progress` (flex 1, `height: 2px; background: rgba(37, 36, 34, 0.15)`) holding `.progress__bar` (`width: var(--progress-w); height: 2px; background: var(--text-color)`), then the index again on mobile only (spec: hidden at ≥ 720 because the head shows it).
- **Motion:** cards `wipe-in` media + `fade-in` info with 100ms stagger per card on entry; progress bar transform per scroll; cursor per Behavior & State.
- **Responsive:** card span 5 → 3 → 4 columns; at `(hover: none)` no custom cursor, native swipe with snap.

### 9. Clients (`#clients`, `.home-clients`)

- **Purpose:** a wall of client marks.
- **Box:** grid section, `padding-top: var(--page-section)`, `data-theme="light"`.
- **Contents:**
  1. Meta bar: label `clients.meta`, value `(03)`.
  2. `<h2 class="h2 masked">` `clients.h2`, `grid-column: 1 / -1; margin-bottom: 40px`.
  3. `<ul class="clients">` (`grid-column: 1 / -1; display: grid; grid-template-columns: repeat(2, 1fr); column-gap: var(--grid-gutter)`; ≥ 1280 `repeat(3, 1fr)`) of 6 `<li class="client">` (`border-top: 1px solid currentColor; height: 120px` → 180px at ≥ 1280; `display: flex; align-items: center`) each holding a `.client__mark` text mark `clients.N` styled per Assets → Substitution plan → Client marks, with `aria-label` = the plain name.
- **Motion:** list `fade-in` at `--d-750` after entry (observed `home-clients_fade-in` delay); marks have no hover.
- **Responsive:** 2 per row below 1280, 3 at and above.

### 10. Spotlight (`#spotlight`, `.home-spotlight`)

- **Purpose:** one press quote with an editorial image on the dark theme.
- **Box:** grid section, `padding-top: var(--page-section); padding-bottom: var(--page-section)`, `data-theme="dark"` (page turns `--bg-dark`, text `--white`, meta `--pink`).
- **Contents:**
  1. Meta bar (dot variant): label `spotlight.meta`, value `(04)`.
  2. `<figure class="spot__fig">` (columns per map; `align-self: start`) → `.spot__media` (aspect `1000 / 734`, `art.spot`) + `<figcaption class="meta">` `spotlight.caption` with `● ` prefix, `margin-top: 12px`, color `--text-secondary`.
  3. `.spot__text` (columns per map, `align-self: end`, mobile `margin-top: 40px`): `<blockquote class="pullquote masked">` `spotlight.quote` in 3–4 `.mask > .line` spans (line breaks given in the copy deck); `<p class="spot__cite meta">` `spotlight.cite` (`margin-top: 30px`, `--text-secondary`); `<a class="pill pill--inverted">` `spotlight.cta` (`margin-top: 30px`).
- **Motion:** figure `wipe-in`; quote lines `rise` with 80ms stagger; cite and pill `fade-in` at `--d-500`.
- **Responsive:** stacked below 1280 (figure first).

### 11. News (`#news`, `.home-news`)

- **Purpose:** three recent posts.
- **Box:** grid section, `padding-top: var(--page-section); padding-bottom: var(--page-section)`, `data-theme="light"`.
- **Contents:**
  1. Meta bar: label `news.meta`, value `(05)`.
  2. `.section-head`: `<h2 class="h2 masked">` `news.h2` + `.news__count` meta `(01/03)` followed by ` ●` (observed counter shape "(01/03) / ●"; the build drops the slash, spec).
  3. `<ol class="news">` — ≥ 1280: `grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); column-gap: var(--grid-gutter)`; below: a scrolling track identical to the carousel track (padding, snap, hidden scrollbar), items `flex: 0 0 calc(var(--col) * var(--news-span) - var(--grid-gutter))`. Three `<li class="post">` (Components → News post).
- **Motion:** posts `fade-in` with 100ms stagger; images `wipe-in`.
- **Responsive:** see above; counter updates on track scroll below 1280 and stays `(01/03)` at ≥ 1280.

### 12. Footer (`#contact`, `.footer`)

- **Purpose:** contact link, newsletter, locations and capabilities, copyright.
- **Box:** `<footer>` own background `--bg-dark`, `color: var(--paper)`; `.footer__grid` is a grid section with `padding-top: var(--page-section); padding-bottom: 80px` (spec) and `row-gap: 60px` below 1280.
- **Contents:**
  1. `.footer__contact`: eyebrow `footer.eyebrow` (meta role, `--pink`, `● ` prefix); `<a class="footer__link h2 trace" href="mailto:hello@studio.example">` `footer.contact` (h2 role, uppercase, `display: inline-block; margin-top: 20px`); `<p class="body-l">` `footer.tagline` (`margin-top: 30px; max-width: 28ch`).
  2. `<form class="newsletter" novalidate>`: `<label for="nl-email" class="meta">` `footer.news_label` (`--pink`), `.newsletter__field` (Components → Newsletter field), `.newsletter__msg` (`role="status"`).
  3. `.footer__meta`: two lists, each with a meta-role heading in `--pink` (`footer.loc_h`, `footer.cap_h`) and items in meta role (`footer.loc.1–3`, `footer.cap.1–5`), `gap: 6px`, lists `margin-bottom: 30px`.
  4. `.footer__bar` (full-bleed, `background: var(--bg-deep); padding: 20px var(--grid-padding); font-size: var(--fs-small)`): below 1280 centred text `footer.copyright` in `--grey-copy` with the wordmark in `--paper`; ≥ 1280 `display: flex; justify-content: space-between` with `footer.legal.1` and `footer.legal.2` as trace links on the right (`gap: 30px`).
- **Motion:** contact link and columns `fade-in` on entry; trace underlines.

### DOM skeleton

```html
<!-- <html lang="en" class="no-js"> -->
<body data-theme="light">
  <a id="skip" class="skip pill" href="#main"></a>
  <div id="intro" class="intro-takeover" aria-hidden="true" hidden>
    <div class="intro-takeover__mask"><span class="intro-takeover__word"><sup></sup></span></div>
  </div>
  <div class="noise" aria-hidden="true"></div>

  <header id="site-header" class="header" data-transparent="true">
    <span class="header__bg" aria-hidden="true"></span>
    <a class="header__logo wordmark" href="#main"><sup></sup></a>
    <nav class="header__nav" aria-label="Primary">
      <ul><li style="--i:0"><a class="trace" href="#work"></a></li> <!-- ×6, --i 0..5 --></ul>
    </nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu">
      <svg class="menu-btn__dots"><circle class="dot dot--a"/><circle class="dot dot--b"/></svg>
      <span class="visually-hidden"></span>
    </button>
  </header>

  <div id="site-menu" class="menu" data-open="false" role="dialog" aria-modal="true" aria-label="">
    <div class="menu__scrim" data-close></div>
    <div class="menu__panel">
      <button class="menu__close" type="button" data-close></button>
      <nav class="menu__links" aria-label="Menu"><ul><li style="--i:0"><a></a></li> <!-- ×6 --></ul></nav>
      <div class="menu__initiatives">
        <p class="meta"></p>
        <ol><li class="initiative" style="--i:0"><span class="meta"></span><div class="initiative__thumb art art--m1"></div><h3 class="h5"></h3><p class="meta"></p></li> <!-- ×5 --></ol>
      </div>
      <p class="menu__meta meta"></p>
    </div>
  </div>

  <main id="main" tabindex="-1">
    <section id="reel" class="home-intro" data-theme="dark">
      <div class="reel-art" aria-hidden="true"><span class="reel-art__disc"></span><span class="reel-art__ring"></span><span class="reel-art__bar"></span><span class="reel-art__type"></span></div>
      <button class="reel__hit" type="button" aria-pressed="false"></button>
      <div class="cursor cursor--reel" aria-hidden="true"><span class="cursor__label"><span></span></span><span class="cursor__caption"></span></div>
      <div class="reel__bar"><span class="meta reel__caption"></span><span class="seeker"><span class="seeker__fill"></span></span><span class="meta seeker__time"></span></div>
    </section>

    <section id="overview" class="home-overview section" data-theme="light">
      <div class="meta-bar"><span class="meta-bar__line"></span><div class="meta-bar__row meta"><span></span><span></span></div></div>
      <h1 class="display masked"><span class="mask"><span class="line"></span></span> <!-- ×3 --></h1>
      <p class="intro reveal"></p>
      <a class="pill reveal" href="#work"><span class="pill__label"></span><svg class="pill__arrow"/></a>
    </section>

    <section id="work" class="home-cases section" data-theme="pink">
      <div class="meta-bar meta-bar--dot">…</div>
      <div class="section-head"><h2 class="h2 masked">…</h2><span class="carousel__index meta"></span></div>
      <div class="carousel">
        <ul class="carousel__track">
          <li class="card"><a class="card__link" href="#"><figure class="card__media"><span class="art art--c1"></span></figure><div class="card__info"><span class="meta"></span><h3 class="h5"></h3><p class="body"></p></div></a></li> <!-- ×6 -->
        </ul>
        <div class="cursor cursor--drag" aria-hidden="true"><span class="cursor__label"><span></span></span><span class="cursor__carets"></span></div>
      </div>
      <div class="carousel__foot"><span class="progress"><span class="progress__bar"></span></span><span class="carousel__index carousel__index--foot meta"></span></div>
    </section>

    <section id="clients" class="home-clients section" data-theme="light">
      <div class="meta-bar">…</div>
      <h2 class="h2 masked">…</h2>
      <ul class="clients"><li class="client"><span class="client__mark client__mark--1"></span></li> <!-- ×6 --></ul>
    </section>

    <section id="spotlight" class="home-spotlight section" data-theme="dark">
      <div class="meta-bar meta-bar--dot">…</div>
      <figure class="spot__fig"><div class="spot__media art art--spot" role="img"></div><figcaption class="meta"></figcaption></figure>
      <div class="spot__text"><blockquote class="pullquote masked">…</blockquote><p class="spot__cite meta"></p><a class="pill pill--inverted" href="#news">…</a></div>
    </section>

    <section id="news" class="home-news section" data-theme="light">
      <div class="meta-bar">…</div>
      <div class="section-head"><h2 class="h2 masked">…</h2><span class="news__count meta"></span></div>
      <ol class="news"><li class="post"><a class="post__link" href="#"><figure class="post__media"><span class="art art--n1"></span></figure><div class="meta-bar__row meta"><time></time><span></span></div><h3 class="h4"><span class="trace__text"></span></h3><p class="body"></p></a></li> <!-- ×3 --></ol>
    </section>
  </main>

  <footer id="contact" class="footer">
    <div class="footer__grid section">
      <div class="footer__contact"><p class="meta"></p><a class="footer__link h2 trace" href="mailto:hello@studio.example"></a><p class="body-l"></p></div>
      <form class="newsletter" novalidate><label class="meta" for="nl-email"></label><div class="newsletter__field"><input id="nl-email" type="email" name="email" autocomplete="email"><button type="submit"></button></div><p class="newsletter__msg meta" role="status"></p></form>
      <div class="footer__meta"><div><h2 class="meta"></h2><ul class="meta"></ul></div><div><h2 class="meta"></h2><ul class="meta"></ul></div></div>
    </div>
    <div class="footer__bar"><p class="meta"></p><nav class="footer__legal" aria-label="Legal"><a class="trace"></a><a class="trace"></a></nav></div>
  </footer>
  <!-- script.js is loaded in <head> with defer (see Build Specification → Head) -->
</body>
```

- Every `…` meta bar has the same inner markup as the overview's. The card and post links wrap their whole content (one tab stop each).

---

## Components

### Trace link (`.trace`)

The universal link affordance (observed on header nav, menu, footer contact link, work filters).

- **Anatomy:** `<a class="trace">` with `position: relative; display: inline-block; overflow: hidden; padding-bottom: 2px` (spec) and `::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: currentColor; transform: translate3d(-101%, 0, 0); }`. For multi-line links (news titles) the underline sits on an inner `.trace__text` span with `background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size var(--t-250) var(--ease-out)` (spec) instead of `::after`.
- **Tokens:** `currentColor`, `--t-250`, `--ease-out`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `currentColor` | underline off-left | `::after` `translate3d(-101%,0,0)` | — |
| Hover | none | unchanged | underline visible | `::after` animates `trace-in` → `translateZ(0)` | 250ms `--ease-out` |
| Hover out | none | unchanged | underline leaves right | `::after` `trace-out` → `translate3d(101%,0,0)` then resets | 250ms `--ease-out` |
| Focus-visible | none | unchanged | `outline: 2px solid currentColor; outline-offset: 4px` + underline visible | as hover | 250ms |
| Active / current (`aria-current="page"`) | none | unchanged | underline pinned | `trace-in` with `0s` duration, `forwards` | none |
| Disabled | n/a | n/a | n/a | n/a | n/a |

- **Implementation note (spec):** the "leaves to the right" needs a class swap: on `mouseleave` add `.is-out` for 250ms (`::after { animation: trace-out var(--t-250) var(--ease-out) forwards }`), then remove it. On `mouseenter` remove `.is-out` and the `:hover` rule runs `trace-in`. Without JS the hover-in still works and hover-out simply snaps back.

### Pill button (`.pill`, `.pill--inverted`)

- **Anatomy:** `<a class="pill">` → `<span class="pill__label">` + `<svg class="pill__arrow">` (9×9). Box: `position: relative; display: inline-flex; align-items: center; gap: 10px; height: var(--pill-h); padding: 2px 30px 0; border: 1px solid currentColor; border-radius: var(--radius-pill); overflow: hidden; isolation: isolate;` label role, uppercase, `line-height: 28px`. `::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--text-color); transform: translate3d(0, 100%, 0); transition: transform var(--t-250) var(--ease-out); }`.
- **Variants:** default (transparent, `currentColor` border); inverted (`.pill--inverted`: `background: var(--text-color); color: var(--background-color)`; its `::before` is `--pink`, spec). One size only.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--text-color` | 1px `currentColor` | `::before` at `translate3d(0,100%,0)` | — |
| Hover | `::before` fill `--text-color` | `--background-color` | unchanged | `::before` → `translate3d(0,0,0)`; arrow runs `push-arrow` | 250ms `--ease-out` (arrow 350ms) |
| Focus-visible | as hover | as hover | + `outline: 2px solid var(--text-color); outline-offset: 4px` | as hover | 250ms |
| Active / pressed | `--text-color` (no slide) | `--background-color` | unchanged | none | none |
| Disabled | transparent | `--text-color` | unchanged, whole pill `opacity: 0.25; cursor: default` | `::before` stays down | none |
| Inverted default | `--text-color` | `--background-color` | 1px `--text-color` | `::before` (`--pink`) down | — |
| Inverted hover | `--pink` | `--ink` | 1px `--pink` (spec) | `::before` up | 250ms `--ease-out` |

### Menu button (`.menu-btn`) and close button (`.menu__close`)

- **Anatomy:** 40×40 circle (`border: 1px solid currentColor; border-radius: 50%; display: grid; place-items: center; color: inherit; background: transparent`). Menu button holds the two-dot SVG (26×10, scaled to 18×7 inside the 40px circle, spec); close button holds the × icon (12×12).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `currentColor` | 1px `currentColor` | dots at rest | — |
| Hover | transparent | unchanged | unchanged | `.dot--a` `translateX(-2px)`, `.dot--b` `translateX(2px)` (close: × `rotate(90deg)`, spec) | 250ms `--ease-out` |
| Focus-visible | transparent | unchanged | `outline: 2px solid currentColor; outline-offset: 4px` | as hover | 250ms |
| Active / pressed | `currentColor` at 10 % (`background: color-mix(in srgb, currentColor 10%, transparent)`, spec) | unchanged | unchanged | `scale(0.96)` | 100ms |
| Expanded (`aria-expanded="true"`) | transparent | unchanged | unchanged | dots together (`translateX(0)`) | 250ms |

### Meta bar (`.meta-bar`)

- **Anatomy:** `<div class="meta-bar">` spanning `1 / -1` → `<span class="meta-bar__line">` (`display: block; height: 1px; background: currentColor; transform-origin: left; transform: scaleX(0)` until revealed) → `<div class="meta-bar__row meta">` (`display: flex; justify-content: space-between; margin-top: var(--meta-gap); margin-bottom: var(--meta-bottom)`; meta role, uppercase, `color: var(--text-secondary)`). Label left, value right. The dot variant (`.meta-bar--dot`) prefixes the label with `● ` (observed `data-dot-only` shows only the dot; the build keeps the label, spec).
- **Motion:** line `scale-in` (250ms → the build uses 650ms `--ease-out`, spec, so it reads at section scale), row `fade-in` 650ms with `--d-100`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (before reveal) | none | `--text-secondary`, `opacity: 0` | line `scaleX(0)` | — | — |
| Revealed (`.is-in`) | none | `opacity: 1` | line `scaleX(1)` | — | 650ms `--ease-out` |
| Hover / focus / active / disabled | n/a (not interactive) | n/a | n/a | n/a | n/a |

### Masked headline (`.masked`)

- **Anatomy:** every visual line is `<span class="mask"><span class="line">TEXT</span></span>`; `.mask { display: block; overflow: hidden; padding-bottom: 0.06em; margin-bottom: -0.06em; }` (spec: keeps descenders from clipping at line-height 0.9), `.line { display: block; transform: translateY(103%); }`. On reveal each `.line` runs `rise` (650ms `--ease-out`) with `animation-delay: calc(var(--l) * 80ms)` (spec stagger, `--l` set inline 0..n).
- **Rule:** line breaks are authored, not measured. The copy deck gives each line; at < 720 the build allows a `.line` to wrap inside its mask (the mask grows), which keeps the reveal working at 320px.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default (before reveal) | none | `--text-color` | none | `.line` `translateY(103%)` | — |
| Revealed | none | `--text-color` | none | `translateY(0)` | `rise` 650ms `--ease-out`, +80ms per line |
| Reduced motion / no JS | none | `--text-color` | none | `translateY(0)` | none |

### Follow cursor (`.cursor`, `.cursor--reel`, `.cursor--drag`)

- **Anatomy:** `<div class="cursor" aria-hidden="true">` positioned `absolute; left: 0; top: 0; width: var(--cursor-size); height: var(--cursor-size); margin: calc(var(--cursor-size) / -2) 0 0 calc(var(--cursor-size) / -2); border-radius: 50%; background: var(--cursor-bg); color: var(--cursor-text); display: grid; place-items: center; pointer-events: none; z-index: 2; transform: translate3d(var(--x), var(--y), 0) scale(0); transition: transform var(--t-350) var(--ease-out), width var(--t-250) var(--ease-out), height var(--t-250) var(--ease-out), margin var(--t-250) var(--ease-out)`. Inside: `.cursor__label` (label role, uppercase, `overflow: hidden; height: 1em`) wrapping a `<span>` that changes text; `.cursor__caption` (reel only, meta role, `font-size: 10px`, spec, `margin-top: 6px`); `.cursor__carets` (drag only, `‹ ›`, hidden until dragging).
- **Position:** JS sets `--x`/`--y` in px relative to the host each frame with a 0.2 lerp (Behavior & State → Cursors). The `transform` transition is disabled while following (`.is-following { transition-property: width, height, margin; }`) and only used for the scale in/out.
- **Label swap:** when the label text changes, the old `<span>` runs `translate-up-100` (650ms `--ease-garret`) while the new one enters from `translateY(100%)` (observed `carousel__cursor__label span` binding).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Hidden (pointer outside host) | `--cursor-bg` | `--cursor-text` | none | `scale(0)` | 350ms `--ease-out` |
| Visible (pointer inside) | `--cursor-bg` | `--cursor-text` | none | `scale(1)` at pointer | 350ms in, then lerp |
| Dragging (`.is-dragging`, drag only) | `--cursor-bg` | `--cursor-text` | none | size `--cursor-size-drag` (70px); label hidden, carets shown | 250ms `--ease-out` |
| Playing (reel only) | `--cursor-bg` | `--cursor-text` | none | label swaps to `reel.cursor_pause` | 650ms label swap |
| Focus-visible | n/a — the cursor is decorative; focus lands on `.reel__hit` / track, which get the outline | | | | |
| Touch (`hover: none`) | reel: static centred, `scale(1)`; drag: `display: none` | | | | |

### Case card (`.card`)

- **Anatomy:** `<li class="card">` → `<a class="card__link" href="#" draggable="false">` (block, no underline) → `<figure class="card__media">` (`aspect-ratio: 4 / 5; overflow: hidden; background: var(--bg-subtle)`) holding `<span class="art art--cN" role="img" aria-label="work.N.alt">` (absolute, inset 0) → `.card__info` (`padding-top: var(--grid-gutter)`): meta row `(0N) work.N.tag` (meta role, uppercase), `<h3 class="h5">` `work.N.title` (`margin-top: 8px`, uppercase), `<p class="body">` `work.N.desc` (`margin-top: 8px; max-width: 32ch`).
- **Sizes:** width `grid(var(--card-span))`: 276.08px at 375 (5 cols), 313.12px at 720, 413.33px at 1440; image height = width × 1.25.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | media `--bg-subtle` + art | `--text-color` | none | art `scale(1)` | — |
| Hover (pointer devices) | unchanged | unchanged | none | art `scale(1.04)` (spec) | 1000ms `--ease-out` |
| Focus-visible | unchanged | unchanged | `outline: 2px solid var(--text-color); outline-offset: 4px` on the link | art `scale(1.04)` | 1000ms |
| Active / pressed | unchanged | unchanged | none | none (a drag must not trigger navigation) | — |
| Revealed (`.is-in`) | — | info `opacity 0 → 1` | — | art `wipe-in` from `scale(1.75) translateX(-100%)` | 1000ms `--ease-in-out-hard`; info 650ms |

### Client mark (`.client__mark`)

- **Anatomy:** a `<span>` with the fictional client name styled as a logotype in `--font-sans` (only family allowed): each mark has its own weight, case, tracking and one glyph trick (Assets → Substitution plan → Client marks). Size `clamp(22px, 3.2vw, 44px)` (spec), `color: var(--text-color)`, `role="img"` with `aria-label`.
- **States:** not interactive. Default only; revealed with the list `fade-in`.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-color` | cell `border-top: 1px solid currentColor` | none | — |
| Hover / focus / active / disabled | n/a | n/a | n/a | n/a | n/a |

### News post (`.post`)

- **Anatomy:** `<li class="post">` → `<a class="post__link" href="#">` → `<figure class="post__media">` (`aspect-ratio: 4 / 5; overflow: hidden`, `art--nN`) → meta row (`margin-top: var(--grid-gutter)`, flex space-between: `<time datetime>` `news.N.date` and `news.N.cat`) → `<h3 class="h4">` with `.trace__text` `news.N.title` (`margin-top: 10px`) → `<p class="body">` `news.N.excerpt` (`margin-top: 10px`).

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | none | `--text-color` | none | art `scale(1)` | — |
| Hover | none | unchanged | title underline grows `0 1px → 100% 1px` | art `scale(1.04)` | 250ms underline, 1000ms art |
| Focus-visible | none | unchanged | link outline 2px `currentColor`, offset 4px; underline shown | as hover | as hover |
| Active / pressed | none | unchanged | none | none | — |
| Revealed | none | `opacity 0 → 1` | — | art `wipe-in` | 650ms / 1000ms, 100ms per post |

### Newsletter field (`.newsletter__field`)

- **Anatomy:** `position: relative; border-bottom: 1px solid rgba(244, 244, 244, 0.35)` (spec rest line) with `::after` (`position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--paper); transform: scaleX(0); transform-origin: left; transition: transform var(--t-250) var(--ease-garret)`). `<input>`: `width: 100%; height: 55px` (observed `5.5rem` line-height), no border, transparent background, `color: var(--paper)`, body-L role, `padding-right: 40px`; placeholder `footer.news_placeholder` in `--grey-placeholder`. Submit `<button>` 18×18 arrow, `position: absolute; right: 0; top: 50%; transform: translateY(-50%)`, `aria-label` `footer.news_submit`. Message `<p class="newsletter__msg meta">` under the field (`min-height: 1.2em; margin-top: 12px`), bold label role per the observed message style.

| State | Background | Text | Border / ring | Transform | Transition |
| --- | --- | --- | --- | --- | --- |
| Default | transparent | `--paper`, placeholder `--grey-placeholder` | rest line `rgba(244,244,244,0.35)` | `::after` `scaleX(0)` | — |
| Hover | transparent | unchanged | unchanged | `::after` `scaleX(0.5)` (observed underline starts at half) | 250ms `--ease-garret` |
| Focus-visible (`:focus-within`) | transparent | unchanged | `::after` full; input `outline: none` because the full underline plus a 2px `outline` on the field wrapper (`.newsletter__field:focus-within { outline: 2px solid var(--paper); outline-offset: 6px }`) mark focus | `scaleX(1)` | 250ms |
| Invalid (`data-state="error"`) | transparent | message `footer.news_error` in `--pink` with `● ` | `::after` `scaleX(1)`, `background: var(--pink)` | — | 250ms |
| Success (`data-state="done"`) | transparent | message `footer.news_done` in `--paper`; input cleared and `disabled` | full line | — | 250ms |
| Disabled | transparent | `opacity: 0.25` | unchanged | — | — |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Next.js | 13.x (Pages Router) | `__NEXT_DATA__` (`page`, `buildId`, `isFallback: false`, `gsp: true`); `framework-*.js`, `main-*.js`, `webpack-*.js`, `pages/_app-*.js` and per-route chunks | client-side routing via `next/router` |
| React | 18.x | `framework-*.js`; `jsx`, `jsxs`, `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` | in-view hooks toggle the keyframe "play" state |
| Sanity CMS client data | v3 image pipeline | `cdn.sanity.io/images/…` URLs; `blurHash`, `lqip`, `palette` metadata in `__NEXT_DATA__` | content source; images via `<picture>` `srcSet` at 720/1024/1280 |
| In-house motion utilities | — | function names `useMeasurements`, `updateColorScheme`, `setRendering`, `setOverflow`, `setAnimations`, `getEased` in a shared chunk | colour-scheme swap, eased scroll progress |
| Hotjar | site id in filename | `hotjar-*.js` | analytics — not reproduced |
| Google Tag Manager / gtag | several ids | `gtag/js` tags in `<head>` | analytics — not reproduced |
| accessiBe | — | `accessibe*.js`, `.acsb-trigger` widget | third-party accessibility overlay — not reproduced |
| Listrak insight | — | `insight.min*.js`, tracking pixel | marketing — not reproduced |

No GSAP, Three.js, Lottie, Framer Motion, Barba, Swup, Lenis or WebGL runtime was detected.

**Build allowances:** none. The sample MUST NOT load any script library or CDN script; everything is vanilla JS in `script.js` (one IIFE). The only external request is the Google Fonts stylesheet. With JS disabled the page renders fully: masked lines and reveals are visible, sections carry their theme colours themselves, the menu is reachable as an in-page anchor list (No-JS fallback).

---

## Animations (Catalog)

### CSS @keyframes

Observed bodies come from the global stylesheet (`tools/tmp/basicagency/playwright/css/81c1c90410e66ab0__022de1c5.css`), where each is also re-emitted per section under a hashed CSS-module name with the same body; line numbers were not recorded by v1. Durations are the token each binding uses.

| Name | Where (file:line) | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `fade-in` | global css (line n/r) | 650ms | `--ease-out` | section content reveal, menu items, reel hit layer (250ms linear there) |
| `fade-out` | global css | 650ms | `--ease-out` | intro overlay exit (build uses 250ms) |
| `rise` (observed `translate-up-0-masked`) | global css | 650ms | `--ease-out` | masked headline lines |
| `translate-up-0` | global css | 650ms | `--ease-out` | cursor label entering (from `100%`) |
| `translate-up-100` | global css | 500ms (650ms on cursor labels) | `--ease-garret` | intro mask exit, cursor label leaving |
| `translate-down-100` | global css | 500ms | `--ease-garret` | intro wordmark exit |
| `scale-in` | global css | 250ms (650ms on meta lines, spec) | `--ease-out` | meta-bar line |
| `trace-in` | global css | 250ms | `--ease-out` | link underline enters from the left |
| `trace-out` | global css | 250ms | `--ease-out` | link underline leaves to the right |
| `wipe-in` | global css | 1000ms | `--ease-in-out-hard` | card, post and spotlight image reveal |
| `push-arrow` | global css | 350ms | `--ease-out` | pill arrow nudge on hover |
| `header-in` (observed `header_fade-in` + `header_translate-up`) | global css | 500ms | `--ease-out-soft` | header items on load, menu items on open |
| `noise` | global css | 1000ms | `steps(2)` infinite | grain layer |
| `reel-drift`, `reel-spin`, `reel-slide` | (spec) | 9s / 14s / 6s | `linear` / `--ease-in-out-soft` | showreel stand-in while playing |

```css
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }

/* observed: translate-up-0-masked */
@keyframes rise { from { transform: translateY(103%); } to { transform: translateY(0); } }

@keyframes translate-up-0 { from { transform: translateY(100%); } to { transform: translateY(0); } }
@keyframes translate-up-100 { from { transform: translateY(0); } to { transform: translateY(-100%); } }
@keyframes translate-down-100 { from { transform: translateY(0); } to { transform: translateY(100%); } }

@keyframes scale-in { from { transform: scaleX(0); } to { transform: scaleX(1); } }

@keyframes trace-in { from { transform: translate3d(-101%, 0, 0); } to { transform: translateZ(0); } }
@keyframes trace-out { from { transform: translateZ(0); } to { transform: translate3d(101%, 0, 0); } }

@keyframes wipe-in {
  from { transform: scale(1.75) translateX(-100%); }
  to   { transform: scale(1) translateX(0); }
}

@keyframes push-arrow {
  0%    { transform: none; }
  50%   { transform: translateX(100%); }
  50.1% { transform: translateX(-100%); }
  100%  { transform: none; }
}

/* observed as two keyframes (header_fade-in + header_translate-up) run together */
@keyframes header-in {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* observed: 11 steps within ±9rem; exact step values not recorded — these are (spec) */
@keyframes noise {
  0%   { transform: translate3d(0, 0, 0); }
  10%  { transform: translate3d(-50px, -90px, 0); }
  20%  { transform: translate3d(-90px, 50px, 0); }
  30%  { transform: translate3d(70px, -90px, 0); }
  40%  { transform: translate3d(-50px, 90px, 0); }
  50%  { transform: translate3d(-90px, 10px, 0); }
  60%  { transform: translate3d(30px, 0, 0); }
  70%  { transform: translate3d(0, 90px, 0); }
  80%  { transform: translate3d(30px, 70px, 0); }
  90%  { transform: translate3d(-10px, 10px, 0); }
  100% { transform: translate3d(0, 0, 0); }
}

/* (spec) showreel stand-in */
@keyframes reel-drift {
  0%   { transform: translate3d(-8%, 4%, 0) scale(1); }
  50%  { transform: translate3d(10%, -6%, 0) scale(1.15); }
  100% { transform: translate3d(-8%, 4%, 0) scale(1); }
}
@keyframes reel-spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
@keyframes reel-slide {
  0%   { transform: translateX(-110%); }
  45%  { transform: translateX(0); }
  55%  { transform: translateX(0); }
  100% { transform: translateX(110%); }
}
```

Bindings:

```css
.noise { animation: noise var(--t-1000) steps(2) infinite; }
.masked.is-in .line { animation: rise var(--t-650) var(--ease-out) calc(var(--l, 0) * 80ms) both; }
.meta-bar.is-in .meta-bar__line { animation: scale-in var(--t-650) var(--ease-out) both; }
.meta-bar.is-in .meta-bar__row { animation: fade-in var(--t-650) var(--ease-out) var(--d-100) both; }
.reveal.is-in { animation: fade-in var(--t-650) var(--ease-out) var(--d-500) both; }
.card.is-in .art, .post.is-in .art, .spot__fig.is-in .art { animation: wipe-in var(--t-1000) var(--ease-in-out-hard) calc(var(--i, 0) * 100ms) both; }
.trace:hover::after, .trace:focus-visible::after { animation: trace-in var(--t-250) var(--ease-out) forwards; }
.trace.is-out::after { animation: trace-out var(--t-250) var(--ease-out) forwards; }
.pill:hover .pill__arrow { animation: push-arrow var(--t-350) var(--ease-out); }
html.is-ready .header > *, html.is-ready .header__nav li {
  animation: header-in var(--t-500) var(--ease-out-soft) both;
}
html.is-ready .header__logo { animation-delay: var(--initial-animation-delay); }
html.is-ready .header__nav li { animation-delay: calc(var(--initial-animation-delay) + 100ms + var(--i) * 25ms); }
html.is-ready .menu-btn { animation-delay: calc(var(--initial-animation-delay) + 275ms); }
.menu[data-open="true"] li { animation: header-in var(--t-500) var(--ease-out-soft) calc(100ms + var(--i) * 25ms) both; }
```

- Elements that animate in MUST start hidden only when JS runs: the hidden starting states are scoped under `html.js` (e.g. `html.js .masked .line { transform: translateY(103%); }`, `html.js .reveal { opacity: 0; }`), so no-JS users see everything.

### JS-driven animations

| Library | Animation / timeline | Trigger | Notes |
| --- | --- | --- | --- |
| vanilla | Intro timeline | `DOMContentLoaded` | adds classes on a fixed schedule; removed on end |
| vanilla rAF | Follow cursors (reel, drag) | `pointermove` over host | 0.2 lerp toward the pointer |
| vanilla rAF | Carousel progress bar | `scroll` on the track | transform from scroll ratio |
| vanilla rAF | Reel timecode + seeker | play | 96s loop (spec) |
| vanilla CSS var | Section themes | IntersectionObserver | `body[data-theme]` swap, CSS transition does the motion |

**Intro timeline** (spec composition of the observed take-over pieces; times from boot):

1. 0ms — `#intro` shown (`hidden` removed), wordmark at `translateY(103%)` inside the mask; `--initial-animation-delay` set to `1400ms` on `:root`.
2. 0–650ms — `.intro-takeover__word`: `rise`, 650ms `--ease-out`.
3. 900ms (650 + `--d-250`) — `.intro-takeover__mask`: `translate-up-100`, 500ms `--ease-garret`; simultaneously `.intro-takeover__word`: `translate-down-100`, 500ms `--ease-garret` (the two slide past each other; the word disappears through the mask's lower edge).
4. 1400ms — `#intro`: `fade-out`, 250ms linear; `html.is-ready` added at the same moment so the header stagger starts (logo at 1400ms, nav items at 1500 + N × 25ms, button at 1675ms).
5. 1650ms — `#intro` gets `hidden` again and is removed from the accessibility tree; `--initial-animation-delay` stays 1400ms (it only affected the header).
- Under reduced motion or if the page was loaded scrolled (`scrollY > 0`): skip steps 1–5, set `--initial-animation-delay: 0ms`, add `html.is-ready` at once.

**Reel timecode:** on play, `start = performance.now() - elapsed`; each frame `elapsed = (now - start) % 96000`; `seeker__fill.style.transform = scaleX(elapsed / 96000)`; time text `MM:SS / 01:36` updated only when the second changes. On pause, stop the loop and keep `elapsed`.

**Carousel progress:** `ratio = track.scrollLeft / (track.scrollWidth - track.clientWidth)` (0 if not scrollable); `bar.style.transform = translateX(ratio * (progress.clientWidth - bar.offsetWidth) px)`. Computed in one rAF per scroll burst.

### Page transitions

N/A for the one-page sample. Observed: Next.js client routing with no exit animation; the header updates its transparency flag per route; the Promise route uses a 300vh sticky panel whose `translate3d` is driven by `getEased(scrollProgress)` and commits navigation on `transitionend`. None of this is built.

---

## Behavior & State

All behaviour lives in one IIFE in `script.js`. Each block is guarded (`if (!el) return;`) so a missing element never throws. `const reduce = matchMedia('(prefers-reduced-motion: reduce)')`, `const hover = matchMedia('(hover: hover) and (pointer: fine)')`.

### Boot

- **Elements:** `html`, `body`, `#intro`.
- **State:** `html` starts with class `no-js`; the first statement of the IIFE replaces it with `js` (`document.documentElement.classList.replace('no-js', 'js')`). All hidden-before-reveal styles are scoped to `html.js`.
- **Events:** `DOMContentLoaded` → start the intro timeline (or skip) → set up every block below → generate the grain texture.
- **Edge cases:** if any block throws inside a `try`, log nothing to `console.error` outside the `catch` (repo test); the page must keep working.

### Grain texture

- **Elements:** `.noise`.
- **Pseudo-code:**
  1. `const c = document.createElement('canvas'); c.width = c.height = 100; const g = c.getContext('2d');`
  2. `const img = g.createImageData(100, 100);` for each pixel: `v = Math.random() * 255 | 0; data[i] = data[i+1] = data[i+2] = v; data[i+3] = Math.random() * 28 | 0;` (spec alpha 0–27, ≈ 11 % max).
  3. `g.putImageData(img, 0, 0); noise.style.backgroundImage = 'url(' + c.toDataURL('image/png') + ')';`
- **Edge cases:** if `getContext` returns null, leave `.noise` empty (no grain). Reduced motion: texture stays, animation paused (`animation-play-state: paused`).

### Header

- **Elements:** `#site-header`, `#reel`.
- **State:** `data-transparent` = `"true"` while the reel's bottom edge is below the header's bottom edge.
- **Events:** IntersectionObserver on `#reel` with `rootMargin: "-" + headerHeight + "px 0px 0px 0px"`, `threshold: 0` → `isIntersecting` ⇒ `"true"`, else `"false"`. Recompute `headerHeight` on `resize` (debounced 150ms) and re-observe.
- **Edge cases:** while the mobile menu (< 1280) is open, add `.header.is-over-menu` (spec): `color: var(--pink)` and `.header__bg { opacity: 0 }`, so the wordmark and button read on the dark panel; remove it on close.

### Section themes

- **Elements:** `body`, every `[data-theme]` section in `main`, `#contact`.
- **State:** `body.dataset.theme` ∈ `light | pink | dark`; initial `light`.
- **Events:** one IntersectionObserver with `rootMargin: "-50% 0px -50% 0px"`, `threshold: 0` (a line across the viewport middle) on all `main > section[data-theme]`. When an entry intersects, set `body.dataset.theme = entry.target.dataset.theme`. The reel being `dark` keeps the page dark while it is in the middle.
- **CSS:** `body { background-color: var(--background-color); color: var(--text-color); transition: background-color var(--t-650) var(--ease-out), color var(--t-650) var(--ease-out); }`. Sections have no background of their own (JS on); `html.no-js section[data-theme="pink"] { background: var(--pink); }`, `html.no-js section[data-theme="dark"] { background: var(--bg-dark); color: var(--white); }` provide the fallback.
- **Edge cases:** the footer has its own background, so the theme reached at the bottom (`light`, from news) does not matter. Reduced motion: transition 0.01ms (instant swap).

### Reveals

- **Elements:** `.masked`, `.meta-bar`, `.reveal`, `.card`, `.post`, `.spot__fig`, `.clients`, `.footer__grid > *`.
- **State:** `.is-in` added once; never removed.
- **Events:** IntersectionObserver `threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"`; on intersect add `.is-in`, `unobserve`. Cards and posts get `style="--i:N"` (index within their list) for the 100ms stagger.
- **Edge cases:** no IntersectionObserver → add `.is-in` to all at boot. Reduced motion → add `.is-in` at boot and the reduced-motion CSS removes animation.

### Menu

- **Elements:** `.menu-btn`, `#site-menu`, `[data-close]`, `.menu__links a`.
- **State:** `menu.dataset.open` `"false" | "true"`; `button[aria-expanded]` mirrors it; `html.is-menu-open` locks scroll (`overflow: hidden` on `html`).
- **Events:**
  1. `.menu-btn` click → open: set `data-open="true"`, `aria-expanded="true"`, add `html.is-menu-open`, set `inert` on `main` and `footer`, focus `.menu__close` after 50ms.
  2. `[data-close]` click, `Escape` keydown, or click on a `.menu__links a` → close: reverse every step, focus `.menu-btn`.
  3. Tab trap: on `keydown` Tab inside the menu, wrap between the first and last focusable elements of `.menu__panel` that are visible at the current width.
  4. `resize` across 1280 while open → close (spec) to avoid a half-visible panel.
- **Edge cases:** reduced motion → no slide or stagger (instant). No JS → the menu is never shown; the header's nav is hidden below 1280, so the build adds `html.no-js .header__nav { display: block; }` with the list wrapping under the wordmark (No-JS fallback).

### Cursors (reel and drag)

- **Elements:** host `#reel` with `.cursor--reel`; host `.carousel` with `.cursor--drag`.
- **State per cursor:** `x, y` (current), `tx, ty` (target), `visible` (bool), `raf` (id or 0).
- **Events:** only when `hover.matches`:
  1. `pointerenter` on host → `visible = true`; set `tx, ty` from `event.clientX/Y - host.getBoundingClientRect()`; snap `x = tx, y = ty`; add `.is-visible` (scale 1); start the loop.
  2. `pointermove` → update `tx, ty`.
  3. Loop: `x += (tx - x) * 0.2; y += (ty - y) * 0.2;` set `--x`, `--y`; stop when `!visible` and the scale-out transition has ended.
  4. `pointerleave` → `visible = false`; remove `.is-visible`.
  5. Window `scroll` while visible → the host rect moves; recompute target from the last client coordinates.
- **Edge cases:** `(hover: none)` → no listeners; reel cursor static centred; drag cursor `display: none`. Reduced motion → no lerp (set `x = tx` each move) and no scale transition.

### Reel player

- **Elements:** `.reel__hit`, `.cursor--reel .cursor__label`, `.reel-art`, `.seeker__fill`, `.seeker__time`, `#reel`.
- **State:** `playing` (false), `elapsed` (0 ms); `#reel.is-playing` toggles `animation-play-state: running` on the `.reel-art` children and shows the seeker (`opacity 1`).
- **Events:** `.reel__hit` click / Enter / Space → toggle: set `aria-pressed`, swap the accessible name (`reel.play_sr` ↔ `reel.pause_sr`), swap the cursor label (`reel.cursor_play` ↔ `reel.cursor_pause`) with the label-swap animation, start/stop the timecode loop (Animations → JS-driven → Reel timecode).
- **Edge cases:** pause automatically when `#reel` leaves the viewport (IntersectionObserver `threshold: 0`), keep `elapsed`. Reduced motion → the stand-in stays still even when "playing"; only the timecode and seeker update. Seeker is display-only (not draggable, spec — v1's scrubbing belongs to case-study pages).

### Carousel

- **Elements:** `.carousel`, `.carousel__track`, `.progress__bar`, `.carousel__index` (both instances), `.cursor--drag`.
- **State:** `dragging` (false), `startX`, `startScroll`, `moved` (px), `index` (1).
- **Events:**
  1. `pointerdown` on the track with `pointerType === "mouse"` and button 0 → `dragging = true; startX = e.clientX; startScroll = track.scrollLeft; moved = 0`; `track.setPointerCapture(e.pointerId)`; `track.style.scrollSnapType = "none"`; add `.is-dragging` to the cursor.
  2. `pointermove` while dragging → `dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx)); track.scrollLeft = startScroll - dx`.
  3. `pointerup` / `pointercancel` → `dragging = false`; restore snap (`""`); remove `.is-dragging`.
  4. `click` on a card link (capture phase) → if `moved > 6`, `preventDefault()` and `stopPropagation()`.
  5. `scroll` on the track → schedule one rAF: update the progress bar (Animations → JS-driven) and `index = Math.round(track.scrollLeft / cardStep) + 1` clamped to 1…6 where `cardStep = card.offsetWidth + gap`; write `(0N/06)` to both index elements.
  6. Keyboard: the track is `tabindex="0"` with `role="region"` and `aria-label` `work.region`; ArrowRight / ArrowLeft scroll by one `cardStep` (`scrollBy({ left: ±cardStep, behavior: reduce.matches ? "auto" : "smooth" })`).
- **Edge cases:** touch uses native scrolling (no pointer handlers act for `pointerType !== "mouse"`). `resize` → recompute `cardStep` and the progress. Card links also get `draggable="false"` so the browser's image drag never starts.

### News counter

- **Elements:** `.news`, `.news__count`.
- **Events:** below 1280 only, `scroll` on `.news` → rAF → `n = Math.round(scrollLeft / step) + 1` clamped 1…3 → `(0n/03)`; at ≥ 1280 write `(01/03)` (spec).

### Newsletter form

- **Elements:** `.newsletter`, `#nl-email`, `.newsletter__field`, `.newsletter__msg`.
- **State:** `field.dataset.state` ∈ `"" | "error" | "done"`.
- **Events:** `submit` → `preventDefault()`; trim the value; valid if it matches `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
  - invalid → `state = "error"`, `input.setAttribute('aria-invalid', 'true')`, message `● ` + `footer.news_error`, focus stays in the input.
  - valid → `state = "done"`, remove `aria-invalid`, clear and disable the input and button, message `footer.news_done`. Nothing is sent anywhere.
  - `input` event while `state === "error"` → clear the error state and message.
- **Edge cases:** no JS → the form has no `action`; submitting reloads the page (acceptable for a sample).

### Copyright year and anchors

- `footer.copyright` contains `{year}`; JS writes `new Date().getFullYear()` into `[data-year]` (HTML fallback text 2027).
- In-page links (`#work`, `#news`, …): `scroll-behavior: smooth` on `html` (removed under reduced motion), `scroll-margin-top: var(--header-h)` on sections; after navigation focus the target section's first heading (`tabindex="-1"` set by JS) without scrolling again (`preventScroll: true`).

### No-JS fallback

- Everything is visible (hidden states are scoped to `html.js`), sections carry their own theme backgrounds, the intro overlay stays `hidden`, the reel shows its static poster composition with the cursor centred, the carousel scrolls natively, the header nav shows at every width (wrapping under the wordmark below 1280) and the menu button is hidden (`html.no-js .menu-btn { display: none; }`).

---

## Assets

Inventory from `tools/tmp/basicagency/playwright/` (manifest + folder listings).

### 3D models

N/A — no `.glb`, `.gltf`, `.obj`, `.fbx` or `.usdz` files; the site is 2D.

### Fonts

| Family | Weights | Format(s) | Source | Self-hosted? |
| --- | --- | --- | --- | --- |
| SctoGroteskA | 300 (Regular), 400 (Medium), 700 (Bold) | woff2 (`@font-face` also lists woff/ttf and `local("SctoGroteskA")`) | `/_next/static/media/SctoGroteskA-Regular.1e986128.woff2`, `-Medium.2ede3563.woff2`, `-Bold.d6497298.woff2`; copies in `playwright/fonts/` | yes |

Build: Inter Tight 300/400/700 from Google Fonts (Typography → Font sourcing).

### Images

All `.png`/`.jpg`-named images in the dump are WebP (VP8) per `file(1)`; dimensions from the CDN filename suffix. Representative rows (16 content images + texture + pixel):

| Local path (`playwright/images/`) | Type | Dimensions | Size | Source URL | Notes |
| --- | --- | --- | --- | --- | --- |
| `11a5f82a…-1000x734__d76f3491.png` | WebP | 1000×734 | 41,706 B | Sanity CDN `…-1000x734.png` | landscape thumb |
| `4ceccaa8…-1000x734__8b199003.jpg` | WebP | 1000×734 | 62,640 B | Sanity CDN | spotlight-scale landscape |
| `f6a1cfb3…-1000x734__f83b0bda.png` | WebP | 1000×734 | 28,298 B | Sanity CDN | case thumb (stone statues) |
| `1f72d719…-1000x734__09a59f6a.jpg`, `8063a6f5…-1000x734__69dc3d34.jpg` | WebP | 1000×734 | — | Sanity CDN | blog thumbs |
| `2f2e3276…-1144x1430__66179055.png` | WebP | 1144×1430 (4:5) | 30,124 B | Sanity CDN | portrait card |
| `65a33a88…`, `67dacc14…`, `88289f3f…` `-1144x1430` | WebP | 1144×1430 (4:5) | 31–49 KB | Sanity CDN | portrait cards |
| `931c4de4…-720x900__e013bcbc.jpg`, `f1931ee5…-720x900__6d8e4730.jpg` | WebP | 720×900 (4:5) | 114,440 B / 30,308 B | Sanity CDN | portrait |
| `4a219fda…-630x788__30165356.jpg` | WebP | 630×788 (4:5) | — | Sanity CDN | news post |
| `1e04aa77…-870x544`, `40ec6ffa…-870x544` | WebP | 870×544 | — | Sanity CDN | case-study |
| `2fa0bb64…-2000x1468`, `e1ee6f12…-2000x1468` | WebP | 2000×1468 | 35,536 B / — | Sanity CDN | large landscape |
| `noise.e8298e81__5d28b77c.png` | PNG RGBA | 100×100 | 23,342 B | `/_next/static/media/noise.e8298e81.png` | grain tile |
| `insight_tag_errors__8e929256.gif` | GIF | 1×1 | — | marketing pixel | not a design asset |

Aspect ratios that matter for the build: portrait 4:5 (cards, news posts), landscape 1000:734 (spotlight). Images load through `<picture>` with `srcSet` at 720/1024/1280 and a blurhash/LQIP placeholder in the original.

### SVGs & icons

- The five files under `playwright/svgs/` are WebP client logos despite the extension (128×42, 272×92, 1024×200, 42×42, 171×42).
- Inline SVG: the wordmark (header, menu, footer), the menu dots, the close ×, carets, and article share icons (bird, f, in, P, envelope, `+` toggle 12×12) in a share bundle; all `fill="currentColor"`.
- Build: no logo artwork — a text wordmark; client logos replaced by text marks; icons per Iconography.

### Audio & video

| Local path | Type | Notes |
| --- | --- | --- |
| `playwright/media/c6fb986a…__fc8a82ef.mp4` | MP4 (ISO 14496-14) | the homepage showreel, played in the custom `.video-player` with a poster image, label "play" cursor and a caption with a year range |
| (runtime) `audio.asset.url` | audio | a Promise-page audio player; not in the dump; not on the homepage |

### Substitution plan for the build

Every `.art` is `position: absolute; inset: 0; background-size: cover;` inside an `overflow: hidden` frame. No raster files, no hotlinks; the only generated bitmap is the grain (canvas, at runtime).

| Original asset / role | Build replacement | Exact recipe |
| --- | --- | --- |
| Showreel MP4 + poster | `.reel-art` CSS composition | container `background: radial-gradient(120% 90% at 70% 30%, #3A3936 0%, #252422 55%, #191918 100%)`. `.reel-art__disc`: `position: absolute; width: 46vmax; aspect-ratio: 1; left: 8%; top: 18%; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #FFFFFF 0%, #F9CDCD 35%, #D99A9A 100%); filter: blur(2px); animation: reel-drift 9s var(--ease-in-out-soft) infinite paused;`. `.reel-art__ring`: `position: absolute; left: 62%; top: 50%; width: 38vmax; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(244, 244, 244, 0.5); border-top-color: #F4F4F4; transform: translate(-50%, -50%); animation: reel-spin 14s linear infinite paused;`. `.reel-art__bar`: `position: absolute; left: 0; right: 0; top: 64%; height: 18vh; background: #F4F4F4; mix-blend-mode: difference; animation: reel-slide 6s var(--ease-in-out-hard) infinite paused;`. `.reel-art__type`: `position: absolute; left: var(--grid-padding); top: 22%; font: 700 14vw/0.85 var(--font-sans); letter-spacing: -0.05em; text-transform: uppercase; color: transparent; -webkit-text-stroke: 1px rgba(244, 244, 244, 0.35);` text `reel.art_word`. `#reel.is-playing .reel-art > * { animation-play-state: running; }` |
| Case-study images (4:5) | `.art--c1` … `.art--c6` | c1 `linear-gradient(160deg, #D8D0C2 0%, #8D7B66 55%, #3B3128 100%)` + `::after` a pale arch: `left: 25%; right: 25%; top: 20%; bottom: 0; border-radius: 50% 50% 0 0 / 30% 30% 0 0; background: #EFE8DC;` · c2 `linear-gradient(180deg, #F2E6C9 0%, #E2B04A 60%, #8A5A1C 100%)` + `::after` circle `width: 46%; aspect-ratio: 1; left: 27%; top: 30%; border-radius: 50%; background: #FFF6E2;` · c3 `radial-gradient(circle at 50% 60%, #DDE5D3 0%, #6F8F6B 50%, #24331F 100%)` + `::after` a white court line `left: 10%; right: 10%; top: 62%; height: 2px; background: #FFFFFF;` · c4 `linear-gradient(135deg, #1D2B4F 0%, #3B5BDB 50%, #A7B7F5 100%)` + `::after` phone slab `left: 32%; right: 32%; top: 14%; bottom: 14%; border: 2px solid rgba(255, 255, 255, 0.8);` (spec: the one rounded art detail, `border-radius: 18px`) · c5 `linear-gradient(200deg, #C8102E 0%, #7A0A1C 60%, #2A0509 100%)` + `::after` bucket `left: 30%; right: 30%; top: 35%; bottom: 0; background: linear-gradient(90deg, #FFFFFF 0 20%, #C8102E 20% 40%, #FFFFFF 40% 60%, #C8102E 60% 80%, #FFFFFF 80%); clip-path: polygon(0 0, 100% 0, 88% 100%, 12% 100%);` · c6 `conic-gradient(from 200deg at 50% 50%, #191918, #5E5E5E, #F4F4F4, #191918)` + `::after` record hole `width: 10%; aspect-ratio: 1; left: 45%; top: 45%; border-radius: 50%; background: #F9CDCD;` |
| Spotlight image (1000:734) | `.art--spot` | `linear-gradient(115deg, #F9CDCD 0%, #F9CDCD 38%, #F4F4F4 38%, #F4F4F4 62%, #252422 62%)`; `::before` a tall figure `left: 18%; width: 22%; top: 12%; bottom: 0; background: linear-gradient(180deg, #252422, #3A3936); border-radius: 50% 50% 0 0 / 18% 18% 0 0;`; `::after` a spot of light `width: 30%; aspect-ratio: 1; right: 12%; top: 18%; border-radius: 50%; background: radial-gradient(circle, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0) 70%);` |
| News images (4:5) | `.art--n1` … `.art--n3` | n1 `linear-gradient(180deg, #F4F4F4 0%, #F9CDCD 100%)` + `::after` the text `01` in `--font-sans` 700 `30cqw`-style size (`font-size: 9vw`, 4vw at ≥ 1280) `color: #252422; position: absolute; left: 8%; bottom: 4%; line-height: 0.85;` · n2 `repeating-linear-gradient(90deg, #252422 0 2px, #EAEAEA 2px 24px)` + `::after` pink disc `width: 40%; aspect-ratio: 1; left: 30%; top: 30%; border-radius: 50%; background: #F9CDCD;` · n3 `linear-gradient(160deg, #191918 0%, #3A3936 100%)` + `::after` a sound-wave bar row `left: 10%; right: 10%; top: 45%; height: 10%; background: repeating-linear-gradient(90deg, #F9CDCD 0 4px, transparent 4px 10px);` |
| Menu initiative thumbs (4:3) | `.art--m1` … `.art--m5` | m1 `#F9CDCD` + centred `#252422` dot 20%; m2 `linear-gradient(90deg, #252422 50%, #F4F4F4 50%)`; m3 `repeating-linear-gradient(0deg, #EAEAEA 0 10px, #F4F4F4 10px 20px)`; m4 `radial-gradient(circle at 30% 70%, #F9CDCD 0 25%, #252422 26%)`; m5 `linear-gradient(180deg, #191918 0%, #5E5E5E 100%)` |
| Client logos (WebP) | `.client__mark--1…6` text marks | 1 `HARBOR & PINE` 700, `letter-spacing: 0.08em` (the one positively tracked mark), `&` in 300 · 2 `lumen` 400 lowercase, `letter-spacing: -0.06em`, a `●` after it at 0.5em in `--pink` with a 1px `--ink` ring · 3 `ATLAS/COURTS` 700, slash at 300 · 4 `fieldwave` 700 lowercase italic-free, an underline `border-bottom: 3px solid currentColor` · 5 `KETTLE+COAL` 700, `+` raised `vertical-align: 0.2em` · 6 `Saltmarsh` 400 title case, first letter 700 |
| Wordmark SVG | text wordmark | `BASIC/DEPT` + `<sup>®</sup>`, 700, uppercase, `letter-spacing: -0.05em`, `®` at `0.42em`, `vertical-align: super` |
| Grain PNG | canvas-generated 100×100 tile | Behavior & State → Grain texture |
| Share icons | none | not on the sample page |

The build MUST NOT hotlink or copy any asset from the original site (no Sanity CDN URLs, no `/_next/` paths, no video).

---

## Motion & Interaction

### Principles

- Named curves only: `--ease-out` for reveals, underlines and the pill; `--ease-out-soft` for header/menu item staggers and menu fades; `--ease-in-out-hard` for big movements (image wipes, desktop menu panel); `--ease-garret` for the intro and label swaps; `--ease-in-out-soft` for the reel drift. `--bounce` is defined but unused on the homepage.
- Durations come from the time tokens: 250ms (interaction), 500ms (header, menu, intro), 650ms (content reveals, theme swap), 1000ms (wipes, panel, noise cycle).
- Delays compose as `var(--d-N) + var(--initial-animation-delay)` for anything in the first viewport (observed pattern); below-the-fold reveals use only their own `--d-N` from the moment they intersect.
- Motion always reveals content from a mask or slides it along one axis; nothing bounces, spins (except the reel's ring) or fades from scale.

### Specific behaviors

- **Link hover:** trace underline in from the left (250ms), out to the right on leave.
- **Pill hover:** fill rises from the bottom edge (250ms) and the arrow pushes out right and re-enters from the left (350ms).
- **Menu button hover:** the two dots part by 2px each (250ms).
- **Headlines:** masked lines rise from `103%` (650ms, +80ms per line).
- **Images:** wipe in from the left while scaling from 1.75 to 1 (1000ms `--ease-in-out-hard`).
- **Theme:** page background cross-fades between light, pink and dark over 650ms as sections reach the viewport middle.
- **Cursors:** the azalea circle follows the pointer with a 0.2 lerp; it grows from 0 on enter (350ms), shrinks to 70px while dragging (250ms), and swaps its label with a vertical roll (650ms `--ease-garret`).
- **Carousel:** native horizontal scroll with snap, mouse-drag to scroll, a 2px progress bar and a `(0N/06)` index.
- **Menu:** mobile panel fades in (500ms) and its links stagger up 25ms apart; desktop scrim fades and the white panel slides from the right (1000ms), initiatives stagger in.
- **Grain:** jumps between 11 offsets each second (`steps(2)`), forever.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  .noise, .reel-art > * { animation: none !important; }
  html.js .masked .line, html.js .reveal, html.js .meta-bar__row { transform: none !important; opacity: 1 !important; }
  html.js .meta-bar__line { transform: none !important; }
  .card .art, .post .art, .spot__fig .art { transform: none !important; }
}
```

JS under `reduce.matches`: skip the intro, no cursor lerp, reveals applied at boot, theme swaps instant, reel stand-in stays still while "playing", arrow-key carousel scrolling uses `behavior: "auto"`. Listen to `reduce.addEventListener('change', …)` and re-apply.

---

## Responsive Behavior

| Breakpoint | Media query | Gutter | Columns | Changes |
| --- | --- | --- | --- | --- |
| Mobile | default (< 720px) | padding `5.4vw`, gutter 16px | 6 | wordmark + menu button only; dark full-screen menu with 6 links; display 40px; cards 5 cols wide (one card + peek); news as a swipe track; footer stacked; copyright centred |
| Tablet | `(min-width: 720px)` | `5.4vw` / 16px | 6 | type steps up (display 64px, h2 32px…); cards 3 cols (two + peek); news 3 cols wide in the track; menu links 24px; footer newsletter and meta lists side by side under the contact block |
| Laptop | `(min-width: 1024px)` | `5.4vw` / 16px | 6 | no layout change beyond wider columns (observed breakpoint kept for the client wall: still 2 per row) |
| Desktop | `(min-width: 1280px)` | 80px / 20px | 12 | header nav visible, header 128px tall; desktop menu = scrim + white initiatives panel; display `6.25vw`; cards 4 cols (three + peek); clients 3 per row; spotlight two-column; news 3-up static grid; footer three columns; copyright bar a flex row |
| Wide | `(min-width: 1680px)` | 80px / 20px | 12 | nothing new; display type keeps scaling (105px at 1680); `.intro` gets `max-width: 34ch` (spec) to cap line length |

Per section:

- **Header:** height `calc(18px + (15px + 2.5vw) * 2)` → 128px at 1280; wordmark 18 → 22px; nav only ≥ 1280.
- **Showreel:** `max(560px, 100svh)` at every width; `.reel__bar` caption hidden below 720 (spec: only the seeker + time show) to keep one line.
- **Overview:** display wraps by authored lines; at < 720 each `.line` may wrap internally; intro full width < 720.
- **Case studies:** card span 5 / 3 / 4; foot index visible only < 720.
- **Clients:** cell height 120px (< 1280) / 180px (≥ 1280).
- **Spotlight:** stacked < 1280 with the figure first and `margin-top: 40px` before the quote.
- **News:** scroll track < 1280 (span 5 / 3), static 3-column grid ≥ 1280.
- **Footer:** stacked < 720; two-row layout 720–1279 (contact full width, newsletter cols 1–3, meta cols 4–6); three columns ≥ 1280.

**320px rule:** at 320×568 the grid padding is 17.28px, `--col` 50.24px, a card is 235.2px wide; the longest display line in the copy deck (`ENGINEERING` — 11 uppercase letters at 40px with `-0.05em`) measures ≈ 270px and fits the 285.4px content width; `document.documentElement.scrollWidth === 320` with the menu closed and open; the newsletter submit never overlaps typed text (`padding-right: 40px`).

**Touch (`(hover: none)`):** no custom cursors (reel cursor static and centred as the play target; drag cursor removed), `cursor: auto` everywhere, carousel and news use native swipe with `scroll-snap-type: x mandatory` (spec, stronger than desktop's proximity), no hover zoom on art, trace underlines appear only on `:focus-visible` and `aria-current`.

---

## Content & Voice

- **Tone:** confident, plainspoken, a little wry. Short declarative statements about what the agency does; never superlatives or "award-winning" boasts. First-person plural ("we") in body copy; the brand name in meta rows.
- **Sentence length:** intro paragraph 25–40 words in two sentences; card and news blurbs 6–14 words; headlines 1–4 words per line.
- **Capitalization:** headlines, nav, labels, meta rows, cursor labels and the footer link are UPPERCASE via CSS (`text-transform`) — the HTML text is written in title or sentence case so screen readers do not spell it out. Body, blurbs, quote and tagline are sentence case.
- **Punctuation:** Oxford comma; en dash in ranges; the `●` glyph as a separator and bullet; numbered indices in parentheses `(01)`, `(01/06)`; `®` only after the wordmark.
- **CTA vocabulary:** short verb phrases — "see", "read", "start". Pills say where they go ("Selected work", "Read the article").
- **Names:** every client, project and initiative name below is fictional; no real brands, people, publications or addresses. City names are generic office cities with no street addresses.

### Copy deck for the build

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | BASIC/DEPT® — agency homepage study (sample) | 44 |
| `meta.description` | meta description | A study of an agency homepage: showreel with a follow cursor, uppercase grotesque type, a draggable case carousel and per-section colour themes. | 143 |
| `skip.label` | `#skip` | Skip to content | 15 |
| `brand.wordmark` | header, intro, footer | BASIC/DEPT | 10 |
| `header.home` | logo `aria-label` | BASIC/DEPT, back to top | 23 |
| `header.menu_open` | menu button (hidden text) | Open menu | 9 |
| `header.menu_close` | close button `aria-label` | Close menu | 10 |
| `menu.label` | menu dialog `aria-label` | Site menu | 9 |
| `nav.1` | nav link 1 → `#work` | Work | 4 |
| `nav.2` | nav link 2 → `#overview` | About | 5 |
| `nav.3` | nav link 3 → `#news` | News | 4 |
| `nav.4` | nav link 4 → `#spotlight` | Thinking | 8 |
| `nav.5` | nav link 5 → `#` | Careers | 7 |
| `nav.6` | nav link 6 → `#contact` | Contact | 7 |
| `menu.initiatives_label` | desktop panel meta row | ● Side projects | 15 |
| `menu.init.1.title` / `.label` | initiative 1 | Night Shift / Live sessions | 11 / 13 |
| `menu.init.2.title` / `.label` | initiative 2 | Margins / Essays and perspectives | 7 / 25 |
| `menu.init.3.title` / `.label` | initiative 3 | Groundwork / Inside the studio | 10 / 17 |
| `menu.init.4.title` / `.label` | initiative 4 | Open Table / Creative community | 10 / 18 |
| `menu.init.5.title` / `.label` | initiative 5 | Loud Room / Podcast series | 9 / 14 |
| `menu.contact` | menu foot | hello@studio.example | 20 |
| `reel.play_sr` | `.reel__hit` name (paused) | Play the showreel | 17 |
| `reel.pause_sr` | `.reel__hit` name (playing) | Pause the showreel | 18 |
| `reel.cursor_play` | reel cursor label | Play reel | 9 |
| `reel.cursor_pause` | reel cursor label (playing) | Pause | 5 |
| `reel.caption` | cursor caption + bar caption | Showreel ● 2027 cut | 19 |
| `reel.art_word` | outlined word in the stand-in | Make it move | 12 |
| `overview.meta` | meta row label | BASIC/DEPT® / Capabilities | 26 |
| `overview.h1` | display, 3 lines | Brand, / Product, / Engineering | 29 |
| `overview.intro` | intro paragraph | We build brands, products and the software that runs them, with one team from first sketch to launch day. We like hard problems, honest deadlines and work that people actually remember. | 189 |
| `overview.cta` | pill | Selected work | 13 |
| `work.meta` | meta row label | ● Selected work | 15 |
| `work.h2` | section title | Case studies | 12 |
| `work.region` | track `aria-label` | Case studies, scroll sideways | 29 |
| `work.cursor` | drag cursor label | Drag | 4 |
| `work.1.title` / `.tag` | card 1 | Harbor & Pine / Commerce | 13 / 8 |
| `work.1.desc` | card 1 | A calmer online store for a coastal outdoor label. | 50 |
| `work.1.alt` | card 1 art | A pale arch against warm stone tones | 36 |
| `work.2.title` / `.tag` | card 2 | Lumen Grocers / Brand identity | 13 / 14 |
| `work.2.desc` | card 2 | Identity and packaging for a neighbourhood grocery chain. | 57 |
| `work.2.alt` | card 2 art | A cream sun on a mustard gradient | 33 |
| `work.3.title` / `.tag` | card 3 | Atlas Courts / Campaign | 12 / 8 |
| `work.3.desc` | card 3 | A season launch for a racquet-sports brand. | 43 |
| `work.3.alt` | card 3 art | A white court line across deep green | 36 |
| `work.4.title` / `.tag` | card 4 | Fieldwave / Product design | 9 / 14 |
| `work.4.desc` | card 4 | A mobile app that makes switching carriers painless. | 52 |
| `work.4.alt` | card 4 art | A phone outline on electric blue | 32 |
| `work.5.title` / `.tag` | card 5 | Kettle+Coal / Digital ordering | 11 / 16 |
| `work.5.desc` | card 5 | Ordering flows for a fast-growing fried-chicken chain. | 54 |
| `work.5.alt` | card 5 art | A striped bucket on a red gradient | 34 |
| `work.6.title` / `.tag` | card 6 | Saltmarsh Records / Editorial | 17 / 9 |
| `work.6.desc` | card 6 | A listening room and shop for an independent label. | 51 |
| `work.6.alt` | card 6 art | A dark record with a pink centre | 32 |
| `clients.meta` | meta row label | BASIC/DEPT® / Partners | 22 |
| `clients.h2` | section title | Who we work with | 16 |
| `clients.1` … `clients.6` | marks (`aria-label`) | Harbor & Pine · Lumen · Atlas Courts · Fieldwave · Kettle+Coal · Saltmarsh | — |
| `spotlight.meta` | meta row label | ● In the press | 14 |
| `spotlight.caption` | figcaption | Studio floor, winter 2026 | 25 |
| `spotlight.alt` | figure `aria-label` | A figure in silhouette against pink and white panels | 52 |
| `spotlight.quote` | pull quote, 4 lines | They make brands / feel like they were / always part of / the culture. | 64 |
| `spotlight.cite` | attribution | — A design trade weekly, agency feature | 39 |
| `spotlight.cta` | inverted pill | Read the article | 16 |
| `news.meta` | meta row label | ● Latest news | 13 |
| `news.h2` | section title | News | 4 |
| `news.1.date` / `.cat` | post 1 | Nov 12, 2026 / Studio | 12 / 6 |
| `news.1.title` | post 1 | Three new partners join the studio | 34 |
| `news.1.excerpt` | post 1 | Strategy, motion and engineering leads, all in one week. | 56 |
| `news.2.date` / `.cat` | post 2 | Oct 28, 2026 / Work | 12 / 4 |
| `news.2.title` | post 2 | Shortlisted twice for web craft | 31 |
| `news.2.excerpt` | post 2 | Two of this year's launches made a judges' list. | 48 |
| `news.3.date` / `.cat` | post 3 | Oct 03, 2026 / Podcast | 12 / 7 |
| `news.3.title` | post 3 | Episode 12: designing for loud rooms | 36 |
| `news.3.excerpt` | post 3 | Our design director on sound, space and brand events. | 53 |
| `news.1.alt` … `news.3.alt` | art labels | Pink gradient with a large 01 · A pink disc on a striped grid · A row of sound bars on charcoal | — |
| `footer.eyebrow` | contact eyebrow | ● New business | 14 |
| `footer.contact` | big link | Start a project | 15 |
| `footer.tagline` | under the link | Tell us what is stuck. We are good at the hard parts. | 53 |
| `footer.news_label` | newsletter label | Newsletter | 10 |
| `footer.news_placeholder` | input placeholder | Your email | 10 |
| `footer.news_submit` | submit `aria-label` | Subscribe | 9 |
| `footer.news_error` | error message | Enter a valid email address | 27 |
| `footer.news_done` | success message | Thanks, you are on the list | 27 |
| `footer.loc_h` | list heading | Offices | 7 |
| `footer.loc.1` / `.2` / `.3` | locations | San Diego · Chicago · San Francisco | — |
| `footer.cap_h` | list heading | Capabilities | 12 |
| `footer.cap.1` … `.5` | capabilities | Strategy · Brand · Product · Content · Engineering | — |
| `footer.copyright` | copyright bar | © {year} BASIC/DEPT® sample — a design study | 45 |
| `footer.legal.1` | legal link | Privacy | 7 |
| `footer.legal.2` | legal link | Accessibility | 13 |

- `/` inside `overview.h1` and `spotlight.quote` marks the authored line breaks (one `.mask > .line` each); it is not printed.
- `{year}` is written by JS (`[data-year]`), with `2027` in the HTML.
- The single email address is fictional (`.example`); there are no phone numbers or street addresses anywhere.

---

## Information Architecture

| Route | Purpose | In the sample |
| --- | --- | --- |
| `/` | homepage: reel, overview, case carousel, clients, spotlight, news | this page |
| `/services` | capabilities index (`workIntro`, service list) | `nav.1` → `#work` |
| `/about` | intro statement, numbered gallery, agency stats, capabilities, awards list with image takeover, team grid | `nav.2` → `#overview` |
| `/blog`, `/blog/[slug]` | news index with category radio filters; article detail with share bar | `nav.3` → `#news`; posts → `#` |
| `/thinking` | long-form essays, same structure as the blog | `nav.4` → `#spotlight` |
| `/careers` | department listings | `nav.5` → `#` |
| `/contact` | offices with live local times, newsletter, contact form | `nav.6` → `#contact` |
| `/case-studies/[slug]` | case-study detail: chapter titles, video intro with cursor, media, results, contact form | cards → `#` |
| Promise hub (three routes) | a commitment programme with results infographics and a scroll-driven "next page" panel | not linked |
| `/privacy-policy` | legal | `footer.legal.1` → `#` |

Global navigation (observed): six items — Work, About, News, Thinking, Careers, Contact. The menu panel adds five numbered initiative cards (replaced by fictional ones in the copy deck).

---

## Accessibility

- **Color contrast:** see Color → Pairings. Every text pairing in the build is ≥ 4.5:1; the observed copyright grey (2.71:1) is replaced by `--grey-copy` `#8C8A86` (5.11:1). Pink is never used for small text on light surfaces; on dark it reaches 10.81:1. While the case section is pink the cursor turns `--ink` so it keeps 10.81:1 against the page.
- **Text over the reel:** the header and reel bar sit over the stand-in. The stand-in keeps its light shapes (disc, bar) away from the top 128px and bottom 90px (disc `top: 18%`, bar `top: 64%` with `height: 18vh` ends at 82 %) and the bar caption has the bottom gradient, so white text sits on ≥ `#3A3936` (10.50:1 with `#F4F4F4`, higher with `#FFFFFF`).
- **Focus indicators:** the original removes outlines (`button:focus, input:focus { outline: none }`). Build:

```css
:focus { outline: none; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.card__link:focus-visible, .post__link:focus-visible { outline-offset: 6px; }
.carousel__track:focus-visible, .news:focus-visible { outline-offset: -2px; }
.reel__hit:focus-visible { outline: 2px solid var(--white); outline-offset: -8px; }
```

- **Skip link:** `#skip` → `#main` (`tabindex="-1"`), visible on focus (Page Blueprint 1). Not present in the original.
- **Keyboard:** DOM order = skip → wordmark → nav (≥ 1280) → menu button → reel play button → overview pill → carousel track (arrow keys) → 6 card links → spotlight pill → news track (< 1280) → 3 post links → footer contact link → email input → submit → 2 legal links. The menu sits after the header in the DOM but is `hidden`/`visibility: hidden` while closed, so it adds no tab stops. Menu: focus trap, `Escape` closes, focus returns to the button.
- **Landmarks:** `<header>`, `<nav aria-label="Primary">`, the menu `role="dialog" aria-modal="true"` with its own `<nav aria-label="Menu">`, `<main id="main">`, `<footer>` (implicit contentinfo) with `<nav aria-label="Legal">`. One `<h1>` (overview display). `<h2>` per section title and the two footer list headings; `<h3>` for cards, posts and initiatives.
- **Names:** the reel button's name switches between play and pause and `aria-pressed` reflects state; the carousel track is a labelled region; card and post links get their names from their titles (the art spans are `role="img"` with labels).
- **Live regions:** only `.newsletter__msg` (`role="status"`). Cursor labels and counters are `aria-hidden` / not announced.
- **Motion:** full reduced-motion handling (Motion & Interaction → Reduced motion), absent in the original. The grain stops jittering.
- **Uppercase:** done with CSS only, so assistive tech reads words, not letters.
- **Forms:** visible `<label for>`, `type="email"`, `autocomplete="email"`, `aria-invalid` and `aria-describedby="nl-msg"` on error.
- **Language:** `<html lang="en">`.
- **Third-party overlay:** the original's accessibility widget is not reproduced; the build meets the checks above natively.

---

## Build Specification

### Files

- `showcase/html/basicagency/index.html` — links `../../css/basicagency/style.css`
  and `../../js/basicagency/script.js` (two levels up, exactly).
- `showcase/css/basicagency/style.css` — tokens first, then base, layout,
  components, sections, utilities, media queries, reduced motion.
- `showcase/js/basicagency/script.js` — one IIFE, no build step, no modules
  that need a bundler.

### Head

```html
<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BASIC/DEPT® — agency homepage study (sample)</title>
  <meta name="description" content="A study of an agency homepage: showreel with a follow cursor, uppercase grotesque type, a draggable case carousel and per-section colour themes.">
  <meta name="theme-color" content="#F4F4F4">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/basicagency/style.css">
  <script src="../../js/basicagency/script.js" defer></script>
</head>
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every string from the copy deck (6 nav items, 5 initiatives, 6 cards, 6 client marks, 3 posts), authored line breaks as `.mask > .line` spans with `style="--l:N"`.
2. Paste the Design Tokens block (`:root`, the two `min-width` overrides and the three `body[data-theme]` rules) at the top of `style.css`.
3. Base: reset, `box-sizing`, `body` (font, colour, background, theme transition), `::selection`, `.visually-hidden`, skip link, focus styles, `html.js` hidden-state scoping.
4. Type classes (`.display`, `.h2`, `.intro`, `.h4`, `.h5`, `.pullquote`, `.body-l`, `.body`, `.meta`, `.label`, `.wordmark`) with uppercase rules.
5. Grid: `.section` grid with `--grid-cols`, gutter and padding; section spacing; meta bar.
6. Components: trace link, pill (both variants), menu/close buttons, masked headline, follow cursor, case card, client mark, news post, newsletter field.
7. Header (transparent and filled states) and the menu (mobile panel, desktop scrim + panel, initiatives grid).
8. Sections in order: showreel stand-in and bar, overview, case carousel with track/progress/index, clients wall, spotlight, news (track and grid), footer and copyright bar.
9. All `@keyframes` and bindings from the catalog; the grain layer.
10. Responsive rules for 720, 1024, 1280 and 1680; `(hover: none)` rules; 320px check.
11. Reduced-motion block.
12. JS in one IIFE, each block guarded: boot (`no-js` → `js`), intro timeline, grain texture, header observer, section themes, reveals, menu, cursors, reel player, carousel, news counter, newsletter, year, anchors.
13. Verify every Acceptance Criterion at 1440×900, 1280×800, 1024×768, 720×1024, 375×812 and 320×568.

### Do not

- Do not copy text, logos, images, video, audio, models or code from the
  original site.
- Do not use the original's slogans, tagline, trademarked initiative names, publication names or its copyright line format; use the copy deck exactly.
- Do not draw the original's logotype as artwork; the wordmark is live text in Inter Tight with a `<sup>®</sup>`.
- Do not use real client names or logos (no global tech, food, sports or outdoor brands); use the six fictional text marks.
- Do not add a seventh nav item (for example "Culture") or rename the six; order is Work, About, News, Thinking, Careers, Contact.
- Do not put category filter radios, tags or search on the homepage news section; filters belong to the news index route.
- Do not hide the overview `<h1>` or move the page's `<h1>` into the showreel; the visible display heading is the only `<h1>`.
- Do not use a `<canvas>`, WebGL or `<video>` for the showreel; it is the CSS stand-in.
- Do not use Archivo, Inter or any family other than Inter Tight; do not use weight 300 or 500 on any visible element.
- Do not write headings in sentence case or rely on uppercase letters in the HTML; uppercase comes from `text-transform`.
- Do not add box-shadows, card backgrounds, borders around cards or rounded corners other than the pill and circles.
- Do not autoplay or auto-advance the carousel or the news track; scrolling is user-driven only.
- Do not give sections their own backgrounds when JS is on; the page background must cross-fade via `body[data-theme]`.
- Do not use `#5E5E5E` for the copyright text on `#191918`; use `--grey-copy`.
- Do not use an easing other than the six named curves, `linear` (reel ring, intro fade) and `steps(2)` (grain).
- Do not load any script library, analytics, accessibility overlay or CDN script.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900 on load (after the intro), the viewport is the dark showreel stand-in, the header is transparent with white text: wordmark at x = 80px, six nav links, and a 40px circular menu button at the right edge minus 80px.
- [ ] `#overview h1` computes to Inter Tight 700, 90px, line-height 81px, letter-spacing −4.5px, `text-transform: uppercase`, colour `rgb(37, 36, 34)` at 1440px; 64px at 1024px; 40px at 375px.
- [ ] `.intro` computes to 38px / 400 / letter-spacing −1.33px at 1440px and spans 6 of 12 columns (630px wide).
- [ ] `body` background is `rgb(244, 244, 244)` with the overview centred in the viewport, `rgb(249, 205, 205)` with the case carousel centred, and `rgb(37, 36, 34)` with the spotlight centred.
- [ ] Every section starts with a 1px `currentColor` line and an uppercase meta row with a label left and `(0N)` right.
- [ ] Pill buttons are 30px tall with a 16px radius and 1px border; no other element except circles has a non-zero `border-radius` (case-card art detail excepted).
- [ ] No element has a `box-shadow`.
- [ ] A fixed `.noise` layer covers the viewport above all content with `pointer-events: none` and a generated 100×100 tiling texture.
- [ ] The copyright bar background is `rgb(25, 25, 24)` and its text `rgb(140, 138, 134)`.

### Structure

- [ ] The HTML has exactly one `<h1>`, one `<main id="main">`, one `<header>`, one `<footer>`; 6 header nav links in the order Work, About, News, Thinking, Careers, Contact; 6 `.card`, 6 `.client`, 3 `.post`, 5 `.initiative`.
- [ ] No `<video>`, `<canvas>`, `<iframe>` or `<img>` pointing to an external host exists; the only external request is the Google Fonts stylesheet (`family=Inter+Tight:wght@300;400;700`).
- [ ] The homepage news section contains no filter buttons or radio controls.
- [ ] `node tests/run-tests.js --slug basicagency` passes.

### Behavior

- [ ] On load the intro overlay shows the wordmark rising, the mask and wordmark slide past each other, the overlay fades, and it is `hidden` by 1650ms; header items then stagger in (nav items 25ms apart).
- [ ] The header has `data-transparent="true"` while over the showreel and switches to `"false"` (filled with the page background, dark text) once the reel has scrolled under it.
- [ ] Hovering the showreel with a mouse hides the pointer and shows a 120px pink circle that trails the pointer; clicking toggles "Play reel"/"Pause", `aria-pressed`, the running stand-in animation and a counting `MM:SS / 01:36` timecode.
- [ ] Hovering the carousel shows a 120px "Drag" cursor (dark on the pink page); mouse-dragging scrolls the track, shrinks the cursor to 70px with ‹ › carets, and releasing after a drag does not follow a card link.
- [ ] Scrolling the carousel moves the 2px progress bar from the left end to the right end and updates the index from `(01/06)` to `(06/06)`.
- [ ] Masked headlines rise line by line from below their mask when they enter the viewport; images wipe in from the left over 1000ms.
- [ ] Hovering a nav link draws a 1px underline in from the left and, on leave, it exits to the right.
- [ ] Hovering a pill fills it from the bottom with the text colour and inverts the label within 250ms.
- [ ] Submitting the newsletter with `abc` shows `footer.news_error` with `aria-invalid="true"`; submitting `a@b.co` shows `footer.news_done` and disables the field.
- [ ] Below 1280px the menu button opens a full-screen dark panel with six pink links; at ≥ 1280px it opens a scrim and a white panel that slides in from the right over 1000ms with five initiatives; `Escape` closes both and returns focus to the button.

### Responsive

- [ ] At 1280×800 the grid has 12 columns, 80px padding and 20px gutters; cards are 4 columns wide; clients show 3 per row.
- [ ] At 1024×768 the grid has 6 columns with `5.4vw` padding; the header shows only the wordmark and menu button; cards are 3 columns wide.
- [ ] At 375×812 one card plus a peek of the next is visible (card 276px wide), the news section is a swipe track with a `(0N/03)` counter, and the footer is a single column.
- [ ] At 320×568 `document.documentElement.scrollWidth` is 320 with the menu closed and open, and the `ENGINEERING` display line does not overflow.
- [ ] On a `(hover: none)` device there is no follow cursor on the carousel, the reel's circle sits centred as the play button, and tracks snap per card.

### Accessibility

- [ ] Tab from page load focuses `#skip` first; activating it moves focus to `#main`.
- [ ] Every link, button, input and scroll track shows a visible 2px focus outline on `:focus-visible`.
- [ ] With the menu open, `main` and `footer` are `inert`, Tab cycles inside the panel, and the header button reports `aria-expanded="true"`.
- [ ] The carousel track is focusable, labelled `work.region`, and ArrowLeft/ArrowRight move it by one card.
- [ ] With `prefers-reduced-motion: reduce`, there is no intro overlay, the grain and reel stand-in are still, all headlines and images are visible at load, and theme changes are instant.
- [ ] All text pairings measured in the build are ≥ 4.5:1 (the copyright row included).

---

## Sources

URLs opened by the v1 author (no network access was used for v2):

- https://basicagency.com/ — homepage (reel, overview, case carousel, clients, spotlight, featured news)
- https://basicagency.com/about, /services, /blog, /thinking, /careers, /contact, /privacy-policy
- Case studies and one blog post under `/case-studies/…` and `/blog/…` (captured in `playwright/other/`)
- `/_next/static/chunks/…` framework, main, webpack, `_app` and per-route bundles; `/_next/static/media/` fonts and the grain PNG
- Sanity image CDN assets referenced from `__NEXT_DATA__`
- Analytics and tag-manager scripts (not used for the design)

Dump paths and repository files used for v2:

- `tools/tmp/basicagency/playwright/{css,js,fonts,images,svgs,media,other,manifest.json}` — as cited by v1 (main stylesheet `css/81c1c90410e66ab0__022de1c5.css`; motion utilities `js/651-ebedbcfbd4ccf67e__54734b94.js`; share icons `js/142-b4ad18bfd2ee99ce__2aa76713.js`)
- `websites/basicagency/design.md` (v1, 2026-06-20) — primary source of observed values
- `template/design.md` (v2 template), `tests/run-tests.js`
- `showcase/html/basicagency/index.html`, `showcase/css/basicagency/style.css`, `showcase/js/basicagency/script.js` — earlier build, read only to find drift (a seventh "Culture" nav item, homepage news filters, hidden `<h1>` inside the reel, canvas reel, Archivo font, the original's copyright line format)
- No repo-root screenshot exists for this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: single token block with px values reconciled to the computed samples (1rem = 10px), Inter Tight substitute, explicit grid math, section-by-section blueprint and DOM skeleton, component state tables, full keyframe bodies and an intro timeline, section-theme and cursor behaviours, CSS stand-ins for the reel and all imagery, original copy deck, accessibility fixes (copyright contrast, focus, skip link, reduced motion) and acceptance criteria. Removed real client names, slogans and the year-range caption carried in v1's prose.
- 2026-06-20 — Initial draft by design.md_gen from the Playwright dump (static pass blocked by a Cloudflare challenge).
