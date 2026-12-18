# Firewatch — design.md

> A structured design specification of **https://firewatchgame.com**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/firewatchgame/` (gitignored)
> **Build target:** `showcase/html/firewatchgame/index.html`, `showcase/css/firewatchgame/style.css`, `showcase/js/firewatchgame/script.js`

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

Firewatch's official site is a single-page marketing poster for an indie narrative game: a full-bleed, nine-layer parallax landscape of amber sky, receding orange ridges and dark fir silhouettes fills the first 1000px, and as the visitor scrolls the near layers rush up faster than the far ones until a solid wine-black (`#210002`) page slides over the art. Below it everything is centred in a narrow 900px column: an uppercase, widely tracked price line, amber "sticker" buttons with notched ends for each platform, a 16:9 trailer, a two-column story blurb under a bold lede, a 2×2 screenshot grid that zooms into a lightbox, a huge tracked press pull-quote, support links flanking a small shield emblem, a Japanese-language link, rust-coloured legal lines and two square company tiles. The palette is three warm tones on one dark plum: amber `#FFAF00` for nearly all text and every primary button, a mid-orange `#EC8200` for inline links, and a dim rust `#973700` for secondary stickers, citations and the legal footer. Type is one geometric sans (Verlag) used light for reading and bold, uppercase and letter-spaced for labels, with a Futura-family face only in the slim top utility bar. Motion is almost absent: the parallax on scroll, 150–200ms colour swaps on hover and a 300ms zoom into the screenshot viewer. The design's goal is a calm, postcard-like poster where the landscape does the talking and the type sits on it like printed park signage.

**Category:** Marketing — single-page game landing.
**Primary surface observed:** Homepage (`/`) only; `/about`, `/media` and `/jp/` are linked but were not fetched.
**Framework detected:** None. Hand-written HTML and CSS, jQuery 1.12.0 with Magnific Popup for the lightbox, an 84-line hand-written parallax script, Adobe Typekit and Hoefler Cloud Typography for fonts, a YouTube privacy-mode iframe for the trailer.

### Signature traits (must survive any rebuild)

1. **The nine-layer parallax keyart** — nine full-width horizontal layers stacked in a 1000px band, each moved by `translate3d(0, -(scrollY × speed / 100)px, 0)` with speeds `2, 5, 11, 16, 26, 36, 49, 69, 100` (sky to foreground). The foreground layer moves 1:1 with the page and its solid base is the same plum as the page, so the content block appears to grow out of the treeline.
2. **One dark plum ground, amber everything** — `#210002` page, `#FFAF00` body text, headings and button fills; no other background colour anywhere below the hero.
3. **Notched amber "sticker" buttons** — uppercase bold labels in plum on an amber block with a 1px plum outline and cut ends; hover flips the fill to white in 150ms. Secondary stickers use a dim rust fill that brightens to amber on hover.
4. **Wide letter-spacing on uppercase type** — the price line is tracked at 10px, the press quote at 3px, the citation at 4px, the legal lines at 2px; `h1`–`h4` are always uppercase.
5. **Narrow centred column** — `max-width: 900px` with 30px gutters, every block centred (`html { text-align: center }`), the story text capped at 700px in two 325px columns.
6. **Quiet motion** — no entrance animations, no `@keyframes` on the original; only the scroll parallax, colour hovers (150ms banners, 200ms links and thumbnails) and a 300ms ease-in-out zoom into the screenshot viewer.
7. **Static keyart on small or touch screens** — at `max-width: 600px` the moving stack is swapped for a still composition, and touch devices never get the parallax.

### What the sample build is (and is not)

- It is a one-page sample, at `showcase/html/firewatchgame/index.html`, that reproduces the layout, palette, type scale, parallax and lightbox behaviour of the original homepage with **original artwork and copy** for a fictional game, *Long Ember*, by a fictional studio, *Quiet Hollow Games*, published with a fictional *Lanternfish Interactive*.
- It is not a copy: the keyart, screenshots, platform icons, shield emblem, company logos, notch PNGs, trailer, press quote and every line of text are replaced (see Assets → Substitution plan for the build and Content & Voice → Copy deck for the build).
- It uses no jQuery, no Magnific Popup and no YouTube embed; the lightbox, parallax and a mock trailer are vanilla JavaScript (spec).

---

## Visual Language

### Color

All values are uppercase `#RRGGBB`. Observed values come from `playwright/css/firewatchlaunch__5d215837.css`, `playwright/css/camponav__4b32a046.css`, the Magnific Popup vendor CSS and `playwright/computed-styles.json`.

| Role | Token | Value | Observed / spec | Used for |
| --- | --- | --- | --- | --- |
| Page background | `--plum` | `#210002` | observed | `html`, `#maincontain`, `#main`, top nav bar, banner outlines, inset strokes |
| Sky | `--sky` | `#FFAF1B` | observed | Keyart layer 0 base fill (shows before layers paint) |
| Primary text / primary fill | `--amber` | `#FFAF00` | observed | Body text, headings, nav links, sticker fill, Japan link |
| Inline link | `--amber-link` | `#EC8200` | observed | `p > a` links inside running text |
| Hover | `--white` | `#FFFFFF` | observed | Link hover colour, sticker hover fill |
| Dim rust (original) | `--rust` | `#973700` | observed | Dim sticker fill, citation, legal lines, company tiles, strike line; **decorative use only in the build** |
| Current nav item | `--rust-current` | `#A34300` | observed | `li.current a` background in the top bar |
| Nav hover | `--claret` | `#5A1715` | observed | Top-bar link hover background |
| Sitewide nav text (unused here) | `--cream` | `#F3F1E9` | observed | Base `ul.navbar-top a` on other studio pages; overridden on this page |
| Sitewide nav ground (unused here) | `--black` | `#000000` | observed | Base `ul.navbar-top`; overridden on this page |
| Lightbox backdrop | `--mfp-backdrop` | `#0B0B0B` | observed | Viewer backdrop at opacity 0.8 |
| Lightbox arrow back | `--mfp-arrow-back` | `#3F3F3F` | observed | Back triangle of the gallery arrows |
| Lightbox counter | `--mfp-counter` | `#CCCCCC` | observed | "1 of 4" counter |
| Lightbox title | `--mfp-title` | `#F3F3F3` | observed | Caption under the figure |
| Accessible rust | `--rust-a11y` | `#C8621C` | **(spec)** | Replaces `#973700` wherever rust carries text or sits behind text (4.90:1 with plum) |
| Accessible current-nav text | `--nav-current-fg` | `#FFE2A8` | **(spec)** | Replaces amber text on the `#A34300` current item (4.97:1) |

Keyart layer colours **(spec)** — the original layers are painted PNGs; the build draws silhouettes in a stepped ramp from sky to page colour so the foreground merges into the plum page:

| Layer | Speed | Content | Fill |
| --- | --- | --- | --- |
| 0 | 2 | Sky gradient + sun disc | `#FFAF1B` → `#FFC24D` → `#FFD27A`, sun `#FFF1C9` |
| 1 | 5 | Far ridge | `#F7931E` |
| 2 | 11 | Ridge | `#E9761C` |
| 3 | 16 | Ridge | `#D65A1A` |
| 4 | 26 | Near ridge | `#B9411A` |
| 5 | 36 | Far treeline | `#922C17` |
| 6 | 49 | Treeline | `#6B1C12` |
| 7 | 69 | Near treeline | `#44100B` |
| 8 | 100 | Foreground treeline + solid base | `#210002` |

Colour rules:

- There is no light mode and no theme toggle; the page is permanently dark.
- Amber is both text colour and button fill. Text on an amber or white fill is always plum `#210002`.
- `#EC8200` appears only on links inside paragraphs; headings, nav and stickers never use it.
- White appears only as a hover/focus state (link colour, sticker fill, focus ring) and inside the lightbox.
- Rust in the build: `#973700` stays only on purely decorative strokes (the `<s>` strike line, the shield emblem body). Every rust element that carries or backs text uses `--rust-a11y` `#C8621C` (spec, see Accessibility).

#### Contrast (computed, WCAG 2.x)

| Foreground | Background | Ratio | Where | Verdict |
| --- | --- | --- | --- | --- |
| `#FFAF00` | `#210002` | 10.68:1 | Body text, headings, nav links | AAA |
| `#EC8200` | `#210002` | 7.28:1 | Inline links | AAA |
| `#FFFFFF` | `#210002` | 19.71:1 | Link hover, focus ring | AAA |
| `#210002` | `#FFAF00` | 10.68:1 | Sticker label | AAA |
| `#210002` | `#FFFFFF` | 19.71:1 | Sticker label on hover | AAA |
| `#210002` | `#973700` | 2.69:1 | Original dim sticker label | **Fails** — replaced |
| `#973700` | `#210002` | 2.69:1 | Original citation and legal lines | **Fails** — replaced (v1 said ≈1.6:1; the correct value is 2.69:1) |
| `#210002` | `#C8621C` | 4.90:1 | Build dim sticker label, company tile glyph (spec) | AA |
| `#C8621C` | `#210002` | 4.90:1 | Build citation and legal lines (spec) | AA |
| `#FFAF00` | `#5A1715` | 7.26:1 | Nav link on hover | AAA |
| `#FFAF00` | `#A34300` | 3.39:1 | Original current nav item | **Fails** at 14px — replaced |
| `#FFE2A8` | `#A34300` | 4.97:1 | Build current nav item (spec) | AA |
| `#CCCCCC` | `#0B0B0B` | 12.26:1 | Lightbox counter | AAA |
| `#F3F3F3` | `#0B0B0B` | 17.74:1 | Lightbox title | AAA |
| `#FFFFFF` at 0.65 | `#0B0B0B` | 8.47:1 | Lightbox close glyph, idle | AAA |
| `#FFAF00` | `#421A06` | 8.24:1 | Trailer caption on its scrim (plum at 0.85 over the sky) (spec) | AAA |

v1 stated amber-on-plum as ≈13.5:1; the recomputed value is 10.68:1. Both pass.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Root / body | `--font-body` (Verlag → Montserrat) | 300 | 20px | 32px (1.6) in sections; 1 on the reset | normal |
| Price line (`h2.banner.nobackground`) | `--font-body` | 300 | 34px (170% of 20px) | 34px | 10px, uppercase |
| Small sticker (`.banner--sm span`) | `--font-body` | 700 | 18px | 18px | 3px, uppercase |
| Sticker second line (`small`) (spec) | `--font-body` | 500 | 12px | 14px | 2px, uppercase |
| Lede (`h5` on the original) | `--font-body` | 700 | 30px | 45px (1.5em) | normal, sentence case |
| Story paragraphs | `--font-body` | 300 | 20px | 32px | normal |
| Press quote (`h2` on the original) | `--font-body` | 300 | 38px | 51.3px (1.35em) | 3px, uppercase |
| Press citation (`h3` on the original) | `--font-body` | 700 | 18px | 24.3px (1.35em) | 4px, uppercase |
| Legal lines | `--font-body` | 500 | 15px | 26px | 2px, uppercase |
| Top-bar link | `--font-nav` (futura-pt → Jost) | 300 | 14px | 14px | normal, uppercase |
| Top-bar studio link | `--font-nav` | 300 with 700 `<b>` | 18px | 14px | normal, uppercase |
| Japanese link | `--font-ja` (Noto Sans CJK JP Bold → Noto Sans JP) | 700 | 26px | 26px | 4px |
| Lightbox close glyph | `--font-mfp` | 400 | 28px | 44px | normal |
| Lightbox counter | `--font-mfp` | 400 | 12px | 18px | normal |
| Lightbox title (spec size) | `--font-body` | 500 | 14px | 20px | 1px, uppercase |
| Trailer caption (spec) | `--font-body` | 700 | 18px | 24px | 3px, uppercase |
| Trailer play sticker (spec) | `--font-body` | 700 | 20px | 20px | 4px, uppercase |

Rules:

- `html { font-size: 20px; text-align: center; font-weight: 300; }` — the root is 20px, so every `em` and percentage resolves against 20px, not 16px.
- `h1, h2, h3, h4 { text-transform: uppercase; }` globally. The lede and paragraphs are sentence case.
- Headings are styled per section; the reset zeroes all default heading sizes and margins.
- Bold weight 700 appears only on stickers, the lede, the citation and the bold word of the studio link. Everything else is 300 (500 for the legal lines).
- No italics anywhere.

#### Font sourcing for the build

The original faces are licensed (Hoefler&Co. Verlag via Cloud Typography; futura-pt and skolar via Adobe Typekit kit `nsv4yzv`; a self-hosted Noto Sans CJK JP Bold OTF). The build uses Google Fonts substitutes:

| Original | Substitute | Why |
| --- | --- | --- |
| Verlag 300 / 500 / 700 | **Montserrat** 300 / 500 / 700 | Geometric sans drawn from vernacular signage, like Verlag; holds wide uppercase tracking well; the light weight stays readable at 20px. |
| futura-pt 300 / 700 | **Jost** 300 / 700 | Free Futura-model geometric; matches the top bar's pointed apexes and round O. |
| Noto Sans CJK JP Bold | **Noto Sans JP** 700 | Same family, served in unicode-range slices so only the used glyphs download. |
| skolar | not used | Loaded by the shared kit but never rendered on this page. |

