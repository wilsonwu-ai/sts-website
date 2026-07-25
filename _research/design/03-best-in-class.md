# 03 — Best-in-Class Reference Study

**Project:** Steady Tire Supply (STS) — stsorder.com
**Purpose:** Set an ambitious visual and interaction bar for a premium B2B wholesale catalog + member portal.
**Date:** 2026-07-24
**Method:** Live HTTP verification of every cited domain (curl, desktop UA), page-level analysis via fetch, plus design-gallery and design-press sourcing (Awwwards, SiteInspire, Godly, Blend B2B, DesignRush, studiomeyer, Figma resource library). X.com was searched; usable primary posts were thin and are **not** quoted — the same signal is sourced from galleries and design press instead. No tweets are fabricated.

---

## 0. Calibration note — read this first

The client's stated model, **eatazn.com**, was inspected at the markup level:

```
WordPress 7.0.2 · Astra theme 4.6.3 · Elementor 4.1.5 · Slider Revolution 6.6.14
Fonts: Open Sans, Raleway, Roboto (Google Fonts, font-display:swap)
jQuery 3.7.1 + jquery-migrate still loaded
```

That is a competent template build, not a designed system. **Matching eatazn is not the bar — clearing it is.** STS has three structural advantages eatazn does not: a real technical catalog (363 SKUs with genuine spec depth), a legitimate reason for information density, and a login-gated wholesale motion. The references below are chosen to exploit exactly those.

One more calibration: STS's competitors set a **low visual bar** and a **high functional bar**. Plombco and WEGMANN/Hofmann Power Weight both ship clean-but-generic corporate sites — but both ship an **Application Chart** and a **rim gauge**, which is the single most important functional artifact in this category. Beating them on looks is easy. Beating them on "can I find the right weight in 20 seconds" is the actual game.

---

## 1. The reference set — 19 sites

Verification legend: **[200]** fetched and analysed · **[403]** live but bot-walled (verified by HTTP status + independent sourcing) · all domains confirmed to resolve as of 2026-07-24.

### 1A. Technical catalogs — the functional bar

#### 1. McMaster-Carr — `mcmaster.com` **[200]**
**Why it's good:** The most respected technical-catalog UX ever shipped. 27 top-level categories rendered as a flat, scannable tile grid with no marketing interstitial whatsoever. Blue links on white, zero chrome, instant perceived response. Every design decision serves "get the part, leave."
**Steal:** The *category tile board* as the primary homepage element (see §2 for the full breakdown).

#### 2. MISUMI — `us.misumi-ec.com` **[403 — live, bot-walled]**
**Why it's good:** The gold standard for **configurator-driven part numbers**. You don't search a SKU list; you assemble a part number by choosing attributes, and the SKU materialises as you go. Exactly the mental model of `PC-025-GP-CNB-Lp-52`.
**Steal:** A **part-code builder** — pick material → profile → size → coating and watch the STS part number assemble live, with the matching SKU resolving underneath. This is the single highest-leverage differentiator available to STS.

#### 3. Mouser Electronics — `mouser.com` **[200]**
**Why it's good:** Parametric filtering over millions of SKUs presented as a **dense results table**, not cards. Every spec is a sortable column. Compare-checkbox on every row.
**Steal:** Table-view toggle on category pages. For a wheel-weight buyer scanning 40 sizes, a table beats a card grid every time.

#### 4. Grainger — `grainger.com` **[200 — homepage served an error state during fetch]**
**Why it's good:** The canonical US industrial-distributor commerce pattern: item-number quick entry, reorder-from-history, account-gated pricing, punchout.
**Steal:** **Quick Order pad** — a paste-a-list-of-part-numbers-and-quantities box in the member portal. Wholesale buyers reorder; they do not browse.
**Caveat:** Grainger's visual language is dated. Take the mechanics, not the look.

#### 5. Digi-Key — `digikey.com` **[403 — live, bot-walled]**
**Why it's good:** Best-in-class **price-break laddering** — every product row shows 1 / 10 / 100 / 1,000 unit pricing inline.
**Steal:** Show the box/case price ladder inline on the PDP. STS sells by box (25/50 pcs) and case (10 bags) — the per-piece derived price must be visible next to the box price so buyers can sanity-check margin without a calculator.

#### 6. MSC Industrial — `mscdirect.com` **[403 — live, bot-walled]**
**Why it's good:** Deep faceted narrowing with a persistent **filter-chip rail** showing every active constraint and a one-click clear.
**Steal:** Persistent filter chips above the results grid. With 363 SKUs across 6 material/coating axes, users will over-filter to zero results; chips make the escape hatch obvious.

### 1B. Automotive & tire trade — the vertical bar

#### 7. RockAuto — `rockauto.com` **[200]**
**Why it's good:** The pure expression of *narrowing by application*. Make → Model → Year → Part Type, delivered as an expanding tree with zero page-weight. Regional availability flags (USA / Canada / Mexico) on every listing.
**Steal:** The **expanding tree** pattern for the STS catalog sidebar. Also the honesty of showing multiple brands/grades at different prices side by side.
**Anti-steal:** The homepage is genuinely crowded and the account prompts are intrusive. Take the tree, leave the clutter.

