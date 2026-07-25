# STS — Direction "OPENDESIGN"

**Concept name: SPEC PLATE**
Files: `home.html` · `catalog.html` · `product.html` (each fully self-contained, opens by double-click)

---

## 1. The concept

A wheel weight is never chosen by how it looks. It is chosen by flange profile, then material, then size, and
the buyer usually already knows the part number before the page loads. So this direction refuses the
e-commerce reflex of building the page around a hero product photo, and builds it around a **spec plate**
instead: a machined-looking data tile that pairs a to-scale technical cross-section — generated at runtime
from the product's own record — with the four facts that actually close the sale (material, clip profile,
size, price per box). The surfaces alternate between a black anodised "showroom" for brand moments and a
bright white "workbench" for the working catalogue, because a light, high-contrast UI is what survives a
phone screen held under sunlight in a service bay. The result reads like a well-run parts drawer: dense,
squared-off, tabular, red only where something is actionable. It is deliberately closer to a Snap-on
catalogue or a McMaster-Carr page than to a lifestyle brand, and it is dramatically more useful than
eatazn.com because the core interaction is *narrowing 240 SKUs to the right one*, not browsing.

---

## 2. Colour system

Brand equity is RED + BLACK + WHITE. The reds were **sampled directly from the supplied artwork** rather
than guessed: `steady-wordmark.png` yields `#C21C10`/`#D4312C`, `sts-badge.png` yields `#C5181E`/`#CA151E`.
Averaged and normalised to a single brand red of **`#C91E1E`**. The green found on the interior catalogue
pages was treated as a template artifact and dropped entirely, as briefed.

### Core tokens

| Role | Token | Hex |
|---|---|---|
| Brand red (fills, CTA) | `--red-600` | `#C91E1E` |
| Red hover / red text on white | `--red-700` | `#A3141A` |
| Red on dark surfaces | `--red-500` | `#F0503C` |
| Page base (dark) | `--ink-950` | `#0A0B0D` |
| Raised panel (dark) | `--ink-900` | `#101216` |
| Card (dark) | `--ink-800` | `#1D2026` |
| Body text (light) | `--body-ink` | `#1A1D23` |
| Muted text (light) | `--muted-ink` | `#585F6B` |
| Muted text (dark) | `--steel-400` | `#98A0AD` |
| Page base (light) | `--paper-2` | `#F5F6F8` |
| Border (light) | `--line` | `#DCE0E6` |
| Field border | `--field-line` | `#767E8B` |
| Focus ring (light / dark) | `--focus` | `#A3141A` / `#FFB020` |

### Material coding — triple-encoded, never colour alone

Lead, Zinc and Steel each get a tone **plus** an element symbol **plus** a distinct SVG hatch (solid /
diagonal / cross-hatch), so material is legible to a colour-blind user and in greyscale print.

| Material | On light | On dark | Hatch |
|---|---|---|---|
| Lead (Pb) | `#4A505B` | `#8D949F` | solid |
| Zinc (Zn) | `#3C5675` | `#8FA6C4` | diagonal |
| Steel (Fe) | `#6B4E2E` | `#C2A07A` | cross |

### WCAG results (measured, not estimated)

All ratios computed with the WCAG 2.x relative-luminance formula.

| Pair | Ratio | Result |
|---|---|---|
| Body `#1A1D23` on white | **16.88:1** | AAA |
| Body `#1A1D23` on `#F5F6F8` | **15.61:1** | AAA |
| Muted `#585F6B` on white | **6.43:1** | AA |
| White on `--ink-950` | **19.69:1** | AAA |
| `--steel-400` on `--ink-950` | **7.47:1** | AAA |
| `--steel-400` on `--ink-800` | **6.19:1** | AA |
| Red text `#A3141A` on white | **7.86:1** | AAA |
| White on brand red `#C91E1E` | **5.69:1** | AA |
| Red `#F0503C` on `--ink-950` | **5.55:1** | AA |
| Field border `#767E8B` on white | **4.10:1** | AA (1.4.11 needs 3:1) |
| Field border `#5A626F` on `--ink-900` | **3.05:1** | passes 1.4.11 |
| Focus `#FFB020` on `--ink-950` | **10.77:1** | AAA |
| Pb / Zn / Fe chips on white | 8.11 / 7.55 / 7.62 | AAA |
| Pb / Zn / Fe chips on `--ink-800` | 5.34 / 6.54 / 6.69 | AA |

No text pair falls below AA. Decorative hairline dividers sit below 3:1 by design; they carry no
information and are exempt under WCAG 1.4.1/1.4.11.

**Focus states** use a two-layer ring (`0 0 0 2px surface, 0 0 0 4px focus`) so the indicator separates
itself from the control on both light and dark surfaces — a single ring fails on one of the two.

---

## 3. Type system

Three real Google families, loaded via `<link>`:

```css
--f-display: "Barlow Condensed", "Arial Narrow", Helvetica, sans-serif;  /* 600, 700, 700 italic */
--f-body:    "Barlow", "Helvetica Neue", Arial, sans-serif;              /* 400, 500, 600, 700 */
--f-mono:    "JetBrains Mono", "SFMono-Regular", Consolas,
             "Liberation Mono", monospace;                               /* 400, 500, 700 */
```

**Why this pairing.** Barlow is a low-contrast grotesk drawn from Californian public-signage and vehicle
lettering — it is genuinely automotive rather than decoratively so. Barlow Condensed set in uppercase with
tight tracking echoes the italic slab of the `steady` wordmark without competing with it, and condensed
headlines let a long technical string like "LEAD · STANDARD PROFILE · UN-COATED" hold one line in a card.
JetBrains Mono carries every SKU, price, size and pack quantity, because part numbers must be
character-unambiguous and prices must align in a column. `font-variant-numeric: tabular-nums` is set
globally so figures never shift width as quantities change.

The tool-generated recommendation (Syncopate + Space Mono, indigo/violet "Enterprise SaaS") was rejected:
Syncopate is a wide display face that is unreadable at catalogue density, and an indigo-violet gradient
palette contradicts the client's actual red/black/white equity. Brand guidance wins over generic craft
defaults.

**Scale** (base 16px, never below 16px for body on mobile to avoid iOS auto-zoom):
`11 · 12 · 13 · 16 · 18 · 22 · 28 · 36 · 48 · 64`, with headlines on `clamp()` for fluid response.
Line-height 1.55 body, 1.04 display. Measure capped at 62–66ch.

---

## 4. Grid, spacing and layout

- **Container** 1360px max, gutters 20px mobile / 32px ≥900px.
- **Spacing** strict 4px rhythm: `4 8 12 16 20 24 32 40 48 64 80 104`. Density dial set high (8/10) —
  this is a working catalogue, not a marketing site.
- **Radii** 2–4px only. Nothing is pill-shaped or over-rounded; the language is machined, not friendly.
- **Breakpoints** 560 / 620 / 760 / 900 / 1000 / 1100, applied mobile-first.
- **Catalog** is a 264px sticky facet rail + fluid results column ≥1000px; below that the rail collapses
  into a `<dialog>` bottom sheet driven by a sticky action bar (Filter · Call to order).
- **Column priority** in the matrix table degrades deliberately as the viewport narrows: *per-piece* drops
  first at <760px, then *pcs/box* folds into the size cell's sub-label at <560px. **Size, part number and
  price never leave the screen.** The quantity stepper is the only element allowed to scroll out.
- Grid children are pinned `min-width: 0` so a wide table scrolls inside its own container and can never
  push the page sideways. Verified: zero horizontal page overflow at 375px on all three pages.

---

## 5. Motion

Restrained on purpose — this audience is time-poor and often on a bad connection.

- One easing curve everywhere: `cubic-bezier(.2,.7,.3,1)`, 170ms for state changes.
- Scroll reveals are a 14px rise + fade over 420ms, staggered 45ms and capped at 320ms total, driven by
  `IntersectionObserver` and unobserved after firing.
- Only `opacity` and `transform` are animated. Nothing animates width, height or layout position, so no
  animation can cause layout shift.
- Hover lifts are 2px; active states drop 1px. Facet checkmarks scale in over 120ms.
- `prefers-reduced-motion: reduce` collapses every duration to ~0 and forces reveals to their final state.
  The `IntersectionObserver` path is skipped entirely under reduced motion, so content is never gated
  behind an animation that will not run.

---

## 6. How the no-photography problem was solved

This was treated as the central design constraint, not a gap to paper over. **Every product "image" on the
site is generated from that product's own specification record at runtime.** There is no photography
anywhere, and the design does not look like it is missing any.

1. **Cross-section drawings.** All six real `clipProfile` values (Standard, AW, IAW, MC, T, FN) are drawn
   as parametric SVG cross-sections — rim flange, spring clip, weight mass — from a geometry table keyed to
   the actual profile. Every drawing shares one dashed rim datum line, so profiles can be compared directly
   for clip gap and leg length. This is *more* useful than photography, because a photograph of six lead
   weights tells you nothing about which one fits your flange.
2. **The mass scales with the data.** The weight body's height is interpolated from the record's real
   `sizeValue`, normalised within its own measurement system. A 3.00 oz visibly outweighs a 0.25 oz. The
   drawing is therefore never generic filler — it changes for all 240 SKUs.
3. **Material hatching.** Fill patterns are generated per material (solid Pb, diagonal Zn, cross-hatch Fe),
   so a drawing communicates material without a caption.
4. **Graph-paper substrate.** Card art sits on a CSS-generated engineering grid with a radial mask, which
   gives the empty frame intentional texture and reads as a drawing sheet rather than a missing asset.
