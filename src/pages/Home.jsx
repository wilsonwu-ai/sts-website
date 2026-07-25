import { Link } from 'react-router-dom'
import { categories, catalogStats, products, unitPrice, formatMoney } from '../lib/catalog'
import { asset } from '../lib/asset'

/**
 * Homepage.
 *
 * Module order follows the master brief §4, which deliberately mirrors the narrative arc of
 * eatazn.com - the reference the client asked us to follow - with every restaurant-specific slot
 * swapped for a B2B equivalent, and the store selector deleted outright.
 *
 * Every number on this page is computed from the real catalog or taken from the client's own
 * stated claims. Nothing here is invented, and the 72-hour shipping claim is deliberately absent
 * until the client confirms it holds for the Georgia warehouse rather than the retired Canadian one.
 */

const FROM_PRICE = Object.fromEntries(
  categories.map((c) => {
    const rows = products.filter((p) => p.category === c.slug && p.priceRetail != null)
    const cheapest = rows.reduce((min, p) => (p.priceRetail < min.priceRetail ? p : min), rows[0])
    return [c.slug, cheapest]
  })
)

const SPEC_LINE = {
  'clip-on-wheel-weights': 'Lead · Zinc · Steel · coated and un-coated',
  'adhesive-wheel-weights': 'Low and standard profile · three tapes · box or roll',
  'tpms-and-valves': 'TR-series snap-in and clamp-in · sold per piece',
  'lug-nuts': '16 / 19 / 21 / 22 HEX · every common thread · per piece',
}

export default function Home() {
  return (
    <>
      {/* 1 — HERO */}
      <section className="hero">
        <div className="hero__inner">
          <h1 className="hero__title">
            Wheel accessories.
            <br />
            In stock.
            <br />
            <span className="hero__accent">Shipped from Georgia.</span>
          </h1>
          <p className="hero__sub">
            Clip-on and adhesive weights, tire valves and lug nuts. One wholesale price, nationwide.
          </p>
          <div className="hero__actions">
            <Link to="/catalog" className="btn btn--primary btn--lg">Browse the catalog</Link>
            <Link to="/become-a-dealer" className="btn btn--ghost btn--lg btn--on-dark">
              Apply for a trade account
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — PROOF STRIP. Three stats, not four: the 72-hour claim is scoped to the closed
             Canadian warehouse in the source catalog and is not ours to repeat yet. */}
      <section className="proof" aria-label="At a glance">
        <dl className="proof__grid">
          <div><dt>Years in wheel accessories</dt><dd className="mono">20+</dd></div>
          <div><dt>Part numbers</dt><dd className="mono">{catalogStats.skuCount}</dd></div>
          <div><dt>Nationwide price list</dt><dd className="mono">One</dd></div>
        </dl>
      </section>

      {/* 3 — SHOP BY CATEGORY */}
      <section className="section">
        <div className="section__head">
          <h2>Four categories. {catalogStats.skuCount} part numbers.</h2>
          <Link to="/catalog" className="section__link">See the full catalog</Link>
        </div>

        <ul className="catgrid">
          {categories.map((c) => {
            const cheapest = FROM_PRICE[c.slug]
            const per = cheapest ? unitPrice(cheapest, cheapest.priceRetail) : null
            return (
              <li key={c.slug} className="catcard">
                <Link to={`/catalog/${c.slug}`} className="catcard__link">
                  <span className="catcard__media" aria-hidden="true">
                    <img src={asset("brand/sts-badge-512.png")} alt="" width="56" height="56" />
                  </span>
                  <span className="catcard__body">
                    <span className="catcard__name">{c.name}</span>
                    <span className="catcard__meta mono">
                      {catalogStats.categoryCounts[c.slug]} SKUs
                      {cheapest && (
                        <> · from {formatMoney(cheapest.priceRetail, { precision: 2 })}
                          {cheapest.uom === 'piece' ? '/ea' : '/box'}</>
                      )}
                    </span>
                    <span className="catcard__spec">{SPEC_LINE[c.slug]}</span>
                    {per != null && cheapest.uom !== 'piece' && (
                      <span className="catcard__unit mono">from {formatMoney(per, { precision: 3 })} per piece</span>
                    )}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* 4 — BRAND STORY */}
      <section className="section story">
        <div className="story__copy">
          <p className="eyebrow">More than 20 years in wheel accessories</p>
          <h2>We sell wheel accessories. Only wheel accessories.</h2>
          <p>
            Steady Tire Supply has supplied wheel weights, valves and lug nuts to the North American
            tire trade for over 20 years. Our warehouse is in Peachtree City, Georgia, and we ship
            across the United States.
          </p>
          <p>
            We are not a general tire distributor. The whole catalog is balancing and wheel service
            hardware, which is why it goes deeper than a general supplier's does: three materials,
            coated and un-coated, six rim-flange profiles, imperial and metric.
          </p>
          <Link to="/about" className="btn btn--ghost">More about us</Link>
        </div>
        <div className="story__media" aria-hidden="true">
          <div className="story__placeholder">
            <img src={asset("brand/sts-badge-512.png")} alt="" width="80" height="80" />
            <p>Peachtree City warehouse</p>
          </div>
        </div>
      </section>

      {/* 5 — WHY STS. Named features, not bulleted benefits. Both claims are the client's own. */}
      <section className="section">
        <h2 className="section__title">Two things worth knowing before you order</h2>
        <ul className="why">
          <li>
            <h3>EasyPeel tape</h3>
            <p>
              The tape backing is wider than the weight, so you grab the edge and pull. No scraping
              the rim to find a corner.
            </p>
          </li>
          <li>
            <h3>OEM-compliant coating</h3>
            <p>
              Our coated series is developed to meet automobile manufacturer requirements. It
              resists corrosion and car-wash chemicals, and the colour matches commonly used wheels.
            </p>
          </li>
        </ul>
      </section>

      {/* 7 — WHOLESALE SPLIT BANNER */}
      <section className="wholesale">
        <div className="wholesale__inner">
          <div>
            <h2>One price. Nationwide. No tiers.</h2>
            <p>
              A single wholesale price list for every approved account in the United States. Not
              tiered by store, not by region, not by customer. Retail pricing is public on every
              part number, so you can see what you are comparing before you apply.
            </p>
            <div className="wholesale__actions">
              <Link to="/account/login" className="btn btn--primary">Member login</Link>
              <Link to="/become-a-dealer" className="btn btn--ghost btn--on-dark">Apply for an account</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9 — CONVERSION CARDS */}
      <section className="section">
        <ul className="twoup">
          <li>
            <h3>Application guide</h3>
            <p>
              Find the right clip profile by vehicle, or decode any STS part number. The reference
              material tire shops actually use, on the web instead of in a PDF.
            </p>
            <Link to="/application-guide" className="btn btn--ghost">Open the guide</Link>
          </li>
          <li>
            <h3>Technical support</h3>
            <p>
              Application charts, rim gauges and product samples. Call the warehouse and talk to
              someone who knows the catalog.
            </p>
            <Link to="/contact" className="btn btn--ghost">Contact us</Link>
          </li>
        </ul>
      </section>
    </>
  )
}