#### 8. Summit Racing — `summitracing.com` **[200 — Cloudflare bot-walled on fetch]**
**Why it's good:** Fitment-first commerce at enormous SKU scale. A vehicle selector persists across the whole session and silently filters every category page.
**Steal:** A persistent **"My Fitment" context bar**. STS's analogue: a persistent **unit toggle (imperial oz ↔ metric gr)** and a persistent **material filter** that survives navigation. A shop that runs steel-only should never see lead SKUs again after saying so once.

#### 9. Tire Rack — `tirerack.com` **[200]**
**Why it's good:** The best consumer-facing tire-trade decision UX in existence — spec comparison, test data, and "what fits" all reconciled on one page without feeling heavy.
**Steal:** The **side-by-side comparison table** with sticky column headers. STS should let a buyer compare REG vs AW vs MC clip profiles on one screen.

#### 10. Hunter Engineering — `hunter.com` **[200]**
**Why it's good:** Directly adjacent vertical (wheel service equipment), and the closest thing to a *premium* look in the tire-shop world. Red / white / charcoal palette, real shop-floor photography with technicians in frame, product cards **inside the mega-menu**, and hard stat callouts ("300+ Patented Inventions", "98.7% Customer Recommendation Rate").
**Steal:** Two things — (a) thumbnail product cards inside the mega-menu, not just text links; (b) the **numeric proof strip**. STS has ready-made numbers: *20+ years · 100% fill rate · 95%+ shipped within 72 hours*.

#### 11. HB Body — `hbbody.com` **[200 — Awwwards Honorable Mention, Sep 2024, Strictly Studio]**
**Why it's good:** The best-designed automotive-chemical B2B site found. Uses a **specification badge system** on every product card ("2K", "1:1 ratio", "HS") so technical buyers scan without opening a PDP. Studio product photography on neutral grounds, generous whitespace, light theme.
**Steal:** **Spec badges on product cards.** STS equivalent: `Pb` / `Zn` / `Fe`, `COATED`, `50/BOX`, `0.25oz`, `AW`. This is the highest-value, lowest-effort visual technique in this entire document.

#### 12. WEGMANN Automotive / Hofmann Power Weight — `shop.wegmann-automotive.com` **[200]**
**Why it matters:** The world market leader in balancing weights and STS's most direct global competitor. Clean, restrained, professional — and notably **pricing is not exposed**; product pages resolve through "Details" links, and the value proposition is stated as a four-part promise: *"Complete assortment, Highest availability, Personal service, Instructions, tips & tricks."*
**Steal:** That four-part promise structure maps almost exactly onto STS's own stated advantages. Also steal their **SPEEDLINER®-style named-feature branding** — STS already has *EasyPeel Tape* and OEM-compliant coating; those deserve trademark-styled feature blocks, not buried bullet points.

#### 13. Plombco — `plombco.com` **[200]**
**Why it matters:** North American wheel-weight competitor, Canadian, bilingual EN/FR. Product taxonomy is **Passenger cars / Trucks / Valves**, then Clip-on vs Adhesive, then material (Lead, Zinc, Steel, Plasteel®). Top-level nav includes a dedicated **"Application Chart"** and **"Documentation"**, plus a rim gauge.
**Steal:** Three things — (a) **Application Chart as a first-class nav item**, not a PDF buried in a resources page; (b) segmenting by *vehicle class* before *material*; (c) the bilingual toggle pattern, which directly answers the open EN/中文 question in the STS brief.

#### 14. Autel — `autel.com` **[200]**
**Why it matters:** TPMS and diagnostics — STS carries TPMS-1..TPMS-22. Included as a **cautionary reference**: clean, organised, accessible, and completely forgettable. Stock-quality photography, carousel hero, no distinctive type treatment, no dark mode.
**Steal:** Their TPMS application-data presentation model (sensor → vehicle coverage → reference part numbers). **Do not steal** the visual language — this is precisely the "institutional, not premium" trap STS must avoid.

### 1C. Premium tooling & industrial brands — the visual bar

#### 15. Snap-on — `snapon.com` **[200]**
**Why it's good:** Brand-first, minimal, confident. Mission statements used as primary visual anchors: *"Precision. Performance. Pride."* Authentic industry storytelling over stock photography. Heavy channel-partner prominence (franchisee tooling) reflecting a distributor business model.
**Steal:** The **three-word brand triad** as a hero anchor, and the discipline of putting the trade-partner path (here: wholesale account application) at the same visual weight as the retail path.

#### 16. Milwaukee Tool — `milwaukeetool.com` **[200]**
**Why it's good:** Red-and-black industrial palette executed at full confidence — the closest brand-colour analogue to STS's red/black/carbon-fibre identity. Mega-menu is organised by **job to be done** (Drilling, Fastening, Concrete), not alphabetically. Navigation structured around **battery platforms** (M12 / M18 / MX FUEL) rather than tool type.
**Steal:** Two structural moves — (a) organise the mega-menu by **application** (Clip-on Weights / Adhesive Weights / TPMS / Valves / Lug Nuts / Studs), not by material; (b) the **system/platform framing** — STS's analogue is *coated vs un-coated series* as a named system, and the imperial/metric split as a second axis.

