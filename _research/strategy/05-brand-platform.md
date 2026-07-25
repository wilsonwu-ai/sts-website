# STS — Brand Platform
**Steady Tire Supply Inc. · Peachtree City, GA**
Document 05 · Strategy series · 2026-07-24

> **Methodology note — read this first.**
> The task specified the `brand-guidelines` skill, with `od-brand-guidelines` as fallback. **Both resolve to the same asset: Anthropic's internal PPTX styling skill** (Anthropic's own colors — `#141413`, `#d97757` — plus a Poppins/Lora pairing and a python-pptx application script). It contains no client brand-platform methodology, and applying Anthropic's palette to a Georgia wheel-weight distributor would be actively wrong. `od-brand-guidelines` is a 1.4KB catalogue stub pointing at the same upstream repo.
>
> **What was taken from it:** its *structure* — semantic color roles rather than a swatch dump, an explicit heading/body type pairing with named fallbacks, and contrast-aware application rules. That skeleton is used below. The brand content is derived from primary sources: the 31-page catalog PNGs, the 363-SKU price list, the legacy sites, and research docs 01–04.
>
> **Sources of fact.** Every claim in §1 is traceable to an asset. Nothing is invented. Where a fact was expected and is absent, it is marked **[NOT CLAIMED]** and must not be written into copy.

---

## 0. Two findings that change the brief

Both surfaced from the catalog PNGs during this work and both are load-bearing. They are stated up front because they alter inputs the other four documents assumed.

### 0.1 The Peachtree City warehouse is not new

The brief describes a company that "RELOCATED to the USA." The catalog's own back cover (`cat-01.png`) tells a different story. It lists **three** offices:

| Office | Detail as printed |
|---|---|
| Vancouver Office | 11-5812 Tisdall St, Vancouver BC V5Z 3N2 · 1-604-475-6868 · info@steadytiresupply.**ca** |
| Montreal Office | 1310 René-Lévesque Suite 902, Montreal QC H3G 0B8 · 1-514-743-0728 · info@steadytiresupply.**ca** |
| **Atlanta Warehouse** | **465 Hwy 74 South, Peachtree City GA 30269, USA · 1-404-695-7300 · info@steadytiresupply.com** |

The US warehouse, the US phone number, and the `.com` email were **already in the printed catalog** before this project began. STS did not move to America. **STS closed the Canadian half of a company that already had an American half.**

**Why this matters more than it sounds.** "We just moved here" is the weakest possible story for a trade supplier — it invites the question *do you actually have stock yet?*, which is the one question that loses this sale. The true story is far stronger and requires no embellishment: **the Georgia warehouse has been shipping; the company consolidated into it.** One is a startup risk. The other is a company that removed complexity. Write the second. It is also simply what happened.

The site must never use the words "new," "now open," "launching," or "expanding into the US."

### 0.2 The 72-hour claim is currently scoped to Canada — and is therefore stale

Catalog page 4 (`cat-03.png`), *Fast Delivery*, verbatim:

> "Steady Tire Supply is proud to offer our customers a 100% fill rate on all orders and over 95% of all orders will be shipped within 72 hours of purchase date **from our Warehouses in Canada.**"

The single most valuable proof point STS owns is currently attached to warehouses that no longer serve the market. Copying it forward unchanged is a false claim; dropping it wastes the asset.

**Required action before launch — a question for Alex, not a copywriting decision:** *Does Peachtree City hit 95%-in-72-hours today?* Three outcomes, three copy treatments:

- **Yes** → `95%+ of orders ship within 72 hours from Peachtree City, GA.` Re-scoped, still true, now stronger because it is local to the buyer.
- **Not yet, but close** → `Most orders ship within 72 hours from our Georgia warehouse.` Softer, no number, still useful. Revisit at 90 days.
- **Unknown** → **do not print a number.** Use `In stock and shipping from Georgia.` and instrument the warehouse to earn the claim back.

**Do not print "100% fill rate" and "95% in 72 hours" as US claims until someone with access to shipping data confirms them.** This is the highest-risk item in the entire build: a trade buyer who is told 72 hours and waits nine days does not complain, they simply never return, and they tell the other shops in town.

---

## 1. Brand truth

### 1.1 What is verifiably true

| # | Truth | Source |
|---|---|---|
| T1 | Wholesale **distributor** of wheel accessories — not a manufacturer, not a tire dealer | Catalog tagline, every page footer |
| T2 | **20+ years** in the wheel accessories industry | `cat-03.png`, "over 20 years of experience in the wheel accessories industry" |
| T3 | Five product families and only five: adhesive weights, clip-on weights, TPMS, tire valves, tire studs | `cat-01.png` cover list; catalog TOC |
| T4 | Genuine catalog depth — 363 priced SKUs; every clip profile (REG/AW/MC/LH/T/IAW/FN/EN), every material (Pb/Zn/Fe), coated and un-coated, imperial and metric | Price list + `cat-08.png` |
| T5 | Real spec discipline — part no., material, coating color, tape type, segment size, thickness, pcs/box, box/case, all tabulated per SKU | `cat-08.png` column schema |
| T6 | US warehouse at 465 Hwy 74 South, Peachtree City GA 30269 · 1-404-695-7300 | Catalog back cover + brief |
| T7 | Canadian operation wound down; Georgia is now the whole company | Brief + T6 |
| T8 | **100% fill rate** and **95%+ shipped in 72 hours** — *claimed, Canada-scoped, unverified for GA* | `cat-03.png` — see §0.2 |
| T9 | Coating developed in-house, "compliant with the most stringent automobile manufacturers' requirements," corrosion- and car-wash-resistant, color-matched to common wheels | `cat-03.png` |
| T10 | **EasyPeel tape** — wider backing than the weight, high-to-low temperature resistant, resists discolouration from sun and car wash | `cat-03.png` |
| T11 | Marketing support supplied to customers: catalogs, application charts, flyers, **rim gauges**, product samples | `cat-03.png` |
| T12 | Lug nuts (~70 DHW611 part numbers) priced **per piece**; weights priced **per box** | Price list — `DHW611-005 … 0.7854` |
| T13 | Existing brand assets: red italic slab "steady" wordmark + "TIRE SUPPLY" descriptor; separate STS red/black swoosh badge; carbon-fibre/diamond-plate cover treatment | `brand-steady-wordmark.png`, `brand-sts-lockup.png`, `cat-01.png` |

