# STEADY TIRE SUPPLY — MASTER BRIEF
### The single source of truth for design and build

**Client:** Steady Tire Supply · AmerAsia Premier Group · Alex Xu
**Warehouse:** 465 Hwy 74 South, Peachtree City, GA 30269 · 1-404-695-7300
**Date:** 2026-07-24 · **Status:** Approved for build
**Supersedes:** every recommendation in docs 01 through 06 where this document contradicts them.

---

## HOW TO USE THIS DOCUMENT

Docs 01 to 06 are the research. **This is the decision.** Where they disagreed, this brief picks a side and says why. If a research doc says something this brief does not, the research doc still applies. If it contradicts this brief, this brief wins.

Reading order for a new team member: §1 (thesis), §8 (design principles), then whichever of §4 to §7 you are building.

| Doc | Still authoritative for |
|---|---|
| `01-competitor-landscape.md` | competitor facts, the steal/avoid lists, verification log |
| `02-eatazn-teardown.md` | the reference site's exact tokens and the do-not-inherit checklist (§13) |
| `03-best-in-class.md` | the reference set and the McMaster deep dive |
| `04-seo-ia.md` | migration mechanics, redirect plan, structured-data templates, keyword tiers |
| `05-brand-platform.md` | the full voice section, the ten rewrites, the photography brief |
| `06-systems-design.md` | firestore.rules, storage.rules, document shapes, failure analysis |

---

## §0. THE CONTESTED CALLS, RESOLVED

Ten places where the research disagreed with itself, the brief, or the data. Each is now settled.

| # | The disagreement | **The call** | Why |
|---|---|---|---|
| 0.1 | Brief says `stsorder.com` is primary. Doc 03 built on that. Docs 04 and 05 argue for `steadytiresupply.com`. | **`www.steadytiresupply.com` is primary. `stsorder.com` 301s whole-domain.** Build is domain-agnostic; the flip is one env var. | Exact-match brand, real age, printed in every catalog already in a customer's hands, and it passes the supplier-vetting check that `sales@stsorder.com` fails. Contaminated history is a one-day scrub; domain authority is a two-year build. **This is the one item on the list Alex can overrule** (§10.1). The hard rule holds either way: email is `@steadytiresupply.com` always, and the site never brands itself "STS Order." |
| 0.2 | Three reds across three assets. Doc 02 proposed the `#C8102E` family. Doc 05 pixel-sampled and computed. | **`#C2181B`.** Every asset re-cut to it. | Doc 05 did the math. It sits at the centre of the wordmark's saturation cluster (the wordmark is the equity carrier) and clears WCAG AA in both directions: 5.84:1 as text on paper, 6.10:1 as a fill under white. Pantone 485 / `#DA291C` passes at 4.66 with no margin. Free headroom wins. |
| 0.3 | Doc 03 said "Inter / Söhne class grotesk." Doc 05 said Archivo, with an argument. | **Archivo + JetBrains Mono.** Variable, self-hosted, subset to Latin. Two families, total. | Archivo's squared industrial skeleton harmonises with the italic slab wordmark where Inter reads as generic SaaS, and its variable width axis gives condensed table headers from the same file. The mono is error prevention, not decoration: `PC025-52FE/USA Gp Lp` is dense with `0/O`, `1/l/I`, `5/S`, `8/B`, and a mis-transcribed part number is an RMA. |
| 0.4 | Is the green a brand colour? | **No. Confirmed template artifact, twice.** Drop it. One exception: functional status green `#1F7A45`, at 13px or smaller, on stock state only. | `#618A3E` is the matte the logo was extracted against (23,843 px, dominant colour of the lockup PNG) and it runs every template element on interior pages while appearing nowhere on the art-directed cover. The cover is the brand. The interior is a Word template. |
| 0.5 | Bilingual EN/中文, open in the brief. | **English only. No `/zh/`, no switcher, not at launch.** Data model is locale-aware from day one. | All three docs agree on the answer; doc 05 has the decisive reason and it is a brand reason, not an SEO one. A language switcher rebuilds, in the most visible position on the page, the exact importer signal the domain scrub is paying to remove. The relocation story and a bilingual site cannot both be true on the page. **Do not ask Alex whether. Tell him what, and why, and how we will revisit at 90 days on a named-account signal.** |
| 0.6 | Is STS "new to the USA"? | **No. Never say new, now open, launching, or expanding.** | The printed catalog back cover already lists the Peachtree City warehouse, the 404 number and the `.com` email alongside Vancouver and Montreal. STS did not move to America. It closed the Canadian half of a company that already had an American half. The true story is stronger and needs no embellishment: **the Georgia warehouse has been shipping; the company consolidated into it.** |
| 0.7 | The 72-hour / 100% fill-rate proof strip. | **Blocked pending one client answer.** Launch default if unanswered: `In stock and shipping from Peachtree City, Georgia.` and a three-stat strip, not four. | The catalog's own words are "within 72 hours of purchase date **from our Warehouses in Canada**." Copying it forward unchanged is a false claim. This is the single highest-risk item in the build: a buyer told 72 hours who waits nine days does not complain, he just never returns and tells the other shops in town. See §10.1 Q1. |
| 0.8 | How many indexable product pages? Doc 03 said ~30. Doc 04 said 120 to 130. | **56 PDPs from the priced data available today** (~94 indexable URLs total), inside a template that scales to 130 when the rest of the catalog is priced. | Doc 04's count assumed the full printed catalog. The priced spreadsheet does not contain it (§0.9). See §5.2 for the exact derivation. |
| 0.9 | **The printed catalog and the price list do not describe the same company.** | **Phase 1 sells only what is priced. TPMS sensors, service kits, truck valves and tire studs are presented as catalog range with `Request a quote`, not as buyable SKUs.** | Measured against `data/products.json`: 370 priced SKUs are 240 clip-on, 17 adhesive, 47 TR-series valves, 1 TPMS valve, 65 lug nuts. **Zero TPMS sensors. Zero F-series service kits. Zero TKTV truck valves. Zero tire studs.** This is the largest single gap between the brief and reality, and it partially disarms the cross-reference moat, which doc 04 scoped on TPMS service-kit interchange data. See §10.1 Q2 and §11. |
| 0.10 | Retail price provenance. | **The current derivation is a P0 that blocks every deploy.** Retail must become an independent MSRP decision by the client. | `build_catalog.py` sets `RETAIL_MULTIPLIER = 1.35`. Dividing published retail by 1.35 recovers **370 of 370** real wholesale prices to within one cent. Separately, `DEMO_MEMBER_DISCOUNT = 0.26` against `1 − 1/1.35 = 0.2593` means the approval build renders the client's real trade price list in the browser on 173 of 370 SKUs exactly and 315 within a cent. Gitignoring the wholesale file while publishing a linear transform of it is theatre. See §12.1. |

---

## §1. STRATEGIC THESIS

Steady Tire Supply sells parts that cost between twenty cents and forty-four dollars, into a category where every competitor competes on unit price, and that framing is wrong in a way that is profitable to correct: **the cost of a wheel accessory is never its price, it is the labour hour it holds hostage when the right one is not on the shelf.** So this website is not a store, it is a availability instrument. It exists to let a tire shop, a chain buyer, a mobile tech or a jobber establish in under sixty seconds that STS has the exact part they are holding, at a price they can see without asking, shipped from Georgia, and then leave. Everything follows from that: a public retail price on every SKU because "call for pricing" reads as *we price by how much we think you'll pay*; one unified nationwide wholesale price behind an approved login because the absence of tiers is a trust mechanism, not a pricing convenience; part-number search and a quick-order pad ahead of category browsing because these buyers arrive knowing what they want; and, as the only durable moat available to a distributor with no domain authority, the technical layer that this entire category has left in PDFs. Not one wheel-weight vendor found, manufacturer or distributor, dated or modern, offers an interactive way to find the right weight for a wheel. Three capabilities exist separately in this market and nowhere together: a faceted transactable catalog with public prices, a technical fitment and cross-reference lookup, and an approved-member wholesale portal with terms. **A + B + C on one domain is the whole strategy**, and the site's job is to make 370 part numbers feel like three questions rather than an inventory problem, which is also the only correct answer to Perfect MultiFit's live attack that breadth is the buyer's burden. Breadth is not the burden. Breadth is why the fill rate is possible.

**The spine. Every build decision answers to this sentence:**

> **The cheapest part in the bay is the one that stops the job.**

If a design or copy decision does not serve the spine, it is decoration.

---

## §2. BRAND PLATFORM, COMPRESSED

### 2.1 Palette

Near-monochrome base, one saturated accent, restrained functional set. Ship as CSS custom properties. **No hex literals in components.**

