# STS website — handoff notes

**Preview:** https://wilsonwu-ai.github.io/sts-website/
**Repo:** https://github.com/wilsonwu-ai/sts-website
**Status:** Phase 1 approval build. Static, `noindex`, not transactional.

---

## What is built

| | |
|---|---|
| Part numbers live | **370**, from the pricing spreadsheet |
| Categories | Clip-on weights (240) · Adhesive weights (17) · TPMS & valves (48) · Lug nuts (65) |
| Catalog payload | **8 kB gzipped** — the whole index loads at once, so search is instant with no network round trip |
| Routes | Home, catalog, category, product, search, application guide, resources, cart, account, dealer application, about, contact |

**The catalog browses as series ladders, not a flat list.** 240 clip-on weights are really about 20
series, and a buyer picks the series first (material, coating, clip profile) then walks the ladder to
a size. Each series header carries the size count, the pack size and the price range.

**Search is part-number-first.** Typing `TR413` or `REG-100-Zn` puts that exact part at the top, not a
relevance guess. It covers all 370 parts and works offline once the page has loaded.

**Every product draws itself.** We have no photography yet, so each part renders a technical section
drawing generated from its own specification record: the six clip profiles have genuinely different
geometry, and the body length is proportional to the actual mass. It reads as finished rather than as
a missing image. When real photography arrives it drops into the identical slot and **nothing on any
page moves** — the slots are already locked to 1:1.

---

## Three things worth knowing before showing it to Alex

### 1. Every price on the site is a placeholder

The spreadsheet contains one number per part: the **wholesale** price. The site needs two tiers, so
every retail figure shown is derived and is a stand-in. **Alex must supply real MSRP before launch.**

We also deliberately made retail *non-invertible* — per-category markups plus price-point rounding —
so nobody can divide the public price back out and recover his trade pricing. His real wholesale list
is never in the website bundle at all: it is written outside the repository to `~/.sts-secure/`, and
`npm run verify` fails the build if any of that ever regresses.

Member pricing shown after the preview login is an **indicative discount**, not his real price list.
The banner at the top of every page says so.

### 2. The 72-hour shipping claim is not ours to make yet

The printed catalog says *"over 95% of all orders will be shipped within 72 hours of purchase date
from our Warehouses in **Canada**."* Those warehouses are the ones that closed. Repeating the number
for Peachtree City would be a claim we cannot support, so the homepage ships **three** proof stats
instead of four and says only "Ships from Peachtree City, Georgia."

If Alex confirms Georgia hits it, the fourth stat and the second half of the tagline go back in.

### 3. The vehicle application guide has a licensing question

The application chart in Alex's catalog — year/make/model to clip type — is the single strongest
feature we can build, because **no wheel-weight supplier in the market has an interactive version of
it**, while every TPMS supplier does. We checked 24 competitors: the category leader ships a 2018 PDF
and its own "Application Chart" page renders empty.

**It is now live** with **1,733 applications across 38 makes and 184 models** (2009-2022),
transcribed from Alex's own catalog. Every cell was read twice independently and adjudicated against
the printed chart; anything unreadable was dropped rather than guessed, because the wrong clip
profile on a customer's wheel is a real failure and not a cosmetic one.

But that chart carries a **"WEGMANN Automotive shall not be liable…"** disclaimer, which means the
underlying data is likely Wegmann's, not STS's. Before this goes public Alex needs to either confirm
he is licensed to republish it, or replace it with STS's own application data. Flagging rather than
deciding — this is a legal question and worth a professional opinion.

The same question applies to the photography in the catalog: several application shots look like a
manufacturer press kit. Confirm provenance before we extract any of it for the site.

---

## What we found in the pricing spreadsheet

`data/data-quality-report.md` is a client deliverable, not an internal note. **187 defects**, found
automatically while building the catalog:

| Issue | Count |
|---|---:|
| Descriptions naming the wrong material (zinc and steel parts described as "Lead wheel weights") | 144 |
| Descriptions naming the wrong size | 12 |
| Lug nuts with no HEX, thread or length specification | 17 |
| Part numbers appearing at two different bag quantities | 7 |
| Parts with no price at all | 7 |

All of the first two are corrected in the website data — the part number is authoritative and agrees
with the gram column. The rest need Alex.

Also worth telling him separately: **`info@steadytiresupply.ca` bounces today.** That is live lost
revenue and has nothing to do with this project.

---

## Questions only Alex can answer

Ranked by what they block. Worth sending as one message.

1. **What is the retail / MSRP price?** Blocks every deploy. Everything else on this list can wait.
2. **Does Peachtree City hit 95% of orders shipped in 72 hours, and is the 100% fill rate still true?**
   Blocks the proof strip, the shipping page and half the tagline.
3. **Does STS stock TPMS sensors, service kits, truck valves and tire studs in Georgia?** The printed
   catalog says yes; the price list contains **zero** of them. Right now they are presented as catalog
   range with "request a quote" rather than as buyable parts.
4. **Is the application-guide data licensed to STS?** See above.
5. **Is one-business-day account approval real?** Myers takes two business days and now asks people to
   phone in. If STS can beat that, it is a claim worth printing. If not, we say nothing.
6. **The seven unpriced parts and the 19 lug nuts with no specification** — price them, spec them, or
   retire them.
7. **Order minimums, credit terms and limits** — who gets Net 30, and who approves it?
8. **Are there ship-to-state restrictions on lead wheel weights?** Several US states restrict them.
   Outside our expertise: worth checking with counsel before the cart goes transactional.
9. **Domain.** `stsorder.com` is secured and is what he asked for, so that is what we built toward. Our
   recommendation is that **`steadytiresupply.com` should stay primary** with `stsorder.com` redirecting
   to it — it is the exact brand name, it has real age, and it is already printed in every catalog a
   customer holds. `sales@stsorder.com` is a harder email address to give a supplier over the phone
   than `sales@steadytiresupply.com`. His call; the build is domain-agnostic either way.

**Decided already, no need to ask, but he should know:** the site is English only for launch (a
language switcher would rebuild the exact importer signal the US relocation story is trying to
retire); the catalog's green accent is a template artifact and is gone; red is `#C2181B` and is
reserved for interactive elements only.

---

## What Phase 2 adds

Firebase authentication with self-signup **off**, the real wholesale price book behind approval with
instant revocation, the dealer application and approval flow, and an admin where Alex can change a
price, approve a dealer and upload a product photo **without calling us**. Phase 3 adds payments and
terms. Phase 4 is the moat: the cross-reference lookup and the full application guide.

The whole Phase 2 system fits inside the Firebase free tier. Realistic running cost is a few dollars
a month.

---

## Running it

```bash
npm install
npm run data     # rebuild the catalog from the spreadsheet
npm run dev
npm run check    # build, then fail if any real trade price is recoverable
npm run deploy   # build for GitHub Pages, verify, publish
```

Before touching anything price-related, read the pricing section of `README.md`.
