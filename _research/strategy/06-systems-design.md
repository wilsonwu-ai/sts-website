# Design: Steady Tire Supply — wholesale commerce platform

**Status:** design-first doc, pre-build. Supersedes ad-hoc decisions in the in-flight code.
**Author:** systems design pass, 2026-07-24
**Inputs:** client brief · `01-competitor-landscape.md` · `02-eatazn-teardown.md` · `03-best-in-class.md` · `04-seo-ia.md` · `data/products.json` (370 SKUs, built) · `data/data-quality-report.md`
**Scope:** architecture only. Visual design, copy and SEO content live in the docs above.

---

## 0. Decision summary (read this if you read nothing else)

| # | Decision | One-line rationale |
|---|---|---|
| D1 | **Catalog stays static.** 370 SKUs ship as build-time JSON, forever — not fetched from Firestore. | 202 KB raw → **9.1 KB gzipped**. Faster than any database, free, perfectly indexable, works with zero backend. |
| D2 | **Firestore holds only what must be live:** wholesale price book, members, applications, orders, per-SKU retail/stock/image overrides. | The dynamic surface is ~5% of the data. Don't pay database costs for the other 95%. |
| D3 | **Wholesale prices live in exactly one Firestore document** (`priceBooks/current`, ~6.7 KB), read only after an *approved-member* rule check. Never in the repo, never in the bundle, never in any build artifact. | One read per member session. A single doc physically enforces the brief's "ONE unified nationwide price" rule — per-customer pricing cannot creep in later. |
| D4 | **Firebase Auth self-signup is OFF. Permanently.** Applications are unauthenticated writes to a `applications` collection; Auth users are created by the Admin SDK *only after* a human approves. | Kills the known trap: with self-signup on, "authenticated" ≠ "entitled", and one sloppy `request.auth != null` rule leaks the price list. With it off, **authenticated ≡ approved**. |
| D5 | **Retail price must be an independent MSRP list from the client.** It currently is not — see §4.1.1, a live P0. | A single global multiplier makes the "private" wholesale list 100% recoverable by division. |
| D6 | **Cart units are always physical containers** (box / bag / roll). Price is *displayed* in the client's quoting basis (per box or per piece) but the orderable unit is never a fraction of a pack. | Resolves the whole UoM problem with one invariant instead of per-category special cases. Lug nuts are quoted per piece but ship in bags of 10 or 40. |
| D7 | **Orders are never written directly by the client.** Phase 1 = create-only `orderRequests` (unpriced). Phase 2+ = a single `submitOrder` callable that re-prices server-side, assigns the order number, and is idempotent on a client-generated UUID. | Firestore rules cannot recompute a 30-line order against the price book (10-`get()` ceiling). Server-side re-pricing is the only correct answer. |
| D8 | **Payments phase in: quote-request → Net-terms-on-account + Stripe Checkout for guests → stored methods & credit limits.** Freight is quoted separately, never calculated at checkout. | B2B trade buyers want POs and terms. Lead/steel weights are dense freight; real-time rating is a project of its own and every competitor punts on it too. |
| D9 | **One codebase, two deploy targets**, switched by `VITE_DEPLOY`. The GitHub Pages approval build is `noindex` + `robots: disallow` + no sitemap. | An indexed `github.io` staging copy would be a duplicate-content own-goal against the migration plan in `04-seo-ia.md`. |
| D10 | **Scale is a non-problem. Spend the whole engineering budget on correctness and operability.** Estimated steady-state: ~0.1 peak QPS, entire system inside the Firebase free tier (§2). | The risks here are a leaked price list, a wrong unit of measure, and a client who can't update a price — not throughput. |

---

## 1. Problem, requirements, constraints

### 1.1 What this system is

A wholesale distributor's product catalog and ordering front end, with two audiences on one domain:

1. **Public / trade prospect.** Finds a part (by part number, by browsing, or by spec), sees a retail price, can buy as a guest or ask for a quote.
2. **Approved trade member.** Signs in, sees the single nationwide wholesale price list, orders in bulk against terms, sees order history and invoices.

Plus a third audience the brief buries but which determines whether the project survives handover:

3. **The client's own non-technical operator**, who must change a price, mark something out of stock, and upload a photo — without calling us.

### 1.2 Functional requirements (ruthlessly scoped)

**FR1 — Find the part.** Faceted catalog + instant part-number search over the full 370-SKU index. Family PDPs with variant tables (~120 pages, not 370 — per `04-seo-ia.md`).
**FR2 — Two price tiers, one of them secret.** Guests see retail. Approved members see wholesale. An unauthenticated visitor must not be able to obtain the wholesale list.
**FR3 — Account lifecycle with a human approval gate.** Apply → review → approve/reject → the approval is what unlocks wholesale visibility. Revocable.
**FR4 — Cart and order capture that gets units of measure right.** Boxes, bags, rolls, strips, pallets; per-box vs per-piece pricing; the same part number at two pack sizes.
**FR5 — Self-service admin.** SKU/price/stock/image editing by a non-technical operator, with a bulk path that reuses the spreadsheet they already maintain.

### 1.3 Non-functional requirements

| NFR | Target | Why |
|---|---|---|
| Wholesale price confidentiality | Not obtainable by an unauthenticated party through any published artifact | The client's core commercial asset. This is the project's highest-severity risk. |
| Hosting | Static-only for Phase 1 (GitHub Pages), portable to any static host after | Hard constraint. No server, no SSR, no server-side secrets. |
| First contentful paint | < 1.5 s on 4G, catalog interactive < 2.5 s | Competitors are on EOL PHP and Volusion. Speed is a cheap, visible differentiator. |
| Price correctness | A displayed price is either right or absent. Never a fallback. | If Firestore is unreachable, a member must **not** silently see retail styled as wholesale. |
| Availability | Static tier ~100% (CDN). Dynamic tier degrades gracefully. | Catalog browsing must survive a Firebase outage. |
| Operability | Client can change any price and any image without a developer | The difference between a delivered project and a maintained one. |
| Cost | < $10/month at year-1 volume | It's a distributor, not a startup. |

### 1.4 Constraints and assumptions

- **Hard:** Phase 1 deploys to GitHub Pages on `wilsonwu-ai` (personal). Static files only.
- **Hard:** stack is Vite + React + Tailwind + Firebase (Auth + Firestore + Storage + Functions), matching Wilson's proven ambassador-program deployment.
- **Assumption:** Firebase web config (`apiKey`, project id) is **public by design** and may be committed. It is an identifier, not a credential. The security boundary is Firestore/Storage rules + App Check — *not* config secrecy. This is what makes a static host viable at all.
- **Assumption (needs client confirmation):** ~50–200 approved members in year 1; 100–400 orders/month; 1,000–3,000 public sessions/month rising with SEO.
- **Out of scope:** ERP/WMS integration, real-time freight rating, multi-warehouse inventory, bilingual EN/中文 (deferred per `01`/`04`), the cross-reference and YMM application-guide tools (Phase 4 moat features, designed for but not built yet).

---

## 2. Estimation (show the math)

### 2.1 Payload

| Artifact | Raw | Gzipped | Notes |
|---|---:|---:|---|
| `products.json` (370 SKUs, all public fields) | 202,462 B | **9,143 B** | 22:1 — the data is extremely repetitive (same 8 series × 12 sizes × 3 materials). |
| `categories.json` | 1,120 B | 502 B | |
| Wholesale price map, compact `{sku: price}` | 6,675 B | 1,720 B | Fits a single Firestore doc 150× over (1 MiB limit). |

**Conclusion:** shipping the entire catalog to every visitor costs ~9 KB — less than one product photo. Any architecture that fetches the catalog from a database at runtime is strictly worse on latency, cost, offline behaviour and SEO. D1 is not a close call.

### 2.2 Traffic and Firestore reads

```
Public sessions          3,000 / month  ≈ 100/day  ≈ 0.001 QPS avg, ~0.1 QPS peak
Member sessions            200 / month  ≈   7/day
Orders                     400 / month  ≈  13/day
Admin sessions              60 / month

Reads per member session:
  1  members/{uid}        (rule get, billed)
  1  priceBooks/current   (the whole price list)
  1  catalog/live         (retail/stock overrides delta, also read by guests)
  = 3 reads/session  →  ~21 reads/day  →  ~630/month

Guest session reads: 1 (catalog/live)          → ~3,000/month
Order writes: 13/day × ~3 docs (order, counter, notification) → ~1,200 writes/month
Firestore free tier: 50,000 reads/day, 20,000 writes/day.
Utilisation: reads ≈ 0.2% of free tier. Writes ≈ 0.2%.
```

### 2.3 Storage and bandwidth

```
Images: 370 SKUs × 4 renditions × ~120 KB avg WebP ≈ 178 MB   (free tier 5 GB)
Hosting egress: 3,200 sessions × ~600 KB          ≈ 1.9 GB/mo (free tier 10 GB)
Functions: ~2,000 invocations/month                            (free tier 2M)
```

**Cost verdict:** the whole of Phase 2 sits inside the Firebase free tier. Blaze plan is required only because Cloud Functions demand it; realistic bill **$0–3/month**. Say this to the client — "your website costs less than one box of wheel weights per year to run" is a good line and it happens to be true.

### 2.4 What the numbers rule out

No CDN tier beyond the host's default. No caching layer. No sharding, no queues, no read replicas, no search service (Algolia/Typesense) — 370 records fuzzy-matched client-side beats a network round trip every time. **Any component justified by "scale" in this project is cargo cult.** The design budget goes entirely to §4.1 (price confidentiality), §4.3 (UoM correctness) and §4.6 (operability).

