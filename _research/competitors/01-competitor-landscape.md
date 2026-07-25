# STS Competitive Landscape — Wheel Weight / Tire Shop Supply Websites (US)

**Prepared for:** Steady Tire Supply (STS) — stsorder.com build
**Date of research:** 2026-07-24
**Method:** Live web search + direct page fetches + HTTP header fingerprinting of each competitor domain. Every factual claim below carries a source URL. Where a claim could **not** be verified it is explicitly marked `UNVERIFIED` — nothing here is invented.

---

## 0. TL;DR

The hypothesis in the brief is **CONFIRMED, with one important qualification.**

- **Confirmed:** the wheel-weight category itself is served by PDF-driven, search-less, price-less brochure sites. Not one manufacturer in the category (Perfect/Wegmann, Plombco, Cascade) offers an interactive way to find the right weight for a wheel. Their "application guides" are literally PDFs and printed wall charts.
- **Qualification:** the *distribution* layer is further along than the brief assumes. Tire Supply Network (Shopify), A2Z Tire Supplies (Shopify), TECH Tire Repair Supplies (WooCommerce) and Denco Distributing (Shopify) already sell wheel weights online with public pricing and real faceted filters. STS will not be "the only ecommerce site" — it must beat these on catalog depth and technical utility, not on the mere existence of a cart.
- **The genuinely open white space** is the intersection nobody occupies: *(a) a real filterable technical catalog for the weight line, (b) a fitment / cross-reference lookup for wheel weights (the pattern already normalised in the adjacent TPMS category — Dill, Bartec, Schrader all have free year/make/model lookups; zero wheel-weight vendors do), and (c) a single-price-list wholesale portal with a fast approval flow.* Section 7 details this.

---

## 1. Category 1 — Wheel weight MANUFACTURERS with direct sites

### 1.1 WEGMANN automotive USA / Perfect Equipment — **primary category incumbent**

| | |
|---|---|
| URL | https://www.wegmann-automotive.com/us/products/balancing-weights (corporate) · https://shop.wegmann-automotive.com/us/ (webshop) |
| Note | `perfectequipment.com/us/` now **301-redirects** to `shop.wegmann-automotive.com/us/Brand-World/Perfect-EQUIPMENT/` — verified by fetch. The standalone Perfect Equipment site is gone. |

- **Who they are.** Perfect Equipment Inc. formally renamed itself WEGMANN automotive USA Inc.; Wegmann acquired the Perfect Equipment brand in 2005. Source: https://www.newswire.com/news/perfect-equipment-inc-updates-operating-name-to-wegmann-automotive-usa-inc-52059
- **What they sell.** Clip-on (knock-on), adhesive, lead and non-lead balancing weights; TPMS; valves; tire chemicals; tools. US operations in Murfreesboro, TN. Source: https://shop.wegmann-automotive.com/us/
- **Product strategy note worth knowing:** their "MultiFit" line deliberately collapses the SKU count to **22 part numbers / 2 clip series** (Type 84U uncoated zinc for steel rims, Type 63 coated zinc for alloy) explicitly to reduce dealer inventory complexity. Source: https://www.tirereview.com/perfect-equipment-releases-new-clip-on-wheel-weight-line/ — *This is a direct commercial argument against STS's 363-SKU breadth, and STS's site must answer it (see §8).*
- **Pricing:** **not shown.** Fetched category pages (`/us/Our-Products/Wheel-Balance/`, `/us/Our-Products/Wheel-Balance/Clip-on-weights/`) display article numbers and packaging quantity but **no prices at all** — while still exposing a *price-range filter and min/max price sort*. That is a half-built shop: the filter UI implies prices that the page never renders.
- **Login / gate:** no visible login-for-price prompt, no B2B registration CTA on the fetched pages. So the price gate is not even explained to the visitor — worse than an honest gate.
- **IA / clicks to SKU:** Home → Our Products → Wheel Balance → Clip-on weights → Details = **4 clicks**. Product count on the clip-on page: 6. On the Wheel Balance category: 8.
- **Product page depth:** good on the fundamentals — article number (e.g. `IAW030`, `LH100`), packaging quantity ("25pcs"), coating, clip design, material, box type, country of origin, and prose application hints ("FN-Series … Japanese origin with alloy wheels, such as Nissan and Honda").
- **Filters:** Manufacturer, Brand, Color, Product, Type, Vehicle type, Format, Quantity, price slider. **Material (lead/zinc/steel) is NOT a filter** and **rim diameter is not a filter** — the two attributes a tire tech actually shops by.
- **Application guide:** a **PDF**: `2011-2024 OEM alloy wheel weight application guide` at https://www.perfectequipment.com/fileadmin/user_upload/Perfect_Equipment/Downloads/18027-2024-lrWEB.pdf (URL now 301s into the Wegmann shop). No interactive lookup found.
- **Steal:** article number + packaging quantity on the listing card, not buried on the detail page. Country-of-origin and coating stated per SKU.
- **Avoid:** a price filter with no prices; a category tree that hides material behind prose.

### 1.2 Plombco — **the purest example of the PDF-brochure model**

| | |
|---|---|
| URL | http://www.plombco.com/ |
| Stack | WordPress on Apache (verified via headers) |

- **What they sell.** The only manufacturer offering **Lead, Zinc, Steel and Plasteel®** clip-on weights, plus StickPro™ adhesive weights (steel/lead/zinc) for standard, low-profile, motorcycle and truck wheels; valves; TPMS service kits. Source: http://www.plombco.com/
- **Nav (verbatim):** Products → Passenger cars, Trucks, Valves · Application Chart · Documentation → Downloads, FAQ, Installation Instructions, Lead Legislation · Videos · About Us · News · Media · Careers · Contact Us.
- **Pricing:** none anywhere. Phone-first: 1-800-611-7074 / +1-450-371-8800.
- **Dealer login:** **none.** No where-to-buy locator found either.
- **Search / filters:** **none found on the fetched pages.** Navigation is hierarchical menus only.
- **Application chart:** the `/application-chart/` page was fetched and renders **no chart, no lookup, no download** — just nav, trade-magazine logos, a newsletter form and a phone number. The actual application data lives in printed collateral: application booklet **#44994** and wall chart **#45012**. Source: http://www.plombco.com/downloads/ and http://www.plombco.com/2017-application-guide/
- **Catalog:** a **4.8 MB PDF** last modified **2018-10-26**, served from a `/wp-content/uploads/2015/07/` path — verified by HTTP HEAD: http://www.plombco.com/plombco/wp-content/uploads/2015/07/2018-plombco-catalogue-EN-WEB.pdf
- **Avoid:** a menu item called "Application Chart" that leads to nothing. This is the single clearest evidence for the white-space thesis: the category leader's *fitment* page is empty.