```css
:root {
  /* brand */
  --sts-red:         #C2181B;  /* CTA fill, links, active, one hero accent. 5.84:1 on paper */
  --sts-red-deep:    #A31316;  /* hover/pressed, red text needing weight. 7.55:1 AAA */
  --sts-red-bright:  #E8483F;  /* dark surfaces ONLY. 5.05:1 on ground */

  /* ground */
  --sts-ground:      #0C0C0F;  /* hero + footer. paper on it = 18.69:1 */
  --sts-ink:         #14151A;  /* headings. 17.44:1 */
  --sts-body:        #2A2C33;  /* body copy. 13.34:1 */
  --sts-muted:       #5C5F66;  /* captions, sub-labels. 6.12:1 */
  --sts-dark-muted:  #A8ABB3;  /* secondary text on ground. 8.50:1 */
  --sts-paper:       #FAFAF8;  /* body ground. warm off-white, never pure white */
  --sts-surface:     #FFFFFF;  /* cards, table rows lifted off paper */
  --sts-hairline:    #E2E1DC;  /* decorative rules ONLY. 1.25:1 */
  --sts-border:      #8A887F;  /* functional borders: inputs, selects. 3.40:1, WCAG 1.4.11 */

  /* status — dot PLUS word, never colour alone */
  --sts-in-stock:    #1F7A45;  /* ≤13px, status only. see §0.4 */
  --sts-low-stock:   #8A5A00;
  --sts-out:         #A31316;  /* reuses red-deep. no fourth hue */
  --sts-info:        #1F5FA8;
}
```

**Five discipline rules, enforceable in review:**
1. Red is for interaction and one hero accent. Not headings, not borders, not icons, not table headers. If red appears on a heading, a badge, a border and a button, it stops meaning *click here*.
2. Red never carries small text on a dark ground. Use `--sts-red-bright`.
3. No green outside the status token. `#618A3E` and every template green is retired.
4. No gradients. No drop shadows. Elevation is hairlines and ground changes. `box-shadow: 0 4px 6px rgba(0,0,0,.1)` on every card is the definitive 2021 tell.
5. Dark hero and dark footer bracket a light body. The dark zones are where the brand performs. The catalog stays bright and functional, because dense tabular data on dark is measurably harder to scan and worse to print.

### 2.2 Type

**Archivo** (variable `wght` 100–900, `wdth` 62–125, OFL) + **JetBrains Mono** (variable `wght` 100–800, OFL). Self-hosted, subset Latin, `font-display: swap`. Two files, not twelve.

| Role | Spec |
|---|---|
| Display / hero | Archivo 700–800, `wdth` 100–110, tracking `-0.03em`, 64–96px desktop |
| Section headings | Archivo 600, tracking `-0.02em` |
| Body | Archivo 400, 16–17px, `line-height 1.6` |
| Table headers | Archivo 600, `wdth` 87 condensed, uppercase, tracking `+0.04em`, 12–13px |
| Buttons | Archivo 600, tracking `+0.01em` |
| **Every part number, size, gram, torque, pack qty, dimension** | **JetBrains Mono 500**, tracking `+0.01em` |
| Spec badges / pills | JetBrains Mono 500, 11–12px, uppercase |
| Prices | Mono for the figure, Archivo for the `/ box (50 pcs)` qualifier. The number is data, the unit is language. |

Fallbacks: `Archivo, "Helvetica Neue", Arial, system-ui, sans-serif` · `"JetBrains Mono", "SF Mono", Menlo, Consolas, monospace`.
If the client rejects Archivo, substitute **Inter**. Never Roboto Condensed, Open Sans or Raleway: that is the eatazn stack and the point is to clear it.
**The type scale must be wide.** 64–96px hero against 13px spec tables. That gap *is* the industrial look.
**The logo is the only italic on the site.**

### 2.3 Voice

**Register: a competent counter person who knows the catalog cold.** The tone of someone who hears a part number and says *"Yep, that's the 52-strip box, we've got it, it'll go out today."* Not a marketer. Not an engineer showing off. Not a friend.

Voice is fixed. Tone flexes: flat and dense on PDPs and specs; confident and plain on the homepage; direct with a next action on errors and out-of-stock; precise and unambiguous on approval and terms.

**The ten rules:**
1. **Numbers over adjectives.** Not "fast," but "72 hours." Not "huge selection," but "370 part numbers."
2. **Nouns the trade uses.** Clip-on, stick-on, adhesive, coated, segment, strip, box, case, relearn, torque. Never "product solution," never "offering."
3. **Unit of measure is never implicit.** `$3.08 / box (50 pcs) · $0.062 ea` or `$0.79 / piece`. This is a correctness rule, not a style rule.
4. **Short sentences.** Fifteen words is long. Fragments are fine.
5. **Second person, active voice.**
6. **Never apologise for the business model.** Wholesale requires approval. State it once, plainly, move on.
7. **No exclamation marks. Anywhere.**
8. **Say the hard thing plainly.** Out of stock means out of stock, with a date if there is one, and an honest blank if there is not.
9. **No em-dashes in client-facing copy.** Period or colon.
10. **Never "we're excited."** Nobody has ever been excited about a wheel weight.

**Banned:** solutions · premium · world-class · cutting-edge · revolutionary · state-of-the-art · industry-leading · one-stop shop · your trusted partner · unparalleled · seamless · we're excited · elevate · empower · journey · passionate · Oops · exclusive · VIP · unlock · new · now open · launching · expanding into the US.

**Never claim** (nothing in the source material supports these): ISO or IATF certification · OEM supply contracts or named OEM approvals · DOT/TPMS regulatory certification · square footage · employee count · customer count · years in the US specifically · manufacturing capability · patents · any superlative · same-day shipping · free shipping.
**The coating trap:** write `OEM-compliant coating`. Never `OEM-approved`, never `OEM supplier`, never a carmaker's name. The catalog says STS asserts compliance. That is not an OEM approving STS.

### 2.4 Tagline and the headline set

> # Nothing but wheel accessories. Nothing out of stock.

The only candidate that does both required jobs. The company is called Steady **Tire** Supply and sells no tires, so the line is obligated to state the category. And it must differentiate. Parallel "Nothing / Nothing" is memorable without being cute, and it is a claim rather than a feeling, which is the correct register for a trade buyer.

- **Launch default if §10.1 Q1 is unanswered at design freeze: `Nothing but wheel accessories.`** alone. Half the line, all of the honesty, and the second half becomes something to earn back.
- **`One price. Nationwide. No tiers.`** is the hero banner, not the tagline. Both appear on the homepage in different roles.
- **`The Steady Supply`** is reserved for print and trade show. Too good to discard, cannot carry the category. Never run it in the same layout as the tagline.

**Hero H1:** `Wheel accessories. In stock. Shipped from Georgia.`
**Hero sub:** `Clip-on and adhesive weights, valves, lug nuts. One wholesale price, nationwide.`

### 2.5 Identity rules

- **Wordmark = the signature.** Site header, footer, invoices, catalog cover. Primary mark, full stop.
- **Badge = the icon.** Favicon, app icon, PWA tile, and the branded placeholder inside every empty product image slot. That last use solves a problem the build already has.
- **Never both marks in one header.** The catalog's double-mark header is retired.
- **Permanent descriptor lockup** in the footer, on About, in email signatures and in `Organization` JSON-LD:
  `Steady Tire Supply` / `Wheel Accessories Distributor`
- `Steady Tire Supply` on first mention in any page's body copy, `STS` thereafter. **"Steady" alone is never the company name in copy.**
- **One phone number: 1-404-695-7300.** One email domain. One country. The ICP beian string `浙ICP备2026041090号-1`, the `福易春美国ERP` title fragment, the Canadian `1-855-475-6868` and the dead `.ca` email are removed everywhere they exist. These are identity problems before they are SEO problems.

### 2.6 Imagery, for photography that does not exist yet

1. **Lock aspect ratios now.** Products 1:1. Category headers 16:9. Hero 21:9 desktop / 4:5 mobile. Reserve with CSS `aspect-ratio`. **Nothing on the page may resize when photography lands.**
2. **The empty state is designed.** `--sts-ground` at 4%, STS badge centred at 32% width and 12% opacity, part number in JetBrains Mono beneath. An empty grid must look deliberate, not unfinished.
3. **The 31 catalog pages are a legitimate image source today.** Extracted, cleaned, placed on a consistent ground, they carry the catalog until real photography arrives. **Do not launch with grey boxes when real assets exist in the PDF.**
4. **No stock photography of tire shops.** Every competitor uses the same handful of Shutterstock mechanics. One exception: a real photograph of the Peachtree City warehouse, which does more for the consolidation story than any amount of copy and is the first frame to request.
5. **Never a stock photo of a tire.** It re-commits the exact error the company name already makes.

Full photography brief to send Alex before the shoot: doc 05 §8.6.

---

## §3. SITEMAP AND URL SCHEME

### 3.1 Principles