---

## 3. High-level architecture

### 3.1 Diagram

```
                        BUILD TIME                                RUN TIME
 ┌──────────────────────────┐
 │ STS PRICING.xlsx         │  (client's own worksheet)
 │  430 rows                │
 └────────────┬─────────────┘
              │ scripts/build_catalog.py  (validate, correct, log)
              ▼
    ┌─────────────────────┐        ┌──────────────────────────────┐
    │ data/products.json  │        │ wholesale.private.json        │
    │ data/categories.json│        │  ── NEVER enters the repo ──  │
    │ (public fields only)│        └──────────────┬───────────────┘
    └──────────┬──────────┘                       │ seed script (Admin SDK,
               │ vite build                       │ service account, one-off)
               ▼                                  ▼
    ┌──────────────────────┐            ┌───────────────────────────┐
    │  dist/  static bundle│            │ Firestore                 │
    │  ~9 KB catalog gz    │            │  priceBooks/current  🔒   │
    └──────────┬───────────┘            │  members/{uid}       🔒   │
               │ deploy                 │  applications/{id}   ✏️   │
      ┌────────┴────────┐               │  orders/{id}         🔒   │
      ▼                 ▼               │  products/{sku}      👁   │
 GitHub Pages     stsorder.com          │  catalog/live        👁   │
 (approval,       (production,          │  auditLog/{id}       🔒   │
  noindex)         Firebase Hosting)    └───────────┬───────────────┘
      │                 │                           │
      └────────┬────────┘                           │
               ▼                                    │
        ┌────────────────┐   ID token + App Check   │
        │  React SPA     │◄─────────────────────────┘
        │  (browser)     │
        │                │   callable HTTPS
        │                │◄───────────────► ┌────────────────────────┐
        └────────────────┘                  │ Cloud Functions        │
               │                            │  approveApplication    │
               │ Storage (public read)      │  submitOrder           │
               ▼                            │  setMemberStatus       │
        ┌────────────────┐                  │  publishPriceBook      │
        │ product images │                  │  onImageUpload (trig)  │
        └────────────────┘                  └────────────────────────┘

  🔒 = rule-gated (approved member / admin)   ✏️ = create-only, unauthenticated
  👁 = public read
```

### 3.2 Request trace 1 — an approved member opens a product page

If I can't narrate this end to end, the design has a hole. So:

1. Browser hits `https://stsorder.com/products/reg-025-pb`. Firebase Hosting serves `index.html` (rewrite-all-to-index; on GH Pages, `404.html` bounces it — §4.8). **TTFB ~40 ms from CDN edge.**
2. React boots. `catalog.js` already has all 370 SKUs (they're in the JS chunk, 9 KB gz). The PDP renders **immediately** with name, specs, pack, and retail price. No spinner, no fetch. This is the whole point of D1.
3. In parallel, `AuthProvider` calls `onAuthStateChanged`. The Firebase SDK restores the persisted session and refreshes the ID token.
4. Token carries `role: 'member'`. The UI flips to "member mode" optimistically — but **does not display a wholesale price yet**, because the claim is a UX hint, not the authority (§4.1.4).
5. `PriceBookProvider` issues one `getDoc(priceBooks/current)`. Rules evaluate: is there a `members/{uid}` doc, and is its `status == 'approved'`? Two document accesses, ~60 ms.
6. Doc returns `{version: 14, prices: {"REG-025-Pb": 3.08, ...}}` — 6.7 KB, ~1.7 KB on the wire. Held in memory + Firestore's local cache for the session.
7. Every price in the app re-renders through the single `priceFor(product)` function. Per-piece and per-box are both shown (`$3.08/box · $0.062 ea`).
8. `catalog/live` (public) is read once and overlays any retail price, stock status or image the client changed since the last build.

**Failure branch:** step 5 fails (offline, rules changed, membership revoked). The app shows retail with an explicit `Wholesale pricing unavailable — showing list price` banner and **disables order submission**. It never silently degrades a member to retail while the UI still says "member".

### 3.3 Request trace 2 — a shop applies for a trade account

1. Guest fills `/become-a-dealer`. No Auth involved — there is no signup.
2. Client writes `applications/{uuid}` directly to Firestore. Rules allow `create` only: every field validated, every string length-capped, `status` forced to `'new'`, `createdAt == request.time`. App Check blocks scripted spam.
3. Admin sees it in `/admin/applications` (rule: admin claim only).
4. Admin clicks **Approve**. Callable `approveApplication({applicationId})` → verifies the caller's admin claim → `admin.auth().createUser()` → `setCustomUserClaims({role:'member'})` → writes `members/{uid}` with `status:'approved'` → generates a password-set link → emails it → writes `auditLog`.
5. Applicant sets a password, signs in, and is an approved member from their first authenticated millisecond. **There is no such thing as a signed-in unapproved user.**

### 3.4 Request trace 3 — the client changes a price

1. Admin opens `/admin/pricing`, drops in the updated `STS PRICING.xlsx`.
2. Parsed **in the browser** (SheetJS). No upload of the wholesale list to any third party.
3. Diff table renders: `47 changed · 3 new · 1 removed`, old → new, with % delta, and any row that would produce a wholesale price above retail flagged red.
4. Admin clicks **Publish**. Callable `publishPriceBook({prices, note})` → validates → writes `priceBooks/v15` **and** `priceBooks/current` in one batch → writes `auditLog`.
5. Every member's next page load reads v15. No rebuild, no deploy.
6. Rollback = one click; `priceBooks/v14` is still there.

---

## 4. Deep dives

## 4.1 THE GATED-PRICING PROBLEM

This is the central architectural problem in the brief and it deserves to be solved properly rather than gestured at.

### 4.1.1 🔴 P0 — the current build leaks the entire wholesale price list

Before designing anything, the in-flight implementation has to be corrected. Two independent leaks, both measured against the real files:

**Leak A — the retail price is the wholesale price times a published constant.**

`scripts/build_catalog.py` derives every public retail price as `wholesale × RETAIL_MULTIPLIER` where `RETAIL_MULTIPLIER = 1.35`. `data/wholesale.private.json` is correctly gitignored — and completely pointless, because:

```
Recovering wholesale = round(priceRetail / 1.35, 2):
  370 of 370 SKUs recovered to within one cent.   ← 100.0%
```

Gitignoring the wholesale file while publishing a linear transform of it is security theatre. Anyone who reads one price sheet, one invoice, or simply guesses round multipliers between 1.2 and 1.6 recovers the client's entire cost structure with a spreadsheet formula.

**Leak B — the "demo" member discount reproduces the real wholesale price.**

`src/context/AccountContext.jsx` sets `DEMO_MEMBER_DISCOUNT = 0.26`. But `1 − 1/1.35 = 0.2593`. So:

```
demo member price = retail × 0.74 vs. the real wholesale price:
  173 of 370 SKUs match to the cent exactly  (46.8%)
  315 of 370 SKUs match within one cent      (85.1%)
```

The approval build, as currently written, renders the client's real trade price list in the browser and labels it "demonstration pricing".

**Required corrections (all one-liners, all before any deploy):**

| # | Change | Where |
|---|---|---|
| C1 | Ask the client for a real MSRP / list-price column. Retail must be an **independent commercial decision**, not a function of cost. This is the only complete fix. | Client, P0 |
| C2 | Until C1 lands: per-category multipliers (not one global constant) + round to a charm ending. Recovery then yields a band, not a number. Enforce monotonicity across each size ladder after rounding. | `build_catalog.py` |
| C3 | Demo member pricing in Phase 1 must use a **per-SKU pseudo-random discount in an 18–32% band, seeded off the SKU** — deterministic (so screenshots are stable) but not invertible, and never equal to the true discount. | `AccountContext.jsx` |
| C4 | Move `wholesale.private.json` **out of the working tree** (e.g. `~/.sts-secure/`), referenced by env var. A gitignored file inside the repo is one `git add -f` or one `zip -r` away from publication — precisely the `functions.zip` incident already on record in the ambassador project. | repo hygiene |
| C5 | Add a build-time assertion that greps `dist/` for known wholesale values and **fails the build** if any appear. | `scripts/verify_no_leak.py` |

C2's residual is honest and must be written down: **relative** price structure across the catalog still leaks (that's unavoidable — retail must be monotonic in cost), and one known wholesale/retail pair reveals that category's multiplier. Only C1 removes the derivation channel entirely.

```python
# scripts/verify_no_leak.py — runs in CI after `vite build`, exits non-zero on a hit.
import json, os, sys, pathlib

secure = pathlib.Path(os.environ["STS_WHOLESALE_FILE"])          # outside the repo
prices = {r["sku"]: r["priceMember"] for r in json.loads(secure.read_text())}

blob = "".join(
    p.read_text(errors="ignore")
    for p in pathlib.Path("dist").rglob("*")
    if p.is_file() and p.suffix in {".js", ".json", ".html", ".css", ".map"}
)

# A wholesale figure appearing verbatim next to its own SKU is conclusive.
hits = [sku for sku, price in prices.items() if f'"{sku}"' in blob and f"{price:.2f}" in blob]
if hits:
    sys.exit(f"LEAK: {len(hits)} wholesale prices reachable in dist/ (e.g. {hits[:5]})")
print(f"clean: 0 of {len(prices)} wholesale prices found in dist/")
```

### 4.1.2 Threat model

