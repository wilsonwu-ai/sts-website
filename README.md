# Steady Tire Supply — stsorder.com

Website for Steady Tire Supply (STS), a US wholesale distributor of wheel accessories:
clip-on and adhesive wheel weights, tire valves and lug nuts, shipped from Peachtree City, Georgia.

## Status

Phase 1 — **approval build**. Static, deployed to GitHub Pages, `noindex`. Full information
architecture, the complete 370-part-number catalog with faceted browse and instant part-number
search, cart with correct unit-of-measure handling, and a preview of the member portal.

Not yet transactional. Phase 2 adds Firebase auth, the real wholesale price book behind
approval, and the client-facing admin.

## Commands

```bash
npm run data     # rebuild the catalog from the source spreadsheet
npm run dev      # local dev server
npm run build    # production build
npm run verify   # fail the build if any real wholesale price is recoverable from dist/
npm run check    # build + verify
```

## Pricing model — read this before touching anything price-related

The source spreadsheet contains ONE number per part: the wholesale trade price. The site shows two
tiers, so:

- `data/products.json` is **public** and contains **retail prices only**. Retail is derived from
  wholesale using per-category markups plus charm rounding, deliberately chosen so it is **not
  invertible** — you cannot divide back out and recover the trade price.
- The real wholesale list is written **outside the repository** to `~/.sts-secure/`, mode 0600.
  It is never bundled, never committed, and never rendered.
- Member pricing in this build is an **indicative** per-SKU discount, labelled as such in the UI.
  It does not reproduce a single real trade price.
- `npm run verify` enforces all of the above and fails the build on a regression.

Retail figures are **placeholders**. The client must supply real MSRP before launch.

## Unit of measure

The highest-risk detail in the build. Clip-on and adhesive weights are priced **per box**; valves
and lug nuts **per piece**. Cart quantities are named `containers`, never `qty`, and every price
renders what it buys alongside the derived per-piece cost. Do not remove either.

## Data

`scripts/build_catalog.py` turns the client's pricing spreadsheet into the site catalog and
produces `data/data-quality-report.md`, which lists every defect found in the source file
(187 at last run, including 144 rows naming the wrong material). That report is a client
deliverable, not an internal note.

## Layout

```
data/          generated catalog + the data quality report
scripts/       ETL and the build-time leak gate
src/lib/       catalog access, search, faceting
src/context/   account/pricing tier, cart
src/pages/     routes
src/styles/    design tokens, then site styles
_research/     brief, competitor research, design bake-off (not shipped)
```