1. **No selector of any kind.** No region, no language, no store picker. One nationwide price list, one warehouse, one shipping origin. This is the explicit divergence from eatazn and it is also a differentiator worth saying out loud rather than merely omitting.
2. **Namespaces never collide.** `/catalog/` browses. `/products/` is a thing you buy. `/parts/` resolves a part number. `/cross-reference/` and `/application-guide/` are tools. One meaning per prefix.
3. **Categories nest, products are flat.** Breadcrumbs carry the hierarchy signal. Recategorising a product must never change its URL.
4. **Public by default. Gate the price, not the product.** Every product is crawlable and readable by anonymous users and by Google. Only the wholesale number is behind login. This is what keeps the site out of cloaking territory.
5. **Unit system is a property of the clip series, not a URL dimension.** REG/AW/MC/Tc/MCc/AWc are imperial. FNc/IAWc are metric. A `1.00 oz IAWc` does not exist. Picking the series determines the unit, which collapses a whole dimension.
6. **Trailing slash on directories, lowercase, hyphens, no extensions, no query strings in canonicals.** Thread sizes are slug-safe: `12x1-25`, `9-16x18`, `1-2x20`. Document the mapping in code; it is a recurring 404 source.

### 3.2 The map

```
/                                             Home
│
├── /catalog/                                 Catalog root, all categories
│   ├── /catalog/clip-on-wheel-weights/       hub: materials, coatings, series explained
│   │   ├── .../lead/            .../lead-coated/
│   │   ├── .../zinc/            .../zinc-coated/
│   │   └── .../steel/           .../steel-coated/
│   │        └── optional L4 alias: .../zinc/mc-series/   (indexable)
│   ├── /catalog/adhesive-wheel-weights/
│   │   ├── .../boxes/                        52 / 28 / 24 / 16 strip
│   │   └── .../rolls/                        300 / 715 pc
│   ├── /catalog/tire-valves/
│   │   ├── .../snap-in/                      TR412 413 414 415 416 418 425
│   │   ├── .../clamp-in/                     TR500 501 542-546 570-574
│   │   ├── .../high-pressure/                TR600HP 602HP 801HP 802HP
│   │   └── .../tpms-valves/                  TPMS-413  (1 priced SKU today)
│   ├── /catalog/lug-nuts/
│   │   ├── .../12x1-25/  .../12x1-5/  .../14x1-25/  .../14x1-5/
│   │   └── .../9-16x18/  .../1-2x20/
│   └── /catalog/tpms-sensors/                RANGE PAGE, not buyable — see §0.9
│       /catalog/tire-studs/                  RANGE PAGE, not buyable — see §0.9
│
├── /products/{slug}/                         PDP, flat, ~56 today, template scales to ~130
│       /products/mc-clip-on-zinc/
│       /products/tc-clip-on-lead-coated/
│       /products/tr413-snap-in-valve/
│       /products/quarter-oz-adhesive-low-profile-box/
│       /products/lug-nuts-12x1-5/
│
├── /parts/{part-number}/                     301 → PDP + preselected variant. ALL 370. Never indexed.
│
├── /cross-reference/                         the moat, Phase 4 — see §0.9 / §11.1
│   └── /cross-reference/{brand}/{part}/      schrader | napa | dill | plombco | perfect-equipment
│
├── /application-guide/                       YMM selector, Phase 4
│   └── /{make}/  /{make}/{model}/  /{make}/{model}/{year}/    (index selectively)
│
├── /resources/
│   ├── /part-number-decoder/                 PC/ZC · 025/050/100 · GP/BK/SL · CNB/USA/LOH · Lp/Sp
│   ├── /wheel-weight-series-guide/           REG AW MC Tc MCc AWc FNc IAWc
│   ├── /lead-vs-zinc-vs-steel/
│   ├── /adhesive-tape-comparison/            US White vs Norton Blue, retention chart
│   ├── /low-profile-vs-standard-profile/
│   ├── /how-to-install-clip-on-weights/
│   ├── /how-to-apply-adhesive-weights/
│   ├── /snap-in-vs-clamp-in-valves/
│   └── /lead-weight-regulations/             ⚠ legal review required before publish
│
├── /downloads/          catalog PDF, price list, application chart, rim gauge
├── /about/              20+ years, consolidation into Georgia, quality
├── /shipping/           ship-from-Georgia, fill rate, freight terms       ← §0.7 gate
├── /contact/            full NAP in crawlable text, map, dock + receiving hours
├── /request-a-quote/
├── /become-a-dealer/    wholesale application entry point
│
├── /cart/  /checkout/  /search/                       noindex
│
└── /account/            noindex + robots-disallowed + behind auth
    ├── /login/          index this ONE page  (brand query "sts login")
    ├── /register/       index — it is a conversion page
    ├── /dashboard/      /wholesale-price-list/   /quick-order/   /bulk-order/
    ├── /orders/   /orders/{id}/   /reorder/
    ├── /invoices/   /payment-methods/   /credit-terms/   /settings/

/admin/    noindex, disallowed, admin claim only, code-split
           applications · products · pricing · inventory · images · orders · members · site
```

### 3.3 Indexation policy

- **370 SKU pages: no.** A URL earns indexation only on the 5-of-5 test (doc 04 §3.4): ≥5 unique spec fields, ≥150 words of genuinely unique prose, ≥1 unique media asset, ≥1 unique relationship, and a distinct primary query it is the single best answer for. Score ≤3 and it is a variant, not a page.
- **Every one of the 370 part numbers appears verbatim as indexable text** in a real server-rendered `<table>` on its parent page. Not in a JS widget, not in an image, not behind a lazy tab. Google indexes long-tail alphanumerics out of table cells extremely reliably.
- **`/parts/{part-no}/` resolves all 370** with a 301 to the parent PDP and the variant preselected, plus a row `#anchor`. Reps paste these into email; customers bookmark them; print them on packaging. Zero indexation risk because 301s are not indexed.
- **Promotion is evidence-driven.** When a part number starts generating Search Console impressions, promote it out of the variant table into its own page. Indexation grows from proof, not from a CSV export.
- **Facets:** only allowlisted single facets get crawlable URLs (series, sensor brand, rim hole, hex). Everything else is a `?param` + `noindex` + canonical to the clean category + `Disallow`. Multi-facet combinations are never indexable. That is how a 100-page site becomes a 40,000-URL crawl trap.
- **JSON-LD `Offer.price` always equals the retail price a logged-out visitor sees rendered on that URL. The wholesale price never appears in structured data, meta tags or initial HTML, on any page, ever.** No `eligibleCustomerType` business price. No `aggregateRating` (there are no reviews; fabricating them is a manual-action trigger).
- **`LocalBusiness` is not shipped reflexively.** Only if Peachtree City has staffed premises a customer can visit, in which case `AutoPartsStore` with real hours. Otherwise `Organization` with a `PostalAddress` and no opening hours. See §10.1 Q6.

---

## §4. HOMEPAGE MODULE SEQUENCE

Mirrors eatazn's narrative arc, because that is what "the same overall model" reliably means from a client who is a restaurateur, not a web architect. Restaurant-specific slots are swapped for B2B equivalents. The one module that gets deleted outright is the store selector.

Vertical rhythm **104 / 80 / 64px** desktop / tablet / mobile. Container **1200px**. Both carried from eatazn deliberately: cheapest possible way to make STS read as its sibling without inheriting its architecture.

