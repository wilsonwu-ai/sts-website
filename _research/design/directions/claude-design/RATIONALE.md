# Design Rationale — Direction: CLAUDE-DESIGN

**Client:** Steady Tire Supply (STS) · stsorder.com
**Deliverable:** `home.html` · `catalog.html` · `product.html` (self-contained, no build step)
**Date:** 2026-07-25

---

## 1. The concept, in one paragraph

**"Section Drawing" — an engineering document that sells.** STS is a metals distributor whose entire
product line is mass, geometry and a part code, and whose buyer is a tradesperson with dirty hands who
already knows what they want. So the site is built as a technical document rather than a shop: a
near-black hero and footer bracketing a bone-white functional body, everything numeric set in a
monospace, and a single motorsport red reserved exclusively for things you can act on. The one
memorable device is that **every product image slot is a procedurally-generated cross-section drawing of
the weight hooked over a rim flange**, drawn live from the same JSON fields that drive the catalog — the
body length is proportional to the real mass, the clip geometry changes with the real profile, and the
hatch pattern encodes the real material. That turns the absence of photography from a liability into the
strongest differentiator on the page: no competitor in this category shows a buyer what an AW clip
actually does differently from a Standard clip. The second device is the **Part Code Builder** on the
homepage — pick material, coating, profile and size and watch `MCc-150-Pb` assemble against all 240
stocked lines, with unstocked combinations struck out rather than hidden. Nothing on these pages is
invented: 240 real SKUs, real names, real retail prices, real per-piece math.

---

## 2. Colour system

Brand red was **sampled directly from `public/brand/steady-wordmark.png`** (dominant opaque-red cluster,
120,537 pixels) rather than guessed. It lands on `#C83028`, which is unusually well-behaved: it passes
AA both as text on white *and* reversed as white-on-red, so the same value can carry the wordmark, the
CTA and interactive text without ever needing a second "accessible red". The badge's red is a shade
cooler (`#C81018`); the wordmark red governs, since the wordmark is the primary mark.

The catalog interior's green accent is a template artifact and has been **deleted entirely** — it appears
nowhere in this direction.

### Tokens

| Token | Hex | Role |
|---|---|---|
| `--red` | `#C83028` | Brand red. Sampled from the wordmark. Interactive elements only. |
| `--red-deep` | `#A81C14` | Hover / red-as-text on light grounds. |
| `--red-bright` | `#F04437` | Red on near-black grounds only. |
| `--black` | `#0E0E10` | Hero, builder, trade block, footer, mobile drawer. |
| `--black-2` | `#16171A` | Raised dark surface (proof strip, price tiers). |
| `--bone` | `#F7F6F3` | Body ground. Warm off-white, never pure `#FFF`. |
| `--surface` | `#FFFFFF` | Cards, tables, facet rail. |
| `--surface-2` | `#EFEDE8` | Table headers, plate fills. |
| `--ink` | `#14151A` | Primary text. |
| `--ink-2` | `#54585E` | Secondary text. |
| `--ink-3` | `#656A70` | Tertiary text (SKU counts, series codes). |
| `--on-black` | `#F7F6F3` | Primary text on dark. |
| `--on-black-2` | `#A8ADB5` | Secondary text on dark. |
| `--line` | `rgba(20,21,26,.13)` | Hairline borders. **No drop shadows anywhere.** |
| `--pb` / `--zn` / `--fe` | `#6C7480` / `#A7ADB2` / `#4B5158` | Material tints — **spec glyphs only**, never UI chrome. |

### WCAG AA results

Measured on the composited rendered pages (alpha layers resolved up the ancestor chain), not on
theoretical pairs.