### 1.2 What is NOT claimed — do not write these

**[NOT CLAIMED]** ISO or IATF certification · OEM supply contracts or named OEM approvals · DOT/TPMS regulatory certification · square footage or inventory value · employee count · number of customers · years in the *US* specifically · manufacturing capability · patents on EasyPeel or the coating · "largest," "leading," "#1," or any superlative · same-day shipping · free shipping · financing or credit terms (the portal needs them, but no terms have been stated).

The coating language is the trap. The catalog says *compliant with the most stringent automobile manufacturers' requirements* — that is STS asserting compliance, **not** an OEM approving STS. Write `OEM-compliant coating`. Never `OEM-approved`, never `OEM supplier`, never a carmaker's name.

### 1.3 The defensible position

Three candidate positions, tested:

- **"Lowest price."** Reject. CKAuto is on Amazon using STS's own phrases — *EasyPeel Tape*, *U.S. OEM Quality*, *25 Pcs/Box* (doc 01, finding 21). Public retail prices will be price-compared inside ten seconds. A distributor cannot win a price war against a marketplace seller with no warehouse.
- **"Widest selection."** Reject as the *lead*. Perfect MultiFit is actively attacking breadth — *"22 part numbers, 2 clip styles, cut your inventory"* (doc 01, finding 20). Led with, breadth sounds like the buyer's problem, not STS's advantage.
- **"Specialist depth converted into availability."** **Accept.**

**The position: STS is the specialist that has it.**

Wheel accessories are not a line STS carries alongside other lines — they are the *only* line, for twenty years. That is why the catalog runs to every profile in both unit systems, and it is the reason a shop can call once and be done. Breadth is not inventory burden; **breadth is why the fill rate is possible.** A generalist distributor stocks the fast movers and backorders the rest. A specialist stocks the tail, because the tail *is* the business.

This directly answers MultiFit: MultiFit reduces part numbers for the *manufacturer's* convenience and relocates the compromise into the buyer's bay. STS's answer is not "more parts" — it is **"the exact part, in stock."**

### 1.4 The central insight — the spine of the platform

> **The cheapest part in the bay is the one that stops the job.**

A lug nut is **$0.78**. A wheel weight is a few cents. A TPMS sensor is the priciest thing STS sells and it is still trivial against the ticket it sits inside. But when the right one is not on the shelf, a booked bay goes idle, a customer waits, and the shop eats the difference. **The cost of a wheel accessory is never its price — it is the labour hour it holds hostage.**

Every competitor sells these as commodities and competes on unit cost. That framing is wrong for the buyer, and it is wrong in a way that is profitable to correct. Reframing the category from *unit price* to *downtime avoided* is what makes fill rate the headline instead of price, and it is defensible because STS's specialisation is a genuine structural reason it can hold the tail.

**This single sentence should drive the build.** It is why the site leads with stock status rather than price, why the quick-order pad matters more than the marketing pages, why cross-reference search is worth building, and why "Nothing out of stock" is the tagline. If a design or copy decision does not serve the spine, it is decoration.

---

## 2. Positioning statement

> **For** independent tire shops, multi-bay service chains, mobile techs and jobbers across the United States **who cannot afford a booked bay to stop for a sub-dollar part**,
> **Steady Tire Supply is the wheel accessories specialist distributor** — weights, valves, TPMS, lug nuts and studs, and nothing else —
> **that carries the complete line and ships it from Georgia at one nationwide wholesale price, with no regional tiers and no negotiation,**
> **because** wheel accessories have been our only business for **20+ years**: every clip profile, both unit systems, coated and un-coated, stocked deep enough that the tail is on the shelf — shipping from **465 Hwy 74 South, Peachtree City, GA.**

**Compression tests** (use these, do not re-derive them):

- **One line:** The wheel accessories specialist that actually has it in stock.
- **Six words:** Every wheel accessory. One nationwide price.
- **Sales rep, on the phone:** "We only do wheel accessories — weights, valves, TPMS, lug nuts, studs. Twenty years, nothing else. One price nationwide, no tiers, ships from Atlanta."

---

## 3. Audience

Four buyers. All four are **trade buyers, not consumers**: they are working during business hours, they are usually standing, they frequently have a customer waiting, and they are buying a part they have bought a hundred times. They do not browse, they do not read, and they do not want to be marketed to. **Every one of them is trying to leave the website.** The job is to let them.

Universal to all four:

- **They arrive knowing what they want.** Search and quick-order beat category browsing.
- **Price matters, availability decides.** Cheap-and-backordered loses to in-stock every time.
- **"Call for pricing" is a hostile act.** It reads as *we price by how much we think you'll pay* (doc 03, anti-pattern 11).
- **They are veterans of bad supplier websites** and abandon in seconds.

---

### 3.1 Independent tire shop owner / buyer — *the core account*

One to three bays. Owner buys, or a lead tech buys with the owner's card. Orders weekly to fortnightly, a few hundred dollars at a time.

- **Actually cares about:** Is it in stock, today. Does it fit the wheels coming through the door. Total landed cost including freight. Ordering in under five minutes, often between jobs.
- **Switches supplier when:** current supplier backorders twice in a row · a rep stops answering · a competitor stocks a profile theirs does not · freight makes small orders uneconomic · minimums force overbuying.
- **Distrusts a website that:** hides price behind login · shows no stock status · has no phone number in the header · returns zero results for a part number printed on the box · was obviously not updated this year · demands account approval before showing anything.
- **STS wins them with:** public retail price with no login, complete profile coverage, a real phone number, and a five-minute reorder.

### 3.2 Multi-bay chain purchasing manager — *the volume account*

Four to forty locations. A purchasing or ops role, at a desk, buying for stores they never physically visit. Orders monthly by pallet, on terms.