Exact link (one request, `display=swap`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;700&family=Montserrat:wght@300;500;700&family=Noto+Sans+JP:wght@700&display=swap" rel="stylesheet">
```

Fallback stacks are in the token block. Montserrat runs a little wider than Verlag; do **not** compensate by shrinking sizes — the column widths in this file already account for it (spec).

### Spacing & radius

- **Base unit:** none formal; the original uses ad-hoc pixel values. Values in use: 3, 4, 5, 7, 10, 11, 12, 13, 15, 16, 18, 20, 25, 26, 30, 35, 40, 50, 60, 70, 80, 120px.
- **Column:** `#main { max-width: 900px; padding: 0 30px; margin: 0 auto; }` → 840px of content at full width.
- **Story block:** `max-width: 700px; margin: 80px auto 0;` with two 325px columns and a 50px gap.
- **Trailer:** `margin: 50px auto 120px;`.
- **Buy block:** `margin-bottom: 40px;` with two 325px link lists, each `margin: 0 25px`.
- **Support band:** 68px tall.
- **Top bar:** 34px tall (14px text + 10px padding top and bottom).
- **Thumbnails:** 47% wide, 5.5% horizontal gutter.
- **Radius:** `0` everywhere. Nothing on the page is rounded (the only radius in the dump belongs to YouTube's player CSS).
- **Shadows:**
  - `box-shadow: inset 0 0 0 2px #210002` on company tiles (plum keyline inside the rust fill).
  - `box-shadow: 0 1px 1px #FFAF00` on the strike line of `<s>`.
  - Lightbox art: `box-shadow: 0 0 8px rgba(0, 0, 0, 0.6)` (vendor default).
  - No other shadows; no text shadows.
- **Strokes:** stickers use `outline: 1px solid #210002; background-clip: padding-box;` — a 1px plum keyline that only shows where a sticker overlaps the art.

Section spacing used by the build (observed where stated, otherwise spec):

| Block | Margin / padding |
| --- | --- |
| `#main` top padding | 60px (spec); 70px at ≤600 (observed) |
| Buy section | `margin: 0 auto 40px` |
| Trailer | `margin: 50px auto 120px` |
| Story | `margin: 80px auto 0`; `margin-bottom: 50px` at ≤880 |
| Lede to columns | 30px (spec) |
| Dim link row | `margin: 50px auto 0` (spec) |
| Screenshots | `margin: 70px auto 0` (spec); row gap 30px (spec) |
| Press quote | `margin: 90px auto 80px` (spec); quote to citation 20px (spec) |
| Support band | `margin: 0 auto` (spec) |
| Japanese link | `margin-top: 40px` |
| Legal lines | `margin-top: 80px` (spec); 60px at ≤450 (observed) |
| Company tiles | `margin: 50px auto 70px` (50px observed at ≤880; 70px bottom spec); 30px between tiles |

### Iconography

The original is raster-only (PNG icons, no inline SVG). The build replaces every icon with an **original inline SVG** (spec) drawn with `fill="currentColor"` so it takes the sticker's text colour:

| Icon | Size | Where | Build drawing (viewBox `0 0 24 17` unless noted) |
| --- | --- | --- | --- |
| Desktop | 17px tall | Buy sticker 1 | Monitor: `<path fill-rule="evenodd" d="M2 1h20v11H2z M4 3v7h16V3z M9 13h6v2h3v2H6v-2h3z"/>` |
| Home console | 17px tall | Buy sticker 2 | Gamepad: `<path fill-rule="evenodd" d="M6 3h12a5 5 0 0 1 5 5v2a5 5 0 0 1-9 3h-4a5 5 0 0 1-9-3V8a5 5 0 0 1 5-5z M5 7v2H3v2h2v2h2v-2h2V9H7V7z M16 8a1.3 1.3 0 1 0 0 .01z M19 11a1.3 1.3 0 1 0 0 .01z"/>` |
| Handheld | 17px tall | Buy sticker 3 | Handheld: `<path fill-rule="evenodd" d="M1 3h22v11H1z M6 5v7h12V5z M2.5 7.5h2v2h-2z M19.5 7h2v2h-2z"/>` |
| Cloud play | 17px tall | Buy sticker 4 | Cloud with play notch: `<path fill-rule="evenodd" d="M7 15a5 5 0 0 1-.6-10A6 6 0 0 1 18 6a4.5 4.5 0 0 1 .5 9z M10 7v6l5-3z"/>` |
| Shield emblem | 68px tall, viewBox `0 0 60 68` | Support band centre | See Assets → Substitution plan |
| Lantern glyph | 40px tall, viewBox `0 0 28 40` | Second company tile | See Assets → Substitution plan |
| Lightbox arrows | 90×110 hit area | Viewer | CSS triangles: 17px white over 27px `#3F3F3F` (observed vendor geometry) |

Icon rules: each icon `<svg>` has `class="icon"`, `width="24" height="17"`, `fill="currentColor"`, `aria-hidden="true" focusable="false"`; it sits `margin-right: 11px;` before the label (observed); no icon font; no emoji.

---

## Design Tokens

Paste this block verbatim at the top of `style.css`.

```css
:root {
  /* ---------- color: observed ---------- */
  --plum: #210002;
  --sky: #FFAF1B;
  --amber: #FFAF00;
  --amber-link: #EC8200;
  --white: #FFFFFF;
  --rust: #973700;            /* decorative only in the build */
  --rust-current: #A34300;
  --claret: #5A1715;
  --cream: #F3F1E9;           /* sitewide nav text, unused on this page */
  --black: #000000;           /* sitewide nav ground, unused on this page */
  --mfp-backdrop: #0B0B0B;
  --mfp-arrow-back: #3F3F3F;
  --mfp-counter: #CCCCCC;
  --mfp-title: #F3F3F3;

  /* ---------- color: spec (accessibility) ---------- */
  --rust-a11y: #C8621C;       /* 4.90:1 against plum */
  --nav-current-fg: #FFE2A8;  /* 4.97:1 on #A34300 */

  /* ---------- keyart layers (spec) ---------- */
  --sky-mid: #FFC24D;
  --sky-low: #FFD27A;
  --sun: #FFF1C9;
  --layer-1: #F7931E;
  --layer-2: #E9761C;
  --layer-3: #D65A1A;
  --layer-4: #B9411A;
  --layer-5: #922C17;
  --layer-6: #6B1C12;
  --layer-7: #44100B;
  --layer-8: #210002;

  /* ---------- semantic ---------- */
  --bg-base: var(--plum);
  --text-primary: var(--amber);
  --text-inverse: var(--plum);
  --text-dim: var(--rust-a11y);
  --link: var(--amber-link);
  --link-hover: var(--white);
  --banner-bg: var(--amber);
  --banner-bg-hover: var(--white);
  --banner-dim-bg: var(--rust-a11y);
  --banner-dim-bg-hover: var(--amber);
  --banner-outline: var(--plum);
  --nav-bg: var(--plum);
  --nav-fg: var(--amber);
  --nav-hover-bg: var(--claret);
  --nav-current-bg: var(--rust-current);
  --tile-bg: var(--rust-a11y);
  --tile-bg-hover: var(--amber);
  --focus: var(--white);
  --scrim-caption: rgba(33, 0, 2, 0.85);
  --trailer-track: rgba(33, 0, 2, 0.6);

  /* ---------- type ---------- */
  --font-body: "Montserrat", "Avenir Next", "Futura", "Century Gothic", "Helvetica Neue", Arial, sans-serif;
  --font-nav: "Jost", "Futura", "Century Gothic", "Avenir Next", Arial, sans-serif;
  --font-ja: "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif;
  --font-mfp: Arial, "Helvetica Neue", Helvetica, sans-serif;

  --fs-root: 20px;
  --fs-body: 20px;
  --lh-body: 32px;
  --fs-buy: 34px;
  --lh-buy: 34px;
  --ls-buy: 10px;
  --fw-buy: 300;
  --fs-sticker: 18px;
  --lh-sticker: 18px;
  --ls-sticker: 3px;
  --fs-sticker-sub: 12px;
  --fs-lede: 30px;
  --lh-lede: 45px;
  --fs-story: 20px;
  --lh-story: 32px;
  --fs-quote: 38px;
  --lh-quote: 1.35;
  --ls-quote: 3px;
  --fs-cite: 18px;
  --ls-cite: 4px;
  --fs-nav: 14px;
  --fs-nav-studio: 18px;
  --fs-legal: 15px;
  --lh-legal: 26px;
  --ls-legal: 2px;
  --fs-ja: 26px;
  --ls-ja: 4px;
  --fs-caption: 18px;

  /* ---------- space & size ---------- */
  --main-max: 900px;
  --gutter: 30px;
  --main-pad-top: 60px;       /* spec */
  --story-max: 700px;
  --col-w: 325px;
  --col-gap: 50px;
  --links-w: 325px;
  --links-gap: 25px;
  --keyart-h: 1000px;
  --layer-size: 1038px;       /* background-size height of a layer tile */
  --layer-tile-w: 1600px;     /* spec: width of one generated tile */
  --nav-h: 34px;
  --nav-pad: 10px;
  --banner-pad-y: 0.5em;
  --banner-pad-x: 1.1em;
  --notch: 0.4em;             /* spec: depth of the V cut at each end */
  --sticker-pad: 4px 13px 3px 16px;
  --sticker-min-h: 56px;      /* spec */
  --sticker-max: 267px;
  --thumb-w: 47%;
  --thumb-gap: 5.5%;
  --support-h: 68px;
  --tile-w: 125px;
  --tile-w-narrow: 62px;
  --tile-h: 69px;
  --icon-h: 17px;
  --radius: 0;

  /* ---------- motion ---------- */
  --t-banner: 150ms;
  --t-link: 200ms;
  --t-thumb: 200ms;
  --t-zoom: 300ms;
  --ease: ease;
  --ease-zoom: ease-in-out;
  --trailer-length: 24s;      /* spec */

  /* ---------- layers ---------- */
  --z-keyart: 10;
  --z-main: 99;
  --z-nav: 100;
  --z-skip: 200;
  --z-lb-bg: 1042;
  --z-lb-wrap: 1043;
  --z-lb-zoom: 1045;
}

/* Breakpoint overrides (append after the block above, in this order):
@media (max-width: 600px) { :root { --gutter: 10px; --main-pad-top: 70px; --fs-legal: 12px; --lh-legal: 20px; --ls-legal: 1px; } }
@media (max-width: 450px) { :root { --keyart-h: 550px; --layer-size: 600px; --fs-buy: 22px; --lh-buy: 28px; --ls-buy: 3px; --fw-buy: 700;
  --fs-story: 23px; --lh-story: 34px; --fs-quote: 28px; --ls-quote: 1px; --fs-cite: 16px;
  --fs-legal: 10px; --lh-legal: 16px; --ls-legal: 1px; } }
*/
```

---

## Layout & Grid

- **Document flow:** `body > a.skip-link`, `header.site-top` (absolute, over the hero), `div.keyart#nonparallax`, `div.keyart#parallax`, `main#maincontain` (contains `div#main`, whose last child is `footer.site-foot`), then the lightbox dialog. The original has no landmarks; the build adds them (spec).
- **Hero band:** both keyart containers are in flow, `height: var(--keyart-h)` (1000px; 550px at ≤450). Only one is displayed at a time.
- **Content block:** `#maincontain { position: relative; z-index: 99; background: #210002; }` directly after the keyart, so it starts at document y = 1000px and covers the fixed parallax layers as it scrolls up.
- **Column:** `#main { max-width: 900px; margin: 0 auto; padding: var(--main-pad-top) var(--gutter) 0; text-align: center; }`.
- **Grid:** none; inline-block rows plus two flex rows (spec):
  - Buy links: two `ul.smalllinks` at `display: inline-block; width: 325px; margin: 0 25px; vertical-align: top;` → 750px wide, centred.
  - Story: two `p` at `display: inline-block; width: 325px; vertical-align: top;`, the first with `margin-right: 50px` → 700px.
  - Thumbnails: four `li` at `display: inline-block; width: 47%;`, odd ones `margin-right: 5.5%` → 2×2. Set `font-size: 0` on the `ul` and restore on `li` so inline-block whitespace does not push the second item to a new line (spec).
  - Support: `ul.supportlinks` flex row centred over the shield (spec).
  - Company tiles: flex row centred, 30px between tiles.
- **Breakpoint set (observed, max-width unless noted):** 880, 830, 820, 780, 750, 740, 730, 600, 540 (top bar), 450, and min-width 601 for the parallax switch. The 1450, 975 and 480 rules in the dump only touch subpage selectors and are not built.
- **z-index stack:** keyart 10 → main 99 → top bar 100 → skip link 200 → lightbox 1042–1045.

Column math at common widths:

| Viewport | `#main` content width | Buy lists | Story | Thumbnail width |
| --- | --- | --- | --- | --- |
| 1440 | 840px | 2 × 325 side by side | 2 × 325 + 50 | 394.8px |
| 1024 | 840px | 2 × 325 side by side | 2 × 325 + 50 | 394.8px |
| 768 | 708px | side by side (list margins 0 at ≤750) | 1 column (≤880) | 708px (1 column at ≤880) |
| 375 | 355px | stacked, centred | 1 column | 355px |
| 320 | 300px | stacked, centred | 1 column | 300px |

---

## Page Blueprint

Sections in DOM order. Sizes are desktop (≥ 881px) unless a breakpoint is named.

### 0. Skip link (`a.skip-link`) (spec)

- First focusable element. Text from the copy deck. Visually hidden until focused; on focus it sits at `position: absolute; top: 44px; left: 10px` (below the top bar), `padding: 10px 16px`, amber fill, plum text, `font: 700 14px/14px var(--font-body)`, uppercase, letter-spacing 2px, z-index 200. Targets `#maincontain` (`tabindex="-1"`).

### 1. Top bar (`header.site-top` > `nav` > `ul.navbar-top`)

- `position: absolute; top: 0; left: 0; right: 0; z-index: 100; height: 34px; background: #210002;` scrolls away with the page (not sticky).
- `ul.navbar-top`: `display: flex; justify-content: flex-end; align-items: stretch; margin: 0; padding: 0 10px; list-style: none;` (spec flex in place of floats).
- The studio item is pushed left with `margin-right: auto` (observed: floated left).
- Visual order left → right (derived from the original's float-right order): studio, then the right group: game (current), dev log, newsletter.
- Links: `display: block; padding: 10px; font: 300 14px/14px var(--font-nav); text-transform: uppercase; color: #FFAF00;`. Studio link 18px with its first word in `<b>` (700); keep `line-height: 14px` so the bar stays 34px.
- Hover / focus: background `#5A1715`, 150ms (spec duration, matches stickers). Current: background `#A34300`, text `#FFE2A8` (spec), `aria-current="page"`.
- Each long label has a short form: `span.collapse` (long) and `span.reveal` (short, `display: none` above 880px). At ≤880 they swap.
- At ≤540 the list stacks: `flex-direction: column; height: auto;` each link full width, centred, studio first (observed stacking, spec order).

### 2. Static keyart (`div.keyart#nonparallax`)

- Shown at ≤ 600px, on touch devices (`html.no-parallax`), with reduced motion and without JS; hidden otherwise (gate in Behavior & State → Boot).
- `position: relative; height: var(--keyart-h); overflow: hidden;` with a CSS gradient fallback: `background: linear-gradient(180deg, #FFAF1B 0%, #F7931E 55%, #B9411A 78%, #210002 100%);`.
- Holds nine `div.keyart__layer` children (same order and art as the parallax stack) with `position: absolute; inset: 0;`, no transforms. Art size: `background-size: auto var(--layer-size)` (1038px; 600px at ≤450, observed), `background-position: bottom center; background-repeat: repeat-x;`.
- `aria-hidden="true"`.

### 3. Parallax keyart (`div.keyart#parallax`)

- Shown at ≥ 601px when JS is on and parallax is allowed; otherwise `display: none`.
- `position: relative; height: 1000px; z-index: 10;` (in flow, holds the space).
- Nine `div.keyart__layer.parallax` with ids `layer-0` … `layer-8` and `data-speed` `2, 5, 11, 16, 26, 36, 49, 69, 100`:
  - `position: fixed; top: 0; left: 0; width: 100%; height: 1000px; background-repeat: repeat-x; background-size: auto 1038px; background-position: bottom center; will-change: transform; pointer-events: none;`
  - Layer 0 is pure CSS (no tile) in both stacks: `background: radial-gradient(circle at 68% 40%, #FFF1C9 0 64px, rgba(255, 241, 201, 0) 66px), linear-gradient(180deg, #FFAF1B 0%, #FFC24D 62%, #FFD27A 100%); background-repeat: no-repeat; background-size: 100% 100%;`.
  - Layers 1–8 get a generated SVG tile as `background-image` (see Behavior & State → Keyart generation).
- The foreground (layer 8) tile ends in a solid plum band, so the hero's bottom edge is invisible against `#maincontain`.
- `aria-hidden="true"`. The original's `#keyart-scrim` (amber overlay, opacity fixed at 0 in production because its update code is commented out) is **not** built.

### 4. Content wrapper (`main#maincontain` > `div#main`)

- See Layout & Grid. The single `h1` is the first child of `#main` and is visually hidden (spec): the original shows the game's name only inside the artwork.

### 5. Buy (`section.section.buy#buy`)

- `margin: 0 auto 40px;`.
- `h2.banner.nobackground > span`: the price line. `font: var(--fw-buy) var(--fs-buy)/var(--lh-buy) var(--font-body); letter-spacing: var(--ls-buy); text-transform: uppercase; color: #FFAF00;` no fill, no outline, no clip, `padding: 0.5em 1.1em` (17px 37.4px), `display: inline-block; max-width: 100%;`. Contains a struck old price in `<s>` (spec copy). ≤450: span padding-top and padding-bottom 7px (observed).
- `div.buy__lists` holds two `ul.links.smalllinks` (325px each, `margin: 0 25px`, inline-block). Each list holds two `li.link` (`margin: 0 0 10px`).
- Each `li` → `a.sticker-link` → `h3.banner.banner--sm > span.oneline|.twolines` with an icon `<svg>` and `span.sticker__text`. (The original nests an `h4`; the build uses `h3` so the outline has no skipped level — spec.)
- At ≤ 880: wrapper `margin-left: 0`; sticker `max-width: 267px; margin: 0 auto`. ≤ 830: list margin `0 5px`. ≤ 750: list margin 0. ≤ 740: `li` display block. ≤ 730: lists `display: block; width: auto; margin: 0 auto;`.

### 6. Trailer (`section.section.video`)

- `margin: 50px auto 120px;`.
- `div.videocontain { position: relative; height: 0; padding-bottom: 56.1%; overflow: hidden; background: #210002; }` (observed ratio).
- Inside: `div.trailer` (spec) filling the box absolutely: a frame with the poster strip (`div.trailer__strip`, 140% wide, holding an inline SVG landscape), a play button styled as a large amber sticker, a caption line and a 4px progress bar. See Components → Mock trailer.

### 7. Story (`section.section.description#story`)

- `max-width: 700px; margin: 80px auto 0;` (≤ 880: `margin-bottom: 50px`).
- `h2.u-visually-hidden` section title (spec), then `p.lede` (the original's `h5`): `font: 700 30px/45px var(--font-body); margin: 0 0 30px;` sentence case, centred.
- `div.columntext` with `p.left` and `p`: inline-block, 325px, `text-align: left` (spec), `font: 300 var(--fs-story)/var(--lh-story) var(--font-body);`; the first has `margin-right: 50px`.
- ≤ 880: paragraphs `display: block; width: auto; margin: 0 0 1em;` (spec; the original switches them to `display: inline`, which runs the two paragraphs together). ≤ 450: 23px (observed) with 34px line-height (spec).

### 8. Dim link row (`section.section.internallinks.dim`)

- `margin: 50px auto 0;` (spec). `ul.smalllinks` with two inline-block `li` (`margin: 0 12px 12px`), each a dim sticker (`#C8621C` fill, plum label, hover amber). Sticker width here is `auto` with `min-width: 220px` (spec).
- At ≤ 740 the items stack (`display: block`).

### 9. Screenshots (`section.section.screenshots#screens`)

- `margin: 70px auto 0;` `h2.u-visually-hidden` (spec).
- `ul.thumbnails`: four `li`, `display: inline-block; width: 47%; vertical-align: top; margin: 0 0 30px; opacity: 0.85; transition: opacity 200ms ease;` odd `li` `margin-right: 5.5%`.
- Each `li` → `button.thumb` (spec; the original is a link to a JPEG) containing a 16:9 inline SVG scene (`display: block; width: 100%; aspect-ratio: 16 / 9;`).
- Hover / focus-within: `li` opacity 1. ≤ 880: one column (`width: 100%`, odd margin 0). ≤ 450 and `(hover: none)`: opacity 1 always.

### 10. Press quote (`section.section.pressquote.big`)

- `margin: 90px auto 80px;` (spec). `figure` with `blockquote > p.quote` and `figcaption.cite` (spec semantics; the original uses `h2` + `h3`).
- Quote: `font: 300 var(--fs-quote)/var(--lh-quote) var(--font-body); letter-spacing: var(--ls-quote); text-transform: uppercase; color: #FFAF00; margin: 0;` two lines split by `<br>`.
- Citation: `margin-top: 20px; font: 700 var(--fs-cite)/1.35 var(--font-body); letter-spacing: 4px; text-transform: uppercase; color: var(--text-dim);`.
- ≤ 450: quote 28px / 1px tracking; citation 16px.

### 11. Support (`section.section.support#support`)

- `ul.supportlinks`: `display: flex; justify-content: center; align-items: center; height: 68px; max-width: 700px; margin: 0 auto; background: url(<shield data URI>) center / auto 100% no-repeat;` (spec data URI; observed size and placement).
- `li.techsupport { margin-right: 60px; }` `li.streaming { margin-left: 60px; }` (spec), each with a dim sticker; the shield sits in the 120px gap.
- ≤ 880: margins 50px (observed). ≤ 820: sticker tracking 2px. ≤ 780: `max-width: 300px; height: auto; background: none; flex-direction: column; gap: 12px;` `li` full width, margins 0. ≤ 450: tracking 1px.

### 12. Footer (`footer.site-foot#studios`, inside `#main`) (spec landmark)

- **Japanese link** (`p.japan-block`): `margin-top: 40px; font: 700 26px/26px var(--font-ja); letter-spacing: 4px; color: #FFAF00;` link with `lang="ja" hreflang="ja"`. Hover white, 200ms.
- **Legal** (`div.section.copyright`): `margin-top: 80px;` three `p` at `font: 500 var(--fs-legal)/var(--lh-legal) var(--font-body); letter-spacing: var(--ls-legal); text-transform: uppercase; color: var(--text-dim); margin: 0;`. Year in `span#year`. ≤ 600: 12px / 20px / 1px. ≤ 450: 10px / 16px / 1px and section `margin-top: 60px`.
- **Company tiles** (`ul.companies`): `display: flex; justify-content: center; margin: 50px auto 70px; padding: 0; list-style: none;` each `li` `margin: 0 15px;` (30px between tiles). Tile link: `display: flex; align-items: center; justify-content: center; width: 125px; height: 69px;` (second tile 62px) `background: var(--tile-bg); box-shadow: inset 0 0 0 2px #210002; color: #210002;` hover/focus `background: #FFAF00`, 150ms. ≤ 600: tile margin 20px (observed).

### 13. Lightbox (`div.lb#lightbox`) (spec markup, observed look)

- Hidden until a thumbnail is activated. Full-viewport fixed dialog; see Components → Lightbox.

### DOM skeleton

```html
<body id="top">
  <a class="skip-link" href="#maincontain">Skip to the story</a>

  <header class="site-top">
    <nav aria-label="Studio">
      <ul class="navbar-top">
        <li class="nav-studio"><a href="#studios"><b>Quiet</b> Hollow</a></li>
        <li class="nav-game current"><a href="#top" aria-current="page">Long Ember</a></li>
        <li class="nav-log"><a href="#story"><span class="collapse">Development Log</span><span class="reveal">Dev Log</span></a></li>
        <li class="nav-news"><a href="#support"><span class="collapse">Field Notes Quarterly</span><span class="reveal">Newsletter</span></a></li>
      </ul>
    </nav>
  </header>

  <div class="keyart" id="nonparallax" aria-hidden="true">
    <div class="keyart__layer" data-layer="0"></div>
    <div class="keyart__layer" data-layer="1"></div>
    <div class="keyart__layer" data-layer="2"></div>
    <div class="keyart__layer" data-layer="3"></div>
    <div class="keyart__layer" data-layer="4"></div>
    <div class="keyart__layer" data-layer="5"></div>
    <div class="keyart__layer" data-layer="6"></div>
    <div class="keyart__layer" data-layer="7"></div>
    <div class="keyart__layer" data-layer="8"></div>
  </div>

  <div class="keyart" id="parallax" aria-hidden="true">
    <div class="keyart__layer parallax" id="layer-0" data-layer="0" data-speed="2"></div>
    <div class="keyart__layer parallax" id="layer-1" data-layer="1" data-speed="5"></div>
    <div class="keyart__layer parallax" id="layer-2" data-layer="2" data-speed="11"></div>
    <div class="keyart__layer parallax" id="layer-3" data-layer="3" data-speed="16"></div>
    <div class="keyart__layer parallax" id="layer-4" data-layer="4" data-speed="26"></div>
    <div class="keyart__layer parallax" id="layer-5" data-layer="5" data-speed="36"></div>
    <div class="keyart__layer parallax" id="layer-6" data-layer="6" data-speed="49"></div>
    <div class="keyart__layer parallax" id="layer-7" data-layer="7" data-speed="69"></div>
    <div class="keyart__layer parallax" id="layer-8" data-layer="8" data-speed="100"></div>
  </div>

  <main id="maincontain" tabindex="-1">
    <div id="main">
      <h1 class="u-visually-hidden">Long Ember — a first-person mystery in the high country</h1>

      <section class="section buy" id="buy" aria-labelledby="buy-title">
        <h2 class="banner nobackground" id="buy-title"><span>Out now for <s><span class="u-visually-hidden">was </span>$24</s> <span class="u-visually-hidden">now </span>$17.99</span></h2>
        <div class="buy__lists">
          <ul class="links smalllinks">
            <li class="link"><a class="sticker-link" href="#buy"><h3 class="banner banner--sm"><span class="twolines"><svg class="icon" …>…desktop…</svg><span class="sticker__text">Desktop<small>Win · Mac · Linux</small></span></span></h3></a></li>
            <li class="link"><a class="sticker-link" href="#buy"><h3 class="banner banner--sm"><span class="oneline"><svg class="icon" …>…console…</svg><span class="sticker__text">Home Console</span></span></h3></a></li>
          </ul>
          <ul class="links smalllinks">
            <li class="link"><a class="sticker-link" href="#buy"><h3 class="banner banner--sm"><span class="oneline"><svg class="icon" …>…handheld…</svg><span class="sticker__text">Handheld</span></span></h3></a></li>
            <li class="link"><a class="sticker-link" href="#buy"><h3 class="banner banner--sm"><span class="oneline"><svg class="icon" …>…cloud…</svg><span class="sticker__text">Cloud Play</span></span></h3></a></li>
          </ul>
        </div>
      </section>

      <section class="section video" aria-label="Trailer">
        <div class="videocontain">
          <div class="trailer" data-state="idle">
            <div class="trailer__frame">
              <div class="trailer__strip">…poster SVG…</div>
            </div>
            <p class="trailer__caption" aria-live="polite"></p>
            <button class="trailer__play banner" type="button" aria-pressed="false"><span>Play the trailer</span></button>
            <div class="trailer__progress" aria-hidden="true"><i></i></div>
          </div>
        </div>
      </section>

      <section class="section description" id="story" aria-labelledby="story-title">
        <h2 class="u-visually-hidden" id="story-title">About the game</h2>
        <p class="lede">…lede…</p>
        <div class="columntext">
          <p class="left">…column 1…</p>
          <p>…column 2 with one inline link to #screens…</p>
        </div>
      </section>

      <section class="section internallinks dim" aria-label="More about the game">
        <ul class="links smalllinks">
          <li class="link"><a class="sticker-link" href="#screens"><h3 class="banner banner--sm"><span class="oneline"><span class="sticker__text">Media Kit</span></span></h3></a></li>
          <li class="link"><a class="sticker-link" href="#support"><h3 class="banner banner--sm"><span class="oneline"><span class="sticker__text">Field Guide &amp; FAQ</span></span></h3></a></li>
        </ul>
      </section>

      <section class="section screenshots" id="screens" aria-labelledby="screens-title">
        <h2 class="u-visually-hidden" id="screens-title">Screenshots</h2>
        <ul class="thumbnails">
          <li><button class="thumb" type="button" data-index="0" data-title="Lake at first light" aria-label="Open screenshot 1 of 4: Lake at first light">…scene 1 SVG…</button></li>
          <li><button class="thumb" type="button" data-index="1" data-title="Survey camp at dusk" aria-label="Open screenshot 2 of 4: Survey camp at dusk">…scene 2 SVG…</button></li>
          <li><button class="thumb" type="button" data-index="2" data-title="The old burn line" aria-label="Open screenshot 3 of 4: The old burn line">…scene 3 SVG…</button></li>
          <li><button class="thumb" type="button" data-index="3" data-title="Night trail" aria-label="Open screenshot 4 of 4: Night trail">…scene 4 SVG…</button></li>
        </ul>
      </section>

      <section class="section pressquote big" aria-label="Press">
        <figure>
          <blockquote><p class="quote">Every ridge line feels<br>like a held breath.</p></blockquote>
          <figcaption class="cite">The Trailhead Review</figcaption>
        </figure>
      </section>

      <section class="section support" id="support" aria-label="Support">
        <ul class="links smalllinks supportlinks">
          <li class="link techsupport"><a class="sticker-link" href="#support"><h3 class="banner banner--sm"><span class="oneline"><span class="sticker__text">Player Help</span></span></h3></a></li>
          <li class="link streaming"><a class="sticker-link" href="#support"><h3 class="banner banner--sm"><span class="oneline"><span class="sticker__text">Streaming Policy</span></span></h3></a></li>
        </ul>
      </section>

      <footer class="site-foot" id="studios">
        <p class="japan-block"><a href="#top" lang="ja" hreflang="ja">日本語のご案内</a></p>
        <div class="section copyright">
          <p>© <span id="year">2026</span> Quiet Hollow Games. Published with Lanternfish Interactive.</p>
          <p>Long Ember is a trademark of Quiet Hollow Games.</p>
          <p>Platform names belong to their respective owners.</p>
        </div>
        <ul class="companies">
          <li class="company company--hollow"><a href="#top"><span class="company__name">Quiet<br>Hollow</span></a></li>
          <li class="company company--lantern"><a href="#top" aria-label="Lanternfish Interactive">…lantern SVG…</a></li>
        </ul>
      </footer>
    </div>
  </main>

  <div class="lb" id="lightbox" role="dialog" aria-modal="true" aria-label="Screenshot viewer" hidden>
    <div class="lb__bg"></div>
    <div class="lb__wrap">
      <figure class="lb__figure">
        <div class="lb__art"></div>
        <figcaption class="lb__bar"><span class="lb__title"></span><span class="lb__counter"></span></figcaption>
      </figure>
      <button class="lb__close" type="button" aria-label="Close viewer">×</button>
      <button class="lb__arrow lb__arrow--prev" type="button" aria-label="Previous screenshot"></button>
      <button class="lb__arrow lb__arrow--next" type="button" aria-label="Next screenshot"></button>
    </div>
  </div>

  <script src="../../js/firewatchgame/script.js"></script>
</body>
```

The `…SVG…`, icon and lantern placeholders are filled from Iconography and Assets → Substitution plan for the build; the copy placeholders from Content & Voice → Copy deck for the build.

---

## Components

### Sticker banner (`.banner > span`) — primary

Anatomy: a heading (`h3.banner` or the trailer `button.banner`) whose inner `span` is the visible sticker. The link is the anchor around the heading.

```css
.banner > span {
  display: inline-block;
  max-width: 100%;
  padding: var(--banner-pad-y) var(--banner-pad-x);
  background-color: var(--banner-bg);
  background-clip: padding-box;
  outline: 1px solid var(--banner-outline);
  color: var(--text-inverse);
  clip-path: polygon(0 0, 100% 0, calc(100% - var(--notch)) 50%, 100% 100%, 0 100%, var(--notch) 50%);
  transition: background-color var(--t-banner) var(--ease);
}
a:hover .banner > span, a:focus-visible .banner > span { background-color: var(--banner-bg-hover); }
```

The `clip-path` V-cut at both ends (spec geometry) stands in for the original's left/right notch PNG overlays. The outline is clipped too; that is intended (it only matters over the art).

| State | Fill | Label | Other |
| --- | --- | --- | --- |
| Default | `#FFAF00` | `#210002` | 1px plum outline |
| Hover (`a:hover`) | `#FFFFFF` | `#210002` | 150ms ease |
| Focus-visible (on the `a`) | `#FFFFFF` | `#210002` | 2px `#FFFFFF` outline, 4px offset, on the anchor (not clipped) |
| Active (pressed) | `#FFFFFF` | `#210002` | `transform: translateY(1px)` (spec) |
| `.active` / current | `#FFAF00` | `#210002` | No hover change (observed: transition disabled while active) |
| Disabled | not used | — | — |

### Sticker banner — price line (`.banner.nobackground > span`)

| State | Fill | Text | Notes |
| --- | --- | --- | --- |
| Default | none (`background: none; outline: 0; clip-path: none`) | `#FFAF00`, 34px/34px 300, 10px tracking | Not a link, no hover |

### Small sticker (`.banner--sm > span`, buy, dim and support rows)

- Font: `700 18px/18px var(--font-body)`, letter-spacing 3px, uppercase.
- Padding `4px 13px 3px 16px` (observed); `display: flex; align-items: center; justify-content: center; gap: 11px; min-height: 56px; width: 100%;` (spec) so one-line and two-line stickers line up inside the 325px list.
- Icon: 17px tall (`height: 17px; width: 24px; flex: none;`), 11px before the label (observed spacing, expressed as `gap`).
- Two-line variant: `small` on its own line, `display: block; font: 500 12px/14px var(--font-body); letter-spacing: 2px; margin-top: 4px;` (spec).
- Text block (`.sticker__text`) is left-aligned when an icon is present, centred otherwise (spec).

| State | Primary (buy) fill | Dim fill | Label |
| --- | --- | --- | --- |
| Default | `#FFAF00` | `#C8621C` (spec; original `#973700`) | `#210002` |
| Hover | `#FFFFFF` | `#FFAF00` | `#210002` |
| Focus-visible | `#FFFFFF` | `#FFAF00` | `#210002` + anchor outline 2px `#FFFFFF`, offset 4px |
| Active | as hover, `translateY(1px)` (spec) | as hover | — |

### Strike (`s`)

```css
s { position: relative; text-decoration: none; opacity: 0.8; }
s::before {
  content: ""; position: absolute; left: -3px; right: -3px; top: 50%;
  border-top: 2px solid #973700;
  box-shadow: 0 1px 1px #FFAF00;
  transform: rotate(-4deg);
}
```

The `-4deg` rotated rust line with an amber halo is observed CSS. Its use on the old price in the buy line is spec copy. The "was"/"now" screen-reader text is in the DOM skeleton.

### Top-bar link (`.navbar-top a`)

| State | Background | Text | Notes |
| --- | --- | --- | --- |
| Default | `#210002` | `#FFAF00` | Jost 300 14px uppercase |
| Hover | `#5A1715` | `#FFAF00` | 150ms |
| Focus-visible | `#5A1715` | `#FFAF00` | 2px `#FFFFFF` outline, offset −2px (inside the bar) |
| Current | `#A34300` | `#FFE2A8` (spec) | `aria-current="page"`, no hover change |

### Inline link (`p a`)

| State | Colour | Decoration |
| --- | --- | --- |
| Default | `#EC8200` | none (observed: anchors inherit `text-decoration: none`) |
| Hover | `#FFFFFF`, 200ms ease | none |
| Focus-visible | `#FFFFFF` | 2px `#FFFFFF` outline, 2px offset |

The copy deck includes one inline link in story column 2 (to `#screens`) so the state is testable (spec).

### Thumbnail (`.thumbnails li` / `button.thumb`)

- `button.thumb`: reset (`border: 0; padding: 0; margin: 0; background: none; display: block; width: 100%; cursor: zoom-in;`).

| State | Opacity of `li` | Other |
| --- | --- | --- |
| Default | 0.85 | — |
| Hover | 1 | 200ms ease |
| Focus-visible | 1 | 2px `#FFFFFF` outline, 4px offset on the button |
| Active | 1 | — |
| `(hover: none)` or ≤ 450 | 1 | — |

### Mock trailer (`.trailer`) (spec)

Replaces the YouTube iframe. Layout: `.trailer { position: absolute; inset: 0; }` `.trailer__frame { position: absolute; inset: 0; overflow: hidden; }` `.trailer__strip { position: absolute; top: 0; left: 0; width: 140%; height: 100%; }` `.trailer__strip svg { display: block; width: 100%; height: 100%; }`.

| State | Strip | Play button | Caption | Progress |
| --- | --- | --- | --- | --- |
| `idle` | still at `translateX(0)` | centred (`left: 50%; top: 50%; transform: translate(-50%, -50%)`), label "Play the trailer", sticker padding `18px 34px`, 20px / 700 / 4px tracking | hidden | 0 |
| `playing` | `animation: fw-trailer-pan var(--trailer-length) linear forwards` | moves to `left: 16px; top: 16px; transform: none;` label "Pause", padding `10px 18px`, 14px | shows the current caption | grows linearly |
| `paused` | `animation-play-state: paused` | same place, label "Resume" | current caption stays | frozen |
| `ended` | back to idle after 600ms | — | — | resets |

- Caption: `position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); width: max-content; max-width: calc(100% - 40px); margin: 0; padding: 6px 14px; background: var(--scrim-caption); color: #FFAF00; font: 700 18px/24px var(--font-body); letter-spacing: 3px; text-transform: uppercase;` hidden (`display: none`) while empty.
- Progress: `position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--trailer-track);` inner `i` `display: block; height: 100%; background: #FFAF00; transform-origin: left; transform: scaleX(0);`.
- Keyboard: Space/Enter on the button toggles (native button behaviour).

### Lightbox (`.lb`) (observed vendor look, spec markup)

- `.lb { position: fixed; inset: 0; z-index: 1042; }`; `[hidden]` removes it.
- `.lb__bg { position: fixed; inset: 0; background: #0B0B0B; opacity: 0; transition: opacity 300ms ease-in-out; }` → opacity 0.8 when `.lb.is-open`.
- `.lb__wrap { position: fixed; inset: 0; z-index: 1043; display: flex; align-items: center; justify-content: center; padding: 0 8px; }`.
- `.lb__figure { margin: 0; width: min(90vw, calc((100vh - 120px) * 16 / 9)); padding: 40px 0; }` (observed `max-width: 90%` override and `padding: 40px 0`); `.lb__art { aspect-ratio: 16 / 9; box-shadow: 0 0 8px rgba(0, 0, 0, 0.6); }` with the cloned SVG at `width: 100%; height: 100%; display: block;`.
- `.lb__bar { display: flex; justify-content: space-between; align-items: baseline; margin-top: 8px; text-align: left; }` title `#F3F3F3` (spec font 500 14px/20px, 1px tracking, uppercase), counter `font: 400 12px/18px var(--font-mfp); color: #CCCCCC;`.
- `.lb__close { position: absolute; top: 0; right: 0; width: 44px; height: 44px; padding: 0; font: 400 28px/44px var(--font-mfp); color: #FFFFFF; opacity: 0.65; background: none; border: 0; cursor: pointer; }` hover/focus opacity 1.
- `.lb__arrow { position: absolute; top: 50%; margin-top: -55px; width: 90px; height: 110px; padding: 0; background: none; border: 0; opacity: 0.65; cursor: pointer; }` hover/focus 1. Each draws two triangles with the border trick: `::before` 27px `#3F3F3F`, `::after` 17px `#FFFFFF` centred on it (observed sizes; spec placement 35px from the outer edge). Prev at `left: 0`, next at `right: 0`.

| Control | Default | Hover / focus | Notes |
| --- | --- | --- | --- |
| Close | opacity 0.65 | opacity 1 + 2px `#FFFFFF` outline, offset −4px | Escape does the same |
| Arrows | opacity 0.65 | opacity 1 | ArrowLeft / ArrowRight do the same; wrap around |
| Backdrop | — | — | Click closes |
| Art | — | — | Click goes to next (Magnific gallery default) |

### Company tile (`.companies a`)

| State | Fill | Content |
| --- | --- | --- |
| Default | `#C8621C` (spec; original `#973700`) | Plum text "Quiet / Hollow" (`font: 700 13px/15px var(--font-body); letter-spacing: 2px; uppercase`) or plum lantern glyph 40px tall |
| Hover / focus | `#FFAF00`, 150ms | Same; focus ring 2px `#FFFFFF`, offset 3px |

Inset keyline `box-shadow: inset 0 0 0 2px #210002` in every state.

### Support band (`.supportlinks`)

- Flex row on the shield background (see Page Blueprint §11). Stickers are the dim small variant with `min-width: 220px` (spec). No hover on the band itself.

### Japanese link (`.japan-block a`)

| State | Colour |
| --- | --- |
| Default | `#FFAF00` |
| Hover / focus | `#FFFFFF`, 200ms; focus ring 2px `#FFFFFF`, offset 4px |

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| jQuery | 1.12.0 | `playwright/js/jquery-1.12.0.min__a62322c1.js` | Core DOM helper on the original |
| jQuery Migrate | 1.2.1 | `playwright/js/jquery-migrate-1.2.1.min__4c607b38.js` | Loaded after jQuery |
| Magnific Popup | pre-1.0 (no banner) | `playwright/js/magnific__9262e628.js` | Screenshot lightbox: `delegate: 'li a'`, `type: 'image'`, gallery with `preload: [1,1]`, `mainClass: 'mfp-with-zoom'`, zoom `duration: 300`, `easing: 'ease-in-out'` |
| jQuery Mouse Wheel | 3.x | `playwright/js/jquery.mousewheel.min__30e62bed.js` | Wheel events for the popup |
| firewizard (parallax) | hand-written, 84 lines | `playwright/js/firewizard__b357365b.js` | Scroll handler that translates `.parallax` layers by `-(pageYOffset × data-speed / 100)`; `dispelParallax()` on iOS; a smooth-scroll helper and a scrim fade are present but never called |
| Adobe Typekit | kit `nsv4yzv` | `use.typekit.net/nsv4yzv.js` | futura-pt (nav) and skolar (unused) |
| Hoefler Cloud Typography | account `7635874/6351012` | `cloud.typography.com/…/fonts.css` | Verlag |
| YouTube embed | n/a | `youtube-nocookie.com/embed/…` iframe | Trailer |
| Cloudflare Insights | 2024.11.0 | beacon script at end of body | Analytics only |

**Build libraries:** none. One vanilla script, `showcase/js/firewatchgame/script.js`, wrapped in an IIFE, no modules, no CDN scripts (spec). Its functions:

| Function | Replaces | Section |
| --- | --- | --- |
| `boot()` | `startSite()` body onload | Behavior & State → Boot |
| `buildKeyart()` | the nine PNG layers | Behavior & State → Keyart generation |
| `castParallax()` | firewizard scroll handler | Behavior & State → Parallax |
| `initTrailer()` | YouTube iframe | Behavior & State → Mock trailer |
| `initLightbox()` | Magnific Popup | Behavior & State → Lightbox |
| `initYear()` | inline `$("#year").text(...)` | Behavior & State → Year |
| `initNav()` | inline `className += ' current'` | Behavior & State → Top bar |

The script loads at the end of `<body>` without `defer`/`async`; `boot()` runs immediately (the DOM above it exists). Wrap the keyart generation in `try { … } catch (err) { console.warn(err); }` so a failure leaves the gradient fallback (spec).

---

## Animations (Catalog)

The original has **no `@keyframes`** (the only keyframes in the dump belong to YouTube's player CSS). Its motion is the scroll parallax, CSS transitions and Magnific's zoom. The build adds two keyframes for the mock trailer only (spec).

### CSS @keyframes

| Name | Where | Duration | Easing | Trigger | Origin |
| --- | --- | --- | --- | --- | --- |
| `fw-trailer-pan` | `.trailer[data-state="playing"] .trailer__strip`, `[data-state="paused"]` keeps it paused | 24s | linear | Play button | spec |
| `fw-caption-in` | `.trailer__caption.is-on` | 600ms | ease | Each caption change | spec |

```css
@keyframes fw-trailer-pan {
  from { transform: translateX(0); }
  to   { transform: translateX(-28.5714%); } /* strip is 140% of the frame: 40 / 140 */
}

@keyframes fw-caption-in {
  from { opacity: 0; transform: translate(-50%, 6px); }
  to   { opacity: 1; transform: translate(-50%, 0); }
}

.trailer[data-state="playing"] .trailer__strip,
.trailer[data-state="paused"] .trailer__strip { animation: fw-trailer-pan var(--trailer-length) linear forwards; }
.trailer[data-state="paused"] .trailer__strip { animation-play-state: paused; }
.trailer__caption.is-on { display: block; animation: fw-caption-in 600ms ease both; }
```

Transitions (observed unless marked):

| Selector | Property | Duration | Easing | Trigger |
| --- | --- | --- | --- | --- |
| `p a` | `color` | 200ms | ease | Hover / focus (`#EC8200` → `#FFFFFF`) |
| `.banner > span` | `background-color` | 150ms | ease | Hover / focus of the parent link |
| `.dim .banner > span`, `.supportlinks .banner > span` | `background-color` | 150ms | ease | `#C8621C` → `#FFAF00` |
| `.companies a` | `background-color` | 150ms | ease | `#C8621C` → `#FFAF00` |
| `.thumbnails li` | `opacity` | 200ms | ease | 0.85 → 1 |
| `.navbar-top a` | `background-color` | 150ms | ease | (spec duration) |
| `.japan-block a` | `color` | 200ms | ease | (spec) |
| `.lb__bg` | `opacity` | 300ms | ease-in-out | Open / close (spec, Magnific-like) |
| `.lb__close`, `.lb__arrow` | `opacity` | 150ms | ease | (spec) |

### JS-driven animations

**1. Scroll parallax (observed formula, spec scheduling).**

```js
// speeds: 2, 5, 11, 16, 26, 36, 49, 69, 100
function frame() {
  ticking = false;
  const y = Math.min(window.pageYOffset, keyartHeight + 200); // spec clamp: nothing left to move once covered
  for (const layer of layers) {
    const offset = -(y * layer.speed / 100);
    layer.el.style.transform = 'translate3d(0px, ' + offset.toFixed(1) + 'px, 0px)';
  }
}
function onScroll() {
  if (!ticking) { ticking = true; requestAnimationFrame(frame); }
}
window.addEventListener('scroll', onScroll, { passive: true });
```

Timeline at a 900px-tall viewport: at `scrollY = 500` layer 8 has moved −500px (with the page), layer 4 −130px, layer 0 −10px; the plum page edge (document y = 1000) is at viewport y = 500, covering every fixed layer below it. The original writes the transform on every `scroll` event without `requestAnimationFrame`; the build batches to one write per frame (spec).

**2. Lightbox zoom (observed timing, spec technique).** 300ms, `ease-in-out`, from the thumbnail's rectangle to the figure's art rectangle and back.

```js
function place(el, r) {
  el.style.top = r.top + 'px'; el.style.left = r.left + 'px';
  el.style.width = r.width + 'px'; el.style.height = r.height + 'px';
}
function zoom(fromRect, toRect, svg, done) {
  const ghost = document.createElement('div');
  ghost.className = 'lb__zoom';                 // position: fixed; z-index: 1045; overflow: hidden; pointer-events: none;
  ghost.appendChild(svg.cloneNode(true));
  place(ghost, fromRect);
  document.body.appendChild(ghost);
  ghost.getBoundingClientRect();                // flush layout
  ghost.style.transition = 'top 300ms ease-in-out, left 300ms ease-in-out, width 300ms ease-in-out, height 300ms ease-in-out';
  place(ghost, toRect);
  let finished = false;
  const finish = () => { if (finished) return; finished = true; ghost.remove(); done(); };
  ghost.addEventListener('transitionend', e => { if (e.propertyName === 'width') finish(); });
  setTimeout(finish, 400);                      // safety if transitionend never fires
}
```

Open sequence: t = 0 backdrop starts 0 → 0.8; the figure is laid out with `visibility: hidden`; the ghost flies from the thumbnail to the figure art (0–300ms); at t = 300ms the ghost is removed, the figure becomes visible and Close is focused. Close sequence: figure hidden, ghost flies back to the current image's thumbnail (0–300ms) while the backdrop fades to 0; at 300ms `hidden` is set and focus returns to that thumbnail. Moving between images swaps the art instantly (no zoom), as Magnific does.

**3. Mock trailer (spec).** The CSS keyframe pans the strip; JS drives captions and progress:

```js
// length 24 000 ms, captions at 0, 6000, 12000, 18000 ms
function tick(now) {
  if (state !== 'playing') return;
  elapsed += now - last; last = now;
  const p = Math.min(elapsed / 24000, 1);
  bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  const idx = Math.min(Math.floor(elapsed / 6000), 3);
  if (idx !== shown) showCaption(idx);          // remove .is-on, set text, force reflow, add .is-on
  if (p >= 1) { end(); return; }                // after 600 ms back to idle
  raf = requestAnimationFrame(tick);
}
```

### Page transitions

None. Single document; in-page anchors jump without smooth scrolling (observed: the smooth-scroll helper is never called). The build MUST NOT add `scroll-behavior: smooth`.

---

## Behavior & State

### Boot

```js
(function () {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const touch = window.matchMedia('(hover: none) and (pointer: coarse)');
  function setFlags() { doc.classList.toggle('no-parallax', reduce.matches || touch.matches); }
  setFlags();                       // spec replacement for the original's iOS user-agent check
  try { buildKeyart(); } catch (err) { console.warn(err); }
  castParallax();                   // activates only when #parallax is displayed
  initNav(); initTrailer(); initLightbox(); initYear();
  reduce.addEventListener('change', () => { setFlags(); castParallax(); });
  window.addEventListener('resize', debounce(castParallax, 150));
})();
```

CSS gate:

```css
#parallax { display: none; }
#nonparallax { display: block; }
@media (min-width: 601px) {
  html.js:not(.no-parallax) #parallax { display: block; }
  html.js:not(.no-parallax) #nonparallax { display: none; }
}
```

### Keyart generation (spec)

`buildKeyart()` creates one SVG tile per layer 1–8 and assigns it as `background-image` to the matching layer in **both** stacks. Tiles are 1600 × 1038 and seamless horizontally (integer-period waves; trees wrapped at the edges), so `repeat-x` never shows a seam.

```js
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const W = 1600, H = 1038;
const LAYERS = [
  null, // layer 0 is CSS
  { kind: 'ridge', color: '#F7931E', base: 560, amp: 70, seed: 11 },
  { kind: 'ridge', color: '#E9761C', base: 610, amp: 80, seed: 23 },
  { kind: 'ridge', color: '#D65A1A', base: 660, amp: 90, seed: 37 },
  { kind: 'ridge', color: '#B9411A', base: 720, amp: 85, seed: 41 },
  { kind: 'firs', color: '#922C17', base: 790, hMin: 60, hMax: 140, gapMin: 14, gapMax: 34, seed: 53 },
  { kind: 'firs', color: '#6B1C12', base: 850, hMin: 90, hMax: 190, gapMin: 18, gapMax: 42, seed: 67 },
  { kind: 'firs', color: '#44100B', base: 910, hMin: 120, hMax: 240, gapMin: 24, gapMax: 56, seed: 79 },
  { kind: 'firs', color: '#210002', base: 975, hMin: 160, hMax: 320, gapMin: 30, gapMax: 80, seed: 97 }
];

function ridgePath(cfg) {
  const r = mulberry32(cfg.seed);
  const waves = [1, 2, 3, 4, 5].map(k => ({ k: k, a: (0.5 + r() * 0.5) / k, p: r() * Math.PI * 2 }));
  const norm = waves.reduce((s, w) => s + w.a, 0);
  let d = 'M0 ' + H;
  for (let x = 0; x <= W; x += 8) {
    const v = waves.reduce((s, w) => s + w.a * Math.sin(2 * Math.PI * w.k * x / W + w.p), 0) / norm;
    d += ' L' + x + ' ' + (cfg.base + cfg.amp * v).toFixed(1);
  }
  return d + ' L' + W + ' ' + H + ' Z';
}

function fir(x, b, h) {           // 11-point fir silhouette, base at y = b, apex at b - h
  const p = [[x, b - h], [x + .10 * h, b - .66 * h], [x + .05 * h, b - .66 * h], [x + .16 * h, b - .33 * h],
             [x + .08 * h, b - .33 * h], [x + .22 * h, b], [x - .22 * h, b], [x - .08 * h, b - .33 * h],
             [x - .16 * h, b - .33 * h], [x - .05 * h, b - .66 * h], [x - .10 * h, b - .66 * h]];
  return 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') + ' Z';
}

function firsPath(cfg) {
  const r = mulberry32(cfg.seed);
  let d = 'M0 ' + (cfg.base - 2) + ' H' + W + ' V' + H + ' H0 Z';   // solid ground under the trees
  for (let x = r() * cfg.gapMax; x < W; x += cfg.gapMin + r() * (cfg.gapMax - cfg.gapMin)) {
    const h = cfg.hMin + r() * (cfg.hMax - cfg.hMin);
    d += ' ' + fir(x, cfg.base, h);
    if (x < 0.22 * h + 1) d += ' ' + fir(x + W, cfg.base, h);       // wrap copy on the right
    if (x > W - 0.22 * h - 1) d += ' ' + fir(x - W, cfg.base, h);   // wrap copy on the left
  }
  return d;
}

function tileURL(cfg) {
  const d = cfg.kind === 'ridge' ? ridgePath(cfg) : firsPath(cfg);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H +
              '" viewBox="0 0 ' + W + ' ' + H + '"><path fill="' + cfg.color + '" d="' + d + '"/></svg>';
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
}

function buildKeyart() {
  for (let i = 1; i <= 8; i++) {
    const url = tileURL(LAYERS[i]);
    document.querySelectorAll('.keyart__layer[data-layer="' + i + '"]').forEach(el => { el.style.backgroundImage = url; });
  }
}
```

Layer 0 is styled in CSS (gradient + sun). The JS writes no colours other than those in the table. The generated art is identical on every load (fixed seeds).

### Parallax

```text
castParallax():
  active = #parallax is displayed (getComputedStyle(parallax).display !== 'none')
  if active and not listening:
    layers = [...] each { el, speed: Number(el.dataset.speed) }
    keyartHeight = parallax.offsetHeight            // 1000
    frame(); add passive scroll listener
  if not active and listening:
    remove the scroll listener; clear style.transform on every .parallax layer
```

- Re-run on `resize` (debounced 150ms) and when the reduced-motion preference changes.
- Fixed layers keep painting under `#maincontain`; the clamp at `keyartHeight + 200` stops useless writes further down.

### Top bar

- `initNav()` makes sure the game link has `aria-current="page"` (the original injects `.current` by script; the build has it in HTML and the script only guarantees it).
- No menu toggle exists: at ≤ 880 the labels shorten and at ≤ 540 the list stacks, both in CSS only.

### Mock trailer (spec)

```text
state: idle | playing | paused
click (idle)        → state = playing; elapsed = 0; last = now; restart the strip animation
                      (remove data-state, force reflow, set data-state="playing"); caption 0;
                      aria-pressed = true; label "Pause"; rAF(tick)
click (playing)     → state = paused; cancel rAF; aria-pressed = false; label "Resume"
click (paused)      → state = playing; last = now; rAF(tick); aria-pressed = true; label "Pause"
elapsed ≥ 24 000 ms → state = ended; after 600 ms → idle (strip back to 0, caption hidden, bar 0,
                      aria-pressed = false, label "Play the trailer")
document hidden     → if playing, act as click (pause)
reduced motion      → no pan (strip animation none); captions change every 6 s with no fade; bar still fills
```

Captions are written into `.trailer__caption` (an `aria-live="polite"` region) so they are announced.

### Lightbox

```text
open(i, thumb):
  lastIndex = i
  put a clone of scene i's <svg> into .lb__art; .lb__title = thumb.dataset.title; .lb__counter = (i + 1) + " of 4"
  remove [hidden]; next frame add .is-open; document.body.style.overflow = 'hidden'
  set inert on every child of body except #lightbox
  if reduced motion: show the figure at once
  else: figure visibility hidden; zoom(thumbRect → artRect) then visibility visible
  focus .lb__close
show(i): i = (i + 4) % 4; swap art, title, counter (no zoom); lastIndex = i
keys while open: Escape → close; ArrowRight → show(i + 1); ArrowLeft → show(i − 1);
                 Tab / Shift+Tab cycle close → prev → next → close
pointer: click .lb__bg, or .lb__wrap outside the figure and controls → close; click .lb__art → show(i + 1)
touch: horizontal swipe ≥ 50px on .lb__wrap → show(i ± 1)
close():
  remove .is-open (backdrop fades)
  if reduced motion: finish at once
  else: figure visibility hidden; zoom(artRect → rect of thumbnail lastIndex)
  finish: set [hidden]; remove inert; restore body overflow; focus thumbnail lastIndex
```

### Year

`document.getElementById('year').textContent = String(new Date().getFullYear());` The HTML holds `2026` as the no-JS value.

### Without JavaScript

- `html` lacks `.js`: the static keyart with the CSS gradient shows at all widths (no generated silhouettes); everything else renders; thumbnails are inert buttons and the trailer shows its poster with a non-working play button (acceptable for a sample).

---

## Assets

### 3D models

None on the original; none in the build.

### Fonts

| Family (original) | Weights | Source on the original | Build |
| --- | --- | --- | --- |
| Verlag A / B | 300, 500, 700 | Hoefler&Co. Cloud Typography CSS | Montserrat 300 / 500 / 700 (Google Fonts) |
| futura-pt | 300 and 700 used (kit also has 400, 500) | Adobe Typekit `nsv4yzv` | Jost 300 / 700 |
| skolar | 400, 600 + italics | Typekit (unused on this page) | not loaded |
| Noto Sans CJK JP | Bold | self-hosted OTF (not in the dump) | Noto Sans JP 700 |
| Roboto | 700 | pulled in by the YouTube embed | not loaded |

### Images

| Original asset | Role | Size in page |
| --- | --- | --- |
| `parallax0.png` … `parallax8.png` | Nine keyart layers | 1038px tall, tiled horizontally |
| `keyart-mobile.jpg` | Static keyart ≤ 600px | `auto 100%` |
| `screenshots/thumbs/firewatch_01–04.jpg` | Four thumbnails | 47% column |
| `screenshots/*` masters (not in the dump) | Lightbox images | 90% viewer |
| `buyicon_pc/ps4/switch/xbone.png` | Platform icons | 17px tall |
| `firewatch_shield_small.png` | Support band emblem | 68px tall |
| `banner_transparent_left/right.png` | Sticker end notches | contain, per corner |
| `logo_camposanto_transparent.png`, `logo_panic_transparent.png` | Company tiles | 125×69, 62×69 |
| YouTube poster `maxresdefault.webp` | Trailer poster | 16:9 |

### SVGs & icons

The original has no inline SVG. The build's SVGs are all original and inline (Iconography table, four scenes, trailer poster, shield, lantern, favicon) plus generated data-URI tiles for the keyart.

### Audio & video

Original: one YouTube trailer iframe; no `<audio>`/`<video>`. Build: no media elements; the trailer is a CSS/SVG mock (Components → Mock trailer).

### Substitution plan for the build

Never hotlink, download, trace or embed any original file (PNG, JPG, logo, font file, video). Every replacement below is original work described exactly.

| Original | Replacement in the build |
| --- | --- |
| Nine parallax PNGs | Layer 0 CSS gradient + sun; layers 1–8 generated SVG tiles (Behavior & State → Keyart generation) |
| `keyart-mobile.jpg` | Same nine layers stacked statically in `#nonparallax` |
| Four screenshot thumbnails + masters | Four inline SVG scenes (below), reused at large size in the lightbox |
| Platform PNG icons | Four original glyphs (Iconography) |
| Shield emblem PNG | Inline SVG shield, encoded as a data URI on `.supportlinks` (below) |
| Notch PNGs | `clip-path` V-cut on `.banner > span` |
| Company logos | Text tile "Quiet / Hollow" and an SVG lantern glyph |
| YouTube trailer | Mock trailer with a panning SVG poster, captions and a progress bar |
| Favicon | Inline data-URI SVG: plum square with an amber fir (below) |
| Typekit / Cloud Typography | Google Fonts link in Visual Language → Typography |

**Scene 1 — Lake at first light:**

```html
<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs><linearGradient id="s1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD27A"/><stop offset="1" stop-color="#FF9A3C"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#s1-sky)"/>
  <circle cx="226" cy="70" r="20" fill="#FFF1C9"/>
  <path d="M0 104 L46 78 L84 96 L132 64 L178 94 L224 72 L268 92 L320 70 V180 H0 Z" fill="#E9761C"/>
  <path d="M0 120 L40 106 L90 118 L150 100 L210 118 L262 104 L320 116 V180 H0 Z" fill="#B9411A"/>
  <rect y="124" width="320" height="56" fill="#6B1C12"/>
  <path d="M30 134 H290 M70 146 H250 M110 158 H210" stroke="#FFB45A" stroke-width="2" opacity="0.55"/>
  <path d="M0 180 V150 L14 120 L28 150 L36 132 L50 180 Z M320 180 V146 L306 112 L292 146 L284 128 L270 180 Z" fill="#210002"/>
</svg>
```

**Scene 2 — Survey camp at dusk:**

```html
<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="s2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E3B5B"/><stop offset="1" stop-color="#F2894A"/></linearGradient>
    <radialGradient id="s2-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.9"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="320" height="180" fill="url(#s2-sky)"/>
  <path d="M0 110 L60 84 L120 104 L190 76 L250 100 L320 82 V180 H0 Z" fill="#5A1715"/>
  <rect y="132" width="320" height="48" fill="#2A0710"/>
  <circle cx="196" cy="140" r="34" fill="url(#s2-glow)"/>
  <path d="M120 140 L150 98 L180 140 Z" fill="#2A0710"/>
  <path d="M146 140 L150 112 L154 140 Z" fill="#F2894A"/>
  <path d="M190 146 L196 132 L202 146 Z" fill="#FFAF00"/>
  <path d="M0 180 V136 L12 104 L24 136 L30 120 L44 180 Z" fill="#210002"/>
</svg>
```

**Scene 3 — The old burn line:**

```html
<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs><linearGradient id="s3-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B8A6"/><stop offset="1" stop-color="#8A6F68"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#s3-sky)"/>
  <path d="M0 118 L80 100 L160 114 L240 96 L320 110 V180 H0 Z" fill="#5B403B"/>
  <rect y="138" width="320" height="42" fill="#3A2422"/>
  <path d="M40 140 V70 M42 92 L54 84 M76 140 V60 M74 84 L62 76 M118 140 V88 M168 140 V52 M170 74 L184 66 M214 140 V80 M262 140 V64 M260 90 L248 82 M298 140 V94" stroke="#1E0F10" stroke-width="4" stroke-linecap="round"/>
  <g fill="#FF7A1A"><circle cx="60" cy="150" r="2"/><circle cx="132" cy="158" r="1.6"/><circle cx="190" cy="148" r="2.2"/><circle cx="244" cy="162" r="1.4"/><circle cx="286" cy="152" r="1.8"/></g>
</svg>
```

**Scene 4 — Night trail:**

```html
<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs><linearGradient id="s4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141A33"/><stop offset="1" stop-color="#2B2F5C"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#s4-sky)"/>
  <g fill="#FFF1C9"><circle cx="30" cy="24" r="1.2"/><circle cx="78" cy="40" r="1"/><circle cx="122" cy="18" r="1.4"/><circle cx="176" cy="36" r="1"/><circle cx="214" cy="14" r="1.2"/><circle cx="262" cy="30" r="1.4"/><circle cx="298" cy="50" r="1"/></g>
  <path d="M0 112 L70 88 L140 106 L210 82 L280 100 L320 92 V180 H0 Z" fill="#0E0A1C"/>
  <path d="M150 180 L176 120 L188 120 L250 180 Z" fill="#FFD27A" opacity="0.35"/>
  <path d="M120 180 C150 150 170 140 182 122" stroke="#3A3566" stroke-width="6" fill="none"/>
  <path d="M0 180 V130 L16 96 L32 130 L40 114 L56 180 Z M320 180 V128 L302 90 L286 128 L278 112 L262 180 Z" fill="#05030C"/>
</svg>
```

Gradient ids are unique per scene; when the lightbox clones a scene the duplicate ids resolve to the same definitions, which is harmless (spec).

**Trailer poster** (strip is 140% of the frame width so it can pan 40%):

```html
<svg viewBox="0 0 448 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs><linearGradient id="tp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFAF1B"/><stop offset="1" stop-color="#FFD27A"/></linearGradient></defs>
  <rect width="448" height="180" fill="url(#tp-sky)"/>
  <circle cx="300" cy="62" r="18" fill="#FFF1C9"/>
  <path d="M0 100 L60 80 L120 96 L190 70 L250 92 L320 74 L390 94 L448 80 V180 H0 Z" fill="#F7931E"/>
  <path d="M0 116 L70 102 L150 118 L220 98 L300 116 L370 102 L448 114 V180 H0 Z" fill="#D65A1A"/>
  <path d="M0 132 L90 122 L170 134 L260 120 L350 132 L448 124 V180 H0 Z" fill="#922C17"/>
  <path d="M0 180 V150 L10 122 L20 150 L28 136 L40 180 Z M96 180 V152 L110 116 L124 152 L132 140 L146 180 Z M210 180 V156 L222 130 L234 156 L244 180 Z M330 180 V150 L344 112 L358 150 L366 136 L380 180 Z M420 180 V152 L432 124 L444 152 L448 160 V180 Z" fill="#44100B"/>
  <rect y="168" width="448" height="12" fill="#210002"/>
</svg>
```

**Shield emblem** (60 × 68, used as a CSS data URI on `.supportlinks`):

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 68">
  <path d="M30 0 L60 10 V38 C60 54 46 64 30 68 C14 64 0 54 0 38 V10 Z" fill="#973700"/>
  <path d="M30 6 L54 14 V38 C54 50 43 58 30 62 C17 58 6 50 6 38 V14 Z" fill="none" stroke="#210002" stroke-width="2"/>
  <circle cx="38" cy="24" r="6" fill="#FFAF00"/>
  <path d="M12 46 L24 30 L32 40 L38 34 L48 46 Z" fill="#210002"/>
</svg>
```

Write it into the CSS as `url("data:image/svg+xml,…")` with `<` → `%3C`, `>` → `%3E`, `#` → `%23` and double quotes changed to single quotes (spec). The shield is decorative; its rust body is allowed because it carries no text.

**Lantern glyph** (company tile 2, `fill="currentColor"` → plum):

```html
<svg viewBox="0 0 28 40" width="28" height="40" aria-hidden="true" focusable="false">
  <path fill="currentColor" fill-rule="evenodd" d="M10 0 H18 V3 H22 L24 8 H4 L6 3 H10 Z M5 10 H23 L21 32 H7 Z M9 13 L10.5 29 H17.5 L19 13 Z M12 18 C12 15 16 15 16 18 C16 22 14 24 14 26 C14 24 12 22 12 18 Z M3 34 H25 V40 H3 Z"/>
</svg>
```

**Favicon:**

```html
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23210002'/%3E%3Cpath d='M16 4 L22 14 H19 L25 24 H7 L13 14 H10 Z' fill='%23FFAF00'/%3E%3Crect x='14' y='24' width='4' height='4' fill='%23FFAF00'/%3E%3C/svg%3E">
```

---

## Motion & Interaction

### Principles

- Motion belongs to the landscape. Scroll is the only thing that moves the page; nothing animates on load.
- Hovers are colour swaps, never movement (apart from the spec 1px press on stickers).
- Durations: 150ms for fills (stickers, nav, tiles), 200ms for text colour and thumbnail opacity, 300ms for the viewer zoom. Easing is the browser `ease`, with `ease-in-out` only on the zoom.
- No springs, no bounces, no scroll-triggered reveals, no smooth scrolling.

### Specific behaviors

| Interaction | Response | Duration / easing |
| --- | --- | --- |
| Scroll 0 → 1000px | Nine layers translate at their speeds; content covers the art | per frame |
| Hover primary sticker | `#FFAF00` → `#FFFFFF` fill | 150ms ease |
| Hover dim sticker | `#C8621C` → `#FFAF00` fill | 150ms ease |
| Hover inline link | `#EC8200` → `#FFFFFF` | 200ms ease |
| Hover thumbnail | opacity 0.85 → 1 | 200ms ease |
| Hover nav link | background → `#5A1715` | 150ms ease |
| Hover company tile | `#C8621C` → `#FFAF00` | 150ms ease |
| Click thumbnail | Backdrop fades to 0.8, image zooms from thumb to centre | 300ms ease-in-out |
| Next / prev in viewer | Instant swap | — |
| Close viewer | Image zooms back to its thumb, backdrop fades | 300ms ease-in-out |
| Play trailer | Poster pans left 40% over 24s, captions every 6s | linear / 600ms caption fade |

### Reduced motion

`@media (prefers-reduced-motion: reduce)` plus the JS flag:

- Parallax off: `html.no-parallax` shows the static stack at every width.
- Viewer opens and closes instantly (no ghost; backdrop opacity set without transition).
- Trailer: no pan, no caption fade; captions and progress still advance.
- Colour hovers stay (they are not motion); the 1px press offset is removed.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
  .lb__bg { transition: none; }
  .sticker-link:active .banner > span { transform: none; }
  .trailer .trailer__strip { animation: none !important; }
  .trailer__caption.is-on { animation: none; }
}
```

---

## Responsive Behavior

Desktop-first, using the observed max-width breakpoints (450 was `max-device-width` on the original; the build uses `max-width` — spec).

| Query | Changes |
| --- | --- |
| `@media (min-width: 601px)` | `#parallax` shown and `#nonparallax` hidden (only with `html.js:not(.no-parallax)`) |
| `@media (max-width: 880px)` | Top-bar labels swap (`.collapse { display: none } .reveal { display: inline }`); story one column (paragraphs block, `margin: 0 0 1em`); story `margin-bottom: 50px`; thumbnails `width: 100%`, odd margin 0; stickers `max-width: 267px; margin: 0 auto`; buy wrapper `margin-left: 0`; support `li` margins 50px; company row `margin: 50px auto` |
| `@media (max-width: 830px)` | `ul.smalllinks { margin: 0 5px; }` |
| `@media (max-width: 820px)` | Support sticker letter-spacing 2px |
| `@media (max-width: 780px)` | Support band: `max-width: 300px; height: auto; background: none; flex-direction: column; gap: 12px;` `li` margins 0, full width |
| `@media (max-width: 750px)` | `ul.smalllinks { margin: 0; }` |
| `@media (max-width: 740px)` | Buy and dim `li` `display: block` (stickers stack) |
| `@media (max-width: 730px)` | `ul.smalllinks { display: block; width: auto; margin: 0 auto; }` |
| `@media (max-width: 600px)` | Static keyart; `--gutter: 10px`; `--main-pad-top: 70px`; legal 12px/20px/1px; company tile margin 20px |
| `@media (max-width: 540px)` | Top bar stacks: `.navbar-top { flex-direction: column; height: auto; padding: 0; }` links centred; header stays absolute and overlays the top 136px of the keyart (4 × 34) |
| `@media (max-width: 450px)` | `--keyart-h: 550px`; layers `background-size: auto 600px`; price line 22px/28px, 700, 3px tracking, span padding 7px top and bottom; story 23px/34px; quote 28px / 1px; citation 16px; thumbnails opacity 1; support tracking 1px; legal 10px/16px/1px with `margin-top: 60px` |
| `@media (hover: none)` | Thumbnails opacity 1 |
| `@media (pointer: coarse)` | Top-bar links `min-height: 44px` with the text vertically centred (spec) |
| `@media (prefers-reduced-motion: reduce)` | See Motion & Interaction → Reduced motion |

320px rule (spec): at 320 × 568 nothing overflows horizontally. The price line wraps inside its inline-block (`max-width: 100%`, normal white-space); stickers are at most 267px inside the 300px column; the quote breaks at its `<br>` and wraps further; the lightbox figure is 90vw; the longest story word (11 letters at 23px) fits. `overflow-x: hidden` on `html` or `body` is **not** allowed as a fix.

Touch: all targets are at least 44px tall (stickers 56px, tiles 69px, viewer controls 44px and more, nav 44px under coarse pointers); the lightbox supports horizontal swipe (≥ 50px `touchend` delta → next/prev, spec); no information depends on hover.

---

## Content & Voice

- **Tone (observed):** quiet, atmospheric, slightly mysterious; short declarative sentences; second person in the story blurb; a specific year anchors the setting.
- **Casing:** headings and labels uppercase via CSS (write them in title or sentence case in HTML); lede and paragraphs sentence case.
- **Punctuation:** em dashes for asides; no exclamation marks; no Oxford comma (observed).
- **Vocabulary:** outdoor and field words — ridge, trail, burn, logbook, survey, cabin.
- **Length:** lede ≤ 25 words; each story paragraph 45–60 words; stickers ≤ 3 words.
- **Copy in the build is original** and describes a fictional game. Do not reuse the original site's lede, blurb, press quote, outlet, price or link labels.

### Copy deck for the build

| Slot | Text |
| --- | --- |
| `<title>` | Long Ember — design.md sample build |
| Meta description | A one-page game site rebuilt from a design specification: parallax wilderness keyart, amber stickers, a screenshot viewer. |
| Skip link | Skip to the story |
| Top bar — studio | **Quiet** Hollow |
| Top bar — game (current) | Long Ember |
| Top bar — log (long / short) | Development Log / Dev Log |
| Top bar — newsletter (long / short) | Field Notes Quarterly / Newsletter |
| `h1` (visually hidden) | Long Ember — a first-person mystery in the high country |
| Price line | Out now for ~~$24~~ $17.99 (old price in `<s>`) |
| Buy sticker 1 | Desktop · small line: Win · Mac · Linux |
| Buy sticker 2 | Home Console |
| Buy sticker 3 | Handheld |
| Buy sticker 4 | Cloud Play |
| Trailer button (idle / playing / paused) | Play the trailer / Pause / Resume |
| Trailer caption 1 | Summer, 1994. |
| Trailer caption 2 | A survey crew of one. |
| Trailer caption 3 | A logbook that isn't yours. |
| Trailer caption 4 | Follow the burn line. |
| Story section title (hidden) | About the game |
| Lede | A first-person mystery set in the high country, where the only voice you hear is written in someone else's logbook. |
| Column 1 | It is the summer of 1994. You are Wren Alder, a trail surveyor sent alone into the Saddleback Range to map a ten-year-old burn scar before the backcountry reopens. Your cabin came stocked with a radio that only hisses, a crate of topo sheets and the logbook kept by the surveyor before you. |
| Column 2 | The entries stop mid-sentence in late August. As you walk the old fire line, the pages begin to match the places you find — and some describe places that are on no map at all. [See the field photos](#screens) and decide how far you are willing to follow. |
| Dim sticker 1 | Media Kit |
| Dim sticker 2 | Field Guide & FAQ |
| Screens title (hidden) | Screenshots |
| Scene titles | Lake at first light · Survey camp at dusk · The old burn line · Night trail |
| Thumb labels | Open screenshot N of 4: {scene title} |
| Press quote | Every ridge line feels / like a held breath. |
| Citation | The Trailhead Review |
| Support sticker 1 | Player Help |
| Support sticker 2 | Streaming Policy |
| Japanese link | 日本語のご案内 |
| Legal 1 | © {year} Quiet Hollow Games. Published with Lanternfish Interactive. |
| Legal 2 | Long Ember is a trademark of Quiet Hollow Games. |
| Legal 3 | Platform names belong to their respective owners. |
| Company tile 1 | Quiet / Hollow |
| Company tile 2 (accessible name) | Lanternfish Interactive |
| Viewer label | Screenshot viewer |
| Viewer counter | {n} of 4 |
| Viewer close / prev / next labels | Close viewer / Previous screenshot / Next screenshot |

All names (Long Ember, Quiet Hollow Games, Lanternfish Interactive, Wren Alder, Saddleback Range, The Trailhead Review) are fictional. No email address, phone number or street address appears on the page.

---

## Information Architecture

Original (observed):

```text
/                      homepage (this spec)
/about                 FAQ (linked from a dim sticker); an anchor on it holds the streaming policy
/media                 screens and trailers (dim sticker)
/jp/                   Japanese information (link above the legal lines)
external               studio site, newsletter, dev blog (top bar); four store pages (buy stickers);
                       publisher support library (support band)
commented out          merch store, a sister game's page (top bar)
```

Build (spec): one page; every link is an in-page anchor.

| Link | Target |
| --- | --- |
| Skip link | `#maincontain` |
| Top bar studio | `#studios` (footer) |
| Top bar game | `#top` |
| Top bar log | `#story` |
| Top bar newsletter | `#support` |
| Buy stickers | `#buy` |
| Media Kit | `#screens` |
| Field Guide & FAQ | `#support` |
| Inline link in column 2 | `#screens` |
| Support stickers | `#support` |
| Japanese link | `#top` |
| Company tiles | `#top` |

Heading outline (build): `h1` (hidden) → `h2` price line → `h3` × 4 buy stickers → `h2` About the game (hidden) → `h3` × 2 dim stickers → `h2` Screenshots (hidden) → `h3` × 2 support stickers. The press quote and footer use `figure` and `p`, not headings.

---

## Accessibility

Observed gaps on the original: no `lang`, no landmarks, no skip link, no focus styles, no reduced-motion handling, an untitled iframe, the same generic alt text on all thumbnails, rust text at 2.69:1 and a current nav item at 3.39:1. The build fixes each (spec):

- `<html lang="en">`; the Japanese link carries `lang="ja"`.
- Landmarks: `header` (with `nav aria-label="Studio"`), `main#maincontain`, `footer`. One visually hidden `h1`.
- Skip link first in tab order, visible on focus, moves focus to `main` (`tabindex="-1"`).
- Focus: `:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 4px; }` (offset −2px inside the top bar). Never `outline: none` without a replacement.
- Contrast: every text pair ≥ 4.5:1 (table in Visual Language → Color). Rust text and fills behind text use `#C8621C`; the current nav item uses `#FFE2A8`.
- Decorative art (`.keyart`, scene SVGs, icons, shield) is hidden from assistive tech; thumbnails are buttons with descriptive `aria-label`s.
- Lightbox: `role="dialog"`, `aria-modal="true"`, `aria-label`; focus moves to Close on open and returns to the thumbnail on close; the rest of the page is `inert`; Tab is trapped; Escape closes; arrow keys navigate; the counter is visible text.
- Trailer: a real `<button>` with `aria-pressed`; captions in an `aria-live="polite"` region; pause available at any time; auto-pauses when the tab is hidden.
- Old price: screen-reader text "was" / "now" around the struck price.
- Motion: reduced motion disables parallax, zoom and pan.
- Target size: stickers 56px tall, tiles 69px, viewer controls 44px and more, nav 44px under coarse pointers.
- Text resize: at 200% zoom the column reflows (widths are max-widths or percentages; the fixed 325px lists and story columns collapse at ≤ 880 / 730).

---

## Build Specification

### Files

- `showcase/html/firewatchgame/index.html` — links `../../css/firewatchgame/style.css` and `../../js/firewatchgame/script.js` (two levels up, exactly).
- `showcase/css/firewatchgame/style.css` — tokens first, then reset/base, layout, keyart, components, sections, lightbox, trailer, `@keyframes`, media queries in the order of the Responsive table, reduced motion last.
- `showcase/js/firewatchgame/script.js` — one IIFE, no build step, no imports, no external libraries.

### Head

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Long Ember — design.md sample build</title>
  <meta name="description" content="A one-page game site rebuilt from a design specification: parallax wilderness keyart, amber stickers, a screenshot viewer.">
  <meta name="theme-color" content="#210002">
  <link rel="icon" href="data:image/svg+xml,…(see Substitution plan)…">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;700&family=Montserrat:wght@300;500;700&family=Noto+Sans+JP:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/firewatchgame/style.css">
</head>
```

Base CSS (after the token block and its overrides):

```css
*, *::before, *::after { box-sizing: border-box; }
html { font-size: var(--fs-root); font-weight: 300; text-align: center; background: var(--bg-base); color: var(--text-primary);
       font-family: var(--font-body); -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
body { margin: 0; line-height: 1; }
h1, h2, h3, h4, h5, p, ul, figure, blockquote { margin: 0; padding: 0; font-size: inherit; font-weight: inherit; }
h1, h2, h3, h4 { text-transform: uppercase; }
ul { list-style: none; }
a, a:link, a:visited { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; }
p a { color: var(--link); transition: color var(--t-link) var(--ease); }
p a:hover, p a:focus-visible { color: var(--link-hover); }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 4px; }
::selection { background: var(--amber); color: var(--plum); }
.u-visually-hidden { position: absolute !important; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
```

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at least one `<section>` or `<main>`; at least 3 colors in the CSS; at least one `@media` query; at least one font reference; `node --check` passes; HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error` outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton with every copy-deck string, the four scene SVGs, the trailer poster, the four icons and the lantern glyph in place.
2. In `style.css`, paste the Design Tokens `:root` block, then the breakpoint `:root` overrides from its comment, then the base CSS above.
3. Top bar: flex row, studio left, current item colours, long/short labels.
4. Keyart: both containers, layer 0 gradient + sun, the shared layer rules, the no-JS gradient fallback, and the `#parallax` / `#nonparallax` gate.
5. `#maincontain` / `#main` column, then each section's box model from the Page Blueprint (desktop values).
6. Components: sticker (primary, price line, small, dim), strike, thumbnails, press quote, support band with the shield data URI, Japanese link, legal lines, company tiles — every state in its table.
7. Trailer and lightbox CSS, including the two `@keyframes`.
8. Media queries in the order of the Responsive table, then `(hover: none)`, `(pointer: coarse)` and reduced motion last.
9. JS boot: `.js` class, reduced-motion and touch flags, `buildKeyart()` with the exact generator and table.
10. JS: `castParallax()` with rAF batching, activation checks and resize handling.
11. JS: lightbox (zoom open/close, keyboard, focus trap, inert, swipe), then the mock trailer state machine, then year and nav.
12. Check every Acceptance Criteria item at 1440×900, 768×1024, 375×812 and 320×568; run `node --check` on the JS.

### Do not

- Do not copy text, logos, images, video, fonts or code from the original site; do not reuse its lede, story text, press quote, outlet name, price or link labels.
- Do not add a visible game-title wordmark or giant `h1` over the keyart (the cheap build did); the `h1` is visually hidden and the art carries no text.
- Do not paste real store, publisher or support URLs (the cheap build linked a real support library and the original FAQ); every link is an in-page anchor.
- Do not embed a YouTube or Vimeo iframe, or any `<video>`; the trailer is the CSS/SVG mock.
- Do not hotlink or recreate the original parallax PNGs, the key art, the shield or the company logos; use the generator and SVGs in this file.
- Do not set the body in Jost; Jost is for the top bar only. Body, stickers, quote and legal lines are Montserrat.
- Do not replace `#FFAF00` with a different orange or gold, and do not use `#EC8200` anywhere but inline links.
- Do not use `#973700` for any text or behind any text; use `#C8621C` (it stays only on the strike line and the shield body).
- Do not round any corner or add drop shadows to stickers, thumbnails or tiles; the sticker ends are V-cut, not rounded.
- Do not add entrance animations, scroll reveals, smooth scrolling or an animated scrim; the only scroll motion is the layer parallax.
- Do not drive the parallax with `background-position` or `top`; use `translate3d` on fixed layers with the exact speeds `2, 5, 11, 16, 26, 36, 49, 69, 100`.
- Do not run the parallax at ≤ 600px, on touch devices or with reduced motion.
- Do not left-align the page; everything is centred except the story paragraphs, sticker text next to icons and the lightbox caption bar.
- Do not widen the column beyond 900px or the story beyond 700px.
- Do not load jQuery, Magnific Popup or any other library.

---

## Acceptance Criteria

### Visual

- [ ] At 1440×900, `html` background computes to `rgb(33, 0, 2)` (`#210002`) and body text to `rgb(255, 175, 0)` (`#FFAF00`).
- [ ] At 1440×900 before scrolling, the first 1000px show a warm sky with a sun disc, four receding orange ridges and four darkening fir treelines; the lowest band is plum and meets the content with no visible seam.
- [ ] The top bar is 34px tall and plum, with Jost 300 14px uppercase amber links; the current item has a `#A34300` background with `#FFE2A8` text.
- [ ] The price line computes to Montserrat 300, 34px, letter-spacing 10px, uppercase, amber, with no fill, and the old price shows a rust line rotated about −4°.
- [ ] Buy stickers have an amber fill, plum Montserrat 700 18px uppercase labels with 3px tracking, a 17px icon, a V-cut at both ends and square corners; two 325px lists sit side by side at 1440.
- [ ] `#main` content is 840px wide at 1440 (max-width 900px with 30px padding) and centred.
- [ ] The trailer box is 16:9 (padding-bottom 56.1%) with the poster art and a centred amber "Play the trailer" sticker.
- [ ] The lede computes to Montserrat 700 30px / 45px; the two story paragraphs are 325px wide with a 50px gap, 300 20px / 32px, left-aligned.
- [ ] Dim stickers have a `#C8621C` fill and plum labels.
- [ ] Four thumbnails form a 2×2 grid at 47% width with a 5.5% gutter and rest at opacity 0.85.
- [ ] The press quote computes to 38px, 300, letter-spacing 3px, uppercase, line-height ≈ 51.3px; the citation to 18px 700, 4px tracking, `#C8621C`.
- [ ] The support stickers flank a 68px-tall shield emblem.
- [ ] The Japanese link renders in Noto Sans JP 700 26px with 4px tracking; legal lines are 15px / 26px / 500 / 2px uppercase `#C8621C`.
- [ ] Company tiles measure 125×69 and 62×69 with a 2px plum inset keyline and a `#C8621C` fill.
- [ ] No element has a non-zero `border-radius`.

### Behavior

- [ ] At 1440 wide, scrolling 500px gives layer 8 `translate3d(0px, -500px, 0px)`, layer 4 `-130px` and layer 0 `-10px`.
- [ ] Each layer 1–8 has a `data:image/svg+xml` background generated at runtime, and the tile repeats horizontally without a visible seam at 1920px.
- [ ] Hovering a primary sticker turns its fill white within 150ms; hovering a dim sticker turns it amber.
- [ ] Hovering the inline story link changes it from `#EC8200` to `#FFFFFF`.
- [ ] Clicking a thumbnail fades in a `#0B0B0B` backdrop at 0.8 and zooms the scene from the thumbnail into the centre in about 300ms; the counter reads "N of 4".
- [ ] In the viewer, ArrowRight/ArrowLeft and the arrow buttons cycle through all four scenes with wrap-around; Escape, the close button and a backdrop click close it, and focus returns to the right thumbnail.
- [ ] Clicking "Play the trailer" pans the poster, shows four captions six seconds apart, fills the progress bar over 24 seconds and returns to idle; Pause and Resume work.
- [ ] `#year` shows the current year.
- [ ] With JavaScript disabled, the static keyart gradient shows, all text is visible and no layout breaks.

### Responsive

- [ ] At 768×1024, the top bar shows the short labels, the story is one column and thumbnails are full width; the parallax still runs.
- [ ] At 600px wide and below, `#parallax` is hidden, `#nonparallax` shows the same layered art without moving, and `#main` has 10px side padding and 70px top padding.
- [ ] At 375×812, the keyart is 550px tall, the price line is 22px / 700 / 3px tracking, the quote is 28px and the stickers are stacked and centred.
- [ ] At 320×568, `document.documentElement.scrollWidth` equals 320 with the viewer closed and open.
- [ ] At 540px wide or less, the top-bar links stack vertically.
- [ ] On a touch device (`hover: none`, `pointer: coarse`), there is no parallax, thumbnails are fully opaque and a horizontal swipe in the viewer changes the image.

### Accessibility

- [ ] `<html lang="en">` is set, the page has `header`, `main` and `footer` landmarks and exactly one `h1`.
- [ ] Tabbing from the top first reaches the visible "Skip to the story" link; activating it moves focus to `main`.
- [ ] Every focusable control shows a 2px `#FFFFFF` outline on `:focus-visible`.
- [ ] No text pair is below 4.5:1 (no `#973700` text; the current nav item uses `#FFE2A8` on `#A34300`).
- [ ] With the viewer open, Tab never leaves the dialog and the content behind it is `inert`.
- [ ] With `prefers-reduced-motion: reduce`, the parallax, viewer zoom and trailer pan do not run, and all content still works.
- [ ] Thumbnail buttons have distinct accessible names naming each scene; the keyart and icons are hidden from assistive tech.
- [ ] Trailer captions are announced through a polite live region and the play button exposes `aria-pressed`.

---

## Sources

- Homepage — https://firewatchgame.com/ (via the v1 dump; no network access while writing v2)
- Rendered DOM — `tools/tmp/firewatchgame/playwright/homepage.html`
- Static bootstrap HTML — `tools/tmp/firewatchgame/html/asset_59__e25e9ad9`
- Page stylesheet — `tools/tmp/firewatchgame/playwright/css/firewatchlaunch__5d215837.css`
- Top-bar stylesheet — `tools/tmp/firewatchgame/playwright/css/camponav__4b32a046.css`
- Lightbox stylesheet — `tools/tmp/firewatchgame/playwright/css/magnific-popup__4327f25c.css`
- Computed styles — `tools/tmp/firewatchgame/playwright/computed-styles.json`
- Parallax script — `tools/tmp/firewatchgame/playwright/js/firewizard__b357365b.js`
- Lightbox script — `tools/tmp/firewatchgame/playwright/js/magnific__9262e628.js`
- jQuery — `tools/tmp/firewatchgame/playwright/js/jquery-1.12.0.min__a62322c1.js`
- Images — `tools/tmp/firewatchgame/playwright/images/` (parallax0–8, keyart-mobile, thumbnails, icons, shield, notches, logos)
- Typekit kit — https://use.typekit.net/nsv4yzv.js
- Hoefler Cloud Typography CSS — https://cloud.typography.com/7635874/6351012/css/fonts.css
- Repository files used for v2: `websites/firewatchgame/design.md` (v1), `template/design.md`, `tests/run-tests.js`, `showcase/html/firewatchgame/index.html`, `showcase/css/firewatchgame/style.css`, `showcase/js/firewatchgame/script.js` (cheap build, read only to find ambiguities). No repo-root screenshot belongs to this site.

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: template v2 structure; full token block; Google Fonts substitutes (Montserrat / Jost / Noto Sans JP); page blueprint and DOM skeleton; component state tables; deterministic SVG keyart generator for the nine parallax layers with the observed speeds; vanilla lightbox replacing Magnific Popup with the observed 300ms ease-in-out zoom; mock trailer replacing the YouTube embed; original copy deck for a fictional game; contrast recomputed (amber on plum is 10.68:1, not ≈13.5:1; rust on plum is 2.69:1, not ≈1.6:1) with `#C8621C` and `#FFE2A8` fixes; noted that the original's scrim never animates; build "Do not" list from cheap-build drift (visible hero wordmark, pasted original quote and price, real support links, Jost as the body face).
- 2026-06-20 — Initial draft by opencode.
