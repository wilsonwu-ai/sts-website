# eatazn.com — UX / Frontend Teardown

**Purpose:** Steady Tire Supply's client brief says to follow "the same overall model" as www.eatazn.com. This document establishes exactly what that model *is*, at module-level precision, and then makes the strategic call on which parts transfer to a 363-SKU B2B wholesale catalog and which parts would actively damage it.

**Sources:** raw HTML snapshot `_research/eatazn.html` (253 KB, captured 2026-07-24), live fetches of `/`, `/ordernow/`, `/locations/`, `/locations/azn-south-peach-tree-city/`, `/menu/`, `/contact/`, plus the four Elementor CSS bundles (`post-18.css` homepage, `post-2256.css` header, `post-71.css` footer, `post-364.css` global kit).

**Immediately relevant fact:** eatazn's founder is **Alex Xu** — the same client contact named in the STS brief. The homepage brand-story section names him explicitly. This is not a competitor we are studying at arm's length; it is the client's own prior build, by the same team. His taste and his expectations are already encoded in it. Read every "mediocre" finding below with that in mind: some of these are the client's own habits and will need to be managed, not just fixed.

---

## 0. The one-sentence version

**eatazn.com is a nine-page WordPress brochure that hands every transaction off to an external platform (gosnappy.io).** It has no cart, no login, no customer account, no product database, and no admin product management of its own. It is a beautifully-lit menu board bolted to a redirect table.

That matters enormously, because **the STS brief requires all five of the things eatazn does not have**: a cart with guest checkout, member registration with admin approval, a unified wholesale price list behind login, order history / invoices / credit terms, and an admin backend for SKUs, prices, inventory and per-SKU image upload.

So "the same overall model" can only responsibly mean **the visual and narrative model of the homepage**. It cannot mean the technical model. Section 11 handles this.

---

## 1. Page inventory & information architecture

### 1.1 Confirmed pages

| URL | Type | Notes |
|---|---|---|
| `/` | Homepage | Elementor `page-id-18`. Nine stacked module blocks. Detailed in §2. |
| `/menu/` | Long-scroll catalog | 4 categories (AZN Bowls, Fresh Juices, Classics Smoothies & Tea, Appetizers). Item = photo + name + `$13.45 \| 530 CAL` + description + expandable nutrition detail. Anchor-link nav, no filters, no search. **Prices are uniform across all locations.** |
| `/ordernow/` | Routing hub | 6 location cards → 6 different external ordering systems. Detailed in §3.3. |
| `/locations/` | Store locator | Agile Store Locator map widget + directions form. Detailed in §7. |
| `/locations/{slug}/` ×7 | Location detail | Title → address → phone → hours → 3 CTAs (Order Online / Loyalty Registration / Check Rewards). No map, no photos. |
| `/catering/` | Landing + `#catering` anchor | Linked from homepage tile and from two location cards as their "catering" fallback. |
| `/franchise/` | Landing | Linked from nav, homepage tile, footer. |
| `/contact/` | Form | Name (req), Email (req), Phone, Comments → "Send Message". Address `790 Glynn St S, Fayetteville, GA 30215`, phone `833-333-6377`. No map, no hours, no email address shown. |
| `/feedback/` | Form | Nav + footer only. |
| `/careers/` | Landing | Nav + footer only. |
| `/blog/` | Archive | Nav + footer. Astra default archive styling (20px card radius). |
| `/manager.html` | Static | Footer-only. "FOR STORE MANAGER → CENTRAL KITCHEN". A staff door left in the public footer. |

### 1.2 Off-site destinations (all transactional intent leaves the domain)

| Destination | Purpose |
|---|---|
| `gosnappy.io/owa/r/{store-slug}/{storeId}/menu_{n}/` | Online ordering, per store, per menu |
| `gosnappy.io/owa/g/azn-simple-seasonal-healthy/G42000/` | Group-level ordering (used by the Pearl Milk Tea CTA) |
| `gosnappy.io/rwa/?storeId=42000` | Rewards signup |
| `gosnappy.io/giftcard/fs/42000` | eGift cards |
| `order.mealkeyway.com/customer/release/index?mid=…` | Duluth only — a *different vendor entirely* |
| `stixbyazn.com` | North Peachtree City — a *different website entirely* |

**IA verdict:** flat, shallow, one level deep except for `/locations/{slug}/`. There are exactly two organising axes — **product (menu)** and **place (locations)** — and place wins: it owns a 9-item mega-menu, a dedicated map page, 7 detail pages, and the entire ordering hub. For STS, place is irrelevant (one warehouse, one price list) and product must carry the whole IA. That is the deepest structural difference between the two sites and it is not a detail.

---

## 2. Homepage module order — exact sequence

This is the "overall model" the client is pointing at. Nine top-level Elementor containers, in DOM order. Section paddings quoted desktop / tablet ≤1024 / mobile ≤767.

**H0 — Header** (`11cb412` desktop, `97e0dda` mobile — two separate DOM trees, see §4)
Solid sage bar `#93AF5E`, `justify-content: space-between; align-items: center`. **Not sticky.**

**H1 — Hero** (`40c1f18` → Slider Revolution `rev_slider_3_1`)
- Full-width, single slide, **background MP4 video** `/uploads/2026/05/hero-video_1.mp4`, loop on, autoplay, no timer, poster `hero-video_1_9.jpeg`, aspect 4:3.
- Grid 1240×**800px** desktop; 1024×**645px** tablet and mobile.
- Dark overlay: container `::before` uses `--e-global-color-astglobalcolor2` (`#0F172A`) at `--overlay-opacity: 0.56`.
- **Exactly one layer: the ORDER NOW button.** No headline. No subhead. No logo lockup. No H1. Nothing else.
- Button position: `x:c` (horizontally centred), `y:b` (bottom-anchored), offset `100px` desktop / `82px` all smaller.

**H2 — Featured products, 3-up** (`4d82399`, padding `104/80/64px`, side `50/40/30px`, white)
Three equal children, each: square image → `<h4>` name-with-price → `<p>` description + spec line → pill button.
1. `AZN Mini protein taster ($6.95)` — "21g PROTEIN | 7g FIBER" — **ORDER NOW**
2. `Hokkaido Bowl ($16.95)` — "40g PROTEIN | 12g FIBER" — **ORDER NOW**
3. `Double Protein Bowl ($13.95)` — "48g PROTEIN | 11g FIBER" — **Order now**
All three → `/ordernow/`. Cards animate in `fadeIn*`. **Price is on the card. The spec line under the description is the most transferable single pattern on this site.**

