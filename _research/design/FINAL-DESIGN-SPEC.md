# STEADY TIRE SUPPLY — FINAL DESIGN SPECIFICATION

**Status:** Approved for build. Supersedes all three bake-off directions.
**Sits under:** `_research/00-MASTER-BRIEF.md` (approved 2026-07-24).
**Relationship to the master brief:** the master brief decides *strategy, IA, copy, claims, commerce
and security*. This document decides *the visual and interaction system*. Where a bake-off direction
disagrees with the master brief, the master brief wins and this document says so out loud. Where the
master brief is silent (component visual specs, motion, iconography, the image system, dark mode),
this document is the decision.

**Date:** 2026-07-25
**Winner:** `fable`, with grafts. See §1.

---

## §1. THE DECISION

### 1.1 Score table as judged

| Direction | Average | Brand | Usability | Survives no photography | Buildability | Spread | Floor |
|---|---:|---:|---:|---:|---:|---:|---:|
| **opendesign** | **7.30** | 7.0 | 7.4 | 7.2 | 7.6 | 0.6 | 7.0 |
| **fable** | **7.25** | 7.2 | 6.5 | 7.5 | 7.8 | 1.3 | 6.5 |
| **claude-design** | **6.50** | 7.0 | 5.5 | 8.0 | 5.5 | 2.5 | 5.5 |

### 1.2 The winner: FABLE

**FABLE wins.** The 0.05 that separates the top two is noise, so the tie breaks on risk, and the
risk weighting in this brief is not flat. The one thing most likely to sink this project is not
brand and it is not filtering: it is that the client opens the site on a phone in front of his sales
team, sees product slots that read as unfinished, and loses confidence before a single buyer arrives.
Photography risk is therefore weighted hardest, buildability second, usability third, brand craft
fourth, because brand craft is the only one of the four that is cheap to iterate after launch.

On the hardest-weighted lens, fable scores highest of the two contenders (7.5 vs 7.2). More
decisively than the number: opendesign's answer to no-photography is *broken on every instance it
renders*. Its signature cross-section places the datum label at `y = base + 13 = 131` inside a
`viewBox="0 0 200 130"`, so the bottom third of the glyph row is clipped by the SVG root and the
label reads `RTM FI ANGF` instead of `RIM FLANGE`. I reproduced that on the homepage hero and on the
product page main figure in a clean browser, and by the judges' count it repeats across roughly 270
instances. Alongside it, opendesign hardcodes `Photo slot · empty` into all four homepage category
cards and stacks `PHOTO PENDING / IN-BOX PENDING / FITTED PENDING` on the PDP. That is a *concept*
failure, defended in its own rationale as "a credibility asset, not an apology." It is an apology,
it is printed eight times on two pages, and it is precisely the failure mode the brief warned
against. Fable's equivalent surface, the PDP section plate, is the single best artifact produced in
the entire bake-off: a genuine drafted section with a hatched rim flange, `MASS 1.00 OZ = 28 G`,
`OEM-COMPLIANT COATING` and `T CLIP` callouts, dimension lines, registration corners, and a spec
footer reading `MATERIAL ZINC (Zn) · FINISH COATED · PACK 25 PCS / BOX`. It reads as finished. It
never apologises. It holds at 390px, which I verified.

Three further findings decided it, all of which required reading the files rather than the scores.
First, **fable is the only direction that obeys the master brief's hard claim rules**: zero green
anywhere (opendesign ships `#1B7A47` and `#5BC98B`; claude-design ships `#7BD48A`), and zero invented
founding year (opendesign prints `Est. 2005`, claude-design prints `Est. 2004` and `since 2004`, and
the fact that they guessed *different years* is the proof that neither was sourced). Master brief
§0.4 and §2.3 make both of these launch blockers, and fable is the only direction that would clear
the launch checklist unedited on either count. Second, **fable has zero dead links**; opendesign has
thirty, pointing at `#adhesive`, `#tpms` and `#lugnuts` targets that exist on none of its three
pages, which means three of four product ranges are unreachable from its own primary navigation.
Third, **buildability**: fable scored highest (7.8), and its catalog renders the same 240 records in
99 KB against opendesign's 182 KB, so there is materially less to port into React.