| # | Module | The job it does | Copy angle |
|---|---|---|---|
| **0** | **Sticky header.** Wordmark left. `Products▾ Catalog About Resources Contact` centre. **Part-number search field**, then `Request a Quote` (ghost) + `Wholesale Login` (solid red) right. | Lets the 70% who arrive knowing a part number leave the homepage in one action. eatazn's header is not sticky and has one CTA; both are defects. | Search placeholder: `Part number, e.g. REG-100-Zn or TR413` |
| **1** | **Hero.** Static full-bleed, dark `--sts-ground` overlay, carbon-fibre texture at ≤6%. H1 + one value line + one dominant red pill + a secondary ghost. No video, no carousel. | States category, availability and origin in seven words, then gets out of the way. eatazn's hero has zero words and no H1; that works for food and fails for parts. | H1 `Wheel accessories. In stock. Shipped from Georgia.` · sub `Clip-on and adhesive weights, valves, lug nuts. One wholesale price, nationwide.` · `[Browse the Catalog]` `[Download the Catalog PDF]` |
| **2** | **Proof strip.** Three or four stats, mono numerals, hairline dividers, immediately under the hero. | The trust block B2B cannot skip. Converts the brand from assertion to arithmetic. | `20+ Years` · `370 Part Numbers` · `One Nationwide Price` · **`95%+ Ship in 72 Hours` only after §10.1 Q1 clears.** Unanswered, ship three stats. Never a placeholder number. |
| **3** | **Shop by Category.** 4-up cards. Image slot 1:1 → category name → count and from-price → **spec line** → `Browse`. | The single best pattern on the reference site, kept almost verbatim. The spec line is what makes a card scannable to a trade buyer. | `Clip-On Wheel Weights` · `240 SKUs · from $1.38/box` · `Lead · Zinc · Steel · coated & un-coated` (verified from-prices: clip-on $1.38/box · adhesive $10.00/box · valves $0.20/piece · lug nuts $0.31/piece) |
| **4** | **Brand story.** Eyebrow H6 → H2 → three short paragraphs → warehouse photo, square. | Answers "who am I buying from" without a single unfalsifiable adjective. | `We have sold wheel accessories, and only wheel accessories, for more than 20 years. Our warehouse is in Peachtree City, Georgia. We ship across the United States.` H1 lives in the hero; this is H2. |
| **5** | **Why STS.** 4-up, one consistent CTA. | Named features beat bulleted benefits. This is where WEGMANN's four-part promise structure maps almost exactly onto STS's own stated advantages. | `Complete line, one supplier` · `Ships from Georgia` · `OEM-compliant coating: resists corrosion and car-wash chemicals` · `EasyPeel tape: the backing is wider than the weight, so you grab the edge and pull. No scraping.` |
| **6** | **Two-up tiles**, dark inset panel device carried from eatazn. | STS's two highest-value conversions, side by side, at equal weight. | Left `Download the 31-page product catalog` · Right `Open a wholesale account. Apply in about three minutes.` |
| **7** | **Wholesale split banner.** Image left, copy + CTA right, `--sts-ground`. | The single most differentiating commercial fact in the brief, said out loud instead of merely implemented. | H2 `One price. Nationwide. No tiers.` · body `A single wholesale price list for every approved account in the United States. Not tiered by store, region or customer.` · `[Member Login]` `[Apply for an account]` |
| **8** | **Featured product / new arrival.** Full-bleed. | Optional. **Build only if real photography exists.** An empty 200px feature is worse than no feature. | Cut at launch unless the client's shoot has landed. |
| **9** | **Two-up conversion cards.** Subtle border lift, no hover scale. | Catches the two audiences the catalog does not serve directly. | `Become a Distributor` · `Technical Support: application charts, rim gauges, product samples` |
| **10** | **Fat footer.** Four columns (`Products` / `Company` / `Account` / `Support`) + NAP block + descriptor lockup. | Local signal, trust furniture, and the identity fix in one place. | `465 Hwy 74 South, Peachtree City, GA 30269` · `1-404-695-7300` · hours · `Steady Tire Supply / Wheel Accessories Distributor`. No socials unless real accounts exist. No staff doors in a public footer. |

**Deleted from the reference model, deliberately:** the `/ordernow/` six-location routing grid, the Agile Store Locator, the seven location detail pages, the loyalty/rewards programme, the franchise page, eGift cards, and every transaction offloaded to a third-party domain.

---

## §5. CATALOG UX SPEC

### 5.1 Taxonomy

The hard problem is clip-ons: material × coating × clip profile × size × unit system. Five dimensions, 240 SKUs. Naive nesting is unusable; naive flattening is unusable. The catalog itself supplies the key: **the series determines the unit system**, which collapses the fifth dimension entirely.

| Dimension | Role | Lives in |
|---|---|---|
| Product type (clip-on / adhesive) | L2 category | URL path |
| Material + coating (lead / lead-coated / zinc / zinc-coated / steel / steel-coated) | L3, "the shelf" | URL path |
| Clip profile series (REG, AW, MC, Tc, MCc, AWc, FNc, IAWc) | **the product** | product slug |
| Size (12 imperial or 12 metric) | **variant** | table row + selector + `#anchor`. Never a URL. |
| Unit system | derived from series | filter chip only |

**Verified series map from the priced data.** REG, AW, MC are un-coated imperial. Tc, MCc, AWc are coated imperial. FNc and IAWc are coated metric. There are no un-coated metric SKUs in the priced list. Lead carries all eight series; zinc and steel carry six each. That yields exactly **20 clip-on family PDPs**, each with a 12-row size table.

Adhesive is a worse matrix on paper and simpler in the priced data: 17 SKUs across 3 colour/tape pairs (Gray + US White, Silver + US White, Black + Norton Blue), 3 sizes, 2 profiles, box (52/28/24/16 strips) or roll (300/715 pc). **The catalog's own page 10 is a configurator spec:** *choose size → colour → tape → strip packaging → thickness → packaging*. Build the PDP exactly like that page. The client already designed it. **5 family PDPs.**

Valves: 48 priced SKUs collapse to **24 PDPs on the base TR number**, with finish and length suffixes (`C`, `AC`, `D`, `E`, `-27`) as variants. `TR413` is an independently searched industry designation with real commercial SERP competition. `TR413C` is not. This corrects doc 04's "~50 individual valve pages."

Lug nuts: **6 thread-group pages** plus one holding page for the 19 SKUs with no thread data. All 65 part numbers live as rows in sortable tables. Never 70 pages of `19HEX, 12x1.25, 23mm`.

### 5.2 The page-count derivation

| Class | PDPs | SKUs held as rows |
|---|---:|---:|
| Clip-on families (series × material) | 20 | 240 |
| Adhesive families (size × profile × box/roll) | 5 | 17 |
| Tire valves (base TR number) | 24 | 48 |
| Lug nuts (by thread) + 1 unspecified | 7 | 65 |
| **Total PDPs from priced data** | **56** | **370** |
| Category + hub pages | ~18 | |
| Resources, downloads, static, account entry | ~20 | |
| **Total indexable URLs at launch** | **~94** | |

Doc 04's 120 to 130 remains the correct target once TPMS sensors, service kits, truck valves and studs are priced. The template does not change; only the row count does.

### 5.3 Facets

Persistent chip rail above the results, showing every active constraint with one-click clear. Users will over-filter to zero results; the escape hatch must be obvious. Options that would yield zero are disabled and labelled, never silently dead.

| Category | Facets |
|---|---|
| Clip-on | Material `Pb / Zn / Fe` · Coating `coated / un-coated` · Series `REG AW MC Tc MCc AWc FNc IAWc` · Unit `oz / gr` · Size range · Pcs per box `25 / 50` |
| Adhesive | Size `¼ / ½ / 1 oz` · Profile `Lp / Sp` · Colour `Gray / Silver / Black` · Tape `US White / Norton Blue` · Format `box / roll` · Strip count |
| Valves | Type `snap-in / clamp-in / high-pressure` · Rim hole · Effective length · Max pressure · Finish `rubber / chrome sleeve` |
| Lug nuts | Thread · HEX · Length · Bag qty `10 / 40` |
| Everywhere | **In stock** · **Price range** |

**Persistent context bar.** A slim sticky bar carrying an `oz ⇄ gr` toggle and a material preference chip set, persisted in `localStorage` across navigation. A steel-only shop should never see lead SKUs again after saying so once. This converts a generic catalog into a personalised one with no backend, and it is the cheapest personalisation available at this catalog size.

### 5.4 Search

**Client-side, over the full index, zero latency, zero backend.** All 370 SKUs ship in the bundle at 9.1 KB gzipped. Fuzzy-match locally. At this catalog size STS can be genuinely faster than McMaster, and that is not a metaphor.

- **Normalise on write and on read:** uppercase, strip `-`, `_`, `/`, spaces. `pc050 24fe usa gp lp`, `PC050-24FE/USA`, `pc05024feusagplp` all resolve.
- Match on part number, SKU, description, material, series, size, and trade names.
- **Deduplicate by `partNumber`** and present a pack chooser. Seven lug nut part numbers exist at two bag sizes; showing two near-identical rows is a defect. Note `partNumber` is **not unique**; `sku` is. Any `Map` keyed on `partNumber` silently drops 7 SKUs. Write the collision test.
- Exact → prefix → Levenshtein ≤2 with an explicit "Did you mean," **never** auto-serving a fuzzy match as if it were exact.
- **Log every zero-result query.** That log is free keyword research and a product-gap report in the same file.
- Mobile-first, hard. This gets used one-handed in a service bay with dirty gloves. 44px minimum tap targets, numeric-friendly keyboard, works on bad LTE.

### 5.5 List and grid

Both views on every category page, toggle persisted.

- **Table is the default on desktop.** Sortable columns, sticky header, checkbox-to-compare, add-to-cart from the row. For a buyer scanning 36 sizes, a table beats a card grid every time, and density is back for technical audiences: the 2018–2022 "one enormous card, three per row" pattern now reads as low-information.
- **Cards are the default on mobile**, collapsing to stacked rows with large tap targets.
- Columns: `Part No. · Description · Size (oz) · Size (g) · Pcs/Box · Retail · Per piece · Stock · [Qty] [Add]`.
- Server-rendered. That table is what makes the category page substantial and it is where the long-tail part numbers get indexed.

### 5.6 Product card anatomy

Fixed. Every card on the site, every context.