Naming the adversaries, because "make it secure" is not a requirement.

| ID | Adversary | Capability | In scope? |
|---|---|---|---|
| **T1** | Competitor / anonymous visitor | Opens devtools, reads the JS bundle, pulls every network response, runs `curl` against any endpoint they can see | **Yes — primary.** Must obtain nothing. |
| **T2** | Someone who signs up for an account | Creates an account, gets `request.auth != null`, tries every collection | **Yes.** Must obtain nothing. This is the trap that bit the ambassador project. |
| **T3** | Derivation attack | Has the public retail list; computes wholesale from it | **Yes — currently succeeding (§4.1.1).** |
| **T4** | Search engine / LLM crawler | Indexes anything server-rendered or linked | **Yes.** Trivially handled: nothing is server-rendered, member routes are `noindex` + `robots.txt` disallow, `Offer.price` in JSON-LD is always the retail price (per `04-seo-ia.md`). |
| **T5** | Approved member exfiltrating the list | Signs in legitimately, dumps the price book, forwards it to a competitor | **No — undefendable, by design.** They are entitled to the list; STS emails it as a PDF anyway. Mitigate commercially (approval diligence, terms of use) and by audit, not by engineering. |
| **T6** | Stolen ID token replayed outside the app | Lifts a token from a member's browser, scripts against Firestore | **Partially.** App Check raises the cost; a determined attacker with browser access wins. Accepted. |
| **T7** | Insider / anyone with Firebase console access | Reads everything | **No.** Console access = full access. Control is IAM discipline: two named admins, no shared logins, MFA on the Google accounts. |

**The security objective, stated precisely:** *the wholesale price list must not be obtainable by anyone who has not been individually approved by a human at STS.* Not "unbreakable" — obtainable only through an identified, revocable, audited account.

### 4.1.3 Where the wholesale price lives — the four candidates

| Option | How it works | Verdict |
|---|---|---|
| **A. In the bundle, obfuscated** (encrypted blob, key fetched after "login") | Prices ship to everyone; JS decrypts for members | ❌ **Reject.** The key is in the client. This is DRM against someone holding the player. Also it means client price changes need a redeploy. |
| **B. Firestore, single price-book doc, rule-gated** | `priceBooks/current` = `{sku: price}`; rules require an approved `members/{uid}` doc | ✅ **Recommended.** 1 doc read/session, ~1.7 KB on the wire, offline-cached by the SDK, live-updatable by the client, no server. Structurally enforces "one nationwide price". |
| **C. Firestore, one doc per SKU in a `memberPrices` collection** | 370 docs, same rules, `list` capped via `request.query.limit` | ⚠️ **Rejected as the default.** 370× the reads, 370× the latency for the same data, and the query-limit "protection" is meaningless when a legitimate member is entitled to all 370 anyway. Only worth it if per-SKU read auditing becomes a requirement. |
| **D. Cloud Function `getPriceBook` callable** | Function checks auth + approval, returns prices, writes an access log, rate-limits per uid | ⚠️ **Phase 3 upgrade, not the default.** Buys real per-access auditing and per-uid rate limiting; costs a cold start (~800 ms–1.5 s) on the critical path, loses offline caching and realtime updates, and adds a component that can fail independently. Adopt **only** if the client asks "who downloaded my price list and when". |

**Chosen: B, with D pre-planned.** The read path is a single function (`usePriceBook()`), so swapping B for D later is a ~20-line change with no call-site churn.

### 4.1.4 The rule that does the work

Two authorities, deliberately:

- **The `members/{uid}` document is the authority.** Rules read it on every price-book access. Revocation is therefore **immediate** — flip `status` to `suspended` and the very next read fails.
- **The custom claim (`role: 'member'`) is a UX hint only.** Claims are baked into the ID token for up to **60 minutes**; a claim-only rule would leave a revoked member with up to an hour of continued access. The claim is used for cheap UI decisions (show the portal nav) and for Storage rules where a `get()` is unavailable.

Cost of that choice: one extra billed document read per member session (~7/day). Worth it a thousand times over for instant revocation.

### 4.1.5 Defence in depth

1. **App Check enforced** on Firestore, Storage and Functions (reCAPTCHA Enterprise for web). Blocks the easy T6/T1 case: someone scripting the Firestore REST API from outside a real browser session.
2. **No `list` surface on pricing.** The price book is a single document at a known path. There is no query to enumerate, no pagination to walk.
3. **Rules deny by default**, catch-all `match /{document=**} { allow read, write: if false; }` at the bottom (ambassador-program precedent).
4. **`noindex` on every `/account/*` route**, `Disallow: /account/` in `robots.txt`, and wholesale prices never appear in JSON-LD, meta tags, or the initial HTML.
5. **Cloud Audit Logs (Data Access) for Firestore** — off by default and billable; enable if T5 audit ever matters.
6. **The approval gate is the real control.** Every additional approved account is a permanent copy of the price list in someone else's hands. Approval diligence (resale certificate, EIN, verifiable business address) is a *security control*, not paperwork. Say this to the client in those words.

### 4.1.6 Residual risk — stated plainly for the client

| Risk | Severity | Status |
|---|---|---|
| An approved member copies the list to a competitor | High likelihood, moderate impact | **Accepted.** Undefendable; identical to emailing a PDF price sheet, which is current practice. Mitigate with approval diligence + terms. |
| Wholesale derived from retail via the multiplier | **Currently certain** | **Open — P0.** Fixed by C1/C2 (§4.1.1). |
| Stolen session token scraped from a real browser | Low likelihood, moderate impact | Mitigated by App Check; not eliminated. |
| Firebase console compromise | Low likelihood, total impact | IAM discipline + MFA. Out of application scope. |
| Relative price structure inferable from retail | Certain | **Accepted.** Retail must track cost; this is unavoidable in any two-tier model. |

---

## 4.2 MEMBER REGISTRATION + ADMIN APPROVAL

### 4.2.1 The self-signup trap, addressed head-on

The known failure from the ambassador project: Firestore rules were written as `isStaff() = request.auth != null`, and the *actual* residual control turned out to be the Firebase Auth signup policy — leave self-signup on and any stranger who signs up can read gated data.

Two structural fixes, applied together:

**Fix 1 — turn self-signup off, and never turn it on.**
Firebase Console → Authentication → Settings → User actions → uncheck **"Enable create (sign-up)"**. Client-side `createUserWithEmailAndPassword` then fails with `auth/admin-restricted-operation`. Auth users can only be created by the Admin SDK, i.e. by our `approveApplication` function, i.e. only after a human approves.

Consequence: **authenticated ≡ approved.** The entire class of "signed-in but not entitled" bugs stops existing. That is worth far more than any single rule.

**Fix 2 — never write `request.auth != null` as an authorization predicate.**
Rules use `isApprovedMember()` / `isAdmin()`, both of which read the `members/{uid}` document. A grep for `auth != null` in `firestore.rules` should return only the definition of `isSignedIn()`, which is used exclusively as a null-guard inside the other two.

**Verification, not intention.** Both controls are checkable and belong in the launch checklist:

```bash
# Must fail with auth/admin-restricted-operation.
curl -s -X POST "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${VITE_FIREBASE_API_KEY}" \
  -H 'Content-Type: application/json' \
  -d '{"email":"selfsignup-probe@example.com","password":"Passw0rd!123","returnSecureToken":true}' \
  | grep -q "ADMIN_ONLY_OPERATION" && echo "PASS: self-signup disabled" || echo "FAIL: SELF-SIGNUP IS ON"
```

Run it in CI against production weekly. A console toggle someone can flip back deserves a monitor.

### 4.2.2 Account lifecycle

```
                    ┌──────────────────────────────────────────────┐
   public form      │  applications/{id}                           │
   (no auth)  ─────►│  status: 'new'                               │
                    └───────────────┬──────────────────────────────┘
                                    │ admin opens /admin/applications
                                    ▼
                            ┌───────────────┐
                            │ 'in_review'   │  (admin claims it; optimistic lock)
                            └───┬───────┬───┘
                    approve ────┘       └──── reject
                        │                        │
                        ▼                        ▼
        callable approveApplication      status:'rejected' + reason
        ├─ verify caller isAdmin         email sent, no Auth user created,
        ├─ admin.auth().createUser()     application retained 24 months
        ├─ setCustomUserClaims(member)
        ├─ members/{uid} status:'approved'
        ├─ generatePasswordResetLink → email
        └─ auditLog entry
                        │
                        ▼
              ┌───────────────────┐   admin action    ┌──────────────┐
              │ member: approved  │◄─────────────────►│  suspended   │
              └─────────┬─────────┘                   └──────────────┘
                        │  effective IMMEDIATELY (rules read the doc, not the token)
                        ▼
                    ┌────────┐
                    │ closed │  Auth user disabled + refresh tokens revoked
                    └────────┘
```

**States:** `new → in_review → approved | rejected`; members then `approved ⇄ suspended → closed`.

**Why applications are a separate collection from members:** an application is unauthenticated PII (business name, EIN, phone, references). It gets the ambassador-program treatment — public `create` only, validated and length-capped, never publicly readable. A member document is authenticated, owner-readable, and admin-writable. Different lifecycles, different rules, different retention. Don't merge them.

**Claim propagation gotcha.** After `setCustomUserClaims`, an already-signed-in client keeps the old token for up to an hour. Since the account doesn't exist until approval, this only matters on re-approval after suspension — handled by calling `getIdToken(true)` on sign-in and on any 403 from a gated read.