| Foreground | Background | Ratio | AA normal (4.5) | AA large (3.0) |
|---|---|---|---|---|
| `--ink #14151A` | `--bone #F7F6F3` | **16.87:1** | PASS | PASS |
| `--ink #14151A` | `--surface #FFFFFF` | **18.23:1** | PASS | PASS |
| `--ink-2 #54585E` | `--bone #F7F6F3` | **6.62:1** | PASS | PASS |
| `--ink-2 #54585E` | `--surface #FFFFFF` | **7.16:1** | PASS | PASS |
| `--ink-3 #656A70` | `--surface #FFFFFF` | **5.46:1** | PASS | PASS |
| `--ink-3 #656A70` | `--surface-2 #EFEDE8` | **4.66:1** | PASS | PASS |
| `--red #C83028` | `--surface #FFFFFF` | **5.37:1** | PASS | PASS |
| `--red #C83028` | `--bone #F7F6F3` | **4.97:1** | PASS | PASS |
| `#FFFFFF` (button label) | `--red #C83028` | **5.37:1** | PASS | PASS |
| `--red-deep #A81C14` | `--bone #F7F6F3` | **6.84:1** | PASS | PASS |
| `#FFFFFF` | `--red-deep #A81C14` (hover) | **7.39:1** | PASS | PASS |
| `--red-bright #F04437` | `--black #0E0E10` | **5.13:1** | PASS | PASS |
| `--red-bright #F04437` | `--black-2 #16171A` | **4.77:1** | PASS | PASS |
| `--on-black #F7F6F3` | `--black #0E0E10` | **17.84:1** | PASS | PASS |
| `--on-black-2 #A8ADB5` | `--black #0E0E10` | **8.55:1** | PASS | PASS |
| `--on-black-2 #A8ADB5` | `--black-2 #16171A` | **7.95:1** | PASS | PASS |

**Automated sweep result: 0 contrast failures across all three pages** (1,179 text nodes sampled at
1440px, with `rgba()` layers composited before measurement). Focus ring is `3px solid #C83028` on light,
`#FF6A5C` on dark surfaces — both exceed the 3:1 non-text requirement against their grounds.

Three colour rules that are enforced, not aspirational:

1. **Red is never decoration.** It appears on: buttons, links-on-hover, focus rings, active facet chips,
   dimension lines in the drawings, the eyebrow decal, and the sticky-bar top edge. It never appears on a
   heading, a body paragraph, or a passive border.
2. **Material colour is never the only signal.** Pb/Zn/Fe carry a tint *and* a distinct SVG hatch
   (solid / 45° / cross) *and* the literal chemical symbol in a pill.
3. **Coated vs un-coated is never colour-only.** Coated is a filled black pill; un-coated is an outline
   pill. Both are labelled in words.

---

## 3. Type system