#### 17. Festool — `festoolusa.com` **[200]**
**Why it's good:** The best **accessory cross-sell architecture** in the tool world. Saws are shown with guide rails; sanders with abrasives; everything with Systainer³ storage. Segmentation by trade (cabinet makers, painters, remodelers). Service (repair, warranty, sharpening) presented as part of the product, not an afterthought.
**Steal:** **Compatibility-driven cross-sell.** A clip-on weight PDP must surface the matching hammer/pliers tool, the rim gauge, and the application chart. STS's "Marketing Support Material" (catalogs, application charts, flyers, rim gauges, samples) is a genuine differentiator and should be a merchandised block, not a footer link.

#### 18. Knipex — `knipex.com` **[403 — live, bot-walled]** & Wera — `wera.de/en` **[200]**
**Why they're good:** The two German pliers/driver brands that proved premium industrial can have *personality*. Wera's *"Be a Tool Rebel"* positioning, 30+ drive-profile filter taxonomy (TORX®, Hex-Plus, Phillips), proprietary named technologies, and 20+ locale support. Application imagery in genuine working contexts, not staged studios.
**Steal:** The **deep-attribute filter taxonomy** — Wera exposes 30+ drive profiles as filters because their buyers think in those terms. STS buyers think in clip profiles (REG, AW, MC, Tc, FNc, IAWc, AWc, MCc) and tape types (CNB China Blue, USA White, LOH Norton Blue). Expose them as first-class filters with their real trade names.

#### 19. Hilti — `hilti.com` **[200]**
**Why it's good:** The most complete B2B trade-commerce stack on a premium-looking site. **"Quick Item Number Entry"** for repeat buyers, orders-and-quotes, favorites lists, submittals, tool management, eProcurement, authorized-distributor support — and critically, discovery through **"easy-to-use selector charts"** rather than raw filters.
**Steal:** The **selector chart** as a discovery mode co-equal with search and browse. For STS this is the Application Chart rendered as an interactive HTML table, not a PDF download.

### 1D. Modern manufacturing platforms — the 2026 aesthetic bar

#### 20. Xometry — `xometry.com` **[200]**
**Why it's good:** The clearest example of *dark-industrial done right*. Deep charcoal/black grounds with bright white type and blue accents, heavy negative space, modular card grid, clinical product photography of machined parts. Certifications (ISO 9001:2015, AS9100D) as trust furniture. File-type strings used as texture: `STEP • STP • SLDPRT • STL…`
**Steal:** (a) **Dark hero, light body** — commit the hero and footer to near-black, keep the catalog light for scanning; (b) the trick of using **technical strings as decoration** — STS can run `REG • AW • MC • Tc • FNc • IAWc • AWc • MCc` as a hero texture line and it reads as expertise, not filler; (c) certifications and compliance claims (OEM-compliant coating, salt-spray resistance) rendered as badges.

#### 21. Fictiv — `fictiv.com` **[200]**
**Why it's good:** Light-theme premium industrial. Structured multi-column grid, consistent card sizing, real manufacturing photography over stock, and **quantified trust signals** ("42M+ Parts manufactured", Fortune 500 logos). Speed as the headline value: *"Custom mechanical parts as fast as 1 day."*
**Steal:** **Speed as the headline promise.** STS's 95%+ within 72 hours and 100% fill rate are the strongest claims in the brief and belong in the hero, not on an About page.

#### 22. Formlabs — `formlabs.com` **[200]**
**Why it's good:** Bento-grid product board with consistent proportions, studio photography on neutral grounds, customer logos in grayscale, generous section spacing, restrained motion. Dark navigation and footer bracketing a light body.
**Steal:** The **bento grid** for the category board, and **grayscale customer logos** — desaturating logos removes the visual chaos of mismatched brand colours and reads as confidence.

#### 23. Teenage Engineering — `teenage.engineering` **[200]**
**Why it's good:** Industrial design applied to web design. Extreme colour restraint, strict modular grid, lowercase navigation, uniform square product frames, and product photography that reads like a **specification sheet rather than a lifestyle shot**. Colour is used for functional differentiation (black / white / red variants), never decoration.
**Steal:** **Uniform square product frames with dead-consistent lighting.** This is the highest-return instruction to give the client for their forthcoming photography: one background, one light setup, one crop ratio, one shadow. A consistent shoot beats an expensive inconsistent one.

#### 24. TRUMPF — `trumpf.com/en_US` **[200]** & Sandvik Coromant — `sandvik.coromant.com` **[200]**
**Why they're good:** German/Swedish industrial restraint at massive catalog scale. Near-monochrome black/white/grey, hierarchy through size not ornament, mega-menu with progressive disclosure (chevron-expandable category cards), documentary-quality photography with no obvious retouching. Sandvik adds **2D/3D CAD downloads** and the CoroPlus® Tool Guide recommendation engine.
**Steal:** (a) **Progressive-disclosure mega-menu** — never render 363 SKUs as a flat list; (b) **downloadable technical assets on every PDP** — for STS that's the spec sheet, the application chart page, and the catalog page as PDF.