**Admin bootstrap.** The first admin claim is set by a one-off Node script using a service-account key, run locally by Wilson, documented in `docs/RUNBOOK.md`. There is **no** self-service path to `role: 'admin'` — no rule, no function, no console field. Second admin created by the first, via `setMemberStatus`.

---

## 4.3 DATA MODEL

### 4.3.1 The unit-of-measure problem, and the invariant that kills it

The catalog mixes four selling shapes:

| Category | SKUs | Client quotes price per | Physically shipped as | Example |
|---|---:|---|---|---|
| Clip-on weights | 240 | **box** | box of 25 or 50 pcs | `REG-025-Pb` — $4.16/box, 50 pcs |
| Adhesive weights (strip boxes) | 12 | **box** | box of 52 / 28 / 24 / 16 strips | `PC025-52FE/USA Gp Lp` — $29.88/box |
| Adhesive weights (rolls) | 5 | **roll** | 300 or 715 pc roll | roll |
| TPMS + valves | 48 | **piece** | bag of 100, 10 bags/case | `TR413` — $0.20 ea |
| Lug nuts | 65 | **piece** | bag of 10 **or** 40 | `DHW611-008` — $1.34 ea |

Naive carts get this wrong in two specific ways: they let you order 7 lug nuts (impossible — they come in bags of 10), and they show "$4.16" next to a wheel weight without saying whether that's one weight or fifty.

**The invariant (D6):**

> **A cart quantity is always a count of physical containers.** One "1" in the cart is one box, one bag, or one roll — never a loose piece, never a fraction of a pack.
> **Every price is displayed twice**: in the client's quoting basis, and per piece.

That single rule resolves every case:

```
REG-025-Pb   qty 2  →  2 boxes  =  100 pcs   $4.16/box  ·  $0.083 ea    line $8.32
DHW611-008   qty 2  →  2 bags   =   20 pcs   $1.34 ea   ·  $13.40/bag   line $26.80
DHW611-008-40 qty 2 →  2 bags   =   80 pcs   $1.34 ea   ·  $53.60/bag   line $107.20
TR413        qty 1  →  1 bag    =  100 pcs   $0.20 ea   ·  $20.00/bag   line $20.00
```

No impossible quantities are representable. Fulfilment reads container counts, which is what the warehouse picks. Trade buyers still compare on the per-piece number, which is what they actually buy on. And the pallet/case case is the same mechanism one level up (`pack.perCase`, `pack.casesPerPallet`).

**The same part number at two pack sizes** (7 lug nut part numbers appear as both 10-pc and 40-pc bags): `sku` is unique and disambiguated (`DHW611-008`, `DHW611-008-40`); `partNumber` is **not unique** and is the customer-facing identifier. Consequences to build for:

- Search must **deduplicate by `partNumber`** and present a pack chooser, not two near-identical results.
- The PDP is one page per `partNumber` with a pack selector; the URL uses the base part number.
- Unit price is identical across pack sizes (verified in the data — both `DHW611-008` rows are $1.34 ea); only the order multiple differs. Don't model pack size as a price dimension.
- Any code doing `Map(products.map(p => [p.partNumber, p]))` silently drops 7 SKUs. Write the collision test.

### 4.3.2 Firestore collections

```
catalog/live                      ← public: overrides applied since the last build
categories/{slug}                 ← public (mirrors static; static wins for rendering)
families/{familySlug}             ← public: PDP-level content, SEO copy, hero image
products/{sku}                    ← public: everything EXCEPT the wholesale price
priceBooks/current                ← 🔒 approved members + admin
priceBooks/{versionId}            ← 🔒 admin only (history / rollback)
members/{uid}                     ← 🔒 owner + admin
members/{uid}/addresses/{id}      ← 🔒 owner + admin
applications/{id}                 ← ✏️ public create; 🔒 admin read
inquiries/{id}                    ← ✏️ public create; 🔒 admin read  (contact / quote requests)
orderRequests/{id}                ← ✏️ public create (Phase 1 only, unpriced)
orders/{orderId}                  ← 🔒 owner read, function-only write
counters/orders                   ← 🔒 function-only
auditLog/{id}                     ← 🔒 admin read, function-only write
config/site                       ← public: NAP, hours, banner, feature flags
```

### 4.3.3 Document shapes

```jsonc
// products/{sku} — sku is the document id. Public. NO wholesale price, ever.
{
  "sku": "DHW611-008-40",
  "partNumber": "DHW611-008",        // NOT unique — 7 collisions by design
  "familySlug": "lug-nuts-21-hex-14x15",
  "name": "21 HEX Lug Nut, 14x1.5, 44.5mm",
  "category": "lug-nuts",
  "subcategory": "lug-nuts",

  // ---- the UoM block: the most important object in the schema ----
  "priceBasis": "piece",             // "piece" | "box" | "roll" — what the quoted price is per
  "pack": {
    "qty": 40,                       // pieces (or strips) inside one container
    "unit": "pcs",                   // "pcs" | "strips"
    "container": "bag",              // "box" | "bag" | "roll"
    "perCase": null,                 // containers per case, if the client sells by case
    "casesPerPallet": null
  },
  "order": { "minContainers": 1, "containerMultiple": 1 },

  "priceRetail": 1.34,               // per priceBasis. Independent MSRP — see §4.1.1 C1.
  "stockStatus": "in_stock",         // in_stock | low | backorder | discontinued  (no counts)

  "specs": {                         // category-shaped; rendered as the PDP spec table
    "hex": "21", "thread": "14x1.5", "length": "44.5mm",
    "material": null, "coating": null, "clipProfile": null,
    "sizeSystem": null, "sizeLabel": null, "sizeValue": null, "grams": null,
    "color": null, "tape": null, "profile": null, "thickness": null
  },
  "crossRefs": [                     // Phase 4 moat — schema reserved now
    { "brand": "Schrader", "partNumber": "20008" }
  ],
  "image": {                         // null until the client uploads
    "path": "product-images/DHW611-008-40/original.jpg",
    "renditions": { "400": "...", "800": "...", "1600": "..." },
    "alt": "21 HEX chrome lug nut, 14x1.5 thread",
    "updatedAt": "2026-08-02T15:04:00Z"
  },
  "slug": "dhw611-008-40",
  "searchTerms": ["dhw611008", "dhw61100840", "21hex", "14x15"],
  "status": "active",                // active | discontinued  (never delete)
  "sourceRow": 214,                  // provenance back to the spreadsheet row
  "updatedAt": "...", "updatedBy": "uid_of_admin"
}
```

```jsonc
// priceBooks/current — the ONE nationwide wholesale list. ~6.7 KB for all 370 SKUs.
{
  "version": 15,
  "currency": "USD",
  "effectiveFrom": "2026-08-01T00:00:00Z",
  "publishedAt": "...", "publishedBy": "uid_of_admin",
  "note": "Aug 2026 zinc adjustment",
  "prices": {                        // price is per the SKU's own priceBasis
    "REG-025-Pb": 3.08,
    "DHW611-008-40": 0.99,
    "TR413": 0.15
  }
}
```

Deliberate properties: one document → one read, atomic swap (no half-updated price list is ever observable), and **per-customer pricing is structurally impossible** — exactly what the brief demands.

```jsonc
// members/{uid} — the authorization authority
{
  "uid": "...", "email": "buyer@ptctire.com",
  "status": "approved",              // approved | suspended | closed
  "company": { "legalName": "Peachtree Tire & Auto LLC", "dba": "PTC Tire",
               "phone": "+1-770-555-0142", "website": "ptctire.com" },
  "contact": { "firstName": "Dana", "lastName": "Reyes", "title": "Owner" },
  "billingAddress": { "line1": "...", "city": "...", "state": "GA", "postalCode": "30269", "country": "US" },
  "tax": { "resaleCertificateOnFile": true, "certificateExpires": "2027-12-31", "ein": "REDACTED" },
  "terms": { "type": "net30",        // prepay | net15 | net30 | cod
             "creditLimit": 5000, "balance": 0, "onHold": false },
  "approvedAt": "...", "approvedBy": "uid_of_admin",
  "applicationId": "app_...",
  "lastOrderAt": null, "orderCount": 0,
  "createdAt": "...", "updatedAt": "..."
}
```

```jsonc
// orders/{orderId} — written ONLY by the submitOrder function. Fully snapshotted.
{
  "orderId": "b0d1...uuid",          // client-generated → idempotency key
  "orderNumber": "STS-2026-00042",   // assigned server-side from counters/orders
  "uid": "...",                      // null for a guest order
  "channel": "member",               // member | guest
  "status": "submitted",             // submitted | confirmed | picking | shipped | invoiced | paid | cancelled
  "pricing": {
    "tier": "wholesale",             // wholesale | retail
    "priceBookVersion": 15,          // exactly which list this was priced against
    "currency": "USD",
    "merchandiseSubtotal": 1284.60,
    "freight": null,                 // quoted separately — never computed at checkout
    "tax": null,
    "total": null                    // null until STS confirms freight + tax
  },
  "lines": [                         // embedded array, capped at 200 lines
    {
      "sku": "REG-025-Pb", "partNumber": "REG-025-Pb",
      "name": "0.25 oz Lead Clip-On Wheel Weight, Standard Profile, Un-coated",
      "containers": 10,              // what was ordered — always containers
      "pack": { "qty": 50, "unit": "pcs", "container": "box" },
      "pieces": 500,                 // derived + stored, so history never re-derives
      "priceBasis": "box",
      "unitPrice": 3.08,             // per priceBasis, at time of order
      "perPiece": 0.0616,
      "lineTotal": 30.80
    }
  ],
  "shipTo": { /* address snapshot */ },
  "poNumber": "PO-99381",
  "customerNote": "Deliver rear dock before 3pm",
  "payment": { "method": "net30", "stripePaymentIntentId": null, "invoiceUrl": null },
  "submittedAt": "...", "confirmedAt": null,
  "history": [ { "at": "...", "by": "system", "from": null, "to": "submitted" } ]
}
```