5. **Honest placeholders.** Where photography will eventually go, the UI says so — a small dashed
   `Photo slot · empty` marker, and on the product page a thumbnail rail with explicit `PHOTO PENDING` /
   `IN-BOX PENDING` / `FITTED PENDING` states plus a note explaining that parts are drawn from spec. This
   is a credibility asset, not an apology: it signals a system, not an unfinished page.
6. **Drop-in migration.** When real photography arrives it slots into `.plate__art` as an inset with zero
   redesign; the drawings become the secondary "technical view" thumbnail that is already built.

Other category art (adhesive tape strip, valve stem, hex lug nut) is generated the same way, so all four
ranges are covered.

---

## 7. Two-tier pricing — a deliberate security decision

`data/wholesale.private.json` is gitignored in this repo with the comment *"commercially sensitive, never
published."* These HTML files live on a tracked path, so **not a single wholesale figure was embedded.**

The two-tier UI is therefore demonstrated with a **masked trade-price state**: a locked card showing
`$ ▮▮.▮▮` with the label "Your trade price", alongside the real public retail price. This is not a
placeholder compromise — it is the correct production pattern. Wholesale prices should be served from an
authenticated endpoint after sign-in and never shipped in the guest bundle, where any visitor could read
them out of the page source. The copy states this explicitly on both the homepage pricing module and the
product page, which turns a security requirement into a trust signal for the trade buyer.

Retail prices, SKUs, pack quantities and sizes throughout all three pages are read verbatim from
`data/products.json`. Per-piece prices are honest arithmetic (`priceRetail / packQty`), never invented.

---

## 8. A data finding worth acting on

While building the matrix I found that **pack size is not constant within a series**. In three groups —
`REG`, `AW` and `MC`, all un-coated lead — the box switches from 50 pieces to 25 pieces partway up the size
range. The visible effect is that the box price *falls* as the weight gets heavier (REG-150-Pb is $16.58,
REG-175-Pb is $10.25), which looks like a pricing error and is not one.

Any design that shows only a box price will actively mislead the buyer here. This direction handles it in
three places: a per-row `Pcs / box` column, a per-piece column that shows the true monotonic progression
($0.33 → $0.41 → $0.46), and a red **"pack size varies"** flag in the affected group headers. Worth
confirming with the client that this is intentional, and worth carrying into whichever direction ships.

---

## 9. Verification performed

Rendered and driven in a real browser (Playwright/Chromium) rather than eyeballed:

- **Zero console errors or warnings** on all three pages.
- **All 402 interactive controls** on the catalogue resolve to a non-empty accessible name.
- **Faceted filtering verified against the source data**: 240 → AW profile 48 → +Zinc 12 → +metric 0 with
  the empty state rendering. Facet counts use proper faceted-search semantics (a dimension's counts exclude
  its own selections) and match `products.json` exactly: Lead 96 / Zinc 72 / Steel 72; Coated 132 /
  Un-coated 108; Standard 36 / AW 48 / IAW 36 / MC 48 / T 36 / FN 36; Imperial 168 / Metric 72.
- **Desktop rail and mobile sheet stay in sync**; result count, sheet count and filter badge all update.
- **No horizontal page overflow at 375px** on any page.
- Brand image paths resolve (`../../../../public/brand/…` → both PNGs load at full natural size).
- No external resources beyond the two Google Fonts hosts. No CDN scripts, no external CSS, no build step.

Bugs found and fixed during verification: tabpanels not hiding (`display:grid` beat the UA `[hidden]`
rule); SVG viewBox scaling ~2.6× and blowing up stroke weights and drawn labels; grid `min-width:auto`
letting the matrix table push the page sideways on mobile; a `transform: scale()` on the quantity stepper
that shrank it optically but not in layout.

---

## 10. Skills invoked

| Skill | Status |
|---|---|
| `od-brand-guidelines` | Invoked — **catalogue stub only**, no local methodology bundle |
| `od-design-consultation` | Invoked — **catalogue stub only** |
| `od-web-design-guidelines` | Invoked — **catalogue stub only** |
| `od-ui-ux-pro-max` | Invoked — stub, but it explicitly instructs falling through to the installed upstream bundle |
| `od-frontend-design` | Invoked — **full methodology present**, followed end to end |
| `ui-ux-pro-max` (upstream, installed) | Invoked per the stub's instruction. Ran `search.py --design-system --variance 6 --motion 4 --density 8`, plus `--domain typography` and `--domain ux`. Its Quick-Reference rule set (accessibility, touch, layout, typography/colour, animation, forms, tables) was applied as the pre-delivery checklist |

Four of the five `od-*` entries are discovery metadata only. `od-frontend-design` carries the real Anthropic
methodology and was followed; `od-ui-ux-pro-max` directed me to the locally installed upstream bundle, which
supplied the design-system generator and rule database actually used. Its palette and font recommendation
was overridden for the reasons given in §2 and §3 — per `od-frontend-design`, brand guidance outranks
generic craft defaults.
