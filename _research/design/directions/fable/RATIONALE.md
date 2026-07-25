# Direction FABLE — "Zero Is the Spec"

## The concept (one paragraph)

A wheel weight is the only product whose success is *invisible*: it exists to make a number read **0.00**. So the entire site is designed as the instrument the buyer already trusts — the balancer readout. Every surface borrows the visual grammar of calibration: graduated tick rules as section dividers, tabular mono numerals for every SKU and price, dual oz/g scales, crosshair registration corners on "spec plates," and periodic-table element tiles (Pb · Zn · Fe) as the material language. The hero literally performs the brand promise: a readout sweeps from 2.75 oz of imbalance and settles to 0.00 — "balanced, one Steady weight." Navigation follows the same logic the buyer's balancer uses: **material → clip profile → weight**, because that is the order in which a machine prescribes a correction and the order in which a counterman thinks. It is not generic-industrial decoration; the organizing idea *is* the product's job.

## The organising idea, operationally

- **Home**: "Order like you balance" — a 3-step prescriber (material / profile / weight) that deep-links into the catalog with working query params (`?material=Zinc&profile=T&size=1.00 oz` → exactly `Tc-100-Zn`).
- **Catalog**: the facet rail is the balancer's parameter panel — size-system segmented toggle (All 240 / oz 168 / g 72), element-tile material filters with true counts (Pb 96, Zn 72, Fe 72), coating (132/108), six clip-profile glyphs drawn as SVG cross-sections (Standard 36, AW 48, MC 48, T 36, FN 36, IAW 36), weight chips built from the data, pack size (25/box 222, 50/box 18). All 240 real SKUs are embedded and the filtering, sorting, pills and count are fully functional. A **"Trade table" view** gives the jobber a dense SKU/spec/price-per-piece grid — the view a purchasing manager actually reorders from.
- **Product** (`Tc-100-Zn`, real SKU): the hero image slot is a **technical section drawing** on a carbon plate — weight body, T-clip, hatched rim-flange reference, OEM-coating callout, a live mass readout (1.00 OZ = 28 G) and a mini balance axis. Below: the **full size-run order table** (all 12 real Tc-Zn SKUs, $2.32 → $28.24, with per-piece math and box steppers) because trade buyers buy spreads, not singles; plus real cross-material swaps (Tc-100-Pb $8.38, Tc-100-Fe $7.43).

## Colour system (with measured WCAG results)

| Token | Hex | Role | Contrast (measured) |
|---|---|---|---|
| Carbon | `#101214` | dark page/plate ground | — |
| Surface dark | `#17191C` | raised dark panels | paper on it 16.13:1 AAA |
| Paper | `#F4F5F5` | light section ground | ink on it 17.19:1 AAA |
| White | `#FFFFFF` | cards | ink on it 18.77:1 AAA |
| Ink | `#101214` | body text | see above |
| Muted | `#52575D` | secondary text on white | 7.29:1 AAA |
| Dim | `#9BA1A7` | secondary text on carbon | 7.20:1 AAA |
| **Brand red** | `#D2232A` | CTAs, marks, large accents | on white 5.23:1 (AA text, AAA large); white on it 5.23:1 AA |
| Red ink | `#B3161C` | small red text/links on white, hover | 6.89:1 AAA-normal |
| Red lift | `#E8474D` | red accents on carbon | 4.86:1 AA on `#101214` |
| Line / Line-dark | `#E3E5E7` / `#2A2D31` | hairlines | decorative |
| Pb / Zn / Fe | `#5D6166` / `#A9B1B7` / `#7C8288` | material rendering in diagrams only | decorative |

The catalog's interior green is dropped entirely (template artifact, per brief). Red is used at three calibrated intensities so it passes on both grounds instead of one compromise value.

## Type system

- **Display**: `"Barlow Condensed", "Arial Narrow", sans-serif` — 600/700, *italic uppercase* for headlines. Chosen because the wordmark is a bold red italic slab; Barlow Condensed's grotesque-with-speed italic extends that decal voice without imitating it.
- **UI / body**: `"Barlow", "Helvetica Neue", Arial, sans-serif` — 400–700. Same superfamily, so the condensed display and the body share DNA.
- **Data**: `"IBM Plex Mono", "SF Mono", Consolas, monospace` — every SKU, price, weight, count, coordinate and label. `font-variant-numeric: tabular-nums` on readouts and tables so columns of prices align like an instrument, not like marketing.
- Scale: fluid `clamp()` display (3–5.4 rem hero, 2–3 rem page titles), 16 px body, 12–13 px mono metadata with wide tracking for the "etched label" register.

## Grid & layout

- 1180 px content max (1280 on catalog for the facet rail), 20 px gutters, 12-col mental model collapsing to explicit `grid-template-columns` per module.
- Catalog: 264 px sticky facet rail + fluid results (`auto-fill, minmax(216px, 1fr)` cards); rail becomes a full-screen off-canvas drawer under 920 px with overlay and body-scroll lock — one-thumb usable in a shop bay.
- Anything intrinsically wide (size ladder, trade table, size-run table) lives in its own `overflow-x: auto` region; the page body never scrolls horizontally (verified headless at mobile width: `scrollWidth == clientWidth` on all three pages).
- Touch targets ≥ 40–50 px on all steppers, chips and Add buttons.

## Motion

Motion is calibration, not decoration — one signature move plus micro-feedback:

1. **The settle**: hero readout counts 2.75 → 0.00 with a damped-oscillation needle (IntersectionObserver-triggered, ~2.6 s, cubic ease-out), then stamps "■ BALANCED · ONE STEADY WEIGHT".
2. Cards lift 3 px / 150 ms `cubic-bezier(.2,.7,.3,1)`; buttons darken on hover; nothing animates layout.
3. `prefers-reduced-motion: reduce` kills everything and renders the readout pre-settled at 0.00 with the balanced caption — the story survives without the animation.

## The no-photography problem

Photography is treated as *optional garnish*, never structure. Three substitutes carry the visual load:

1. **Spec plates instead of product shots**: catalog cards lead with the number the buyer is actually looking for — a 2.3 rem italic weight numeral — plus series code, element tile, clip glyph, SKU and pack math. A card is a label on a parts bin, which is precisely how this buyer already shops.
2. **Technical line-art**: the product page hero is an inline-SVG section drawing with dimension ticks, hatched flange reference and callouts (red on carbon, drafting-table register). Six clip profiles get distinct stroke glyphs used consistently in filters and picker.
3. **The instrument language itself** (readouts, graduated rules, element tiles, registration corners) gives every viewport a strong graphic without a single JPEG. When the client's photos arrive, they drop into the carbon plates as cut-outs — the design upgrades, but nothing depends on it.

## Honesty constraints respected

Only the client's own claims appear (20+ years, 100% fill rate, 95%+ ≤72 h, QC'd product, OEM-compliant coatings, EasyPeel), and the proof section says so out loud: "Those four claims are the only ones we make." All 370 catalog figures, category counts, facet counts, SKUs and prices are read from `data/products.json` / `data/categories.json` — nothing invented. Two-tier pricing is expressed everywhere ("Retail shown · sign in for trade price"), and the one-nationwide-wholesale-price rule is a headline feature, not fine print.
