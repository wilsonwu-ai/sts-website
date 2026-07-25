# Steady Tire Supply — SEO Strategy & Information Architecture

**Client:** Steady Tire Supply (STS) / AmerAsia Premier Group — Alex Xu
**Scope:** Domain migration, keyword strategy, part-number indexation policy, cross-reference moat, full IA + URL scheme, structured data, local SEO
**Date:** 2026-07-24
**Status:** Strategy for approval. Section 1 (domain) contains a recommendation that contradicts the current brief — read that first.

---

## 0. Evidence base and honesty notes

Everything in this document is derived from primary sources I inspected directly. Where I estimate, I say so.

| Source | What it told us |
|---|---|
| `_research/legacy-sts.html` + live fetch of `steadytiresupply.com` | Live Chinese-CMS site. Title tag literally `Steady Tire Supply(福易春美国ERP)`. Footer ICP filing `浙ICP备2026041090号-1`. URL scheme `/index/product/index/id/41/goods_category_id/{n}`. Mixed NAP: Peachtree City address + `1-855-475-6868` (CA toll-free) + `1-404-695-7300` + `info@steadytiresupply.ca` **and** `info@steadytiresupply.com`. Live cart + sign-in. |
| Live fetch of `steadytiresupply.ca` | `ECONNREFUSED 103.231.14.164:443`. Dead. That IP is an APNIC (Asia) allocation — legacy hosting was never US-based. |
| `_research/stsorder.html` | Squarespace parking page. `<meta name="robots" content="noindex">`. Zero content, zero history. |
| SERP checks (7 queries) | Every brand citation Google surfaces points at **`.ca`**, not `.com`: yellowpages.ca, n49.com, yelp (Port Coquitlam), foursquare, facebook.com/steadytiresupply, dnb.com, rocketreach.co, panjiva.com, beepforservice.com. |
| `_research/pricing_raw.csv` | 379 coded rows. Groups: Lug nuts 70, Pb clip-on coated 60, Tire valves 50, Pb un-coated 36, Zn un-coated 36, Zn coated 36, Fe un-coated 36, Fe coated 36, stick-on 17. |
| Catalog PNGs `cat-01..31` | Confirmed: YMM application guide (pp.19–24, ~35 makes, 2009–2022); TPMS service kits with **Schrader / NAPA / Dill** reference part numbers (p.41–42); TPMS-1..22 + TKTV-1..10 truck valves (p.39–40); adhesive naming system (p.09–10); TÜV SÜD ISO/TS16949 on valves (p.35–36); install how-to content (p.05–06). |

**Two things I could not measure and will not fabricate:** exact backlink counts / Domain Rating for `steadytiresupply.com` (no Ahrefs/SEMrush access in this session), and exact monthly search volumes. Every volume statement below is a qualitative band with the reasoning shown. Before spending money on this plan, buy one month of Ahrefs or SEMrush and validate Section 2 — it is a ~$130 check on a five-figure decision.

---

## 1. Domain migration

### 1.1 What actually exists today

There is no single "legacy site with authority." There are three assets in three different states:

- **`steadytiresupply.ca` — dead but still indexed.** The connection is refused, yet Google still surfaces its content and it is the domain printed on every third-party citation. This is the domain that carries whatever brand equity exists. It is decaying right now: once Google recrawls and gets connection-refused consistently, those results drop out. There is a clock on this.
- **`steadytiresupply.com` — live, functional, and compromised.** It has the exact-match brand name, real age, a working catalog, and it is the URL printed in the PDF catalog footer. It also has a Chinese ERP vendor string in its `<title>`, a Zhejiang ICP filing in its footer, Asia-based hosting, a Canadian toll-free number, and an email address on a dead domain. Its equity is thin and part of it is actively negative.
- **`stsorder.com` — brand new, `noindex`, zero of everything.**

### 1.2 The honest assessment of `stsorder.com` as primary domain

**Recommendation: do not make `stsorder.com` the primary domain. Make `steadytiresupply.com` primary and keep `stsorder.com` as a short ordering alias that 301s to it.**

The case against `stsorder.com` as primary:

1. **It is not the brand.** The company is "Steady Tire Supply." Twenty years of catalogs, invoices, trade-show handouts, sales-rep business cards and word-of-mouth all say *Steady Tire Supply*. A buyer who hears the name and types it into Google or a browser bar types `steadytiresupply`, not `stsorder`. You would be voluntarily surrendering exact-match brand-domain and type-in traffic on day one.
2. **"STS" is catastrophically overloaded.** STS is a school-transport company, a staffing firm, a tire-service brand, a NASA program, an aviation-parts supplier. `stsorder.com` gives Google zero disambiguation signal and gives humans nothing to latch onto. `steadytiresupply.com` is self-describing: brand + category, in the domain.
3. **The email problem is worse than the SEO problem.** `alex@stsorder.com` reads like a portal login, not a company. Wholesale buyers vet suppliers by whether the email domain matches the company name on the invoice. `sales@steadytiresupply.com` passes that check instantly; `sales@stsorder.com` creates a small friction on every single outbound email for the life of the business. Deliverability also favours the older, established domain.
4. **"order" narrows the brand.** The brief asks for a public marketing site *and* a member ordering portal. `stsorder.com` semantically commits the whole property to the transactional half. It is a fine name for a portal subdomain; it is a poor name for a company's front door.
5. **You would throw away real domain age.** Even discounting the negative signals, `steadytiresupply.com` has history Google has already seen. `stsorder.com` starts at zero and will spend 6–12 months in the sandbox-like patience period that every new commercial domain endures.
6. **The catalog already points at it.** Page 31 of the printed catalog and the legacy footer both print `http://www.steadytiresupply.com`. Every catalog already in a customer's hands is a permanent offline backlink to that domain. Changing primary domains makes all of that print inventory point at a redirect at best, a dead end at worst.

The one genuinely good argument *for* `stsorder.com` — and it is not nothing: it is a clean break from the Canadian entity and the Chinese-CMS fingerprint, with zero contaminated history. That is real. **But the fix for contaminated history is remediation, not abandonment.** Scrubbing the ICP number, the Chinese title tag, the `.ca` email and the Canadian phone number is a one-day job. Rebuilding domain authority from zero is a two-year job. You do not burn the house down to change the wallpaper.

**Verdict:** `www.steadytiresupply.com` is the canonical primary. `stsorder.com` becomes the memorable short URL sales reps say on the phone ("just go to S-T-S-order dot com") and it 301-redirects, whole-domain, to the homepage or to `/login`. That preserves its real value — verbal shorthand — at the cost of one DNS record and one redirect rule. Renew both forever.

**If the client overrules this** (it is their brand and their call), the plan still works — flip the roles in §1.3, keep `steadytiresupply.com` renewed in perpetuity as a 301 source, and **keep company email on `steadytiresupply.com` regardless of which domain hosts the website.** Do not put email on `stsorder.com` under any scenario.

### 1.3 Migration plan (assumes `steadytiresupply.com` primary)

**Phase 0 — Stop the bleeding (do this week, before any SEO work)**

| # | Action | Why |
|---|---|---|
| 0.1 | Get `info@steadytiresupply.ca` mail flowing again — or set up a catch-all forwarder on the `.ca` domain to a live US inbox | That address is printed on the legacy site, the catalog and every Canadian directory listing. Right now every email to it **bounces**. This is live lost revenue and it outranks every item in this document. |
| 0.2 | Pick **one** phone number. Recommend `1-404-695-7300` (US, matches the warehouse). Retire or forward `1-855-475-6868` | You cannot build local SEO on two numbers. NAP consistency is the whole game. |
| 0.3 | Remove `浙ICP备2026041090号-1` from the footer | A Chinese MIIT filing number on a US wholesale distributor's site is a trust liability with US buyers and signals "foreign-operated" to anyone who looks it up. It has no legal function outside mainland China hosting. Also remove the `(福易春美国ERP)` string from the `<title>`. |
| 0.4 | Confirm who controls DNS/registrar for all three domains and get them into one account under the US entity | Migration is impossible without this and it is frequently where these projects stall. |