### 1.3 Cascade Wheel Weights — **the successor to BADA**

| | |
|---|---|
| URL | https://cascadewheelweights.com/ |
| Stack | WordPress / **PHP 7.4.33** — end-of-life since Nov 2022 (verified via `x-powered-by` header) |

- **Provenance (verified quote-level):** BADA Inc. founded 1945; bought by Hennessy 1975; *"Hennessy made the difficult decision to close BADA in December of 2022"*; Cascade *"purchased BADA's machinery and technology from Hennessy in February, 2023"*, moving operations to Auburn, KY. Source: https://cascadewheelweights.com/about/
- **Products:** steel Tape-A-Weight (rolls and strips), steel clip-on weights, lead adhesive weights, plus a "Cascade Wheel Weight System" racking/storage product. Steel products made in Kentucky.
- **Nav:** Home · Products · About · Contact. That is the entire site.
- **Pricing:** **quote-only** — "Contact us today to learn more about our products and to request free samples."
- **Login / search / filters / part numbers / packaging qty / application charts:** **none of them.**
- **Strategic read:** BADA's exit removes a major US-manufactured competitor from the shelf and leaves a small, under-resourced successor. This is a supply-side opening for an importer with inventory depth — and Cascade's website is a floor, not a bar.

### 1.4 Hennessy Industries / BADA — **exited the category**

- Hennessy (COATS, AMMCO, BADA) **closed BADA in December 2022**. Sources: https://cascadewheelweights.com/about/ · https://www.ammcobrake.com/company/about-us
- The old BADA marketing site was `steelwheelweights.com`. Source: https://www.tirebusiness.com/article/20140515/NEWS/140519952/new-hennessy-bada-website-promotes-steel-wheel-weights
- **Treat as historical, not a live competitor.**

### 1.5 3M — `UNVERIFIED as a direct competitor`

