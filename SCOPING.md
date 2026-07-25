# STS — requirements discovery

For the scoping call with Alex. Everything below is written to be used in the meeting, not read
beforehand.

---

## The reframe to open with

Alex says "full e-commerce." In this trade that phrase almost always means something different from
what it means in retail, and getting it wrong is the difference between a build that fits his
business and one that his customers refuse to use.

**Tire shops do not check out with a credit card.** They call, they order on account, they get an
invoice, they pay net 30. The competitive research bears this out: the three biggest distributors in
the category — Myers, ATD, K&M — have **no public catalog and no cart at all.** They gate everything
behind an approved account and a phone call. The ones that do run real carts (Tire Supply Network,
A2Z, Denco) sell to the long tail at retail while their volume business still runs on terms.

So the first job of the call is to separate three things Alex is probably treating as one:

| | What it means | Who it serves |
|---|---|---|
| **A. Public catalog with prices** | Anyone can browse and see retail. No login. | New shops, price-checkers, Google |
| **B. Ordering** | A cart that produces an order the warehouse fulfils | Everyone |
| **C. Payment** | Money actually moving on the website | Mostly card-paying small accounts |

**A is built.** B is a small build. **C is where the cost, the compliance and the risk all live** —
and it is the piece his best customers are least likely to use.

If he only needs A + B, this is a much shorter project than he thinks.

---

## The one question that determines the scope

> **When a tire shop orders from STS today, what physically happens?**

Let him narrate the whole path: phone call, email, spreadsheet, rep, whatever it is. Then who prices
it, who checks stock, who confirms, who invoices, who chases payment.

The website should replace the slow parts of that path and leave the rest alone. Almost every scoping
mistake in B2B commerce comes from automating a step the business does not actually want automated.

**Listen specifically for:** does anyone at STS *approve or adjust* an order before it ships? If yes,
a real-time checkout is the wrong model and an order-request flow is the right one, which is
dramatically cheaper and matches how they already work.

---

## Decision tree

Each branch changes the build materially. Take one at a time.

### 1. Payment

- **Order request, invoiced out of band** — cart submits, warehouse prices and confirms, STS invoices.
  No card data, no PCI exposure, no gateway fees. *This is the recommended default.*
- **Card checkout for guests only**, terms for approved accounts. Stripe Checkout keeps card data off
  the site entirely (SAQ-A). Adds a gateway, refunds, chargebacks, receipts, tax.
- **Full card checkout for everyone** — most expensive, least used by the accounts that matter.

*Ask: what percentage of orders would he actually expect to be paid by card?* If the answer is under
about a fifth, C is a phase-3 feature, not a launch requirement.

### 2. Stock

- **No stock shown** — simplest, but it undercuts the fill-rate story.
- **Static in/out flag** maintained by STS.
- **Live quantity** — needs an inventory system to read from. *Ask what system, if any, runs the
  warehouse today.* If the answer is a spreadsheet, live stock is not a website project.

### 3. Freight

- Quoted separately after the order. *Recommended.*
- Flat rate or free over a threshold.
- Live carrier rating — needs dimensional weight per SKU, which we do not have and which is a
  meaningful data project on 370 parts.

### 4. Tax

Georgia origin, shipping to many states. Resale certificates matter here: most of his customers are
exempt, and collecting and storing those certificates is its own workflow. *Ask whether STS is
currently registered in states beyond Georgia.* This is a question for his accountant, not for us.

### 5. Who maintains the catalog

- STS edits prices and products themselves through an admin. *Recommended — otherwise every price
  change is a support ticket.*
- We maintain it. Cheaper to build, worse to live with.

### 6. Order minimums and terms

Minimum order value, minimum per line, who qualifies for net 30, what credit limit, who approves.
Currently unknown and it blocks member checkout.

---

## What he does not need to decide

These are settled; tell him rather than asking.

- English only at launch.
- One nationwide price list, not tiered by customer.
- No store or region selector.
- Retail public, wholesale gated.
- Design, palette, typography — approved.

---

## The four things still blocking us

Bring these regardless of where the scope conversation lands.

1. **Real MSRP.** Every retail price on the preview is derived from his wholesale figure and is a
   placeholder. Nothing ships until he sets real retail. *Highest priority by a distance.*
2. **The 72-hour claim.** His catalog scopes it to the closed Canadian warehouses. Does Peachtree
   City hit it? Until he confirms, we print no number.
3. **TPMS sensors, service kits, truck valves, tire studs.** The printed catalog sells them; the
   price list contains **zero** of them. Are they stocked in Georgia or not?
4. **Application-chart licensing.** The fitment guide is the single best feature on the site and no
   competitor has one. Its data carries a Wegmann liability notice. Is STS licensed to publish it?

---

## Rough shape of the work

Relative sizing, for pricing the conversation — not a quote.

| Phase | What it adds | Relative size |
|---|---|---|
| **1 — done** | Catalog, search, fitment guide, cart, design | shipped |
| **2 — the real one** | Accounts with approval, gated wholesale pricing, order submission that actually delivers, admin for products/prices/images, order history and reorder | the bulk of the remaining work |
| **3 — payments** | Card checkout, terms, credit limits, invoices, tax | roughly half of phase 2 again, and only if the answer to §1 says so |
| **4 — the moat** | Cross-reference lookup, part-code builder | small, high leverage, additive |

Phase 2 running cost sits inside the Firebase free tier. Realistically a few dollars a month, which
is worth saying out loud because clients assume otherwise.

---

## How to handle the test order today

He can place one. The cart produces a complete, formatted order request with correct per-box and
per-piece figures, and hands it to him as a pre-filled email he can send.

**Say plainly that the site does not transmit it yet, and that the prices on it are placeholders.**
That is now stated on screen too, so there is no way for him to mistake a preview for a live store —
which matters, because the fastest way to lose this project is for him to forward the link to a real
customer who quotes a price off it.