**Phase 1 — Build (pre-launch)**

- Build the new site on a staging host. Keep it `noindex` + HTTP-auth'd until cutover.
- Move hosting to US infrastructure (Cloudflare in front, origin in `us-east`). Latency and geo-hosting are weak ranking signals but strong trust and Core Web Vitals signals for a US audience.
- **Crawl the legacy `.com` completely before you touch it.** Screaming Frog, full crawl, export every URL. The CMS scheme is `/index/product/index/id/41/goods_category_id/{n}` — there are likely only 10–20 real category URLs plus a handful of static pages, but you must have the list before you can map it.
- **Recover the dead `.ca` URL list** from the Wayback Machine (`web.archive.org/cdx/search/cdx?url=steadytiresupply.ca*&output=text&fl=original&collapse=urlkey`). You cannot crawl a dead site; the CDX API is the only way to get its URL inventory.
- Build a **1:1 redirect map**, hand-checked. No blanket "redirect everything to homepage" — that is treated as a soft-404 and passes nothing.

**Phase 2 — Cutover**

1. Publish the new site on `www.steadytiresupply.com`. **Remove the `noindex` meta tag** — the current parking page carries `<meta name="robots" content="noindex">` and a forgotten `noindex` is the single most common launch-day catastrophe in this business. Verify with `curl -I` and with Search Console's URL Inspection on launch day, then again 24h later.
2. Canonical host decision: pick `www` or apex, enforce with a single 301, and never serve both. Recommend `www` (matches the catalog print and simplifies CDN/cookie scoping).
3. Force HTTPS. HSTS after a two-week soak.
4. **301 chains — all of them:**
   - `steadytiresupply.ca/*` → matching new URL on `.com` (or the closest category, or `/` only as last resort). **This is the highest-value redirect in the whole plan** because `.ca` is where the citations point. It requires re-pointing `.ca` DNS to the new host and serving redirects from there — the domain must be revived *as a redirector*, not as a site.
   - `stsorder.com/*` → `https://www.steadytiresupply.com/` (whole-domain, 301).
   - Legacy `.com` CMS URLs → new equivalents, per the hand-built map.
   - Old `/index/...` deep URLs with no equivalent → nearest category page, 301. Only pages with genuinely no analogue get a 410.
5. Redirects must be **single-hop**. `.ca` → new URL directly; never `.ca` → old `.com` → new `.com`.
6. Ship `robots.txt` + XML sitemap index on day one. Submit in Search Console.
7. **Search Console:** verify all three domains as Domain properties (DNS TXT). Use the **Change of Address tool** only for `.ca` → `.com` (it requires the source site to be serving redirects, which is why step 4 matters). There is no Change of Address for `stsorder.com` because it never had content.

**Phase 3 — Post-launch (first 90 days)**

- Weekly: Search Console Coverage report, 404 report, and server-log review for hits on unmapped legacy URLs. Add redirects as real 404s surface — logs will find URLs your crawl missed.
- Do not touch URL structure again for at least six months. Compounding migrations is how sites lose 60% of traffic.
- Set a Search Console annotation at cutover so the before/after is legible in six months.
- Expect a 2–8 week dip. That is normal. Do not panic-revert.

### 1.4 Risk assessment, stated plainly

The SEO risk of this migration is **low**, for an uncomfortable reason: there is not much to lose. The `.ca` is dead, the `.com` is a foreign-CMS shell with a Chinese title tag, and neither ranks for a single commercially valuable non-brand term that I could surface across seven SERP checks. **The realistic downside of a botched migration is losing brand-name search and a handful of directory referrals — not losing a traffic business, because there isn't one.**

That reframes the whole project. This is not a migration-preservation exercise. It is a **greenfield SEO build that happens to inherit a brand name**. Budget accordingly: spend 10% of effort on redirects and 90% on Sections 2–7.

---

## 2. Keyword research

### 2.1 Method and honesty about volume

No paid keyword tool was available in this session. Volume bands below are inferred from SERP composition — who ranks, how commercial the results are, whether marketplaces (Amazon/eBay/Alibaba) dominate, and how many dedicated pages exist. **Validate with Ahrefs/SEMrush before committing budget.** The *relative ordering* and the *winnability* column are the durable output here; the absolute numbers are not.

**The single most important structural finding:** the head terms in this category are dominated by marketplaces and by entrenched Shopify distributors (tiresupplynetwork.com, alltiresupply.com, techtiresupply.com, tirerepairshopsupplies.com, mt-rsr.com, lugnutguys.com) plus manufacturer sites (plombco.com, schradertpms.com, 3M). A zero-authority domain will not touch them for two years. **Everything winnable is in the specific tail: part numbers, cross-references, and vehicle applications.** That is not a consolation prize — it is a better business. Those queries convert at a multiple of head terms because the searcher already knows exactly what they need.

### 2.2 Keyword map by tier

**Tier A — Head commercial. Target eventually; do not build the plan on these.**

| Query | Est. band | Difficulty | Winnable? |
|---|---|---|---|
| wheel weights | High | Very high | No — Amazon + manufacturers own it |
| wheel weights wholesale | Medium | High | Year 2+, with links |
| clip on wheel weights | Medium | High | Year 2 |
| adhesive wheel weights / stick on wheel weights | Medium | High | Year 2 |
| tire valve stems bulk | Medium | High | Year 2 |
| tpms sensors wholesale | Medium | High | Year 2 |
| lug nuts wholesale | Medium | High | Unlikely — lugnutguys.com et al. are entrenched and better-matched |
| tire shop supplies | Medium | High | Year 2 |

Own these as *category hub* pages regardless — they are the pages internal links and cross-reference pages will point at, and they need to exist to accumulate authority. Just do not forecast traffic from them in year one.

**Tier B — Mid-tail commercial modifiers. Realistic 6–18 month targets. This is the category-page keyword set.**

| Query pattern | Notes |
|---|---|
| `zinc clip on wheel weights bulk` / `wholesale` / `case` | Zinc/steel are the lead-replacement products; buyers search the material |
| `steel clip on wheel weights case of 500` | Case/box quantity modifiers are the strongest B2B intent signal available |
| `coated wheel weights` / `powder coated wheel weights wholesale` | STS's coating claim (OEM-compliant, car-wash resistant) is a differentiator with a matching query |
| `lead free wheel weights distributor` | Growing — driven by state lead bans (see Tier F) |
| `adhesive wheel weight roll 715` / `300 pc roll wheel weights` | STS sells both roll formats; very few competitors index roll-count |
| `low profile vs standard profile adhesive wheel weights` | LP/SP is a genuine buyer confusion point and STS has the comparison data |
| `tpms service kit bulk` / `tpms valve stems case` | |
| `truck tpms valve` / `clamp in tpms valve` | TKTV series; thin competition |
| `tire valve stems 1000 count` / `TR413 bulk 1000` | Confirmed live SERP: Tire Supply Network, eBay, Amazon compete on exactly this |
| `wheel weight distributor georgia` / `atlanta` | See §7 |

**Tier C — Part numbers. Fastest wins available. Build for these first.**

Three distinct sub-classes, and they are *not* equally valuable — this distinction drives Section 3:

- **C1 — Industry-standard designations (high value, real independent demand).** `TR413`, `TR414`, `TR412`, `TR418`, `TR425`, `TR500`, `TR501`, `TR571`, `TR572`, `TR573`, `TR574`, `TR600HP`, `TR802HP`. These are *not* STS part numbers — they are universal TRA designations every tire tech knows and searches. Confirmed live demand: `TR413` returns a full commercial SERP (eBay, Amazon, Alibaba, Tire Supply Network, Dill, Steelman, MTF Equipment). **50 valve SKUs sit in this class.** A well-built `TR413` page on a distributor domain is achievable inside 6 months.
- **C2 — Cross-referenced competitor numbers (highest value per unit of effort).** `Schrader 20002`, `Schrader 20013`, `Schrader 20017`, `Schrader 20023`, `NAPA 92-0115`, `NAPA 92-0235`, `NAPA 92-0261`, `Dill D1060K`, `Dill D1030K`, `Dill D2010K`, `Dill D2030K`. Low volume individually; extremely high intent; near-zero competition from distributors. Section 4 is entirely about this.
- **C3 — STS-proprietary numbers (near-zero demand today).** `REGCFE-100`, `MCCFE-100`, `IAWCFE-030`, `PC050-24FE-USA-GP Lp`, `DHW611-063`, `F1060K`, `TPMS-11`, `TKTV-5N`. **Nobody searches these until STS has installed base.** They matter as *navigational* queries for existing customers reordering, and they matter because they must appear in on-page text so Google associates the domain with them. They do **not** justify their own URLs. This is the crux of Section 3.

**Tier D — Vehicle application (YMM). The largest winnable long tail on the site, and it is currently unclaimed in HTML.**

The catalog contains a complete 2009–2022 application guide across ~35 makes with model-level granularity (pp.19–24), mapping vehicle → clip series (MC, IAW, FN, EN, LT1, P, TN, RGP_1, MCN, Adhesive). Query shapes:

- `2018 toyota tacoma wheel weight type`
- `what wheel weights for subaru outback`
- `honda civic wheel weight clip type`
- `IAW vs FN wheel weight` / `MC wheel weight meaning` / `what does FN wheel weight mean`
- `wheel weight application guide 2022`

**Competitive reality check (this is the key insight):** I searched for exactly this. Every competitor — Plombco, Würth, 3M, McGee, Rubber Inc, Red Stallion, AutoPro — publishes their application guide as a **PDF**. PDFs rank badly, are unusable on a phone in a service bay, and cannot be filtered. **There is no good interactive HTML year/make/model wheel-weight selector ranking in Google.** That is an open lane, and STS already owns the underlying dataset.

**Tier E — Technical / educational. Builds topical authority and earns the links Tier A needs.**