3M-branded **wheel weight tape / adhesive weights** are resold by distributors (e.g. Denco lists "3M tape weights 7×15mm and 4×23mm" — https://www.dencodistributing.com/collections/wheel-weights). I could **not** verify a 3M direct-to-tire-shop wheel-weight storefront. 3M is best understood as an **input supplier** (the adhesive tape) whose brand name appears on competitors' listings — which is itself relevant: STS's own tape codes (`CNB` China Blue, `USA` US White, `LOH` Norton Blue) compete on the same "which tape?" axis and should be explained on-page.

### 1.6 Trax — **real brand, US direct presence unverified**

TRAX JH exists as a balance-weight brand with a patented **CAM-BACK™** clip design (https://www.traxjh.com/products · https://www.traxjh.com/product/zinc-weights-steel-wheels). Retail availability found was **UK** (tyre-equipment.co.uk, sold by the box of 50/100). `UNVERIFIED:` a US sales channel or US warehouse.

### 1.7 Zenises — **could not verify**

`UNVERIFIED.` No evidence found that Zenises manufactures or sells wheel weights in North America. Searches returned no Zenises wheel-weight product, catalog or US channel. **Do not carry this name forward into strategy documents without new evidence.**

---

## 2. Category 2 — Tire shop SUPPLY DISTRIBUTORS / wholesalers

These are STS's real competitive set: they are who a tire shop already buys weights from.

### 2.1 Myers Tire Supply — **the scale benchmark, on a legacy stack**

| | |
|---|---|
| Marketing site | https://www.myerstiresupply.com/ (Apache) |
| Shop | https://shop.myerstiresupply.com/ — **Microsoft-IIS/10.0 + ASP.NET**, proprietary "ERP2Web49" (verified via headers and URL paths, e.g. `/erp2web49/e2wLogin.aspx`) |

- **Scale claim (their own):** "30,000 products, with 8,000 ready to ship." Source: https://www.myerstiresupply.com/
- **Catalog IA — 11 top-level categories (verbatim):** Air Service · Air Tools, Sockets & Torque · Jacks & Lifting Accessories · Retreading · Shop Supplies · Tire Changing · Tire Repair · Tire Valves · TPMS · Vehicle Service · Wheel Balancing.
- **Site nav (verbatim):** Home · Solutions · Industries · Resources · About · Contact · Export Department · Shop.
- **Pricing gate:** **fully gated.** "Sign In" / "Register for an online account today!"
- **Approval flow — directly relevant to STS's member portal requirement:** self-registration exists at `/erp2web49/e2wNewUserRegistration.aspx`, but *"Within 2 business days you will receive an email with your temporary credentials."* They also **closed the Tuffy portal** and now tell customers to **phone 1.800.998.9897 to have an online account created.** Source: https://www.myerstiresupply.com/general/online-portal-information.html
- **Steal:** the 11-category taxonomy is the industry's mental model. STS's catalog should map onto vocabulary tire buyers already use (Wheel Balancing, Tire Valves, TPMS).
- **Avoid:** a 2-business-day, human-in-the-loop, temp-password approval. STS's approval flow is a chance to win on speed — same-day or instant-with-review is a differentiator against the biggest player in the category.

### 2.2 Tire Supply Network — **best-in-class ecommerce comp; the bar to beat**

| | |
|---|---|
| URL | https://tiresupplynetwork.com/ |
| Platform | **Shopify** (verified) |

*(Note: this domain rate-limits aggressively — repeated 429s on both WebFetch and curl. Data below came from successfully fetched collection pages.)*

- **Main nav (verbatim):** Tire Repair · Wheel Balancing · Valves & Tools · Shop Equipment · Shop Tools · Shop Supplies · Retread · OTR · Sale.
- **Pricing:** **public**, with financing offered on high-ticket items.
- **Facets on the Plombco collection (21 products)** — https://tiresupplynetwork.com/collections/plombco:
  - **Product Type** (15 options: AW Style, CTZ Style, EN Style, …)
  - **Item Material** (Steel, Zinc)
  - **Brand**
  - **Color** (9 options)
  - **Shipping** (2 Day Shipping)
  - **Segment Weights** (1/4 oz, 1/2 oz, 1 oz)
- **Product depth:** 12–14 images per SKU carousels, bulk-discount tiers, star ratings, variant options.
- **Free shipping over $50.** Source: https://tiresupplynetwork.com/
- **Steal — this is the most important single finding for the build:** *"Segment Weights", "Item Material" and "Product Type" (= clip series) are exactly the three facets STS's 363-SKU catalog needs.* They have empirically arrived at the right facet set for this product line. STS should ship the same three facets plus **coated / un-coated** and **imperial / metric**, which TSN lacks.
- **Steal:** per-SKU bulk-discount tiers displayed on the product page — this is how you make one nationwide price list feel like volume pricing without building customer tiers.

### 2.3 American Tire Distributors (ATD)

| | |
|---|---|
| Public site | https://www.atd.com/ |
| Portal | https://atdonline.com/login |

- Nation's largest independent tire distributor; 115+ distribution centers; ~80,000 customers. Source: https://en.wikipedia.org/wiki/American_Tire_Distributors
- **Public site shows brands only** (Consumer Brands, Commercial Brands, Wheels and Rims Brands) — **no pricing, no SKUs.** "Become A Dealer" CTA leads to a registration portal.
- **ATDOnline** (behind login) provides pricing, ordering, product comparison, saved quotes, order tracking, rebates and delivery windows, 24/7. Source: https://d203uqedzwdsmh.cloudfront.net/en/service-offering
- **Relevance to STS:** ATD is tire-led; their supplies business is an attach, not a focus. The public site is a brochure. **Their model — total gate, zero public catalog — is the one the brief explicitly rejects (STS needs a public retail-priced catalog + guest checkout).** Good confirmation that STS's hybrid model is genuinely differentiated in this space.

### 2.4 K&M Tire

- Family-owned regional distributor, Delphos OH, **40 distribution centers**, 50+ tire brands, **wholesale only — does not sell direct to consumers online.** Source: https://www.kmtire.com/
- Dealer portal **Weblink 2.0** at https://weblink2.kmtire.com/ — real-time inventory, online tire guide, specs and warranty info, quoting system, online bill pay for charge accounts.
- **Steal:** *online bill pay for charge accounts* inside the portal. STS's brief calls for "invoices, payment methods, credit terms" — K&M shows the minimum viable version of that.

### 2.5 Rubber Inc.

| | |
|---|---|
| URL | https://rubber-inc.com/ |
| Platform | **EnterpriStore** (per footer) |

- Family-owned since **1939**; five warehouses (IL, MA, MO, NC, WI); segments served: Passenger/Retail, Commercial Truck/Fleet, Tire Retreaders, Tire Wholesalers.
- **Nav (verbatim):** Balancing · Equipment · Retreading · Shop Supplies · Shop Tools · Tire Repair · Tire Service · Valves — each with 5–15 subcategories.
- **Pricing: public, no login required.** Product listings show SKU, description, specs and price — e.g. "Import TR600HP High Pressure Tubeless Snap-In" with effective length 1.27" and an 80 psi rating.
- They carry **Dill Air Controls TPMS valves and kits** with deep-linked, parameterised category URLs (e.g. `/tpms/-tpms-valves-kits/dill-air-controls/tpms-valve/c33_34/m84/-cm/?81=1804`) — i.e. **filter-by-brand-within-category exists**, but the URLs are machine-hostile and un-shareable.
- **Steal:** specs on the listing card (effective length, pressure rating) — STS should do the same for TR-series valves.
- **Avoid:** unreadable faceted URLs. STS should use clean, SEO-legible facet paths (`/wheel-weights/clip-on/zinc/coated/`), which is also a basic-SEO requirement in the brief.

### 2.6 Your Tire Shop Supply — **exhibit A for the "dated site" thesis**

| | |
|---|---|
| URL | https://yourtireshopsupply.com/ |
| Platform | *"Powered by Store Machine © 2003-2010"* (per footer) |

- Sells the full tire-shop range including **Wheel Weights (Steel/Zinc)**, TPMS, Valve Hardware, Wheel Balancing Compounds, Retreading, Lifting Equipment, Chemicals, Alignment, Fluid Exchange.
- **Pricing public** ($0.53–$8.15 examples). Standard consumer account signup; no wholesale gate observed.
- **Search:** an "Advanced Search" link. Browsing is dominated by a **"Shop by Manufacturer" list of 100+ brands** — brand-first, not attribute-first. That is the wrong primary axis for a technician who knows the size but not the brand.
- **They serve 12-year-old vendor PDFs as product literature:** `Perfect-Steel-FNL-PGS.pdf`, HTTP `Last-Modified: Thu, 29 May 2014` (verified via HEAD): https://www.yourtireshopsupply.com/pdffiles/Perfect-Steel-FNL-PGS.pdf
- **Avoid:** everything about the information architecture. But note they *do* have public pricing and a working cart — a bad site that transacts still beats a beautiful brochure.

### 2.7 TECH Tire Repair Supplies

| | |
|---|---|
| URL | https://products.techtirerepairs.com/ |
| Platform | **WordPress / WooCommerce** |

- Product category example fetched: **Adhesive Wheel Weights** — https://products.techtirerepairs.com/product-category/wheel-and-tire-supplies/wheel-balancing/adhesive-wheel-weight/
- **Pricing public** ($45.60, $54.40 examples). Real cart, "My Account".
- **Listing shows part number (e.g. `P200576FE`), weight increment (1/4 oz) and box quantity ("Box of 48 Strips")** — the three attributes that matter for a tape weight.
- **Steal:** *"Box of 48 Strips"* in the product title itself. STS sells by the box (25/50 pcs) and by strip count (52/28/24/16) and roll (300/715 pc) — putting the pack format in the title, not just a spec table, removes the #1 source of wholesale ordering error.

### 2.8 Ken-Tool

| | |
|---|---|
| URL | https://www.kentool.com/ |

- 100 years, Akron OH; tire service tools (not weights). Categories include **TPMS & Valve Products**, Wheel Products, Tire Irons, Torque products, Inflation Cages, etc.
- **Pricing not public**; a **Credit Application** in the Resource Library signals B2B/net-terms onboarding. Cart UI is present ("$0.00 0 items") but pricing isn't exposed.
- Full product catalog is a **downloadable PDF**, alongside manuals, MSDS and videos.
- **Steal:** the "Credit Application" as a first-class site object. STS's brief requires credit terms; making the application a visible, linkable page (not an email request) shortens the wholesale onboarding funnel.

### 2.9 Denco Distributing — **closest SKU-for-SKU match to the STS weight line**

| | |
|---|---|
| URL | https://www.dencodistributing.com/collections/wheel-weights |
| Platform | **Shopify** |

- Their wheel-weight collection carries **exactly STS's series vocabulary**: P-Series, MCS Coated, FN Series, AW Series, T-Series, LH Series; 0.25–3.00 oz **and** 5–60 gram ranges; steel/black tape weights in 1/4, 1/2, 1 oz; **bulk rolls (1/4 oz, 715 pieces)**; cold-weather tape formulations; 3M tape weights; a wheel weight chisel.
- **Pricing public**, $7.16–$90.47.
- **Filters:** brand, product type. **Search:** yes. **Product pages:** part numbers, packaging quantities, weight specs, availability.
- **Critical observation:** at time of fetch, **all 15 items showed "Sold out."** A direct competitor with STS's exact SKU vocabulary is out of stock across the board.
- **Implication:** the `715 pc roll` and `5–60 gr` metric ranges in STS's price list are not exotic — they are table stakes that a rival is currently failing to supply. **In-stock, ships-in-72-hours is a live wedge right now.**

### 2.10 Industrial / MRO distributors carrying wheel weights (secondary threat)

- **Würth USA** — https://www.wurthusa.com/Tire-Wheel-and-Brake-Supplies/Wheel-Weights/c/2209 *(returned HTTP 403 to automated fetch; existence of the category page verified via search index — page contents `UNVERIFIED`)*
- **Kimball Midwest** — https://www.kimballmidwest.com/All-Products/Fleet-Vehicle/Tire-Wheel/Wheel-Weights — clip-on lead, zinc or poly-coated steel for passenger, light truck and HD fleet; adhesive strips low-profile or standard.
- **Imperial Supplies** — https://www.imperialsupplies.com/browse/wheel-tire
- **Ranger / BendPak** — https://www.bendpak.com/wheel-service/wheel-weights/ — steel weights bundled with wheel-service equipment.
- **Read:** these players win on *breadth + one-invoice convenience*, not on wheel-weight expertise. STS cannot beat them on breadth; it can beat them decisively on depth (363 SKUs vs a handful) and on technical content.

### 2.11 Marketplace channel — Amazon (do not ignore)

**CKAuto** is an Amazon-native brand selling the *identical* product vocabulary to STS — including STS's own differentiator language:
- "MC-Series Coated 1/4oz Lead Clip on Wheel Weights, **25Pcs/Box**" — https://www.amazon.com/CKAuto-Coated-0-25oz-Wheel-Weights/dp/B082TTNTFW
- "1oz Steel Adhesive Stick-On Wheel Weights, Gray Coated, 72 oz Box | **EasyPeel Tape**, Strong Adhesive, Corrosion Resistant … **U.S. OEM Quality**, 72 Segments" — https://www.amazon.com/CKAuto-Adhesive-Stick-Weights-Coated/dp/B072JXSN9P
- Ultra-slim low-profile black adhesive, 60 oz/box, 120 pcs — https://www.amazon.com/CK-Auto-Profile-Adhesive-Weights/dp/B07K2R8K2W
- Own site: https://theckauto.com/ *(a second domain, `ckautotools.com`, appears in search results but **failed DNS resolution** at fetch time — `ENOTFOUND`)*

**This is the sharpest competitive warning in the report.** "EasyPeel tape" and "OEM quality coating" — two of the five advantages in STS's own catalog — are already being used verbatim as Amazon bullet points by a low-price import brand. **STS cannot differentiate on those claims alone.** Differentiation has to come from catalog completeness, technical data, fill rate and wholesale terms.

---

## 3. Category 3 — TPMS specialist sellers

This category matters disproportionately: **TPMS is where the industry's UX norms are set**, and those norms are exactly what the wheel-weight category lacks.

### 3.1 Dill Air Control Products — **free public year/make/model lookup**

| | |
|---|---|
| URL | https://www.dillvalves.com/ · Lookup: https://www.dillvalves.com/tpms-lookup/ |
| Stack | Apache / **PHP 7.4.33** — EOL (verified via header) |

- Founded 1909, Oxford NC; designs, manufactures, warehouses and ships in-house.
- **Categories (verbatim):** New Products · Tire Valve Hardware · Automotive TPMS · Commercial TPMS · Tools & Gauges · Aircraft · Industrial Tank · OTR.
- **The lookup is the crown jewel and it is free and un-gated.** Three dropdowns (Make / Year / Model) return:
  - OE sensor photo with a colour legend — *"Green – FCC ID, Blue – Sensor ID, Red – Sensor P/N"*
  - **Installation torque in inch-pounds**
  - Valve stem replacement options
  - Dill Kit / REDI-Sensor / Dill 5000-Series equivalents (**i.e. cross-reference between competing sensor families**)
  - **Whether a relearn is required, and the relearn procedure**
  - Service kit visuals
- **The catalog, by contrast, is PDF-driven:** "2026 Master Catalog", "OTR Catalog", and a stale pointer to "Dill's 2022 Product Catalog PDF". No prices, no login, no per-SKU web pages. Source: https://www.dillvalves.com/product-catalog/
- **This is the exact split STS should exploit:** Dill proves the industry will build a great *fitment tool* and then bolt it onto a PDF catalog. Nobody has built the tool **and** the transactable catalog together.

### 3.2 Schrader / Sensata

- Schrader TPMS Solutions is the automotive aftermarket brand of **Sensata Technologies**. Source: https://www.schradertpms.com/en
- Product families: **EZ-sensor®** (programmable, multi-protocol) and **OE Replacement (OER) "direct-fit"** sensors matched by make/model/year. Sources: https://www.schradertpms.com/en/our-products/schrader-oe-replacement-tpms-sensors · https://www.schradertpms.com/en
- Separate catalog application at https://catalogue.schradertpms.com/ — fetch returned only a **region/language gate** ("Please Select Your Region/Language": Americas / Europe / Middle East) before any catalog content. `Search mechanics, returned fields, and any login requirement: UNVERIFIED` — the interstitial blocked automated inspection.
- **Avoid:** a region-selection interstitial in front of the catalog. It is a full extra click and it breaks deep links and SEO. STS is single-market (US, nationwide, one price list) — never build a selector. *(This is also the exact anti-pattern the brief already flags via eatazn's 6-location store selector.)*
- Sensata corporate product page https://www.sensata.com/products/tire-pressure-monitoring-sensors returned **HTTP 403** to automated fetch — contents `UNVERIFIED`.

### 3.3 Autel (US)

| | |
|---|---|
| URL | https://autel.us/ (`autel.com/us/` 301s here) |

- TPMS tools (ITS600 Pro, ITS600, TS900, TS508WF/TS508, TBE200), **MX-Sensor** programmable sensors incl. BLE and 1-Sensor rubber/aluminium variants, adjustable-angle sensors, valve stems, heavy-duty/fleet TPMS, and combined diagnostics (MS906 PRO2-TS).
- **Pricing: not displayed** — dealer-based model.
- **"Authorized Dealers" section** plus a tool-registration system at `pro.autel.com`; a dedicated B2B distributor storefront was **not** evident.
- **Vehicle Coverage** page exists at `/vehicle-coverage/`. `Functional depth of that tool: UNVERIFIED.`

### 3.4 31 Incorporated (X-tra Seal)

| | |
|---|---|
| URL | https://31inc.com/ (nginx; WordPress theme path `wp-content/themes/31inc/`, likely WooCommerce) |

- **10 categories (verbatim):** Abrasives · Air Tools & Supplies · Equipment Parts & Supplies · Tire / Wheel Service Tools & Accessories · Tire Repair Tools & Accessories · TPMS · Valve Hardware & Accessories · Wheel Balancing Solutions · XtraSeal Retail - DIY · XtraSeal Tire Repair Materials & Chemicals.
- **Log In / Create Account present; no pricing visible on the public homepage** → pricing is gated.
- Separate property **https://tpmsnetwork.com/** for TPMS.
- Product claim: Smart Sensor is a **two-sensor solution (315 MHz / 433.92 MHz) with 95% vehicle coverage**. Source: https://www.tirereview.com/31-inc-releases-new-tpms-sensor/
- **Note for STS:** STS's own TPMS line is TPMS-1..TPMS-22 (315/433 MHz). The competitive frame in TPMS has moved to *"how few SKUs cover how much of the parc"* — 95% (31 Inc), 98% (Bartec RITE-SENSOR). **STS's 22-SKU direct-fit range must state its coverage percentage or it will look like inventory burden next to a 1-SKU programmable.**

### 3.5 Bartec USA

- **Free, public Make/Model/Year lookup** at https://www.bartecusa.com/mmy — select Manufacturer, Model, Year, Qualifier to identify original TPMS sensors **and aftermarket programmable options**. Source also: https://www.bartecusa.com/tpms-sensors
- **RITE-SENSOR®**: single SKU, multi-frequency programmable, **98% vehicle coverage**. Sources: https://www.ritesensor.com/ · https://www.bartecautoid.com/rite-sensor.html
- `Whether the MMY tool returns torque specs and relearn procedures: UNVERIFIED` (not stated on the fetched page).

### 3.6 ATEQ TPMS

- https://www.ateq-tpms.com/en-us/home/all-products/ — TPMS workshop tools for activating, diagnosing and programming sensors. Tool ecosystem cited widely as VT67 / VT57 / VT56 / VT47.

### 3.7 REDI-Sensor (Continental)

- https://www.redi-sensor.com/ — multi-application OE-validated sensors; TSBs published as PDFs (e.g. https://www.redi-sensor.com/wp-content/uploads/2024/02/REDI-Sensor_TSB-2023-1129A.Steps_v4.pdf). Programmable by Bartec Tech400PRO/450PRO and ATEQ VT-series tools.

### 3.8 TPMS.com — **the transactional TPMS comp**

| | |
|---|---|
| URL | https://www.tpms.com/ |
| Platform | **Volusion** (legacy) |

- Orange County, CA. OEM and OE-equivalent sensors, valve stems, service kits, retrofit systems, tools. Claims coverage of **60+ vehicle manufacturers, model years 1997–2027**, plus HD truck and RV.
- **Pricing public.** Advertises a "Wholesale TPMS Program" alongside retail — `exact gate mechanics UNVERIFIED`.
- **IA (verbatim categories):** TPMS by Vehicle Make · TPMS Retro-Fit Systems · TPMS Service Kits · TPMS Tools · TPMS Technical Resources.
- **Steal:** *"TPMS by Vehicle Make"* as a top-level nav item, with year-make-model landing pages (`2024 BMW TPMS`). That is a real SEO asset — every make/year combination is a rankable page. STS can do the same for **weights by rim type** and **valves by TR-number**.
- **Avoid:** Volusion. It is a legacy platform and the site shows it.

---

## 4. Category 4 — Asian-import wheel-weight competitors selling into North America

**These are STS's true peer group** — same origin story, same product line, same wholesale model.

### 4.1 Ningbo Fortune Auto Parts — **the closest analogue to STS that exists**

| | |
|---|---|
| URLs | https://www.fortunewheelparts.com/ · https://www.fycautoparts.com/ · https://fycautoparts.en.made-in-china.com/ |

- Founded **1996**; **"Fortune has set warehouses and offices in North America in 2014."** Source: https://www.fortunewheelparts.com/about-us/
- **Product line is a near-exact overlay of STS's:** adhesive wheel weights (lead/steel/zinc), clip-on wheel weights, **tire valves** (rubber, metal, TPMS kits, caps, cores, extensions), **tire studs + stud guns**, **lug nuts/bolts** (acorn, bulge acorn, dualie, open-end), repair tools, garage equipment, wheel accessories.
- **Pricing: inquiry-only** — *"For inquiries about our products or pricelist, please leave your email."* **No cart, no login, no search, no filters.**
- Product pages show model numbers (e.g. `FSF08-1`, `TR416 Series`) and images; **specs and packaging are not surfaced in the navigation**.
- Site is clean and professional with 50+ language options and CDN-backed imagery.
- **Strategic read:** STS's US warehouse in Peachtree City, GA + a transactable US-priced catalog is a *decisive* structural advantage over this model. Fortune has NA warehousing but is still running a brochure-and-email business. **The gap STS should attack: a US buyer can put Fortune-class product in a cart at a published price and have it ship in 72 hours.**

### 4.2 Hebei Longrun Automotive

| | |
|---|---|
| URL | http://www.longrunautomotive.com/ |

- Established 2015; 2,700+ m²; steel adhesive weights (zinc-plated, black-coated, grey-coated), trapezoidal adhesive weights **with 3M tape**, perforated/"smart tape" weights, clip-ons; 5 g / 10 g / ¼ oz / ½ oz grades.
- Claims **"90% of the products are sold to Europe and America market"** and support for 90+ companies in Europe, USA and Canada.
- **Inquiry-only pricing; no ecommerce checkout. Minimum ~24 tons per container for OEM production.**
- Has a factory-tour section, blog/resources, downloads, 40+ language support.
- **Read:** container-load MOQ. This player competes for *importers*, not for tire shops. STS's break-bulk, box-level US fulfilment is precisely the value it adds over this tier.

### 4.3 GUDE Corp (partner of Toho Kogyo, Japan)

| | |
|---|---|
| URL | https://gudecorp.com/ |

- Positions as **"the partner company of Toho Kogyo, the third leading wheel weight manufacturer in the world"**, manufacturing in Japan, acting as the **North American division for distribution**, "looking to expand high quality wheel weights to the United States and neighboring countries."
- Wholesale **case and pallet quantities** of clip-on and adhesive weights for warehouse distributors; ISO 9001; lead-free lines. Their stated clip series — **AW, P, MC, IAW, FN, T** — overlap STS's REG/AW/MC/FN/IAW series almost exactly. Source: https://gudecorp.com/feeds/category/wheel-balancing-weights-suppliers
- **No pricing, no catalog links, no cart, no dealer login, no nav structure or search found on the fetched page.**
- **Read:** a Japanese-quality competitor with the same series vocabulary and no digital presence to speak of. Directly beatable on website.

### 4.4 CKAuto — see §2.11. Amazon-first, low-price, uses STS's own claim language.

### 4.5 Long tail

ThomasNet lists **261 wheel-balancing-weight suppliers in the USA and Canada** — https://www.thomasnet.com/suppliers/usa/wheel-balancing-weights-93201200. The category is fragmented; there is no digital gatekeeper.

---

## 5. Cross-cutting scorecard

| Competitor | Type | Public price? | Login gate | Real facet filters | Fitment / X-ref lookup | Platform | Site currency |
|---|---|---|---|---|---|---|---|
| Wegmann / Perfect Equipment | Mfr | ✗ (price *filter* w/ no prices) | ✗ (no gate explained) | Partial (no material, no rim dia.) | ✗ (PDF guide) | Custom shop | Current |
| Plombco | Mfr | ✗ | ✗ | ✗ | ✗ (**empty** App-Chart page; PDF + printed wall chart) | WordPress | 2018 catalog PDF |
| Cascade (ex-BADA) | Mfr | ✗ quote-only | ✗ | ✗ | ✗ | WordPress, **PHP 7.4 EOL** | 2023 |
| Myers Tire Supply | Distr | ✗ gated | ✓ **2-business-day approval** | Unknown | ✗ | **IIS 10 / ASP.NET ERP2Web** | Legacy |
| Tire Supply Network | Distr | ✓ | ✗ | ✓✓ (type, material, brand, colour, **segment weight**) | ✗ | **Shopify** | Current |
| ATD | Distr | ✗ gated | ✓ ATDOnline | n/a public | ✗ | Portal | Current |
| K&M Tire | Distr | ✗ gated | ✓ Weblink 2.0 (+ bill pay) | n/a public | ✗ | Portal | Current |
| Rubber Inc. | Distr | ✓ | ✗ | Partial (ugly URLs) | ✗ | EnterpriStore | Dated |
| Your Tire Shop Supply | Distr | ✓ | ✗ | ✗ (brand-first) | ✗ | **"Store Machine © 2003-2010"** | **2014 PDFs** |
| TECH Tire Repair | Mfr/Distr | ✓ | ✓ (My Account) | Category-only | ✗ | WooCommerce | Current |
| Ken-Tool | Mfr | ✗ | Credit application | ✗ | ✗ | Cart present, price hidden | Dated |
| Denco Distributing | Distr | ✓ (**all sold out**) | ✗ | Partial (brand, type) | ✗ | Shopify | Current |
| A2Z Tire Supplies | Distr | ✓ | ✗ | ✓ | ✗ | Shopify | Current |
| Omni Tools & Supplies | Distr | ✓ w/ *"create free account to view pricing"* | ✓ soft gate | ✗ | ✗ | Zoho Commerce | Current |
| Dill Air Controls | Mfr | ✗ | ✗ | ✗ | **✓✓ free Y/M/M + torque + relearn + kit x-ref** | Apache, **PHP 7.4 EOL** | 2022/2026 PDFs |
| Bartec USA | TPMS | ✗ | ✗ | ✗ | **✓ free MMY** | — | Current |
| Schrader / Sensata | TPMS | ✗ | Region interstitial | Unknown | ✓ (catalog app) | Custom | Current |
| Autel US | TPMS | ✗ | Authorized dealers | ✗ | ✓ vehicle-coverage page | Custom | Current |
| 31 Inc / X-tra Seal | TPMS/Distr | ✗ gated | ✓ | ✗ | ✗ | WordPress | Current |
| TPMS.com | TPMS | ✓ | Wholesale program | ✓ by make/year | ✓ YMM nav | **Volusion** | Dated platform |
| Ningbo Fortune | Import mfr | ✗ inquiry | ✗ | ✗ | ✗ | Custom | Current |
| Longrun | Import mfr | ✗ inquiry | ✗ | ✗ | ✗ | Custom | Current |
| GUDE / Toho Kogyo | Import mfr | ✗ | ✗ | ✗ | ✗ | Minimal | Thin |
| CKAuto | Import brand | ✓ (Amazon) | n/a | Amazon's | ✗ | Amazon + own domain | Current |

---

## 6. What to steal / what to avoid

### Steal

1. **Tire Supply Network's facet set.** Product Type (clip series) · Item Material · Segment Weight · Colour · Brand. Empirically validated on a live wheel-weight catalog. STS adds: **coated vs un-coated**, **imperial vs metric**, **box vs roll vs piece**. — https://tiresupplynetwork.com/collections/plombco
2. **Dill's free, un-gated fitment tool.** Three dropdowns → part number + **torque spec** + **relearn required Y/N** + **cross-reference to competing kits**. STS already owns the underlying data (Schrader kit / Dill kit reference part numbers, T-10 screw torque 12.5 in-lbs / 1.4 Nm). Publishing it as a tool rather than burying it in a PDF is the single highest-leverage build decision. — https://www.dillvalves.com/tpms-lookup/
3. **TPMS.com's "by Vehicle Make" top-level nav** and per-make/per-year landing pages — a rankable-page factory. — https://www.tpms.com/
4. **TECH Tire's pack format in the product title** ("Box of 48 Strips"). Removes the #1 wholesale ordering error for a by-the-box catalog. — https://products.techtirerepairs.com/product-category/wheel-and-tire-supplies/wheel-balancing/adhesive-wheel-weight/
5. **Wegmann's listing card discipline:** article number + packaging quantity + coating + origin visible before the click. — https://shop.wegmann-automotive.com/us/Our-Products/Wheel-Balance/Clip-on-weights/
6. **Rubber Inc.'s spec-on-card for valves** (effective length, psi rating) — apply to TR412/413/414/418/423/425/571-574. — https://rubber-inc.com/
7. **K&M's online bill pay inside the portal** and **Ken-Tool's linkable Credit Application** — the two concrete, shippable pieces of "credit terms" in the STS brief. — https://weblink2.kmtire.com/ · https://www.kentool.com/
8. **Myers' 11-category taxonomy** as the vocabulary check: buyers navigate by *Wheel Balancing / Tire Valves / TPMS*, not by material science. — https://www.myerstiresupply.com/
9. **Tire Supply Network's per-SKU bulk-discount tiers** — lets STS express volume pricing on a single nationwide list without building customer tiers (which the brief forbids).

### Avoid

1. **Plombco's empty "Application Chart" page** — a nav promise the site does not keep. http://www.plombco.com/application-chart/
2. **Wegmann's price-range filter with no prices.** Either show a price or explain the gate; never both-and-neither.
3. **Schrader's region/language interstitial** before the catalog. STS is one market, one price list — no selector of any kind, which is also the explicit eatazn divergence in the brief. https://catalogue.schradertpms.com/
4. **Your Tire Shop Supply's brand-first browse** and 2014-vintage vendor PDFs standing in for product content.
5. **Rubber Inc.'s machine-generated facet URLs** (`/c33_34/m84/-cm/?81=1804`) — unshareable and SEO-dead.
6. **Myers' 2-business-day, phone-to-create, temp-password onboarding.** Approval is required by the brief; a two-day human bottleneck is not.
7. **ATD's total gate** — no public catalog at all. The brief explicitly requires a public retail-priced catalog with guest checkout; ATD is the counter-example, not the model.
8. **Denco's all-sold-out shelf.** Publish real stock state. STS's "100% fill rate / 95%+ shipped within 72 hours" claim is worthless if the site can't show availability.
9. **Legacy platforms:** Volusion (tpms.com), Store Machine (yourtireshopsupply), IIS/ASP.NET ERP2Web (Myers), PHP 7.4 EOL (Dill, Cascade). Note that even *good* competitors are stuck on stacks that make iteration expensive — a modern stack is a durable, not a one-time, advantage.

---

## 7. The white space — hypothesis tested

> **Hypothesis:** "Most competitors in this space have dated, catalog-PDF-driven sites with weak search; a fast, genuinely well-designed technical catalog with real filtering and a cross-reference lookup would be a category-leading site."

### VERDICT: **Confirmed on the manufacturer/technical axis. Partially refuted on the pure-ecommerce axis. Net — the white space is real but narrower and more specific than stated.**

**Evidence FOR (the dated-PDF claim holds at the manufacturer layer):**

- Plombco — category's broadest material range (lead/zinc/steel/Plasteel) — has **no search, no filters, no prices, no login**, an **empty** Application Chart page, and a **2018** catalog PDF served from a 2015 upload path. Its authoritative fitment data ships as **printed booklet #44994 and wall chart #45012**.
- Wegmann/Perfect — the largest player — shows **zero prices** while rendering a price filter, and its OEM alloy application guide is a **PDF**.
- Cascade, the successor to a 78-year-old US manufacturer, runs a **4-page WordPress site on EOL PHP 7.4** with quote-only pricing and no part numbers at all.
- Dill and Ken-Tool both route the catalog to **PDF downloads**.
- Your Tire Shop Supply serves a **2014** vendor PDF (verified `Last-Modified`) as its Perfect Steel product literature.
- **Not one wheel-weight vendor found — manufacturer or distributor — offers an interactive way to determine the correct weight/clip for a given wheel.** Zero. This is the finding.

**Evidence AGAINST (the "weak ecommerce" half is out of date):**

- **Tire Supply Network** runs Shopify with public pricing, bulk-discount tiers, financing, and **genuine facets including "Segment Weights" and "Item Material"** on wheel weights.
- **A2Z Tire Supplies** (Pomona, CA) runs Shopify with public pricing, free shipping on all orders, faceted sorting, SKUs and bulk-bundle quantities.
- **TECH Tire Repair Supplies** runs WooCommerce with public pricing, part numbers and box quantities in the listing.
- **Denco Distributing** runs Shopify with STS's exact series vocabulary.
- **Omni Tools & Supplies** runs Zoho Commerce with a "create a free account to view pricing" soft gate — a working version of the model STS wants.

**Synthesis — where the actual white space is:**

Three capabilities exist *separately* in this market. **No single site has all three.** That combination is the white space.

| Capability | Who does it today | Who does it for wheel weights |
|---|---|---|
| **A. Transactable catalog w/ real facets + public retail price** | Tire Supply Network, A2Z, TECH, Denco | TSN (best), partially Denco |
| **B. Technical fitment / cross-reference lookup** | Dill, Bartec, Schrader, TPMS.com — **all TPMS** | **NOBODY** |
| **C. Approved-member wholesale portal, one nationwide price, terms + reorder** | Myers, ATD, K&M — all with **no public catalog at all** | **NOBODY** |

**The defensible position for STS is A + B + C on one domain.** Specifically:

1. **A wheel-weight fitment/selector tool.** The category has trained buyers to expect this in TPMS and has never delivered it in weights. STS's own catalog already contains the raw material: clip profile series (REG, AW, MC, Tc, FNc, IAWc, AWc, MCc), coated/un-coated, imperial 0.25–3.00 oz and metric 5–60 gr. A "steel rim or alloy? → coated or un-coated? → oz or gram? → size" selector that lands on an in-stock SKU is achievable with data STS already owns and is unmatched by any competitor found.
2. **A cross-reference / interchange lookup.** STS's TPMS range already carries **Schrader kit and Dill kit reference part numbers** — Dill itself publishes cross-references to REDI-Sensor and its own series, proving buyers shop this way. Making STS part numbers searchable *by the competitor part number a shop already writes on its order sheet* removes the switching cost. This is the highest-ROI, lowest-effort feature in the entire build and **no wheel-weight vendor does it.**
3. **Fast wholesale approval.** Myers takes **2 business days** and now asks customers to **phone in**. Beating that with a same-day approval is a concrete, provable claim STS can put on the homepage.
4. **Live availability.** Denco's competing wheel-weight shelf is **entirely sold out**. STS's "100% fill rate, 95%+ within 72 hours" claim is only credible if stock state is visible per SKU.

**Sizing caveat — where the hypothesis over-reaches:** STS will **not** be "category-leading" merely by having a good ecommerce site; TSN already has one and outranks STS on brand and traffic today. The lead has to come from the technical layer (B) plus fill rate, because that is what no competitor — dated or modern — has built.

**Two live competitive threats the brief does not currently account for:**
- **SKU-rationalisation pressure.** Perfect MultiFit's pitch is "**22 part numbers, 2 clip styles, cut your inventory**." STS's pitch is 363 SKUs. The site must reframe breadth as *availability and exact fit*, not as inventory burden — ideally by using the selector tool to make 363 SKUs *feel* like 3 questions.
- **Amazon price anchoring.** CKAuto already sells "EasyPeel tape / U.S. OEM quality / 25 pcs box" on Amazon at consumer-visible prices. **Any public retail price on stsorder.com will be compared against an Amazon listing within seconds.** Price the public tier deliberately.

---

## 8. Direct build implications for stsorder.com

1. **Facets, day one:** material (Pb/Zn/Fe) · clip series (REG/AW/MC/FN/IAW + coated variants) · coated vs un-coated · imperial vs metric · weight increment · pack format (box 25/50, roll 300/715, strip 52/28/24/16, per piece) · in stock. Clean, SEO-legible URLs.
2. **Unit-of-measure must be a first-class field, not a footnote.** Weights sell by the box, valves and lug nuts sell **per piece**, tapes sell by roll or box. TECH Tire puts it in the title; Wegmann puts it on the card. Do both.
3. **Build the two lookups.** (a) Weight selector: rim type → material → coating → size → SKU. (b) Cross-reference search: type a Schrader/Dill/competitor part number, get the STS equivalent. Publish TPMS torque (12.5 in-lb / 1.4 Nm), frequency (315/433 MHz), battery life (5–8 yr), operating range (−40 °C to 125 °C) and pack config (100 pcs/bag, 10 bags/case) on the page, not in a PDF.
4. **No selector of any kind** — no region, no language interstitial, no store picker. One nationwide price list, per the brief; Schrader's interstitial is the anti-pattern.
5. **Approval SLA as a marketing claim.** State it on the registration page ("wholesale access reviewed same business day") and beat Myers' two days.
6. **Show stock.** Fill-rate claims require visible availability.
7. **Image slots:** design cards for a consistent aspect ratio with a branded placeholder and a "photo coming soon" state, since client photography arrives later. Every competitor card is image-led; an empty grid will read as a dead store.
8. **Bilingual question (open in brief):** no US competitor found runs an English/Chinese site. Chinese-language content is **not** a competitive norm in this market and would be a differentiator only if STS's buyer base is measurably Chinese-speaking independent shops. Recommend deferring to phase 2 and instrumenting for demand rather than building it up front. `No supporting market evidence found either way — flagged as unresolved.`
9. **Retire the legacy domains cleanly.** `steadytiresupply.com` still carries an ICP beian footer and a Chinese CMS; leaving it live undercuts a US-relocation narrative and splits SEO equity. 301 both legacy domains to stsorder.com.

---

## 9. Coverage limits and unverified items

- **Zenises** — no evidence found of any wheel-weight business in North America. **Do not cite.**
- **Trax (TRAX JH)** — brand and CAM-BACK™ design verified; **US channel unverified** (retail found in UK only).
- **3M** — verified only as an adhesive/tape supplier appearing on distributors' listings; **no direct wheel-weight storefront verified.**
- **Tire Hanger** — named in the brief; it is a single-purpose brake/suspension hanger tool, not a wheel-weight or supply competitor. **Not researched further; deemed out of set.**
- **Gemplers** — named in the brief as a style reference; it is an agricultural/outdoor MRO distributor, not a tire-shop supplier. Industrial analogues actually carrying wheel weights are Würth USA, Kimball Midwest and Imperial Supplies (§2.10).
- **Würth USA** wheel-weight category page returned **HTTP 403** to automated fetch — contents unverified.
- **Sensata** corporate TPMS page returned **HTTP 403** — contents unverified.
- **Schrader catalogue app** blocked behind a region interstitial — search mechanics unverified.
- **tiresupplynetwork.com** rate-limits (repeated HTTP 429 to both WebFetch and curl); homepage nav and two collection pages were captured, deeper product-page inspection was not.
- **ckautotools.com** failed DNS resolution (`ENOTFOUND`) at fetch time; `theckauto.com` resolves.
- **Autel `/vehicle-coverage/`** and **Bartec `/mmy`** returned-field depth not fully verified (dropdown tools render client-side).
- Competitor **revenue, unit volumes, market share and pricing levels were not researched** and are not asserted anywhere in this document.