```
┌─────────────────────────────┐
│  IMAGE SLOT — locked 1:1    │   badge placeholder + part no. until photography lands
│                             │
├─────────────────────────────┤
│  MC-100-Zn          ← mono, 13px, --sts-ink
│  1.00 oz MC Clip-On Wheel   │   ← Archivo 600, 15-16px, 2 lines max, clamped
│  Weight, Zinc, Un-coated    │
│                             │
│  [Zn] [UN-COATED] [MC]      │   ← spec badges: mono 11px uppercase, hairline border,
│  [28 g] [25/BOX]            │      2px radius. NEVER red. max 5.
│                             │
│  $9.29 / box (25 pcs)       │   ← mono figure, Archivo qualifier, --sts-ink
│  $0.372 ea                  │   ← --sts-muted, 13px. ALWAYS present.
│  Wholesale available to      │   ← 12px --sts-muted, guests only
│  approved accounts           │
│                             │
│  ● In stock                 │   ← dot + word. --sts-in-stock ≤13px. never colour alone
│                             │
│  [ − 1 + ]  [ Add to cart ] │   ← stepper in CONTAINERS, red solid CTA
└─────────────────────────────┘
```

Rules: no hover scale (misfires on touch). Hairline border, no shadow. The whole card is not a link; the name and image are, so the stepper and CTA remain independently operable. Skeleton state has identical dimensions to the loaded state.

---

## §6. PRODUCT DETAIL PAGE SPEC

One PDP per family. Elements in order, top to bottom.

**1. Breadcrumb.** `Home › Catalog › Clip-On Wheel Weights › Zinc › MC Series`. Marked up as `BreadcrumbList`. Because product URLs are flat, this is the *only* hierarchy signal a PDP has, so it is load-bearing rather than decorative.

**2. Title block.** H1 = the family name, plain and readable aloud on a sales call. Directly beneath: the series code in mono, the material symbol, the coating, and the size range. `MC Series · Zn · Un-coated · 0.25 – 3.00 oz`.

**3. Gallery.** Locked 1:1, primary slot plus up to three thumbs (single unit, box as it ships with the label legible, in-context on a rim). Branded empty state per §2.6. Nothing resizes when photography lands.

**4. At-a-glance spec badges.** Same pills as the card, one row.

**5. The variant table. This is the page.** One row per SKU, and it is the single highest-impact decision in the build because it is what makes the catalog feel authored rather than dumped.

```
Part No.      Size     Gram   Pcs/Box   Retail        Per piece   Stock       Qty
MC-025-Zn     0.25 oz   7 g   25        $2.32/box     $0.093      ● In stock  [− 1 +] [Add]
MC-050-Zn     0.50 oz  14 g   25        $4.64/box     $0.186      ● In stock  [− 1 +] [Add]
MC-100-Zn     1.00 oz  28 g   25        $9.29/box     $0.372      ● In stock  [− 1 +] [Add]
...  12 rows, 0.25 oz through 3.00 oz
```
(Retail figures above are the real current values from `data/products.json`, pending §10.1 Q3.)
- Sticky header. Sortable. Row `id` = the normalised part number, so `/parts/mc-025-zn/` lands on the exact row.
- **Both unit columns always render.** The gram column on an imperial series is a reference conversion of the same physical part. It must never generate a second SKU or a second URL. Write that into the import spec or the build team will duplicate the catalog.
- Add-to-cart from the row. Never force a PDP-to-modal detour for a buyer who already knows the size.
- Mobile: the table becomes stacked cards, one per SKU, with the same fields.

**6. Gated pricing, in place.** The retail price is always visible to everyone. What changes on sign-in is what sits next to it.

| Viewer | Retail column | Wholesale column |
|---|---|---|
| **Guest** | `$2.32 / box (25 pcs) · $0.093 ea` | Inline, `--sts-muted`, 13px: `Wholesale pricing available to approved accounts.` `[Apply]` `[Log in]`. **Never a blank cell. Never "call for pricing."** |
| **Approved member** | struck through, `--sts-muted` | The wholesale figure in `--sts-ink`, both bases, plus a `You save N%` delta and a small `Wholesale` chip. Header carries `One nationwide price list. No tiers.` (No sample wholesale figure is printed in this brief, by policy.) |
| **Member, price book unreachable** | shown, live | **Explicit banner: `Wholesale pricing unavailable. Showing list price.` and order submission is disabled.** Never a silent degrade to retail while the UI still says "member." |

**7. Pack selector**, where a part number exists at more than one pack size (7 lug nuts at 10 vs 40 per bag). One PDP, a pack chooser, and unit price identical across pack sizes. Pack size is an order multiple, not a price dimension.

**8. Full spec accordion**, open by default on desktop. Part number, series and what the series is for, material and symbol, coating, size in both systems, gram weight, thickness, pcs per box, boxes per case, container type, order multiple. TPMS and valves add torque `12.5 in-lbs (1.4 Nm)`, frequency `315 / 433 MHz`, operating range `-40 °C to 125 °C`, battery `5 to 8 years`, rim hole and effective length. **On the page, in HTML, not in a PDF.**

**9. Named-feature blocks**, where they apply. `OEM-Compliant Coating` and `EasyPeel Tape` get trademark-styled treatment with the mechanism stated, not a bulleted benefit. The mechanism *is* the benefit: *the backing is wider than the weight, so you grab the edge and pull. No scraping.*

**10. Compatibility and cross-sell.** The coated equivalent of this exact family, the adjacent series, the removal tool, the rim gauge, and the application chart section. STS's marketing support material (catalogs, application charts, flyers, rim gauges, samples) is a stated advantage that is currently invisible; merchandise it as a real block.

**11. Series comparison.** `Compare MC vs AW vs REG` in a sticky-header table: profile geometry, rim compatibility, coating, sizes available, price. Checkbox-to-compare also available from category rows.

**12. Downloads.** Spec sheet, the relevant catalog page, the application chart page. Every PDP.

**13. Sticky add-to-cart bar** on scroll, mobile and desktop: part number, price with unit, stepper, Add.

**14. JSON-LD.** `ProductGroup` + `hasVariant` → one `Product` per SKU with `sku`, `mpn`, `weight`, and an `Offer` carrying the **retail** price and `eligibleQuantity` with `unitText`. This is how all 370 part numbers reach structured data without needing 370 URLs. **No wholesale price in the document, ever.**

---

## §7. MEMBER PORTAL SPEC

### 7.1 The lifecycle

```
/become-a-dealer  (public form, no auth, no signup)
   → applications/{id}  status:'new'
   → admin reviews in /admin/applications
   → Approve  → Cloud Function creates the Auth user, sets the member claim,
                writes members/{uid} status:'approved', emails a password-set link
   → Reject   → status:'rejected' + reason, no Auth user is ever created
```

**Firebase Auth self-signup is OFF, permanently.** Consequence: **authenticated ≡ approved.** The entire class of "signed in but not entitled" bugs stops existing, which is the bug class that bit the ambassador project. A weekly CI probe asserts the toggle has not been flipped back.

**The `members/{uid}` document is the authority, not the token claim.** Claims cache for up to 60 minutes; a claim-only rule leaves a revoked member with an hour of continued access. Rules read the document, so **revocation is immediate.** Cost: one extra billed read per session. Worth it a thousand times over.

**Approval is a designed flow, not a form.** Company legal name and DBA, business type, years in business, resale certificate number, EIN, shipping and billing address, estimated monthly volume, trade references, how they heard about STS. Then a **real status page** (`Pending review. We answer within one business day.`), not a dead-end thank-you. Myers takes two business days and now asks people to phone in; beating that is a concrete homepage claim, but **only print the SLA if it is operationally true** (§10.1 Q3).

Approval diligence is a security control, not paperwork. Every approved account is a permanent copy of the price list in someone else's hands. Say that to the client in those words.

### 7.2 Screens

| Screen | What it does | Notes |
|---|---|---|
| **Dashboard** | Recent orders, reorder shortcuts, account status, terms summary, open invoices | The landing page after login. Not a marketing page. |
| **Wholesale price list** | The full nationwide list, sortable, filterable, **exportable to CSV** | Chain buyers need clean data for the ERP. Exporting is a feature, not a leak: they are entitled to the list. Header states `One nationwide price list. No tiers. Effective {date}.` |
| **Quick order pad** | Paste `part-number, qty` lines from a spreadsheet → parsed → validated → cart, in one action | **This is the feature that makes the portal sticky.** Wholesale buyers reorder from spreadsheets; they do not browse. Unrecognised lines are flagged inline with a suggestion, never silently dropped. |
| **Bulk / volume order** | Box, case and pallet entry with a `× cases per pallet` shortcut on the same container stepper | Same widget one level up. No separate flow. |
| **Order history** | Filterable by date, PO, status. Every line fully snapshotted. | Historical orders never join back to live products or price books. When a SKU is renamed or repacked in 2027, the 2026 invoice still reads exactly as it did. |
| **Reorder** | One click from any past order into a fresh cart, re-priced live, with a diff if anything moved | `3 lines changed since you last ordered` requires re-confirmation. |
| **Invoices** | PDF list, downloadable, open balance | Phase 3. Storage-hosted, owner-read rules. |
| **Payment methods / credit terms** | Terms type, credit limit, current balance, on-hold flag | Read-only to the member; set by admin. |
| **Account settings** | Contact, company, addresses | Members may edit contact details and nothing else. `status`, `terms` and `creditLimit` are immutable from the client, enforced in rules. |

