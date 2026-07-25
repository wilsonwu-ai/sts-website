import { Link } from 'react-router-dom'
import { catalogStats } from '../lib/catalog'

export default function About() {
  return (
    <div className="page page--narrow">
      <h1>About Steady Tire Supply</h1>

      <p className="page__lede">
        We have supplied wheel accessories to the North American tire trade for more than 20 years.
        Wheel weights, tire valves, lug nuts. Nothing else.
      </p>

      <h2>What we sell</h2>
      <p>
        {catalogStats.skuCount} part numbers across clip-on wheel weights, steel adhesive weights,
        tire valves and lug nuts. Clip-on weights come in lead, zinc and steel, in coated and
        un-coated series, across six rim-flange profiles, in both imperial and metric sizes. That
        depth is the point: a general tire distributor carries a handful of weights, and we carry
        the range that means the exact part for the wheel in front of you is on the shelf.
      </p>

      <h2>Where we ship from</h2>
      <p>
        Our warehouse is at 465 Hwy 74 South, Peachtree City, Georgia, and we ship across the United
        States. Our North American operation is consolidated there.
      </p>

      <h2>Quality</h2>
      <p>
        Our coated series is developed to meet automobile manufacturer requirements. The coating
        resists corrosion and car-wash chemicals, and the finish is colour-matched to commonly used
        wheels. Adhesive weights use our EasyPeel tape, where the backing is wider than the weight
        so the liner can be pulled off without scraping the rim.
      </p>

      <h2>How to buy</h2>
      <p>
        Retail pricing is public on every part number. Tire shops, jobbers and distributors can
        apply for a trade account to see wholesale pricing: one nationwide price list, not tiered
        by store, region or customer.
      </p>

      <p>
        <Link to="/become-a-dealer" className="btn btn--primary">Apply for a trade account</Link>{' '}
        <Link to="/contact" className="btn btn--ghost">Contact us</Link>
      </p>
    </div>
  )
}