- **Actually cares about:** one price across every location · terms, invoices, and a PO number field · consistency of supply, because a stockout in one store is an escalation · consolidating vendors · clean data for the ERP (part number, UoM, pack quantity, price, all exportable).
- **Switches supplier when:** they can consolidate several vendors into one · a supplier's fill rate becomes a recurring line in their own KPI reporting · pricing stops being defensible internally · reordering can be delegated to store managers without losing price control.
- **Distrusts a website that:** has per-region or per-customer pricing (implies someone else got a better number) · cannot produce an invoice history · has no PO field · needs a phone call to place a routine repeat order · cannot export a price list.
- **STS wins them with:** **one unified nationwide price list** — the single most differentiating thing in the brief. It is not a pricing convenience, it is a *trust* mechanism. It removes the question *am I getting the good price?* permanently. Say it out loud, on the homepage: **One price. Nationwide. No tiers.**

### 3.3 Mobile tire tech — *the urgency account*

Van, roadside or fleet-yard, no warehouse. Inventory is what fits behind the seat. Buys small and often, frequently from a phone, sometimes standing next to the vehicle.

- **Actually cares about:** mobile that genuinely works · fast reorder of the same six SKUs · assortment/variety packs, because van space is the binding constraint · shipping to a house or a job site.
- **Switches supplier when:** the mobile site fails · reorder takes more than a minute · minimums are set for shops, not vans.
- **Distrusts a website that:** requires desktop · has tap targets built for a mouse · hides the cart · makes them re-enter an address every time.
- **STS wins them with:** genuine mobile-first ordering, one-tap reorder, and honest small-order economics. **Mobile is not a responsive afterthought for this buyer — it is the primary device.**

### 3.4 Jobber / reseller — *the margin account*

Buys to resell to shops. A distributor's distributor. The most commercially sophisticated and least sentimental buyer.

- **Actually cares about:** margin, therefore wholesale price and break points · that STS will not undercut them retail in their own territory · availability, because they carry the stockout risk downstream · marketing support they can put their own name near (T11 — catalogs, application charts, flyers, rim gauges, samples are a real asset here) · drop-ship capability.
- **Switches supplier when:** margin compresses · a supplier competes with them directly · a competing line offers better support material.
- **Distrusts a website that:** shows a retail price so low it destroys their resale story · has no clear wholesale/retail distinction · offers no dealer programme.
- **STS wins them with:** a visibly separate approved-dealer tier and the existing support-material programme.
- **⚠ Live tension to resolve with Alex before launch:** the brief requires **public retail pricing** *and* a jobber channel. Public retail that sits too close to wholesale kills jobber margin; set too high it reads as gouging to segment 3.1. **Recommendation:** publish retail at a genuine, defensible retail markup, label it unambiguously `Retail — each` / `Retail — per box`, and put `Wholesale pricing available to approved accounts` next to every price. That converts the retail price from a threat into the jobber's own justification.

---

## 4. Voice & tone

### 4.1 Register

**A competent counter person who knows the catalog cold.** Not a marketer, not an engineer showing off, not a friend. The tone of someone who answers the phone, hears a part number, and says *"Yep, that's the 52-strip box, we've got it, it'll go out today."*

**Voice is fixed. Tone flexes:**

| Context | Tone |
|---|---|
| Catalog, PDP, specs | Flat, factual, dense. Zero adjectives. Let the table talk. |
| Homepage, category intros | Confident and plain. Short declaratives. Claims with numbers. |
| Errors, out-of-stock, rejections | Direct, no apology theatre, always a next action. |
| Account approval, terms | Precise and unambiguous. Say exactly how long things take. |

### 4.2 Principles

1. **Numbers over adjectives.** Not "fast" — "72 hours." Not "huge selection" — "363 part numbers."
2. **Nouns the trade uses.** *Clip-on*, *stick-on*, *adhesive*, *coated*, *segment*, *strip*, *box*, *case*, *relearn*, *torque*. Never "product solution," never "offering."
3. **Unit of measure is never implicit.** Every price carries what it buys. `$3.08 / box (50 pcs) — $0.062 ea` or `$0.79 / piece`. Non-negotiable and it is a *correctness* rule, not a style rule (T12).
4. **Short sentences.** Fifteen words is long. Fragments are fine.
5. **Second person, active voice.** "You'll get an answer in one business day," not "customers will be notified."
6. **Never apologise for the business model.** Wholesale requires approval. State it once, plainly, and move on.
7. **No exclamation marks. Anywhere.**
8. **Say the hard thing plainly.** Out of stock means out of stock, with a date if there is one.
9. **No em-dashes in client-facing copy** (house standard). Use a period or a colon.
10. **Never "we're excited."** Nobody has ever been excited about a wheel weight, and pretending otherwise is the fastest way to sound like every template.

### 4.3 Ten rewrites

**1. Hero**
> ❌ Welcome to Steady Tire Supply — your trusted partner for all your wheel accessory needs!
> ✅ **Wheel accessories. In stock. Shipped from Georgia.**
> *Why:* "Welcome to" is a wasted H1. "Trusted partner" is unfalsifiable. "All your needs" hides the category. The rewrite names what they sell, the state that matters, and where it ships from — three facts, seven words.

**2. Hero subhead**
> ❌ We pride ourselves on offering an extensive range of premium quality wheel accessories at highly competitive prices.
> ✅ **Clip-on and adhesive weights, TPMS, valves, lug nuts and studs. One wholesale price, nationwide.**
> *Why:* "Pride ourselves," "extensive," "premium," "highly competitive" — four claims, zero information. The rewrite lists the five families and states the pricing model, which is the actual differentiator.

**3. About**
> ❌ Founded over two decades ago, Steady Tire Supply has grown to become a leader in the wheel accessories space, recently expanding operations into the United States.
> ✅ **We have sold wheel accessories, and only wheel accessories, for more than 20 years. Our warehouse is in Peachtree City, Georgia. We ship across the United States.**
> *Why:* "Leader" is [NOT CLAIMED]. "Recently expanding" triggers *do they have stock yet?* and is factually wrong (§0.1). "And only wheel accessories" turns twenty years into a *reason*, not a birthday.