### 7.3 Cart and checkout invariants

**The invariant that kills the whole unit-of-measure problem:**

> **A cart quantity is always a count of physical containers.** One "1" is one box, one bag, or one roll. Never a loose piece, never a fraction of a pack.
> **Every price is displayed twice:** in the client's quoting basis, and per piece.

```
REG-025-Pb     qty 2  →  2 boxes  = 100 pcs   $4.16/box  · $0.083 ea    $8.32
DHW611-008     qty 2  →  2 bags   =  20 pcs   $1.34 ea   · $13.40/bag   $26.80
DHW611-008-40  qty 2  →  2 bags   =  80 pcs   $1.34 ea   · $53.60/bag   $107.20
TR413          qty 1  →  1 bag    = 100 pcs   $0.20 ea   · $20.00/bag   $20.00
```

No impossible quantity is representable. Nobody orders 7 lug nuts that ship in bags of 10. Fulfilment reads container counts, which is what the warehouse picks. Buyers still compare on the per-piece figure, which is what they actually buy on.

- **The cart stores `[{sku, containers}]` only. Never prices.** Prices resolve at render through a single `priceFor()` entry point. Signing in mid-session re-prices the whole cart automatically. A revoked member's persisted cart cannot resurrect wholesale prices.
- **Orders are never written by the client.** A `submitOrder` callable re-prices every line server-side from the price book, discards the client totals (they are display state, not input), assigns the order number in a transaction, and is idempotent on a client-generated UUID so a retry or a double-click cannot duplicate an order.
- **Freight is always quoted separately, never rated at checkout.** Dense metal freight on LTL is its own project, every competitor punts on it, and the line reads `Freight quoted separately` with no apology.
- Guest: retail, no minimum, card or order request. Member: wholesale, client-set minimum, PO number field where terms require it, tax-exempt with a resale certificate on file.

---

## §8. DESIGN PRINCIPLES

Seven rules. A designer can be held to every one of them in review.

**P1. The buyer is trying to leave. Help them.**
Every module is judged on whether it shortens the path from "I need a part" to "it is in the cart." No interstitial splash pages, no "you might also like" before the buy action, no modal, no carousel, no chat bubble, no newsletter pop-up on any catalog or PDP route. McMaster has none of these and out-converts everyone.

**P2. Unit of measure is never implicit. This is a correctness rule, not a style rule.**
Every price renders what it buys: `$3.08 / box (50 pcs) · $0.062 ea` or `$0.79 / piece`. UoM is a required field in the schema so it cannot be omitted. A bare `$0.79` sitting next to a per-box price generates a wrong order, an RMA and a lost account. This is the highest-risk detail in the entire build.

**P3. Density is a feature. Tables beat cards for people who are comparing.**
Show more per screen, not less. The gap between a 64–96px hero and a 13px spec table *is* the industrial look. Collapse to stacked rows with 44px targets on mobile, never by hiding data.

**P4. One accent, doing one job.**
Red means *interactive*. If red also appears on headings, borders, badges and table rules, it stops meaning anything. Every other hierarchy signal is size, weight, ground change or a 1px hairline. No gradients, no shadows, no bevels.

**P5. Nothing moves when the photography lands.**
Every image slot has a locked `aspect-ratio` and a designed branded empty state before a single photo exists. Zero cumulative layout shift is a design constraint, not an engineering one, and it is the mechanism behind McMaster's *perceived* speed.

**P6. Motion is for state change and orientation. Never for decoration.**
150 to 200ms on hover and focus. No scroll-jacking, no parallax, no reveal animations on catalog pages, no hover-scale (it misfires on touch). A buyer scrolling a 36-row variant table must never wait for a fade. Honour `prefers-reduced-motion`. Focus states are non-negotiable: 2px `--sts-red` outline at 2px offset on every interactive element, because trade buyers tab through forms.

**P7. Every number on the page is defensible, and every claim is falsifiable.**
No adjective survives that a number could replace. No claim ships that someone at STS has not confirmed operationally. `[NOT CLAIMED]` items in §2.3 do not appear anywhere, in any weight, in any layout, including in a designer's placeholder text, because placeholder text ships more often than anyone admits.

---

## §9. NON-GOALS AND ANTI-PATTERNS

### 9.1 Explicit non-goals

We are deliberately not building these. If one comes up mid-build, it is a scope conversation, not a task.

1. **Any selector of any kind.** No store picker, no region gate, no language interstitial, no per-location pricing. This is the brief's headline divergence from eatazn and it is also a positioning advantage: say `One price. Nationwide.` rather than merely omitting the control.
2. **Per-customer or tiered pricing.** One nationwide list. The architecture makes tiering structurally awkward on purpose. 500 members × 370 SKUs is 185,000 price points and a re-architecture, not a patch.
3. **A bilingual site.** English only. Locale-aware data model, one shipped locale. §0.5.
4. **370 indexable SKU pages.** §3.3.
5. **Real-time freight rating at checkout.**
6. **A separate wholesale catalog.** One catalog, two price tiers, same PDPs. Two catalogs doubles maintenance and halves SEO.
7. **WordPress, Elementor, page-builder pages, jQuery, or a slider plugin.** 370 SKUs cannot be hand-built. Templated, data-driven PDPs from a SKU table.
8. **ERP/WMS integration, multi-warehouse inventory, punchout.** Not in year one.
9. **Reviews, ratings, `aggregateRating` markup, social proof widgets, testimonial carousels.** There are no reviews. Fabricating them is a manual-action trigger and the fastest way to lose a new domain's trust.
10. **Any scale engineering.** Peak load is ~0.1 QPS and the whole system fits the Firebase free tier. No CDN tier, no cache layer, no search service, no queues. Any component justified by "scale" on this project is cargo cult. The engineering budget goes to price confidentiality, unit-of-measure correctness and operability.

### 9.2 Anti-patterns, checkable in review

Every one of these was observed on a real site in the reference set. Treat this list as a QA gate.

| # | Anti-pattern | Observed on |
|---|---|---|
| 1 | Rotating hero carousel | Autel, Milwaukee, Festool, HB Body. Means "we could not agree on a message," and tanks LCP. |
| 2 | Stock photography of generic business people, handshakes, or a tire | Autel. Instant credibility loss with a trade audience. |
| 3 | A template accent colour fighting the logo | The STS catalog's own interior green. §0.4. |
| 4 | Inconsistent product photography across a grid | The #1 reason well-built catalogs look amateur, and a live client risk here. |
| 5 | **PDF-as-UX.** Application charts and spec sheets delivered only as downloads | Plombco, Wegmann, Dill, Ken-Tool, Würth, 3M. This is the category's central failure and STS's opening. |
| 6 | An "Application Chart" nav item that renders an empty page | Plombco, literally. A nav promise the site does not keep. |
| 7 | A price-range filter on a site with no prices | Wegmann. Either show a price or explain the gate. Never both-and-neither. |
| 8 | "Call for pricing" on everything | The single biggest conversion killer in B2B distribution. |
| 9 | Region or language interstitial before the catalog | Schrader. |
| 10 | Brand-first browsing instead of spec-first | Your Tire Shop Supply, serving a 2014-dated vendor PDF. |
| 11 | Machine-generated facet URLs (`/c33_34/m84/-cm/?81=1804`) | Rubber Inc. Unshareable and SEO-dead. |
| 12 | Two-business-day, phone-to-create account approval | Myers. Approval is required; a human bottleneck is not. |
| 13 | A totally gated site with no public catalog | ATD, K&M. The counter-example, not the model. |
| 14 | An entirely sold-out shelf | Denco. A fill-rate claim is worthless without visible stock state. |
| 15 | Drop shadows on every card, gradient or bevelled CTAs | Endemic in industrial. Use hairlines. |
| 16 | Three or more font families with no system | eatazn loads four. |
| 17 | Headings authored in broken case and repaired by `text-transform` | eatazn: the literal source string is `cATERING`. That string is what reaches SEO snippets, `og:title`, screen readers and any future export. |
| 18 | Empty `alt` attributes; product photos filed as `LOGO-*.png` | eatazn: 11 of 13 images. Alt text is a required field on upload, and it contains the part number. |
| 19 | Two H1s, or a hero with no H1 | eatazn does both. |
| 20 | Twelve-field contact forms | Every field past ~5 costs conversions. Name, company, email, phone, message. |
| 21 | Undersized touch targets, hover-only interactions | The buyer is in a bay, on a phone, possibly wearing gloves. |
| 22 | Unit ambiguity, and price-per-what ambiguity | See P2. Returns-generating defects, not nitpicks. |
| 23 | Legacy trust debris: ICP beian, Canadian phone, `.ca` email, Chinese title string | The current `steadytiresupply.com`. Any survivor destroys the whole positioning. |
| 24 | An indexed `github.io` preview | Would create duplicate content against the exact-match brand domain the migration is trying to establish. `noindex` + `Disallow: /` + no sitemap + canonical to production, enforced by a build flag. |