Lines are **embedded, not a subcollection**: an order is read as a unit, written once, and 30 lines × ~250 B is 7.5 KB against a 1 MiB limit. A subcollection would buy nothing and cost N reads per order view. Documented cap: 200 lines.

Every line is a **full snapshot**. Historical orders never join back to `products` or `priceBooks` — when the client renames a SKU or repacks a bag in 2027, the 2026 invoice must still read exactly as it did.

```jsonc
// catalog/live — public. The delta between the last build and now.
{
  "builtAt": "2026-08-01T12:00:00Z",       // build stamp the static bundle carries
  "updatedAt": "2026-08-14T09:22:00Z",
  "overrides": {                            // typically 0-30 entries; hard cap 500
    "REG-025-Pb": { "priceRetail": 4.29, "stockStatus": "low" },
    "TR414":      { "stockStatus": "backorder" }
  }
}
```

Lets the client change a retail price or stock flag and have it live in seconds, without a rebuild. A nightly GitHub Action rebuild folds overrides back into the static base and clears them (§4.7), so the delta never grows unbounded and the SEO/JSON-LD price never drifts far from the rendered one.

```jsonc
// applications/{id} — unauthenticated create only
{
  "companyName": "Peachtree Tire & Auto LLC", "dba": "PTC Tire",
  "contactName": "Dana Reyes", "email": "dana@ptctire.com", "phone": "+1-770-555-0142",
  "address": { "line1": "...", "city": "...", "state": "GA", "postalCode": "30269" },
  "businessType": "independent_tire_shop",  // enum
  "yearsInBusiness": 12, "monthlyVolume": "1000-5000",
  "resaleCertificateNumber": "GA-...", "website": "ptctire.com",
  "howHeard": "google", "notes": "…",
  "status": "new",                          // forced by rules
  "createdAt": "<request.time>",            // forced by rules
  "reviewedBy": null, "reviewedAt": null, "rejectionReason": null
}
```

### 4.3.4 Indexes

At 370 products and a few hundred orders, only three composite indexes are needed, all on `orders`:

```
orders:  uid ASC, submittedAt DESC          (member order history)
orders:  status ASC, submittedAt DESC       (admin queue)
applications: status ASC, createdAt DESC    (admin inbox)
```

Products are **never queried** — they're in the bundle. That absence is the design working.

---

## 4.4 SECURITY RULES

Complete, deployable, commented. This is the file.

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    /* ───────────────────────── helpers ─────────────────────────
       isSignedIn() is a NULL GUARD ONLY. It is never an authorization
       predicate on its own. Grepping this file for `auth != null`
       must return exactly one hit: the line below.                    */

    function isSignedIn() {
      return request.auth != null;
    }

    function memberOf(uid) {
      return get(/databases/$(database)/documents/members/$(uid)).data;
    }

    function memberExists(uid) {
      return exists(/databases/$(database)/documents/members/$(uid));
    }

    // THE authority for wholesale visibility. Reads the document, not the
    // token, so suspension takes effect on the very next request instead of
    // waiting out the ≤60-minute ID-token TTL.
    function isApprovedMember() {
      return isSignedIn()
        && memberExists(request.auth.uid)
        && memberOf(request.auth.uid).status == 'approved';
    }

    // Admin is a custom claim only. There is no document, field or rule
    // through which a client can grant it. Set exclusively by the Admin SDK.
    function isAdmin() {
      return isSignedIn() && request.auth.token.role == 'admin';
    }

    function isSelf(uid) {
      return isSignedIn() && request.auth.uid == uid;
    }

    function unchanged(field) {
      return request.resource.data[field] == resource.data[field];
    }

    function onlyChanges(allowed) {
      return request.resource.data.diff(resource.data).affectedKeys().hasOnly(allowed);
    }

    function isShortString(v, max) {
      return v is string && v.size() > 0 && v.size() <= max;
    }


    /* ─────────────────── public catalog (read-only) ─────────────────── */

    match /products/{sku} {
      // Public fields only — the wholesale price is NOT in this document.
      allow read: if true;
      allow write: if isAdmin();
    }

    match /families/{familySlug} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /categories/{slug} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /catalog/{docId} {
      // catalog/live: retail-price + stock overrides. Retail is public anyway.
      allow read: if true;
      allow write: if isAdmin();
    }

    match /config/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }


    /* ─────────────────────── WHOLESALE PRICING ───────────────────────
       The single highest-value collection in the system.
       - `current` is readable ONLY by an approved member (or an admin).
       - Historical versions are admin-only.
       - Writes go exclusively through the publishPriceBook callable, which
         runs with Admin SDK privileges and bypasses these rules; denying
         client writes here means a compromised admin *session* still cannot
         silently rewrite prices without an audit-log entry.               */

    match /priceBooks/current {
      allow read:  if isApprovedMember() || isAdmin();
      allow write: if false;
    }

    match /priceBooks/{versionId} {
      allow read:  if isAdmin();
      allow write: if false;
    }


    /* ────────────────────────── members ────────────────────────── */

    match /members/{uid} {
      allow read: if isSelf(uid) || isAdmin();

      // Members may maintain their own contact details and nothing else.
      // status / terms / creditLimit / approvedBy are immutable from the client.
      allow update: if isSelf(uid)
                    && onlyChanges(['contact', 'company', 'billingAddress', 'updatedAt'])
                    && unchanged('status')
                    && unchanged('terms');

      allow create, delete: if false;   // Admin SDK only (approveApplication).

      match /addresses/{addressId} {
        allow read, write: if isSelf(uid) || isAdmin();
      }
    }


    /* ─────────────── unauthenticated intake (create-only) ───────────────
       Same posture as the ambassador-program submissions collection:
       public may CREATE a validated, length-capped document and nothing else.
       No public read — these carry business PII.                            */

    match /applications/{appId} {
      allow read:   if isAdmin();
      allow update: if isAdmin();
      allow delete: if false;

      allow create: if
           request.resource.data.keys().hasOnly([
             'companyName','dba','contactName','email','phone','address',
             'businessType','yearsInBusiness','monthlyVolume',
             'resaleCertificateNumber','website','howHeard','notes',
             'status','createdAt','reviewedBy','reviewedAt','rejectionReason'
           ])
        && request.resource.data.keys().hasAll(['companyName','contactName','email','phone','status','createdAt'])
        && isShortString(request.resource.data.companyName, 120)
        && isShortString(request.resource.data.contactName, 120)
        && isShortString(request.resource.data.email, 200)
        && request.resource.data.email.matches('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$')
        && isShortString(request.resource.data.phone, 40)
        && (!('notes' in request.resource.data) || request.resource.data.notes.size() <= 2000)
        && (!('website' in request.resource.data) || request.resource.data.website.size() <= 200)
        && request.resource.data.status == 'new'                 // cannot self-approve
        && request.resource.data.createdAt == request.time
        // Guard optional keys: reading an absent key raises and denies, which
        // would reject legitimate creates that simply omit them.
        && (!('reviewedBy' in request.resource.data) || request.resource.data.reviewedBy == null)
        && (!('reviewedAt' in request.resource.data) || request.resource.data.reviewedAt == null);
    }

    match /inquiries/{inquiryId} {
      allow read:  if isAdmin();
      allow write: if isAdmin();
      allow create: if
           request.resource.data.keys().hasOnly(['name','email','phone','company','message','subject','skus','status','createdAt'])
        && request.resource.data.keys().hasAll(['name','email','message','status','createdAt'])
        && isShortString(request.resource.data.name, 120)
        && isShortString(request.resource.data.email, 200)
        && request.resource.data.message.size() <= 4000
        && (!('skus' in request.resource.data) || request.resource.data.skus.size() <= 100)
        && request.resource.data.status == 'new'
        && request.resource.data.createdAt == request.time;
    }

    // PHASE 1 ONLY. Unpriced order requests from the pre-Firebase build.
    // Deleted from the rules the day submitOrder ships.
    match /orderRequests/{reqId} {
      allow read:  if isAdmin();
      allow write: if isAdmin();
      allow create: if
           request.resource.data.keys().hasOnly(['contact','lines','poNumber','note','status','createdAt'])
        && request.resource.data.keys().hasAll(['contact','lines','status','createdAt'])
        && request.resource.data.lines.size() <= 200
        && request.resource.data.status == 'new'
        && request.resource.data.createdAt == request.time;
    }


    /* ─────────────────────────── orders ───────────────────────────
       Clients NEVER write orders. Rules cannot re-price a 30-line order
       against the price book (a single request may perform at most 10
       document access calls), so any client-computed total would be
       advisory at best and forgeable at worst. submitOrder recomputes
       server-side; these rules exist to make that the only path.        */

    match /orders/{orderId} {
      allow read:   if (isSignedIn() && resource.data.uid == request.auth.uid) || isAdmin();
      allow create: if false;
      allow update: if isAdmin() && onlyChanges(['status','history','pricing','payment','updatedAt']);
      allow delete: if false;
    }

    match /counters/{counterId} {
      allow read, write: if false;      // Admin SDK only.
    }

    match /auditLog/{entryId} {
      allow read:  if isAdmin();
      allow write: if false;            // Functions only.
    }


    /* ───────────────────────── catch-all deny ─────────────────────────
       Anything not matched above is denied. New collections are invisible
       until someone deliberately writes a rule for them.                  */

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