Fable's one genuine weakness is real and I am not going to pretend otherwise. Usability 6.5 is the
lowest score among the contenders, and its card grid repeats the same size numeral four times across
a row because it groups by nothing. **That specific weakness is fixed by transplanting opendesign's
matrix-first catalog wholesale (§9.1), which is the strongest single piece of engineering in the
bake-off.** Everything else on fable's usability sheet is additive rather than structural: dead
search, no cross-category routing, a non-sticky `thead`, orphaned steppers. Every one of those is
also true of the other two directions, so none of them is a fable penalty. The facet engine works,
the deep link `?material=Zinc&profile=T&size=1.00 oz` resolves to exactly `Tc-100-Zn` (verified), the
Add control is on screen at every viewport (claude-design's is not, at any viewport), and there is
zero horizontal overflow at 390px.

### 1.3 What fable loses, by order of the master brief

Fable's display voice is Barlow Condensed 700 **italic** uppercase. Master brief §2.2 locks
**Archivo + JetBrains Mono** and states plainly: *"The logo is the only italic on the site."*
The brief wins. Archivo's variable width axis supplies the condensed display register from the same
file, so nothing is lost structurally, and an all-italic site standing next to an italic slab
wordmark fights the mark rather than extending it.

This also corrects one judge finding on the record: opendesign was marked down for defining
`.skew{font-style:italic}` and never using it. Against the approved brief that was *compliance*, not
timidity. Fable's italic display is the non-compliant choice, and it is the one thing fable does that
this specification removes.

Fable's brand red `#D2232A` is likewise superseded by `#C2181B` (master brief §0.2), and its
container/rhythm by 1200px / 104-80-64 (master brief §4).

---

## §2. THE EIGHT DESIGN PRINCIPLES

P1 through P7 are carried verbatim from master brief §8. They are approved and are not reopened.
P8 is added by this document because the bake-off proved it was missing.

**P1. The buyer is trying to leave. Help them.**
Every module is judged on whether it shortens the path from "I need a part" to "it is in the cart."
No interstitial splash, no "you might also like" before the buy action, no modal, no carousel, no
chat bubble, no newsletter pop-up on any catalog or PDP route.

**P2. Unit of measure is never implicit. This is a correctness rule, not a style rule.**
Every price renders what it buys. A bare figure next to a per-box figure generates a wrong order, an
RMA and a lost account. Highest-risk detail in the build. See §8 for the law.

**P3. Density is a feature. Tables beat cards for people who are comparing.**
More per screen, not less. The gap between a 64-96px hero and a 13px spec table *is* the industrial
look. Collapse to stacked rows with 44px targets on mobile, never by hiding data.

**P4. One accent, doing one job.**
Red means *interactive*. Every other hierarchy signal is size, weight, ground change or a 1px
hairline. No gradients, no shadows, no bevels.

**P5. Nothing moves when the photography lands.**
Every image slot has a locked `aspect-ratio` and a designed branded empty state before a single photo
exists. Zero CLS is a design constraint, not an engineering one.

**P6. Motion is for state change and orientation. Never for decoration.**
150 to 200ms on hover and focus. No scroll-jacking, no parallax, no reveal animations on catalog
pages, no hover-scale. Honour `prefers-reduced-motion`. Focus states are non-negotiable.

**P7. Every number on the page is defensible, and every claim is falsifiable.**
No adjective survives that a number could replace. No claim ships that someone at STS has not
confirmed operationally. `[NOT CLAIMED]` items never appear, including in placeholder text.

**P8. Ship measured, not asserted. A number nobody re-measured is a number that is wrong.**
*Added 2026-07-25, on the evidence of the bake-off.* All three directions asserted verification in
their own rationale documents and all three were wrong on the same three axes. All three printed
fabricated retail prices while claiming the prices were read from `products.json`. Two asserted zero
contrast failures that measurement disproved. One asserted zero horizontal overflow at 390px while
its hero computed to 925px inside a 390px viewport, a claim that was technically true only because
`body{overflow-x:hidden}` had made the metric meaningless. Therefore: **no visual, accessibility,
performance or data claim enters a review, a rationale or a client message unless it was measured on
the rendered artifact by a script that is committed to the repository and runs in CI.** If a check
can be defeated by the CSS it is checking, it is not a check. The verification suite in §14 is part
of the deliverable, not a nicety.

---

## §3. COLOUR SYSTEM

Adopted verbatim from master brief §2.1. Every ratio below was independently recomputed on
2026-07-25 with the WCAG 2.1 relative-luminance formula and matches the brief's stated figures
exactly. **No hex literal may appear in a component. If a colour is needed that is not in this
table, the token set is wrong and this file changes.**

### 3.1 Tokens

| Token | Hex | Semantic role |
|---|---|---|
| `--sts-red` | `#C2181B` | The one accent. CTA fill, links, active state, focus ring on light, one hero accent. Interactive only. |
| `--sts-red-deep` | `#A31316` | Hover and pressed. Red text that needs weight on a light ground. Also `--sts-out`. |
| `--sts-red-bright` | `#E8483F` | Red on `--sts-ground` and `--sts-ink` only. Never on a light ground. |
| `--sts-ground` | `#0C0C0F` | The dark plate. Hero, wholesale banner, footer, spec-plate interior. |
| `--sts-ink` | `#14151A` | Headings on light. Secondary dark surface. |
| `--sts-body` | `#2A2C33` | Body copy on light. |
| `--sts-muted` | `#5C5F66` | Captions, sub-labels, per-piece figures, table sub-rows. |
| `--sts-dark-muted` | `#A8ABB3` | Secondary text on `--sts-ground`. |
| `--sts-paper` | `#FAFAF8` | Page ground. Warm off-white. **Never pure white for the page.** |
| `--sts-surface` | `#FFFFFF` | Cards, table rows, facet rail, anything lifted off paper. |
| `--sts-hairline` | `#E2E1DC` | Decorative rules only. 1.31:1. Never a functional border, never the sole grouping cue. |
| `--sts-border` | `#8A887F` | Functional borders: inputs, selects, steppers, table cell edges that carry structure. |
| `--sts-in-stock` | `#1F7A45` | The only green on the site. Stock state only, 13px maximum. Always with a word. |
| `--sts-low-stock` | `#8A5A00` | Low stock state. Same rules. |
| `--sts-out` | `#A31316` | Out of stock. Reuses `--sts-red-deep`. No fourth hue. |
| `--sts-info` | `#1F5FA8` | Neutral system notices only. Not a brand colour, not decorative. |

**Material tokens (drawings and element tiles only, never UI chrome):**

| Token | Hex | Applies to | Hatch |
|---|---|---|---|
| `--mat-pb` | `#4A505B` | Lead (Pb) | solid fill |
| `--mat-zn` | `#3C5675` | Zinc (Zn) | 45 degree diagonal |
| `--mat-fe` | `#6B4E2E` | Steel (Fe) | cross-hatch |
| `--mat-pb-dark` | `#8D949F` | Lead on `--sts-ground` | solid fill |
| `--mat-zn-dark` | `#8FA6C4` | Zinc on `--sts-ground` | 45 degree diagonal |
| `--mat-fe-dark` | `#C2A07A` | Steel on `--sts-ground` | cross-hatch |

Material is **triple-encoded, always**: tone plus element symbol plus hatch. It must survive
greyscale, colour blindness and a black-and-white print of a price page.

### 3.2 Verified contrast pairs

Recomputed 2026-07-25. AA normal text requires 4.5:1; AA large (>=24px, or >=18.66px bold) requires
3:1; non-text UI under 1.4.11 requires 3:1.

| Foreground | Background | Ratio | Result |
|---|---|---:|---|
| `--sts-ink` `#14151A` | `--sts-paper` `#FAFAF8` | 17.44:1 | AAA |
| `--sts-ink` `#14151A` | `--sts-surface` `#FFFFFF` | 18.23:1 | AAA |
| `--sts-body` `#2A2C33` | `--sts-paper` `#FAFAF8` | 13.34:1 | AAA |
| `--sts-body` `#2A2C33` | `--sts-surface` `#FFFFFF` | 13.94:1 | AAA |
| `--sts-muted` `#5C5F66` | `--sts-paper` `#FAFAF8` | 6.12:1 | AA |
| `--sts-muted` `#5C5F66` | `--sts-surface` `#FFFFFF` | 6.40:1 | AA |
| `--sts-paper` `#FAFAF8` | `--sts-ground` `#0C0C0F` | 18.69:1 | AAA |
| `--sts-dark-muted` `#A8ABB3` | `--sts-ground` `#0C0C0F` | 8.50:1 | AAA |
| `--sts-red` `#C2181B` | `--sts-paper` `#FAFAF8` | 5.84:1 | AA |
| `--sts-red` `#C2181B` | `--sts-surface` `#FFFFFF` | 6.10:1 | AA |
| `#FFFFFF` | `--sts-red` `#C2181B` | 6.10:1 | AA |
| `--sts-red-deep` `#A31316` | `--sts-paper` `#FAFAF8` | 7.55:1 | AAA |
| `--sts-red-deep` `#A31316` | `--sts-surface` `#FFFFFF` | 7.89:1 | AAA |
| `#FFFFFF` | `--sts-red-deep` `#A31316` | 7.89:1 | AAA |
| `--sts-red-bright` `#E8483F` | `--sts-ground` `#0C0C0F` | 5.05:1 | AA |
| `--sts-in-stock` `#1F7A45` | `--sts-surface` `#FFFFFF` | 5.35:1 | AA |
| `--sts-in-stock` `#1F7A45` | `--sts-paper` `#FAFAF8` | 5.12:1 | AA |
| `--sts-low-stock` `#8A5A00` | `--sts-surface` `#FFFFFF` | 5.93:1 | AA |
| `--sts-info` `#1F5FA8` | `--sts-surface` `#FFFFFF` | 6.44:1 | AA |
| `--mat-pb` `#4A505B` | `--sts-surface` `#FFFFFF` | 8.11:1 | AAA |
| `--mat-zn` `#3C5675` | `--sts-surface` `#FFFFFF` | 7.55:1 | AAA |
| `--mat-fe` `#6B4E2E` | `--sts-surface` `#FFFFFF` | 7.62:1 | AAA |
| `--mat-pb-dark` `#8D949F` | `--sts-ground` `#0C0C0F` | 6.14:1 | AA |
| `--mat-zn-dark` `#8FA6C4` | `--sts-ground` `#0C0C0F` | 7.53:1 | AAA |
| `--mat-fe-dark` `#C2A07A` | `--sts-ground` `#0C0C0F` | 7.69:1 | AAA |
| `--sts-border` `#8A887F` | `--sts-surface` `#FFFFFF` | 3.55:1 | PASS 1.4.11 |
| `--sts-border` `#8A887F` | `--sts-paper` `#FAFAF8` | 3.40:1 | PASS 1.4.11 |
| `--sts-red` (focus ring) | `--sts-paper` `#FAFAF8` | 5.84:1 | PASS 1.4.11 |
| `--sts-red-bright` (focus ring) | `--sts-ground` `#0C0C0F` | 5.05:1 | PASS 1.4.11 |
| `--sts-hairline` `#E2E1DC` | `--sts-surface` `#FFFFFF` | 1.31:1 | Decorative only, exempt |
| **`--sts-red` `#C2181B`** | **`--sts-ground` `#0C0C0F`** | **3.20:1** | **AA large only. Forbidden for body text on dark. Use `--sts-red-bright`.** |

### 3.3 Six enforceable colour rules

1. **Red is for interaction and one hero accent.** Not headings, not borders, not icons, not table
   headers, not badges. If red appears in four places it stops meaning *click here*.
2. **Red never carries small text on a dark ground.** `#C2181B` on `#0C0C0F` measures 3.20:1. Use
   `--sts-red-bright`. This is a computed limit, not a preference.
3. **No green outside `--sts-in-stock`, at 13px or smaller, on stock state only.** Every template
   green is retired. The bake-off shipped green in two of three directions; it does not ship here.
4. **No gradients. No drop shadows. No bevels.** Elevation is hairlines and ground changes. Exactly
   two shadows exist site-wide, both listed in §5.4.
5. **Dark plates bracket a light body.** Hero, wholesale banner and footer are `--sts-ground`. The
   catalog stays bright, because dense tabular data on dark is measurably harder to scan and worse
   to print, and trade buyers print price pages.
6. **Never encode meaning in colour alone.** Material carries a symbol and a hatch. Stock carries a
   dot *and* a word. Coating carries a filled versus outline pill *and* the word. Disabled facets
   carry a struck-through count *and* the number zero.

---

## §4. TYPE SYSTEM

Two families. Variable, self-hosted, subset to Latin, `font-display: swap`. Locked by master brief
§2.2. No third family, ever.

```css
--sts-font-sans: Archivo, "Helvetica Neue", Arial, system-ui, sans-serif;   /* wght 100-900, wdth 62-125 */
--sts-font-mono: "JetBrains Mono", "SF Mono", Menlo, Consolas, monospace;   /* wght 100-800 */
```

Archivo's squared industrial skeleton harmonises with the italic slab wordmark where a neutral
grotesk reads as generic SaaS, and its width axis yields condensed table headers from the same file.
JetBrains Mono is error prevention, not decoration: `PC025-52FE/USA Gp Lp` is dense with `0/O`,
`1/l/I`, `5/S`, `8/B`, and a mis-transcribed part number is an RMA.

Global: `font-variant-numeric: tabular-nums slashed-zero` on `body`. If the client rejects Archivo,
substitute **Inter**. Never Roboto Condensed, Open Sans or Raleway: that is the reference site's
stack and clearing it is the point.

### 4.1 The scale

| Token | Size | Line height | Tracking | Weight / width | Family | Used for |
|---|---|---|---|---|---|---|
| `t-display` | `clamp(44px, 6.4vw, 96px)` | 0.94 | -0.03em | 800 / wdth 105 | sans | Hero H1. One per page. |
| `t-h2` | `clamp(30px, 3.6vw, 52px)` | 1.02 | -0.02em | 700 / wdth 100 | sans | Section headings. |
| `t-h3` | `clamp(22px, 2.4vw, 32px)` | 1.10 | -0.015em | 700 / wdth 100 | sans | PDP H1, module sub-heads. |
| `t-h4` | `20px` | 1.20 | -0.01em | 600 / wdth 100 | sans | Card group titles, accordion heads. |
| `t-h5` | `16px` | 1.25 | +0.01em | 600 / wdth 100 | sans | In-card titles, form section heads. |
| `t-body-lg` | `17px` | 1.60 | 0 | 400 | sans | Hero sub, section intros. Measure 62-68ch. |
| `t-body` | `16px` | 1.60 | 0 | 400 | sans | Default prose. Measure 62-68ch. |
| `t-body-sm` | `14px` | 1.50 | 0 | 400 | sans | Product names in cards, secondary prose. |
| `t-ui` | `15px` | 1.20 | +0.01em | 600 | sans | Buttons, nav links, primary labels. |
| `t-ui-sm` | `13px` | 1.20 | +0.02em | 600 | sans | Small buttons, chip labels, breadcrumb. |
| `t-th` | `12px` | 1.20 | +0.04em | 600 / wdth 87 | sans | Table column headers. UPPERCASE via CSS on an already-uppercase source string. |
| `t-data-xl` | `clamp(32px, 3.6vw, 44px)` | 1.00 | -0.02em | 600 | mono | PDP price, hero readout. |
| `t-data-lg` | `22px` | 1.10 | -0.01em | 600 | mono | Card price, group price range. |
| `t-data` | `15px` | 1.45 | 0 | 500 | mono | Part numbers, table numerics, sizes, gram weights. |
| `t-data-sm` | `13px` | 1.40 | 0 | 400 | mono | Per-piece figures, pack quantities, sub-labels. |
| `t-label` | `11px` | 1.10 | +0.14em | 600 | mono | Eyebrows, spec-plate captions, spec pills. UPPERCASE. |

### 4.2 Type rules

1. **The wide gap is the look.** A 96px hero against a 13px spec table *is* the industrial register.
   Do not compress the range to make the page feel calmer.
2. **The logo is the only italic on the site.** No italic display type, no italic accents, no
   `font-style: italic` in any component. `<em>` in running prose is the sole exception and should be
   rare.
3. **Every part number, size, gram weight, pack quantity, price, dimension and torque figure is set
   in mono.** No exceptions.
4. **The number is data, the unit is language.** `$9.95` in mono, `/ box (25 pcs)` in sans. Never mono
   the whole string, never sans the figure.
5. **Columnar numerals are always mono and always tabular.** Any figure that appears in a column
   beside siblings is mono. A one-off display numeral (a hero readout) may be sans; a column of them
   may not.
6. **Headings are authored in the case they display.** Never author `cATERING` and repair it with
   `text-transform`. The literal source string is what reaches SEO snippets, `og:title`, screen
   readers and any future export.
7. **Never below 11px anywhere. Never below 16px on any `<input>`**, which prevents iOS auto-zoom.
8. `text-wrap: balance` on every heading. `text-wrap: pretty` on lede paragraphs.
9. Product names clamp to two lines with `-webkit-line-clamp: 2` and carry a `title` attribute with
   the full string.

---

## §5. SPACE, GRID, RADII, BORDERS, ELEVATION

### 5.1 Spacing

Strict 4px rhythm. `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 104`.
Nothing outside this scale. Density dial is set high (8/10): this is a working catalog.

**Vertical section rhythm:** `104px` desktop / `80px` tablet (<=1024) / `64px` mobile (<=640),
exposed as `--sts-rhythm`. Carried deliberately from the reference site.

### 5.2 Grid

- **Container:** `1200px` max, exposed as `--sts-container`. The catalog results region may run to
  `1320px` where the facet rail is present; nothing else exceeds 1200.
- **Gutters:** `20px` mobile, `32px` >=900px, `40px` >=1280px.
- **Breakpoints:** `560 · 640 · 768 · 900 · 1024 · 1200`. Applied mobile-first, chosen per component,
  not globally.
- **Catalog:** `264px` sticky facet rail + `minmax(0, 1fr)` results at >=1024px. Below that the rail
  becomes a `<dialog>` bottom sheet driven by a sticky action bar.
- **PDP:** `minmax(0, 1.05fr)` gallery + `minmax(0, 420px)` sticky buy column at >=1024px. Single
  column below, with a fixed bottom buy bar.
- **Every grid and flex child carries `min-width: 0`.** Any intrinsically wide region (variant table,
  matrix table, size ladder) lives inside its own `overflow-x: auto` container.
- **`body { overflow-x: hidden }` is banned.** It is the mechanism by which one direction certified a
  925px hero inside a 390px viewport as passing. Overflow must be visible so it can be caught.

### 5.3 Radii

`0 · 2px · 3px · 4px`. Maximum 4px anywhere. Nothing is pill-shaped, nothing is over-rounded. Inputs
and buttons 3px, cards and plates 4px, chips and spec pills 2px, table cells 0.

### 5.4 Borders and elevation

- Decorative rules: `1px solid var(--sts-hairline)`.
- Functional borders (inputs, selects, steppers, structural table edges): `1px solid var(--sts-border)`.
- Active and selected: `2px solid var(--sts-ink)` or a 2px left rule in `--sts-red` on a table row.
- Focus: `outline: 2px solid var(--sts-red); outline-offset: 2px` on light,
  `--sts-red-bright` on `--sts-ground`. On every interactive element, no exceptions, never removed.
- **Elevation is ground change and hairlines. Exactly two `box-shadow` declarations exist site-wide:**
  the mobile filter FAB and the mobile sticky buy bar, both of which must float above scrolling
  content. Both are `0 -1px 0 var(--sts-border), 0 -8px 24px rgba(12,12,15,.12)`. Any third shadow
  is a review failure.

---

## §6. MOTION

One easing token, three durations. Motion is for state change and orientation.

```css
--sts-ease: cubic-bezier(.2, .7, .3, 1);
--sts-t-fast: 140ms;   /* hover, focus, chip toggle */
--sts-t:      180ms;   /* default state change */
--sts-t-slow: 260ms;   /* sheets, drawers, toasts */
```

### 6.1 What moves

| Element | Movement | Duration |
|---|---|---|
| Buttons, links, chips, rows | `background-color`, `border-color`, `color` only | 140ms |
| Cards on hover (pointer only) | `translateY(-2px)` | 140ms |
| Buttons on active | `translateY(1px)` | 140ms |
| Facet sheet, mobile drawer | `translateY(100%)` to `0` | 260ms |
| Toast | `opacity` + `translateY(8px)` | 260ms, auto-dismiss 4s |
| Accordion | `grid-template-rows: 0fr` to `1fr` | 180ms |
| **The one signature move:** hero balance readout | counts `2.75` down to `0.00` once, damped, on first intersection, then stamps the balanced state | ~2.2s |

Only `transform`, `opacity`, `color`, `background-color` and `border-color` are ever animated.
`transition: all` is banned.

### 6.2 What must NOT move

- **No scroll-triggered reveals on any page.** Content hidden until an `IntersectionObserver` fires
  is content that disappears in print, in a screenshot, in a client PDF and on a slow connection.
  Everything below the fold is visible on load. This is a deliberate reversal of the common pattern.
- **No hover-scale on anything.** It misfires on touch.
- **No carousel, no parallax, no scroll-jacking, no marquee, no auto-advancing anything.**
- **No skeleton shimmer.** See §12.3.
- **The mass bar never animates its width.** It is data, not decoration.
- **No number counters other than the single hero readout.** Prices never count up.
- **Nothing that affects layout.** CLS target is 0, measured, not estimated.
- `@media (prefers-reduced-motion: reduce)` collapses every duration to 0.01ms and renders the hero
  readout pre-settled in its final state with the same caption. The story survives without the
  animation; nothing is hidden or unreachable.

Also honoured: `prefers-contrast: more` (hairlines promote to `--sts-border`, muted text promotes to
`--sts-body`) and `forced-colors: active` (all decorative SVG fills drop to `currentColor`, spec
plates fall back to `CanvasText` borders).

---

## §7. THE NO-PHOTOGRAPHY SYSTEM

This is the part of the brief that decides whether the design works, so it is specified to the pixel.

### 7.1 The correction the bake-off missed

All three directions assumed STS has no imagery. **That premise is wrong.** The 31 extracted catalog
pages at `_research/pdf-assets/cat-01.png` through `cat-31.png` contain real, usable, client-owned
photography today: a full-bleed macro of adhesive segments seated on a rim (`cat-04`), eight
step-by-step application photographs for adhesive and clip-on fitment (`cat-04`), roll, box and shelf
packaging shots (`cat-06`), the EasyPeel retention-force chart, the adhesive selection matrix, and
the part-number decode diagram. Master brief §2.6.3 already says so: *"Do not launch with grey boxes
when real assets exist in the PDF."*

**Client question to raise before extraction:** confirm STS owns or is licensed for every photograph
in the printed catalog. Several application shots have the look of a manufacturer press kit. Do not
extract anything whose provenance is unconfirmed.

### 7.2 The image waterfall

Every image slot on the site resolves through the same four-tier waterfall, in order. The slot never
changes size, at any tier, at any breakpoint.

| Tier | Source | Used for |
|---|---|---|
| **1. Real asset** | Client photography when it lands; extracted and cleaned catalog art today | Hero, category headers, named-feature blocks, how-to resources, packaging views on adhesive PDPs |
| **2. Generated spec drawing** | Runtime SVG from the product record | Every product image slot: 240 clip-ons, 17 adhesive, 48 valves, 65 lug nuts |
| **3. Branded empty state** | STS badge watermark + part number | Anything tier 2 cannot draw (a lug nut with null hex and null thread) |
| **4. Client photography** | Arrives later, drops into the identical slot | Replaces tier 2 or 3 in place, zero layout change |

### 7.3 Locked aspect ratios

Per master brief §2.6.1. Reserved with CSS `aspect-ratio`. **Nothing on the page may resize when
photography lands.**

| Slot | Ratio |
|---|---|
| Product image (card, PDP primary, PDP thumb) | **1 : 1** |
| Category header | 16 : 9 |
| Hero | 21 : 9 desktop, 4 : 5 mobile |
| Named-feature block art | 4 : 3 |

Note this overrules all three directions, which used 3:2, 16:10 and 21:9 for product slots.

### 7.4 The spec plate

The container for tiers 2, 3 and 4. It is a designed drafting sheet, never an empty box.

```
┌──────────────────────────────────────────────┐  <- 4px radius, 1px --sts-border
│ ▛                                          ▜ │  <- registration ticks: 12px L-shapes,
│   SECTION · T-PROFILE CLIP-ON    Tc-100-Zn   │     --sts-red-bright, inset 10px, all 4 corners
│  ─────────────────────────────────────────   │  <- caption bar: t-label, 1px hairline under
│                                              │
│              [ the drawing ]                 │  <- ground --sts-ground
│                                              │     engineering grid 24px, rgba(255,255,255,.045)
│  ─────────────────────────────────────────   │     radial mask, fades to nothing at the edges
│   MATERIAL ZINC (Zn)   FINISH COATED         │  <- spec bar: t-label, --sts-dark-muted
│ ▙            PACK 25 PCS / BOX             ▟ │
└──────────────────────────────────────────────┘
```

Implementation requirements, each of which fixes a defect observed in the bake-off:

1. **The grid and ticks are painted by `::before` / `::after` at `z-index: 0`. Any `<img>` or `<svg>`
   inside sits at `z-index: 1`.** One direction's grid painted *on top of* every injected photograph
   because the grid was positioned and the image was not. Test this by injecting a photo, in CI.
2. **`.plate > img { width:100%; height:100%; object-fit: contain; object-position: center; background: var(--sts-ground); }`**
   `object-fit` appeared zero times across one entire direction; a portrait photo was savagely
   centre-cropped. Contain, always, on the plate ground, so mixed client photography normalises.
3. **The caption bar text is a data field, not a hardcoded string.** `plateCaption(product, tier)`
   returns `SECTION · <PROFILE> CLIP-ON` at tier 2 and `<PRODUCT NAME>` at tiers 1 and 4. One
   direction would still have read `SECTION THROUGH RIM FLANGE · DRAWN FROM SPEC` over an actual
   photograph.
4. **Never print an invented technical claim on the plate.** `SCALE 2:1` is forbidden: the glyph is
   proportional, not scaled, and a tradesperson who measures it will find it wrong. The permitted
   caption is `DRAWN FROM SPEC · NOT TO SCALE`.
5. **No `PHOTO SLOT · EMPTY`, no `PHOTO PENDING`, no `IN-BOX PENDING`, no dashed "coming soon"
   marker, anywhere on the site.** A finished drawing needs no apology. One honest sentence is
   permitted, once, in the PDP spec accordion only:
   *"Parts are drawn from their own specification record. Profile, material and mass are accurate to
   the data."*

### 7.5 The generated drawing, tiered by render size

A single pure function `artFor(product, tier)` returns an SVG string. It is stateless, takes no
theme argument beyond a light/dark flag, and becomes a React component one-for-one.

| Tier | Render width | What it draws | Text inside the SVG |
|---|---|---|---|
| **A — Plate** | >=360px | Full section: rim flange in true section with 45 degree hatch, weight body with material hatch, clip geometry, red dimension line, ghosted datum, callout leaders | Permitted. Minimum computed 11px. |
| **B — Card glyph** | 120-360px | **Clip region only.** viewBox tightened so the clip silhouette fills >=70% of frame height. Body length still proportional to mass. | **None. Zero `<text>` nodes.** All labels move out to HTML beneath the frame. |
| **C — Row mark** | <=64px | **Not a drawing.** A mass bar: a horizontal bar whose width is proportional to grams, plus the profile letter in mono beside it. | n/a |

**Rule B is the single most important line in this section.** Every direction in the bake-off failed
the same way: it drew the full assembly at thumbnail size, so six profiles rendered as six identical
grey smudges and the in-SVG labels degraded to 4-5px illegible noise. Cropping to the clip and
evicting the text solves both at once.

**The discrimination test, run in CI:** render all six profiles at Tier B at 140px, convert to
greyscale, and assert that no two of the six have a pixel-difference below a threshold that a human
reviewer has calibrated once. The acceptance criterion in plain language: *print the six at 120px,
cover the labels, and a person must be able to sort them into six piles.* If they cannot, the
geometry table is wrong, not the test.

**The mass scale, specified:** map `grams` to drawn body length across a range that guarantees the
smallest and largest in a series differ by at least 3x, and that adjacent sizes differ by at least
6px at Tier B render size. One direction used `20 + 46 * norm`, which put 0.25 oz at 20 units and
0.50 oz at 24 units inside a 130-unit viewBox: a 4-unit delta that is invisible on screen and made
its own central claim false. Compute the step from the rendered size, not from the viewBox.

**Colour inside drawings:** only `--mat-*`, `--sts-ground`, `--sts-paper`, `--sts-dark-muted` and
`--sts-red-bright` for the dimension line. No off-token colour. One direction leaked a brass
`#B79A5A` and four greys that appeared in no token table.

**Coverage:** `artFor` must branch on `category` and handle all four. It takes the *product record*
in every case. Two directions hardcoded a single valve and a single lug nut with no parameters, so
65 lug nuts would have rendered 65 identical hexagons, which is exactly the wall-of-placeholders
look the system exists to prevent.

- **Clip-on (240):** `clipProfile` drives flange, lip and hook geometry; `grams` drives body length;
  `material` drives hatch and tone; `coating` drives the outline weight.
- **Adhesive (17):** `sizeLabel` drives segment count in the strip; `profile` (Low / Standard) drives
  segment height; `color` drives tone; `tape` drives the backing tint; `packUnit` (strips / roll)
  drives whether it renders flat or coiled.
- **Valves (48):** `series` and the suffix decode drive stem length and whether a chrome sleeve, cap
  or core is drawn. Base TR number drives rim-hole diameter.
- **Lug nuts (65):** `hex` drives the across-flats dimension of the hexagon; `thread` drives the bore
  and pitch marks; `length` drives the shank. **Where `hex` or `thread` is null (17 and 19 SKUs
  respectively), tier 2 is unavailable and the slot falls through to tier 3.** Do not draw a generic
  hexagon and imply a fitment the data does not support.

### 7.6 The branded empty state (tier 3)

Per master brief §2.6.2, unchanged: `--sts-ground` at 4% opacity as the slot ground, the STS badge
centred at 32% of slot width and 12% opacity, the part number in JetBrains Mono beneath in
`--sts-muted`. It must read as deliberate. It carries no dashed border and no word "empty".

### 7.7 The photography brief this implies

When the client shoots: one background (light neutral grey), one light setup, one shadow, **1:1
crop**, one angle per product family. Approximately 30 family shots, not 370 SKU shots, because the
variant-table architecture means one photo serves twelve part numbers. Consistency matters more than
production value. The frame is already waiting and nothing on any page will move.

---

## §8. THE UNIT-OF-MEASURE LAW

**No judge in the bake-off caught this and all three directions got it wrong. It is the highest-risk
correctness rule in the build (P2).**

`uom` is the authority. It is a required field. Read it; never infer from `packUnit`.

| `uom` | Categories | `priceRetail` means | Per-piece price | Container price | Cart quantity is |
|---|---|---|---|---|---|
| `box` | clip-on (240), adhesive boxes (12) | the **box** price | `priceRetail / packQty` | `priceRetail` | boxes |
| `roll` | adhesive rolls (5) | the **roll** price | `priceRetail / packQty` | `priceRetail` | rolls |
| `piece` | valves (48), lug nuts (65) | the **piece** price | `priceRetail` | `priceRetail * packQty` | bags |

Applying `priceRetail / packQty` to a `uom: piece` record renders `TR413` at `$0.0024` each, which is
nonsense, and `DHW611-005` at `$0.195` for a lug nut, which is wrong by an order of magnitude. That
is exactly what happens if the formula is written once and reused. The existing scaffold at
`src/lib/catalog.js` already implements this correctly in `unitPrice()`; extend it, do not replace it.

**Display law, on every surface, at every size:**
- `uom: box` renders `$9.95 / box (25 pcs)` with `$0.398 ea` always present beneath.
- `uom: roll` renders `$40.95 / roll (715 pcs)` with `$0.057 ea` beneath.
- `uom: piece` renders `$0.24 / piece` with `Supplied 100 pcs / bag` beneath.
- **A bare figure never renders. There is no size, no context and no space constraint that permits
  one.** The per-piece line is never dropped at a breakpoint; if the column will not fit, it folds
  into the cell above it as a sub-label, never disappears.

**The container invariant (master brief §7.3):** a cart quantity is always a count of physical
containers. One "1" is one box, one bag or one roll. Never a loose piece, never a fraction of a pack.
The cart stores `[{sku, containers}]` and never stores prices.

**The pack-size discontinuity, which must be surfaced:** pack size is not constant within a series.
In the un-coated lead REG, AW and MC groups the box switches from 50 pieces to 25 pieces partway up
the size range, so the box price *falls* as the weight gets heavier: `REG-150-Pb` is $16.95 at 50/box
and `REG-175-Pb` is $10.45 at 25/box. It looks like a data error and it is not. Three treatments are
mandatory: a `Pcs / box` column, a per-piece column showing the true monotonic progression, and a
`pack size varies` flag in `--sts-red` on the affected group header. Any design that shows only a box
price actively misleads the buyer here.

### 8.1 Prices in markup

**No price literal may appear in any markup, copy string, SVG `<text>` node, or design comp, ever.**
All three bake-off directions transcribed prices and all three were wrong on all 240 clip-on rows.
Prices render exclusively from the data layer through the single `priceFor()` entry point.
Any price appearing in prose (a category "from" price, a hero range) is a build-time interpolation
from `products.json`, never a typed figure. The from-prices in master brief §4 module 3 are already
stale against the regenerated data; that is the failure mode this rule removes permanently.

`products.json.priceRetail` is the only valid public price source. It is derived from the client's
trade price via per-category markups plus charm snapping (`scripts/build_catalog.py`), which is
deliberately non-invertible, and it is a placeholder the client must replace with real MSRP
(master brief §10.1 Q3). No wholesale figure ships in the guest bundle under any circumstance;
`scripts/verify_no_leak.py` gates the build.

---

## §9. GRAFTS FROM THE LOSING DIRECTIONS

Each item below is a specific idea from `opendesign` or `claude-design` that must be merged into the
fable base, with the merge instruction.

### 9.1 From `opendesign`

| # | Idea | Merge instruction |
|---|---|---|
| **G1** | **Matrix-first catalog.** Group by `seriesCode\|material\|coating\|clipProfile` so 240 SKUs collapse to 20 twelve-row size ladders, one small figure per group rather than one per row. | **Replace fable's card grid as the desktop default outright.** This is the single most valuable graft in the set and it fixes fable's one structural weakness. Keep fable's spec-plate card as the mobile default and as the optional Cards toggle. |
| **G2** | **Group header composition.** Title, material and series chips, `25 or 50 pcs / box · 12 sizes`, right-aligned price range. | Port verbatim into the fable header type scale. Add the `pack size varies` red flag from §8. |
| **G3** | **Dual `Pcs / box` and `Per piece` columns, with `Per piece` computed honestly.** | Port, and correct the formula per the §8 UoM law so it survives valves and lug nuts. |
| **G4** | **Column-priority degradation.** `Per piece` drops first below 760px, `Pcs / box` folds into the size cell as a sub-label below 560px. Size, part number and price never leave the screen. | Port the mechanism, but **change the priority**: `Per piece` folds into the size cell rather than dropping, because it is the figure a price-sensitive buyer compares on and it is currently absent exactly where they are standing. Nothing is dropped; things fold. |
| **G5** | **Quick order by part number pad**, placeholders `REG-100-Pb`, `AW-150-Zn`, `TR413`, with the note that quantities are in the unit shown on each part. | Port to the homepage as module 6-left, and to the member portal as the full paste-a-spreadsheet pad. The most trade-native module produced in the bake-off. |
| **G6** | **Deep-link handoff from a discovery module into a pre-checked facet** (`catalog.html?profile=AW`). | Port and unify with fable's richer scheme, which already resolves `?material=Zinc&profile=T&size=1.00 oz` to a single SKU. Use fable's parameter names. |
| **G7** | **Facet counts with exclude-own-dimension semantics, and zero-count options disabled in place rather than hidden.** | Already correct in `src/lib/catalog.js#computeFacets`. Keep. Add claude-design's strike-through (see G12). |
| **G8** | **Two-layer focus ring** `0 0 0 2px surface, 0 0 0 4px focus` so the indicator separates from the control on both grounds. | Adopt as the global focus treatment in place of a single outline. |
| **G9** | **Masked trade price** `$ ▮▮.▮▮` with the copy stating that wholesale figures are served only after sign-in and are never sent to a guest browser. | Adopt as the canonical two-tier pattern (§10.5). This turns a security requirement into a trust signal and is strictly better than a blurred number. |
| **G10** | **The `partNumber` is not unique** finding, and the collision test. | Already in `src/lib/catalog.js`. Keep and keep it throwing in dev. |

### 9.2 From `claude-design`

| # | Idea | Merge instruction |
|---|---|---|
| **G11** | **The mass bar.** A bar whose width is proportional to grams, in the table row where a thumbnail would go. | Adopt as **Tier C** of the image waterfall (§7.5). It turns a 240-row price list into something scannable by eye at one span of cost, and it is better than a drawing at 40px. Never animate its width. |
| **G12** | **Disable-and-strike-through instead of hide** for zero-count facets, showing the real count of 0. | Merge into G7. A buyer learns that coated zinc does not exist in the Standard profile instead of watching options vanish. **Set the disabled opacity so the label still measures >=4.5:1**; claude-design used 0.38, which composited to 2.43:1 and made the only two controls that could clear a dead end the least legible things on the page. Use `--sts-muted` at full opacity plus the strike, not transparency. |
| **G13** | **The three-part price atom**: container price, pack quantity, per-piece at three decimals, with `$ / Piece` as a sortable column. | Adopt as the canonical price rendering everywhere (§8), corrected for the UoM law. |
| **G14** | **Filter state fully encoded in the URL**, with individually removable active-filter chips and a `Clear all N filters` control. | Adopt. A purchasing manager must be able to send a colleague an exact filtered list. **Fix the boot order**: the URL wins over `localStorage`, always. claude-design read the URL first then let a stored unit preference overwrite it, which silently defeated its own shareable links. |
| **G15** | **Named zero-result copy** that states the actual reason ("coated zinc and steel run in the FN, IAW and T profiles") rather than a generic shrug. | Adopt for the empty state (§12.2). Generate the sentence from the facet matrix, do not hardcode it. |
| **G16** | **A real print stylesheet** that un-sticks `thead`, drops table `min-width`, strips chrome. | Adopt. Trade buyers print price pages and almost nobody designs for it. |
| **G17** | **`scroll-margin-top` on rows, cells and their controls** so sticky chrome never covers a keyboard-focused row. | Adopt at `130px`. |
| **G18** | **The clip profile reference**, all six profiles drawn at one scale side by side with real SKU counts, as a homepage module and a `/resources/` page. | Adopt the *idea*, rebuild the execution at Tier B geometry (§7.5) so the six are actually distinguishable. Competitors bury this in a PDF; it is a genuine long-tail asset. |

### 9.3 Explicitly not grafted

- claude-design's `--shear: -12deg` motif, however consistently applied. It is a geometric quote of
  the wordmark's italic, and master brief §2.2 rules that the logo is the only italic on the site.
  The same rule that removes fable's italic display type removes this.
- opendesign's `Photo slot · empty` marker and the PDP `PENDING` thumbnail rail (§7.4 rule 5).
- Any four-stat proof strip (§10.2).

---

## §10. COMPONENT SPECIFICATIONS

### 10.1 Header and navigation

Sticky, `--sts-surface`, 1px `--sts-hairline` bottom, 64px tall desktop / 56px mobile. Above it a
32px utility bar on `--sts-ink` carrying the warehouse line and the single phone number.

- **Left:** wordmark, `steady-wordmark.png`, max display width **320px** (see §11.1), `width:auto`
  with intrinsic `width`/`height` attributes declared to prevent CLS.
- **Centre:** `Products ▾ · Catalog · About · Resources · Contact`, `t-ui`.
- **Right:** part-number search field (visible, not behind a toggle, at every breakpoint >=640px),
  then `Request a Quote` (ghost) and `Wholesale Login` (solid red).
- **Mobile:** wordmark, search icon that expands to a full-width field in place, hamburger. The
  search field must exist on every page including catalog and PDP.
- **Never both marks in one header.** The wordmark is the header mark; the badge is the favicon.
- **Never a hamburger and a full nav visible simultaneously.** Two directions shipped both at 1440px.
- One consistent header component across all three page types. One direction shipped three different
  mastheads and left catalog and PDP with no navigation affordance at all below 1080px.

### 10.2 Hero

Static, full-bleed, `--sts-ground`, carbon-fibre texture at <=6% opacity, generated in CSS. No video,
no carousel. Locked 21:9 desktop, 4:5 mobile.

- H1 `t-display`: `Wheel accessories. In stock. Shipped from Georgia.`
- Sub `t-body-lg` on `--sts-dark-muted`: `Clip-on and adhesive weights, valves, lug nuts. One wholesale price, nationwide.`
- One dominant red pill `Browse the Catalog`, one ghost `Download the Catalog PDF`.
- Optional right-hand spec plate carrying the balance readout, at a **maximum of 40% of hero width**
  and with the drawing occupying **>=60% of the plate's interior**. Fable's hero art card was roughly
  566x310 with the drawing at about 15%, and opendesign's was worse; that is the defect to avoid.
- **Proof strip** immediately beneath, on `--sts-ink`: mono numerals, hairline dividers.
  **Three stats, not four:** `20+ Years` · `370 Part Numbers` · `One Nationwide Price`.
  `95%+ Ship in 72 Hours` and the `100% fill rate` claim are **blocked** pending master brief §10.1
  Q1. All three bake-off directions shipped them. They do not ship here. **Never a placeholder number.**

### 10.3 Product card

Fixed anatomy, every context. Master brief §5.6, with the fable spec-plate treatment applied.

```
┌───────────────────────────────┐
│  IMAGE SLOT — locked 1:1      │   image waterfall §7.2, spec plate §7.4, Tier B glyph
├───────────────────────────────┤
│  MC SERIES              [Zn]  │   t-label muted, element tile right
│  1.00 oz                      │   t-data-lg, mono, the number the buyer came for
│  = 28 g · MC clip · Un-coated │   t-data-sm muted
│  1.00 oz Zinc Clip-On Wheel   │   t-body-sm, 2 lines max, clamped, title attr
│  Weight, MC Profile           │
│  ---------------------------  │   dashed hairline
│  MC-100-Zn        25 pcs/box  │   t-data / t-data-sm
│  $9.95            [ Add ]     │   t-data-lg + red solid CTA
│  / box · $0.398 per pc        │   t-data-sm muted. ALWAYS present.
│  ● In stock                   │   dot + word, --sts-in-stock, 13px
│  Retail shown · sign in for   │   t-ui-sm muted, guests only
│  trade price                  │
└───────────────────────────────┘
```

Rules: `.name { flex: 1 }` so SKU, price and CTA baselines align across a row regardless of ragged
name lengths. No hover scale. Hairline border, no shadow. **The whole card is not a link**; the image
and the name are, so the stepper and CTA stay independently operable. Skeleton dimensions identical
to loaded dimensions. Spec pills are mono 11px uppercase, 2px radius, hairline border, **never red**,
maximum five.

### 10.4 Facet panel

264px sticky rail >=1024px; a `<dialog>` bottom sheet below, opened from a sticky action bar.

- Groups per master brief §5.3, per category. Facet keys come from `categories.json`, so all four
  categories get their own correct facet set. Only clip-ons were built in every bake-off direction;
  adhesive (`color / tape / profile / sizeLabel / packUnit`), TPMS (`subcategory / series / packQty`)
  and lug nuts (`hex / thread`) are first-class and must ship.
- Counts beside every option, computed with exclude-own-dimension semantics.
- Zero-count options: disabled, count renders as `0`, label struck through, colour `--sts-muted` at
  full opacity. Never hidden, never below 4.5:1.
- Material options carry the element tile (Pb / Zn / Fe) and the hatch swatch, not colour alone.
- Clip-profile options carry the Tier B glyph at 28px beside the label.
- **Lug-nut `hex` and `thread` need an `Unspecified` bucket** (17 and 19 SKUs respectively) which
  links to the holding page. Do not silently drop them from the facet and from the count.
- Persistent chip rail above the results showing every active constraint, each individually
  removable, plus `Clear all N filters`.
- **Sort control lives in the sheet on mobile.** One direction labelled its button `Filters & Sort`
  and shipped a sheet with no sort control in it.
- Filter state is in the URL (G14). The URL wins over `localStorage` on boot.
- Touch targets >=44px on every option row; the checkbox and its label share one target.

### 10.5 Price block, retail versus member

The single most important commercial component. Three states, no others.

**Guest:**
```
PUBLIC RETAIL
$9.95  / box (25 pcs)                    ← t-data-xl mono + sans qualifier
$0.398 per piece                          ← t-data-sm --sts-muted
┌──────────────────────────────────────┐
│ [lock] YOUR TRADE PRICE   $ ▮▮.▮▮    │  ← masked, mono, width reserved in ch
│ One nationwide wholesale price.       │
│ Same in every state.                  │
│ [Sign in]  [Apply for an account]     │
└──────────────────────────────────────┘
```

**Approved member:** the trade figure becomes the primary `t-data-xl` value, retail demotes to a
struck secondary line `Retail $9.95`, a `You save N%` delta appears, and the `PUBLIC RETAIL` chip is
replaced by `WHOLESALE`. The header of the price list carries
`One nationwide price list. No tiers. Effective {date}.`

**Member, price book unreachable:** an explicit banner
`Wholesale pricing unavailable. Showing list price.` and **order submission is disabled**. Never a
silent degrade to retail while the UI still says member.

Absolute prohibitions, each observed in the bake-off or in the competitor set:
- Never a blank price cell. Never `Call for pricing`. Never `$0.00`.
- Never a blurred real number, and never a blurred `$0.00`. Use the block mask.
- Never a login wall in front of a retail price.
- The mask reserves the exact character width in `ch` units so the real figure swaps in at zero CLS.
- The wholesale figure never appears in the guest bundle, in JSON-LD, in a meta tag or in initial
  HTML, on any page, ever.

### 10.6 PDP layout

Order is fixed. Master brief §6, with the plate treatment from §7.4.

1. Breadcrumb, `BreadcrumbList` marked up. Load-bearing, because product URLs are flat.
2. Title block: H1 `t-h3` family name, then `MC Series · Zn · Un-coated · 0.25 - 3.00 oz` in mono.
3. Gallery: locked 1:1 primary plate plus up to three 1:1 thumbs. **No `PENDING` placeholders.**
4. At-a-glance spec pills, one row.
5. **The variant table. This is the page.** One row per SKU, sticky `thead`, sortable, row `id` set to
   the normalised part number so `/parts/mc-025-zn/` lands on the exact row. Both unit columns
   always render. Add-to-cart from the row. Mobile: stacked cards, same fields, nothing hidden.
6. Gated pricing in place, per §10.5.
7. Pack selector where a part number exists at two pack sizes (7 lug nuts). Unit price identical
   across pack sizes; pack size is an order multiple, not a price dimension.
8. Full spec accordion, open by default on desktop. In HTML, never in a PDF.
9. Named-feature blocks: `OEM-Compliant Coating` and `EasyPeel Tape`, mechanism stated. **Never
   `OEM-approved`, never `OEM supplier`, never a carmaker's name.**
10. Compatibility and cross-sell. 11. Series comparison. 12. Downloads. 13. Sticky add-to-cart bar.
14. `ProductGroup` + `hasVariant` JSON-LD carrying the **retail** price only.

**Column balance:** the left gallery column must not terminate hundreds of pixels above the right
column. Both bake-off PDPs did this. Where the gallery column runs short, the spec accordion moves
up into it at >=1024px rather than leaving white space.

**On mobile the H1, part number, price and Add control must be above the fold.** Both bake-off PDPs
put the full-width drawing in the entire first viewport and pushed the buy action below it. The plate
caps at 46vh on mobile.

### 10.7 Cart

Named "Order list" in the UI. Master brief §7.3 invariants.

- Line items, never a bare counter. One direction's badge reported "25" after one box was added.
- Each line: SKU, product name, container type, container count, extended pieces, unit price in the
  quoting basis, per-piece price, line total.
```
REG-025-Pb   2 boxes  = 100 pcs   $4.95/box   · $0.099 ea   $9.90
DHW611-008   2 bags   =  20 pcs   $1.95 ea    · $19.50/bag  $39.00
TR413        1 bag    = 100 pcs   $0.24 ea    · $24.00/bag  $24.00
```
- The badge counts **lines**, not pieces.
- Stores `[{sku, containers}]` only, never prices. Prices resolve at render through `priceFor()`.
- Signing in mid-session re-prices the whole cart automatically.
- `Freight quoted separately`, stated plainly, no apology.
- From the matrix view, a sticky `Add 6 lines · $128.40` bar collects every non-zero row stepper. One
  direction shipped per-row steppers with nothing behind them, so everything typed was discarded.
- Quantity inputs must be clearable. One direction forced `Math.max(1, parseInt(...))` on every
  keystroke, so select-all then typing `25` produced `251` and a 6,275-piece order. Validate on blur
  and on submit, never on `input`.

### 10.8 Footer

`--sts-ground`. Four columns: Products / Company / Account / Support. NAP block in crawlable text.
Descriptor lockup `Steady Tire Supply / Wheel Accessories Distributor`. One phone number. No socials
unless real accounts exist. The badge may appear here at <=140px (§11.1).

### 10.9 Forms

- Maximum five fields on the contact form: name, company, email, phone, message.
- Every control has a real `<label>`. Placeholders are never labels.
- `type`, `inputmode` and `autocomplete` correct on every field. `inputmode="numeric"` on quantity.
- Validate on submit and on blur, never on keystroke. Focus the first invalid field. Error text
  states the fix, not the fault.
- Field border `--sts-border` (3.55:1). Focus ring per §5.4. Error state adds a 2px `--sts-red-deep`
  left rule and a mono error line; never colour alone.
- Never below 16px font size on an input.
- The dealer application is a designed multi-step flow with a real status page
  (`Pending review. We answer within one business day.` **only if master brief §10.1 Q4 clears**),
  never a dead-end thank-you.

### 10.10 Empty states

Three, all designed, none generic.

| State | Treatment |
|---|---|
| **Zero filter results** | Generated sentence naming the actual reason from the facet matrix, plus the two most-recently-applied filters offered as one-click removals, plus `1-404-695-7300` with the line `call and we will tell you the nearest equivalent`. |
| **Zero search results** | `No part matches "{query}".` plus a `Did you mean` list from a Levenshtein <=2 pass, **never auto-served as if it were exact**. Plus the phone number. **Every zero-result query is logged**; that log is free keyword research and a product-gap report in one file. |
| **Empty order list** | The badge watermark, `Your order list is empty`, and the quick-order pad inlined so the buyer can paste part numbers straight in. |

### 10.11 Loading states

The entire 370-SKU catalog ships in the bundle at roughly 9 KB gzipped. **There is therefore no
loading state for catalog browsing, filtering, sorting or search.** Do not build one.

- **No skeleton shimmer anywhere.** It is animation in service of a wait that does not exist.
- The only genuinely async operations are trade sign-in, the member price fetch, and order
  submission.
- **Member price loading state = the mask** (§10.5), not a spinner. The mask is already the guest
  state, so the transition is a content swap at zero CLS.
- Order submission: the button enters a disabled state with its label changed to `Submitting order`
  and an `aria-busy` attribute. No spinner overlay, no modal.
- Images: `loading="lazy"` and `decoding="async"` below the fold, `fetchpriority="high"` on the PDP
  primary. Every slot has its ratio locked, so no image ever causes a shift.

---

## §11. ICONOGRAPHY

**One family, inline, monochrome, sparse.**

- Lucide, inlined as SVG at build time. No icon font, no sprite sheet from a CDN.
- `stroke-width: 1.75` at 20px, `2` at 24px. `stroke: currentColor`. Never filled. Never
  multi-colour. Red only when the icon sits inside an interactive element that is already red.
- Every icon is `aria-hidden="true"` and sits beside a text label, or carries an `aria-label` on its
  parent control if genuinely icon-only.
- **No emoji, anywhere, in any context, including in copy and in commit-adjacent UI strings.**
- **No Unicode dingbats used as icons.** One direction shipped `⚲︎` as its search button glyph on all
  three pages and another shipped a misaligned phone glyph in its utility bar. Both read as
  rendering errors.
- **Maximum twelve icons site-wide.** The permitted set: search, user, cart, phone, map-pin, chevron
  (one, rotated), close, filter, check, alert-triangle, download, external-link. Adding a thirteenth
  is a design decision, not a ticket.
- **Material symbols, profile glyphs and the mass bar are not icons.** They are typographic (element
  tiles set in mono) or drawn (§7.5) and are governed by those rules instead.
- Stock status is a 8px dot plus a word, not an icon.

---

## §12. LIGHT, DARK, OR BOTH

**The site is light. It is not dark, it does not invert, and it ships no theme toggle.**

It uses a **fixed two-surface system**: `--sts-ground` plates for the brand moments (utility bar,
hero, wholesale banner, footer, spec-plate interiors) bracketing a `--sts-paper` body for every
working surface. Every dark surface is authored dark and stays dark in every environment.

Three reasons, stated so this is not reopened:

1. **The buyer is on a phone in a sunlit service bay.** A light, high-contrast UI is what survives
   that, and dense tabular data on a dark ground is measurably harder to scan and worse to print.
   Trade buyers print price pages; a print stylesheet that has to invert a dark theme is a second
   design.
2. **The brand marks do not support inversion.** They are supplied as two raster variants that each
   work on exactly one ground: `steady-wordmark.png` needs a mid or dark ground for its white
   keyline to read as a decal outline, `steady-wordmark-solid.png` is a white silhouette for dark
   grounds, and `sts-badge.png` is black-on-transparent and needs a light ground. An invertible theme
   would require a full vector mark set that does not exist yet (§11.1).
3. **A toggle doubles the QA surface on a catalog whose real risk is price and unit-of-measure
   correctness.** Every hour spent on dark-mode contrast is an hour not spent on the thing that
   generates RMAs.

`prefers-color-scheme` is not consulted. `prefers-reduced-motion`, `prefers-contrast` and
`forced-colors` **are** honoured (§6.2).

### 12.1 Brand asset notes for the build

- **Cap the wordmark at 320px display width.** The asset is 1032x302 raster with visible compression
  artifacts on the red edges; 1032 / 3 for a 3x device gives 344px. Above that it visibly softens.
  The badge is 496x271, so cap it at **140px**. Always set intrinsic `width`/`height` attributes and
  `width: auto` in CSS: one direction squashed a 1032x302 mark to 34px tall by setting height alone.
- **Request vector artwork from the client (SVG, AI or EPS) as a launch dependency.** Both marks are
  low-resolution rasters. Re-cut every asset to `#C2181B` per master brief §0.2.
- **Flag for the client, do not decide unilaterally:** the red flame element in `sts-badge.png` reads
  at small sizes as a maple leaf. On a site whose entire positioning is a US warehouse and a US
  phone number, that is worth a conversation before the badge becomes the favicon and the empty-slot
  watermark. Recommend the flame be redrawn in the vector rebuild.
- Use `steady-wordmark-solid.png` (white silhouette) on `--sts-ground`, `steady-wordmark.png` on
  light. Never both marks in one header.

---

## §13. FATAL FLAWS IN THE WINNER, AND THEIR FIXES

Every item below must be closed before the build is considered started. Items F1 to F4 are
launch-blocking.

| # | Flaw in `fable` | Severity | Fix |
|---|---|---|---|
| **F1** | **Every retail price is fabricated.** `AW-025-Fe` renders $1.86 against a real $1.95, `AW-025-Pb` $5.21 against $5.95, `AW-025-Zn` $2.32 against $2.95, `Tc-100-Zn` $9.29 against $9.95. Verified against `products.json`. The same failure exists in all three directions. | **Blocking** | No price literal in markup, ever (§8.1). Every price renders from `products.json` through `priceFor()`. Add a build-time assertion that greps the built bundle for currency-shaped strings outside the data payload and fails on any hit. |
| **F2** | **Search is inert on every page.** I typed `TR413`, dispatched `input` and submitted the form; the result count stayed at 240 and nothing changed. Also true of opendesign (four to six dead inputs) and claude-design (no search at all on catalog or PDP). | **Blocking** | `src/lib/catalog.js#searchProducts` already implements exact, prefix and contains matching over all 370 SKUs with part-number normalisation. Wire it. Add the Levenshtein <=2 `Did you mean` pass and the zero-result query log. Search must be present and functional on home, catalog and PDP. |
| **F3** | **Only one of four categories is built.** Adhesive, TPMS/valves and lug nuts have no catalog, no facets and no PDP. 130 of 370 SKUs are unreachable. | **Blocking** | Drive facet sets from `categories.json` so all four categories are generated, not authored. Handle the `uom: piece` half of the pricing problem, which no direction ever exercised. Add the `Unspecified` hex and thread buckets for the 17 and 19 incomplete lug nuts. |
| **F4** | **The four-stat proof strip prints `100% fill rate` and `95%+ in 72 hours`.** The printed catalog scopes both claims to "our Warehouses in Canada." Master brief §0.7 and §10.1 Q1 block both pending a client answer. | **Blocking** | Ship three stats: `20+ Years` · `370 Part Numbers` · `One Nationwide Price`. Never a placeholder number. Restore the fourth only when Alex confirms operationally. |
| **F5** | Every one of the 240 rows links to a bare `product.html`. No deep link to a variant, no back-button state on the PDP. | High | Route `/products/{slug}/` per master brief §3.2, with the size preselected from a row `#anchor`, and `/parts/{part-number}/` resolving all 370 with a 301. |
| **F6** | Card grid groups by nothing, so four adjacent cards all read `0.25` and the view becomes wallpaper across 60 rows. | High | Graft G1. Matrix-first, grouped by `seriesCode\|material\|coating\|clipProfile`, as the desktop default. |
| **F7** | The catalog `thead` is `position: static`, so column identity is lost after the first screen of a 240-row table. | High | Sticky `thead` at the masthead offset, with `scroll-margin-top: 130px` on rows and cells (G17), and the print stylesheet un-sticking it (G16). |
| **F8** | The hero is double-padded and the right two-thirds is empty at 1440px; the art card is roughly 566x310 with the drawing occupying about 15% of it and its bottom edge aligned to nothing. | High | Rebuild to §10.2: art card <=40% of hero width, drawing >=60% of the plate interior, bottom edge aligned to the CTA row baseline. |
| **F9** | The hero readout renders `0 . 00` because monospace advance width is applied to the decimal point untuned. | Medium | Set the readout in mono with `font-feature-settings` unchanged but wrap the separator in a span with negative margin, or set the readout in `t-display` sans since it is a single display numeral, not a column (§4.2 rule 5). Prefer the latter. |
| **F10** | `⚲︎` Unicode dingbat as the search button glyph on all three pages. | Medium | Replace with the inline Lucide search icon per §11. |
| **F11** | Per-row `Add` and steppers with no order list behind them; nothing persists. | Medium | Implement the order list per §10.7 with the container invariant, and the sticky `Add N lines` bar for the matrix view. |
| **F12** | The large red `SHOW PART NUMBERS` panel in the homepage prescriber module is a void-filler that reads as an unresolved two-column layout. | Medium | Resolve the module to a single balanced composition; the prescriber output should be the SKU resolving inline beneath the three chip rails, not a separate red block. |
| **F13** | The wordmark is a soft raster with a mismatched declared width. | Medium | Per §12.1: cap at 320px, declare intrinsic dimensions, `width: auto`, and request vector artwork. |
| **F14** | Display type is Barlow Condensed 700 italic throughout. | Medium | Archivo per §4. The logo is the only italic on the site. |
| **F15** | The utility-bar phone number wraps and collides with the header at 390px. | Low | Reflow the utility bar to a single line with the address truncating before the phone number, which never truncates. |

---

## §14. VERIFICATION SUITE (P8)

Committed to the repository, wired into CI, run against the built artifact. A claim that is not
produced by one of these does not go in a review or a client message.

| Check | Asserts | Fails the build |
|---|---|---|
| `verify_no_leak.py` | No wholesale figure is present or recoverable from `dist/`. Already written; keep green. | Yes |
| `verify_prices.mjs` | Every currency-shaped string in `dist/` outside the data payload is zero. Every rendered price equals `products.json.priceRetail` for its SKU. | Yes |
| `verify_uom.mjs` | For every one of the 370 SKUs, the rendered per-piece figure matches the §8 law branch for that record's `uom`. | Yes |
| `verify_overflow.mjs` | `document.scrollWidth === document.clientWidth` at 390 / 768 / 1440 **and** no element's `getBoundingClientRect().right` exceeds the viewport. `body{overflow-x:hidden}` is grepped for and banned, so the metric cannot be defeated. | Yes |
| `verify_contrast.mjs` | Every text node sampled with all ancestor `opacity` composited, **including SVG `<text>`**, meets its AA threshold. Two directions asserted zero failures with sweeps that skipped exactly these two cases. | Yes |
| `verify_glyphs.mjs` | No SVG `<text>` node computes below 11px. No SVG text bounding box falls outside its root `viewBox`. This is the check that would have caught `RTM FI ANGF`. | Yes |
| `verify_profiles.mjs` | The six clip profiles rendered at Tier B, 140px, greyscale, are pairwise distinguishable above the calibrated threshold (§7.5). | Yes |
| `verify_photo_swap.mjs` | Injects three synthetic photographs (light landscape, dark portrait, square) into every slot type and asserts zero layout change, `object-fit: contain` applied, the engineering grid painting *behind* the image, and the caption string switching off the drawing wording. | Yes |
| `verify_links.mjs` | Zero dead internal links and zero unresolved hash targets. One direction shipped thirty. | Yes |
| `verify_claims.mjs` | Greps the built HTML for the banned-word list, the `[NOT CLAIMED]` list, any `Est. <year>` string, any em-dash in client-facing copy, and any exclamation mark. | Yes |
| `verify_a11y.mjs` | Zero console errors. Every interactive control resolves to a non-empty accessible name. Skip link is the first tab stop. Escape closes every overlay and restores focus. No focus loss on sort or filter (no `innerHTML` replacement of the focused subtree). | Yes |
| `verify_selfsignup.mjs` | Firebase Auth self-signup is still off. Weekly probe. | Yes |

Lighthouse targets, measured on throttled 4G: FCP under 1.5s, catalog interactive under 2.5s,
**CLS exactly 0**.

---

## §15. BUILD SEQUENCE

1. Close F1 to F4. Nothing else starts until prices, search, all four categories and the claim set
   are correct.
2. Stand up the token layer from §3, §4, §5 in `src/styles/tokens.css`, replacing the current file's
   red and rhythm values where they differ from the master brief. Zero hex literals in components.
3. Build `artFor()` and the spec plate (§7) with `verify_glyphs`, `verify_profiles` and
   `verify_photo_swap` green before a single card is styled. The image system is the long pole and
   the highest project risk; it goes first, not last.
4. Extract and clean the tier-1 catalog art (§7.1), subject to the provenance answer.
5. Build the matrix catalog (G1 to G4) over `src/lib/catalog.js`, which already has correct facet
   and UoM logic.
6. Build the PDP variant table, then the price block, then the order list.
7. Homepage last. It is the least load-bearing surface on a site whose buyers arrive knowing a part
   number.

---

*Final design specification. Subordinate to `_research/00-MASTER-BRIEF.md`. Colour values pixel
sampled from the supplied artwork; every contrast ratio recomputed to WCAG 2.1 on 2026-07-25. Catalog
figures measured against `data/products.json` (370 SKUs) on 2026-07-25. All three bake-off directions
rendered and driven in Chromium at 1440px and 390px before this document was written.*