**4. Fill rate**
> ❌ Our world-class logistics ensure your order arrives when you need it.
> ✅ **95%+ of orders ship within 72 hours from Peachtree City.** *(pending §0.2 verification)*
> *Why:* "World-class" and "when you need it" commit to nothing. The number is the whole asset. Verify it, then print it.

**5. Out of stock**
> ❌ Oops! This item is currently unavailable. Please check back soon!
> ✅ **Out of stock. Expected 8 Aug.** [Notify me] · [See comparable part numbers]
> *Why:* "Oops" is consumer-app tone applied to a professional's blocked job. Give the date and the two things they can do about it. If there is no date, say `Out of stock. No restock date yet.` — an honest blank beats a cheerful lie.

**6. Wholesale gate**
> ❌ Unlock exclusive wholesale pricing! Sign up today for our VIP dealer program!
> ✅ **Wholesale pricing is available to approved accounts. Apply in about three minutes. We review applications within one business day.**
> *Why:* "Exclusive," "VIP," "unlock" are consumer-loyalty language aimed at a purchasing manager. The rewrite answers the only two questions they have: *how long to apply*, *how long to hear back*. Doc 01 finding 11: Myers takes **two business days** and asks people to phone in. One business day is a competitive claim — but only print it if it is operationally true.

**7. Coating**
> ❌ Our revolutionary coating technology sets the industry standard for durability and protection.
> ✅ **OEM-compliant coating. Resists corrosion and car-wash chemicals. Color-matched to common wheel finishes.**
> *Why:* "Revolutionary" and "sets the industry standard" are unprovable and legally loose. The rewrite uses the three specifics from T9 and stops. Note it says *compliant*, not *approved* (§1.2).

**8. EasyPeel**
> ❌ EasyPeel Tape — the smart choice for modern tire professionals.
> ✅ **EasyPeel tape. The backing is wider than the weight, so you can grab the edge and pull. No scraping.**
> *Why:* "Smart choice for modern professionals" is flattery. The rewrite explains the mechanism, and the mechanism *is* the benefit. "No scraping" is the two words a tech actually cares about.

**9. Contact**
> ❌ We'd love to hear from you! Our friendly team is standing by to assist with any inquiries you may have.
> ✅ **Call 1-404-695-7300, Mon–Fri. Or send a part number and quantity and we'll quote it the same day.**
> *Why:* Names the action, gives the number, sets the response expectation. Confirm hours and the same-day quote commitment before printing them.

**10. Lug nut price — the UoM rule in action**
> ❌ DHW611-005 — $0.79
> ✅ **DHW611-005** · 19 HEX · 12x1.25 · 23mm · **$0.79 / piece**
> *Why:* Every weight on the site is priced per box. A bare `$0.79` next to them reads as a box of lug nuts and generates a wrong order, an RMA and a lost account. `/ piece` is the difference between a correct order and a support ticket (T12).

### 4.4 Banned words

`solutions` · `premium` · `world-class` · `cutting-edge` · `revolutionary` · `state-of-the-art` · `industry-leading` · `one-stop shop` · `your trusted partner` · `unparalleled` · `seamless` · `we're excited` · `elevate` · `empower` · `journey` · `passionate` · `Oops` · `exclusive` · `VIP` · `unlock`

---

## 5. Messaging hierarchy

### Primary message

> **We only sell wheel accessories. That's why we always have them.**

Two clauses, one causal link. The first is a limitation; the second turns it into the benefit. This is the whole positioning in nine words, and it is the sentence that answers MultiFit, answers "why not just use my current supplier," and justifies the fill-rate claim in the same breath.

---

### Pillar 1 — **Specialist depth**
*"Every profile. Both unit systems. Coated and un-coated."*

- 363 part numbers across five families and nothing else (T4).
- Every clip profile: REG, AW, MC, LH, T, IAW, FN, EN — un-coated and coated (Tc, FNc, IAWc, AWc, MCc).
- Imperial **and** metric: 0.25–3.00 oz and 5–60 gr. Note the catalog's own constraint — REG/AW/MC/LH/T are oz-only, IAW/FN/EN are gram-only (doc 04); **the series determines the unit.** Do not offer both units on a series that has never had both.
- Lead, zinc and steel — the customer chooses the material, not the supplier.
- 20+ years in this category and no other (T2).

**Says to the buyer:** one call, one PO, one shipment. Stop splitting orders across three vendors.

---

### Pillar 2 — **Availability**
*"In stock, and out the door."*

- 100% fill rate; 95%+ shipped within 72 hours (T8 — **§0.2 gate applies**).
- Shipping from 465 Hwy 74 South, Peachtree City GA — inside the Atlanta logistics hub, one to two zones from most of the eastern US.
- Live stock status on every SKU, publicly, before login.
- Competitive context (doc 01, finding 9): Denco — which carries STS's exact series vocabulary — was **entirely sold out** at fetch. Availability is not a hygiene factor in this category. It is currently a vacancy.

**Says to the buyer:** the bay keeps moving.

---

### Pillar 3 — **One price, nationwide**
*"No tiers. No regions. No negotiation."*

- A single wholesale price list for every approved account in the US. Explicitly not tiered by store, region or customer (client brief).
- Public retail pricing visible with no login (doc 03, anti-pattern 11).
- Unit of measure stated on every price — per box, per case, per roll, per piece (T12).
- Approval in one business day, versus Myers' two plus a phone call (doc 01, finding 11) — **verify before printing.**

**Says to the buyer:** you are not being out-negotiated by the shop down the road. Consolidate without fear.

---

### Supporting (below the fold, never the lead)

- **OEM-compliant coating** — corrosion- and car-wash-resistant, color-matched (T9).
- **EasyPeel tape** — backing wider than the weight, peels without scraping (T10).
- **Dealer support material** — catalogs, application charts, flyers, rim gauges, product samples (T11). Aimed squarely at 3.4.
- **Technical reference** — application chart and cross-reference search as first-class web tools, not PDFs (docs 01 and 03).

---

## 6. Tagline

### Eight candidates