---

## §10. OPEN QUESTIONS

### 10.1 Genuinely needs Alex. Nine items. Nothing else.

Ranked by what they block. Send as one message, not nine.

| # | Question | Blocks | Default if unanswered |
|---|---|---|---|
| **1** | **Does Peachtree City hit 95% of orders shipped in 72 hours today, and is the 100% fill rate still true?** The catalog scopes both claims to "our Warehouses in Canada." | The proof strip, the `/shipping/` page, half the tagline. Highest-risk item in the build. | Print no number. `In stock and shipping from Peachtree City, Georgia.` Three-stat strip. Tagline drops to `Nothing but wheel accessories.` |
| **2** | **Does STS stock TPMS sensors, F-series service kits, TKTV truck valves and tire studs in Georgia?** The printed catalog says yes. The price list contains **zero** of them. | Four categories, ~40 PDPs, and the Phase-4 cross-reference moat, which doc 04 scoped entirely on TPMS service-kit interchange data. | Ship them as range pages with `Request a quote`, not as buyable SKUs. Re-scope the cross-reference launch onto valve interchange instead. |
| **3** | **What is the public retail / MSRP price?** Today it is cost × 1.35, which makes 370 of 370 wholesale prices recoverable by division. | **Every deploy.** P0. | Per-category multipliers with charm rounding as an interim (C2), which yields a band instead of a number. Only a real MSRP column fixes it completely. |
| **4** | **Is one-business-day account approval operationally real?** Myers takes two days and asks people to phone in, so this is a competitive claim worth having. | The `/become-a-dealer/` page and the registration status screen. | State no SLA. `We review applications and respond by email.` |
| **5** | **Domain: confirm `www.steadytiresupply.com` primary with `stsorder.com` as a 301 alias.** This is his brand and his call. Our recommendation and reasoning are in §0.1. | Phase 2 cutover only. Phase 1 builds domain-agnostic. | Proceed on the recommendation. Email stays `@steadytiresupply.com` under every scenario. |
| **6** | **Is there a will-call counter at Peachtree City that a customer can walk into during stated hours?** | `LocalBusiness` vs `Organization` schema, and whether to claim a Google Business Profile at all. Claiming a storefront that does not exist is a GBP guideline violation and the listing gets suspended. | `Organization` only. No GBP. No opening hours. |
| **7** | **Order minimums, terms policy and credit limits.** Who gets Net 30, what limits, who approves? | Member checkout, the credit-limit check, the `/credit-terms/` screen. | No minimum, no terms. Members submit on account and STS invoices out of band. |
| **8** | **The seven unpriced SKUs** (`TR416B`, `TR555D`, `DHW611-183/202/212/292/979`) and the **19 lug nuts with no thread or HEX data** plus the `1/20x20` typo. Price or retire; supply specs or list as "spec on request." | The lug-nut taxonomy and one holding page. | Excluded from the catalog; the 19 unspecified live on a `spec on request` page. |
| **9** | **Are there ship-to-state restrictions on lead wheel weights?** Several US states restrict them and the rules change. | Whether the cart needs ship-to restriction logic before it goes transactional. **Outside our expertise: recommend the client verify with counsel.** The schema reserves `restrictedStates: []`. | No restriction logic. Do not publish a state-by-state legality page. |

**Also tell Alex, do not ask him** (these are decided, but he needs to know): the site will be English only and why (§0.5); `info@steadytiresupply.ca` bounces today and that is live lost revenue independent of this project; and we found 144 rows in his price sheet naming the wrong material plus 12 naming the wrong size, all auto-corrected and logged. That last one is the single most credible thing we can put in front of him, and `data-quality-report.md` is a client deliverable, not an internal artifact.

### 10.2 Decided. Do not put these to the client.

Domain scrub sequencing · red hex · type pairing · killing the green · bilingual · page count and indexation policy · facet allowlist · table-vs-card defaults · the container invariant · cart storing SKUs not prices · orders being server-priced · self-signup off · the member document as authority rather than the token claim · static catalog vs runtime fetch · no Algolia · no Shopify · no WordPress · freight quoted separately · no reviews · no carousel · homepage module order · vertical rhythm and container width · the empty-image-slot treatment · using catalog PDF renders as launch imagery.

---

## §11. THE TEN FEATURES THAT DIFFERENTIATE THIS SITE

Ranked by **(competitive gap × commercial value) ÷ effort**. The scorecard behind this covers 24 competitors; the central finding is that **not one wheel-weight vendor, manufacturer or distributor, dated or modern, offers any interactive way to find the right weight for a wheel.** The fitment-tool pattern is normalised one category over, in TPMS, and completely absent here.

| # | Feature | The gap it exploits | Phase |
|---|---|---|---|
| **1** | **Cross-reference / interchange search.** Type the competitor part number a shop already writes on its order sheet, get the STS equivalent, with a colour-coded match badge (Verified Exact / Functional / Inferred), a visible `last verified` date, and Add-to-Quote one click from the answer. | Pure switching intent, the most valuable query a challenger can rank for. Somebody typing "Schrader 20043 equivalent" has a job on the lift right now. Competition is one aggregator and one blog post. **No wheel-accessory distributor has built this.** Caveat: STS's richest interchange data is the TPMS service-kit triplet, which §10.1 Q2 may put out of scope. Launch on valve interchange if so. `match_type` and `confidence` are not optional fields: a wrong "exact equivalent" on a TPMS kit puts a wheel assembly on the highway leaking. | 4, pulled as early as data allows |
| **2** | **The three-question weight selector.** Steel rim or alloy → coated or un-coated → oz or gram → size, landing on an in-stock SKU. Built entirely from data STS already owns. | This is the answer to Perfect MultiFit's live attack ("22 part numbers, 2 clip styles, cut your inventory"). It makes 370 SKUs *feel* like three questions instead of an inventory problem, which reframes breadth from burden to exact fit. Nobody in the category has it. | 4, prototype in 1 |
| **3** | **The interactive HTML application chart, as top-level navigation.** Vehicle or rim type → recommended series → part numbers → add to cart. Filterable, searchable, linkable, indexable. | Every competitor publishes theirs as a PDF: Plombco (2018 file, and its Application Chart nav item renders an *empty page*), Wegmann, Würth, 3M, McGee, Rubber Inc. Plombco's authoritative fitment data ships as a **printed booklet and a wall chart.** This is the artifact tire shops actually use daily, and shipping it as a first-class web experience beats the entire category. Also the largest unclaimed long tail on the site. | 4 |
| **4** | **Public retail pricing with unit of measure on every SKU, and no login to see it.** | Wegmann shows zero prices while rendering a price filter. Cascade is quote-only. ATD and K&M publish no catalog at all. Myers gates everything behind a two-day approval. TECH puts pack format in the title and Wegmann puts it on the card; **we do both.** | 1 |
| **5** | **The quick-order pad.** Paste `part-number, qty` from a spreadsheet, get a validated cart in one action. | The feature that makes the portal sticky. Wholesale buyers reorder from spreadsheets; they do not browse. Standard at Grainger and Hilti, absent everywhere in this category. | 2 |
| **6** | **Client-side instant search over the full 370-SKU index, with part-number normalisation.** 9.1 KB gzipped, zero network latency, works on bad LTE in a bay. | Competitors run Volusion, "Store Machine © 2003-2010", IIS/ASP.NET ERP2Web, and EOL PHP 7.4. Speed is a visible, cheap, durable differentiator, and at this catalog size STS can genuinely be faster than McMaster. | 1 |
| **7** | **One unified nationwide wholesale price list, stated as a promise rather than implemented silently.** A single Firestore document makes per-customer pricing structurally impossible. | Not a pricing convenience, a **trust mechanism**. It permanently removes the chain buyer's question *am I getting the good price?* Nobody else says this out loud because nobody else can. | 2 |
| **8** | **Live per-SKU stock status, publicly, before login.** Dot plus word, never colour alone. | Denco, which carries STS's exact series vocabulary, was **entirely sold out** at fetch. Availability is not a hygiene factor in this category, it is currently a vacancy. And the fill-rate claim is worthless without it. | 1, real data in 2 |
| **9** | **The part-code builder.** Assemble `PC025-52FE/USA Gp Lp` live from chips: coating → size → colour → tape → profile → pack. Unavailable combinations grey out. The SKU resolves underneath as you go. | The MISUMI pattern, and the catalog's own page 10 is already a configurator spec, so the client designed it for us. **This is the technique most likely to make a buyer say "nobody else has this."** | 2 |
| **10** | **Same-or-next-business-day wholesale approval, stated as an SLA on the registration page.** | Myers takes two business days and now asks customers to phone in. This is a concrete, provable, beatable competitive claim, and it costs nothing but an operational commitment. **Gated on §10.1 Q4: do not print it unless it is true.** | 2 |

