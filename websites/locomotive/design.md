# Locomotive — design.md

> A structured design specification of **https://locomotive.ca/en**, written so a
> human or agent can reconstruct its look-and-feel without seeing the
> original site, and so a small coding model can build a faithful
> sample page from this file alone.
>
> **Status:** Draft · **Spec version:** v2 · **Last updated:** 2026-12-18 · **Author:** design.md-gen v2
> **Source dump:** `tools/tmp/locomotive/` (gitignored; canonical capture under `playwright/`)
> **Build target:** `showcase/html/locomotive/index.html`, `showcase/css/locomotive/style.css`, `showcase/js/locomotive/script.js`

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

locomotive.ca/en is the homepage of Locomotive, a Montréal digital design agency, built as an editorial, animation-dense single page: black type on pure white, enormous light display type, hairline 1–2px rules instead of boxes, zero radius, zero shadow, and a full-bleed hero video whose headline sits on top through `mix-blend-mode: difference`. Below the hero the page is a choreographed sequence of typographic blocks — a scattered three-part statement beside a slowly spinning 3D ring, a list of featured projects set at `7.6389vw` with a thumbnail that opens between the words on hover, an agency statement at 70px beside a 3D team character, a counted index of ruled link lists (title plus `(13)`) and two shop tiles, and a footer whose address block is again set at 70px. Link text letter-shuffles on hover, the header hides on scroll down and inverts over the hero, and emoji are used as typographic punctuation. It is server-rendered (Twig / Craft-style templates) with a custom `data-module-*` controller system, Lenis smooth scroll, GSAP, Three.js and Barba.js.

**Category:** Marketing (agency portfolio)
**Primary surface observed:** Homepage (`/en`) only, from the Playwright-rendered DOM (`playwright/homepage.html`) and the minified stylesheet `css/main__29fe7204.css`; no screenshot of the original exists in the repository.
**Tone:** confident, technical, editorial, with playful emoji accents.
**Framework detected (if any):** None (server-rendered templates; `data-template="home"` and `data-theme="default"` on `<html>`); custom module system in `app__212dabc9.js`; Lenis 1.1.9 / Locomotive Scroll v5, GSAP, Three.js, Barba.js bundled.

### Signature traits (must survive any rebuild)

1. Two colors only on the homepage: `#000000` type and rules on `#FFFFFF`. Accent blue `#312DFB` appears only as the mobile-menu background; red `#DA382E` belongs to other page themes; on the homepage build it appears only inside the stand-in imagery (hero field, thumbnails, 3D figures) and the favicon.
2. Two typefaces, each in ONE weight: a light display grotesk for every heading, list title, statement and address (substitute Hanken Grotesk 300), and a neutral grotesk 400 for all UI and body text (substitute Inter Tight 400). No bold, no italic anywhere.
3. Huge type scale jumps: 15px UI text, 26px "medium" text, 70px H1 statements, `7.6389vw` (110px at 1440px) featured titles. Tracking `normal` everywhere, display line-height 1.1, featured titles line-height 1.
4. Hairline rules as the only structure: `--border-size` 2px at ≥ 1025px and 1px below, used as `border-top` on buttons and list rows, `border-bottom` on footer menu titles. `border-radius: 0` and `box-shadow: none` on every element of the build.
5. Underlines as the hover language: links gain `text-decoration: underline` with `text-decoration-thickness: var(--border-size)` and `text-underline-offset: .1em`; on H1-size links the underline turns `dashed` on hover.
6. Letter-shuffle hover on `[data-hover-shuffle]` links: four random permutations of the label's characters in 250ms, then the label settles back.
7. Full-bleed hero, height `min(100 × --vh, 80vw)`, headline bottom-left at 70px, white with `mix-blend-mode: difference`; its background is `position: fixed`, clipped by the hero's `clip-path`, parallaxes up by 25vh and darkens to 75% black as the hero scrolls out.
8. Fixed header (60px, 12-column grid) that hides on scroll down, returns on scroll up and uses `mix-blend-mode: difference` while over the hero.
9. Featured-work rows: centered `7.6389vw` titles split in two spans, 2px top rule per row, a thumbnail that opens between the two spans on hover (enter 0.45s / leave 0.2s, `cubic-bezier(0.23, 1, 0.32, 1)`), and a CTA row whose flanking emoji flash on a 2s `steps` loop.
10. Emoji used as typographic punctuation in headings and the footer (decorative, `aria-hidden`).

### What the sample build is (and is not)

- It IS a single static page (`index.html` + `style.css` + `script.js`) that reproduces the homepage's layout, type system, rules, hover shuffle, header behavior, hero parallax, featured-row hover, newsletter panel and two small Three.js scenes (ring and team figure) with static fallbacks.
- It IS NOT a copy: all copy is original (see Copy deck), project and person names are fictional, and no original asset (video, poster, GLB, font file, logo SVG, product photo) is hotlinked or copied.
- It does NOT include: Barba page transitions, the cookie-consent library, reCAPTCHA, analytics, the video modal (never triggered on the homepage), Lenis smooth scroll (the build uses native scroll; see Behavior & State), or the per-page themes `dark`, `primary`, `secondary`, `lisa`.
- The studio name appears only as the plain-text wordmark `Locomotive®` set in the display font. The preloader's original inline SVG logo MUST NOT be traced or recreated.
- Contradictions in v1 resolved here: header height is `4rem` = 60px at the 15px root (v1 also wrote "≈ 64px"); the team canvas box is portrait 3:4 (`padding-bottom: 133.33%`; v1 also called it 4:3); the display face is treated as a light grotesk because its observed fallback chain ends in `sans-serif` (v1 also called it a "custom serif/display"); measured contrast ratios replace v1's estimates.

---

## Visual Language

### Color

The original defines colors as custom properties on `:root` and swaps them per `html[data-theme="…"]`. The homepage runs `data-theme="default"` (light). The build implements the default theme only.

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Ink: all text, rules, icons | `--color` → `--color-ink` | `#000000` | Observed. True black. |
| Paper: page and section background | `--color-bg` → `--color-paper` | `#FFFFFF` | Observed. Pure white; `theme_color` and `background_color` in the web manifest are also `#FFFFFF`. |
| Mobile-menu background | `--menu-color-bg` → `--color-blue` | `#312DFB` | Observed (default theme value of `--menu-color-bg`). |
| Mobile-menu text | `--menu-color` → `--color-paper` | `#FFFFFF` | Observed (inverts against the menu background). |
| Brand red (other themes) | `--color-red` | `#DA382E` | Observed as `primary` theme background and `dark` theme menu background. Build: defined as a token, used only in the favicon dot, the hero stand-in field (blob B), thumbnail recipe 2 and team-figure variants (spec); never as a text, rule or UI color. |
| Preloader background | `--color-ink` | `#000000` | Observed. |
| Preloader wordmark | `--color-paper` | `#FFFFFF` | Observed (white logo on black). |
| Scrollbar thumb | `--color-scrim` | `rgba(0, 0, 0, 0.5)` | Observed (`#000` at opacity .5). Also disabled-button text. |
| Invalid field rule and message | `--color-invalid` | `#DC143C` | Observed as the CSS named color `crimson` (= `#DC143C`). |
| Meta text, placeholders (spec) | `--color-muted` | `#6B6B6B` | (spec) The original has no grey text token; the build needs one for list meta and the newsletter placeholder. 5.33:1 on white. |
| Hero stand-in base (spec) | `--color-hero-base` | `#111111` | (spec) Base of the canvas that replaces the hero video. |
| Hero stand-in field A (spec) | `--color-hero-a` | `#312DFB` | (spec) Reuses the observed blue. |
| Hero stand-in field B (spec) | `--color-hero-b` | `#DA382E` | (spec) Reuses the observed red. |
| Hero stand-in field C (spec) | `--color-hero-c` | `#E8E4DC` | (spec) Warm light field so the difference-blended headline visibly inverts. |
| Newsletter panel gradient | `--color-paper` | `linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 50%)` | Observed (default theme). |
| Hero veil | `--color-ink` | `#000000` at `opacity: calc(var(--mapped-progress) * .75)` | Observed. |
| Featured thumbnail outline | `--color-bg` | `4px solid #FFFFFF` | Observed. |
| Selection | `::selection` | `color: #FFFFFF; background: #000000` | Observed as an ink/paper swap. |

Usage rules:

- Every text color in the build is `var(--color)` except: hero content (`#FFFFFF` with difference blend), the preloader (`#FFFFFF`), the mobile menu (`var(--menu-color)`), meta and placeholder text (`var(--color-muted)`), and invalid messages (`var(--color-invalid)`).
- Backgrounds: `var(--color-bg)` on `body`, `main > section`, `.c-header_bg`, `.c-footer`. Only the hero, preloader and mobile menu differ.
- No other hex value may appear in `style.css` outside the `:root` block, except the data-URI favicon in `<head>`.

### Typography

| Role | Family | Weight | Size | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display huge (`.c-heading.-huge`, featured titles) | `var(--font-display)` (Hanken Grotesk) | 300 | `var(--fs-huge)` = `7.6388888889vw` (110px at 1440, 58.7px at 768); 40px at ≤ 699px | 1 | normal (0) |
| Display H1 (`.c-heading.-h1`: hero, about statement, extras title, footer address, newsletter input) | `var(--font-display)` | 300 | `var(--fs-h1)` = 70px (`4.6667rem`) ≥ 1025px; 50px (`3.3333rem`) 700–1024px; 36px (`2.4rem`) ≤ 699px | 1.1 | normal |
| H2 (`.c-heading.-h2`, featured section label) | `var(--font-display)` | 300 | 26px (`1.7333rem`) | 1.1 | normal |
| H3 | `var(--font-display)` | 300 | 22px (`1.4667rem`) | 1.1 | normal |
| H4 | `var(--font-display)` | 300 | 20px (`1.3333rem`) | 1.1 | normal |
| H5 | `var(--font-display)` | 300 | 18px (`1.2rem`) | 1.1 | normal |
| H6 | `var(--font-display)` | 300 | 16px (`1.0667rem`) | 1.1 | normal |
| Mobile-menu links (`.c-menu_nav_link`) | `var(--font-display)` | 300 | `min(12vw, 4.6667rem)` = 45px at 375, 70px at 768 | 1.4 | normal |
| Mobile-menu location line (`.c-menu_location`) | `var(--font-display)` | 300 | `8vw` = 30px at 375, 61.4px at 768 | 1 | normal |
| Medium text (`.o-text.-medium`: buttons, summary, list rows, shop tiles, footer menus, caption) | `var(--font-sans)` (Inter Tight) | 400 | `var(--fs-medium)` = 26px ≥ 1025px; 24px (`1.6rem`) 700–1024px; 18px ≤ 699px | 1.2 | normal |
| Body / UI default (header links, labels, copyright, small print) | `var(--font-sans)` | 400 | 15px root (17px ≥ 1600, 19px ≥ 2000, 21px ≥ 2400) | 1.3 | normal |
| Section-overline title (`.c-section-overline_title`) | `var(--font-sans)` | 400 | 15px | 1.3 | normal |
| Button icon (`[data-icon]::after`) | inherits | 400 | 75% of the button text (19.5px at 26px) | inherit | normal |
| Featured CTA flash glyphs | inherits | 300 | 50% of the title (55px at 1440) | 1 | normal |

Observed facts carried over:

- The original ships exactly two self-hosted families, each a single static weight: `PPLocomotiveNew-Light` (display) and `HelveticaNowDisplay-Regular` (UI/body), both `font-display: swap`, woff2 + woff, Latin only. No monospace, no italic, no bold.
- All `rem` values are computed against a 15px root (`--font-size: 15px` for 1200–1599px; 17/19/21px from 1600/2000/2400px). The build sets `html { font-size: 15px }` below 1600px (spec for < 1200px, where v1 records no override).
- Underlines are hand-styled: `text-decoration-thickness: var(--border-size); text-underline-offset: .1em;`. On `.c-heading.-huge a` and `.c-heading.-h1 a`, hover/focus switches `text-decoration-style: dashed`.
- The original declares `font-weight: 400` for both families; the display file itself is a Light cut, which is why the build uses weight 300 of the display substitute and 400 of the UI substitute.
- Hero H1 renders on two lines: the wordmark line and the tagline line, each a block `span`.

#### Font sourcing for the build

| Original | Substitute (Google Fonts) | Why |
| --- | --- | --- |
| PPLocomotiveNew Light (display, 300-class) | **Hanken Grotesk 300** | Light grotesk with open apertures, a large x-height and slightly squarish rounds; at 70–110px its light stems keep the airy, thin-on-white look of the original light cut. Single weight, as in the original. |
| HelveticaNowDisplay Regular (UI/body) | **Inter Tight 400** | Neo-grotesk with Helvetica-like proportions and the tight default spacing of a "Display" cut; reads cleanly at 15px and 26px. |