`how to remove adhesive wheel weights` · `how to install clip on wheel weights` · `lead vs zinc vs steel wheel weights` · `wheel weight clip series explained` · `rim flange gauge how to use` · `tpms sensor torque spec` · `tpms relearn procedure` · `EPDM vs zinc alloy valve stems` · `snap in vs clamp in valve stem` · `wheel weight not sticking in cold weather` (STS's Norton Blue LOH tape is rated to −40°F and the catalog has the retention-force chart — that is a genuinely differentiated answer)

**Tier F — Regulatory. High-value, high-risk. Do it properly or not at all.**

`are lead wheel weights legal in [state]` / `lead wheel weight ban states` / `lead free wheel weight requirements`

This is a strong play — real informational demand, high link-attraction, and perfectly aligned commercially (STS sells lead, zinc *and* steel, so the honest answer routes to a product either way). **Caveat, and it is a real one:** several US states restrict lead wheel weights and the rules change. Publishing a state-by-state legality table means publishing legal claims. Either (a) commission a proper review, cite the statute for every state, and put a dated "last verified" stamp and a disclaimer on the page, or (b) don't publish it. Do not have a copywriter guess. *This is outside my expertise — recommend the client verify with counsel before publishing.*

### 2.3 Where the demand actually is — an uncomfortable note

A meaningful share of "wheel weights bulk" demand transacts on **Amazon, eBay and Alibaba, not Google**. Two of the top results for bulk TR413 are eBay listings. If the commercial goal is volume rather than brand, an Amazon Business / eBay presence for the retail-priced public SKUs may outperform organic search per dollar in year one, and it feeds the site (brand searches follow marketplace exposure). Flagging as a leverage opportunity, not as a substitute for the site.

---

## 3. The part-number SEO play: 363 pages or not?

### 3.1 Recommendation

**No. Do not generate one indexable page per SKU. Generate roughly 130–150 indexable product URLs from 379 SKUs, using a tiered rule — and capture 100% of part numbers as *on-page text* rather than as *separate URLs*.**

### 3.2 Why one-page-per-SKU fails here specifically

This is not a generic "thin content" hand-wave. Look at the actual data:

From catalog p.15–16, the ½oz adhesive table:

```
PC050-24FE-CNB-GP Lp   Steel  Gray  China Blue   1/2 oz  LP  24 strips  8
PC050-24FE-USA-GP Lp   Steel  Gray  US White     1/2 oz  LP  24 strips  8
PC050-24FE-LOH-GP Lp   Steel  Gray  Norton Blue  1/2 oz  LP  24 strips  8
PC050-24FE-CNB-BK Lp   Steel  Black China Blue   1/2 oz  LP  24 strips  8
```

Four SKUs. **One differing attribute.** If each becomes a URL, you have shipped four near-duplicate pages whose only unique tokens are "China Blue"/"US White"/"Norton Blue" and "Gray"/"Black". Google will pick one, canonicalise the rest away on its own, and — worse — form a site-wide quality impression from the pattern. Multiply across the adhesive matrix and this is textbook doorway-page generation.

Same failure mode on lug nuts, harder. 70 `DHW611-xxx` part numbers whose entire distinguishing content is a string like `19HEX, 12x1.25, 23mm`. There is no prose to write about `DHW611-063` that is not either duplicated from `DHW611-062` or fabricated. Seventy pages of that will do measurable harm.

And the demand side does not justify the risk: per Tier C3, **nobody is searching `PC050-24FE-CNB-GP Lp` today.** You would be manufacturing 379 URLs to compete for zero queries.

### 3.3 Why "category pages only" also fails

The opposite error. Category-only means the string `TR413` — which has confirmed, live, commercial search demand — appears nowhere as a page-level target. You would forfeit Tier C1 entirely, which is the fastest-converting winnable traffic on the site. And you would have no landing surface for the cross-reference play in Section 4.

### 3.4 The rule: **5-of-5 indexation test**

A URL earns indexation only if it satisfies **at least 4 of these 5**, without templated filler:

1. **≥5 spec fields that are unique to it** and not merely inherited from the parent family.
2. **≥150 words of genuinely unique prose** — application context, fitment notes, install caveats, failure modes. Not a reworded spec table.
3. **≥1 unique media asset** — its own photograph, diagram, or dimensional drawing. *(Client is supplying photography later; see §3.6 — this gate is why the launch set is small.)*
4. **≥1 unique relationship** — a cross-reference, an interchange, a vehicle application, or a supersession. Relationships are content; a part that connects to other parts has something to say.
5. **A distinct primary query it is the single best answer for**, which no other page on the site is also targeting.

Anything scoring ≤3 is a **variant**, not a page. Variants live as rows in a table and as options in a selector on the parent page.

### 3.5 What that yields

| Class | Indexable URLs | Rationale under the 5-of-5 test |
|---|---|---|
| Clip-on weight families (series × material × coating) | **~20** | Passes 1,2,4,5. E.g. "MC Series Clip-On — Zinc, Coated" with all 12 sizes as a variant table. Series has real fitment/application content. |
| Adhesive weight families (size × profile) | **~6** | 1/4oz LP, 1/4oz SP, 1/2oz LP, 1/2oz SP, 1oz SP, roll formats. Tape/colour/strip-count are **selectors**, never URLs. |
| Tire valves (individual) | **~50** | Passes all 5. `TR413` is an independent search term with unique specs (rim hole, length, max pressure, application). **These earn individual pages.** |
| TPMS service kits (F-series, individual) | **~12** | Passes all 5 — each carries a unique Schrader/NAPA/Dill cross-reference triplet plus unique torque specs. Highest-value pages on the site per §4. |
| TPMS valves TPMS-1..22 + TPMS-B/-S | **~12–24** | Consolidate where specs are near-identical; split where application data differs. |
| Truck TPMS valves TKTV-1..10 | **~10** | Each has distinct length/angle/rim-hole data (63mm/0°, 78mm/7°, 35mm/45°, etc.). Passes. |
| Lug nuts | **~6** | Grouped by **thread size** (12×1.25, 12×1.5, 14×1.5, 9/16-18, 1/2-20) + one bulge/acorn style split. All 70 part numbers live in a sortable table on those 6 pages. **Never 70 pages.** |
| Tire studs | **~2** | |
| **Total** | **~120–130** | vs. 379 |

### 3.6 How you still win part-number queries without part-number pages

This is the part that gets skipped, and it is the whole trick:

- **Every one of the 379 part numbers appears verbatim in indexed on-page HTML**, inside the parent page's variant table, as real text in a real `<table>` — not in a JS-hydrated widget, not in an image, not behind a tab that lazy-loads. Google indexes long-tail alphanumerics out of table cells extremely reliably. A 12-row spec table on a 900-word authoritative page ranks for `MCCFE-100` far better than a 60-word standalone page ever would, because the parent page has the internal links, the images and the depth.
- **`/parts/{part-no}/` resolver route for all 379.** Every part number is a valid, typeable, linkable URL. It **301s** to the parent PDP with the variant preselected: `/parts/mccfe-100/` → `/products/mc-clip-on-steel-coated/?size=1.00oz`. Sales reps can paste a part URL into an email; customers can bookmark one; and it costs zero indexation risk because 301s are not indexed. Print these on packaging and in the catalog.
- **Anchor deep-links with `id` attributes** on each variant row (`#mccfe-100`), so the resolver can land on the exact row and Google can surface the row as a jump-to-content result.
- **Site search must resolve part numbers with normalisation** — strip dashes, spaces and case (`pc050 24fe usa gp lp` → `PC050-24FE-USA-GP Lp`). Log every zero-result query. That log is free keyword research and a product-gap report.
- **Promotion path.** If a part number starts generating impressions in Search Console (check quarterly), *then* promote it out of the variant table into its own page — at which point you have proof of demand and can justify writing 150 unique words for it. Indexation grows from evidence, not from a CSV export. This is the mechanism that lets the site scale to 379 pages *if and only if* it deserves to.

**Media gate note:** criterion 3 requires a unique image, and the client is supplying photography later. Launch with the ~120 pages the existing catalog renders can support (the catalog PNGs contain usable product imagery for most families), design the templates with image slots, and re-run the 5-of-5 test on the valve and TPMS sets once real photography lands.

---

## 4. Cross-reference / interchange lookup

### 4.1 The case

**Build it. It is the single highest-ROI asset in this entire strategy, and it is the only durable moat available to a distributor with no brand authority.**

The argument in five parts:

**1. STS already owns the data, and it is on paper doing nothing.** Catalog p.41–42 gives, for each TPMS service kit, a `SCHRADER KIT` number, a `NAPA KIT` number and a `DILL KIT` number — a three-way interchange table sitting in a PDF where no search engine will ever usefully surface it. `F1060K → Schrader 20002 / NAPA 92-0115 / Dill D1060K`. `F1090K → Schrader 20023 / NAPA 92-0261 / Dill D1090K`. That is a proprietary dataset the client paid to compile and is currently giving away zero return on.

**2. The query is pure switching intent — the most valuable query a challenger can rank for.** Somebody typing "Schrader 20043 equivalent" is holding a part, has a job on the lift, and needs a substitute *now*. They are not comparison-shopping a brand; they are looking for a source. A distributor who answers that question captures a customer at the exact moment the incumbent has failed them. There is no higher-converting traffic in B2B parts.

**3. There is confirmed SERP precedent, and it is thin.** My searches surfaced: FinditParts ranking with `+ Cross Reference` literally in its title tags for Schrader part numbers, and Rowley's ranking a single blog post titled "Perfect Equipment and Bada Wheel Weight Cross Reference." **That is the level of competition — an aggregator and one blog post.** No wheel-accessory distributor has built a proper interchange tool. The bar is on the floor.

**4. It manufactures hundreds of legitimately-unique URLs.** This is the honest answer to Section 3's constraint. `/cross-reference/schrader/20002/` is *not* thin content — it contains two parts' full specs, the relationship between them, application data, torque specs, and packaging, and it is the best answer to a query nothing else answers well. It passes 5-of-5 cleanly. **The cross-reference set is how the site legitimately scales past 120 pages.**

**5. It is a link and mention magnet.** Interchange tools get bookmarked, shared in tire-industry Facebook groups and forums, and cited by shop-management blogs. Nothing else on a distributor's site earns links. This is where the authority to eventually win Tier A comes from.

**The same argument applies with even more force to the vehicle application guide** (Tier D). Structurally it is the identical play — a proprietary relational dataset trapped in a PDF — and it has *more* search volume. Build both on the same engine. `/application-guide/toyota/tacoma/2018/` is the same page type as `/cross-reference/schrader/20002/`: a relationship, rendered.

### 4.2 How it should work

**Data model** — one table, versioned, treated as a first-class product asset:

```
interchange
├── competitor_brand      Schrader | NAPA | Dill | Plombco | Perfect Equipment | Bada | Hennessy | ...
├── competitor_part       normalised + raw-as-printed
├── sts_part              FK to SKU
├── match_type            exact | functional | supersession | partial
├── confidence            verified | catalog-stated | inferred
├── verified_by           person
├── verified_date         date
├── notes                 free text — fitment caveats, "requires different valve core", etc.
└── direction             bidirectional by default
```

`match_type` and `confidence` are **not optional**. A wrong "exact equivalent" claim on a TPMS kit gets a wheel/tire assembly leaking on the highway. Legal and reputational exposure is real.

**Matching logic:**
- Normalise on write *and* on read: uppercase, strip `-`, `_`, `/`, whitespace. `20-043`, `20 043`, `20043` all resolve.
- Exact match first, then prefix match, then Levenshtein ≤2 fuzzy with an explicit "Did you mean…?" — **never** auto-serve a fuzzy match as if it were exact.
- Many-to-many is normal. One STS part may replace several competitor parts (the F0001K universal kit claims 97% metal-valve TPMS coverage across 36 service kits — that is 36 inbound cross-reference rows to one product, and it is a superb story: *"one part replaces 36"*).

**UX:**
- One search box, front and centre at `/cross-reference/`, and a persistent one in the header. Accepts any brand's number.
- Result: STS equivalent, side-by-side spec comparison, a colour-coded match badge (green Verified Exact / amber Functional / grey Inferred), packaging, retail price, "Log in for wholesale pricing," and **Add to Quote** — the conversion has to be one click from the answer.
- No result → do not dead-end. Show "We haven't mapped this one yet — send it to us and we'll answer within one business day," capture the part number and an email. **That form is a lead-gen machine and a product-roadmap input simultaneously.**
- Mobile-first, hard. This gets used one-handed in a service bay with dirty gloves. Big tap targets, numeric-friendly keyboard, works on bad LTE.

**SEO surface — pre-rendered, server-side, crawlable:**

```
/cross-reference/                                   hub + tool
/cross-reference/schrader/                          brand index (all mapped Schrader numbers)
/cross-reference/schrader/20002/                    ← the money page
/cross-reference/napa/92-0115/
/cross-reference/dill/d1060k/
/cross-reference/plombco/{part}/                    phase 2
/cross-reference/perfect-equipment/{part}/          phase 2
```

Each leaf page must carry: `<title>Schrader 20002 Equivalent — STS F1060K TPMS Service Kit | Steady Tire Supply`, an H1 stating the relationship in plain language, both parts' full specs, application data, torque values, package quantities, the match-type disclosure, "last verified" date, links to the PDP and to sibling cross-references, and a canonical to itself.

**Governance (non-negotiable):**
- A standing disclaimer: *"Cross-reference data is provided as a fitment guide. Always verify application before installation."*
- `verified_date` visible on every page. Stale data is worse than no data.
- Never assert `exact` without a human sign-off recorded in `verified_by`.
- **Do not reproduce competitors' catalog descriptions, images or copy.** Part numbers are functional identifiers and referential use is standard industry practice; copying their content is not. Use STS's own descriptions throughout. *(Trademark/nominative-fair-use questions here are outside my expertise — worth a 30-minute IP review before launch given the client is entering a new market.)*

**Phasing:**
- **Phase 1 (launch):** TPMS service kits only — Schrader + NAPA + Dill. That data is already in the catalog, needs no research, and is ~12 kits × 3 brands = ~36 leaf pages. Ship it with the site.
- **Phase 2 (month 2–4):** Wheel-weight series equivalence — Plombco, Perfect Equipment, Bada, Hennessy series letters. Requires research but the Rowley's post proves demand.
- **Phase 3 (month 4–6):** Valve interchange (Dill, Haltec, Milton TR-series equivalents) and the **application guide**, which is the biggest single build and deserves its own scope.

---

## 5. Information architecture

### 5.1 Design principles

1. **No store selector, no per-location logic, anywhere.** One nationwide price list, one warehouse, one shipping origin. The eatazn model is followed for *page architecture and template quality*, explicitly **not** for its location layer. Ensure the build team does not inherit eatazn's `/locations/` pattern by copy-paste.
2. **Namespaces never collide.** `/catalog/` = browse, `/products/` = a thing you buy, `/parts/` = a part-number resolver, `/cross-reference/` and `/application-guide/` = tools. Each prefix has exactly one meaning.
3. **Categories nest** (breadcrumbs and hierarchy are free ranking signal); **products are flat** (recategorising a product must never change its URL).
4. **Public by default; gate price, not product.** Every product is crawlable and readable by anonymous users and by Google. Only the wholesale *number* is behind login. This is what keeps §6 out of cloaking territory.
5. **Unit system is a property of the clip series, not a URL dimension.** See §5.4 — this resolves the imperial/metric problem cleanly.

### 5.2 Full sitemap

```
/                                          Home — value prop, category tiles, cross-ref search, CTA
│
├── /catalog/                              Catalog root — all categories
│   │
│   ├── /catalog/wheel-weights/            Hub: materials, coatings, series explained
│   │   ├── /catalog/wheel-weights/clip-on/
│   │   │   ├── .../clip-on/lead/
│   │   │   ├── .../clip-on/lead-coated/
│   │   │   ├── .../clip-on/zinc/
│   │   │   ├── .../clip-on/zinc-coated/
│   │   │   ├── .../clip-on/steel/
│   │   │   └── .../clip-on/steel-coated/
│   │   └── /catalog/wheel-weights/adhesive/
│   │       ├── .../adhesive/boxes/
│   │       └── .../adhesive/rolls/
│   │
│   ├── /catalog/tpms/
│   │   ├── /catalog/tpms/valves/                  TPMS-1 … TPMS-22, TPMS-B, TPMS-S
│   │   ├── /catalog/tpms/service-kits/            F-series
│   │   └── /catalog/tpms/truck-valves/            TKTV-1 … TKTV-10
│   │
│   ├── /catalog/tire-valves/
│   │   ├── /catalog/tire-valves/snap-in/          TR412/413/414/415/418/425
│   │   ├── /catalog/tire-valves/clamp-in/         TR500/501/542-546, TR570-574
│   │   ├── /catalog/tire-valves/high-pressure/    TR600HP/602HP/801HP/802HP
│   │   └── /catalog/tire-valves/accessories/      caps, cores
│   │
│   ├── /catalog/lug-nuts/
│   │   ├── /catalog/lug-nuts/12x1-25/
│   │   ├── /catalog/lug-nuts/12x1-5/
│   │   ├── /catalog/lug-nuts/14x1-5/
│   │   ├── /catalog/lug-nuts/9-16x18/
│   │   └── /catalog/lug-nuts/1-2x20/
│   │
│   └── /catalog/tire-studs/
│
├── /products/{product-slug}/              PDP — flat, ~120–130 URLs
│                                          e.g. /products/mc-clip-on-wheel-weights-zinc-coated/
│                                               /products/tr413-snap-in-valve-stem/
│                                               /products/f1060k-tpms-service-kit/
│
├── /parts/{part-number}/                  301 → PDP + variant. All 379. Never indexed.
│
├── /cross-reference/                      Interchange tool (§4)
│   ├── /cross-reference/schrader/
│   │   └── /cross-reference/schrader/{part}/
│   ├── /cross-reference/napa/{part}/
│   ├── /cross-reference/dill/{part}/
│   └── /cross-reference/plombco/{part}/          phase 2
│
├── /application-guide/                    YMM wheel-weight selector (§2 Tier D)
│   ├── /application-guide/{make}/                 e.g. /application-guide/toyota/
│   ├── /application-guide/{make}/{model}/         e.g. /application-guide/toyota/tacoma/
│   └── /application-guide/{make}/{model}/{year}/  index selectively — see §5.6
│
├── /resources/                            Technical content hub
│   ├── /resources/wheel-weight-series-guide/      REG/AW/MC/LH/T/IAW/FN/EN explained
│   ├── /resources/lead-vs-zinc-vs-steel/
│   ├── /resources/adhesive-tape-comparison/       CNB vs USA vs LOH + retention chart
│   ├── /resources/low-profile-vs-standard-profile/
│   ├── /resources/how-to-install-clip-on-weights/
│   ├── /resources/how-to-apply-adhesive-weights/
│   ├── /resources/tpms-torque-specs/
│   ├── /resources/snap-in-vs-clamp-in-valves/
│   ├── /resources/part-number-decoder/            PC/ZC/025/GP/BK/SL/CNB/USA/LOH/Lp/Sp
│   └── /resources/lead-weight-regulations/        ⚠ legal review required (§2 Tier F)
│
├── /downloads/                            Catalog PDF, price list, application chart, rim gauge
├── /about/                                20+ years, warehouse, supply chain, quality
├── /about/quality/                        TÜV SÜD ISO/TS16949, coating standards, QC
├── /shipping/                             72-hour ship, 100% fill rate, freight terms
├── /contact/
├── /request-a-quote/
├── /become-a-dealer/                      ← wholesale account registration entry point
│
├── /cart/                                 noindex
├── /checkout/                             noindex        Guest checkout, RETAIL price
├── /search/                               noindex
│
└── MEMBER PORTAL  — all noindex, robots-disallowed, behind auth
    ├── /account/login/                    index this one page only (brand query "sts login")
    ├── /account/register/                 index — it is a conversion page
    ├── /account/dashboard/
    ├── /account/wholesale-price-list/     THE unified nationwide list — no tiering
    ├── /account/bulk-order/               box / case / pallet entry, CSV paste
    ├── /account/quick-order/              part-number pad
    ├── /account/orders/
    ├── /account/orders/{id}/
    ├── /account/reorder/
    ├── /account/invoices/
    ├── /account/payment-methods/
    ├── /account/credit-terms/
    └── /account/settings/

ADMIN (noindex, disallowed, IP-restricted)
    /admin/  → skus · pricing · inventory · images · orders · account-approvals · interchange · application-guide
```

### 5.3 URL conventions

- Lowercase, hyphens only, no trailing file extensions, **trailing slash on directories**, enforced consistently with one 301.
- Thread sizes: `.` and `/` are unsafe in slugs → `12x1-25`, `9-16x18`, `1-2x20`. Document the mapping in the codebase; it is a recurring source of 404s.
- Part-number slugs lowercase with dashes preserved: `/parts/pc050-24fe-usa-gp-lp/`, `/parts/dhw611-063/`, `/parts/f1060k/`.
- No IDs, no query strings in canonical URLs, no `?goods_category_id=` legacy patterns.
- Product slugs are descriptive, not coded: `/products/mc-clip-on-wheel-weights-zinc-coated/` — the URL should be readable aloud on a sales call.

### 5.4 Category taxonomy — solving the clip-on problem

The brief flags this correctly as the hard part: clip-on weights split by **material × coating × clip profile series × size × imperial/metric**. Five dimensions, ~240 SKUs. Naive nesting produces an unusable tree; naive flattening produces an unusable category page.

**Resolution — and the catalog itself supplies the key.** From p.29–30:

```
IMPERIAL SERIES (0.25oz → 3.00oz, 12 sizes)
  REGCFE-025 … REGCFE-300     REG — regular / standard steel wheel
  AWCFE-025  … AWCFE-300      AW  — alloy wheel
  MCCFE-025  … MCCFE-300      MC
  LHCFE-025  … LHCFE-300      LH
  TCFE-025   … TCFE-300       T   (coated: Tc)

METRIC SERIES (5g → 60g, 12 sizes)
  IAWCFE-005 … IAWCFE-060     IAW — import alloy wheel
  FNCFE-005  … FNCFE-060      FN
  ENCFE-005  … ENCFE-060      EN
```

**Imperial vs metric is not a user choice and not a URL dimension — it is an intrinsic property of the clip profile series.** REG/AW/MC/LH/T are imperial-only. IAW/FN/EN are metric-only. A `1.00oz IAW` weight does not exist. This collapses the fifth dimension entirely: **pick the series and the unit system is determined.**

(Note the separate fact that the *price list* also carries a gram column for imperial parts — `REG-025-Pb`, 0.25oz, 7g. That is a **conversion for reference**, the same physical part. It must render as a second column in the spec table and must **never** generate a second SKU or a second URL. This distinction has to be written into the data-import spec or the build team will duplicate the catalog.)

That leaves four dimensions, assigned as follows:

| Dimension | Role | Where it lives |
|---|---|---|
| **Product type** (clip-on / adhesive) | L2 category | URL path |
| **Material + coating** (lead / lead-coated / zinc / zinc-coated / steel / steel-coated) | L3 category — "the shelf" | URL path |
| **Clip profile series** (REG, AW, MC, LH, T, IAW, FN, EN) | **The product** | Product slug |
| **Size** (12 imperial or 12 metric) | **Variant** | Selector + table row + `#anchor`. Never a URL. |
| **Unit system** | Derived from series | Filter chip only; no URL |

**Result:** 6 clip-on category pages, ~20 product pages, 240 SKUs as variant rows. Every part number is on-page text; no page is thin; the tree is three clicks deep maximum.

The same pattern handles adhesive weights, which have a *worse* matrix (size × colour × tape × strip-count × thickness × box/roll):

| Dimension | Role |
|---|---|
| Box vs roll | L4 category |
| Size + profile (¼oz LP, ¼oz SP, ½oz LP, ½oz SP, 1oz SP) | The product — ~6 PDPs |
| Colour (GP/BK/SL), tape (CNB/USA/LOH), strip count (52/28/24/16), thickness (3/4/6mm) | **Variants — all of them** |

This is precisely the `PC050-24FE-CNB-GP Lp` vs `PC050-24FE-USA-GP Lp` case from §3.2, and it is why they must be selectors. The catalog's own p.10 layout — "1. Choose your Size … 2. Choose your Colour … 3. Choose your Tape … 4. Choose your Strip Packaging … 5. Choose your Thickness … 6. Choose your Packaging" — is literally a configurator UI spec. **Build the PDP exactly like that page.** The client already designed it.

### 5.5 Facets per category

Only **allowlisted single facets** get crawlable, indexable URLs. Everything else is a `?param`, `noindex`, `rel=canonical` to the clean category, and `Disallow`ed in robots.txt. Multi-facet combinations are never indexable — that is how a 130-page site becomes a 40,000-URL crawl trap.

| Category | Facets | Indexable? |
|---|---|---|
| **Clip-on weights** | Material (Pb/Zn/Fe) · Coating (coated/un-coated) · Series (REG/AW/MC/LH/T/IAW/FN/EN) · Size · Unit (imperial/metric) · Pcs per box (25/50) · Boxes per case | Material and Coating are already *path* segments. **Series** = indexable (`/catalog/wheel-weights/clip-on/zinc-coated/mc-series/` as an optional L4 alias). Everything else = param, noindex. |
| **Adhesive weights** | Size · Profile (LP/SP) · Thickness · Colour · Tape · Strip count · Box vs roll | **Box vs roll** = path. **Size+profile** = the product. All others = param, noindex. |
| **TPMS valves** | Type (snap-in/clamp-in) · Frequency (315/433MHz) · Application · Package | Type = indexable. Rest = param. |
| **TPMS service kits** | Vehicle make · Sensor brand serviced (Schrader/Beru/Siemens/VW/Chrysler/Ford) | **Sensor brand = indexable** — it overlaps the cross-reference play and carries real intent. |
| **Tire valves** | Series (TR4xx/TR5xx/TR6xx/TR8xx) · Snap-in vs clamp-in · Rim hole (0.453"/0.625") · Length · Max pressure · Chrome sleeve (C/AC/D) | Snap-in/clamp-in/high-pressure = path. Rim hole = indexable (real query: `.453 valve stem`). Rest = param. |
| **Lug nuts** | Thread (12×1.25 / 12×1.5 / 14×1.5 / 9-16×18 / 1-2×20) · Hex (16/19/21/22/24/13-16") · Length · Seat type · Finish | **Thread = path** (it is how buyers think). **Hex = indexable** (`19mm hex lug nut`). Rest = param. |
| **Tire studs** | Size · Application | Param only. |

Every category page needs a **sortable, filterable HTML table of every SKU beneath it** (part no · description · size · gram · pcs/box · box/case · retail price · stock · add-to-quote). Server-rendered. That table is what makes the category page substantial *and* it is where the long-tail part numbers get indexed.

### 5.6 Breadcrumbs

Visible on every page, `BreadcrumbList` marked up, single trail per page (no multi-path breadcrumbs — they confuse both users and parsers).

```
Home › Catalog › Wheel Weights › Clip-On › Zinc Coated › MC Series Clip-On Wheel Weights
Home › Catalog › Tire Valves › Snap-In › TR413 Snap-In Valve Stem
Home › Catalog › TPMS › Service Kits › F1060K TPMS Service Kit
Home › Cross-Reference › Schrader › 20002
Home › Application Guide › Toyota › Tacoma › 2018
Home › Resources › Wheel Weight Series Guide
```

Because product URLs are flat, the breadcrumb is the *only* hierarchy signal for a PDP — so the `BreadcrumbList` markup is load-bearing here, not decorative. Get it right.

**Application-guide indexation depth:** index `/{make}/` and `/{make}/{model}/`. Index `/{make}/{model}/{year}/` **only** where the year-level page says something the model page does not (a series change, a footnote like *"decorative chrome wheels require TN series"* or *"some models use adhesive inside plus MCN on the inside flange"*). ~35 makes × ~8 models × 14 years is ~4,000 URLs if generated blindly — most of them identical. Apply the 5-of-5 test here too; expect to index a few hundred, not a few thousand.

---

## 6. Structured data

### 6.1 The cloaking question — answered precisely, first

**The rule: the JSON-LD `Offer.price` must equal the price an anonymous, logged-out visitor sees in the rendered HTML on that URL. Always. No exceptions.**

Emitting the wholesale price in structured data while showing "Log in for pricing" to the user is cloaking under Google's spam policies and is also a structured-data violation (markup must reflect visible content). It risks manual action and, separately, it hands your wholesale price list to every competitor with a `view-source` habit — a commercial problem larger than the SEO one.

**The architecture that makes this a non-issue:** the brief already specifies a public retail price on every public PDP. So:

- **Public PDP** → visible retail price → `Offer` with that retail price. Fully valid, rich-result eligible, no gating conflict.
- **Wholesale price** → rendered only after auth, on the same URL or in `/account/` → **never appears in JSON-LD, on any page, ever.**
- **Member-only pages** (`/account/*`) → `noindex` + `Disallow` + no product markup at all. Nothing to cloak because nothing is indexed.

Two additional guard-rails:

- **Do not** use `Offer.eligibleCustomerType` to declare a hidden `Business` price. Schema.org/GoodRelations technically permits modelling a second offer for business customers — but only if that price is publicly visible. If it is not visible, omitting it is the only correct choice.
- If any *content* (not price) is genuinely paywalled — e.g. a members-only technical bulletin — use Google's sanctioned paywalled-content markup (`isAccessibleForFree: false` + `hasPart` with a `cssSelector`). That is the supported mechanism and it is explicitly *not* cloaking. It applies to `CreativeWork`, not to prices.

### 6.2 Markup plan by page type

| Page type | Schema |
|---|---|
| All pages | `Organization` (in a site-wide `@graph`), `WebSite` + `SearchAction`, `BreadcrumbList` |
| Home | `Organization`, `WebSite`, `SearchAction` |
| Category | `CollectionPage` + `BreadcrumbList` + `ItemList` of child products |
| **PDP** | `Product` + `Offer` (retail, visible) + `BreadcrumbList` + `AggregateOffer` where variants span a price range |
| PDP with variants | `ProductGroup` + `hasVariant` → `Product` per SKU, `variesBy` (size/colour/tape). **This is how all 379 part numbers get into structured data without needing 379 URLs.** |
| Cross-reference leaf | `Product` for the STS part + `isSimilarTo` / `isRelatedTo` the competitor part + `BreadcrumbList` |
| Application-guide leaf | `ItemList` of recommended products + `BreadcrumbList` |
| Resources / how-to | `Article`, or `HowTo` for install guides |
| Contact | `Organization` with `ContactPoint` |
| Warehouse page | See §6.4 — read the caveat before shipping `LocalBusiness` |
| FAQ blocks | `FAQPage` only where a genuine Q&A block is visible on the page |

### 6.3 PDP skeleton

```jsonc
{
  "@context": "https://schema.org",
  "@type": "ProductGroup",
  "name": "MC Series Clip-On Wheel Weights — Zinc, Coated",
  "brand": { "@type": "Brand", "name": "Steady Tire Supply" },
  "productGroupID": "MCC-ZN",
  "variesBy": ["https://schema.org/weight"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "MCc-025-Zn",
      "mpn": "MCc-025-Zn",
      "name": "0.25 oz MC Clip-On Wheel Weight, Zinc Coated — 50 pcs/box",
      "weight": { "@type": "QuantitativeValue", "value": 0.25, "unitCode": "ONZ" },
      "offers": {
        "@type": "Offer",
        "price": "0.00",              // ← RETAIL box price, must match visible HTML
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "eligibleQuantity": { "@type": "QuantitativeValue", "value": 50, "unitText": "pcs per box" },
        "seller": { "@id": "https://www.steadytiresupply.com/#organization" }
      }
    }
    // … 11 more sizes. NO wholesale price anywhere in this document.
  ]
}
```

**Unit-of-measure trap:** the brief flags that lug nuts are priced **per piece** while weights are priced **per box**. Structured data must not blur this — use `Offer.eligibleQuantity` and `unitText` explicitly on every offer, and surface the same unit prominently in visible HTML ("$3.08 / box of 50" vs "$0.34 / piece"). A price that looks 50× cheaper than a competitor's because the unit is ambiguous will destroy trust and generate support load. This is a UX bug and a schema bug simultaneously.

### 6.4 Organization and the warehouse

```jsonc
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.steadytiresupply.com/#organization",
  "name": "Steady Tire Supply",
  "alternateName": "STS",
  "url": "https://www.steadytiresupply.com/",
  "logo": "https://www.steadytiresupply.com/logo.png",
  "description": "Steady Tire Supply is a wholesale distributor of wheel accessories.",
  "foundingDate": "…",                       // only if verifiable
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "465 Hwy 74 South",
    "addressLocality": "Peachtree City",
    "addressRegion": "GA",
    "postalCode": "30269",
    "addressCountry": "US"
  },
  "contactPoint": [{
    "@type": "ContactPoint",
    "telephone": "+1-404-695-7300",
    "contactType": "sales",
    "areaServed": "US",
    "availableLanguage": ["en"]
  }],
  "sameAs": [ /* US-entity profiles only — see §7.3 */ ]
}
```

**`LocalBusiness` — do not ship it reflexively.** `LocalBusiness` (and a Google Business Profile) is appropriate only if the Peachtree City site has **staffed premises a customer can actually visit** during stated hours — a will-call counter, a sales desk. If it is a closed distribution warehouse with no walk-in trade, claiming a `LocalBusiness` with opening hours is a Google Business Profile guideline violation, and the listing is liable to be suspended. Ask the client this question directly before writing a line of markup:

- **Will-call counter exists** → `AutoPartsStore` (a `LocalBusiness` subtype) with real `openingHoursSpecification`, `geo`, `hasMap`, `telephone`. Claim the GBP.
- **No walk-in trade** → `Organization` only, with the address as `PostalAddress`. Skip `LocalBusiness`. You can still rank locally on relevance and citations; you just cannot claim a storefront that does not exist.

### 6.5 Hygiene

- One `@graph` per page, `@id`-linked. No duplicate `Organization` blocks.
- Validate every template against Rich Results Test **and** Schema Markup Validator before launch, then monitor the Search Console Enhancements report weekly for the first month.
- Never mark up a price, rating or availability that is not visible on the page. There are no reviews yet — do **not** ship `aggregateRating`. Fabricated ratings are a manual-action trigger and the fastest way to lose a new domain's trust.
- `Product` markup on category pages should be `ItemList`, not repeated full `Product` objects.

---

## 7. Local SEO — Peachtree City, GA

### 7.1 The real local problem

STS's local SEO problem is not "we need a Google Business Profile." It is **"every citation on the internet says this company is in Port Coquitlam, British Columbia."** My searches surfaced Canadian listings on yellowpages.ca, n49.com, Yelp (Port Coquitlam), Foursquare (1772 Broadway St), Facebook, Dun & Bradstreet, RocketReach, Panjiva and BeepForService — and at least one lists a *Vancouver* address (11-5812 Tisdall St) in addition to the Port Coquitlam one. Google's entity graph currently believes Steady Tire Supply is a Canadian importer, because that is what the entire public record says.

Until that is fixed, a Peachtree City GBP will be fighting the brand's own citation profile.

### 7.2 Do this in order

**Step 1 — Establish the US entity's NAP and freeze it.** One legal name, one address (`465 Hwy 74 South, Peachtree City, GA 30269`), one phone (`1-404-695-7300`), one URL. Written down, in the project repo, and used byte-identically everywhere. Decide now whether it is "Steady Tire Supply" or "Steady Tire Supply Inc." or a distinct US entity name and never deviate.

**Step 2 — Handle the Canadian listings correctly.** This matters more than it sounds:

- If the BC entity (Steady Tire Supply Inc., BC) is **dissolved or no longer trading**, mark those listings **"permanently closed."** Do *not* edit them to the Georgia address. Moving a long-established Canadian listing to Georgia is a relocation Google's local algorithms treat with heavy suspicion, and the listing will be filtered or suspended — taking whatever equity it has with it.
- If the BC entity **still trades**, leave it alone as a separate entity and build the US listing independently. Two entities, two profiles, no cross-contamination.
- Either way, submit corrections to the aggregators (D&B, RocketReach, Panjiva, Foursquare) so the *US* record is accurate. These feed downstream data brokers.

**Step 3 — Google Business Profile, if and only if §6.4's walk-in test passes.**
- Primary category: **Wholesaler** — or **Auto Parts Store** if there is genuine will-call trade. Not "Tire Shop" (STS does not service tires, and that category invites the wrong calls).
- Secondary: Distribution Service, Auto Parts Manufacturer (if accurate).
- Service area: set to the states genuinely served. Given the "95%+ shipped within 72 hours" claim and a single Georgia warehouse, the honest service area is the Southeast plus national freight — say so.
- Products: load the top categories with real photos when the client's photography arrives.
- Posts: monthly, minimum. New product lines, catalog updates, trade shows.
- Q&A: seed the ten questions the sales team actually gets ("Do you have a minimum order?", "Do you ship LTL?", "Do you sell to the public?").
- **Do not buy or solicit fake reviews.** For a B2B wholesaler, five genuine reviews from real dealer customers outperform fifty obviously-farmed ones, and the downside risk is a suspension you cannot appeal quickly.

**Step 4 — US citation build.** Priority order: Apple Business Connect, Bing Places, Google, then Yelp, YellowPages.com, Manta, BBB (Atlanta), Thomasnet (genuinely valuable for industrial B2B), the Fayette County / Peachtree City chamber of commerce, and the Georgia Secretary of State business registry. Then vertical directories: Tire Review, Modern Tire Dealer supplier listings, TIA (Tire Industry Association) membership, tiredealerdirectory.com (which surfaced in my searches ranking for "wheel weights providers" — that is a directory worth being in).

**Step 5 — On-site local signals.**
- `/contact/` carries the full NAP in crawlable HTML text (not an image), an embedded map, freight/receiving hours, dock info and driving directions from I-85 and Hartsfield-Jackson.
- Footer NAP site-wide, identical bytes.
- A `/shipping/` page that names the Georgia warehouse and the 72-hour ship commitment — that is both a local signal and the single strongest commercial differentiator STS has.
- **Do not build fake city landing pages** ("Wheel Weights Atlanta", "Wheel Weights Macon", "Wheel Weights Savannah"). Doorway pages for a single-warehouse operation are a spam-policy violation, they will not rank, and they will drag the domain. If regional pages are wanted later, build them around genuinely different content — freight lanes, delivery timing, regional dealer case studies.

**Step 6 — the free adjacency.** `eatazn.com` is built by the same team for the same client group and has physical locations in Peachtree City (`/locations/azn-south-peach-tree-city/`, `/locations/azn-north-peach-tree-city/`). A footer or About-page link from eatazn to steadytiresupply is a legitimate related-party link with genuine local co-citation value. It is worth exactly one link and no more — do not build a link network between the client's properties. Take the one, move on.

### 7.3 Local KPIs

Track GBP profile views, direction requests, calls, and rankings in the local pack for `wheel weight distributor georgia`, `tire shop supplies atlanta`, `tpms sensors wholesale georgia`. Set the baseline the week the profile goes live. Expect local to be a modest contributor — this is a national wholesale business with one warehouse, so local SEO is a trust-and-legitimacy play (proving the US relocation is real) more than a volume play. Do not over-invest in it relative to Sections 3 and 4.

---

## 8. Open question from the brief: bilingual English/Chinese?

**Recommendation: no bilingual site. English only, with one Chinese-language page at most.**

Reasoning:

1. **The customer is a US tire shop.** The buyer persona is a shop owner, a service manager, a jobber, a fleet-maintenance buyer. They read English. There is no meaningful US search demand for wheel weights in Chinese.
2. **It re-anchors exactly the association you are trying to shed.** The migration plan's entire premise is severing the Chinese-CMS / ICP-filing / Asia-hosting fingerprint from a US wholesale brand. Shipping a full Chinese mirror on day one rebuilds it.
3. **Crawl budget on a zero-authority domain is scarce.** Doubling the URL count with translated pages that will never rank halves the crawl attention on the pages that can.
4. **hreflang on a duplicated catalog is a maintenance tax** — every SKU change becomes two changes, and mismatched hreflang pairs are a common source of indexation bugs.

**If there is a real need** — Chinese-speaking suppliers, factory partners, or investor communication — satisfy it with **one page at `/zh/`**: company overview, contact, catalog download. Pair it with the English `/about/` via `hreflang="zh-Hans"` / `hreflang="en-US"` + `x-default`. That is 30 minutes of work and it costs nothing architecturally. Revisit only if analytics show real Chinese-language demand, which they will not.

---

## 9. Prioritised roadmap

| Phase | Window | Work |
|---|---|---|
| **0 — Stop the bleeding** | Week 1 | Fix `.ca` email routing. One phone number. Kill the ICP number + Chinese title tag. Consolidate DNS/registrars. *None of this waits for the new site.* |
| **1 — Foundations** | Weeks 1–6 | Build on `steadytiresupply.com`. Full crawl of legacy `.com`; Wayback CDX recovery of `.ca`. Hand-built redirect map. IA + URL scheme per §5. Structured data templates per §6. **Remove `noindex` at cutover.** |
| **2 — Catalog depth** | Weeks 4–10 | ~120 PDPs to the 5-of-5 standard. All 379 part numbers as on-page table text + `/parts/` resolvers. Category pages with full sortable SKU tables. Facet allowlist + robots rules. |
| **3 — Cross-reference v1** | Weeks 8–12 | TPMS service kits: Schrader + NAPA + Dill. ~36 leaf pages + the lookup tool. Ships with launch if at all possible — it is the differentiator. |
| **4 — Local + citations** | Weeks 10–14 | US NAP freeze, Canadian listing remediation, GBP (subject to §6.4), US citation build. |
| **5 — Application guide** | Months 3–5 | Digitise the 2009–2022 YMM guide into an interactive selector. Largest single build; largest single long-tail opportunity; nobody else has done it in HTML. |
| **6 — Content + authority** | Months 3–9 | `/resources/` hub. Lead-regulation page *after legal review*. Trade-press outreach, TIA, industry directories. This is what eventually unlocks Tier A. |
| **7 — Expand cross-reference** | Months 5–9 | Plombco / Perfect Equipment / Bada wheel-weight series. Valve interchange. Promote part numbers out of variant tables into PDPs **where Search Console shows impressions** — evidence-driven, not bulk. |

### Success metrics (90 / 180 / 365 days)

- **90d:** clean migration (no unmapped 404s in logs), ≥120 pages indexed, brand queries recovered, cross-reference tool live, first Search Console impressions on `TR4xx` and Schrader-equivalent queries.
- **180d:** ranking for Tier C1 part numbers and Tier C2 cross-references; application guide live; measurable non-brand organic; member registrations attributable to organic.
- **365d:** competing on Tier B mid-tail; application guide is the top organic entry point; cross-reference tool generating inbound links; Tier A within striking distance.

**The one-line framing for the client:** you are not migrating a website, you are launching one. The old domains are worth keeping for the brand name and the print catalogs, not for their traffic. Everything that will actually work — part numbers, cross-references, vehicle applications — is data Steady Tire Supply already owns and has been publishing as PDFs where nobody can find it.
