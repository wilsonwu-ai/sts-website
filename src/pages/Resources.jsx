import { Link } from 'react-router-dom'

/**
 * Technical resources.
 *
 * The competitive research found that every wheel-weight vendor in the market ships this material
 * as a PDF, and one category leader's "Application Chart" nav item resolves to an empty page.
 * Putting real reference content on the web instead is both the cheapest differentiator available
 * and the largest unclaimed long-tail search opportunity on the site.
 */
export default function Resources() {
  return (
    <div className="page">
      <h1>Technical resources</h1>
      <p className="page__lede">
        The reference material tire shops actually use, on the web instead of in a PDF.
      </p>

      <section id="part-number-decoder" className="resource">
        <h2>Part number decoder</h2>

        <h3>Clip-on weights</h3>
        <p className="mono resource__pattern">REG-100-Zn</p>
        <dl className="decoder">
          <div><dt className="mono">REG</dt><dd>Clip profile. REG standard, AW alloy wheel, MC, T, FN, IAW. A trailing lowercase c means the coated series.</dd></div>
          <div><dt className="mono">100</dt><dd>Size. On imperial series, hundredths of an ounce: 100 is 1.00 oz. On the FNc and IAWc metric series, grams: 030 is 30 g.</dd></div>
          <div><dt className="mono">Zn</dt><dd>Material. Pb lead, Zn zinc, Fe steel.</dd></div>
        </dl>

        <h3>Adhesive weights</h3>
        <p className="mono resource__pattern">PC025-52FE/USA Gp Lp</p>
        <dl className="decoder">
          <div><dt className="mono">PC</dt><dd>Coating. PC plastic coated, ZC zinc coated.</dd></div>
          <div><dt className="mono">025</dt><dd>Segment size in hundredths of an ounce. 025 is 1/4 oz, 050 is 1/2 oz, 100 is 1 oz.</dd></div>
          <div><dt className="mono">52</dt><dd>Strips per box. An R suffix means a roll instead: 300R and 715R.</dd></div>
          <div><dt className="mono">FE</dt><dd>Steel.</dd></div>
          <div><dt className="mono">USA</dt><dd>Tape. USA US White, CNB China Blue, BLT/LOH Norton Blue.</dd></div>
          <div><dt className="mono">Gp</dt><dd>Colour. Gp grey, Bp black, Zn/Sl silver.</dd></div>
          <div><dt className="mono">Lp</dt><dd>Profile. Lp low profile, Sp standard profile.</dd></div>
        </dl>
      </section>

      <section id="materials" className="resource">
        <h2>Lead, zinc or steel</h2>
        <p>
          Steel is the most widely used balance weight material in North America and the one whose
          price is most stable, because unlike lead and zinc it is not a traded commodity. It is
          also the standard choice where lead is being phased out. Zinc sits between the two. Lead
          remains in the catalog because it is still specified and still ordered, and several US
          states restrict it, so confirm your own state's rules before ordering.
        </p>
      </section>

      <section id="tapes" className="resource">
        <h2>Which tape</h2>
        <p>
          Adhesive weights are supplied on three tape systems: US White, China Blue and Norton Blue
          (LOH). All three use our EasyPeel backing, which is wider than the weight itself, so the
          liner can be gripped at the edge and pulled rather than scraped off the rim.
        </p>
      </section>

      <section id="profiles" className="resource">
        <h2>Low profile or standard profile</h2>
        <p>
          Low profile segments are thinner, which keeps the weight from catching and wearing, and
          they contour to the wheel more easily. Trapezium segments contour more aggressively again.
          Both are stocked in every colour and tape combination.
        </p>
      </section>

      <p><Link to="/application-guide" className="btn btn--primary">Open the application guide</Link></p>
    </div>
  )
}