```javascript
// storage.rules
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {

    function isAdmin() {
      // Storage rules cannot read Firestore, so the custom claim is the only
      // available signal here. Acceptable: admin claims change ~never, and a
      // stale-by-<60-minutes admin claim is not a wholesale-pricing exposure.
      return request.auth != null && request.auth.token.role == 'admin';
    }

    match /product-images/{sku}/{fileName} {
      allow read: if true;                                  // product photos are public
      allow write: if isAdmin()
                   && request.resource.size < 10 * 1024 * 1024
                   && request.resource.contentType.matches('image/(jpeg|png|webp)');
    }

    match /invoices/{uid}/{fileName} {
      allow read:  if request.auth != null && request.auth.uid == uid;
      allow write: if isAdmin();
    }

    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

### 4.4.1 Rules tests (non-negotiable)

`@firebase/rules-unit-testing` against the emulator, run in CI. Minimum set:

1. Anonymous read of `priceBooks/current` → **denied**.
2. Signed-in user with **no** `members/{uid}` doc → **denied**. *(the T2 trap)*
3. Member with `status: 'pending'` → **denied**.
4. Member with `status: 'approved'` → **allowed**.
5. Approved member flipped to `suspended`, same session/token → **denied on the next read**. *(proves revocation is immediate)*
6. Member attempting to write their own `status`, `terms.creditLimit`, or another member's doc → **denied**.
7. Anonymous `create` on `applications` with `status: 'approved'` → **denied**.
8. Anonymous `create` on `applications` with a 50 KB `notes` field → **denied**.
9. Anonymous read of `applications` → **denied**.
10. Any client `create` on `orders` → **denied**.
11. Member reading another member's order → **denied**.
12. Any write to `priceBooks/*` from a client, admin claim included → **denied**.

---

## 4.5 CART & CHECKOUT

### 4.5.1 One cart, two price tiers

The cart stores only `[{ sku, containers }]` in `localStorage` — **never prices**. Prices are resolved at render time through the single `priceFor()` entry point. Consequences:

- Signing in mid-session re-prices the whole cart at wholesale automatically, with no migration step and no stale prices.
- A revoked member's persisted cart cannot resurrect wholesale prices.
- A price change between adding and submitting is caught at submit and shown as an explicit diff (`3 lines changed since you added them`) requiring re-confirmation.

Quantity control per line: a stepper in **containers**, honouring `order.containerMultiple`, with the live derivation printed underneath — `10 boxes = 500 pcs`. Pallet quantities are the same widget with a `× cases/pallet` shortcut.

### 4.5.2 Guest vs member checkout

| | Guest | Approved member |
|---|---|---|
| Price tier | Retail | Wholesale (one nationwide list) |
| Minimum | None | Client-set order minimum (e.g. $250) — `config/site` |
| Payment | Card (Stripe Checkout, Phase 3) | Net terms on account, or card |
| PO number | — | Required field if the member's terms say so |
| Freight | Quoted after submission | Quoted after submission |
| Tax | Charged | Exempt with a resale certificate on file |
| Outcome | Order request → confirmation email | Order on account + portal history + reorder |

### 4.5.3 Payment recommendation — phased

**The B2B reality check:** trade buyers in this industry order against POs and pay on terms. A card-only checkout would be a *downgrade* from how STS sells today, and the brief explicitly lists "invoices, payment methods, credit terms" as member features. Card payment matters for the guest/retail long tail, not the wholesale core.

- **Phase 1 (approval build).** No payment. The cart is an **order request builder**. Guests submit at retail; the confirmation screen says "we'll confirm stock and freight within one business day". This is exactly what every competitor does and it is not a compromise — it's the category norm.
- **Phase 2 (Firebase live).** Real orders via `submitOrder`. Members: **submit on account**, status `submitted`, STS confirms and invoices out of band (QuickBooks). Guests: order request with a "pay by card" option deferred. Invoice PDFs uploaded by admin to Storage and linked in the portal. **This is the phase that satisfies the brief.**
- **Phase 3 (payments).** Stripe Checkout for guest card payments — a Cloud Function creates the Checkout Session, Stripe hosts the card form, so **PCI scope stays at SAQ-A and no card data touches our static site**. Stripe webhook → Function → order status. Members gain saved payment methods and a credit-limit check at submit (`terms.creditLimit − terms.balance ≥ order total`, else route to manual approval). Stripe Tax for guest orders; resale-certificate exemption for members.

**Freight is never calculated at checkout.** Lead and steel weights are dense freight with LTL/pallet economics; a live rating integration is its own project and every competitor punts on it. Orders carry `freight: null` and a visible "freight quoted separately" line. This removes the single hardest part of B2B checkout at essentially zero commercial cost.

**Two compliance flags for the client (outside my expertise — verify with counsel):**
1. **Lead wheel weights are restricted or banned in several US states.** If STS ships Pb nationwide from a public cart, ship-to state restriction logic may be legally required. Needs a client answer before the cart goes transactional; the schema reserves `restrictedStates: []` on the product.
2. **Sales-tax nexus and resale-exemption handling** for a US-wide wholesaler is a tax-professional question, not an engineering one.

### 4.5.4 `submitOrder` — the only write path

```typescript
// functions/src/submitOrder.ts  (signature + invariants)
export const submitOrder = onCall({ enforceAppCheck: true }, async (req) => {
  // 1. orderId is a client-generated UUID → the idempotency key.
  //    We create() the document; a duplicate submit fails with ALREADY_EXISTS
  //    and we return the existing order. Exactly-once with zero infrastructure.
  // 2. Resolve the tier from the members/{uid} DOC (never from the token claim).
  // 3. Re-price EVERY line server-side from priceBooks/current. Client totals
  //    are discarded, not validated — they are display state, not input.
  // 4. Validate order.containerMultiple, minContainers, stockStatus != discontinued.
  // 5. Enforce the order minimum and (Phase 3) the credit limit.
  // 6. Assign orderNumber in a transaction on counters/orders.
  // 7. Write orders/{orderId} with full line snapshots + priceBookVersion.
  // 8. Enqueue confirmation email to the buyer and a new-order alert to STS.
  // Returns: { orderNumber, total, repriced: [...lines whose price moved] }
});
```

---

## 4.6 ADMIN BACKEND

### 4.6.1 Shape

`/admin/*` inside the same React app, gated on the admin claim, code-split so no admin JS ships to the public bundle. It talks to Firestore and Storage **directly from the browser** — no server, which is what keeps a static host viable. Callables are used only where server authority is required (approve, publish, submit).

Screens, in build order:

1. **Applications inbox** — queue, detail, Approve / Reject with reason. The daily job.
2. **Products** — search by part number, edit one SKU, upload its image, set stock status. Bulk actions limited to stock status.
3. **Pricing** — the wholesale price book (§4.6.2).
4. **Orders** — queue by status, view, add freight and tax, mark confirmed/shipped, attach invoice PDF.
5. **Members** — search, view, suspend/reinstate, set terms and credit limit.
6. **Site** — banner text, hours, homepage feature slots.

### 4.6.2 Designing for a non-technical operator

Four rules, each a direct response to how this actually goes wrong:

**1. Never a 370-row editable grid.** A spreadsheet-in-a-browser invites a mis-paste that repricess the catalog. Single-SKU edits are inline; bulk changes go through import + diff + publish.

**2. Bulk price changes reuse the file they already maintain.** Drop in `STS PRICING.xlsx` → parsed **client-side** with SheetJS (the wholesale list is never uploaded anywhere) → diff table:

```
  47 changed   ·   3 new   ·   1 missing   ·   2 warnings

  SKU              was      now      Δ
  REG-025-Pb      $3.08    $3.24    +5.2%
  AW-150-Zn       $9.12    $8.75    -4.1%
  DHW611-008      $0.99    $1.42   +43.4%   ⚠ change exceeds 25%
  TR555D             —     $0.31    NEW
  REG-300-Fe      $12.48      —              ⚠ missing from the file — keep or discontinue?

  [ Cancel ]                        [ Publish price book v16 ]
```

Nothing is written until Publish. Publish is atomic and versioned; **Undo restores v15 in one click.**

**3. Nothing is ever deleted.** Products go `status: 'discontinued'` (kept for order history and SEO redirects). Members go `closed`. Applications are retained. The destructive-action vocabulary is removed from the UI entirely.

**4. Everything is audited.** `auditLog` records who changed what, when, and the before/after. Any "why is this price wrong?" call is a 30-second lookup instead of an archaeology project.

### 4.6.3 Images

The client shoots product photography later, so the whole system is built around **image slots that do not yet exist** — per `03-best-in-class.md`, nothing may resize when photos land.

```
Upload (admin UI)
  ├─ client-side validation: jpeg/png/webp, ≤10 MB, ≥1200px on the long edge,
  │  warn if aspect ratio is far from 4:3
  ├─ Storage: product-images/{sku}/original.{ext}   (rules re-check type + size)
  ├─ Firebase "Resize Images" extension → 400 / 800 / 1600 px WebP
  │     (the extension over a hand-rolled Function: one less thing to maintain
  │      through handover, and it is the client's site to keep running)
  └─ Storage-trigger Function writes products/{sku}.image.renditions
     and mirrors the change into catalog/live so it appears without a rebuild
```

- **Fixed 4:3 slots with a branded skeleton** everywhere a photo goes. The layout is identical with and without photography.
- **Alt text is a required field on upload.** Directly fixes eatazn's 11-of-13-empty-alt failure, which we are otherwise about to inherit.
- `<img srcset>` from the renditions, `loading="lazy"` below the fold, `width`/`height` always set (zero CLS).
- Ship a **photography brief** to the client now: 4:3, white sweep, consistent scale reference, one hero + one in-context per family, filename = SKU. Cheaper than re-shooting.

---

## 4.7 BUILD-TIME DATA PIPELINE AND THE SOURCE-OF-TRUTH CONFLICT

### 4.7.1 The conflict, named

Two writers want to own the catalog: the client's spreadsheet, and the admin UI. If both are authoritative at once, a client price edit is silently reverted by the next rebuild — the worst possible failure, because it is invisible until a customer is invoiced at the wrong price.

**The rule: authority transfers once, on a dated cutover, and never oscillates.**

```
  PHASE 1                    │ CUTOVER (one-time)      │ PHASE 2+
  ───────────────────────────┼─────────────────────────┼────────────────────────────
  SoT = STS PRICING.xlsx     │ seed_firestore.py       │ SoT = FIRESTORE
                             │  products/{sku}         │
  xlsx → build_catalog.py    │  priceBooks/v1          │ Firestore → export_catalog.py
      → data/*.json          │  (from the secure file, │      → data/products.json
      → vite build           │   outside the repo)     │      → vite build
                             │                         │
  wholesale.private.json     │ after seeding, the      │ xlsx becomes an IMPORT TOOL
  lives OUTSIDE the repo     │ spreadsheet is demoted  │ only: parse → diff → publish.
                             │ to an input, not a      │ Never an automatic sync.
                             │ source of truth.        │
```

After cutover, `build_catalog.py` is **retired from the build path**. The prebuild step becomes an *export*:

```bash
npm run build
  └─ prebuild: node scripts/export_catalog.mjs      # Firestore → data/products.json
                                                     #   PUBLIC FIELDS ONLY.
                                                     #   Asserts: no wholesale price present.
     vite build
     postbuild: python3 scripts/verify_no_leak.py    # fails the build on any leak
                node scripts/emit_sitemap.mjs        # skipped when VITE_DEPLOY=ghpages
```

The export runs with a read-only service account that has **no access to `priceBooks`**. Least privilege makes the leak structurally impossible rather than merely tested for — the build machine cannot read what it must not publish.

### 4.7.2 Validation gates (the build fails, loudly)

Already implemented in `build_catalog.py` and to be preserved in the exporter:

| Gate | Current finding |
|---|---|
| Every sellable SKU has a price | 7 SKUs excluded (`TR416B`, `TR555D`, 5 lug nuts) — client must price or retire them |
| Part number ≠ unique; SKU **is** unique | 7 lug nut part numbers at two pack sizes; 0 SKU collisions, 0 slug collisions ✓ |
| Description vs. part number conflicts | 144 wrong-material + 12 wrong-size descriptions auto-corrected, all logged |
| Specs completeness | 17 lug nuts have no HEX/thread/length — client to supply |
| `priceBasis` / `pack` coherence | every product must have `pack.qty ≥ 1` and a container |
| Wholesale < retail, per SKU | any inversion fails the build |
| No wholesale value in `dist/` | §4.1.1 C5 |

The `data-quality-report.md` this generates is a **client deliverable**, not an internal artifact. "We found 144 rows in your price sheet that name the wrong material" is one of the most credible things we can put in front of Alex.

### 4.7.3 Drift control after cutover

`catalog/live` overrides are the intentional drift channel between rebuilds. A nightly GitHub Action rebuilds and redeploys, folding overrides into the static base and clearing them. So drift is bounded at 24 hours, the static bundle is never more than a day stale, and the client's edits are live in seconds regardless.

---

## 4.8 STATIC ROUTING — one codebase, two homes

Already partly solved in `vite.config.js` (`VITE_DEPLOY=ghpages` → `base: '/sts-website/'`). Completing it:

```javascript
// vite.config.js  (additions)
const isGhPages = process.env.VITE_DEPLOY === 'ghpages'
const base = isGhPages ? '/sts-website/' : '/'

export default defineConfig({
  base,
  define: {
    __BASE_PATH__: JSON.stringify(base),
    // GH Pages is an approval preview. It must never be indexed: a github.io
    // copy would create duplicate content against the exact-match brand domain
    // the migration plan in 04-seo-ia.md is trying to establish.
    __IS_PREVIEW__: JSON.stringify(isGhPages),
    __CANONICAL_ORIGIN__: JSON.stringify('https://www.steadytiresupply.com'),
  },
})
```

```jsx
// src/main.jsx — one line handles both hosts.
<BrowserRouter basename={import.meta.env.BASE_URL}>
```

```html
<!-- public/404.html — GitHub Pages has no rewrite rules, so a deep link 404s.
     GH serves this file, which rewrites the path into a query string and
     bounces to index.html; index.html restores it before React boots.
     pathSegmentsToKeep = 1 for a project page (/sts-website/), 0 at a domain root. -->
<script>
  var pathSegmentsToKeep = 1;
  var l = window.location;
  l.replace(
    l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
    l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
    l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
    (l.search ? '&' + l.search.slice(1) : '') + l.hash
  );
</script>
```

```html
<!-- index.html — restore the real path before the router mounts -->
<script>
  (function (l) {
    if (l.search[1] === '/') {
      var decoded = l.search.slice(1).split('&').map(function (s) {
        return s.replace(/~and~/g, '&');
      }).join('?');
      window.history.replaceState(null, null, l.pathname.slice(0, -1) + decoded + l.hash);
    }
  })(window.location);
</script>
```

Also required:

- **`public/.nojekyll`** — without it GitHub Pages' Jekyll strips Vite's `_`-prefixed asset paths. Silent, total, and a classic half-day loss.
- **Preview-build SEO suppression:** when `__IS_PREVIEW__`, inject `<meta name="robots" content="noindex,nofollow">`, serve `robots.txt` with `Disallow: /`, emit no `sitemap.xml`, and point `<link rel="canonical">` at the production origin.
- **Production host:** Firebase Hosting with `"rewrites": [{"source": "**", "destination": "/index.html"}]` — the 404 trick becomes dead code but stays harmless. If the client insists on generic Apache/cPanel, ship the equivalent `.htaccess`; the app is unchanged either way.
- **Assets:** every internal link goes through the router or `import.meta.env.BASE_URL`. A single hard-coded `/logo.png` works at the root and 404s on GH Pages. Add a lint rule.
- **Custom domain later:** `CNAME` in `public/`, and `base` flips to `/` — one env var.

---

## 5. Scale and failure analysis

### 5.1 Bottlenecks

Against §2's numbers, there are none in the conventional sense. The real limits worth knowing:

| Limit | Ceiling | Headroom |
|---|---|---|
| Firestore document size | 1 MiB | Price book uses 6.7 KB — **150×** |
| Sustained writes to one document | ~1/sec | `counters/orders`: 13 writes/**day** |
| Order line array | 200 (self-imposed) | Typical order 5–30 lines |
| `catalog/live` overrides | 500 (self-imposed) | Nightly rebuild clears it |
| Rules document-access calls | 10 per request | We use 2 |
| Custom claims payload | 1000 bytes | We store one short string |
| Static bundle | — | Catalog 9 KB gz; budget 200 KB gz total JS |

The one thing that *would* break this design: per-customer pricing. 500 members × 370 SKUs is 185,000 price points and the single-document model dies. **The brief explicitly forbids it, and the architecture makes it structurally awkward — that is a feature.** If the client ever changes their mind, that is a re-architecture conversation (move to `memberPrices/{uid}` docs + a callable), not a patch.

### 5.2 Failure modes

| Component dies | Blast radius | Mitigation |
|---|---|---|
| **Firestore unreachable** | No wholesale prices, no order submission | Catalog, search, facets, PDPs all still work (static). Explicit banner: *"Wholesale pricing unavailable — showing list price."* Order submission **disabled**. Never a silent retail fallback. |
| **Price book read denied** (revoked mid-session) | Member sees retail | Same banner + forced re-auth. The cart refuses to submit. |
| **Auth outage** | No sign-in | Public site fully functional; guest checkout unaffected. |
| **`submitOrder` fails / times out** | Order may or may not exist | Client-generated UUID = idempotency key. Retry is safe: `create()` on an existing id returns the existing order instead of duplicating it. |
| **Double-click submit** | Duplicate order | Same mechanism + button disabled on first click. |
| **Price changes between add-to-cart and submit** | Wrong total | Server re-prices; response lists `repriced` lines; UI shows a diff and requires re-confirmation before the order is finalised. |
| **Stale claim after re-approval** | Member sees retail for ≤60 min | Rules read the member *document*, so the read succeeds regardless; only cosmetic UI gating uses the claim. `getIdToken(true)` on sign-in and on any 403. |
| **Client uploads a 40 MB TIFF** | Storage bloat, broken layout | Client-side validation + Storage rules cap type and size. |
| **Client publishes a wrong price book** | Every member sees wrong prices | Versioned + one-click rollback + >25% change warnings in the diff + audit log. |
| **Nightly rebuild fails** | Static drifts from Firestore | `catalog/live` still serves overrides, so the *site* is correct; the Action alerts on failure. Bounded, not silent. |
| **Admin lockout** | No admin access | Documented service-account bootstrap script in the runbook; ≥2 admins from day one. |
| **GH Pages preview gets indexed** | Duplicate content vs the brand domain | `noindex` + `Disallow: /` + no sitemap + canonical to production, enforced by the build flag. |
| **Wholesale price ships in `dist/`** | Total loss of the commercial asset | `verify_no_leak.py` fails the build; the exporter's service account cannot read `priceBooks` at all. |

### 5.3 Observability

Small system, so keep it small: Firebase Hosting + Firestore usage dashboards, Cloud Functions error reporting with an email alert on any `submitOrder` failure, the weekly self-signup probe (§4.2.1), and the `auditLog` collection surfaced as an admin screen. No tracing, no APM, no log pipeline.

---

## 6. Alternatives considered and rejected

| Alternative | Why rejected |
|---|---|
| **Shopify / Shopify Plus B2B** | Native B2B catalogs, gated pricing, and a real admin — genuinely tempting, and it is what Tire Supply Network and A2Z already run. Rejected on: $400+/mo for B2B tiers, per-piece-vs-per-box UoM fights the variant model, and the client would own a subscription instead of an asset. Worth naming to the client as the "we could have" so the build is a decision, not a default. |
| **WooCommerce + B2B plugin** (eatazn's family) | The client's reference site is WordPress, so handover familiarity is real. Rejected: eatazn already proves Elementor-as-catalog fails at 370 SKUs (`02-eatazn-teardown.md` §10), hosting/maintenance/CVE burden, and it cannot be deployed to GitHub Pages for the approval milestone. |
| **Next.js + SSR on Vercel** | Cleanest solution to gated pricing — the price never reaches an unauthorized client because rendering happens server-side. Rejected on the hard constraint: Phase 1 is GitHub Pages, static only. **Revisit if the client's production hosting turns out to support Node.** |
| **Encrypt wholesale prices in the bundle** | The decryption key ships to the attacker. Also forces a redeploy for every price change. |
| **One Firestore doc per SKU price** | 370 reads for data the member is entitled to in full; no security benefit against the actual threat model. Reconsider only if per-SKU read auditing becomes a requirement. |
| **Cloud Function on the price read path (from day one)** | Cold start on the critical path, loses offline cache and realtime, adds an independently failing component — for audit logging the client hasn't asked for. Designed for, deferred (§4.1.3 option D). |
| **Full catalog in Firestore, fetched at runtime** | 370 reads/session, slower, costlier, worse offline, worse SEO, and a hard dependency on Firebase for basic browsing. Strictly dominated by a 9 KB static file. |
| **Algolia / Typesense search** | 370 records. Client-side fuzzy matching over a 9 KB index beats a network round trip and costs nothing. |
| **Order lines as a subcollection** | N reads per order view, no atomicity, no benefit at 5–30 lines. |
| **Real-time freight rating at checkout** | LTL/pallet rating for dense metal freight is its own project; no competitor does it; "freight quoted separately" is the category norm. |

---

## 7. Build plan (phasing)

### Phase 1 — Approval build · static · GitHub Pages
**Goal: it must LOOK finished while not being transactional.** Alex is approving a product, not a prototype.

Ships:
- Full IA per `04-seo-ia.md`: home, catalog + facets, ~120 family PDPs with variant tables, about, contact, become-a-dealer, resources.
- Instant part-number search over all 370 SKUs, client-side.
- Cart with the container invariant, per-piece/per-box dual display, order-multiple enforcement.
- Guest checkout → **order request** (real capture, see below).
- Member experience **preview mode**: a visible "Preview the member portal" toggle showing gated pricing, quick-order pad, order history and reorder — all with clearly-labelled indicative pricing and seeded sample data.
- Admin backend visible in **read-only demo mode** so the client can see what they'll be able to do.

Discipline for "looks complete":
- Every route resolves. Zero "coming soon". Zero dead links.
- Every empty state is designed and populated with plausible sample data.
- Image slots carry branded 4:3 placeholders at final dimensions — nothing moves when photography lands.
- The order flow ends on a real confirmation screen, watermarked *"Demo — no order was placed."*
- **P0 corrections C1–C5 from §4.1.1 land before the first deploy.** Non-negotiable: the current build publishes the client's real trade prices.
- `noindex` + `Disallow: /` + no sitemap on the preview host.

One deliberate exception to "no backend": the **two intake forms (Become a Dealer, Contact/Quote) write to Firestore create-only from day one.** Cost is ~20 lines and two rules; the alternative is a fake form on a client whose real site is currently a Squarespace parking page — every lost inquiry is real money. This does not make Phase 1 "dynamic"; nothing is read back.

**Exit criteria:** Alex approves the design and the IA. No real trade price is recoverable from the deployed artifact.

### Phase 2 — Firebase live · production domain
- Auth with **self-signup OFF**, verified by the CI probe.
- Application → approval → member lifecycle end to end.
- Real price book seeded from the secure file; gated reads; instant revocation.
- Full admin backend: applications, products, pricing (import/diff/publish), orders, members.
- Image upload + rendition pipeline; client loads their photography.
- `submitOrder` callable; member order history and reorder; email notifications.
- Domain decision executed (`04-seo-ia.md` recommends `www.steadytiresupply.com` primary, `stsorder.com` 301) + the legacy-site cleanup (ICP beian footer, Canadian phone, dead `.ca` email — the last of which is **losing revenue today**).
- SoT cutover: build pipeline inverts to export-from-Firestore; nightly rebuild Action.

**Exit criteria:** the client can approve a dealer, change a price, and fulfil an order without calling us.

### Phase 3 — Payments and terms
- Stripe Checkout (guest cards, SAQ-A), webhooks, order status automation.
- Net terms, credit limits, saved payment methods, invoice PDFs in the portal.
- Tax handling + resale-certificate exemptions.
- Optional QuickBooks sync.

### Phase 4 — The moat (from `01-competitor-landscape.md`)
Cross-reference search (Schrader/Dill/NAPA part → STS part), the YMM application guide, and the part-code builder. Schema hooks (`crossRefs`, `searchTerms`) exist from Phase 2 so this is additive, not a migration. **This is the differentiated work** — the competitive research found that *nobody* in wheel weights offers an interactive way to find the right part. Phases 1–3 achieve parity; Phase 4 is the reason to choose STS.

---

## 8. Corrections required to the in-flight build

Concrete, ordered, all small:

| # | File | Change | Severity |
|---|---|---|---|
| 1 | `scripts/build_catalog.py` | `RETAIL_MULTIPLIER = 1.35` makes 100% of wholesale prices recoverable by division. Replace with client MSRP (C1) or per-category multipliers + charm rounding (C2). | **P0** |
| 2 | `src/context/AccountContext.jsx` | `DEMO_MEMBER_DISCOUNT = 0.26` reproduces 46.8% of real wholesale prices exactly, 85.1% within a cent. Replace with a seeded per-SKU 18–32% band. | **P0** |
| 3 | repo root | Move `data/wholesale.private.json` outside the working tree; reference via `STS_WHOLESALE_FILE`. Gitignored-but-present is one `git add -f` from disaster. | **P0** |
| 4 | `scripts/verify_no_leak.py` | New. Post-build assertion; wire into CI. | **P0** |
| 5 | `src/context/CartContext.jsx` | `add(product, qty)` permits any integer — a buyer can order 7 lug nuts that ship in bags of 10. Enforce `order.containerMultiple`; rename `qty` → `containers` to make the invariant unmissable. | **P1** |
| 6 | `src/lib/catalog.js` | Any `Map` keyed on `partNumber` silently drops 7 SKUs. Add the collision test; dedupe search results by part number with a pack chooser. | **P1** |
| 7 | `src/context/AccountContext.jsx` | `priceFor()` returns retail on any failure. Add a distinct `'unavailable'` tier so the UI can show the banner and disable submission rather than degrade silently. | **P1** |
| 8 | `vite.config.js` / `index.html` | Add `__IS_PREVIEW__`, the `noindex` injection, `public/404.html`, `public/.nojekyll`, canonical origin. | **P1** |
| 9 | `data/products.json` | Reshape to the §4.3.3 schema (`priceBasis` + `pack` + `order` blocks, `specs` nested) before the Firestore seed, so static and Firestore never disagree on shape. | **P2** |

---

## 9. Open questions for the client

1. **MSRP list.** What is the public retail price? Required to stop deriving it from cost (P0). *Recommended: STS sets list prices per category, ideally with charm endings.*
2. **The 7 unpriced SKUs** (`TR416B`, `TR555D`, `DHW611-183/202/212/292/979`) — price or retire?
3. **17 lug nuts with no HEX/thread/length** — supply specs or list as "spec on request"?
4. **Order minimum** for wholesale accounts? For guests?
5. **Terms policy** — who gets Net 30, what credit limits, who approves?
6. **Lead wheel weights: any state ship-to restrictions?** (Verify with counsel — schema reserves the field.)
7. **Approval criteria** for a trade account — resale certificate required? This is a security control (§4.1.6), not paperwork.
8. **Domain decision** — `04-seo-ia.md` recommends `steadytiresupply.com` primary with `stsorder.com` as a 301 alias. Needs a client answer before Phase 2.
9. **`info@steadytiresupply.ca` bounces today.** Lost inbound revenue, right now, independent of this project.
10. **Bilingual EN/中文** — recommendation across `01` and `04` is defer to Phase 2+ and instrument for demand. Confirm.