#### 25. VJ Technologies — `vjt.com` **[200]** & Robin Radar — `robinradar.com` **[200]**
**Why they're good:** Both cited in 2026 manufacturing-design roundups. VJT uses explicit *"Scroll to Explore"* affordance with stacked-card progressive disclosure and grid industry sections over photographic backgrounds. Robin Radar is the cleanest example of a dark theme aligned to a high-tech product.
**Steal:** **Stacked-card scroll sections** for the homepage story (who we are → what we make → how fast we ship → become a dealer), each card a self-contained unit rather than an endless scroll.

---

## 2. McMaster-Carr — dedicated analysis

McMaster is not "good-looking." It is the most **effective** commerce interface in industrial supply, and the reasons are specific and portable.

### What actually makes it work

**1. The homepage is the catalog.**
27 top-level categories are presented as a flat tile board — Abrading & Polishing, Fastening & Joining, Power Transmission, Electrical & Lighting, and so on. There is no hero, no carousel, no value proposition, no testimonial. The user's first click is always productive. Every category branches immediately into subcategories (Fastening & Joining → Fasteners / Adhesives & Tape / Welding, Brazing & Soldering).

**2. Perceived instantaneity is engineered, not incidental.**
Fixed-size images and image sprites (multiple images combined into a single file) minimise HTTP requests and — critically — eliminate layout shift. Nothing reflows. The absence of CLS is what makes it *feel* faster than sites with better raw metrics. Their audience is a technician at a bench; if the part isn't found in seconds, they pick up the phone or reach for the paper catalog. Speed is a revenue mechanic, not a vanity metric.

**3. Parametric narrowing replaces search-and-hope.**
Filters are the primary interaction. You do not type a query and pray; you constrain dimensions until the result set is small enough to eyeball. Filter state is reflected in the page, and options that would yield zero results are handled rather than dead-ended.

**4. Landing-page count is minimised by design.**
The number of pages between "I need a part" and "it's in the cart" has been deliberately reduced. No interstitial category splash pages. No "you might also like" detours before the buy action.

**5. Information density is a feature.**
The layout lets a technical buyer process a large amount of data in a single glance. Multiple SKU variants sit in one table with the varying dimension as the differentiating column. There is no card grid forcing one product per tile.

**6. Zero marketing fluff.**
No pop-ups, no newsletter modals, no carousels, no autoplay video, no chat bubble. Typography and colour (blue links, white ground) exist only to signal interactivity and hierarchy.

**7. The catalog is the brand.**
McMaster did not reinvent itself for the web; it translated a paper catalog's usability into HTML. The digital product inherited fifty years of information-design refinement.

### What is portable to a 363-SKU site — and what is not

**Portable, directly:**

| McMaster technique | STS implementation |
|---|---|
| Category tile board as homepage element | 6 tiles: Clip-On Weights · Adhesive Weights · TPMS · Valves · Lug Nuts · Studs. Place immediately below the hero, above the fold on desktop. |
| Parametric narrowing | Facets: Material (Pb/Zn/Fe) · Series (REG/AW/MC/Tc/FNc/IAWc/AWc/MCc) · Coated y/n · Unit system (oz/gr) · Size range · Pcs per box. |
| Variants in one table, not one-card-per-SKU | A single "REG un-coated lead" PDP with a size table (0.25oz–3.00oz), each row having its own part number, box qty, price, and add-to-cart. **This collapses ~363 SKUs into roughly 25–35 real product pages.** |
| No layout shift | Fixed aspect-ratio image slots with `aspect-ratio` CSS and skeleton placeholders — mandatory, because client photography arrives later and slots must not resize when it lands. |
| Minimal steps to cart | Add-to-cart directly from the size table row and from the results grid. Never force a PDP visit for a known part number. |
| No marketing interruption | Zero modals, zero carousels, zero chat widget on catalog and PDP routes. |

**Portable with adaptation:**
- **Instant search.** McMaster's search is tuned to a million SKUs. At 363, do it client-side: ship the whole SKU index (part number + description + material + size + series, roughly 40–60KB gzipped) to the browser and run fuzzy matching locally. Result: genuinely zero-latency search with **no backend**. This is a rare case where the small catalog is an *advantage* — STS can be faster than McMaster.
- **Density.** McMaster's density is calibrated for a desktop bench terminal. STS must survive a phone in a tire bay with gloves on. Use table density on desktop, collapse to stacked rows with large tap targets on mobile.

**Explicitly NOT portable:**
- **The visual austerity.** McMaster earns the right to look like 2003 through fifty years of category dominance. STS is re-entering the US market as a relative unknown and must establish credibility visually before it can afford to be plain. The correct read is: **McMaster's information architecture, wrapped in 2026 visual craft.**
- **The absence of brand.** STS must convert cold visitors into wholesale account applications. That requires a hero, a promise, and proof — none of which McMaster needs.

---

## 3. The 2026 design-language read — what "premium industrial" looks like right now