Two families, per the "one grotesk, one mono" discipline. No third font. No `Inter`, no `Roboto`, no
system stack.

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,75..125,400..900;1,75..125,400..900&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,500&display=swap" rel="stylesheet">
```

**Display + UI — Archivo (variable, `wdth` 75–125, `wght` 400–900)**
`font-family: "Archivo", "Helvetica Neue", Arial, sans-serif`
An American gothic with a genuine width axis. Headlines run at `font-stretch: 112–118%` with
`letter-spacing: -.035em`, which produces the wide, squared, sign-painted mass that echoes the wordmark's
heavy italic slab without ever competing with it. Body sits at normal width. One variable file replaces
a dozen static weights.

**Data — IBM Plex Mono (400 / 500 / 600)**
`font-family: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace`
Applied to **every part number, size, gram weight, price, pack quantity, dimension, phone number,
address and eyebrow label**. Plex Mono has slab-cut terminals that read as engineering document rather
than code editor. This is the single cheapest and strongest "we are technical" signal available, and it
does real work: monospace plus `font-variant-numeric: tabular-nums` on `body` means the price and mass
columns align to the digit across 240 rows.

**Scale** (clamped, mobile-first):

| Role | Size | Treatment |
|---|---|---|
| Hero H1 | `clamp(38px, 7.4vw, 82px)` | 900 wt, `wdth 118%`, `-.035em`, `line-height .95`, uppercase |
| Section H2 | `clamp(28px, 4.6vw, 46px)` | 800 wt, `wdth 112%`, uppercase |
| PDP H1 | `clamp(24px, 3.6vw, 34px)` | 800 wt, sentence case — it is a product name, not a slogan |
| Part number (PDP) | `clamp(22px, 3.6vw, 30px)` | Plex Mono 600 |
| Price | 38px | Plex Mono 600, `-.02em` |
| Body | 16px / 1.55 | Archivo 400 |
| Table cell | 13.5px | Archivo 400; numeric cells Plex Mono |
| Table head / eyebrow | 10.5–11px | Plex Mono 600, `letter-spacing .13–.16em`, uppercase |

Body copy is capped at `max-width: 46–60ch`. Headings use `text-wrap: balance`. All numeric columns are
tabular.

---

## 4. Grid & density

Density is deliberately high (an 8/10 call): the 2018–2022 "three enormous cards per row" pattern reads
as low-information to a technical buyer, and this audience is used to a paper price list.

- **Container:** `1320px` home / `1440px` catalog / `1360px` PDP.
- **Gutters:** `20px` → `32px` (≥768) → `40–48px` (≥1280), as a `--pad` custom property.
- **Spacing scale:** `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`. Section rhythm is `--s9 (96px)` on
  home, `--s7 (48px)` between PDP sections.
- **Breakpoints:** `520 / 620 / 768 / 900 / 960 / 1024 / 1080 / 1280 / 1360`. Chosen per component, not
  globally — the facet rail flips at 1024, the nav at 1080, the PDP at 960.
- **Home:** hero `1.05fr / .95fr`; category board is a 4-up **1px-gap tile board** on a `--line`
  background, so the grid lines *are* the borders (McMaster's tile board, executed with 2026 hairlines).
- **Catalog:** `278px` sticky facet rail + `minmax(0,1fr)` results. Every grid child carries
  `min-width: 0` so the 920px-wide table scrolls inside its own `overflow-x` container and the page body
  **never** scrolls horizontally (verified: 0px overflow at 390px on all three pages).
- **PDP:** `1.08fr` drawing plate + `420px` sticky buy box on desktop; single column with a fixed
  bottom buy bar below 960px.
- **Borders, not shadows.** There is exactly one `box-shadow` in the entire direction (the mobile filter
  FAB, which must float above content). Everything else uses 1px hairlines at 13% opacity.

---

## 5. Motion

Restrained, per the industrial reading: **motion for state change and orientation, never for decoration.**

- **One orchestrated moment:** the hero assembles on load — eyebrow, H1, lede, CTAs, code strip and
  drawing plate stagger in at 0 / 60 / 120 / 180 / 240 ms via `riseIn` (`opacity` + `translateY(18px)`),
  with the red decal bar doing a `scaleX` wipe from its left edge.
- **No scroll-triggered reveals.** This was a deliberate reversal: content that is hidden until an
  `IntersectionObserver` fires is content that disappears in screenshots, print, and any client PDF. In a
  B2B catalog, guaranteed legibility beats a fade-in. Everything below the fold is visible immediately.
- **State transitions only:** 140–200 ms on hover/active/focus; 260–300 ms on the mobile facet sheet,
  drawer and toast. Easing is a single shared token, `cubic-bezier(.22,.61,.36,1)` — ease-out, so entries
  feel responsive.
- **Compositor-safe:** only `transform`, `opacity`, `background-color`, `border-color` and `color` are
  animated. No `transition: all` anywhere. No layout-affecting animation, so CLS stays at zero.
- **Signature micro-interaction:** the nav underline and the primary button's leading edge are
  `skewX(-12deg)` — a direct geometric quote of the wordmark's italic shear. The underline wipes in from
  the left on hover; the button's edge widens from 5px to 9px. It costs nothing and it makes the whole
  interface feel like it belongs to that logo.
- `prefers-reduced-motion: reduce` kills all animation and reduces every transition to 0.01ms. Nothing is
  hidden or unreachable in that mode.

---

## 6. Solving the no-photography problem

This is the part of the brief that actually decides whether the design works. The answer is **not**
placeholder boxes and it is **not** waiting for the shoot.

### 6.1 The spec glyph

Every product image slot renders an **inline SVG cross-section, generated at runtime from the product
record**. For a clip-on weight the drawing contains:

| Drawing element | Driven by | Why a buyer cares |
|---|---|---|
| Ghosted dashed rim flange | `clipProfile` → flange thickness | Shows *what the clip grips*, which is the entire fitment question |
| Clip hook geometry | `clipProfile` → lip height, hook depth | Standard vs AW vs IAW are visibly different shapes, not just letters |
| Weight body length + thickness | `grams` (0–85 g → 44–162 px) | The 12 sizes in a series become comparable **by eye**, in one glance |
| Hatch fill | `material` — solid (Pb) / 45° (Zn) / cross (Fe) | Material is legible without relying on colour |
| Red dimension line + callout | `sizeLabel` + `grams` | The size is *drawn*, not just captioned |
| Skewed black material stamp | `materialSymbol` | Reads at thumbnail size |

Because it is generated from the data, it is **never wrong, never inconsistent, and never missing** —
the three ways a real catalog photo library usually fails. Three more glyph families cover the other
categories on the homepage board: a segmented adhesive strip with its EasyPeel tape backing, a TR-series
valve silhouette, and a hex-on lug nut with its thread circle.

### 6.2 The frame is designed to receive photography

Each slot is a **spec plate**: a fixed `aspect-ratio` panel (3:2 for products, 1:1 for the profile
reference) carrying a faint 22–26px engineering grid, four red registration ticks at the corners, and a
monospace caption bar reading `Fig. 01 — AW-100-Zn, section through rim flange · Scale 2:1`. When the
client's photography arrives it drops into exactly this frame at exactly this ratio, so **nothing on any
page resizes and CLS stays at zero**. The drawing then becomes the secondary view, or the loading state,
or the alt view on the PDP. No work is thrown away.

### 6.3 Density does the rest of the lifting

Where photography would normally carry a page, information carries it instead:

- The **mass bar** in the catalog and PDP tables — a skewed bar whose width is proportional to grams —
  turns a 240-row price list into something that reads like a chart. This is the highest-value visual
  element on the catalog page and it costs one `<span>` with an inline width.
- **Spec pills** (`Zn`, `COATED`, `AW`, `25/BOX`, `28 G`) let a buyer scan a results grid without opening
  anything.
- The **Clip Profile Reference** on the homepage renders all six profiles as section drawings at the same
  scale, side by side, with real SKU counts. It is a genuinely useful reference artifact that competitors
  bury in a PDF.
- The **Part Code Builder** is an interactive product showcase that needs no imagery at all.

### 6.4 The photography brief this implies

One background, one light setup, one crop ratio (3:2), one shadow, one angle per product family, shot
against light neutral grey. ~30 family shots, not 370 SKU shots — because the variant-table architecture
means one photo serves twelve part numbers. Consistency matters more than production value; the frame is
already waiting.

---

## 7. Structural decisions worth flagging

- **Unit of measure is never implicit.** Every price renders as `$9.29 / BOX` with `25 pcs / box` and
  `$0.372 each` alongside. Clip-ons and adhesives are per box; valves and lug nuts are per piece and
  labelled `/pc`. This is a correctness requirement — a bare number in this catalog produces wrong orders.
- **Variant-table PDP.** `product.html` is one page for the whole *AW / Zinc / Un-coated* family with all
  twelve sizes in an orderable table; selecting a row repaints the drawing, the H1, the price, the spec
  sheet, the `<title>` and the breadcrumb. This collapses 240 SKUs into ~20 authored pages.
- **Two-tier pricing, one catalog.** Retail is always public. The wholesale row sits in the same price
  box on the same page, blurred, with an `sr-only` explanation for screen readers and an Apply button —
  never a blank price, never "call for pricing".
- **Filter state lives in the URL.** `catalog.html?mat=Fe&prof=AW&sort=price` restores exactly. Unit
  preference (oz ⇄ g) persists to `localStorage` across pages.
- **No dead ends.** Facet counts recompute against every *other* active filter, and options that would
  return zero are disabled with a strike-through rather than hidden — so a buyer learns that coated zinc
  does not exist in the Standard profile instead of just seeing it vanish. A zero-result state is still
  reachable via a stale shared URL, so it ships with a real explanation and a one-click escape.
- **One filter entry point on mobile:** a thumb-reachable FAB, not a FAB *and* an inline button.
- **No carousel, no modal, no chat bubble, no newsletter pop-up** on any page.

---

## 8. Accessibility

Verified with an automated sweep over the rendered DOM at 1440px and 390px:

- **0 contrast failures** across 1,179 measured text nodes (composited, alpha-resolved).
- **0 horizontal overflow** at 390 / 1440 on all three pages.
- **0 console or page errors.**
- Semantic HTML throughout: `<table>` with `<caption class="sr-only">` and `scope` on every `th`;
  `<nav aria-label>`; `<address>`; `<fieldset>`-equivalent grouping via `<details>` + `role="group"`;
  `<button>` for actions and `<a>` for navigation, with zero click-handler `<div>`s.
- Every icon-only control has an `aria-label`; every decorative SVG has `aria-hidden="true"`; every SVG
  drawing has a descriptive `role="img"` + `aria-label` naming the size, material, profile and part.
- Every form control has a real `<label>`; checkbox and label share one ≥40px hit target; the trade form
  uses correct `type`, `inputmode` and `autocomplete`, validates on submit, focuses the first invalid
  field, and returns errors that state the fix.
- Live regions: search results, result count, and toasts are `aria-live="polite"` / `role="status"` and
  never steal focus.
- Sort state is announced via `aria-sort`; toggle groups use `aria-pressed`; the current page uses
  `aria-current="page"`.
- Touch targets are ≥44px for every primary control (48px for buttons, 44px for icon buttons and facet
  rows). Inline links inside running prose are exempt by design.
- Skip link, `scroll-margin-top: 110–130px` on all anchor and table-row targets so sticky chrome never
  covers a keyboard-focused row, `touch-action: manipulation`, `overscroll-behavior: contain` on the
  drawer and facet sheet, `Escape` closes every overlay and returns focus.
- Zoom is never disabled. A print stylesheet strips chrome and un-sticks table headers, because trade
  buyers print price pages.

---

## 9. What was invoked, and what was rejected

**Skills invoked:** `brand-guidelines` · `web-design-guidelines` · `ui-ux-pro-max` · `frontend-design`.

- `brand-guidelines` resolves to **Anthropic's own** brand skill (colors/typography tokenisation for
  Anthropic collateral), not a generic identity tool. Its *method* was applied — sample the real marks,
  codify to semantic CSS variables, verify contrast, apply consistently — while its Anthropic palette and
  Poppins/Lora pairing were correctly discarded as irrelevant to STS.
- `web-design-guidelines` fetched the live Vercel Web Interface Guidelines; every rule in the
  Accessibility, Focus, Forms, Animation, Typography, Content Handling, Images, Navigation & State, Touch,
  Safe Areas, Theming and Anti-pattern sections was applied. Its anti-pattern list caught the two real
  defects found in review (see below).
- `ui-ux-pro-max` supplied the density (8/10), motion (3/10) and pre-delivery checklists. **Its style
  recommendation was rejected:** it returned "HUD / Sci-Fi FUI" with a navy `#0F172A` / blue `#0369A1`
  palette and Plus Jakarta Sans, self-flagged as *"Accessibility: ⚠ Poor (thin lines)"*. That is wrong for
  a red/black automotive brand and wrong for a gloved buyer in a workshop. Its rule set was kept; its
  aesthetic output was not.