| # | Candidate | Rationale | Risk |
|---|---|---|---|
| 1 | **Nothing but wheel accessories. Nothing out of stock.** | The positioning compressed. Corrects the category mis-signal in the company name (§7) *and* states the differentiator. Parallel "Nothing / Nothing" is memorable without being cute. Backed by a real proof point. | Second clause is an absolute; needs the 100% fill rate to hold (§0.2). |
| 2 | **The Steady Supply.** | The best pure wordplay available: "steady" means reliable *and* is the name *and* is what a balanced wheel runs. Three words, unmistakably theirs, impossible for a competitor to use. | Says nothing about *what* they supply — a fatal gap when the name already mis-signals "tires." |
| 3 | **Every weight. Every week.** | Rhythmic, operational, speaks to reorder cadence. | "Weight" excludes TPMS, valves, lug nuts, studs — 40% of the catalog and the highest-value SKUs. |
| 4 | **The wheel accessories specialist.** | Pure category definition. Clear, plain, in-register. Fixes the naming problem outright. | A descriptor, not a tagline. No differentiation — any competitor could claim it. |
| 5 | **In stock. In spec. On the truck.** | Three-beat trade cadence, covers availability + correctness + dispatch. Sounds like the warehouse. | "In spec" is ambiguous — could read as a quality claim STS has not made (§1.2). |
| 6 | **One price. Nationwide.** | The unique commercial mechanism, stated flatly. Strongest single line for buyer 3.2. Doc 03 recommends it as hero copy. | Pricing model, not a brand line. Better as a homepage banner. **Use it there.** |
| 7 | **We stock the tail.** | The genuinely differentiated operational truth — specialists carry slow movers, generalists don't. Insider credibility. | "The tail" is inventory jargon. 3.1 and 3.3 will not parse it. |
| 8 | **Twenty years of wheel accessories. Nothing else.** | Leads with the only tenure claim they own; "nothing else" converts narrowness into focus. | Backward-looking. Says nothing about availability. |

### Recommendation

> # Nothing but wheel accessories. Nothing out of stock.

**Why it wins.** It is the only candidate that does both jobs the tagline must do. The company is called *Steady **Tire** Supply* and does not sell tires (§7) — so the tagline is obligated to state the category, which rules out 2, 5, 6 and 7. And it must differentiate, which rules out 4 and 8. Between 1 and 3, only 1 covers the whole catalog.

It is also a **claim, not a feeling** — which is the correct register for a trade buyer. It is falsifiable, and STS has the proof point that makes it defensible. That is the difference between a tagline and a slogan.