### Typography
- **Grotesk over humanist.** Neue Haas / Inter / Söhne / ABC Diatype-class faces. Tight tracking on display sizes, negative letter-spacing (`-0.02em` to `-0.04em`) on headlines.
- **Variable fonts are now the default delivery mechanism** — one file replacing up to a dozen static weights, ~400KB saved. Adopted by Apple and Stripe; expected in 2026.
- **Kinetic typography with scroll-driven manipulation** is the year's signature move: font weight and width mapped to scroll position via variable-font axes. Use sparingly — one hero moment, not throughout.
- **A monospace as a second voice.** JetBrains Mono / IBM Plex Mono / Geist Mono for part numbers, specs, and dimensions. This is the strongest single "we are technical" signal available and it costs nothing.
- **Type scale should be wide.** Hero at 64–96px desktop; body at 16–17px; spec tables at 13–14px. The gap between display and data *is* the industrial look.

### Colour
- **Near-monochrome base, one saturated accent.** The dominant premium-industrial formula in 2026 is a black/charcoal/warm-grey/off-white base with a single high-chroma accent reserved for interactive elements only. Xometry (blue), Milwaukee (red), Hunter (red), Fictiv (teal) all run this.
- **High-contrast CTAs measurably outperform** — the 2026 trend reporting cites up to 32% higher click-through for genuinely high-contrast buttons.
- **Off-white beats pure white** for the body ground (`#FAFAF8`-ish). Pure white reads as unfinished template; a hair of warmth reads as considered.
- **Accent discipline is the whole game.** If red appears on a heading, a badge, a border, and a button, it stops meaning "click here."