- `frontend-design` drove the commitment to one extreme direction (industrial/utilitarian, executed as a
  technical document) and the rejection of generic type and layout.

**Two real defects were found and fixed during review, both worth naming:**

1. The brand wordmark was rendering **horizontally stretched** in all three footers — `height` was set
   without `width: auto`, so the intrinsic 1032px width survived and squashed a 1032×302 mark to 34px
   tall. Brand misuse, invisible in code review, obvious in a screenshot.
2. Sticky table headers **obscured the first rows on keyboard focus and programmatic scroll**. Fixed with
   `scroll-margin-top` on rows, cells and their controls.

---

## 10. Files

```
_research/design/directions/claude-design/
├── home.html      88 KB — full homepage, 11 modules, 240-SKU part code builder + instant search
├── catalog.html   64 KB — clip-on category, 6 working facets over the real 240 SKUs, table + grid
├── product.html   45 KB — AW-100-Zn PDP with the full 12-size variant table
└── RATIONALE.md   this file
```

All three are fully self-contained: inline `<style>`, inline `<script>`, no framework, no CDN except
Google Fonts. They open correctly by double-clicking. Brand assets are referenced at
`../../../../public/brand/steady-wordmark.png` (verified to resolve). Every SKU, product name, pack
quantity and retail price is read from `data/products.json`; every category count is read from
`data/categories.json`. There is no lorem ipsum, no placeholder copy, no invented statistic, no fake
testimonial, and no trust badge that STS has not earned.