**Two live threats the differentiators must account for.** Perfect MultiFit is actively selling SKU rationalisation against STS's breadth, which is what #2 and #3 answer. And CKAuto already sells on Amazon using STS's own claim language (*EasyPeel Tape*, *U.S. OEM Quality*, *25 Pcs/Box*), which means every public retail price on this site will be Amazon-compared within seconds. Price the public tier deliberately.

---

## §12. BUILD GATES AND PHASING

### 12.1 P0. These block the first deploy. All are small.

| # | File | Change |
|---|---|---|
| 1 | `scripts/build_catalog.py` | `RETAIL_MULTIPLIER = 1.35` makes 370 of 370 wholesale prices recoverable by division. Replace with a client MSRP column, or interim per-category multipliers plus charm rounding, with monotonicity enforced across each size ladder after rounding. |
| 2 | `src/context/AccountContext.jsx` | `DEMO_MEMBER_DISCOUNT = 0.26` reproduces the real wholesale price on 173 of 370 SKUs exactly and 315 within a cent. Replace with a per-SKU pseudo-random 18 to 32% band, seeded off the SKU so screenshots stay stable, never equal to the true discount. |
| 3 | repo root | Move `data/wholesale.private.json` **out of the working tree** to `~/.sts-secure/`, referenced by `STS_WHOLESALE_FILE`. A gitignored file inside the repo is one `git add -f` or one `zip -r` away from publication. There is precedent for exactly that failure on the ambassador project. |
| 4 | `scripts/verify_no_leak.py` | New. Greps `dist/` for known wholesale values next to their own SKUs and fails the build on any hit. Wire into CI. |

### 12.2 P1

`CartContext` must enforce `containerMultiple` and rename `qty` to `containers` so the invariant is unmissable · `catalog.js` needs the `partNumber` collision test (any `Map` keyed on it silently drops 7 SKUs) · `priceFor()` needs a distinct `unavailable` tier so the UI can show the banner and disable submission rather than silently degrading a member to retail · `vite.config.js` and `index.html` need `__IS_PREVIEW__`, the `noindex` injection, `public/404.html` and `public/.nojekyll`.

### 12.3 Phases

| Phase | Ships | Exit criteria |
|---|---|---|
| **1. Approval build** (static, GH Pages, `noindex`) | Full IA, ~56 PDPs with variant tables, instant search, cart with the container invariant, guest order request, a **preview** of the member portal and admin with clearly-labelled indicative pricing. Every route resolves. Zero "coming soon." Every empty state designed. Two intake forms write real leads to Firestore create-only from day one, because the client's real site is currently a parking page and every lost inquiry is real money. | Alex approves design and IA. **No real trade price is recoverable from the deployed artifact.** |
| **2. Firebase live** (production domain) | Auth with self-signup off and a CI probe. Application → approval → member lifecycle. Real price book, gated reads, instant revocation. Full admin: applications, products, pricing import/diff/publish, orders, members. Image upload and rendition pipeline. `submitOrder`. Domain cutover and the legacy scrub. | The client can approve a dealer, change a price and fulfil an order **without calling us.** |
| **3. Payments and terms** | Stripe Checkout for guest cards (SAQ-A, no card data touches the site), net terms, credit limits, invoice PDFs, tax and resale exemptions. | |
| **4. The moat** | Cross-reference search, the YMM application guide, the part-code builder. Schema hooks exist from Phase 2, so this is additive rather than a migration. | **Phases 1 to 3 achieve parity. Phase 4 is the reason to choose STS.** |

**Cost note worth repeating to the client, because it is true:** the entire Phase 2 system sits inside the Firebase free tier. Realistic bill is $0 to $3 a month. Your website costs less to run than one box of wheel weights per year.

---

## APPENDIX A. THE CATALOG, AS IT ACTUALLY IS

Measured from `data/products.json`, not from the printed catalog. Build to this.

| Category | SKUs | Priced per | Ships as | PDPs |
|---|---:|---|---|---:|
| Clip-on wheel weights | 240 | box | box of 25 (222) or 50 (18) | 20 |
| Adhesive wheel weights | 17 | box or roll | 52/28/24/16 strips, or 300/715 pc roll | 5 |
| Tire valves (TR series) | 47 | **piece** | bag of 100 | 24 |
| TPMS valves | 1 | **piece** | bag of 100 | (in valves) |
| Lug nuts | 65 | **piece** | bag of 10 (58) or 40 (7) | 7 |
| **Total** | **370** | | | **56** |

- **Clip-on series:** REG, AW, MC un-coated imperial · Tc, MCc, AWc coated imperial · FNc, IAWc coated metric. Lead carries all eight; zinc and steel carry six each. **There are no un-coated metric SKUs.** 12 sizes per series: 0.25 to 3.00 oz imperial, 5 to 60 g metric.
- **Adhesive:** three colour/tape pairs only (Gray + US White, Silver + US White, Black + Norton Blue). **No China Blue tape is priced**, despite the part-number decode in the brief. Thickness 3 / 4 / 6 mm tracks size and profile.
- **Valves:** 23 base TR numbers plus TPMS-413. Suffixes `C`, `AC`, `D`, `E`, `-27` are finish and length variants, not separate products.
- **Lug nuts:** threads `12x1.25`, `12x1.5`, `14x1.25`, `14x1.5`, `9/16x18`, `1/2x20`, plus a `1/20x20` typo to fix. HEX values mix metric (16/19/21/22/23/24) with imperial (`3/4In`, `13/16`). 19 SKUs have no thread and 17 have no HEX.
- **Absent from the priced list entirely:** TPMS-1 to TPMS-22 sensors, F-series service kits, TKTV-1 to TKTV-10 truck valves, tire studs. See §0.9 and §10.1 Q2.
- **Retail price range:** $0.20 to $43.70.
- **Data quality already corrected and logged:** 144 descriptions naming the wrong material, 12 naming the wrong size, 7 SKUs with no price excluded, 7 part numbers appearing at two pack quantities.

---

## APPENDIX B. LAUNCH CHECKLIST

**Copy**
- [ ] Hero H1 exactly `Wheel accessories. In stock. Shipped from Georgia.`
- [ ] Hero banner `One price. Nationwide. No tiers.`
- [ ] Tagline per §2.4, with the §10.1 Q1 gate applied
- [ ] Every price carries its unit of measure. Lug nuts and valves `/ piece`, weights `/ box (n pcs)`
- [ ] Banned-word list enforced in review
- [ ] Zero instances of new, now open, launching, expanding into the US
- [ ] No em-dashes in client-facing copy
- [ ] Nothing from the `[NOT CLAIMED]` list appears anywhere, including placeholder text

**Identity**
- [ ] Wordmark in header, badge as favicon and empty-slot placeholder, never both in one header
- [ ] `Steady Tire Supply` first mention, `STS` thereafter, never "Steady" alone
- [ ] Footer lockup `Steady Tire Supply / Wheel Accessories Distributor`
- [ ] Email `@steadytiresupply.com` regardless of hosting domain
- [ ] ICP beian, `福易春美国ERP`, and `1-855-475-6868` removed everywhere. One number.

**Visual**
- [ ] All tokens as CSS custom properties, zero hex literals in components
- [ ] Every logo asset re-cut to `#C2181B`
- [ ] All template green removed; status green `#1F7A45` at ≤13px on stock only
- [ ] Archivo + JetBrains Mono, variable, self-hosted, subset. No third family.
- [ ] Every part number set in mono
- [ ] Red on interactive elements only
- [ ] Every image slot has a locked `aspect-ratio` and a designed empty state
- [ ] Status is dot plus word, never colour alone
- [ ] 2px `--sts-red` focus ring on every interactive element
- [ ] `prefers-reduced-motion` honoured

**Build**
- [ ] P0 items 1 to 4 landed and verified (§12.1)
- [ ] `verify_no_leak.py` green in CI
- [ ] Self-signup probe green
- [ ] Rules unit tests: all 12 cases in doc 06 §4.4.1 passing
- [ ] `partNumber` collision test passing
- [ ] Preview host carries `noindex` + `Disallow: /` + no sitemap + canonical to production
- [ ] Every route resolves. Zero dead links. Zero "coming soon."
- [ ] Lighthouse: FCP under 1.5s on 4G, catalog interactive under 2.5s, CLS 0

---

*Master brief. Sources: client brief · `01-competitor-landscape.md` · `02-eatazn-teardown.md` · `03-best-in-class.md` · `04-seo-ia.md` · `05-brand-platform.md` · `06-systems-design.md` · `data/products.json` (370 SKUs, measured) · `data/data-quality-report.md` · catalog PNGs `cat-01..31`. Colour values pixel-sampled, contrast ratios computed to WCAG 2.1. Catalog counts in Appendix A verified against the built data on 2026-07-24.*