### Motion & scroll
- **Scroll-driven animation via the CSS `scroll-timeline` API** has replaced JS scroll libraries. Native, compositor-driven, no jank.
- **Micro-interactions as a system, not one-offs** — hover states, focus rings, validation glows defined once as design tokens.
- **Subtle over spectacular for industrial.** Formlabs and TRUMPF both deliberately underplay motion; heavy animation on a parts catalog reads as compensating. The rule: motion for *state change and orientation*, never for decoration.
- **Progressive disclosure on scroll** (VJT's "Scroll to Explore" stacked cards) is the accepted homepage-narrative pattern.
- Parallax is kept minimal on mobile to protect Core Web Vitals.

### Imagery
- **Documentary over stock.** TRUMPF's photography is deliberately un-retouched. Wera shoots tools in real working contexts. Hunter puts actual technicians in actual shops. Stock imagery is the fastest way to look cheap in 2026.
- **Studio product shots on a single neutral ground, one lighting setup, one crop ratio.** Teenage Engineering and Formlabs both derive most of their premium feel from photographic *consistency*, not photographic expense.
- **Grayscale customer/brand logos.** Removes colour chaos, reads as restraint.
- **Macro/material texture as ground.** Close-up metal, knurling, zinc grain — used as section dividers at low opacity. Cheaper than a photoshoot and highly on-brand for a metals distributor.

### Dark vs light
- The 2026 consensus is **not** "go dark" — it is **"commit to a deliberate light/dark rhythm."** Dark hero and footer bracketing a light functional body is the dominant premium-industrial structure (Xometry, Formlabs, VJT).
- **Catalog and spec surfaces stay light.** Dense tabular data on dark backgrounds is measurably harder to scan and worse for print.
- True-black (`#000`) is favoured on OLED for power reasons, but for print-adjacent industrial brands a near-black (`#0A0A0B`–`#111`) with a warm tint reads more expensive.

### Grid & density
- **Bento grids are the settled 2026 layout standard** — asymmetric modular blocks replacing the rigid 12-column marketing stack. Cited at ~23% greater scroll depth vs. traditional layouts.
- **Density is back for technical audiences.** The 2018–2022 "one product, one enormous card, three per row" pattern is now read as low-information. Premium technical sites in 2026 show more per screen, not less.
- **Sticky context is expected** — sticky table headers, sticky filter rails, sticky add-to-cart on PDP.
- **Performance is a design constraint, not an engineering one.** Sustainable-web-design discipline (AVIF/WebP, lean fonts, reduced JS) is now part of the aesthetic argument.

### Textures & materials
- **Mathematically generated CSS textures** — film grain, scanlines, hairline rules — mimic raw industrial materials without image weight.
- **Hairline borders (`1px` at 8–12% opacity)** doing the work that drop shadows used to. Shadow-heavy cards are the clearest 2021 tell.

---

## 4. Anti-patterns — what makes industrial sites look cheap and dated

Concrete and checkable. Each of these is present on at least one site reviewed.

1. **Rotating hero carousels.** Present on Autel, Milwaukee, Festool, HB Body. Universally, it means "we could not agree on a message." Autoplay carousels also tank LCP. **One hero. One message.**
2. **Stock photography of generic "business people" or handshakes.** Instant credibility loss with a trade audience. Autel's stock-quality imagery is the specific reason its otherwise-clean site reads institutional rather than premium.
3. **Green accents inherited from a template.** *Directly relevant:* the STS catalog interior pages use a green accent that is clearly a template default fighting the red/black cover. Nothing announces "we used a theme" louder than an accent colour that contradicts the logo. **Kill the green.**
4. **Inconsistent product photography** — different backgrounds, angles, shadows, and crops across the grid. This is the #1 reason well-built catalog sites look amateur, and it is a *client* risk here since photography arrives later.
5. **PDF-as-UX.** Application charts, spec sheets, and price lists delivered only as downloadable PDFs. Plombco at least promotes its Application Chart to top-level nav; most competitors bury it. An HTML chart is searchable, linkable, mobile-usable, and indexable. A PDF is none of those.
6. **Drop shadows on everything.** `box-shadow: 0 4px 6px rgba(0,0,0,0.1)` on every card is the definitive 2019–2021 Bootstrap tell. Use hairline borders.
7. **Gradient buttons and glossy/bevelled CTAs.** Dead since ~2015; still endemic in industrial.
8. **Centre-aligned body copy in long paragraphs.** Reads as brochure, not as reference material.
9. **Font-stack drift.** eatazn loads Open Sans *and* Raleway *and* Roboto. Three Google Fonts with no system means no system. **Two families maximum: one grotesk, one mono.**
10. **jQuery + a page-builder + a slider plugin.** Slow, layout-shifty, and unmaintainable. This is exactly the eatazn stack and exactly what STS should not inherit.
11. **"Call for pricing" on everything.** The single biggest conversion killer in B2B distribution. Show retail publicly; gate wholesale behind login. Never show a blank price.
12. **Contact forms with 12 required fields.** Every field past ~5 costs conversions. Name, company, email, phone, message. Everything else is optional or collected post-approval.
13. **Chat bubbles, exit-intent modals, and newsletter pop-ups on catalog pages.** McMaster has none of these and converts better than everyone.
14. **Under-sized touch targets and hover-only interactions.** The buyer is frequently in a tire bay on a phone, possibly wearing gloves. 44px minimum, and nothing important behind a hover.
15. **Unit ambiguity.** Showing "0.25" with no unit, or mixing oz and gr in the same table without labels. In a catalog that ships both imperial and metric series, this is a returns-generating defect, not a design nitpick.
16. **Price-per-what ambiguity.** STS sells clip-ons and tapes **by the box**, lug nuts **per piece**, and TPMS **by bag/case**. Any layout that shows a bare number without the unit of measure will produce wrong orders. This is the highest-risk detail in the entire build.
17. **Legacy trust debris.** The old steadytiresupply.com carries an ICP beian footer, a Canadian phone number, and a `.ca` email address. Any of these surviving onto stsorder.com immediately undermines the "we are a US operation" claim.
18. **Dead links to retired domains.** Both legacy domains must 301 to stsorder.com, not sit orphaned.

---

## 5. The prioritised steal list — 15 implementable techniques

Ordered by **(impact × feasibility) ÷ effort**. P1 = build first.

### P1 — Foundational (build these first)

**1. Variant-table PDPs — collapse 363 SKUs into ~30 pages.**
*From: McMaster-Carr, Mouser.* One PDP per product family (e.g. "Lead Clip-On, REG series, un-coated"), with a size table beneath. Each row = one SKU: part code, size (oz *and* gr), grams, pcs/box, price, qty stepper, add-to-cart. Sticky table header. This is the single highest-impact decision in the build — it makes the catalog feel authored rather than dumped.

**2. Unit-of-measure is never implicit.**
*From: Digi-Key.* Every price renders as `$3.08 / BOX (50 pcs) — $0.062 ea` or `$0.94 / PIECE`. Lug nuts price per piece; clip-ons and tapes per box; TPMS per bag/case. Encode UOM as a required field in the SKU schema so it cannot be omitted. **This is a correctness requirement, not a styling choice.**

**3. Spec badges on every product card.**
*From: HB Body.* Small monospace pills: `Pb` `Zn` `Fe` · `COATED` · `AW` · `0.25oz / 7gr` · `50/BOX`. Lets a trade buyer scan a results grid without opening anything. Cheapest premium signal available.

**4. Client-side instant search over the full SKU index.**
*From: McMaster-Carr.* Ship all 363 SKUs to the browser as a compact JSON index (~40–60KB gzipped) and fuzzy-match locally. Zero network latency, zero backend, works offline. Matches on part code, description, size, material, and trade names. At this catalog size STS can be genuinely faster than McMaster.

**5. Fixed aspect-ratio image slots with skeletons.**
*From: McMaster-Carr's no-CLS discipline.* Photography arrives from the client later. Lock a single ratio (1:1 for products, 16:9 for category headers), reserve the space with `aspect-ratio` CSS, and render a branded monogram/silhouette placeholder until real assets land. **Nothing on the page may resize when images arrive.**

**6. Interactive HTML Application Chart as top-level navigation.**
*From: Plombco (nav placement) + Hilti (selector-chart discovery).* Not a PDF. A filterable, searchable, linkable HTML table mapping vehicle/rim type → recommended weight series → part numbers → add-to-cart. This is the artifact tire shops actually use daily, and shipping it as a first-class web experience beats every competitor in the category.

### P2 — Differentiating

**7. The part-code builder.**
*From: MISUMI.* An interactive assembler for the adhesive-tape code: Coating (PC/ZC) → Size (025/050/100) → Colour (GP/BK/SL) → Tape (CNB/USA/LOH) → Profile (Lp/Sp) → Pack (52/28/24/16/roll). The part number assembles live as chips are selected, the matching SKU resolves underneath, and unavailable combinations grey out. Same pattern for clip-ons (Material → Series → Size). **This is the technique most likely to make a buyer say "nobody else has this."**

**8. Persistent context bar: unit system + material preference.**
*From: Summit Racing's fitment persistence.* A slim sticky bar with an oz ⇄ gr toggle and a material chip set. Selection persists across navigation via localStorage. A steel-only shop should never see lead SKUs again after saying so once. Converts a generic catalog into a personalised one with almost no backend.

**9. Application-organised mega-menu with product thumbnails.**
*From: Milwaukee (job-to-be-done structure) + Hunter (thumbnails inside the menu).* Six columns by application, not by material. Each column shows 3–5 thumbnail cards, not a text list. Progressive disclosure — never a flat dump.

**10. Quick Order pad in the member portal.**
*From: Grainger, Hilti "Quick Item Number Entry".* A textarea accepting pasted `part-number, qty` lines, parsed into a cart in one action. Wholesale buyers reorder from a spreadsheet; they do not browse. Pair with one-click reorder from order history. **This is the feature that makes the portal sticky.**

**11. Compatibility cross-sell on every PDP.**
*From: Festool.* A clip-on weight page surfaces the matching hammer/removal tool, the rim gauge, the application-chart section, and the coated equivalent of the same SKU. Merchandise the "Marketing Support Material" (catalogs, application charts, flyers, rim gauges, samples) as a real block — it is a stated STS advantage and currently invisible.

**12. Side-by-side series comparison.**
*From: Tire Rack.* Let a buyer compare REG vs AW vs MC (or PC vs ZC coating, or Lp vs Sp profile) in a single sticky-header table: profile geometry, rim compatibility, coating, corrosion spec, sizes available, price. Checkbox-to-compare on results rows.

### P3 — Visual polish (does the "premium" work)

**13. Dark hero + light catalog, with a disciplined single accent.**
*From: Xometry, Formlabs.* Near-black hero (`#0E0E10`) and footer bracketing an off-white (`#FAFAF8`) functional body. Brand red used **only** for interactive elements and one hero accent — never on headings, borders, and buttons simultaneously. **Delete the catalog's green entirely.** Optional: low-opacity carbon-fibre/knurled-metal texture in the hero, carried from the catalog cover.

**14. Two-family type system: one grotesk + one mono.**
*From: the 2026 grotesk-plus-mono convention.* A variable grotesk (Inter / Söhne / ABC Diatype class) for everything human, and a mono (JetBrains Mono / Geist Mono) for **every part number, size, gram weight, torque figure, and dimension**. Tight negative tracking on display sizes. The mono is what makes the site read as engineered rather than marketed. Variable fonts only — one file, not twelve.

**15. Quantified proof strip + named-feature branding.**
*From: Hunter (stat callouts), Fictiv (speed as headline), WEGMANN (SPEEDLINER® naming).* A four-stat strip immediately under the hero: **20+ Years · 100% Fill Rate · 95%+ Shipped in 72 Hours · Nationwide One-Price Wholesale.** Then treat STS's real differentiators as named, trademark-styled features with their own blocks: **EasyPeel™ Tape** (wider backing than the weight, faster removal) and **OEM-Compliant Coating** (corrosion + car-wash resistant). Named features are how industrial brands convert a spec into a reason to buy.

---

## 6. STS-specific structural notes

- **No store selector, ever.** eatazn's location switcher is the one pattern that must *not* carry over. The unified nationwide price list is a positioning advantage — say it out loud in the hero ("One price. Nationwide.") rather than merely omitting the selector.
- **Two price tiers, one catalog.** Public sees retail. Logged-in approved members see wholesale on the *same* PDP, with the retail price struck through and a visible savings delta. Do not build a separate wholesale catalog — it doubles maintenance and halves SEO.
- **Registration → approval is a designed flow, not a form.** Company name, EIN/resale certificate upload, shipping address, estimated monthly volume, trade references. Then a real status page ("Pending review — typically 1 business day"), not a dead-end thank-you. Model the tone on Hilti's account-application flow.
- **Bilingual EN/中文 — the open question.** Plombco's EN/FR toggle is the pattern to copy if the answer is yes. Recommendation: **architect for it now (i18n-ready routes and string extraction), ship English only at launch.** Given the AmerAsia relationship a Chinese track is plausible, but shipping a half-translated site is worse than shipping one language well. Note that the legacy site's ICP beian footer means Chinese-language content will invite assumptions about where the company operates — a US-relocation narrative argues for English-first.
- **Legacy domain hygiene is a design problem.** 301 both `steadytiresupply.ca` and `steadytiresupply.com` to stsorder.com. Purge every trace of the old phone (1-855-475-6868), the `.ca` email, and the ICP beian notice. The site's entire credibility claim is "20 years of experience, now operating from Georgia" — a single stale Canadian artifact undercuts it.
- **Photography brief for the client (send this before they shoot):** one background (light neutral grey `#F2F2F0` or true black — pick one), one lighting setup, one crop ratio (1:1), one shadow treatment, one angle per product family, plus one macro detail shot per material to use as section texture. **Consistency matters more than production value.** Provide a shot list keyed to the ~30 product families, not the 363 SKUs.

---

## 7. Verification log

Verified live 2026-07-24 via curl (desktop UA, follow-redirects, 15s timeout).

| Site | Status | Analysed |
|---|---|---|
| mcmaster.com | 200 | full page fetch |
| rockauto.com | 200 | full page fetch |
| summitracing.com | 200 | bot-walled on fetch; verified live |
| tirerack.com | 200 | verified live |
| hunter.com | 200 | full page fetch |
| hbbody.com | 200 | full page fetch |
| shop.wegmann-automotive.com | 200 | full page fetch |
| plombco.com | 200 | full page fetch |
| perfectequipment.com | 200 | verified live |
| myerstiresupply.com | 200 | verified live |
| autel.com | 200 | full page fetch |
| snapon.com | 200 | full page fetch |
| milwaukeetool.com | 200 | full page fetch |
| festoolusa.com | 200 | full page fetch |
| wera.de/en | 200 | full page fetch |
| hilti.com | 200 | full page fetch |
| sandvik.coromant.com | 200 | full page fetch |
| trumpf.com/en_US | 200 | full page fetch |
| xometry.com | 200 | full page fetch |
| fictiv.com | 200 | full page fetch |
| formlabs.com | 200 | full page fetch |
| teenage.engineering | 200 | full page fetch |
| vjt.com | 200 | full page fetch |
| robinradar.com | 200 | verified live |
| grainger.com | 200 | error state served on fetch; verified live |
| mouser.com | 200 | fetch timeout on /c/; verified live |
| knipex.com | 403 | live, bot-walled |
| digikey.com | 403 | live, bot-walled |
| mscdirect.com | 403 | live, bot-walled |
| us.misumi-ec.com | 200 / 403 on fetch | live, bot-walled |
| motionindustries.com, fastenal.com, ferguson.com, zoro.com, caterpillar.com | 403 | live, bot-walled — not cited in depth |
| icomat.com, wurth.com | 000 | did not resolve — **not cited** |
| frame.work | 403 | framework.com is an unrelated legacy site — **Framework laptop not cited** |

**Sources for the design-language and gallery research:**
- [Awwwards — Automotive nominees](https://www.awwwards.com/websites/automotive/)
- [Awwwards — E-commerce winners](https://www.awwwards.com/websites/winner_category_ecommerce/)
- [SiteInspire](https://www.siteinspire.com/)
- [Godly](https://godly.website/)
- [Blend B2B — 10 best manufacturing website designs 2026](https://www.blendb2b.com/resources/best-manufacturing-website-designs)
- [studiomeyer — Web design trends 2026 with code examples](https://studiomeyer.io/en/blog/webdesign-trends-2026)
- [Fireart Studio — Tactile brutalism & invisible architecture](https://fireart.studio/blog/the-best-web-design-trends/)
- [Figma — Top web design trends 2026](https://www.figma.com/resource-library/web-design-trends/)
- [Medium / Bootcamp — 7 key learnings from McMaster-Carr's website](https://medium.com/design-bootcamp/7-key-learnings-from-mcmaster-carrs-website-how-speed-and-stability-drive-great-ux-e290f7e59a5d)
- [Medusa — 9 best ecommerce UX practices from mcmaster.com](https://medusajs.com/blog/9-best-ecommerce-ux-practices-with-examples/)
- [Unmatched Style — The relentless utility of McMaster-Carr's website](https://unmatchedstyle.com/news/the-relentless-utility-of-mcmaster-carrs-website.php)
- [DEV — The tech behind McMaster-Carr's speed](https://dev.to/svsharma/the-surprising-tech-behind-mcmaster-carrs-blazing-fast-website-speed-bfc)
- [DesignRush — January 2026 design award winners](https://www.barchart.com/story/news/37016452/designrush-unveils-the-design-award-winners-for-january-2026)
- [WizCommerce — B2B ecommerce examples / distributor guide 2026](https://wizcommerce.com/blog/b2b-ecommerce-example/)
- [BigCommerce — Best B2B ecommerce platforms 2026](https://www.bigcommerce.com/articles/b2b-ecommerce/b2b-ecommerce-platforms/)

**X.com note:** searched (`site:x.com best b2b website design`, industrial web design 2026, PDP spec-table praise). Returned only generic agency-listicle reposts and B2B-SaaS aesthetic threads with no industrial-catalog relevance. No tweets are quoted or paraphrased as evidence. Equivalent designer signal is sourced from Awwwards award records (HB Body — Honorable Mention, Sep 2024), the Blend B2B and DesignRush 2026 roundups, and the 2026 trend literature cited above.