**Rules of use**
- Sits beneath the wordmark in the hero and in the footer signature. Not repeated on every page.
- **Conditional on §0.2.** If the US fill rate cannot be verified, use **`Nothing but wheel accessories.`** alone until it can. Half the line, all of the honesty, and the second half becomes something to earn back.
- Reserve **"The Steady Supply"** (#2) as a campaign line for trade-show and print — it is too good to discard, but it cannot carry the category. Do not run both in the same layout.
- `One price. Nationwide.` (#6) is the **hero banner**, not the tagline. Both can appear on the homepage in different roles.

---

## 7. Naming & identity tension

### The problem, stated honestly

Four names are in play and they disagree:

| Surface | Says | Problem |
|---|---|---|
| Legal entity | Steady Tire Supply Inc. | **Says "tire." They do not sell tires.** |
| Logo wordmark | *steady* (dominant) + TIRE SUPPLY (small) | Reads as "Steady" alone at a glance |
| Badge | STS swoosh | A third, unrelated mark |
| Domain | stsorder.com | Neither the name nor the category |

**The real issue is not the domain — it is that the company name mis-describes the product.** A buyer who hears "Steady Tire Supply" reasonably expects tires. That misdirection costs a beat on every introduction, and it is twenty years old. It cannot be renamed away; the equity, the invoices, the catalogs in customers' hands and the exact-match domain all live on it.

### Recommendation

**1. Keep the name. Fix it with a permanent descriptor.**
The name is never presented alone in a brand moment. It always appears with the category attached:

> **Steady Tire Supply**
> Wheel Accessories Distributor

This is a lockup, not a tagline, and it does the disambiguation job in four words. Apply it in the footer, on the About page, in email signatures, on the PDF catalog cover, and in the `<title>` and `Organization` JSON-LD.

**2. First mention always full, thereafter "STS."**
`Steady Tire Supply` on first appearance in any page's body copy. `STS` acceptable afterwards, and in UI chrome, tables and part-number contexts where space is genuinely constrained. **"Steady" alone is never used as the company name in copy** — it is the wordmark's typographic treatment, not a nickname. Allowing "Steady" to float free strips the category signal entirely.

**3. Two marks, two jobs — never side by side.**
The catalog currently runs the STS badge *and* the wordmark together in the page header (`cat-03.png`, `cat-08.png`) while the cover uses the wordmark alone. That inconsistency is the visible symptom of an uncodified brand. Resolve it:

- **Wordmark = the signature.** Site header, footer, invoices, catalog cover, trade show. This is the primary mark, full stop.
- **Badge = the icon.** Favicon, app icon, PWA tile, product-label watermark, and — usefully — **the branded placeholder inside empty product image slots** (§8.6). That last use is worth calling out: the badge solves a real problem the build already has.
- Never both in the same header. The catalog's double-mark header is retired.

**4. Domain — endorse doc 04, with one hard rule.**
Doc 04's analysis is correct: `www.steadytiresupply.com` is the canonical primary; `stsorder.com` 301s whole-domain and survives as the thing a rep says on the phone ("S-T-S-order dot com"). The brand argument reinforces the SEO argument — `stsorder.com` names a *transaction*, not a *company*, and 3.2 and 3.4 vet suppliers by whether the email domain matches the name on the invoice.

**The hard rule, which holds regardless of who wins the domain argument:**
> **Company email is `@steadytiresupply.com`. Always. Under every scenario.**
> **The site never brands itself "STS Order."** `stsorder.com` is a route, never a name. It appears in no logo, no header, no footer, no signature.

If the client insists `stsorder.com` serves the site, that is survivable — the brand stays coherent as long as those two rules hold.

**5. Kill the legacy identity debris immediately.** The ICP beian footer (`浙ICP备2026041090号-1`), the `福易春美国ERP` title string, the Canadian toll-free `1-855-475-6868`, and the dead `.ca` email are not just SEO problems — they are *identity* problems. They tell a US buyer this is a foreign-operated importer at the exact moment STS is asking to be read as a Georgia distributor. **One phone number: 1-404-695-7300.** One email domain. One country.

---

## 8. Visual brand direction

### 8.1 Position on the existing assets

**The red is the equity. Keep it, but define it.** It is the only element consistent across the wordmark, the badge and the catalog cover, and it is correct for the category — Milwaukee, Hunter and Snap-on all run red, and red is what a shop expects an industrial supplier to look like.

**But it is currently three different reds.** Pixel-sampled:

| Asset | Sampled | Note |
|---|---|---|
| `brand-steady-wordmark.png` | `#C21C10`, `#D2271F`, `#D4312C` | Highest-saturation cluster ≈ `#CC2418` |
| `brand-sts-lockup.png` (badge) | `#A2090B`, `#B5080A`, `#C41A1B` | Noticeably darker and deeper |
| `cat-01.png` (cover CTA block) | `#C6382C` | Softest, most orange |

Three reds across three assets is the definition of an uncodified brand. **One value is chosen below and everything is re-cut to it.**

### 8.2 The green — confirmed, drop it, with one exception

The brief's hypothesis was that the green is a template artifact. **Confirmed, twice, from the assets:**

1. Green `#618A3E` is the **dominant color of `brand-sts-lockup.png` at 23,843 pixels** — it is the *matte the logo was extracted against*, not a color inside the logo.
2. On catalog interior pages (`cat-03.png`, `cat-08.png`) that same green runs the TOC numerals, the header bar, the table header rows, the footer rules and a set of circular stock icons — every one of them a page-template element. **It appears nowhere in the logo, and nowhere on the cover**, which is the one page that was actually art-directed.

The cover is black, red and white. The interior is green. The cover is the brand; the interior is a Word template. **Drop the green from the brand system.**

**The one exception — and it matters.** A *functional status* green is still required: `In stock` needs to be green, because green means available in every interface a buyer has ever used, and inventing a different convention to protect a brand rule would be design vanity. The rule is therefore precise, not absolute:

> Green exists **only** as a status token. It may appear as a dot, a small label, or table-cell text at 13px or smaller. It may **never** appear as a heading, a rule, a fill, an icon container, a border, or anything at display size. And it is **not** `#618A3E` — that value is retired with the template.

### 8.3 Palette

Near-monochrome base, one saturated accent, restrained functional set. All ratios computed, not estimated.

#### Core

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--sts-red` | **`#C2181B`** | **The brand.** Primary CTA fill, active states, links, hero accent. | 5.84:1 on paper ✅ AA · white on it 6.10:1 ✅ AA |
| `--sts-red-deep` | `#A31316` | Hover/pressed. Red text on light when more weight is wanted. | 7.55:1 on paper ✅ AAA · white on it 7.89:1 ✅ AAA |
| `--sts-red-bright` | `#E8483F` | **Dark surfaces only.** `--sts-red` is too dark on near-black. | 5.05:1 on ground ✅ AA |
| `--sts-ground` | `#0C0C0F` | Hero and footer. Sampled from the cover (`#07060C`), lifted slightly off pure black. | paper on it 18.69:1 ✅ AAA |
| `--sts-ink` | `#14151A` | Headings, primary text on light. | 17.44:1 ✅ AAA |
| `--sts-body` | `#2A2C33` | Body copy. Softer than headings; reduces fatigue in spec tables. | 13.34:1 ✅ AAA |
| `--sts-muted` | `#5C5F66` | Secondary text, captions, table sub-labels. | 6.12:1 ✅ AA |
| `--sts-paper` | `#FAFAF8` | Body ground. Warm off-white; pure white reads unfinished (doc 03). | — |
| `--sts-surface` | `#FFFFFF` | Cards and table rows lifted off paper. | — |
| `--sts-hairline` | `#E2E1DC` | Decorative dividers, table rules, card edges. | 1.25:1 — **decorative only** |
| `--sts-border` | `#8A887F` | **Functional** boundaries: inputs, selects, checkboxes. | 3.40:1 ✅ AA non-text (WCAG 1.4.11) |
| `--sts-dark-muted` | `#A8ABB3` | Secondary text on `--sts-ground`. | 8.50:1 ✅ AAA |

**`#C2181B` is the canonical red.** It sits at the centre of the wordmark's high-saturation cluster — the wordmark is the equity carrier, so it wins over the badge and the cover — and it is the value in that neighbourhood that clears AA in *both* directions: as text on paper (5.84) and as a button fill under white text (6.10). `#DA291C` (Pantone 485, the obvious industrial default) was tested and rejected: 4.66 and 4.87 are technically passing but leave no margin for anti-aliasing or a client tweak. `#C2181B` buys headroom for free.

#### Functional

| Token | Hex | Role | Contrast on paper |
|---|---|---|---|
| `--sts-in-stock` | `#1F7A45` | `In stock` only. **Constrained by §8.2.** | 5.12:1 ✅ AA |
| `--sts-low-stock` | `#8A5A00` | `Low stock`, `Ships in 5–7 days`. | 5.67:1 ✅ AA |
| `--sts-out` | `#A31316` | `Out of stock`, `Backorder`. Reuses `--sts-red-deep` — no fourth hue. | 7.55:1 ✅ AAA |
| `--sts-info` | `#1F5FA8` | Neutral system notices, `Approved account` badge. | 6.16:1 ✅ AA |

Status is **never color-only** (WCAG 1.4.1): always a dot **plus** the word. A colour-blind buyer and a greyscale print of a PO must both read correctly.

#### Discipline rules

1. **Red is for interaction and one hero accent. Nothing else.** Not headings, not borders, not icons, not table headers. Doc 03: *"if red appears on a heading, a badge, a border, and a button, it stops meaning click here."*
2. **Red never carries small text on a dark ground.** Use `--sts-red-bright`.
3. **No green outside §8.2's status exception.**
4. **No gradients, no drop shadows.** Elevation is hairlines and ground changes. Shadow-heavy cards are the clearest 2021 tell (doc 03).
5. **Dark hero and footer bracket a light body.** The dark zones are where the brand performs; the catalog stays bright and functional.

### 8.4 Typography

**Two families. Both OFL-licensed, both variable, both on Google Fonts.**

#### Primary — **Archivo** (`wght` 100–900, `wdth` 62–125)

An American grotesque drawn for high-performance print and screen. Chosen over Inter for three reasons: (a) its squared-off, slightly condensed skeleton is genuinely industrial and harmonises with the wordmark's heavy italic slab without competing with it, where Inter's neutrality reads as generic SaaS; (b) the variable **width** axis gives condensed table headers and expanded display type from **one file**; (c) it holds up at 13px in a dense spec table, which is where most of this site's type actually lives.

- Display / hero: `Archivo` 700–800, `wdth` 100–110, tracking `-0.03em`, 64–96px desktop
- Section headings: 600, tracking `-0.02em`
- Body: 400, 16–17px, `line-height: 1.6`
- Table headers: 600, `wdth` 87 (condensed), uppercase, tracking `+0.04em`, 12–13px
- Buttons: 600, tracking `+0.01em`
- **Fallback stack:** `Archivo, "Helvetica Neue", Arial, system-ui, sans-serif`
- *If the client rejects Archivo:* **Inter**. Safe, ubiquitous, no width axis. Do not substitute Roboto Condensed, Open Sans or Raleway — those are the eatazn stack (doc 02) and the point is to clear it, not match it.

#### Technical — **JetBrains Mono** (`wght` 100–800)

Every part number, size, gram weight, torque figure, pack quantity and dimension.

The justification is **functional, not stylistic**. STS part numbers look like `PC025-52FE-CNB-GP Lp` and `ZC100-52FE-LOH-SL Lp`. Those strings are dense with characters that collide in a proportional face: `0/O`, `1/l/I`, `5/S`, `8/B`. JetBrains Mono was drawn specifically to disambiguate them — slashed zero, distinct `l`, open `5`. **A buyer transcribing a part number wrong is a wrong order, an RMA and a lost account.** The mono is error prevention that happens to also be the strongest available "we are technical" signal (doc 03, steal #14), and it costs nothing.

- Part numbers: 500, tracking `+0.01em`
- Spec badges/pills: 500, 11–12px, uppercase
- Prices: 500 for the figure, Archivo for the `/ box (50 pcs)` qualifier — the number is data, the unit is language
- **Fallback stack:** `"JetBrains Mono", "SF Mono", Menlo, Consolas, monospace`
- *Alternate:* IBM Plex Mono. **Never** Courier.

#### Rules

- **Two families. Total.** eatazn loads three Google Fonts with no system (doc 02, finding 3); three families means no system.
- Variable only. Two files, not twelve. `font-display: swap`. Subset to Latin. Self-host — no third-party font CDN.
- **The type scale must be wide.** Hero 64–96px against 13px spec tables. That gap *is* the industrial look (doc 03).
- The logo is the only italic on the site. Never set body or headings in italic — it competes with the wordmark.

### 8.5 Layout, texture, motion

- **Container 1200px**, matching eatazn — cheapest way to make STS read as its sibling without inheriting its structure (doc 02).
- **Vertical rhythm 104 / 80 / 64px** desktop, carried from eatazn. It is the one genuinely disciplined thing about that build.
- **Hairline borders at 1px, 8–12% opacity** do the work shadows used to.
- **Carbon-fibre / diamond-plate texture** from the catalog cover is real, ownable equity and the only decorative asset STS actually has. Carry it — but **at ≤6% opacity, in dark zones only** (hero, footer). Never behind body copy, never behind a table.
- **Radius:** 4px on inputs and cards, 2px on spec pills. eatazn's 50px pill radius is a *food* cue — do not inherit it. Buttons are rectangles with a 4px radius.
- **Motion is functional only.** 150–200ms on hover and focus. No scroll-jacking, no parallax, no reveal animations on catalog pages. A buyer scrolling a 40-row variant table must never wait for a fade.
- **Focus states are non-negotiable:** 2px `--sts-red` outline at 2px offset, on every interactive element. Trade buyers use keyboards and tab through forms.

### 8.6 Imagery — designing for photos that do not exist

Client photography arrives later. **Every image decision below assumes the slot is empty on launch day and must not move when it fills.**

**The rules**

1. **Lock aspect ratios now.** Products 1:1. Category headers 16:9. Hero 21:9 desktop / 4:5 mobile. Reserve with CSS `aspect-ratio`. **Nothing on the page may resize when images arrive** (doc 03, steal #5).
2. **The empty state is designed, not a broken icon.** Product slots render `--sts-ground` at 4% with the **STS badge** centred at 32% width, 12% opacity, and the part number in JetBrains Mono beneath. This is the badge's best use (§7.3) and it makes an empty grid look deliberate rather than unfinished.
3. **The catalog is a legitimate image source today.** The 31 catalog pages contain real product renders and diagrams. Extracted, cleaned and placed on a consistent ground, they carry the entire catalog until photography lands. **Do not launch with grey boxes when real assets exist in the PDF.**
4. **No stock photography of tire shops.** Every competitor uses the same handful of Shutterstock mechanics. It reads as a company with nothing of its own to show. **One exception:** a real photograph of the Peachtree City warehouse. That single image does more for the relocation story than any amount of copy, and it is the one shot to request first.
5. **Never a stock photo of a tire.** They do not sell tires (§7). It re-commits the exact error the name already makes.

**Photography brief to send Alex — before the shoot, not after**

- Single lighting setup, single seamless background, **`#FAFAF8` to match `--sts-paper`.** Same camera height and distance for every SKU. Consistency across 363 SKUs matters more than the quality of any one frame.
- **Square crop, generous margin.** The product must not touch the frame edge.
- Per family: (a) single unit, (b) the box as it ships with the label legible, (c) one in-context shot — weight on a rim, valve in a wheel, sensor in hand for scale.
- **Shoot the coated and un-coated variants separately.** The coating is a selling point (T9); it cannot be shown with one photo and a colour swatch.
- **Shoot the EasyPeel backing overhang specifically** — the wider backing is the mechanism (T10), and one macro shot explains it better than the sentence does.
- File naming: `{part-number}-{view}.jpg`, lowercase. **Not** `LOGO-*.png`, which is how eatazn filed its product photos (doc 02, finding 8).
- Deliver 2000px on the long edge minimum; the build converts to AVIF/WebP.
- **Alt text is written by STS, not the photographer**, and it contains the part number.

---

## 9. The bilingual question

### Recommendation: **English only. No Chinese site, no `/zh/` mirror, no language switcher.**

This concurs with doc 04's SEO verdict and adds the brand and commercial reasoning, which is stronger than the SEO reasoning.

**1. The buyer reads English.** All four segments in §3 are US tire shops, chains, mobile techs and jobbers. There is no meaningful US commercial search demand for wheel weights in Chinese. A language toggle serves nobody in the buying set.

**2. It reactivates the exact perception the relocation is meant to end — this is the decisive argument.** STS is asking a US trade buyer to read it as a Georgia distributor with stock on a shelf in Peachtree City. The legacy site currently carries an ICP beian filing, a Chinese `<title>` string, Asia hosting and a `.ca` email. Doc 04's Phase 0 is a scrub of precisely those signals. **Shipping a Chinese-language mirror on day one rebuilds, in the most visible position on the page, the signal every other workstream is paying to remove.** A language switcher in the header is not neutral — to a US buyer deciding between STS and Tire Supply Network, it silently answers *is this an importer or a distributor?* and answers it wrong. The relocation story and the bilingual site are directly in conflict, and only one of them can be true on the page.

**3. It doubles the maintenance surface on the highest-churn content on the site.** Prices, stock status and SKUs change constantly. Every change becomes two changes, and translated spec tables drift silently. Mismatched hreflang pairs are a routine source of indexation bugs, on a domain that will have no authority to spare.

**4. The real Chinese-language need is not the storefront.** AmerAsia's supplier and manufacturing relationships plausibly do run in Chinese. That is a **supplier** communication need, not a **buyer** one, and it does not belong on a US wholesale storefront. Serve it where it lives: bilingual PDFs, email, a private partner portal.

### What to do instead

- **Ship English only.**
- **Build the data model language-aware from day one, and ship one locale.** Product names, descriptions and category labels live in content fields, not hardcoded template strings. Adding a locale later is then a content project, not a rebuild. **This is the cheap insurance and it should be taken** — the cost is near zero at build time and enormous retrofitted.
- **Instrument the demand.** Log `Accept-Language` on every request and segment analytics by it. Revisit at 90 days with data instead of an assumption.
- **The trigger for revisiting** is not "some Chinese-speaking visitors." It is a *commercial* signal: a named account, or a cluster of accounts, whose purchasing contact prefers Chinese. If that appears, the right answer is still probably a bilingual account manager and a bilingual PDF — not a mirrored catalog.
- **If Alex insists on something visible now:** one page, `/zh/`, company overview and contact only. `noindex`. No catalog, no prices, no hreflang cluster. Ceiling: one page.

---

## 10. Working checklist — how this platform lands on the site

Brand platforms fail when they stop at the PDF. These are the decisions the platform has already made for the build team.

**Copy**
- [ ] Hero H1: `Wheel accessories. In stock. Shipped from Georgia.`
- [ ] Hero banner: `One price. Nationwide. No tiers.`
- [ ] Tagline under wordmark: `Nothing but wheel accessories. Nothing out of stock.` — **§0.2 gate**
- [ ] Proof strip: `20+ Years` · `100% Fill Rate` · `95%+ in 72 Hours` · `One Nationwide Price` — **§0.2 gate on items 2 and 3**
- [ ] Every price carries its unit of measure. Lug nuts `/ piece`, weights `/ box (n pcs)`.
- [ ] Banned-word list (§4.4) enforced in review.
- [ ] Zero instances of "new," "now open," "launching," "expanding into the US."
- [ ] No em-dashes in client-facing copy.

**Identity**
- [ ] Wordmark in header. Badge as favicon and empty-slot placeholder. Never both in one header.
- [ ] `Steady Tire Supply` on first mention, `STS` thereafter. Never "Steady" alone.
- [ ] Footer lockup: `Steady Tire Supply` / `Wheel Accessories Distributor`.
- [ ] Email `@steadytiresupply.com` regardless of hosting domain. Site never brands itself "STS Order."
- [ ] ICP beian, `福易春美国ERP` title string, and `1-855-475-6868` removed everywhere. One number: `1-404-695-7300`.

**Visual**
- [ ] Tokens from §8.3 as CSS custom properties. No hex literals in components.
- [ ] Every logo asset re-cut to `#C2181B`. Retire `#C6382C` and the badge's `#A2090B`.
- [ ] `#618A3E` and all template green removed. Status green is `#1F7A45`, ≤13px, status only.
- [ ] Archivo + JetBrains Mono, variable, self-hosted, subset. No third font.
- [ ] Every part number set in JetBrains Mono.
- [ ] Red on interactive elements only.
- [ ] All image slots have locked `aspect-ratio` and a designed empty state before any photo exists.
- [ ] Status conveyed by dot + word, never colour alone.
- [ ] 2px `--sts-red` focus ring on every interactive element.

**Open — needs Alex**
- [ ] **Does Peachtree City hit 95%-in-72-hours today?** (§0.2 — blocks the proof strip and half the tagline)
- [ ] Is one-business-day account approval operationally real? (§4.3 rewrite 6)
- [ ] Warehouse hours, and is same-day quoting real? (§4.3 rewrite 9)
- [ ] Retail markup vs wholesale — the jobber-margin tension (§3.4)
- [ ] Approve `#C2181B` as the single canonical red; supply vector logo files if they exist
- [ ] Photography timeline, and one warehouse exterior shot as the priority frame (§8.6)
- [ ] Domain decision: `steadytiresupply.com` primary (doc 04 + §7.4)

---

*Sources: `_research/pdf-assets/cat-01,03,08.png` · `brand-steady-wordmark.png` · `brand-sts-lockup.png` · `pricing_raw.csv` · docs 01–04. Colour values pixel-sampled; all contrast ratios computed to WCAG 2.1 relative-luminance.*