Exact link (MUST be used verbatim in `<head>`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300&family=Inter+Tight:wght@400&display=swap" rel="stylesheet">
```

Fallback stacks (in tokens): `--font-display: "Hanken Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;` and `--font-sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;`. The original family names MUST NOT appear in any stack (the build cannot load them). `font-synthesis: none` on `html` so no fake bold or italic is ever drawn.

Resolved sizes (px) at the three reference widths (root 15px):

| Token | 375px | 768px | 1440px |
| --- | --- | --- | --- |
| `--fs-huge` | 40 | 58.67 | 110 |
| `--fs-h1` | 36 | 50 | 70 |
| `--fs-h2` | 26 | 26 | 26 |
| `--fs-medium` | 18 | 24 | 26 |
| `--fs-body` | 15 | 15 | 15 |
| `--fs-menu` | 45 | 70 | 70 (menu hidden ≥ 1025) |
| `--fs-location` | 30 | 61.44 | 115.2 (menu hidden ≥ 1025) |

### Spacing & radius

Spacing is fluid. The original clamps each step between a mobile value and a desktop value, with the fluid middle term `value / 14.4 × 1vw` (so the desktop value is reached at 1440px). With a 15px root, `0.0666666667rem` = 1px.

| Token (build) | Original | Formula | 375px | 768px | 1440px |
| --- | --- | --- | --- | --- | --- |
| `--space-micro` | `--spacing-micro` 8 / 14 | `clamp(8px, 0.9722vw, 14px)` | 8 | 8 | 14 |
| `--space-tiny` | `--spacing-tiny` 20 / 20 | `20px` | 20 | 20 | 20 |
| `--space-small` | `--spacing-small` 30 / 30 | `30px` | 30 | 30 | 30 |
| `--space-medium` | `--spacing-medium` 40 / 40 | `40px` | 40 | 40 | 40 |
| `--space-large` | `--spacing-large` 52 / 80 | `clamp(52px, 5.5556vw, 80px)` | 52 | 52 | 80 |
| `--space-big` | `--spacing-big` 80 / 150 | `clamp(80px, 10.4167vw, 150px)` | 80 | 80 | 150 |
| `--space-huge` | `--spacing-huge` 100 / 200 | `clamp(100px, 13.8889vw, 200px)` | 100 | 106.67 | 200 |
| `--space-enormous` | `--spacing-enormous` 140 / 250 | `clamp(140px, 17.3611vw, 250px)` | 140 | 140 | 250 |

The build writes the clamp bounds in px (spec) rather than the original's `calc(0.0666rem * n)` so the values do not move when the root grows to 17px+ at ≥ 1600px; this is a deliberate simplification.

Fixed spacing values observed:

| Where | Value |
| --- | --- |
| Page gutter `--grid-margin` | 40px (`2.6667rem`) ≥ 1025px; 20px (`1.3333rem`) ≤ 1024px |
| Column gap `--grid-gutter` | 20px; 10px ≤ 699px |
| Header height `--header-height` | `4rem` = 60px |
| Header internal column gap | `1.3333rem` = 20px |
| Summary block padding | `var(--space-big) 0` (150px at 1440) |
| About block top margin | `var(--space-small)` = 30px |
| Extras block margin | `var(--space-big) 0` (150px at 1440) |
| Footer | `margin-top: 160px; padding: 0 var(--grid-margin) 20px;` |
| Featured row padding | `1.3333rem 0` = 20px; `0.6667rem 0` = 10px at 700–1024px |
| List row padding | `7px 0` |
| Section-overline inner | `padding-top: 7px; padding-bottom: 2.6667rem` (40px) |
| Button padding | `10px 0`, `min-width: 200px` |
| Menu footer top margin | `5.3333rem` = 80px |
| Newsletter form top padding | `5.3333rem` = 80px; panel bottom padding `16.6667rem` = 250px |

**Radius:** `0` on every element of the build (observed for all of the site's own components). The only rounded thing is the scrollbar thumb, `border-radius: 10px` (observed).

**Borders:** `--border-size: 1px` below 1025px, `2px` from 1025px (observed). `--border: solid var(--border-size) var(--color)`.

**Shadows:** none (observed). `box-shadow` MUST NOT appear in the build.

### Iconography

- **Style:** no icon library, no icon font, no SVG icons. UI "icons" are Unicode glyphs set as text (observed): `→` (internal CTA), `↗` (external link), `×` (close), `↓` (newsletter toggle).
- **Button icon:** `.c-button[data-icon]::after { content: attr(data-icon); margin-left: .5em; font-size: 75%; }` (observed).
- **List icon:** `.c-list_item a::after { content: attr(data-icon); font-size: .8em; position: absolute; right: 0; top: .0667rem; margin-top: .2667rem; opacity: 0; }`, fading to `opacity: 1` on hover (observed).
- **External featured row:** `::after { content: "↗"; position: absolute; top: 7px; right: 0; opacity: 0; }` → `opacity: 1` on hover/focus (observed).
- **Emoji as punctuation:** observed before and after headings, in the header's centre cell, in the about statement and footer address, and as the animated flanking glyphs of the featured CTA row (`🔺` / `🕳`). The build keeps the device; every emoji MUST sit inside `<span aria-hidden="true">` so screen readers skip it. The exact emoji per location are in the Copy deck (spec choices except the CTA flash pair, which is observed).
- **Default size:** glyphs inherit the surrounding text size; there is no icon size token.
- **Logo:** plain-text wordmark `Locomotive®` (spec). The `®` is a `<sup>`-free inline glyph at the same size (observed in the header as a text node after the inner span).

---

## Design Tokens

All values below MUST be declared once in `:root` at the top of `style.css`. Every other rule refers to these names; raw values elsewhere are a defect (exceptions: `0`, `100%`, `1fr`, `auto`, and the per-component numbers this spec writes inline, such as `7px` list padding).

```css
:root {
  /* Color — observed */
  --color-ink: #000000;
  --color-paper: #FFFFFF;
  --color-blue: #312DFB;
  --color-red: #DA382E;
  --color-invalid: #DC143C;            /* CSS "crimson" */
  --color-scrim: rgba(0, 0, 0, 0.5);
  /* Color — spec */
  --color-muted: #6B6B6B;
  --color-hero-base: #111111;
  --color-hero-a: #312DFB;
  --color-hero-b: #DA382E;
  --color-hero-c: #E8E4DC;
  --color-skin: #D69E78;               /* team fallback head */
  /* Theme roles (default theme) */
  --color: var(--color-ink);
  --color-bg: var(--color-paper);
  --menu-color: var(--color-paper);
  --menu-color-bg: var(--color-blue);

  /* Fonts */
  --font-display: "Hanken Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --fw-display: 300;
  --fw-sans: 400;

  /* Type sizes (root = 15px) */
  --fs-body: 1rem;                       /* 15px */
  --fs-huge: 7.6388888889vw;             /* 110px @1440 */
  --fs-h1: 4.6666666667rem;              /* 70px */
  --fs-h2: 1.7333333333rem;              /* 26px */
  --fs-h3: 1.4666666667rem;              /* 22px */
  --fs-h4: 1.3333333333rem;              /* 20px */
  --fs-h5: 1.2rem;                       /* 18px */
  --fs-h6: 1.0666666667rem;              /* 16px */
  --fs-medium: 1.7333333333rem;          /* 26px */
  --fs-menu: min(12vw, 4.6666666667rem); /* ≤ 70px */
  --fs-location: 8vw;
  --lh-huge: 1;
  --lh-display: 1.1;
  --lh-medium: 1.2;
  --lh-body: 1.3;
  --lh-menu: 1.4;
  --underline-offset: .1em;

  /* Space */
  --space-micro: clamp(8px, 0.9722222222vw, 14px);
  --space-tiny: 20px;
  --space-small: 30px;
  --space-medium: 40px;
  --space-large: clamp(52px, 5.5555555556vw, 80px);
  --space-big: clamp(80px, 10.4166666667vw, 150px);
  --space-huge: clamp(100px, 13.8888888889vw, 200px);
  --space-enormous: clamp(140px, 17.3611111111vw, 250px);
  --space-row: 7px;                      /* list + overline rhythm */
  --space-footer: 160px;

  /* Grid */
  --grid-columns: 12;
  --grid-margin: 2.6666666667rem;        /* 40px */
  --grid-gutter: 20px;
  --col: calc((100vw - var(--grid-margin) * 2 - var(--grid-gutter) * (var(--grid-columns) - 1)) / var(--grid-columns));
  --header-height: 4rem;                 /* 60px */
  --header-gap: 1.3333333333rem;         /* 20px */

  /* Rules, radius, shadow */
  --border-size: 1px;                    /* 2px from 1025px */
  --border: solid var(--border-size) var(--color);
  --radius: 0;
  --radius-thumb: 10px;
  --shadow: none;
  --focus-ring: 2px solid currentColor;  /* spec */
  --focus-offset: 5px;

  /* Hero */
  --vh: 1vh;                             /* JS writes innerHeight / 100 in px */
  --home-hero-height: min(calc(var(--vh) * 100), 80vw);
  --progress: 0;                         /* JS writes 0..1 on #hero */

  /* Motion */
  --ease-out: cubic-bezier(0.215, 0.61, 0.355, 1);     /* GSAP power2.out port */
  --ease-expo: cubic-bezier(0.23, 1, 0.32, 1);         /* power3/expo-like */
  --ease-ring: cubic-bezier(0.4, 0, 1, 1);
  --dur-micro: 150ms;
  --dur-header: 200ms;
  --dur-bg: 300ms;
  --dur-panel: 300ms;
  --dur-enter: 450ms;
  --dur-leave: 200ms;
  --dur-scrim: 600ms;
  --dur-preloader: 900ms;
  --dur-shuffle: 250ms;
  --dur-flash: 2s;
  --preloader-hold: 1200ms;

  /* Z-index */
  --z-hero-bg: -1;
  --z-newsletter: 1;
  --z-hero-content: 10;
  --z-header-bg: 740;
  --z-menu: 750;
  --z-header: 800;
  --z-scrollbar: 850;                    /* spec */
  --z-toast: 900;                        /* spec */
  --z-preloader: 9999;
  --z-skip: 10000;                       /* spec */
}

/* Breakpoint overrides (observed values) */
@media (max-width: 699px) {
  :root {
    --grid-columns: 4;
    --grid-gutter: 10px;
    --grid-margin: 1.3333333333rem;      /* 20px */
    --fs-h1: 2.4rem;                     /* 36px */
    --fs-medium: 18px;
    --fs-huge: 40px;
  }
}
@media (min-width: 700px) and (max-width: 1024px) {
  :root {
    --grid-columns: 8;
    --grid-margin: 1.3333333333rem;      /* 20px */
    --fs-h1: 3.3333333333rem;            /* 50px */
    --fs-medium: 1.6rem;                 /* 24px */
  }
}
@media (min-width: 1025px) {
  :root { --border-size: 2px; }
}
html { font-size: 15px; }
@media (min-width: 1600px) { html { font-size: 17px; } }
@media (min-width: 2000px) { html { font-size: 19px; } }
@media (min-width: 2400px) { html { font-size: 21px; } }
```

Notes:

- `--grid-margin` on mobile is not re-declared in the original and therefore stays at the tablet value 20px; the build declares it explicitly (same value).
- `--col` is one column width; `span(n)` = `calc(var(--col) * n + var(--grid-gutter) * (n - 1))`. At 1440px: `--col` = 95px, 2 columns = 210px, 3 = 325px, 4 = 440px, 6 = 670px.
- `--vh` exists because mobile browsers change `innerHeight` with the URL bar. The original rendered `--vh: 9px` at a 900px-tall viewport.

---

## Layout & Grid

- **Max content width:** none. Everything is fluid against `100vw`; there is no centered max-width wrapper.
- **Container (`.o-container`):** `padding-inline: var(--grid-margin);` width 100%.
- **Grid (`.o-grid`):** `display: grid; grid-template-columns: repeat(var(--grid-columns), 1fr); column-gap: var(--grid-gutter); row-gap: 20px;` — 12 columns ≥ 1025px, 8 columns 700–1024px, 4 columns ≤ 699px.
- **Placement:** by `grid-column: start / end` per breakpoint (the original's `.u-gc-X/Y@from-medium` utilities). The build may write placements directly on the section's own classes instead of utilities; the values in the table below are binding.
- **Vertical rhythm:** spacing tokens only. Sections butt against each other with the margins/paddings given; no section has a background other than `var(--color-bg)` except the hero.

Section placement table (grid lines; `1 / -1` = full width inside the container):

| Element | ≥ 1025px (12 cols) | 700–1024px (8 cols) | ≤ 699px (4 cols) |
| --- | --- | --- | --- |
| Header logo | 1 / 3 | 1 / 3 | 1 / 3 |
| Header centre glyph | 5 / 7, centered | 4 / 6, centered | hidden |
| Header nav | 7 / 11 | hidden | hidden |
| Header CTA | 11 / 13, right | 5 / 7, right (spec) | hidden |
| Menu toggler | hidden | 7 / 9, right | 3 / 5, right |
| Hero H1 | 1 / 11 (spec) | 1 / -1 | 1 / -1 |
| Summary inner block | columns 5–8 (4-col width, centered) | columns 3–6 | 1 / -1 |
| Summary label | 11 / 13 (absolute, right) | 7 / 9 | 1 / -1 (static, first) |
| Featured H2 | 1 / -1 | 1 / -1 | 1 / -1 |
| Featured rows | 1 / -1 | 1 / -1 | 1 / -1 |
| About statement | 1 / 12 (spec) | 1 / -1 | 1 / -1 |
| About visual (team canvas) | 1 / 7 | 1 / 5 | 1 / -1 |
| About caption + buttons | 7 / 13 | 5 / 9 | 1 / -1 (caption hidden) |
| Extras title | 1 / -1 | 1 / -1 | 1 / -1 |
| Overline: Articles | 1 / 5 (spec) | 1 / -1 (spec) | 1 / -1 |
| Overline: Culture | 5 / 9 (spec) | 1 / 5 (spec) | 1 / -1 |
| Overline: Store | 9 / 13 (spec) | 5 / 9 (spec) | 1 / -1 |
| Shop grid (2 tiles) | 7 / 13 (spec) | 1 / -1 | 1 / -1 |
| Footer main menu | 1 / 7 | 1 / -1 | 1 / -1 |
| Footer social menu | 7 / 10 | 1 / 5 | 1 / 3 |
| Footer external menu | 10 / 13 | 5 / 9 | 3 / 5 |
| Footer coords + copyright | 1 / -1 | 1 / -1 | 1 / -1 |

v1 records the shop tiles as "1/4" and "3/5", which cannot both be columns of the same 12-column grid; the build places a two-tile sub-grid on columns 7–12 instead (spec) and logs the choice here.

---

## Page Blueprint

The homepage, top to bottom, in DOM order. Every copy string is referenced by its Copy-deck key (`copy.key`). Animation names refer to the Animations catalog; behaviors to Behavior & State.

### 0. Skip link (`.skip-link`) (spec)

- **Box:** `position: fixed; top: 10px; left: var(--grid-margin); z-index: var(--z-skip); padding: 10px 14px; background: var(--color-ink); color: var(--color-paper); font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); transform: translateY(-200%);`
- **Focus:** `transform: none;` Text `skip.label`, `href="#main"`.
- Original has no skip link (observed gap); the build adds one.

### 1. Preloader (`#preloader.c-preloader`)

- **Box:** `position: fixed; inset: 0; z-index: var(--z-preloader); background: var(--color-ink); color: var(--color-paper); display: flex; align-items: center; justify-content: center; transition: opacity var(--dur-preloader) var(--ease-out);` `aria-hidden="true"`.
- **Child:** `span.c-preloader_logo` — plain-text wordmark (copy `brand.wordmark`), `font: var(--fw-display) min(64px, 12vw)/1 var(--font-display);` (spec size, chosen to match the observed logo box `width: min(250px, 70vw)`), animation `preloaderAppear` 0.9s `var(--ease-out)` 0.3s `backwards`.
- **Exit:** when `html` loses `.is-first-loading`: `opacity: 0; pointer-events: none;`. See Behavior → Preloader.
- **No-JS:** `html.no-js .c-preloader { display: none; }` (spec).
- The original's `.c-preloader_content` word-stagger block is `display: none` on the homepage; the build omits it.

### 2. Header (`#site-header.c-header`) and header bar (`.c-header_bg`)

- **Header bar:** `div.c-header_bg[aria-hidden]` — `position: fixed; top: 0; left: 0; width: 100%; height: var(--header-height); background: var(--color-bg); z-index: var(--z-header-bg); transition: opacity var(--dur-bg) var(--ease-out), transform var(--dur-header) var(--ease-out);` Hidden (`opacity: 0`) while `html.is-over-home-hero`; `opacity: 1` otherwise (spec reading of the observed fade-in past the hero).
- **Header box:** `header.c-header` — `position: fixed; top: 0; left: 0; width: 100%; height: var(--header-height); z-index: var(--z-header); display: grid; grid-template-columns: repeat(var(--grid-columns), 1fr); column-gap: var(--header-gap); align-items: center; padding: 0 var(--grid-margin); font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); color: var(--color); transition: transform var(--dur-header) var(--ease-out);`
- **Over hero:** `html.is-over-home-hero:not(.has-menu-opened) .c-header { mix-blend-mode: difference; color: var(--color-bg); }` (observed).
- **Scroll states:** `html.is-scrolling-down .c-header, html.is-scrolling-down .c-header_bg { transform: translate3d(0, calc(var(--header-height) * -1), 0); }`; `html.is-scrolling-up …` → `translate3d(0, 0, 0)`. Never hidden while the menu is open or focus is inside the header (spec).
- **Children (placement per Layout table):**
  1. `a.c-header_logo[href="#top"]` — `span.c-header_logo_inner` (copy `brand.name`, `display: inline-block; width: 8.8666666667rem;` = 133px hit area) followed by the text `®`. No underline on hover (observed exclusion). `aria-label` copy `header.logo_label`.
  2. `span.c-header_icon[aria-hidden="true"]` — centre glyph, `font-family: var(--font-display); font-size: 150%;` content copy `header.glyph` (spec glyph; the original puts an emoji here via `::before`).
  3. `nav.c-header_menu[aria-label]` (copy `header.nav_label`) — `ul.c-header-menu_list` `display: flex; gap: var(--header-gap);` of four `li > a.c-header-menu_link[data-hover-shuffle]`: copy `nav.work` (`#work`), `nav.studio` (`#agency`), `nav.careers` (`#agency`), `nav.shop` (`#extras`; external-styled: label + `&nbsp;&nbsp;↗`, but it stays in-page in the build).
  4. `button.c-header_menu-toggler` — `type="button" aria-expanded="false" aria-controls="mobile-menu"`, text copy `menu.open` / `menu.close`, `justify-self: end; background: none; border: 0; padding: 0; font: inherit; color: inherit;`.
  5. `a.c-header_cta[data-hover-shuffle]` — copy `nav.cta`, `href="#contact"`, `justify-self: end; text-align: right;`.
- **Link hover/current:** see Component "Text link". Header links MUST keep a visible focus ring (the original removes it; the build does not).
- **Responsive:** ≤ 1024px hide `.c-header_menu`; show the toggler. ≤ 699px also hide `.c-header_cta` and `.c-header_icon`.

### 3. Mobile menu (`#mobile-menu.c-menu`)

- **Box:** `nav#mobile-menu.c-menu[aria-label]` (copy `menu.label`) — `position: fixed; inset: 0; z-index: var(--z-menu); background: var(--menu-color-bg); color: var(--menu-color); display: none;` → `html.has-menu-opened .c-menu { display: block; }` (observed show/hide by class on `<html>`).
- **Inner:** `.c-menu_inner` — `display: flex; flex-direction: column; justify-content: flex-end; min-height: calc(var(--vh) * 100); padding: var(--header-height) var(--grid-margin) 2.6666666667rem;`.
- **Nav list:** `ul.c-menu_nav` of five `li > a.c-menu_nav_link` — copy `nav.work`, `nav.studio`, `nav.careers`, `nav.cta`, `nav.shop`; `font: var(--fw-display) var(--fs-menu)/var(--lh-menu) var(--font-display); color: var(--menu-color);` no underline by default; underline on hover/focus and on `.-current` (`text-decoration-thickness: var(--border-size); text-underline-offset: var(--underline-offset);`).
- **Footer row:** `.c-menu_footer` — `display: flex; justify-content: space-between; align-items: flex-end; margin-top: 5.3333333333rem;` containing `a.c-menu_lang` (copy `menu.lang`, `href="#top"`, 15px sans, underlined) and `span.c-menu_location[aria-hidden]` (copy `menu.location`, `font: var(--fw-display) var(--fs-location)/1 var(--font-display);`).
- **While open:** header stays visible above it (`z-index` 800 > 750), header blend mode is off, `body { overflow: hidden; }`, focus is trapped across header + menu; Escape closes. See Behavior → Mobile menu.
- **≥ 1025px:** the menu is never shown; a resize past 1025px while open closes it.

### 4. Hero (`#hero.c-home-hero`)

- **Box:** `section#hero.c-home-hero` — `position: relative; width: 100%; height: var(--home-hero-height); display: flex; flex-direction: column; justify-content: flex-end; color: var(--color-bg); clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); --mapped-progress: max(0, calc((var(--progress) - 0.5) / 0.5));` At 1440×900 the height is `min(900px, 1152px)` = 900px.
- **Background:** `div.c-home-hero_background[aria-hidden]` — `position: fixed; inset: 0; z-index: var(--z-hero-bg); background: var(--color-hero-base); transform: translate3d(0, calc(-25vh * var(--mapped-progress)), 0);` The `clip-path` on the section clips this fixed layer to the hero box (observed technique; it is why the fixed background never shows under later sections).
  - `::before` veil — `content: ""; position: absolute; inset: 0; z-index: 1; background: var(--color); opacity: calc(var(--mapped-progress) * .75);` (observed).
  - `div.c-home-hero_video` — `position: absolute; inset: 0;` holds `canvas#hero-canvas` (`width: 100%; height: 100%; display: block;`) — the stand-in for the observed muted looping 16:9 video (Behavior → Hero field). Fallback when the canvas cannot run: the static gradient recipe `hero-poster` (Substitution plan) on `.c-home-hero_video`.
- **Content:** `div.c-home-hero_content.o-container` — `position: relative; z-index: var(--z-hero-content); width: 100%; mix-blend-mode: difference; padding-bottom: var(--space-small);` (bottom padding is spec; v1 gives none).
  - `h1.c-heading.-h1` — `font: var(--fw-display) var(--fs-h1)/var(--lh-display) var(--font-display); color: var(--color-paper); margin: 0; max-width: calc(var(--col) * 10 + var(--grid-gutter) * 9);` two block spans:
    - `span.c-home-hero_line` — `<span aria-hidden="true">` emoji `hero.glyph_lead` + space + copy `brand.wordmark`.
    - `span.c-home-hero_line` — copy `hero.tagline` + space + `<span aria-hidden="true">` emoji `hero.glyph_trail`.
  - Left-aligned. The H1 MUST NOT be centered (cheap-build drift risk).
- **Motion:** parallax + veil from `--progress` (Behavior → Hero scroll progress); `is-over-home-hero` toggling; canvas pauses off-screen.
- **Responsive:** ≤ 699px the height formula stays `min(100 × --vh, 80vw)` (observed formula; at 375×812 that is 300px). The H1 at 36px still fits two lines at 375px: tagline wraps naturally to at most 3 lines.

### 5. Summary (`#summary.c-home-summary`)

- **Box:** `section#summary.c-home-summary` — `position: relative; display: flex; justify-content: center; padding: var(--space-big) var(--grid-margin); background: var(--color-bg); font: var(--fw-sans) var(--fs-medium)/var(--lh-medium) var(--font-sans);` (150px top/bottom at 1440).
- **Label:** `p.c-home-summary_label` — `position: absolute; top: calc(var(--space-big) + .5em); right: var(--grid-margin); width: calc(var(--col) * 2 + var(--grid-gutter)); margin: 0;` copy `summary.label` (spec: `top` re-based on the section padding so it aligns with the first text line; observed `top: .5em; right: 0` of its container).
- **Inner:** `div.c-home-summary_inner` — `position: relative; width: calc(var(--col) * 4 + var(--grid-gutter) * 3); display: grid; gap: var(--grid-gutter); grid-template-columns: repeat(4, 1fr); grid-template-areas: "text text visual visual" "footer footer visual visual";` (observed). At 1440px: 440px wide, starting at column 5.
  - `p.c-home-summary_text` — `grid-area: text; margin: 0;` holds three spans:
    - `span.c-home-summary_word.-a` — copy `summary.word_a`, in flow.
    - `span.c-home-summary_word.-b` — copy `summary.word_b`, `position: absolute; top: 3.3333333333rem; right: calc(100% + 20px); white-space: nowrap;` (50px down; sits right-aligned just left of the inner block).
    - `span.c-home-summary_word.-c` — copy `summary.word_c`, `position: absolute; top: 13.3333333333rem; left: calc(100% + 20px); white-space: nowrap;` (200px down; starts just right of the inner block).
    - The absolute spans are positioned against `.c-home-summary_inner` (`position: relative`), so they land outside the 4-column block (spec reading of the observed offsets).
  - `div.c-home-summary_visual.c-ring#ring` — `grid-area: visual; aspect-ratio: 5 / 7; position: relative;` holds `canvas.c-ring_canvas[aria-hidden]` (absolute, inset 0, 100%×100%) and `div.c-ring_fallback[aria-hidden]` (recipe `ring-fallback`). At 1440px the box is 210×294px.
  - `div.c-home-summary_footer` — `grid-area: footer; position: absolute; bottom: 0; left: calc(100% + 20px); width: calc(var(--col) * 3 + var(--grid-gutter) * 2); align-self: end;` holds `a.c-button.-full[href="#work"][data-icon="→"]` with `span.c-button_label[data-hover-shuffle]` copy `summary.cta`.
- **Responsive:**
  - 700–1024px: inner width stays 4 columns of the 8-column grid (columns 3–6); footer width becomes 2 columns (spec, to stay inside the viewport).
  - ≤ 699px (spec): label becomes static (`position: static; width: auto; margin-bottom: var(--space-small);`), section switches to `display: block`, inner is full width with `grid-template-areas: "text visual" "footer footer"; grid-template-columns: 1fr 1fr;`, all three words are `display: block; position: static;`, footer is `position: static; width: 100%; grid-area: footer;`.

### 6. Featured work (`#work.c-featured`)

- **Box:** `section#work.c-featured.o-container` — `background: var(--color-bg); padding-top: var(--space-large);` (spec spacing; v1 gives no number).
- **Heading:** `h2.c-heading.-h2.c-featured_title` — copy `work.title`, `font: var(--fw-display) var(--fs-h2)/var(--lh-display) var(--font-display); margin: 0 0 var(--space-small);` left-aligned.
- **List:** `ul.c-featured-links` — `list-style: none; margin: 0; padding: 0; border-bottom: var(--border);` (bottom rule closes the list; spec).
- **Rows (×5):** `li.c-featured-links_item` — `position: relative; display: flex; border-top: var(--border); padding: 1.3333333333rem 0;` (10px at 700–1024px).
  - `h3.u-screen-reader-text` — the project name in one piece (copy `work.items[n].name`).
  - `div.c-featured-links_title.c-heading.-huge[aria-hidden="true"]` — `display: flex; justify-content: center; align-items: center; flex-grow: 1; text-align: center; font: var(--fw-display) var(--fs-huge)/var(--lh-huge) var(--font-display);` children: `span[data-hover-shuffle-child]` (first half, copy `work.items[n].a`), `span.c-featured-links_media` (thumbnail slot, Component "Featured row"), `span[data-hover-shuffle-child]` (second half, copy `work.items[n].b`). The two text spans carry `transform: translateY(0.1em);` (observed baseline micro-shift).
  - `a.c-featured-links_link` — `position: absolute; inset: 0; z-index: 2;` `href="#work"`, accessible name = copy `work.items[n].link_label` via `aria-label` (spec; the original's link is a 0-px-text overlay).
- **Row 5 (CTA):** `li.c-featured-links_item.-cta` — halves copy `work.all.a` / `work.all.b`, no thumbnail; flanked by two `span.c-flash[aria-hidden]` (one before the first half, one after the second), each holding `span.c-flash_a` (`🔺`) and `span.c-flash_b` (`🕳`) stacked in one cell, `font-size: 50%`, animated by `flashA` / `flashB` (2s, infinite). The original swaps `content` on `::before`/`::after` with one keyframe `featuredProjectsAllFlash`; the build uses two opacity keyframes because `content` animation is not reliable across browsers (Animations catalog). Link label copy `work.all.link_label`.
- **External variant:** not used in the build's rows (all internal); the `-external` rule is still written (Component "Featured row").
- **Responsive:** ≤ 699px `--fs-huge` is 40px; titles stay centered on one line per half (names are chosen ≤ 10 characters per half so they fit at 375px: 10 × ~22px ≈ 220px per half). The thumbnail opens only on hover-capable pointers (`@media (hover: hover)`).

### 7. About (`#agency.c-home-about`)

- **Box:** `section#agency.c-home-about.o-container` — `margin-top: var(--space-small); padding-top: var(--space-big); background: var(--color-bg);` (top padding is spec; the observed 30px margin alone would butt the statement against the list).
- **Statement:** `div.c-heading.-h1.c-home-about_title` — `grid-column` per Layout table, `font: var(--fw-display) var(--fs-h1)/var(--lh-display) var(--font-display);` contains one `p` with `<span aria-hidden="true">` lead emoji `about.glyph_lead`, copy `about.statement`, trailing `<span aria-hidden="true">` `about.glyph_trail`. Left-aligned, `margin: 0`.
- **Grid:** `div.c-home-about_grid.o-grid` — `margin-top: var(--space-large); align-items: stretch;`
  - `div.c-home-about_visual#team` — placement per Layout table; `position: relative; height: 0; padding-bottom: 133.3333333333%;` (portrait 3:4, observed hack) containing `canvas.c-team_canvas[aria-hidden]` (absolute inset 0) and `div.c-team_fallback[aria-hidden]` (recipe `team-fallback`), plus `button.c-team_hint[type="button"]` (copy `about.hint`, 15px sans, `position: absolute; left: 0; top: calc(100% + 10px); background: none; border: 0; padding: 0; color: var(--color); text-decoration: underline; text-decoration-thickness: var(--border-size); text-underline-offset: var(--underline-offset);` spec) — a keyboard-reachable way to change the figure, same effect as a tap on the canvas.
  - `div.c-home-about_side` — `display: flex; flex-direction: column; justify-content: space-between; gap: var(--space-large);`
    - `p.c-home-about_caption.o-text.-medium` — copy `about.caption` (two lines, `<br>` between), `font: var(--fw-sans) var(--fs-medium)/var(--lh-medium) var(--font-sans); margin: 0;` hidden ≤ 1024px (observed).
    - `div.c-home-about_actions` — `display: grid; row-gap: var(--space-micro);` two `a.c-button.-full[data-icon="→"]` (copy `about.cta_studio` → `#summary`, `about.cta_careers` → `#contact`).
- **Responsive:** see Layout table. At 1440px the visual is 670px wide × 893px tall (portrait). ≤ 699px the buttons follow the visual with `margin-top: var(--space-medium)` (spec).

### 8. Extras (`#extras.c-home-extras`)

- **Box:** `section#extras.c-home-extras.o-container` — `margin: var(--space-big) 0; background: var(--color-bg);`
- **Title:** `h2.c-home-extras_title.c-heading.-h1` — `display: flex; justify-content: space-between; align-items: baseline; margin: 0 0 var(--space-large); font: var(--fw-display) var(--fs-h1)/var(--lh-display) var(--font-display);` children `span` copy `extras.title` and `span` copy `extras.count` (the count MUST equal the number of items in the section: 13).
- **Overlines grid:** `div.c-home-extras_lists.o-grid` with three `section.c-section-overline` (placement per Layout table), each:
  - `div.c-section-overline_inner` — `position: relative; border-top: var(--border); padding-top: var(--space-row); padding-bottom: 2.6666666667rem;`
  - `h3.c-section-overline_title` — `font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); margin: 0 0 var(--space-tiny);` copy `extras.articles.title` / `extras.culture.title` / `extras.store.title` (spec: in flow, not absolute, so the list never overlaps it).
  - `ul.c-list` (Component "List") — rows from copy `extras.articles.items` (6), `extras.culture.items` (3), `extras.store.items` (2).
- **Shop grid:** `div.c-shop-grid` — placement per Layout table, `display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--grid-gutter); margin-top: var(--space-large);` two `article.c-shop-tile` (Component "Shop tile"), copy `extras.shop[0]`, `extras.shop[1]`.
- Item count: 6 + 3 + 2 list rows + 2 tiles = 13 = `extras.count`.

### 9. Footer (`#contact.c-footer`)

- **Box:** `footer#contact.c-footer` — `margin-top: var(--space-footer); padding: 0 var(--grid-margin) 20px; background: var(--color-bg); display: grid;` font `var(--fw-sans) var(--fs-medium)/var(--lh-medium) var(--font-sans)`.
- **Nav:** `nav.c-footer_nav[aria-label]` (copy `footer.nav_label`) — `grid-column: 1 / -1;` containing `div.c-footer_menu-list.o-grid`.
  - `div.c-footer_menu.-main` — `position: relative; display: grid; grid-template-columns: repeat(6, 1fr); column-gap: var(--grid-gutter);` (4 columns 700–1024px, 2 columns ≤ 699px — observed counts). Title `h2.c-footer_menu_title` copy `footer.menu_title` is visually hidden (observed `display: none`; the build uses `.u-screen-reader-text` instead so the landmark keeps a heading). `ul.c-footer_menu_items` `grid-column: 1 / 4` (spec; `1 / 3` at 700–1024px; hidden ≤ 699px, observed `u-none@to-small`) of six links: `nav.work`, `nav.studio`, `nav.careers`, `nav.cta`, `footer.privacy`, `menu.lang`. `div.c-footer_menu_cta` `grid-column: 4 / 7` (`3 / 5` tablet, `1 / -1` mobile) holding `button.c-footer_cookie` (copy `footer.cookies`) and `button.c-footer_newsletter-toggler` (copy `footer.newsletter` + `<span aria-hidden="true"> ↓</span>`, `aria-expanded="false" aria-controls="newsletter"`), each `display: block` text buttons. The newsletter panel (section 10) is the last child of this menu.
  - `div.c-footer_menu.-social` — `display: grid; grid-template-columns: repeat(3, 1fr);` title `h2.c-footer_menu_title` copy `footer.social_title`; list of five `a` copy `footer.social[0..4]` (`href="#contact"`, spec: no external profile links).
  - `div.c-footer_menu.-external` — same structure; title copy `footer.external_title`; list of four `a` copy `footer.external[0..3]`, each label followed by `&nbsp;↗`.
  - Menu title rule: `width: 100%; grid-column: 1 / -1; border-bottom: var(--border); padding-bottom: .3em; margin: 0 0 .15em; font: inherit;` (observed).
  - Items: `ul` `grid-column: 1 / -1; list-style: none; margin: 0; padding: 0;` each `a` no underline; underline on hover/focus (Component "Text link").
- **Coords:** `address.c-footer_coords.c-heading.-h1` — `grid-column: 1 / -1; margin: var(--space-big) 0 2rem; font: var(--fw-display) var(--fs-h1)/var(--lh-display) var(--font-display); font-style: normal;` three block lines:
  1. `span` `aria-hidden` emoji `footer.glyph_place` + `a[href="#contact"]` copy `footer.address` (fictional; `<br>` before the city line).
  2. `a[href="tel:+15550100199"]` copy `footer.phone` (fictional, 555 range).
  3. `button.c-copy[data-copy="hello@studio.example"]` copy `footer.email` with `span.c-copy_feedback[aria-live="polite"]` (copy `footer.copied`), styled as the other lines (font inherit, no background, no border, underline on hover dashed — H1 link rule).
- **Copyright:** `p.c-footer_copyright` — copy `footer.copyright`, `font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); margin: 0;`
- **Responsive:** per Layout table; ≤ 699px the address lines wrap freely at 36px.

### 10. Newsletter panel (`#newsletter.c-newsletter-modal`)

- **Box:** `div#newsletter.c-newsletter-modal[role="dialog"][aria-modal="false"][aria-labelledby="newsletter-title"]` inside `.c-footer_menu.-main` — `position: absolute; top: 0; left: 0; width: 100%; z-index: var(--z-newsletter); padding-bottom: 16.6666666667rem; visibility: hidden;` → `.is-opened { visibility: visible; }` (observed).
- **Background:** `div.c-newsletter-modal_background[aria-hidden]` — `position: absolute; inset: 0; background: linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, var(--color-bg) 50%); pointer-events: none;` (observed gradient, default theme).
- **Close:** `button.c-newsletter-modal_close` — `position: relative; font: inherit; background: none; border: 0; padding: 0; color: var(--color); transition: transform var(--dur-micro) var(--ease-out);` `::before { content: "× "; }` (observed), text copy `newsletter.close`. Hover: `transform: translateX(4px)` (spec).
- **Title:** `h2#newsletter-title.u-screen-reader-text` — copy `newsletter.title`.
- **Form:** `form.c-newsletter-modal_form[novalidate]` — `position: relative; display: flex; align-items: baseline; gap: var(--space-tiny); border-bottom: var(--border); padding-top: 5.3333333333rem; opacity: 0; transform: scale(0.9) translate3d(0, -10%, 0); transition: opacity var(--dur-micro) var(--ease-expo), transform 0s var(--ease-expo) var(--dur-micro);` → `.is-opened` form: `opacity: 1; transform: scale(1) translate3d(0, 0, 0); transition: opacity var(--dur-panel) var(--ease-expo), transform var(--dur-panel) var(--ease-expo);` (observed).
  - `label.u-screen-reader-text[for="newsletter-email"]` — copy `newsletter.label`.
  - `input#newsletter-email.c-newsletter-modal_input[type="email"][name="email"][autocomplete="email"][required]` — `flex: 1; min-width: 0; border: 0; background: none; padding: 0; color: var(--color); font: var(--fw-display) var(--fs-h1)/1.3 var(--font-display);` placeholder copy `newsletter.placeholder`, `::placeholder { color: var(--color-muted); opacity: 1; }`.
  - `button.c-newsletter-modal_button[type="submit"]` — copy `newsletter.submit`, sans medium size, `background: none; border: 0; padding: 0; color: var(--color);` underline on hover.
- **Feedback:** `p.c-newsletter-modal_feedback[aria-live="polite"]` — `margin-top: var(--space-tiny); font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans);` copy `newsletter.success` / `newsletter.invalid` (invalid text in `var(--color-invalid)`).
- **States:** `.is-loading` on the panel sets the form `opacity: .35` (observed `!important` not needed in the build). Behavior → Newsletter.

### 11. Scroll indicator (`.c-scrollbar`) and toast (`.c-toast`)

- **Scrollbar:** `div.c-scrollbar[aria-hidden]` — `position: fixed; top: 0; right: 0; width: 11px; height: 100vh; z-index: var(--z-scrollbar); transform-origin: center right; transition: transform var(--dur-micro) var(--ease-out); opacity: 0;` visible (`opacity: 1`) for 1s after any scroll and while hovered (spec timing). Hover: `transform: scaleX(1.45)` (observed).
  - `div.c-scrollbar_thumb` — `position: absolute; right: 2px; width: 7px; border-radius: var(--radius-thumb); background: var(--color-ink); opacity: .5; cursor: grab;` height = `innerHeight² / scrollHeight` px (min 40px, spec), `transform: translateY(…)` from scroll ratio (Behavior → Scroll indicator). Hidden on `(hover: none)` devices.
  - Native scrollbars are NOT hidden (spec; accessibility over fidelity). The indicator is purely visual.
- **Toast (spec):** `div.c-toast[role="status"]` — `position: fixed; left: var(--grid-margin); bottom: 20px; z-index: var(--z-toast); padding: 10px 14px; background: var(--color-ink); color: var(--color-paper); font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); opacity: 0; transform: translateY(10px); transition: opacity var(--dur-bg) var(--ease-out), transform var(--dur-bg) var(--ease-out);` → `.is-visible { opacity: 1; transform: none; }`. Used by the cookie-preferences button (copy `toast.cookies`). 2400ms visible.

### DOM skeleton

```html
<html lang="en" class="no-js is-first-loading" data-theme="default">
<body>
  <a class="skip-link" href="#main"></a>
  <div class="c-preloader" id="preloader" aria-hidden="true"><span class="c-preloader_logo"></span></div>
  <div class="c-header_bg" aria-hidden="true"></div>
  <header class="c-header" id="site-header">
    <a class="c-header_logo" href="#top"><span class="c-header_logo_inner"></span>®</a>
    <span class="c-header_icon" aria-hidden="true"></span>
    <nav class="c-header_menu" aria-label="">
      <ul class="c-header-menu_list">
        <li><a class="c-header-menu_link" data-hover-shuffle href="#work"></a></li>
        <li><a class="c-header-menu_link" data-hover-shuffle href="#agency"></a></li>
        <li><a class="c-header-menu_link" data-hover-shuffle href="#agency"></a></li>
        <li><a class="c-header-menu_link -external" data-hover-shuffle href="#extras"></a></li>
      </ul>
    </nav>
    <button class="c-header_menu-toggler" type="button" aria-expanded="false" aria-controls="mobile-menu"></button>
    <a class="c-header_cta" data-hover-shuffle href="#contact"></a>
  </header>
  <nav class="c-menu" id="mobile-menu" aria-label="">
    <div class="c-menu_inner">
      <ul class="c-menu_nav"><li><a class="c-menu_nav_link" href="#work"></a></li><!-- ×5 --></ul>
      <div class="c-menu_footer"><a class="c-menu_lang" href="#top"></a><span class="c-menu_location" aria-hidden="true"></span></div>
    </div>
  </nav>
  <main id="main" tabindex="-1">
    <section class="c-home-hero" id="hero" aria-labelledby="hero-title">
      <div class="c-home-hero_background" aria-hidden="true">
        <div class="c-home-hero_video"><canvas id="hero-canvas"></canvas></div>
      </div>
      <div class="c-home-hero_content o-container">
        <h1 class="c-heading -h1" id="hero-title">
          <span class="c-home-hero_line"><span aria-hidden="true"></span> </span>
          <span class="c-home-hero_line"> <span aria-hidden="true"></span></span>
        </h1>
      </div>
    </section>
    <section class="c-home-summary" id="summary" aria-label="">
      <p class="c-home-summary_label"></p>
      <div class="c-home-summary_inner">
        <p class="c-home-summary_text">
          <span class="c-home-summary_word -a"></span>
          <span class="c-home-summary_word -b"></span>
          <span class="c-home-summary_word -c"></span>
        </p>
        <div class="c-home-summary_visual c-ring" id="ring">
          <canvas class="c-ring_canvas" aria-hidden="true"></canvas>
          <div class="c-ring_fallback" aria-hidden="true"></div>
        </div>
        <div class="c-home-summary_footer">
          <a class="c-button -full" href="#work" data-icon="→"><span class="c-button_label" data-hover-shuffle></span></a>
        </div>
      </div>
    </section>
    <section class="c-featured o-container" id="work" aria-labelledby="work-title">
      <h2 class="c-heading -h2 c-featured_title" id="work-title"></h2>
      <ul class="c-featured-links">
        <li class="c-featured-links_item">
          <h3 class="u-screen-reader-text"></h3>
          <div class="c-featured-links_title c-heading -huge" aria-hidden="true">
            <span data-hover-shuffle-child></span>
            <span class="c-featured-links_media"><span class="c-featured-links_visual -v1"></span></span>
            <span data-hover-shuffle-child></span>
          </div>
          <a class="c-featured-links_link" href="#work" aria-label=""></a>
        </li>
        <!-- rows 2–4 identical with -v2, -v3, -v4 -->
        <li class="c-featured-links_item -cta">
          <h3 class="u-screen-reader-text"></h3>
          <div class="c-featured-links_title c-heading -huge" aria-hidden="true">
            <span class="c-flash"><span class="c-flash_a">🔺</span><span class="c-flash_b">🕳</span></span>
            <span data-hover-shuffle-child></span><span data-hover-shuffle-child></span>
            <span class="c-flash"><span class="c-flash_a">🔺</span><span class="c-flash_b">🕳</span></span>
          </div>
          <a class="c-featured-links_link" href="#work" aria-label=""></a>
        </li>
      </ul>
    </section>
    <section class="c-home-about o-container" id="agency" aria-label="">
      <div class="c-heading -h1 c-home-about_title"><p><span aria-hidden="true"></span> <span aria-hidden="true"></span></p></div>
      <div class="c-home-about_grid o-grid">
        <div class="c-home-about_visual" id="team">
          <canvas class="c-team_canvas" aria-hidden="true"></canvas>
          <div class="c-team_fallback" aria-hidden="true"></div>
          <button class="c-team_hint" type="button"></button>
        </div>
        <div class="c-home-about_side">
          <p class="c-home-about_caption o-text -medium"><br></p>
          <div class="c-home-about_actions">
            <a class="c-button -full" href="#summary" data-icon="→"><span class="c-button_label" data-hover-shuffle></span></a>
            <a class="c-button -full" href="#contact" data-icon="→"><span class="c-button_label" data-hover-shuffle></span></a>
          </div>
        </div>
      </div>
    </section>
    <section class="c-home-extras o-container" id="extras" aria-labelledby="extras-title">
      <h2 class="c-home-extras_title c-heading -h1" id="extras-title"><span></span><span></span></h2>
      <div class="c-home-extras_lists o-grid">
        <section class="c-section-overline -articles">
          <div class="c-section-overline_inner">
            <h3 class="c-section-overline_title"></h3>
            <ul class="c-list">
              <li class="c-list_row"><a class="c-list_item" href="#extras" data-icon="→"><span class="c-list_label"></span><span class="c-list_meta"></span></a></li>
              <!-- ×6 -->
            </ul>
          </div>
        </section>
        <section class="c-section-overline -culture"><!-- ×3 rows --></section>
        <section class="c-section-overline -store"><!-- ×2 rows --></section>
      </div>
      <div class="c-shop-grid">
        <article class="c-shop-tile">
          <div class="c-shop-tile_media -tee" aria-hidden="true"></div>
          <h3 class="c-shop-tile_title"></h3>
          <p class="c-shop-tile_price"></p>
          <span class="c-shop-tile_cta" aria-hidden="true"></span>
          <a class="c-shop-tile_link" href="#extras" aria-label=""></a>
        </article>
        <article class="c-shop-tile"><!-- -cap --></article>
      </div>
    </section>
  </main>
  <footer class="c-footer" id="contact">
    <nav class="c-footer_nav" aria-label="">
      <div class="c-footer_menu-list o-grid">
        <div class="c-footer_menu -main">
          <h2 class="c-footer_menu_title u-screen-reader-text"></h2>
          <ul class="c-footer_menu_items"><li><a href="#work"></a></li><!-- ×6 --></ul>
          <div class="c-footer_menu_cta">
            <button class="c-footer_cookie" type="button"></button>
            <button class="c-footer_newsletter-toggler" type="button" aria-expanded="false" aria-controls="newsletter"><span aria-hidden="true"> ↓</span></button>
          </div>
          <div class="c-newsletter-modal" id="newsletter" role="dialog" aria-modal="false" aria-labelledby="newsletter-title">
            <div class="c-newsletter-modal_background" aria-hidden="true"></div>
            <button class="c-newsletter-modal_close" type="button"></button>
            <h2 class="u-screen-reader-text" id="newsletter-title"></h2>
            <form class="c-newsletter-modal_form" novalidate>
              <label class="u-screen-reader-text" for="newsletter-email"></label>
              <input class="c-newsletter-modal_input" id="newsletter-email" type="email" name="email" autocomplete="email" required>
              <button class="c-newsletter-modal_button" type="submit"></button>
            </form>
            <p class="c-newsletter-modal_feedback" aria-live="polite"></p>
          </div>
        </div>
        <div class="c-footer_menu -social"><h2 class="c-footer_menu_title"></h2><ul class="c-footer_menu_items"><!-- ×5 --></ul></div>
        <div class="c-footer_menu -external"><h2 class="c-footer_menu_title"></h2><ul class="c-footer_menu_items"><!-- ×4 --></ul></div>
      </div>
    </nav>
    <address class="c-footer_coords c-heading -h1">
      <span class="c-footer_line"><span aria-hidden="true"></span> <a href="#contact"></a></span>
      <span class="c-footer_line"><a href="tel:+15550100199"></a></span>
      <span class="c-footer_line"><button class="c-copy" type="button" data-copy="hello@studio.example"></button><span class="c-copy_feedback" aria-live="polite"></span></span>
    </address>
    <p class="c-footer_copyright"></p>
  </footer>
  <div class="c-scrollbar" aria-hidden="true"><div class="c-scrollbar_thumb"></div></div>
  <div class="c-toast" role="status"></div>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="../../js/locomotive/script.js" defer></script>
</body>
</html>
```

`id="top"` goes on `<body>` (spec) so `href="#top"` links scroll to the start.

---

## Components

### Text link (`.c-header a`, `.c-footer_nav a`, `.c-menu_nav_link`, `.c-menu_lang`, coords links)

- **Anatomy:** inline `a`, inherits font and color, `text-decoration: none` at rest (header, footer, menu), underline drawn by `text-decoration` only — never `border-bottom`, never a pseudo-element bar.
- **Underline recipe (observed):** `text-decoration: underline; text-decoration-thickness: var(--border-size); text-underline-offset: var(--underline-offset);`
- **Display-size links** (inside `.c-heading.-h1` or `.c-heading.-huge`): underlined at rest (spec, so they read as links), `text-decoration-style: dashed` on hover/focus-visible (observed).

| State | Header / footer / menu link | Display-size link (coords) |
| --- | --- | --- |
| Default | no underline | solid underline, `--border-size` |
| Hover | underline (recipe) | underline turns `dashed` |
| Focus-visible | underline + `outline: var(--focus-ring); outline-offset: var(--focus-offset);` | dashed underline + focus ring |
| Active (pressed) | underline, no other change | same as hover |
| Current (`.-current`, `aria-current="page"`) | underline (recipe) | n/a |

- The logo link `.c-header_logo` never shows an underline (observed exclusion) but MUST show the focus ring.
- Over the hero the header links inherit `mix-blend-mode: difference` from `.c-header`; the focus ring uses `currentColor`, so it inverts with the text.

### Hover-shuffle label (`[data-hover-shuffle]`)

- **Anatomy:** any link or label element with `data-hover-shuffle`. The JS stores the original text in `data-label` on init and locks the element's width: `display: inline-block; min-width: <measured width>px; font-kerning: none;` (observed `font-kerning: none` during shuffles; width lock is spec, to stop layout jitter).
- **Trigger:** `mouseenter` and `focus` on the element (or on its closest `a`, `button`) run the shuffle; `mouseleave` and `blur` run it again (observed: both enter and leave shuffle).
- **Visual:** four frames of shuffled characters at 0, 62.5, 125, 187.5ms; original text restored at 250ms (Behavior → Hover shuffle).

| State | Text | Other |
| --- | --- | --- |
| Default | original label | — |
| Hover / focus | shuffling for 250ms, then original | underline per its parent component |
| Reduced motion | original label, no shuffle | underline only |
| Touch (`hover: none`) | no shuffle on tap | navigation proceeds immediately |

- Screen readers: the element gets `aria-label` = original label at init (spec) so the shuffled frames are never announced.

### Button (`.c-button`)

- **Anatomy (observed):** `a.c-button[data-icon]` → `span.c-button_label` + `::after` icon. `position: relative; display: inline-flex; justify-content: space-between; align-items: center; vertical-align: baseline; white-space: nowrap; text-align: left; min-width: 200px; padding: 10px 0; border-top: var(--border); color: var(--color); text-decoration: none; font: var(--fw-sans) var(--fs-medium)/var(--lh-medium) var(--font-sans); background: none; border-radius: var(--radius);`
- **Icon:** `.c-button[data-icon]::after { content: attr(data-icon); margin-left: .5em; font-size: 75%; }` → `→` (19.5px at 26px).
- **Full variant:** `.c-button.-full { width: 100%; }` (all buttons on the homepage are `-full`).
- No fill, no shadow, no radius, no color change in any state (observed: "a typographic link styled as a button").

| State | Label | Rule | Icon |
| --- | --- | --- | --- |
| Default | no underline | 1px/2px top rule, ink | `→`, static |
| Hover | underline (recipe) on `.c-button_label` only + shuffle | unchanged | `transform: translateX(4px)` over `var(--dur-micro) var(--ease-out)` (spec) |
| Focus-visible | underline on label + `outline: var(--focus-ring); outline-offset: var(--focus-offset);` on the `a` | unchanged | as hover |
| Active | underline | unchanged | `translateX(6px)` (spec) |
| Disabled (`[aria-disabled="true"]`) | `color: var(--color-scrim)` (observed `rgba(0,0,0,.5)` for disabled) | rule in `var(--color-scrim)` | no movement; `pointer-events: none` |

```html
<a class="c-button -full" href="#work" data-icon="→"><span class="c-button_label" data-hover-shuffle>Label</span></a>
```

### Menu toggler (`.c-header_menu-toggler`)

- **Anatomy:** text button, `font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; justify-self: end;` Text swaps between copy `menu.open` and `menu.close` (observed open/close label swap; build copy in the deck).
- **ARIA:** `aria-expanded` mirrors `html.has-menu-opened`; `aria-controls="mobile-menu"`.

| State | Look |
| --- | --- |
| Default | label `menu.open` |
| Hover | underline (recipe) |
| Focus-visible | focus ring |
| Expanded | label `menu.close`, `aria-expanded="true"`, header color = `var(--menu-color)` (spec: `html.has-menu-opened .c-header { color: var(--menu-color); }` so the header reads on blue) |
| Hidden | `display: none` ≥ 1025px |

### Featured row (`.c-featured-links_item`)

- **Anatomy:** see Page Blueprint §6. Title flex row: `column-gap: .125em` (spec) so that the two halves plus the zero-width media slot read as one word space; CTA row title `column-gap: .25em`.
- **Transition variables (observed, on `.c-featured-links_title`):** `--transition-speed-enter: 0.45s; --transition-speed-leave: 0.2s; --transition-easing: cubic-bezier(0.23, 1, 0.32, 1);` → build tokens `--dur-enter`, `--dur-leave`, `--ease-expo`.
- **Media slot (spec reconstruction of the observed hover image):** `span.c-featured-links_media { position: relative; display: inline-block; width: 0; height: .8em; opacity: 0; transition: width var(--dur-leave) var(--ease-expo), opacity var(--dur-leave) var(--ease-expo); }` containing `span.c-featured-links_visual { position: absolute; inset: 0; background: <recipe thumb-n>; background-size: cover; background-position: center 15%; outline: 4px solid var(--color-bg); }` (observed: cover fit, `object-position: center 15%`, 4px outline in the background color).
- **Hover / focus-within:** `.c-featured-links_item:hover .c-featured-links_media, .c-featured-links_item:focus-within .c-featured-links_media { width: 1.36em; opacity: 1; transition-duration: var(--dur-enter); }` — 1.36em × .8em keeps the observed thumbnail ratio 300:176 (1.70:1). The half-title spans get `transition: transform var(--dur-leave) var(--ease-expo)` and on hover `transition-duration: var(--dur-enter)` (observed), with no transform change other than the baseline shift (the opening media pushes them apart).
- **External variant:** `.c-featured-links_item.-external::after { content: "↗"; position: absolute; top: 7px; right: 0; pointer-events: none; opacity: 0; transition: opacity var(--dur-micro) var(--ease-out); }` → `opacity: 1` on hover/focus-within (observed).
- **CTA flash:** `span.c-flash` = `display: inline-grid; font-size: 50%; line-height: 1;` children `.c-flash_a` and `.c-flash_b` both `grid-area: 1 / 1;` with `animation: flashA var(--dur-flash) step-end infinite` and `flashB …` respectively. On `:focus-within` and `:hover` the animation pauses and both glyphs hide; a `::before` on `.c-flash` shows `(+)` (observed: flanking glyphs collapse to "(+)" on focus and the animation halts).

| State | Rule | Title halves | Media | CTA glyphs |
| --- | --- | --- | --- | --- |
| Default | 1px/2px top rule | centered, touching around a word gap | width 0, opacity 0 | flashing 🔺 / 🕳 |
| Hover (`hover: hover` only) | unchanged | pushed apart over 0.45s | width 1.36em, opacity 1, enter 0.45s | paused, show `(+)` |
| Focus-visible (link overlay) | unchanged | as hover | as hover | as hover |
| Leave | — | return over 0.2s | width 0 over 0.2s | resume |
| Reduced motion | unchanged | instant | instant (no transition) | static 🕳 only |

- The overlay link carries the focus ring: `.c-featured-links_link:focus-visible { outline: var(--focus-ring); outline-offset: -6px; }` (inset so it stays inside the row).

### List (`.c-list`, `.c-list_row`, `.c-list_item`)

- **Anatomy (observed):** `ul.c-list { list-style: none; margin: -7px 0 0; padding: 0; }` (the original pulls the list up by 7px to sit on the overline rule; the build keeps `margin-top: 0` because its overline title is in flow — spec). `li.c-list_row { border-bottom: var(--border); }` `a.c-list_item { display: grid; grid-template-columns: 70% 30%; padding: var(--space-row) 3.3333333333rem var(--space-row) 0; position: relative; color: var(--color); text-decoration: none; font: var(--fw-sans) var(--fs-medium)/var(--lh-medium) var(--font-sans); }` children `span.c-list_label` and `span.c-list_meta` (`color: var(--color-muted); text-align: left; font-size: var(--fs-body); align-self: center;` spec).
- **Arrow:** `a.c-list_item::after { content: attr(data-icon); position: absolute; right: 0; top: .0666666667rem; margin-top: .2666666667rem; font-size: .8em; opacity: 0; transition: opacity var(--dur-micro) var(--ease-out); }` (observed).
- `li.c-list_row:last-child` keeps its bottom rule (the observed `.-no-border-last-child` modifier is not used in the build).

| State | Label | Arrow |
| --- | --- | --- |
| Default | no underline | opacity 0 |
| Hover | underline (recipe) on `.c-list_label` | opacity 1 |
| Focus-visible | underline + focus ring on the `a` | opacity 1 |
| Active | underline | opacity 1 |
| Touch (`hover: none`) | no underline | arrow always visible (opacity 1) |

- ≤ 699px: `grid-template-columns: 1fr auto;` (observed alternative variant) so long labels wrap.

### Section overline (`.c-section-overline`)

- `background-color: var(--color-bg); color: var(--color);` `.c-section-overline_inner { position: relative; border-top: var(--border); padding-top: var(--space-row); padding-bottom: 2.6666666667rem; }` (observed). Title in flow (spec), 15px sans.
- Stateless.

### Shop tile (`.c-shop-tile`)

- **Anatomy:** `article.c-shop-tile { position: relative; display: grid; grid-template-columns: 1fr auto; row-gap: var(--space-micro); font: var(--fw-sans) var(--fs-medium)/var(--lh-medium) var(--font-sans); }`
  - `div.c-shop-tile_media` — `grid-column: 1 / -1; aspect-ratio: 1440 / 1640;` (observed full-image ratio) `background: var(--color-hero-c);` with recipe `tee` or `cap` (Substitution plan) drawn as inline SVG inside it, `display: grid; place-items: center;` SVG `width: 62%; height: auto; color: var(--color-ink);`.
  - `h3.c-shop-tile_title` — `grid-column: 1 / 2; margin: 0; font: inherit;` copy `extras.shop[n].title`.
  - `p.c-shop-tile_price` — `grid-column: 2 / 3; margin: 0; text-align: right;` copy `extras.shop[n].price`.
  - `span.c-shop-tile_cta[aria-hidden]` — `grid-column: 1 / -1; border-top: var(--border); padding-top: 10px;` copy `extras.shop_cta` + ` →`.
  - `a.c-shop-tile_link` — `position: absolute; inset: 0; z-index: 1;` `aria-label` copy `extras.shop[n].link_label` (observed 0-text overlay link).

| State | Title / price | Media | CTA |
| --- | --- | --- | --- |
| Default | plain | static | plain |
| Hover | underline (recipe) on title and price (observed) | image recipe scales `1.03` over `var(--dur-enter) var(--ease-expo)` (spec) | underline |
| Focus-visible | as hover + `outline: var(--focus-ring); outline-offset: var(--focus-offset);` on the overlay link | as hover | underline |
| Active | as hover | scale 1.01 | underline |
| Sold out (not used) | — | — | — |

### Form input (`.c-newsletter-modal_input`) and invalid state

- Observed generic input: `padding: .3333333333rem 0; border-bottom: 1px solid var(--color);` focus keeps `border-color: var(--color)` (no ring, no fill). The newsletter variant has no own border; its form carries the bottom rule.
- Floating labels (`transform: scale(0.75) translateY(-1.5em)`) belong to the contact page form and are not used on the homepage build.

| State | Form rule | Input | Feedback |
| --- | --- | --- | --- |
| Default | `var(--border)` ink | placeholder in `var(--color-muted)` | empty |
| Hover | unchanged | unchanged | — |
| Focus-visible | rule thickens to `calc(var(--border-size) * 2)` (spec, replaces the missing ring) | caret ink | — |
| Invalid (`aria-invalid="true"`) | rule `var(--color-invalid)` | text ink | `newsletter.invalid` in `var(--color-invalid)` |
| Loading (`.is-loading` on panel) | unchanged | form `opacity: .35` | — |
| Success | unchanged | cleared | `newsletter.success` in ink |

### Copy button (`.c-copy`)

- `button.c-copy { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-decoration: underline; text-decoration-thickness: var(--border-size); text-underline-offset: var(--underline-offset); }` → hover/focus `text-decoration-style: dashed`.
- `span.c-copy_feedback` — `display: inline-block; margin-left: .3em; font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); vertical-align: middle; opacity: 0; transition: opacity var(--dur-micro) var(--ease-out);` → `.is-visible { opacity: 1; }` for 2000ms (spec duration; the original shows a short copy confirmation).

### Visually hidden (`.u-screen-reader-text`)

`position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;` — used for the per-row project names, the newsletter label and title, the footer main-menu heading.

---

## JavaScript & Libraries

| Library | Version (if visible) | Detection | Notes |
| --- | --- | --- | --- |
| Lenis (Locomotive Scroll v5 core) | 1.1.9 (`window.lenisVersion`) | `app__212dabc9.js`, class aliased `mP` | `lerp: 0.1, smoothWheel: true, touchMultiplier: 1, wheelMultiplier: 1, orientation: "vertical"`; easing `w => Math.min(1, 1.001 - Math.pow(2, -10 * w))`; touch inertia multiplier 35. |
| Locomotive Scroll | v5 (bundled, class `vP`) | `data-module-scroll="main"` instantiates `new vP({ lenisOptions: {} … })` | Writes `--progress` on `[data-scroll-css-progress]`, fires `data-scroll-call` callbacks, sets scroll-direction classes. |
| GSAP | not visible (bundled, alias `Nt`) | `Nt.timeline`, `Nt.to`, `Nt.from`, `Nt.set`, `Nt.ticker.add`, `Nt.utils.mapRange` | Hover shuffle, ring camera, team camera, Barba transitions, render ticker. |
| Three.js | not visible (bundled) | `WebGLRenderer`, `GLTFLoader`, `OrbitControls`, `PMREMGenerator` | Ring (`ring.compressed.glb` + HDRI) and team canvas (28 rigged GLB characters). |
| Barba.js | not visible (bundled, `@barba/core`) | `app__212dabc9.js` | Default transition `{ name: "default", leave, enter }`; not exercised on a single-page load. |
| Swiper | not visible (bundled) | `new NT(container, { loop: true … })` | Not used on the homepage. |
| FilePond | 4.30.4 | license header in `css/main__29fe7204.css` | Contact-page uploads; not on the homepage. |
| focus-trap | not visible (bundled) | `Header` module | Traps focus over header + mobile menu. |
| CookieConsent | v3 (bundled) | `data-cookie-consent-config` on `<body>` | Cookie banner and preferences modal, themed with page tokens. |
| Matomo | self-hosted | inline `_paq` script | Analytics. |
| Google reCAPTCHA | v3 | `gstatic.com` script tag | Contact form. |
| Google Analytics (gtag) | — | inline script | `analytics_storage: denied` by default. |
| Cloudflare Web Analytics | 2024.11.0 | beacon script | RUM. |

In-house modules observed (`data-module-*` → class): `load` (page-load orchestrator), `cookie-consent`, `hovers` (letter shuffle), `header` (menu toggler, focus trap, Escape), `home-hero` (`is-over-home-hero`), `video-inview` (play/pause), `ring` (3D ring), `featured-links` (hover image), `team-canvas` (3D characters), `newsletter-toggler`, `newsletter-modal`, `copy-to-clipboard`, `video-modal`, `grid-helper` (Ctrl+G column overlay, developer tool).

### Build allowances

- **Allowed:** Three.js **r128** UMD from `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (global `THREE`), loaded with `defer` before `script.js`. r128 is chosen because it still ships a UMD build on cdnjs; use only core classes that exist in r128 (`WebGLRenderer`, `PerspectiveCamera`, `Scene`, `Group`, `TorusGeometry`, `OctahedronGeometry`, `CylinderGeometry`, `SphereGeometry`, `ConeGeometry`, `BoxGeometry`, `MeshStandardMaterial`, `AmbientLight`, `HemisphereLight`, `DirectionalLight`, `Spherical`, `Vector3`, `Clock`). Set `renderer.outputEncoding = THREE.sRGBEncoding`. No loaders, no addons, no `CapsuleGeometry` (added after r128).
- **Not allowed:** GSAP, Lenis, Locomotive Scroll, Barba, Swiper, jQuery, any font or icon library, any analytics, cookie or captcha script. Everything else is vanilla JS in one IIFE.
- If `window.THREE` is undefined when `script.js` runs (CDN blocked), both 3D scenes switch to their CSS fallbacks and the rest of the page works unchanged.

---

## Animations (Catalog)

### CSS @keyframes

| Name | Used on | Duration | Easing | Iterations | Source |
| --- | --- | --- | --- | --- | --- |
| `preloaderAppear` | `.c-preloader_logo` | 900ms, delay 300ms, `backwards` | `var(--ease-out)` | 1 | observed |
| `flashA` | `.c-flash_a` (🔺) | 2s | `step-end` | infinite | spec (replaces observed `featuredProjectsAllFlash`) |
| `flashB` | `.c-flash_b` (🕳) | 2s | `step-end` | infinite | spec (replaces observed `featuredProjectsAllFlash`) |

Observed but not built: `featuredProjectsAllFlash` (content swap: 0–25% empty, 26–50% `🔺`, 51–75% empty, 76–100% `🕳`, 2s linear infinite), FilePond `spin`, `shake`, `fall`, Lisa case-study `lisaDisclaimerFlash`, `lisaDisclaimerProcedure`, `lisaLoader`, `lisaCursor`, `swiper-preloader-spin`.

```css
@keyframes preloaderAppear {
  from { opacity: 0; transform: scale(0.9); }
  to   { opacity: 1; transform: scale(1); }
}
/* Same timeline as featuredProjectsAllFlash: empty, 🔺, empty, 🕳 */
@keyframes flashA {
  0%   { opacity: 0; }
  26%  { opacity: 1; }
  51%  { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes flashB {
  0%   { opacity: 0; }
  76%  { opacity: 1; }
  100% { opacity: 1; }
}
```

With `animation-timing-function: step-end` each keyframe value holds until the next keyframe, which reproduces the observed discrete swap.

### CSS transitions (observed, carried into the build)

| Selector / state | Property | Duration | Easing |
| --- | --- | --- | --- |
| `.c-preloader` exit | `opacity` | 900ms | `var(--ease-out)` |
| `.c-header`, `.c-header_bg` hide/show | `transform` | 200ms | `var(--ease-out)` |
| `.c-header_bg` | `opacity`, `background-color` | 300ms | `var(--ease-out)` |
| `.c-featured-links_media`, title halves (enter / leave) | `width`, `opacity`, `transform` | 450ms / 200ms | `var(--ease-expo)` |
| `.-external::after`, `.c-list_item::after` | `opacity` | 150ms (spec) | `var(--ease-out)` |
| `.c-newsletter-modal_form` open | `opacity`, `transform` | 300ms | `var(--ease-expo)` |
| `.c-newsletter-modal_form` close | `opacity` 150ms, then `transform` 0s at 150ms | 150ms | `var(--ease-expo)` |
| `.c-newsletter-modal_close` | `transform` | 150ms | `var(--ease-out)` |
| `.c-scrollbar` hover | `transform: scaleX(1.45)` | 150ms (spec) | `var(--ease-out)` |

### JS-driven animations

All timelines are vanilla `requestAnimationFrame` loops or class toggles in the build (the original uses GSAP); times in ms from the trigger.

| Name | Trigger | Steps (start ms · duration ms · target · property from → to · easing) | Source |
| --- | --- | --- | --- |
| Preloader release | `DOMContentLoaded` | 0 · — · `html` · add `.js`, keep `.is-first-loading`; 300 · 900 · `.c-preloader_logo` · `preloaderAppear`; at `max(1200, document.fonts.ready)` · 900 · `.c-preloader` · remove `html.is-first-loading` → opacity 1 → 0 `var(--ease-out)`; +900 · — · `.c-preloader` · `hidden` attribute set | observed (1200ms hold, 0.9s fade) |
| Hover shuffle | `mouseenter`/`focus`/`mouseleave`/`blur` on `[data-hover-shuffle]` | 0, 62.5, 125, 187.5 · — · element text · original → shuffled permutation (new each frame); 250 · — · text → original; `font-kerning: none` for the 250ms | observed (4 × 62.5ms) |
| Header hide | scroll delta > 4px down, `scrollY` > 60 | 0 · 200 · `.c-header`, `.c-header_bg` · `translateY(0)` → `translateY(-60px)` · `var(--ease-out)` | observed |
| Header show | scroll delta < −4px | 0 · 200 · same · `translateY(-60px)` → `0` · `var(--ease-out)` | observed |
| Over-hero blend | hero bottom crosses the header bottom | 0 · 0 · `html` · toggle `.is-over-home-hero` | observed |
| Hero parallax + veil | every scroll frame | `#hero` `--progress` 0..1 → background `translateY(0 → -25vh)` and veil opacity `0 → .75` over the second half of the progress | observed |
| Hero field drift | rAF while hero visible | continuous; blob centers on Lissajous paths (Behavior → Hero field) | spec |
| Ring launch | first time `#ring` intersects ≥ 1% | 0 · 4000 · camera spherical · `{radius: 3.5, phi: 1.02, theta: 1.2}` → `{radius: 7, phi: 1.42, theta: 0}` · easeOutQuint; 0 · 4000 · ring group `position.y` · `-0.35` → `0` · easeOutQuint | observed shape (`power4.out`, 4s, from `radius .5 / phi -.4 / theta 1.2`), values spec |
| Ring spin speed | every scroll frame | `speed = 2` for `p ≤ .5`; `2 → 20` for `p ∈ [.5, 1]` through `cubic-bezier(0.4, 0, 1, 1)`; spin `rad/s = speed × 2π / 60` | observed mapping |
| Team idle spin | rAF while `#team` visible and not dragging | `wrapper.rotation.y += 0.02 × (dt / (1/60))` | observed |
| Team swap | tap (< 250ms, < 10px) or `.c-team_hint` click | 0 · 150 · figure scale · 1 → 0.001 · easeInCubic; 150 · — · swap variant; 150 · 300 · scale · 0.001 → 1 · easeOutBack(1.4) | observed trigger, spec motion |
| Newsletter open | toggler click | 0 · 0 · panel · `visibility: visible`, `.is-opened`; 0 · 300 · form · opacity 0 → 1, `scale(.9) translateY(-10%)` → `scale(1)` · `var(--ease-expo)`; 300 · — · focus input | observed |
| Newsletter close | close, Escape, toggler | 0 · 150 · form · opacity 1 → 0; 150 · 0 · form transform reset; 150 · — · panel `visibility: hidden` | observed |
| Copy feedback | copy click | 0 · 150 · `.c-copy_feedback` · opacity 0 → 1; 2000 · 150 · opacity 1 → 0 | spec |
| Toast | cookie button click | 0 · 300 · `.c-toast` · opacity 0 → 1, `translateY(10px)` → 0; 2400 · 300 · reverse | spec |
| Scroll indicator | scroll | thumb `translateY` follows scroll ratio each frame; bar opacity 1 for 1000ms after last scroll, then 0 over 300ms | spec timing, observed element |

Easing helpers for the JS:

```js
const easeOutQuint = t => 1 - Math.pow(1 - t, 5);   // GSAP power4.out
const easeInCubic  = t => t * t * t;
const easeOutBack  = (t, s = 1.4) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
// cubic-bezier(0.4, 0, 1, 1) — solve x(t) = p by 8 Newton steps, return y(t)
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = t => ((ax * t + bx) * t + cx) * t, Y = t => ((ay * t + by) * t + cy) * t;
  const dX = t => (3 * ax * t + 2 * bx) * t + cx;
  return p => { let t = p; for (let i = 0; i < 8; i++) { const d = dX(t); if (Math.abs(d) < 1e-6) break; t -= (X(t) - p) / d; } return Y(Math.min(1, Math.max(0, t))); };
}
const ringEase = bezier(0.4, 0, 1, 1);
```

### Page transitions

Observed: Barba.js `default` transition — leave waits 250ms, then a GSAP timeline shuffles the text of every leaf text node in the old container (16ms apart, ~160 shuffle calls, `font-kerning: none`), restores the text and swaps; enter runs the reverse on the new container. The language link (`/en` ↔ `/fr`) carries `data-load="false"` and does a full reload. The build is a single page: no page transitions; in-page anchor links scroll natively (`scroll-behavior: smooth` on `html` unless reduced motion, spec).

---

## Behavior & State

All behaviors live in one IIFE in `script.js` (`"use strict"`). Global state object:

```js
const state = {
  reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
  canHover: matchMedia("(hover: hover)").matches,
  lastY: 0, ticking: false,
  menuOpen: false, newsletterOpen: false,
  heroVisible: true, ringVisible: false, teamVisible: false,
  ringProgress: 0, ringLaunched: false,
  teamVariant: -1
};
```

### Bootstrap

- **Elements:** `document.documentElement`, all sections.
- **Steps:** (1) replace `no-js` with `js` on `<html>`; (2) set `--vh`; (3) init hover shuffle, header, menu, hero progress, hero field, featured rows (no JS needed beyond touch rule), newsletter, copy, toast, scroll indicator; (4) init 3D scenes if `window.THREE` exists, else add `.no-webgl` to `<html>`; (5) start the preloader release.
- **Edge cases:** every `querySelector` result is null-checked; a missing element disables only its own behavior. Errors inside a 3D init are caught (`try { … } catch (e) { html.classList.add("no-webgl"); }`) — `console.error` is allowed only inside that `catch`.

### Viewport unit (`--vh`)

- **Pseudo-code:** `const setVh = () => root.style.setProperty("--vh", innerHeight / 100 + "px"); setVh(); addEventListener("resize", debounce(setVh, 100));` (observed technique).
- **Edge case:** on iOS the URL bar changes `innerHeight` during scroll; only update on `resize` events whose width changed or whose height changed by more than 120px (spec) to avoid the hero jumping.

### Preloader

- **State:** `html.is-first-loading` present from the server markup.
- **Pseudo-code:**
  ```js
  const hold = new Promise(r => setTimeout(r, state.reduced ? 0 : 1200));
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.all([hold, fonts]).then(() => {
    root.classList.remove("is-first-loading");
    setTimeout(() => preloader.hidden = true, state.reduced ? 0 : 900);
  });
  ```
- **Safety:** a hard timeout of 4000ms removes the class even if `fonts.ready` never resolves (spec).
- **No-JS:** `.no-js .c-preloader { display: none; }`.
- **Reduced motion:** no `preloaderAppear`, no hold; the preloader fades in 150ms then disappears.

### Hover shuffle

- **Elements:** `[data-hover-shuffle]` (header links, CTA, button labels) and the featured half-title spans `[data-hover-shuffle-child]` (shuffled when their row is hovered).
- **Init:** for each element store `el.dataset.label = el.textContent`, set `aria-label` on the nearest interactive ancestor if it has none, and lock `min-width` to `el.getBoundingClientRect().width` (re-measure on `resize` after fonts load).
- **Shuffle function (observed algorithm: Fisher–Yates over the characters):**
  ```js
  function shuffleText(s) {
    const chars = s.split(""), idx = [];
    chars.forEach((c, i) => { if (c.trim()) idx.push(i); });   // keep spaces and NBSPs in place
    const letters = idx.map(i => chars[i]);
    for (let i = letters.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [letters[i], letters[j]] = [letters[j], letters[i]]; }
    idx.forEach((pos, k) => chars[pos] = letters[k]);
    return chars.join("");
  }
  function run(el) {
    if (state.reduced || el._shuffling) return;
    el._shuffling = true; el.style.fontKerning = "none";
    const label = el.dataset.label; let frame = 0;
    const tick = () => {
      if (frame < 4) { el.textContent = shuffleText(label); frame++; el._t = setTimeout(tick, 62.5); }
      else { el.textContent = label; el.style.fontKerning = ""; el._shuffling = false; }
    };
    tick();
  }
  ```
- **Events:** `mouseenter`, `mouseleave` (only when `state.canHover`), `focus`, `blur` on the element's interactive ancestor; featured rows call `run` on both halves on `mouseenter`/`mouseleave` of the row.
- **Edge cases:** glyphs such as `↗`, `→`, `®` are shuffled like letters only if they are in the label text; labels with an `aria-hidden` emoji child are not shuffle targets (the build never puts emoji inside a shuffle element). A re-trigger during a running shuffle is ignored. On `pagehide` all timers are cleared.

### Header (scroll direction and over-hero)

- **Elements:** `html`, `#site-header`, `.c-header_bg`, `#hero`.
- **State classes on `html`:** `is-scrolling-down`, `is-scrolling-up`, `is-over-home-hero`, `has-menu-opened`.
- **Pseudo-code (one rAF-throttled scroll handler shared with hero progress and the scroll indicator):**
  ```js
  function onScrollFrame() {
    const y = scrollY, dy = y - state.lastY;
    if (y <= 60) { root.classList.remove("is-scrolling-down", "is-scrolling-up"); }
    else if (dy > 4 && !state.menuOpen && !header.contains(document.activeElement)) { root.classList.add("is-scrolling-down"); root.classList.remove("is-scrolling-up"); }
    else if (dy < -4) { root.classList.add("is-scrolling-up"); root.classList.remove("is-scrolling-down"); }
    state.lastY = y;
    root.classList.toggle("is-over-home-hero", hero.getBoundingClientRect().bottom > 60);
    updateHeroProgress(); updateRingProgress(); updateScrollbar();
    state.ticking = false;
  }
  addEventListener("scroll", () => { if (!state.ticking) { state.ticking = true; requestAnimationFrame(onScrollFrame); } }, { passive: true });
  ```
- **Initial state:** run `onScrollFrame()` once on load (page may be restored mid-scroll).
- **Edge cases:** keyboard focus moving into the header removes `is-scrolling-down` (focus listener on the header). Anchor-link jumps count as scroll and may hide the header — acceptable (observed behavior).

### Hero scroll progress

- **Formula (observed Locomotive Scroll semantics):** `p = clamp((innerHeight - rect.top) / (innerHeight + rect.height), 0, 1)` where `rect` = `#hero.getBoundingClientRect()`. At page top with a 900px viewport and 900px hero, `p = 0.5`, so `--mapped-progress = 0`.
- **Write:** `hero.style.setProperty("--progress", p.toFixed(4))`. CSS derives `--mapped-progress: max(0, calc((var(--progress) - 0.5) / 0.5))`.
- **Effect:** background `translate3d(0, calc(-25vh * var(--mapped-progress)), 0)`; veil `opacity: calc(var(--mapped-progress) * .75)`.
- **Reduced motion:** keep the veil, drop the translate (`transform: none`).
- **Visibility:** `state.heroVisible = rect.bottom > 0` pauses the hero field when false.

### Hero field (stand-in for the hero video)

- **Elements:** `canvas#hero-canvas` inside `.c-home-hero_video`.
- **Setup:** 2D context; size = canvas CSS box × `min(devicePixelRatio, 2)`; resize with the window (debounced 100ms).
- **Draw per frame (time `t` in ms):**
  1. `fillStyle = "#111111"` (`--color-hero-base`), fill the canvas.
  2. Three radial gradients, drawn with `globalCompositeOperation = "source-over"`:
     | Blob | Color (stop 0 → stop 1) | Radius | Center x | Center y |
     | --- | --- | --- | --- | --- |
     | A | `#312DFB` α 1 → α 0 | `0.55 × max(w, h)` | `w × (0.30 + 0.18 × sin(t × 0.00011))` | `h × (0.70 + 0.12 × cos(t × 0.00013))` |
     | B | `#DA382E` α 0.95 → α 0 | `0.42 × max(w, h)` | `w × (0.72 + 0.15 × cos(t × 0.00009 + 1.3))` | `h × (0.38 + 0.14 × sin(t × 0.00012 + 0.4))` |
     | C | `#E8E4DC` α 0.9 → α 0 | `0.30 × max(w, h)` | `w × (0.58 + 0.22 × sin(t × 0.00007 + 2.1))` | `h × (0.82 + 0.10 × cos(t × 0.00010 + 0.8))` |
     Gradient stops: `0` full color, `0.65` color at α 0. (`createRadialGradient(cx, cy, 0, cx, cy, r)`.)
  3. A horizontal light band (spec, reads like a camera pan): `fillStyle = "rgba(232, 228, 220, 0.08)"`, rect `x = ((t × 0.02) % (w + 400)) − 400`, `y = 0`, width 400, full height.
  4. Headline scrim (spec, required for contrast): `const top = h - (content.offsetHeight + 40) * dpr;` fill a vertical linear gradient from `y = top - 200 * dpr` (`rgba(17, 17, 17, 0)`) to `y = top` (`rgba(17, 17, 17, 0.85)`), then a solid `rgba(17, 17, 17, 0.85)` rect from `top` to `h`. `content` = `.c-home-hero_content`. This keeps every pixel under the difference-blended headline at or below `#31302F`, so the inverted text stays ≥ 8.4:1 (Accessibility).
- **Loop:** rAF while `state.heroVisible && !document.hidden`; stop otherwise; resume on visibility change.
- **Reduced motion:** draw one frame at `t = 0` and stop.
- **Failure:** if `getContext("2d")` returns null, `.c-home-hero_video` keeps the CSS `hero-poster` background (always present underneath the canvas).
- **Why these colors:** the headline is white with `mix-blend-mode: difference`; above the scrim the footage shows its full colors (blue, red, warm light), and the headline, inverted against the darkened field under it, shifts between near-white, pale yellow and pale cyan as the blobs drift — the observed effect of a headline that inverts against moving footage, without losing legibility.

### Mobile menu

- **Elements:** `.c-header_menu-toggler`, `#mobile-menu`, `#site-header`.
- **Open:** `state.menuOpen = true; html.classList.add("has-menu-opened"); toggler.setAttribute("aria-expanded", "true"); toggler.textContent = copy menu.close; document.body.style.overflow = "hidden"; first menu link focus();`
- **Close:** reverse; focus returns to the toggler.
- **Focus trap (observed: header + menu):** on `keydown` Tab while open, compute focusable elements in `[header, menu]` (`a[href], button:not([disabled])` that are visible); wrap from last to first and first to last.
- **Escape:** closes (observed).
- **Link click inside the menu:** close, then let the anchor navigate.
- **Resize ≥ 1025px while open:** close without moving focus.
- **No-JS:** the toggler is hidden (`.no-js .c-header_menu-toggler { display: none; }`) and the footer nav serves as navigation.

### Featured rows

- Pure CSS hover (`@media (hover: hover)`), plus JS shuffle of the halves.
- **Touch (`hover: none`):** the media slot stays closed; the whole row is a single tap target (overlay link). No hover-only content is lost because the project name is in the accessible name.
- **Keyboard:** `:focus-within` on the row opens the media slot and pauses the CTA flash.

### Ring scene (stand-in for the 3D diamond ring)

- **Elements:** `#ring` box (5:7), `canvas.c-ring_canvas`, `.c-ring_fallback`.
- **Renderer:** `new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })`, `setPixelRatio(Math.min(devicePixelRatio, 2))`, `setClearColor(0x000000, 0)`, `outputEncoding = THREE.sRGBEncoding`, size = box size.
- **Camera:** `PerspectiveCamera(30, w / h, 0.1, 50)`; position from a `THREE.Spherical` (`radius`, `phi`, `theta`) around the origin, `lookAt(0, 0, 0)` every frame. Initial (pre-launch) values = the launch "from" values.
- **Scene graph:** `group` (`rotation.x = 0.35`) → `band`: `TorusGeometry(1, 0.08, 32, 128)`, `MeshStandardMaterial({ color: 0xE8E4DC, metalness: 0.35, roughness: 0.3 })`; `stone`: `OctahedronGeometry(0.32, 0)`, `scale.y = 1.25`, `position.y = 1.36`, `MeshStandardMaterial({ color: 0xFFFFFF, metalness: 0, roughness: 0.05, flatShading: true, transparent: true, opacity: 0.9 })`; `setting`: `CylinderGeometry(0.16, 0.22, 0.14, 6)` at `position.y = 1.1`, same material as the band.
- **Lights:** `AmbientLight(0xFFFFFF, 0.5)`; `DirectionalLight(0xFFFFFF, 1.1)` at `(3, 4, 5)`; `DirectionalLight(0x312DFB, 0.6)` at `(-4, -2, 2)` (spec blue rim, ties the object to the page accent).
- **Launch:** on first intersection (IntersectionObserver, threshold 0.01): tween spherical and `group.position.y` per the catalog (4000ms easeOutQuint). Reduced motion: jump to the end values.
- **Spin:** every frame `group.rotation.y += speedRad × dt` with `speedRad = speed × 2π / 60` and `speed` from the scroll mapping (`p ≤ .5 → 2`; else `2 + 18 × ringEase((p - .5) / .5)`), where `p` is `#ring`'s progress (same formula as the hero). Reduced motion: `speed = 0` after launch (static object).
- **Loop:** single shared rAF loop for both 3D scenes; each scene renders only while visible (IntersectionObserver) and the tab is visible.
- **Resize:** update renderer size and camera aspect from the box.
- **Fallback (`.no-webgl` or init error):** hide the canvas; `.c-ring_fallback` shows recipe `ring-fallback`.

### Team scene (stand-in for the 3D team characters)

- **Elements:** `#team` (portrait 3:4), `canvas.c-team_canvas`, `.c-team_fallback`, `button.c-team_hint`.
- **Renderer:** as the ring (alpha, antialias, DPR ≤ 2, sRGB).
- **Camera:** `PerspectiveCamera(35, w / h, 0.1, 50)` at `(0, 1.2, 5.6)`, `lookAt(0, 1.0, 0)`.
- **Lights:** `HemisphereLight(0xFFFFFF, 0xE8E4DC, 0.9)`; `DirectionalLight(0xFFFFFF, 0.8)` at `(2, 3, 4)`.
- **Figure (one `THREE.Group` called `wrapper`, rebuilt per variant):**
  | Part | Geometry | Position | Material color |
  | --- | --- | --- | --- |
  | Body | `CylinderGeometry(0.55, 0.7, 1.4, 40)` | `y = 0.7` | `shirt` |
  | Neck | `CylinderGeometry(0.16, 0.18, 0.2, 24)` | `y = 1.48` | `skin` |
  | Head | `SphereGeometry(0.46, 40, 32)` | `y = 1.95` | `skin` |
  | Eyes ×2 | `SphereGeometry(0.045, 12, 12)` | `x = ±0.15, y = 2.0, z = 0.42` | `0x000000` |
  | Hair | per variant (below) | on the head | `hair` |
  | Accessory | per variant | — | per variant |
  All `MeshStandardMaterial({ roughness: 0.7, metalness: 0 })`.
- **Variants (8, spec; all fictional):**
  | # | Shirt | Skin | Hair | Hair shape | Accessory |
  | --- | --- | --- | --- | --- | --- |
  | 0 | `0x312DFB` | `0xF1C7A5` | `0x1A1A1A` | half-sphere cap `SphereGeometry(0.48, 40, 16, 0, 2π, 0, π/2)` at `y = 2.0` | none |
  | 1 | `0xDA382E` | `0xD69E78` | `0x6B4530` | cap + bun `SphereGeometry(0.18)` at `y = 2.5` | none |
  | 2 | `0x000000` | `0xA8724E` | `0x1A1A1A` | fringe `BoxGeometry(0.8, 0.2, 0.5)` at `y = 2.3, z = 0.1` | glasses: two `TorusGeometry(0.11, 0.02, 8, 24)` at the eyes, `0x000000` |
  | 3 | `0xE8E4DC` | `0x6B4530` | `0x1A1A1A` | none | beanie `ConeGeometry(0.5, 0.5, 32)` at `y = 2.45`, `0xDA382E` |
  | 4 | `0x312DFB` | `0xD69E78` | `0xE8E4DC` | half-sphere cap | glasses |
  | 5 | `0x000000` | `0xF1C7A5` | `0xDA382E` | cap + bun | none |
  | 6 | `0xDA382E` | `0xA8724E` | `0x1A1A1A` | fringe | none |
  | 7 | `0xE8E4DC` | `0xF1C7A5` | `0x6B4530` | half-sphere cap | beanie `0x312DFB` |
- **On enter view (observed "random model on canvas enter"):** each time `#team` becomes visible pick a random variant different from the current one.
- **Idle:** `wrapper.rotation.y += 0.02 × dt × 60` (observed rate) when not dragging; reduced motion: no idle spin.
- **Drag (observed OrbitControls: rotate only, polar angle clamped to `[0.3π, 0.6π]`):** `pointerdown` → capture; `pointermove` → `rotation.y += dx × 0.01`, `rotation.x = clamp(rotation.x + dy × 0.005, -0.31, 0.31)` (±0.1π around level = the observed polar clamp); `pointerup` → release. `touch-action: pan-y` on the canvas so vertical page scroll still works on touch (spec; the original disables touch handling with `data-team-canvas-no-touch`).
- **Tap (observed):** if `pointerup` comes < 250ms after `pointerdown` and the pointer moved < 10px → swap variant (catalog "Team swap"). `.c-team_hint` click → same swap.
- **Fallback:** `.c-team_fallback` recipe `team-fallback`; the hint button is hidden in fallback mode.

### Newsletter

- **Elements:** `.c-footer_newsletter-toggler`, `#newsletter`, its close button, form, input, feedback.
- **Open:** `panel.classList.add("is-opened"); toggler.setAttribute("aria-expanded", "true");` after 300ms focus the input (immediately with reduced motion).
- **Close:** remove `is-opened`, `aria-expanded="false"`, return focus to the toggler. Triggers: close button, Escape (while focus is inside the panel), toggler.
- **Submit:** `preventDefault()`; trim value; valid if `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`. Invalid → `input.setAttribute("aria-invalid", "true")`, feedback copy `newsletter.invalid` with class `-error`. Valid → panel `.is-loading` for 600ms (spec), then remove it, clear the input, remove `aria-invalid`, feedback copy `newsletter.success`. No network request is made.
- **Edge cases:** typing after an error removes `aria-invalid` and clears the message.

### Copy to clipboard

- **Pseudo-code:** `btn.addEventListener("click", async () => { try { await navigator.clipboard.writeText(btn.dataset.copy); show(copy.footer.copied); } catch (e) { show(copy.footer.copy_fail); } });` — `show` writes the text into `.c-copy_feedback`, adds `.is-visible`, removes it after 2000ms.
- **No clipboard API (insecure context):** the `catch` path shows `footer.copy_fail`; the address stays visible and selectable.

### Cookie toast

- `.c-footer_cookie` click → `.c-toast` text copy `toast.cookies`, add `.is-visible`, remove after 2400ms. No storage is written.

### Scroll indicator

- **Thumb size:** `th = Math.max(40, innerHeight * innerHeight / document.documentElement.scrollHeight)`.
- **Thumb position:** `y = (scrollY / (scrollHeight - innerHeight)) × (innerHeight - th)`; `thumb.style.transform = translateY(y px)`.
- **Visibility:** add `.is-active` (opacity 1) on scroll; remove 1000ms after the last scroll; keep while hovered.
- Hidden on `(hover: none)` and when `scrollHeight <= innerHeight`. Not draggable in the build (spec; native scrolling handles input).

### Resize and visibility

- One debounced (100ms) `resize` handler: `setVh`, re-measure shuffle widths, resize both 3D renderers and the hero canvas, close the menu if `innerWidth >= 1025`.
- `visibilitychange`: pause all rAF loops when hidden.
- `matchMedia("(prefers-reduced-motion: reduce)")` change: update `state.reduced` and stop or start loops accordingly.

---

## Assets

Original assets are listed for reference only. The build MUST NOT download, hotlink or embed any of them.

### 3D models

| Asset | Observed path | Used by | Build |
| --- | --- | --- | --- |
| Diamond ring | `/assets/3d/ring.compressed.glb` | Ring module (home summary) | Primitive stand-in (Behavior → Ring scene) |
| Studio HDRI | `/assets/3d/studio_blur_small.jpg` | Ring environment (PMREM) | Not used; lights only |
| Team characters ×28 | `uploads/team/3d/<name>-rigged.compressed.glb` (one per team member, comma-separated in `data-team-canvas-models`) | Team canvas (home about) | 8 primitive variants (Behavior → Team scene); no real people are represented |

The model files were not captured in the dump (URLs only).

### Fonts

| Family | Weights | Format(s) | Size | Self-hosted? | Build substitute |
| --- | --- | --- | --- | --- | --- |
| PPLocomotiveNew Light | single (declared 400) | woff2, woff | 67.3 KB / 84.5 KB | yes, `/assets/fonts/` | Hanken Grotesk 300 (Google Fonts) |
| HelveticaNowDisplay Regular | 400 | woff2, woff | 41.6 KB / 60.2 KB | yes, `/assets/fonts/` | Inter Tight 400 (Google Fonts) |

Both `font-display: swap`; static files, no variable axes.

### Images

| Observed file | Type / size | Role | Build |
| --- | --- | --- | --- |
| `poster_desktop.png` | PNG 1920×1080, 541 KB | Hero video poster | CSS recipe `hero-poster` |
| Featured thumbnails (4) | 300×176–300×190 (referenced via `data-src`, 10×6 placeholder captured) | Hover thumbnails between title halves | CSS recipes `thumb-1` … `thumb-4` |
| Shop images (2) | JPEG 1440×1640 (10×11 placeholders captured) | Shop tiles | Inline SVG recipes `tee`, `cap` on `--color-hero-c` |
| Favicons | PNG 16, 32, 180px | Browser icons | Data-URI SVG favicon (Head) |
| Open Graph image | PNG 1200×630 | Social card | Not used |

Observed loading effect: lazy images start `image-rendering: pixelated` from a tiny placeholder and swap to the full image ("depixelate") when 15% in view. The build has no raster images, so the effect is not reproduced.

### SVGs & icons

- One inline SVG in the original: the wordmark logo in the preloader (`viewBox="0 0 246.5033 33.28001"`). Not recreated; the build uses the plain-text wordmark.
- `safari-pinned-tab.svg` mask icon (monochrome). Not used.
- No icon system: Unicode glyphs only (Iconography).

### Audio & video

| Observed | Notes | Build |
| --- | --- | --- |
| Hero video, MP4 H.264 1080p via Vimeo progressive URL, `muted loop playsinline`, play/pause by in-view module | 16:9, cover fit | 2D canvas hero field + `hero-poster` CSS fallback |
| Video modal (Vimeo iframe) | not triggered on the homepage | Not built |

No audio.

### Substitution plan for the build

| Original asset | Recipe name | Exact recipe |
| --- | --- | --- |
| Hero video | hero field | 2D canvas per Behavior → Hero field (base `#111111`, blobs `#312DFB`, `#DA382E`, `#E8E4DC`, light band, headline scrim). |
| Hero poster | `hero-poster` | `background: linear-gradient(0deg, rgba(17, 17, 17, 0.85) 0, rgba(17, 17, 17, 0.85) 220px, rgba(17, 17, 17, 0) 420px), radial-gradient(60% 70% at 25% 70%, #312DFB 0%, rgba(49, 45, 251, 0) 70%), radial-gradient(45% 55% at 75% 35%, #DA382E 0%, rgba(218, 56, 46, 0) 70%), radial-gradient(40% 50% at 60% 85%, #E8E4DC 0%, rgba(232, 228, 220, 0) 70%), #111111;` written with the tokens: `var(--color-hero-a)` etc. for the solid stops (the transparent stops stay as `rgba(…, 0)`). |
| Featured thumbnail 1 | `thumb-1` | `linear-gradient(135deg, #312DFB 0%, #312DFB 45%, #E8E4DC 45%, #E8E4DC 100%)` |
| Featured thumbnail 2 | `thumb-2` | `radial-gradient(circle at 30% 40%, #DA382E 0 28%, rgba(218, 56, 46, 0) 29%), #111111` |
| Featured thumbnail 3 | `thumb-3` | `repeating-linear-gradient(90deg, #000000 0 6px, #E8E4DC 6px 14px)` |
| Featured thumbnail 4 | `thumb-4` | `linear-gradient(180deg, #E8E4DC 0%, #E8E4DC 60%, #312DFB 60%, #312DFB 100%)` |
| Diamond ring | `ring-fallback` (no WebGL) | `.c-ring_fallback { position: absolute; inset: 0; display: none; }` → `.no-webgl .c-ring_fallback { display: block; }` with `::before` circle (`width: 70%; aspect-ratio: 1; left: 15%; top: 32%; position: absolute; border: 10px solid var(--color-hero-c); border-radius: 50%;` — the one allowed round shape besides the scrollbar thumb, because it depicts a ring) and `::after` diamond (`width: 22%; aspect-ratio: 1; left: 39%; top: 20%; position: absolute; background: var(--color-ink); transform: rotate(45deg);`). |
| Team character | `team-fallback` (no WebGL) | `.no-webgl .c-team_fallback { display: grid; place-items: end center; position: absolute; inset: 0; background: linear-gradient(180deg, #FFFFFF 0%, #E8E4DC 100%); }` containing two stacked blocks drawn with pseudo-elements: body (`width: 50%; height: 42%; background: var(--color-blue);`) and head (`width: 30%; aspect-ratio: 1; border-radius: 50%; background: #D69E78; margin-bottom: 4%;`). The skin hex `#D69E78` is declared as `--color-skin: #D69E78;` in `:root` (spec token). |
| White tee photo | `tee` | Inline SVG `viewBox="0 0 200 220"`, `fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"`: path `M62 18 L22 42 L36 84 L56 74 L56 202 L144 202 L144 74 L164 84 L178 42 L138 18 Q100 40 62 18 Z`, path `M80 30 Q100 44 120 30`. |
| Sand cap photo | `cap` | Inline SVG `viewBox="0 0 200 220"`, same stroke: path `M40 130 Q40 60 100 60 Q160 60 160 130 Z`, path `M40 130 Q20 132 16 148 Q60 162 100 162 Q140 162 184 148 Q180 132 160 130`, path `M100 60 L100 46`. |
| Logo SVG | wordmark | Text `Locomotive®` in `var(--font-display)`; never a traced path. |
| Favicon | favicon | Data-URI SVG: 32×32 black square with a 9px-radius `#DA382E` circle (Head). |

All hex values in this table MUST live in `:root` as tokens in the build (`--color-hero-*`, `--color-skin`); recipes reference the tokens.

---

## Motion & Interaction

### Principles

- **One dominant curve:** `cubic-bezier(0.215, 0.61, 0.355, 1)` (`--ease-out`, GSAP power2.out port) for preloader, header, scrollbar and small UI. **One sharper curve:** `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-expo`) for the featured hover and the newsletter form (observed).
- **Durations (observed):** 150ms micro, 200ms header, 300ms panel/background, 450ms hover enter / 200ms leave, 600ms scrim, 900ms preloader, 4s ring launch.
- **Motion is typographic:** letters shuffle, words part to reveal an image, the header slides away; there are no fade-up section reveals (observed: no whole-section reveal on scroll).
- **Scroll drives state, not spectacle:** the hero parallax and veil, ring speed and header direction are functions of scroll position; nothing auto-plays except the hero footage, the ring's slow spin, the team idle turn and the CTA flash.

### Specific behaviors

- **Link hover:** underline appears (no color change); display-size links switch to a dashed underline.
- **Button hover:** label underline + shuffle; icon nudges 4px right (spec).
- **Featured hover:** thumbnail opens between the two halves (0.45s), closes in 0.2s.
- **List hover:** arrow fades in (150ms).
- **Section reveal on scroll:** none (observed).
- **Preloader:** black screen, wordmark scales 0.9 → 1 and fades in, held ≥ 1.2s, then the overlay fades out over 0.9s.
- **Page transition:** none in the build (observed Barba transitions are multi-page only).
- **Custom cursor:** none (observed absent on the homepage).
- **Smooth scroll:** the original runs Lenis (`lerp 0.1`). The build uses native scrolling (spec): smooth-scroll hijacking is not reproduced.
- **Ring:** slow spin (30s per revolution at rest) accelerating to 3s per revolution as the summary scrolls out.

### Reduced motion

Observed: the original honors `prefers-reduced-motion` only in the cookie banner and Lisa case-study widgets; Lenis, GSAP and Three.js keep running. The build does better:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  .c-home-hero_background { transform: none !important; }
  .c-flash_a { opacity: 0 !important; }
  .c-flash_b { opacity: 1 !important; }
}
```

JS (reads `state.reduced`): no hover shuffle, no preloader hold, hero field draws one static frame, ring jumps to its launch end state and does not spin, team figure does not idle-spin and swaps without the scale animation, newsletter focuses the input immediately.

---

## Responsive Behavior

| Name | Media query | Grid | Key token changes (observed) |
| --- | --- | --- | --- |
| Mobile | `@media (max-width: 699px)` | 4 cols, gutter 10px, margin 20px | `--fs-h1` 36px, `--fs-medium` 18px, `--fs-huge` 40px |
| Tablet | `@media (min-width: 700px) and (max-width: 1024px)` | 8 cols, gutter 20px, margin 20px | `--fs-h1` 50px, `--fs-medium` 24px, `--border-size` 1px |
| Desktop | `@media (min-width: 1025px)` | 12 cols, gutter 20px, margin 40px | `--border-size` 2px |
| Desktop L | `@media (min-width: 1600px)` | 12 | root 17px |
| Desktop XL | `@media (min-width: 2000px)` | 12 | root 19px |
| Desktop XXL | `@media (min-width: 2400px)` | 12 | root 21px |
| Touch | `@media (hover: none)` | — | hover-only effects off (below) |

Per-section changes:

| Section | ≤ 699px | 700–1024px | ≥ 1025px |
| --- | --- | --- | --- |
| Header | logo + toggler only | logo, glyph, CTA, toggler | logo, glyph, nav, CTA |
| Mobile menu | available | available | never shown |
| Hero | height `min(100 × --vh, 80vw)` (300px at 375); H1 36px | H1 50px | H1 70px |
| Summary | stacked (Blueprint §5); ring 2 cols beside text | inner on columns 3–6, footer 2 cols | scattered composition on columns 4–11 |
| Featured | titles 40px, row padding 20px | titles `7.6389vw`, row padding 10px | titles `7.6389vw` (110px at 1440) |
| About | statement 36px; visual full width; caption hidden | visual 4 of 8 cols; caption hidden | visual 6 of 12 cols, caption visible |
| Extras | lists stacked; tiles 2-up at full width | Articles full; Culture + Store side by side; tiles full width | 3 lists side by side; tiles on columns 7–12 |
| Footer | main-menu links hidden, CTAs visible; social + external 2-up | main full width (4-col sub-grid); social + external 2-up | main 6 cols, social 3, external 3 |
| Newsletter input | 36px | 50px | 70px |

Rules:

- **320px:** at a 320px-wide viewport nothing may overflow horizontally (`document.documentElement.scrollWidth === 320`). Long words in the about statement and the footer address use `overflow-wrap: anywhere`; featured halves are ≤ 10 characters; the newsletter input uses `min-width: 0`.
- **Touch equivalents:** `@media (hover: none)` — featured media slot stays closed; list arrows always visible; shop tile media does not scale; shuffle runs on neither tap nor focus; the scroll indicator is hidden; team drag uses pointer events with `touch-action: pan-y`.
- **Landscape phones:** hero height formula already caps at `80vw`; no extra rule.
- **Very wide:** at 2400px the root is 21px, so `rem`-based sizes grow (H1 98px) while `--fs-huge` stays `7.6389vw` (183px).

---

## Content & Voice

- **Tone (observed):** confident, technical, restrained; plain declarative sentences; the work is the pitch. Personality comes from emoji punctuation and small easter eggs (the flashing CTA glyphs), not from adjectives.
- **Person:** first-person plural ("we", "our") in statements; imperative two-word CTAs.
- **Sentence length:** short to medium; the one long statement (about block) is two to three sentences, ~40 words.
- **Capitalization (observed):** sentence case for statements and list labels; title case only for short names (projects, products, two-word summary phrases).
- **Punctuation (observed):** no em dashes in visible copy; arrows `→` / `↗` / `↓` carry direction; `(n)` counts in parentheses; `®` after the wordmark.
- **CTA vocabulary class:** one or two words, verb or noun. The build's CTA strings are in the deck.
- **Numbers:** years as `2016–2026` (en dash), prices as `32 USD` (amount, space, ISO code).

### Copy deck for the build

Every visible or announced string in the build. All strings are original to this spec; project, product and place names are fictional; the address, phone (555 range) and email (`.example` domain) are fictional. `" / "` in the Text column separates parts (name / first half / second half; label / meta; title / price; line 1 / line 2); Chars counts each part. `{name}` is replaced with the row's project name. Emoji are decorative and MUST be wrapped in `aria-hidden="true"` spans.

| Key | Where | Text | Chars |
| --- | --- | --- | --- |
| `meta.title` | `<title>` | Locomotive · sample homepage build | 34 |
| `meta.description` | meta description | A one-page study of an editorial agency homepage: light display type, hairline rules, letter-shuffle links and a scroll-driven hero. | 132 |
| `skip.label` | skip link | Skip to content | 15 |
| `brand.name` | header logo inner span | Locomotive | 10 |
| `brand.wordmark` | preloader, hero line 1 | Locomotive® | 11 |
| `header.logo_label` | logo link aria-label | Locomotive, back to top | 23 |
| `header.glyph` | header centre glyph | 🔘 | 1 |
| `header.nav_label` | header nav aria-label | Primary | 7 |
| `nav.work` | nav, menu, footer | Work | 4 |
| `nav.studio` | nav, menu, footer | Studio | 6 |
| `nav.careers` | nav, menu, footer | Careers | 7 |
| `nav.shop` | nav, menu (+ ↗) | Shop | 4 |
| `nav.cta` | header CTA, menu, footer | Say hello | 9 |
| `menu.open` | toggler (closed) | Menu | 4 |
| `menu.close` | toggler (open) | Close | 5 |
| `menu.label` | mobile nav aria-label | Mobile navigation | 17 |
| `menu.lang` | menu footer, footer list | Français | 8 |
| `menu.location` | menu footer glyph line | MTL ↘ | 5 |
| `hero.glyph_lead` | hero line 1, before wordmark | 🔶 | 1 |
| `hero.tagline` | hero line 2 | Independent studio for digital-first brands | 43 |
| `hero.glyph_trail` | hero line 2, after tagline | 🔜 | 1 |
| `summary.aria` | summary section aria-label | Studio timeline | 15 |
| `summary.label` | summary corner label | (Est. Montréal) | 15 |
| `summary.word_a` | summary word A | Ten Years | 9 |
| `summary.word_b` | summary word B | In Motion | 9 |
| `summary.word_c` | summary word C | 2016–2026 | 9 |
| `summary.cta` | summary button | Our timeline | 12 |
| `work.title` | featured H2 | Selected work | 13 |
| `work.items[0]` | row 1 name / a / b | Harbor Kite / Harbor / Kite | 11 / 6 / 4 |
| `work.items[1]` | row 2 name / a / b | Mosswood Labs / Mosswood / Labs | 13 / 8 / 4 |
| `work.items[2]` | row 3 name / a / b | Ferro Brewing / Ferro / Brewing | 13 / 5 / 7 |
| `work.items[3]` | row 4 name / a / b | Quiet Atlas / Quiet / Atlas | 11 / 5 / 5 |
| `work.items[n].link_label` | row link aria-label | Open the {name} project | 23 |
| `work.all` | CTA row name / a / b | See all projects / All / Projects | 16 / 3 / 8 |
| `work.all.link_label` | CTA row aria-label | See all projects | 16 |
| `about.aria` | about section aria-label | About the studio | 16 |
| `about.glyph_lead` | about statement lead | 🟠 | 1 |
| `about.statement` | about H1-size statement | Tools change every season. What stays is the people holding them: a compact team of designers and developers who build brand systems and web experiences by hand, one client at a time, for the audience that actually shows up. | 224 |
| `about.glyph_trail` | about statement trail | 🔛 | 1 |
| `about.caption` | about caption (2 lines) | Room at the table / for sharp makers | 17 / 16 |
| `about.cta_studio` | about button 1 | Studio | 6 |
| `about.cta_careers` | about button 2 | Careers | 7 |
| `about.hint` | team hint button | Shuffle the crew | 16 |
| `extras.title` | extras H1 left | Odds & Ends | 11 |
| `extras.count` | extras H1 right | (13) | 4 |
| `extras.articles.title` | overline 1 | Articles | 8 |
| `extras.articles.items[0]` | row label / meta | Why we still write vanilla JS / Essay · 2025 | 29 / 12 |
| `extras.articles.items[1]` | row label / meta | A studio built around a long table / Space · 2024 | 34 / 12 |
| `extras.articles.items[2]` | row label / meta | Designing the scroll, not the page / Craft · 2024 | 34 / 12 |
| `extras.articles.items[3]` | row label / meta | Notes from a week without meetings / Culture · 2023 | 34 / 14 |
| `extras.articles.items[4]` | row label / meta | Type first, grid second / Craft · 2023 | 23 / 12 |
| `extras.articles.items[5]` | row label / meta | What a good handoff looks like / Process · 2022 | 30 / 14 |
| `extras.culture.title` | overline 2 | Culture | 7 |
| `extras.culture.items[0]` | row label / meta | Field trip journal / Photo · 2025 | 18 / 12 |
| `extras.culture.items[1]` | row label / meta | The studio playlist / Audio · 2025 | 19 / 12 |
| `extras.culture.items[2]` | row label / meta | Friday critique, explained / Video · 2024 | 26 / 12 |
| `extras.store.title` | overline 3 | Store | 5 |
| `extras.store.items[0]` | row label / meta | Studio tee, white / 32 USD | 17 / 6 |
| `extras.store.items[1]` | row label / meta | Studio cap, sand / 24 USD | 16 / 6 |
| `extras.shop[0]` | tile 1 title / price | Studio Tee, White / 32 USD | 17 / 6 |
| `extras.shop[0].link_label` | tile 1 aria-label | Buy the white studio tee, 32 US dollars | 39 |
| `extras.shop[1]` | tile 2 title / price | Studio Cap, Sand / 24 USD | 16 / 6 |
| `extras.shop[1].link_label` | tile 2 aria-label | Buy the sand studio cap, 24 US dollars | 38 |
| `extras.shop_cta` | tile CTA (+ →) | Add to bag | 10 |
| `footer.nav_label` | footer nav aria-label | Footer | 6 |
| `footer.menu_title` | main menu title (hidden) | Menu | 4 |
| `footer.privacy` | main menu item | Privacy | 7 |
| `footer.cookies` | main menu CTA 1 | Cookie preferences | 18 |
| `footer.newsletter` | main menu CTA 2 (+ ↓) | Newsletter | 10 |
| `footer.social_title` | social title | Social | 6 |
| `footer.social` | social items ×5 | Instagram / LinkedIn / Behance / GitHub / Vimeo | 9 / 8 / 7 / 6 / 5 |
| `footer.external_title` | external title | Elsewhere | 9 |
| `footer.external` | external items ×4 (+ ↗) | Field notes / Type lab / Studio radio / Archive | 11 / 8 / 12 / 7 |
| `footer.glyph_place` | address lead glyph | 📍 | 1 |
| `footer.address` | address line (fictional) | 88 Rue Exemple, / Montréal (QC) | 29 |
| `footer.phone` | phone line (fictional) | +1 555 010 0199 | 15 |
| `footer.email` | email line (fictional) | hello@studio.example | 20 |
| `footer.copied` | copy feedback | Copied | 6 |
| `footer.copy_fail` | copy failure | Copy unavailable | 16 |
| `footer.copyright` | copyright | ©2026 Locomotive, sample build | 30 |
| `newsletter.close` | panel close (after ×) | Close | 5 |
| `newsletter.title` | panel title (hidden) | Studio newsletter | 17 |
| `newsletter.label` | input label (hidden) | Email address | 13 |
| `newsletter.placeholder` | input placeholder | you@domain.example | 18 |
| `newsletter.submit` | submit button | Sign up | 7 |
| `newsletter.success` | feedback success | Almost done: check your inbox to confirm. | 41 |
| `newsletter.invalid` | feedback error | That address looks incomplete. Try again. | 41 |
| `toast.cookies` | toast text | Sample build: this page sets no cookies. | 40 |

Copy rules:

- The featured halves MUST be rendered exactly as split in the deck (first half / second half); the visually hidden `h3` carries the full name.
- `extras.count` MUST equal the number of list rows plus tiles in the Extras section (6 + 3 + 2 + 2 = 13).
- No string from the original homepage may be used except one-word interface labels that any site would use (navigation names, open/close, the language name) and the wordmark.

---

## Information Architecture

Observed routes linked from the homepage: `/en` (home), `/en/work`, `/en/agency`, `/en/careers`, `/en/contact`, `/en/privacy-policy`, `/fr` (French mirror, full reload), plus external properties (merch store, an annual-trip journal, a multi-year retrospective microsite, the open-source smooth-scroll library site, six long-form articles on a blogging platform, five social profiles).

Build (one page, in-page anchors only):

| Link | Target |
| --- | --- |
| Logo, `menu.lang` (placeholder) | `#top` |
| `nav.work`, featured rows, summary CTA | `#work` |
| `nav.studio`, `nav.careers` | `#agency` |
| `nav.shop`, list rows, shop tiles | `#extras` |
| `nav.cta`, about Careers button, address line, social and external items | `#contact` |
| About Studio button | `#summary` |
| `footer.privacy` | `#contact` |

No link in the build leaves the page: no `target="_blank"` and no external `href`. The only non-anchor link is `tel:` on the phone line, allowed because the number is fictional.

---

## Accessibility

Contrast (computed, WCAG 2.x relative luminance):

| Text | Background | Ratio | Where | Result |
| --- | --- | --- | --- | --- |
| `#000000` | `#FFFFFF` | 21.00 | all body text, headings, rules | AAA |
| `#FFFFFF` | `#000000` | 21.00 | preloader, skip link, toast | AAA |
| `#FFFFFF` | `#312DFB` | 7.24 | mobile menu (v1 estimated 8.0) | AAA |
| `#6B6B6B` | `#FFFFFF` | 5.33 | list meta, newsletter placeholder | AA |
| `#DC143C` | `#FFFFFF` | 4.99 | newsletter error text and rule | AA |
| `#000000` | `#E8E4DC` | 16.56 | shop tile drawings | AAA |
| `#CECFD0` (inverted) | `#31302F` (lightest scrim area) | 8.44 | hero headline, worst case over the warm blob | AAA (large text) |
| `#E9E9C9` (inverted) | `#1C1B36` | 13.47 | hero headline over the blue blob | AAA |
| `#D7EEEE` (inverted) | `#2E1716` | 13.88 | hero headline over the red blob | AAA |
| `rgba(0, 0, 0, 0.5)` ≈ `#808080` | `#FFFFFF` | 3.95 | disabled button only (exempt) | — |
| `#000000` | `#DA382E` | 4.59 | `primary` theme in the original (v1 estimated 5.4); not used in the build | AA |

Without the hero scrim the inverted headline would fall to ~1.1:1 over the warm blob; the scrim is therefore REQUIRED (Behavior → Hero field, step 4).

- **Focus visible:** the original uses `outline-style: auto; outline-width: 10px; outline-offset: 5px; outline-color: var(--color)` and removes it on header links. The build uses one rule everywhere: `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }` (2px solid `currentColor`, 5px offset), `:focus:not(:focus-visible) { outline: none; }`. Overlay links (featured rows, shop tiles) use a negative offset (`-6px`) so the ring is not clipped. Header links keep the ring.
- **Skip link:** first focusable element, `href="#main"`, `main` has `tabindex="-1"`.
- **Landmarks:** `header`, `nav` ×3 with distinct `aria-label`s (`header.nav_label`, `menu.label`, `footer.nav_label`), `main`, `footer`, `address`.
- **Headings:** one `h1` (hero). `h2`: Selected work, Odds & Ends, footer menu titles, newsletter title. `h3`: featured project names (visually hidden), overline titles, shop tile titles. No skipped levels inside a section.
- **Mobile menu:** `aria-expanded` and `aria-controls` on the toggler; focus moves to the first link on open, is trapped across header + menu, Escape closes and returns focus to the toggler; `body` scroll locked while open.
- **Newsletter:** `role="dialog"` (non-modal) labelled by its hidden title; focus to the input on open; Escape and the close button close it and return focus to the toggler; feedback in an `aria-live="polite"` region; `aria-invalid` on error; the input has a real `label`.
- **Hover shuffle:** each shuffled element's interactive ancestor gets an `aria-label` with the original text so screen readers never hear scrambled letters; shuffle never runs under reduced motion.
- **Decorative content:** emoji spans, canvases, fallbacks, CTA flash glyphs, the scrollbar indicator and the featured title duplicate are `aria-hidden="true"`. The featured row's accessible name comes from the overlay link's `aria-label` (`work.items[n].link_label`).
- **3D scenes:** decorative; the team swap has a real button (`about.hint`) so the interaction is not pointer-only.
- **Targets:** header links get `padding-block: 18px` (spec) so each hit area is ≥ 24px tall; footer items have `line-height: 1.2` at ≥ 18px font, ≥ 24px rows.
- **Language:** `<html lang="en">`; the `Français` link has `lang="fr"`.
- **Reduced motion:** full rule set in Motion & Interaction; the original only honored it in the cookie banner.
- **No-JS:** content, links and the footer remain usable; preloader and toggler hidden; 3D boxes show their CSS fallbacks (`.no-js .c-ring_fallback, .no-js .c-team_fallback { display: block; }` plus `.no-js .c-team_fallback { display: grid; }`).

---

## Build Specification

### Files

- `showcase/html/locomotive/index.html` — links `../../css/locomotive/style.css` and `../../js/locomotive/script.js` (two levels up, exactly).
- `showcase/css/locomotive/style.css` — order: `:root` tokens + breakpoint token overrides (Design Tokens, verbatim) → reset/base (`*, *::before, *::after { box-sizing: border-box; }`, `html { font-size: 15px; font-synthesis: none; -webkit-font-smoothing: antialiased; }`, `body { margin: 0; background: var(--color-bg); color: var(--color); font: var(--fw-sans) var(--fs-body)/var(--lh-body) var(--font-sans); }`, `::selection`) → utilities (`.o-container`, `.o-grid`, `.u-screen-reader-text`, `.skip-link`) → type (`.c-heading.-h1`, `.-h2`, `.-huge`, `.o-text.-medium`) → components (Components order) → sections in DOM order → state classes (`is-first-loading`, `is-over-home-hero`, `is-scrolling-*`, `has-menu-opened`, `is-opened`, `no-js`, `no-webgl`) → keyframes → media queries (699, 700–1024, 1025, 1600, 2000, 2400, `hover: none`) → reduced motion.
- `showcase/js/locomotive/script.js` — one IIFE, `"use strict"`, no modules, no libraries except the global `THREE` when present.

### Head

```html
<!doctype html>
<html lang="en" class="no-js is-first-loading" data-theme="default">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Locomotive · sample homepage build</title>
  <meta name="description" content="A one-page study of an editorial agency homepage: light display type, hairline rules, letter-shuffle links and a scroll-driven hero.">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23000000'/%3E%3Ccircle cx='16' cy='16' r='9' fill='%23DA382E'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300&family=Inter+Tight:wght@400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/locomotive/style.css">
</head>
```

The two `<script defer>` tags go at the end of `<body>` in this order: Three.js r128 from cdnjs, then `../../js/locomotive/script.js` (DOM skeleton). `theme-color` `#FFFFFF` is observed (web manifest).

### Repository test constraints

`tests/run-tests.js` requires: the three files; doctype and title; at
least one `<section>` or `<main>`; at least 3 colors in the CSS; at least
one `@media` query; at least one font reference; `node --check` passes;
HTML ≥ 100 lines, CSS ≥ 300 lines, JS ≥ 100 lines; no `console.error`
outside a `catch` block.

### Build order

1. Write `index.html` from the DOM skeleton and Head, filling every string from the Copy deck (with emoji in `aria-hidden` spans). Validate that every id referenced by `href`, `aria-controls` and `aria-labelledby` exists.
2. Paste the Design Tokens block verbatim at the top of `style.css`; add base, `::selection`, `.o-container`, `.o-grid`, `.u-screen-reader-text`, `.skip-link`, focus rules.
3. Type classes: `.c-heading.-h1`, `.-h2`, `.-huge`, `.o-text.-medium`; check at 1440px that an H1 computes to 70px Hanken Grotesk 300.
4. Header, header bar and mobile menu (CSS for all states incl. `is-over-home-hero`, `is-scrolling-down`, `has-menu-opened`).
5. Hero: box, clip-path, fixed background, veil, content with difference blend, `hero-poster` CSS fallback.
6. Summary scattered composition (desktop), then its 700–1024 and ≤ 699 variants; ring box with `ring-fallback`.
7. Featured rows: rules, centered huge titles, media slot hover, CTA flash keyframes, overlay links.
8. About: statement, portrait team box with `team-fallback`, caption, buttons, hint button.
9. Extras: title with count, three overlines with lists, shop grid with SVG tiles.
10. Footer: menus grid, newsletter panel (closed and open states), coords block, copyright; scroll indicator and toast.
11. Responsive pass: every breakpoint in the Responsive tables; verify 320px has no horizontal overflow.
12. JS core: bootstrap, `--vh`, preloader release, shared scroll frame (header direction, over-hero, hero progress, scroll indicator), hover shuffle, menu with focus trap, newsletter, copy, toast.
13. JS canvas: hero field with scrim; pause/resume; reduced-motion single frame.
14. JS 3D: ring scene and team scene behind a `window.THREE` check and `try/catch`; shared rAF loop with visibility gating.
15. Reduced-motion and no-JS passes, then run `node tests/run-tests.js` and the Acceptance Criteria.

### Do not

- Do not center the hero H1 or the about statement; both are left-aligned. Only the featured row titles are centered.
- Do not use Instrument Serif, Inter, any serif, or the original family names (`PPLocomotiveNew`, `HelveticaNowDisplay`) in a font stack; use exactly Hanken Grotesk 300 and Inter Tight 400.
- Do not use any weight other than 300 (display) and 400 (sans); no bold, no italic, no `<strong>` styling.
- Do not add `border-radius` (except the scrollbar thumb, the ring fallback circle and the fallback head) or any `box-shadow`.
- Do not add colors outside `:root`; do not use the red `#DA382E` anywhere visible except the favicon, the hero field and the fallback/variant recipes.
- Do not copy the original copy, project names, product names, street address, phone number or email; the earlier cheap build reused all of them. Use the Copy deck.
- Do not link to the original's store, microsites, social profiles or the French site; every link stays in-page (`tel:` excepted).
- Do not load GSAP, Lenis, Locomotive Scroll, Barba or any CDN other than Google Fonts and the Three.js r128 file on cdnjs.
- Do not hotlink the original video, poster, GLB models or images, and do not trace the logo SVG.
- Do not remove focus outlines on header links (the original does); every interactive element shows the 2px focus ring.
- Do not hide content behind scroll-reveal opacity: no section starts at `opacity: 0`.
- Do not let the hero headline sit on raw blob colors without the scrim (contrast falls to ~1.1:1).
- Do not shuffle text that contains emoji, and never announce shuffled text (set `aria-label` with the original).
- Do not keep the summary's absolute word positions below 700px; switch to the stacked layout.
- Do not make the team box landscape; it is portrait 3:4 (`padding-bottom: 133.33%`).
- Do not leave `console.error` outside a `catch` block.

---

## Acceptance Criteria

All checks are pass/fail. Viewports: 1440×900 desktop, 768×1024 tablet, 375×812 mobile, 320×640 minimum.

### Visual

- [ ] At 1440×900, `body` computes `background-color: rgb(255, 255, 255)` and `color: rgb(0, 0, 0)`.
- [ ] At 1440×900, `#hero h1` computes to 70px, family starting `"Hanken Grotesk"`, weight 300, line-height 77px, left edge at x = 40px.
- [ ] At 1440×900, `#hero` is 900px tall; at 375×812 it is 300px tall (`min(100 × --vh, 80vw)`).
- [ ] At 1440×900, the first featured row title computes `font-size` 110px (±1px), line-height 110px, and is horizontally centered in the row.
- [ ] At 1440×900, every `.c-featured-links_item` has a 2px solid `#000000` top border; at 768×1024 it is 1px.
- [ ] At 1440×900, `.c-button` computes 26px Inter Tight 400, `border-top-width: 2px`, `padding: 10px 0`, no background, `border-radius: 0px`.
- [ ] No element in the page computes a `box-shadow` other than `none` (check with `getComputedStyle` over all elements).
- [ ] No element computes `font-weight` other than 300 or 400.
- [ ] `#ring` box at 1440×900 is 210×294px (5:7) and its left edge is at x = 730px (column 7).
- [ ] `#team` box at 1440×900 is 670px wide and 893px (±1px) tall.
- [ ] At 1440×900 with the mobile menu forced open via the class, `#mobile-menu` background is `rgb(49, 45, 251)` and its links are 70px Hanken Grotesk 300 in white.
- [ ] The `#extras` title shows the left text and `(13)` on the same baseline at opposite edges.

### Structure

- [ ] Exactly one `h1`, inside `#hero`.
- [ ] Section order inside `main`: `#hero`, `#summary`, `#work`, `#agency`, `#extras`; `footer#contact` follows `main`.
- [ ] `#work` contains 5 `li.c-featured-links_item`, the last with class `-cta`; each has a visually hidden `h3` and an overlay link with a non-empty `aria-label`.
- [ ] `#extras` contains 11 `.c-list_row` and 2 `.c-shop-tile` (13 items).
- [ ] The footer contains three `.c-footer_menu` blocks (`-main`, `-social`, `-external`) and one `address.c-footer_coords`.
- [ ] No `href` starts with `http` and no element has `target="_blank"`.
- [ ] No text node contains the original's street name, phone number, email domain or client names (grep the HTML).
- [ ] `index.html` loads only `fonts.googleapis.com`, `fonts.gstatic.com` and `cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` as external resources.

### Behavior

- [ ] On load, `#preloader` is visible for ≥ 1.2s, then fades out over 0.9s and is `hidden`; `html` no longer has `is-first-loading`.
- [ ] Hovering a header link changes its text at least once within 250ms and restores the exact original text by 300ms.
- [ ] Scrolling down 200px from y = 300 adds `is-scrolling-down` to `html` and `#site-header` translates to −60px; scrolling up 20px adds `is-scrolling-up` and returns it to 0.
- [ ] At scroll 0, `html` has `is-over-home-hero` and the header computes `mix-blend-mode: difference`; after scrolling past the hero the class is gone and `.c-header_bg` opacity is 1.
- [ ] Scrolling to y = 450 at 1440×900 sets `#hero` `--progress` to ≈ 0.75 and the veil opacity to ≈ 0.375.
- [ ] Hovering a featured row (non-CTA) grows `.c-featured-links_media` from 0 to ≈ 150px wide (1.36em at 110px) within 0.5s.
- [ ] Clicking the newsletter toggler sets `aria-expanded="true"`, makes `#newsletter` visible and moves focus to `#newsletter-email`; Escape closes it and returns focus to the toggler.
- [ ] Submitting `abc` shows `newsletter.invalid` in `rgb(220, 20, 60)` with `aria-invalid="true"`; submitting `a@b.co` shows `newsletter.success` and clears the input.
- [ ] Clicking the email button shows the copy feedback for ~2s (or the failure text where the clipboard API is unavailable) and logs no uncaught error.
- [ ] With `window.THREE` blocked, `html` gets `no-webgl`, both CSS fallbacks are visible, and no uncaught error is thrown.
- [ ] Clicking `.c-team_hint` changes the team figure variant (canvas pixels differ) or, in fallback mode, the button is hidden.

### Responsive

- [ ] At 320×640, `document.documentElement.scrollWidth` equals 320 at every scroll position.
- [ ] At 375×812, the header shows only the logo and the toggler; `#hero h1` computes 36px; featured titles 40px.
- [ ] At 375×812, `.c-home-summary_word.-b` and `.-c` compute `position: static`.
- [ ] At 768×1024, the header nav is hidden, the toggler is visible, `#hero h1` computes 50px and `.c-button` 24px.
- [ ] At 768×1024, the about caption is hidden and the team box spans columns 1–4 of 8.
- [ ] Resizing from 768px with the menu open to 1200px closes the menu and removes `has-menu-opened`.
- [ ] Under `(hover: none)` emulation, list arrows are visible without hover and the scroll indicator is hidden.

### Accessibility

- [ ] The first Tab from page load focuses the skip link, which is visible on focus and moves focus to `main`.
- [ ] Every focusable element shows a 2px solid outline with 5px offset (featured and shop overlay links: −6px) on keyboard focus, including header links.
- [ ] With the mobile menu open, Tab and Shift+Tab never leave header + menu; Escape closes it and focus returns to the toggler, whose `aria-expanded` is `false`.
- [ ] Shuffle targets expose their original text through `aria-label` on the interactive element.
- [ ] Every emoji in the page is inside an element with `aria-hidden="true"`.
- [ ] Under `prefers-reduced-motion: reduce`: no shuffle, preloader gone within 0.2s, hero canvas static, ring not spinning, no CSS animation longer than 0.01ms.
- [ ] axe (or Lighthouse) reports no color-contrast violation; the hero headline area samples ≤ `#31302F` under the text.
- [ ] `#newsletter-email` has an associated `label`, and the feedback paragraph has `aria-live="polite"`.

---

## Sources

- Homepage (observed surface) — https://locomotive.ca/en
- Dump: `tools/tmp/locomotive/playwright/homepage.html` (rendered DOM), `css/main__29fe7204.css` (styles), `js/app__212dabc9.js` and `js/vendors__dd3d66e6.js` (scripts), `fonts/`, `images/`, `svgs/`, `other/site__4513a0f5.webmanifest`. Scraped 2026-06-19.
- v1 spec of this file (2026-06-20) — all observed values above come from it.
- Cheap build `showcase/{html,css,js}/locomotive/*` — used only to identify drift (Do not list).
- Substitute fonts — https://fonts.google.com/specimen/Hanken+Grotesk and https://fonts.google.com/specimen/Inter+Tight
- Three.js r128 (build dependency) — https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js

---

## Changelog

- 2026-12-18 — v2 rewrite by design.md-gen v2: build-ready format (tokens, blueprint, components with states, catalogs, behaviors, substitution plan, original copy deck, build spec, acceptance criteria). Resolved: header 60px (not 64), team box portrait 3:4, display face treated as a light grotesk (Hanken Grotesk 300) because its fallback chain ends in `sans-serif`, measured contrast ratios (blue/white 7.24, red/black 4.59). Removed the real address, phone, email, client names and external links. Added hero scrim, skip link, focus rings, reduced-motion rules.
- 2026-06-20 — Initial draft by design.md-gen (from `tools/tmp/locomotive/` dump, scraped 2026-06-19T20:00:18Z).