**H3 — Brand story** (`70c8149`, padding `100/–/50px`)
Two columns. Left (`587ad20`): `<h6>` eyebrow "The story of AZN Simple Seasonal Healthy" → `<h1>` "Asian Food, Bubble Tea & More Across 9 locations In Georgia, California and Beijing." → three paragraphs (founder Alex Xu, 2016, son's gluten allergy, market gap). Right (`8190b17`): one square photo. **This is where the page's first H1 lives — below the fold.**

**H4 — Product showcase, 3-up (second one)** (`9134ffb`, identical geometry to H2)
Same card skeleton, landscape 1024×680 images, but CTAs diverge:
1. `tokyo bowl` → **See our locations**
2. `singaporean bowl` → **Order now**
3. `beijing bowl` → **see our full menu**
**The same module used twice on one page with three different CTA destinations in one row.** Noted again in §9.

**H5 — Two-up feature tiles** (`39fd608`, padding `104/80/64px`)
Two 50% children, each a photographic background (`Juice-2…jpg`, `Juice-4…jpg`, `cover`, `center center`) with a **dark-olive inset panel** (`#46532A`, 50px padding, 50px vertical margin) floating on it:
- `<h3>` EVENTS SMALL TO HUGE / `<h2>` cATERING / **learn more** → `/catering/`
- `<h3>` BUILD YOUR BOWL NOW / `<h2>` LOCATIONS / **find ONE NEAR YOU** → `/locations/`

**H6 — Rewards split** (`2f37a9f`, padding `104/80/50px`)
Image left (`Juice-5`), copy right, **left-aligned** button: `<h2>` wANT REWARDS? → "Sign up for refreshing rewards…" → **sign up now** → `gosnappy.io/rwa/?storeId=42000`.

**H7 — Single product feature, full-bleed** (`caf10cb`, padding **`200/100/50px`**)
Background `Pearl-Milk-Tea.jpg` (`top center`, `cover`). Inset panel `5a7657d` in cream `#FFF8E8CC` (80% alpha) with `250px` horizontal padding desktop / `100px` tablet / `50px` mobile. Contains `<h1>` **pEARL MILK TEA** (second H1 on the page) → description → centred **order now** → `gosnappy.io/owa/g/…`.

**H8 — Two-up conversion cards** (`3ea0071`, padding `104/80/64px`, bottom pad `160px` on mobile)
Two 50% children on solid `#46532A`, each: image → `<h2>` → `<p>` → centred yellow pill. **`--e-con-transform-scale: 1.1` on hover** — the whole card scales 10%.
- `fRANCHISE OPPORTUNITY` / "Live your entrepreneurial dream as a AZN Franchise Owner." / **LEARN MORE**
- `HAVE ANY QUESTIONS?` / "Send us a message about any inquiries." / **CONTACT US**

**H9 — Footer** (`8762981` links + `35b8574` copyright) — §5.

### 2.1 The rhythm, abstracted

```
HERO (video, CTA only, no text)
  → 3-UP PRODUCT CARDS (price + spec line + CTA)
    → BRAND STORY (eyebrow / H1 / long copy / photo)
      → 3-UP PRODUCT CARDS (again)
        → 2-UP PHOTO TILES (secondary destinations)
          → 1-UP SPLIT BANNER (loyalty)
            → 1-UP FULL-BLEED FEATURE (single hero product)
              → 2-UP CONVERSION CARDS (franchise / contact)
                → FAT FOOTER (4 link columns)
```

Sell → tell → sell → route → capture → close. It is a competent, conventional, restaurant-marketing arc. The bones are fine. What is missing for a B2B audience is everything about *proof* — no credentials, no logos, no certifications, no delivery promise, no "how ordering works". Those absences are the gap STS must fill (§11.2).

---

## 3. The "Order Now" CTA module — called out by name in the brief

It is **not one module**. It is a three-tier system, and the brief's reference to it is almost certainly about tier 1 + tier 2 (the always-present button), while tier 3 is the part STS must delete.

### 3.1 Tier 1 — Persistent header button

Present in **both** header trees, always right-aligned, always the only button in the bar.

```
Label:          "Order Now"     (title case here; "ORDER NOW" in hero; "order now" elsewhere)
Href:           https://eatazn.com/ordernow/
Shape:          border-radius: 50px 50px 50px 50px   (full pill)
Fill:           var(--e-global-color-accent)  = #FFFFFF
Text/border:    var(--e-global-color-text)    = #000000, 1px solid
Hover:          inverts — black fill, white text, white border (SVG fill inverts too)
Typography:     Roboto (kit "primary" = Roboto 600); Astra button base = 12px / 600 /
                uppercase / letter-spacing 2px
Sticky:         NO — zero `elementor-sticky`, zero `position:fixed` in the document
```

A white pill on a sage-green bar. High contrast, unmissable, and the only button in the header. That much is right.

### 3.2 Tier 2 — Hero button (the visual signature)

The entire hero is one video and one button. Full Slider Revolution layer spec:

```
Element:        <a class="rs-layer rev-btn" href="/ordernow/" target="_self">ORDER NOW</a>
Fill:           #f5c61c              (golden yellow — the site's accent CTA colour)
Text:           #000000
Border:         1px solid #000000
Radius:         50px (pill)
Font:           'Roboto', weight normal
Font size:      30px desktop / 24px tablet / 24px mobile
Line height:    40 / 33 / 33
Padding:        t10 r50 b10 l50 desktop → t8 r41 b8 l41 all smaller
Position:       x:c (centre), y:b (bottom), y-offset 100px desktop / 82px smaller
Entry:          frame_999 o:0 st:w  (fades in on load)
Hover:          colour #fff, background #000, border rgba(255,255,255,0.75),
                easing power1.inOut
```

Notice the yellow `#f5c61c` here versus white in the header. Two different primary-CTA fills for the same action on the same screen. That is a defect, not a variant — see §9.2.

### 3.3 Tier 3 — The `/ordernow/` routing page — **this is what STS deletes**

Clicking either button does **not** open a cart. It navigates to a page whose only content is a grid of six location cards. Each card carries three links:

| Location | Order → | Learn More → | Catering → |
|---|---|---|---|
| Fayetteville | `gosnappy.io/owa/r/azn-fay/42002/menu_101/` | `/locations/royal-stix-fayetteville/` | `…/42002/menu_323` |
| Georgia St. University | `gosnappy.io/owa/r/azn-gsu/42001/menu_55/?skipBeforeEnter=true` | `/locations/azn-georgia-st-university/` | `…/42001/menu_183` |
| South Peachtree City | `gosnappy.io/owa/r/azn-south-peachtree-city/42000/menu_305/` | `/locations/azn-south-peach-tree-city/` | `…/42000/menu_105` |
| Duluth | `order.mealkeyway.com/customer/release/index?mid=…` | `/locations/azn-duluth/` | `/catering/#catering` |
| Long Beach CA | `gosnappy.io/owa/r/azn-long-beach/42003/menu_55?skipBeforeEnter=true` | `/locations/azn-long-beach/` | `…/42003/menu_250` |
| North Peachtree City | `http://www.stixbyazn.com` | `/locations/azn-north-peach-tree-city/` | `/catering/#catering` |

Sandy Springs and Newnan appear in the nav as "COMING SOON" with `href="#"` and have no cards.

**The behavioural truth: "Order Now" is a two-click disambiguation funnel, not an add-to-cart.** Click 1 = intent. Click 2 = choose a store. Then you are on someone else's domain. One card even routes over plain `http://` to a third-party domain.

**For STS this tier must not exist.** One warehouse, one price list, one cart. `Order Now` (or `Shop Wholesale`) should go straight into the catalog. Preserving the header/hero pill while deleting the routing page is exactly the right read of "follow the model".

---

## 4. Navigation, header, footer

### 4.1 Desktop header (`11cb412`, `elementor-hidden-tablet elementor-hidden-mobile`)

```
[ logo 60px ] ......... [ Menu  Franchise  Locations▾  Loyalty▾  Blog  More Info▾ ] ..... [ Order Now ]
```
- Background `--e-global-color-primary` `#93AF5E`. Flex, `space-between`, `align-items:center`.
- Widget order in DOM: `site-logo` → `navigation-menu` (HFE, `layout: horizontal`, `align-left`) → `button` → a second hidden `navigation-menu` (the flyout).
- Menu links: 15px horizontal / 15px vertical padding, 18px size, colour `--accent` `#FFFFFF`, hover → `--text` `#000000`.
- Submenus: 220px wide, background `#93AF5E`, 2px top border in Astra global-0, rows divided by `1px #c4c4c4`, arrow icons, no animation.
- Logo image is `eatazn-300x300.png` rendered at 60px, `alt="default-logo"`.

### 4.2 Menu tree (verbatim)

```
Menu                    → /menu/
Franchise               → /franchise/
Locations               → /locations/
  ├ AZN South Peachtree City      → /locations/azn-south-peach-tree-city/
  ├ AZN North Peachtree City      → /locations/azn-north-peach-tree-city/
  ├ AZN Duluth                    → /locations/azn-duluth/
  ├ AZN Georgia St. University    → /locations/azn-georgia-st-university/
  ├ AZN Fayetteville              → /locations/royal-stix-fayetteville/   ← slug ≠ label
  ├ AZN Long Beach California     → /locations/azn-long-beach/
  ├ AZN Flavor Beijing            → /locations/azn-flavor-beijing/
  ├ AZN Sandy Springs COMING SOON → #
  └ AZN Newnan COMING SOON        → #
Loyalty                 → #        (parent is a dead link)
  ├ AZN South Peachtree City / AZN Fayetteville / AZN Georgia St. University / AZN Long Beach
  │   … all four point at the SAME /locations/ URLs as the Locations submenu
Blog                    → /blog/
More Info               → #        (parent is a dead link)
  ├ eGift Cards         → gosnappy.io/giftcard/fs/42000
  ├ Feedback            → /feedback/
  ├ Contact             → /contact/
  └ Careers             → /careers/
[Order Now]             → /ordernow/
```

Six top-level items, three of which open submenus, two of which (`Loyalty`, `More Info`) are `href="#"` dead parents. Total nav surface: 24 links. **Eleven of them are location names.**

### 4.3 Footer (`post-71.css`, `#46532A` dark olive, `45px` top/bottom padding, `35px` sides)

Four columns of Elementor `icon-box` widgets:

| EATAZN | mORE INFO | SOCIALS | FOR STORE MANAGER |
|---|---|---|---|
| Menu | Franchise | EATAZN → facebook.com/aznsandwich/ | CENTRAL KITCHEN → /manager.html |
| Catering | Contact | EATAZN → linkedin.com/company/azn-sandwich-bar/ | |
| Locations | Feedback | EATAZN → instagram.com/aznsandwichbar/ | |
| Blog | Careers | | |

Below: two `copyright` widgets — `Copyright © 2026 AZN` and `Powered by Snappy` — then Astra's "Scroll to Top".

Observations that matter for STS:
- **No address, no phone, no email, no hours anywhere in the footer** of a nine-location restaurant group. For a B2B distributor with one warehouse and a phone-order habit, that omission would be fatal. STS's footer must carry NAP: `465 Hwy 74 South, Peachtree City, GA 30269` · `1-404-695-7300`.
- All three social links have the identical accessible name "EATAZN". Screen readers announce three indistinguishable links.
- The social handles are `aznsandwich*` — a **previous brand name** still live in the footer.
- A staff-only door (`/manager.html`) sits in the public footer.
- Footer link labels are wrapped in `<h3>` column headings with broken casing (`mORE INFO`) — see §9.1.

---

## 5. Design system: type, colour, spacing, buttons, imagery

### 5.1 Typography — two competing systems, four families

| Layer | Families | Set where |
|---|---|---|
| Astra theme | `Open Sans` 400 (body), `Raleway` 700 (headings) | `astra-theme-css-inline-css` |
| Elementor kit 364 | `Roboto` 600 (primary), `Roboto Slab` 400 (secondary), `Roboto` 400 (text), `Roboto` 500 (accent) | `post-364.css` |

Both load. Four families, six weights, three separate stylesheet requests (`fonts.googleapis.com` for Open Sans + Raleway; self-hosted `roboto.css` + `robotoslab.css`). Roboto Slab is defined and, as far as the homepage markup shows, never used.

Astra's heading scale (what actually governs the H-tags):

```
h1  72px / 1.4em / 700 Raleway / text-transform: capitalize
h2  48px / 1.25em / 700
h3  24px / 1.2em / 700
h4  22px / 1.2em
h5  18px / 1.2em
h6  13px / 1.25em / text-transform: uppercase
body 16px / 1.6em Open Sans 400
```

72px H1 with `line-height: 1.4` is loose for display type, and there is no fluid clamping — it steps at Astra's breakpoints only.

**The `text-transform: capitalize` trap.** Astra applies `capitalize` to h1–h5 and `uppercase` to h6. The authors then typed headings in broken case and let CSS repair them: the *source text* is literally `cATERING`, `wANT REWARDS?`, `pEARL MILK TEA`, `fRANCHISE OPPORTUNITY`, `mORE INFO`, `tokyo bowl`, `see our full menu`. Rendered it looks fine. But the raw string is what goes into: SEO snippets, `og:title` shares, screen readers, copy-paste, the sitemap, and any future CMS export. **Do not inherit this.** Author the correct string; use CSS only for display uppercase.

### 5.2 Colour — one live palette, one dead palette

**Live (Elementor kit 364 — this is the real design system):**

| Token | Hex | Used for |
|---|---|---|
| `--e-global-color-primary` | `#93AF5E` | Header bar, submenu backgrounds |
| `--e-global-color-secondary` | `#46532A` | Footer, inset panels on photo tiles, conversion cards |
| `--e-global-color-text` | `#000000` | Body text, button borders |
| `--e-global-color-accent` | `#FFFFFF` | Header button fill, nav link colour |
| `--e-global-color-2f540842` | `#F5C61C` | **Primary CTA yellow** — every conversion button |
| `--e-global-color-20c5011` | `#23A455` | Defined, unused |
| (inline) | `#FFF8E8CC` | Cream 80%-alpha overlay panel, Pearl Milk Tea |
| (inline) | `#FAE188` | Yellow button hover |
| (inline) | `#0F172A` @ 0.56 | Hero video overlay |

**Dead (Astra global palette — still shipping, still overriding some theme surfaces):**
`#54B435`, `#379237`, `#0F172A`, `#2F3B40`, `#EDFBE2`, `#FFFFFF`, `#D5EAD8`, `#0C1406`, `#222222`.

Two greens systems that do not agree: Astra's `#54B435` (bright, saturated) vs the kit's `#93AF5E` (muted sage). Astra's palette still drives link colours, selection highlight, form focus rings and the transparent-header rules. This is exactly the same failure mode Wilson flagged in the STS product catalog PDF — a template default left in alongside a deliberate brand choice. **STS gets one palette, defined once, in one place.**

Effective scheme, stated plainly: sage-green chrome, dark-olive panels, white content canvas, black type, **yellow for anything you're supposed to click**. Photography carries all the colour energy.

### 5.3 Spacing rhythm — genuinely good, and worth stealing

Consistent and disciplined. Vertical section padding:

| Breakpoint | Standard section | Side padding |
|---|---|---|
| Desktop | **104px** (100px on the story section) | 50px |
| ≤1024px | **80px** | 40px |
| ≤767px | **64px** (some 50px) | 30px |

Exception: the Pearl Milk Tea feature runs `200 / 100 / 50px` — deliberate, and it does read as a "big moment".

- Container max-width **1200px** (Elementor kit). Note Astra separately declares `--ast-normal-container-width: 1600px`; the kit wins on Elementor pages. Another conflict to not inherit.
- Default widget spacing 20px. Card inner gutters 20–24px. Tile margins 20px, inset panels 50px.
- Breakpoints: Elementor at **1024 / 767**; Astra at **921 / 544**. Four breakpoints across two systems, none aligned. STS should pick one set.

Ratio 104 : 80 : 64 ≈ 1 : 0.77 : 0.62. Clean. Carry it over.

### 5.4 Buttons — one shape, two fills, sloppy values

- **Shape:** fully-rounded pill, `border-radius: 50px`, everywhere, without exception.
- **Padding:** `15px 50px` desktop, `10px 40px` on smaller.
- **Primary (yellow):** `#F5C61C` fill, black text, hover `#FAE188`. Used on: catering, locations, rewards, pearl milk tea, franchise, contact. This is the money button.
- **Secondary (ghost):** transparent fill, black 1px border, black text, hover → white text on black. Used on: product cards, header. Astra base: `12px / 600 / uppercase / letter-spacing 2px / 2px border / 14px 24px`.
- **Hero:** yellow fill *and* black border *and* 30px Roboto — matches neither system exactly.
- Sloppiness visible in the compiled CSS: `padding:015px 50px 15px 50px`, `--padding-bottom:050px`, `--padding-left:024px`, `--padding-left:020px`. Leading zeros are legal CSS and harmless, but they are fingerprints of values hand-typed into the Elementor panel rather than driven by a token system. At 363 SKUs that approach does not survive.

Only two button variants exist. There is **no tertiary, no text-link, no icon button, no disabled state, no quantity stepper** — because nothing on this site needs one. STS will need all of those.

### 5.5 Imagery — strong photography, weak asset discipline

**Good:** big, bright, top-lit food photography doing the entire emotional job. Full-bleed backgrounds with `cover` + `center`. Dark inset panels over busy photos so type stays legible — a reliable, reusable device. Elementor generates proper `srcset` (150/300/768/1024/1200w).

**Bad, and directly relevant to STS's "client will supply photos later" constraint:**

| Finding | Evidence |
|---|---|
| **11 of 13 homepage images have empty `alt`** | only the two logos have alt, and it is `alt="default-logo"` |
| Product photos are filed under logo filenames | the three featured bowls are `LOGO-1024x1024.png`, `LOGO-3-1024x1024.png`, `LOGO-2-1024x1024.png` |
| Generic filenames elsewhere | `Untitled-design-2-1024x680.png`, `Untitled-design-3-768x510.png`, `0c5f541f02670990db49387eb50ba618-1024x1024.jpg` |
| Mixed aspect ratios in one row | H2 row uses 1:1, H4 row uses 3:2 |
| No LCP preload; hero is a video | first paint waits on `hero-video_1.mp4` |
| Zero `width`/`height` on content images | CLS risk; only revslider's `dummy.png` is dimensioned |

**The lesson STS must act on now:** eatazn's design *depends* on photography, and STS will not have photography for months. Every image slot must be designed to degrade gracefully — a branded placeholder tile (STS red/black swoosh on carbon texture) that looks intentional, plus an admin upload path that enforces one aspect ratio, one naming convention, and a required alt field. Build the discipline eatazn skipped, because on a 363-SKU catalog the debt compounds 363×.

---

## 6. Tech stack (inferred from HTML)

| Layer | What | Version |
|---|---|---|
| CMS | WordPress | 7.0.2 |
| Theme | **Astra** | 4.6.3 |
| Page builder | **Elementor** (free; kit `elementor-kit-364`) | 4.1.5 |
| Header/footer | **Header Footer Elementor (HFE)** | 2.9.1 |
| Hero slider | **Slider Revolution** | 6.6.14 |
| Store locator | **Agile Store Locator** | (sl-bootstrap.css) |
| SEO | **Yoast SEO** | 28.0 |
| Ordering / loyalty / gift cards | **Snappy** (`gosnappy.io`), external | — |
| Ordering, Duluth only | **MealKeyWay**, external | — |
| Fonts | Google Fonts CDN (Open Sans, Raleway) + self-hosted (Roboto, Roboto Slab) | — |
| Icons | Font Awesome 5.15.3 + eicons 5.34.0 | — |

**Not present:** WooCommerce (the 93 `woocommerce` string hits are Astra's defensive stylesheet; there are **zero** `wp-content/plugins/woocommerce/` assets). No cart, no `/my-account`, no `wp-login` surface, no membership plugin, no caching plugin, no CDN, no image-optimisation plugin, no analytics tag in the snapshot.

**Front-end payload:** 20 render-blocking CSS files, 10 JS files, jQuery + jquery-migrate + jQuery UI core, 26 `<script>` blocks, ~253 KB of HTML before assets. Astra + Elementor + HFE + Revolution Slider is a heavy, conventional 2020-era WordPress stack. Slider Revolution alone (`rs6.css` + `rs6.min.js` + `rbtools.min.js`) is a large dependency to carry for **one static video with one button on it**.

**Structured data — thin to the point of negligent:**

```json
{"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":"https://eatazn.com/#organization",
   "name":"AZN (Simple. Seasonal. Healthy)","url":"https://eatazn.com/"}]}
```

That is the whole graph. No `Restaurant`, no `LocalBusiness`, no `Menu`/`MenuItem`, no `Offer`, no `BreadcrumbList`, no `PostalAddress` — for a nine-location multi-state restaurant group. Yoast is installed and essentially unconfigured beyond title/description/OG. **STS must not repeat this**: a wholesale catalog lives or dies on `Product` + `Offer` + `sku` + `mpn` + `BreadcrumbList` markup, and STS has 363 SKUs with real part numbers to feed it.

---

## 7. The location-selector mechanic — precisely what STS strips

The brief is explicit that STS has no store selector and no per-location pricing. Here is the complete list of what that means in practice, so nothing gets copied by reflex:

1. **Header mega-menu `Locations▾`** — nine child items + two dead "COMING SOON" `href="#"` entries. **Delete.** Replace the slot with a product-category mega-menu.
2. **Header mega-menu `Loyalty▾`** — four children pointing at the same URLs as the Locations submenu. **Delete.**
3. **`/ordernow/` card grid** — six cards × (Order / Learn More / Catering). The disambiguation step. **Delete.** `Order Now` goes straight to the catalog or cart.
4. **`/locations/` page** — Agile Store Locator: map canvas, "Search Location" field, "Number Of Shops: 0" counter, Km/Miles toggle, From/To directions form, "USE LOCATION" geolocation, PRINT. **Delete the plugin entirely.** (Worth noting: on fetch it renders `Loading…` and `Number Of Shops: 0` — the whole page is client-side JS with no server-rendered fallback, so crawlers and no-JS users see an empty shell. A cautionary tale for anything STS renders client-side, especially the catalog.)
5. **`/locations/{slug}/` × 7** — per-store title / address / phone / hours / three CTAs. **Delete.** Collapse into one Contact page carrying the single warehouse NAP.
6. **Homepage H5 right-hand tile** — "BUILD YOUR BOWL NOW / LOCATIONS / find ONE NEAR YOU". **Repurpose the tile, delete the location concept** (§11.1).
7. **Per-store external ordering URLs** (`storeId=42000/42001/42002/42003`, `menu_55/101/105/183/250/305/323`) — the store-scoped, menu-scoped pricing model. **Delete.** STS = one price list, two visibility states (retail public / wholesale gated).
8. **Footer column "EATAZN → Locations"**. **Delete.**

**What replaces it conceptually:** eatazn's selector answers *"which of our nine kitchens serves you?"*. STS's equivalent question is *"are you a wholesale account or a walk-up retail buyer?"* — and that is answered by **auth state, not geography**. The single most important design decision on the STS homepage is how that auth state is expressed: logged-out sees retail pricing and a "Wholesale Login / Apply for an Account" affordance; logged-in sees wholesale pricing, box/pallet quantities, and reorder. One price list, two views. Same physical spot in the header where eatazn put its location switcher — which is a neat way to satisfy "the same overall model" while inverting the mechanic.

---

## 8. Mobile behaviour

**Approach:** Elementor's duplicate-DOM pattern. Two complete headers are shipped on every page — `11cb412` with `elementor-hidden-tablet elementor-hidden-mobile`, and `97e0dda` with `elementor-hidden-desktop`. Both contain a full 24-link nav tree. Roughly 33 KB of the 253 KB document is duplicated navigation markup, and assistive tech sees two navigation landmarks.

**Mobile header layout** (`97e0dda`, widget order = nav → logo → button):

```
[ ☰ ] .............. [ logo 50px ] .............. [ Order Now ]
```

- Hamburger left, `justify-content: flex-start`, `margin-right: auto`.
- Logo 50px (vs 60px desktop), centred.
- Same white pill "Order Now", right.
- Toggle icon colour = `--accent` `#FFFFFF`.

**Flyout menu:** HFE flyout, `width: 2000px` with `left: -2000px` off-canvas — i.e. an effectively full-screen white overlay (`background: #FFFFFF`, `30px` padding), close icon `#7A7A7A`. Menu items `15px` vertical padding (≈48px tap targets — adequate). Submenus expand inline via "Menu Toggle" carets; parent links are `hfe-link-redirect-child`, so tapping a parent opens the child list rather than navigating.

**Responsive section behaviour:**
- All multi-column containers use `--flex-wrap-mobile: wrap` with `--width: 50%` children → 3-up rows become 2-then-1; 2-up tiles stack.
- Padding steps 104 → 80 → 64/50; sides 50 → 40 → 30.
- Hero drops 800px → 645px and the button drops 30px → 24px with tighter padding.
- Pearl Milk Tea drops 200px → 100px → 50px padding, inset panel 250px → 100px → 50px.
- H8 carries a `160px` bottom padding on mobile — a large unexplained gap above the footer.

**Mobile problems worth naming:**
1. **No sticky header.** On a long, image-heavy, single-column mobile page the only persistent CTA scrolls away within one swipe. For a phone user this is the single biggest conversion leak on the site.
2. **72px H1 with only breakpoint-stepped scaling** — no `clamp()`, no fluid type.
3. **Autoplaying background video** on mobile data. iOS will honour muted-inline autoplay, but it is a real payload cost and there is no `prefers-reduced-motion` guard anywhere.
4. `elementor-invisible` + `fadeIn*` entry animations on nearly every container: content is `opacity: 0` until JS runs. If JS fails or is slow, large parts of the page never appear. Again, no reduced-motion handling.
5. The `1.1` hover scale on the H8 cards is meaningless on touch and can trigger sticky-hover states.

---

## 9. Honest quality assessment

### 9.1 What is genuinely good

1. **Ruthless CTA focus.** One action — "Order Now" — appears in the header, as the *entire* hero, on six product cards, and again in the footer region. There is never any ambiguity about what the site wants. This is the discipline most B2B sites lack, and it is the thing most worth carrying to STS.
2. **The spacing system is real.** 104 / 80 / 64 with 50 / 40 / 30 sides, applied consistently across every section. The page breathes and the rhythm is predictable. This is better than most agency WordPress work.
3. **The product-card pattern is excellent and transfers directly.** `image → name (price) → one-line description → hard spec line → CTA`. That "21g PROTEIN | 7g FIBER" line is doing exactly the job STS needs done by "1/2 oz · Zinc · Coated · 25 pcs/box". It puts a scannable, comparable, quantitative fact on the card. Steal this verbatim.
4. **Photography does the heavy lifting, and the layout knows it.** Full-bleed images with dark inset panels for legibility is a robust device that survives bad photos better than most alternatives.
5. **Single-purpose hero.** No carousel of five slides nobody sees past the first of. One video, one button. Restrained and correct.
6. **Menu page item detail is well-judged** — photo, price, calories, description, and an *expandable* nutrition breakdown. Progressive disclosure of technical detail is precisely the pattern a spec-heavy catalog needs.
7. **The button system is only two variants.** Yellow = convert, ghost = browse. Small vocabulary, consistently applied.
8. **Sensible section arc.** Sell → tell → sell → route → capture → close.

### 9.2 What is mediocre or outright broken

1. **The hero has no words.** No H1, no headline, no value proposition, no logo lockup — a video and a button. A first-time visitor who does not already know what AZN is learns nothing above the fold, and search engines get nothing. For STS this would be malpractice: a wholesale buyer landing cold must see *what you sell, who you sell to, and where you ship from* in the first screen.
2. **Two H1s, and the first one is below the fold.** `Asian Food, Bubble Tea & More Across 9 locations…` (brand story) and `pEARL MILK TEA` (a drink promo). Textbook heading-hierarchy failure.
3. **Broken heading case rescued by CSS.** The literal source strings are `cATERING`, `wANT REWARDS?`, `pEARL MILK TEA`, `fRANCHISE OPPORTUNITY`, `mORE INFO`. `text-transform: capitalize` hides it on screen but not in search results, OG shares, screen readers, or exports.
4. **11 of 13 images have no alt text**, and the two that do say `"default-logo"`. Combined with three identical `EATAZN` social links, the site is meaningfully inaccessible.
5. **Two colour palettes coexist.** The Elementor kit (sage `#93AF5E` / olive `#46532A` / yellow `#F5C61C`) is the real one; Astra's default greens (`#54B435`, `#379237`, `#EDFBE2`…) are still live and still drive link colours, focus rings and selection highlight. Nobody cleaned up.
6. **Four font families for a site that needs two.** Roboto Slab is loaded and unused. Fonts come from two different origins.
7. **Four breakpoints across two systems** (1024/767 Elementor, 921/544 Astra) that never align.
8. **The same 3-up module twice on one page**, and in the second instance the three cards have three *different* CTAs — "See our locations", "Order now", "see our full menu" — in one row. That is not variety, it is indecision, and it dilutes the CTA focus praised in 9.1.
9. **No sticky header** — the primary CTA is not persistent on any device.
10. **Structured data is one `Organization` node.** No `LocalBusiness`, no `Menu`, no `Offer`, no breadcrumbs, for nine locations across two countries. Yoast is installed and barely configured.
11. **The locations page renders empty to a crawler** — `Loading…`, `Number Of Shops: 0`. Client-side-only with no fallback.
12. **The ordering experience is fragmented and partly off-brand.** Six locations, three different vendors, one plain-`http://` hop to a different domain (`stixbyazn.com`), one to `mealkeyway.com`. Two nav parents are dead `href="#"` links. Two menu entries are dead "COMING SOON" links. `Loyalty▾` duplicates `Locations▾` exactly.
13. **Content-hygiene leaks.** Social handles still say `aznsandwich` (previous brand). Product photos are filed as `LOGO-*.png` and `Untitled-design-*.png`. A staff door `/manager.html` sits in the public footer. The contact page has no map, no hours, no email.
14. **Heavy stack for what is delivered.** Slider Revolution — a full animation engine — powers one static looping video with one button. 20 CSS files, 10 JS files, jQuery + migrate + UI core, no caching or image optimisation.
15. **Animation without guardrails.** Nearly every container starts at `opacity: 0` behind `elementor-invisible`; no `prefers-reduced-motion` anywhere; a `1.1` hover scale that misfires on touch.
16. **Hand-typed values throughout** (`015px`, `050px`, `024px`) — the fingerprint of panel-by-panel authoring rather than a token system. Fine for 10 pages. Fatal at 363 SKUs.

### 9.3 The verdict

**Competent restaurant marketing site; not a system.** It gets the emotional job done — appetite, clarity of action, a clean rhythm — through good photography and disciplined spacing. Underneath, it is a hand-assembled Elementor page with two conflicting design systems, no semantic hygiene, no accessibility, negligible structured data, and no product data model at all.

That last point is the one that governs the STS engagement: **eatazn never had to manage product data**, because Snappy manages it. STS has 363 SKUs, multi-dimensional variants (material × coating × profile × size × imperial/metric × packaging), two unit-of-measure regimes (by box vs per piece), and two price visibilities. **Copying eatazn's construction method would fail. Copying its module vocabulary and rhythm will succeed.**

---

## 10. Translation table — eatazn module → STS equivalent

| # | eatazn module | Verdict | STS equivalent |
|---|---|---|---|
| 1 | Header: logo L / nav C / **Order Now** pill R, `#93AF5E`, not sticky | **Adapt + fix** | Same geometry, STS red/black. Right side gets **two** actions: `Request a Quote` (ghost) + `Wholesale Login` (solid). **Make it sticky.** Add a part-number search field — B2B buyers arrive knowing `DHW611-xxx`. |
| 2 | Nav: Menu / Franchise / **Locations▾** / **Loyalty▾** / Blog / More Info▾ | **Restructure** | `Products▾` (mega-menu: Wheel Weights → Lead / Zinc / Steel → Clip-On / Adhesive; TPMS; Valves; Lug Nuts; Studs) / `Catalog PDF` / `About` / `Support▾` / `Contact`. Zero dead `href="#"` parents. |
| 3 | Hero: full-bleed autoplay video, dark overlay, **CTA only, no text** | **Adapt heavily** | Keep full-bleed scale and the single dominant CTA. **Add an H1, a value line, and a search box.** No video (client has none). Static warehouse/product hero + `Wholesale distributor of wheel accessories · 20+ years · Peachtree City, GA` + `95%+ of orders ship within 72 hours`. |
| 4 | Hero **ORDER NOW** button (`#f5c61c` pill, 30px, bottom-centre) | **Keep the pattern** | One dominant pill in STS red. Left- or centre-aligned under the H1, not floated at the bottom edge. Label: `Browse the Catalog` (public) / `Shop Wholesale` (logged in). |
| 5 | `/ordernow/` **six-location routing grid** | **Drop entirely** | Nothing. One warehouse, one price list. `Order Now` goes straight into the catalog. This is the brief's explicit "no store selector". |
| 6 | 3-up featured cards: image → name + **price** → description → **spec line** → CTA | **Keep — the single best pattern here** | 4-up **Shop by Category**: Clip-On Weights / Adhesive Tape Weights / TPMS Sensors / Valves & Lug Nuts. Card = image slot → category → `363 SKUs · from $X` → `Browse`. Spec line becomes `Lead · Zinc · Steel · coated & uncoated`. |
| 7 | The spec line itself (`21g PROTEIN \| 7g FIBER`) | **Keep verbatim as a pattern** | `1/2 oz · Zinc · Coated · 25 pcs/box` on every product card and PDP. Scannable, comparable, quantitative. |
| 8 | Brand story: eyebrow H6 → H1 → 3 paragraphs → square photo | **Keep, demote the H1** | `20+ years in wheel accessories` → `Now shipping nationwide from Peachtree City, Georgia` → the relocation story (Vancouver/Montreal → USA) → warehouse photo. H1 moves to the hero; this becomes H2. |
| 9 | Second 3-up product row with three different CTAs | **Replace** | 4-up **Why STS** proof row, one consistent CTA: `100% fill rate` · `95%+ shipped in 72 hrs` · `OEM-compliant coating, corrosion + car-wash resistant` · `EasyPeel tape — wider backing, faster removal`. This is the trust block eatazn has no equivalent of and B2B cannot skip. |
| 10 | 2-up photo tiles w/ dark inset panel (Catering / Locations) | **Keep the device, swap the payload** | Same tile treatment. Left: `Download the 31-page product catalog (PDF)`. Right: `Open a wholesale account — apply in 2 minutes`. These are STS's two highest-value conversions. |
| 11 | Rewards split banner (image L / copy + CTA R) → `gosnappy.io/rwa` | **Adapt; drop loyalty** | Same split geometry: `Already have an account? Log in for wholesale pricing.` → `Member Login`. No points, no loyalty programme. |
| 12 | Pearl Milk Tea full-bleed feature, cream overlay, 200px padding | **Optional / low priority** | One rotating **Featured Product or New Arrival** banner (e.g. coated zinc AWc series). Build it only if there is real photography to fill it, otherwise cut it — an empty 200px feature is worse than no feature. |
| 13 | 2-up conversion cards (Franchise / Contact), `1.1` hover scale | **Adapt; kill the scale** | `Become a Distributor` + `Technical Support — application charts, rim gauges, samples`. Subtle shadow/border lift, not a 10% scale. |
| 14 | Footer: 4 icon-box link columns + socials + copyright | **Keep structure, fix content** | Columns: `Products` / `Company` / `Account` / `Support`. **Add the NAP block** — `465 Hwy 74 South, Peachtree City, GA 30269` · `1-404-695-7300` · hours. Drop socials unless real accounts exist. No staff doors in the public footer. |
| 15 | `/locations/` Agile Store Locator (map, radius, directions) | **Drop entirely** | A single `Shipping & Warehouse` block on Contact. Optionally a static shipping-zone/transit-time graphic — a genuinely useful B2B substitute for a store map. |
| 16 | `/locations/{slug}/` × 7 detail pages | **Drop entirely** | One `Contact / Request a Quote` page. |
| 17 | `/menu/` long-scroll, 4 categories, anchor nav, no filters | **Keep item pattern, replace navigation** | 363 SKUs cannot long-scroll. Faceted catalog: filter by material (Pb/Zn/Fe) × coating × profile (REG/AW/MC/Tc/FNc/IAWc/AWc/MCc) × size (oz + gr) × packaging. Plus a **sortable table view** — B2B buyers want to compare part numbers in a grid, not scroll cards. |
| 18 | Menu item expandable nutrition detail | **Keep — upgrade to spec table** | PDP accordion: full spec table (part no., size oz/gr, pcs/box, boxes/case, coating, clip profile, application). TPMS gets torque `12.5 in-lbs (1.4 Nm)`, `315/433 MHz`, `-40 °C to 125 °C`, `5–8 yr battery`, plus Schrader/Dill cross-reference. |
| 19 | Uniform pricing across locations | **Keep — and make it the headline** | One nationwide wholesale price list. Explicitly not tiered by store, region or customer. Say so on the site; it is a differentiator. |
| 20 | `/franchise/` | **Adapt** | `Become a Dealer` — application + terms + credit-account request. |
| 21 | `/blog/` | **Keep, reframe** | `Tech Bulletins & Resources` — application charts, torque specs, TPMS relearn procedures, catalog downloads. Far stronger B2B SEO than a restaurant blog, and it feeds the "marketing support material" claim already in the catalog. |
| 22 | `/feedback/`, `/careers/`, eGift Cards, Loyalty | **Drop all** | None. |
| 23 | `/contact/` form (Name / Email / Phone / Comments) | **Expand** | `Request a Quote`: company, business type (tire shop / jobber / distributor), resale certificate no., part numbers + quantities, shipping ZIP. Qualifies the lead in one pass. |
| 24 | Snappy external commerce (`gosnappy.io/owa/...`) | **Drop — replace with real commerce** | On-site cart, guest checkout at retail, member checkout at wholesale, **per-piece vs per-box UoM handling** (lug nuts and valves price per piece; weights price per box), box/pallet quantity breaks, order history, reorder, invoices, credit terms. |
| 25 | Elementor hand-built pages | **Drop as a method** | Templated, data-driven PDPs from a SKU table. 363 hand-built Elementor pages is not a plan. |
| 26 | Yoast + one `Organization` JSON-LD node | **Keep Yoast, fix the schema** | `Organization` + `LocalBusiness` (Peachtree City NAP) + `Product`/`Offer` with `sku`/`mpn`/`brand` per SKU + `BreadcrumbList`. STS has real part numbers — use them. |
| 27 | Duplicate desktop/mobile header DOM | **Drop** | One responsive header. |
| 28 | Broken source-case headings fixed by `text-transform` | **Drop** | Author correct strings; CSS for display only. |
| 29 | Two palettes + four font families | **Drop** | One palette (STS red `#C8102E`-family, black, carbon/graphite, white), two families max. **Note: the catalog's green accent is a template default, not brand — do not carry it into the site.** |
| 30 | Spacing rhythm 104 / 80 / 64 px, 1200px container, pill buttons | **Keep wholesale** | Same rhythm, same container, same pill radius. Cheapest way to make STS feel like a sibling of eatazn — which is very likely what the client actually means by "the same overall model". |

---

## 11. Strategic judgement

### 11.1 What "the same overall model" should be interpreted to mean

The client is a restaurateur, not a web architect. When Alex says "follow the same overall model", the reliable reading is: **"make it feel like eatazn — same rhythm, same confidence, same one-button clarity."** He is describing the *feel of the homepage*, not endorsing an architecture.

Deliver that in the visual and narrative layer, where it is cheap and correct:
- same 104 / 80 / 64 vertical rhythm and 1200px container
- same pill buttons, single dominant CTA colour
- same hero → 3-up cards → story → proof → 2-up tiles → 2-up conversion → fat footer arc
- same photo-tile-with-dark-inset-panel device
- same spec-line-under-the-description card pattern

And silently do not inherit the architecture, because the architecture cannot satisfy the brief.

### 11.2 The three restaurant patterns that are actively wrong for STS

1. **Place as the primary organising axis.** Eleven of eatazn's 24 nav links are location names, and the primary CTA leads to a store picker. STS has one warehouse. Product taxonomy — material × coating × profile × size — must occupy that structural space. If we mirror eatazn literally, the most valuable navigation real estate on the site gets spent on a question STS's customers never ask.

2. **Emotion-first, proof-free selling.** eatazn's hero has zero words because appetite needs no argument. A tire shop's purchasing decision is the opposite: part-number match, price per box, stock status, lead time, freight. The hero must carry a headline, a shipping promise, and a search box. Every "sell the feeling" module we carry over must be paired with a proof module, or the site will read as a brochure by a company that does not understand its own buyer.

3. **Transactions offloaded to a third party.** Snappy owns eatazn's menu, prices, cart, accounts and reporting. The STS brief demands all of that in-house, plus admin-approved registration, gated wholesale pricing, credit terms and invoices. This is the hard requirement, and it is the one thing the reference site provides no guidance on whatsoever.

### 11.3 The build-method call

**Recommendation: WordPress is defensible, Elementor-as-catalog is not.**

The client's team knows WordPress and the same stack is already running eatazn, which has real value for handover. Keep WordPress + a lightweight theme if that familiarity matters. But the catalog layer must be **product data, not page data**: WooCommerce (with a wholesale/B2B pricing extension for the gated single-tier price list, role-based visibility, and admin-approved registration), or a purpose-built catalog with templated PDPs.

Hard constraints that make this non-negotiable:
- **363 SKUs.** Hand-building is out. Elementor's own homepage CSS shows values typed panel-by-panel; that method does not survive three orders of magnitude more pages.
- **Unit-of-measure split.** Weights and tapes sell by box (25 or 50 pcs) or roll (300/715 pcs); lug nuts (~70 DHW611-xxx part numbers) and valves sell **per piece**. The cart must model both. This is a data-model requirement that no page builder solves.
- **Two price visibilities.** Retail public + wholesale gated behind admin approval, on the *same* SKU, with **one** nationwide wholesale list. Role-based pricing, not a second catalog.
- **Client-supplied photography arriving later.** Needs a per-SKU upload path with enforced aspect ratio, naming convention, and required alt text — the exact discipline eatazn lacks.

Build modules 1–14 of the translation table as an Elementor-or-equivalent homepage that visually rhymes with eatazn. Build modules 17–18 and 24 as real commerce. Do not let the second borrow the construction method of the first.

### 11.4 Two open questions the reference site does not answer

- **Bilingual EN/中文.** eatazn is English-only despite a Beijing location and a Chinese-speaking owner. There is no precedent to follow here. If STS wants bilingual, decide **before** the SKU data model is finalised — retrofitting 363 SKUs × 2 languages afterwards is materially more expensive than designing for it up front.
- **Legacy-domain retirement.** `steadytiresupply.com` still carries the old phone `1-855-475-6868`, `info@steadytiresupply.ca`, and an ICP beian footer from the Chinese CMS. eatazn offers no pattern for this. Plan 301s from both legacy domains to `stsorder.com` at launch, and scrub the old phone/email/ICP artefacts — they are active trust-damage on a site claiming a US relocation.

---

## 12. Recommended STS homepage module order

Mirrors eatazn's arc, with the restaurant-specific slots swapped for B2B equivalents. Marked **[NEW]** where STS needs something eatazn has no counterpart for.

```
0  STICKY HEADER — logo L · Products▾ Catalog About Support Contact C ·
   [part-number search] [Request a Quote] [Wholesale Login] R          [NEW: search, dual CTA, sticky]
1  HERO — full-bleed static image, dark overlay
   H1 "Wholesale wheel accessories, shipped nationwide"
   sub "20+ years · 100% fill rate · 95%+ of orders ship within 72 hours"
   [Browse the Catalog]  [Download the Catalog PDF]                    [NEW: words in the hero]
2  SHOP BY CATEGORY — 4-up cards, image + name + "N SKUs · from $X" + Browse
3  BRAND STORY — eyebrow / H2 / relocation narrative / warehouse photo
4  WHY STS — 4-up proof row: fill rate · 72-hr shipping · OEM-compliant
   coating · EasyPeel tape                                             [NEW: the trust block]
5  TWO-UP TILES — [Download the 31-page catalog] | [Open a wholesale account]
6  WHOLESALE SPLIT BANNER — "One nationwide price list. No regional tiers."
   → [Member Login]
7  FEATURED PRODUCT — optional full-bleed; build only if photography exists
8  TWO-UP CONVERSION — [Become a Distributor] | [Technical Support & App Charts]
9  FAT FOOTER — Products / Company / Account / Support + NAP block
   (465 Hwy 74 South, Peachtree City, GA 30269 · 1-404-695-7300) + hours
```

---

## 13. Do-not-inherit checklist

Pin this to the build. Every item is a defect observed in the reference site.

- [ ] Hero with no H1, no headline, no value proposition
- [ ] More than one H1 per page
- [ ] Heading text authored in broken case and repaired by `text-transform`
- [ ] Empty or placeholder `alt` attributes (`alt="default-logo"`)
- [ ] Repeated identical link text (three links all named "EATAZN")
- [ ] Two colour palettes coexisting (theme default + real brand)
- [ ] More than two font families
- [ ] Misaligned breakpoints between theme and builder
- [ ] Dead `href="#"` navigation parents
- [ ] Non-sticky primary CTA
- [ ] Duplicate desktop/mobile header DOM
- [ ] Structured data limited to a bare `Organization` node
- [ ] Client-side-only pages that render empty to crawlers
- [ ] Product images filed as `LOGO-*.png` / `Untitled-design-*.png`
- [ ] Staff-only links in the public footer
- [ ] No address or phone in the footer
- [ ] Entry animations with no `prefers-reduced-motion` fallback
- [ ] Hover-scale effects that misfire on touch
- [ ] A full animation engine loaded to render one static asset
- [ ] Hand-typed spacing values instead of tokens
- [ ] Mixed aspect ratios inside a single card row
- [ ] Outbound transactional links over plain `http://`
- [ ] Previous-brand handles left live in the footer

---

*Teardown complete. Snapshot `_research/eatazn.html` (253 KB) + live fetches of `/`, `/ordernow/`, `/locations/`, `/locations/azn-south-peach-tree-city/`, `/menu/`, `/contact/` + Elementor bundles `post-18/2256/71/364.css`, 2026-07-24.*
