import { Link } from 'react-router-dom'
import { categories, catalogStats, products, formatMoney, unitPrice } from '../lib/catalog'
import { asset } from '../lib/asset'

export default function Catalog() {
  return (
    <div className="page">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Catalog</span>
      </nav>

      <header className="page__head">
        <h1>Catalog</h1>
        <p className="page__lede">
          {catalogStats.skuCount} part numbers across {catalogStats.categoryCount} categories. Retail
          pricing is shown on every line. Approved trade accounts see wholesale pricing after login.
        </p>
      </header>

      <ul className="cathub">
        {categories.map((c) => {
          const rows = products.filter((p) => p.category === c.slug && p.priceRetail != null)
          const cheapest = rows.reduce((m, p) => (p.priceRetail < m.priceRetail ? p : m), rows[0])
          const per = cheapest ? unitPrice(cheapest, cheapest.priceRetail) : null
          return (
            <li key={c.slug} className="cathub__item">
              <div className="cathub__media" aria-hidden="true">
                <img src={asset("brand/sts-badge-512.png")} alt="" width="48" height="48" />
              </div>
              <div>
                <h2><Link to={`/catalog/${c.slug}`}>{c.name}</Link></h2>
                <p>{c.blurb}</p>
                <p className="cathub__meta mono">
                  {catalogStats.categoryCounts[c.slug]} part numbers
                  {cheapest && <> · from {formatMoney(cheapest.priceRetail, { precision: 2 })}
                    {cheapest.uom === 'piece' ? ' each' : ' per box'}</>}
                  {per != null && cheapest.uom !== 'piece' && <> ({formatMoney(per, { precision: 3 })} per piece)</>}
                </p>
              </div>
            </li>
          )
        })}
      </ul>

      <section className="callout">
        <h2>Not sure which weight you need?</h2>
        <p>
          The application guide keys vehicles to the correct clip profile, and the part number
          decoder explains every code in the catalog.
        </p>
        <Link to="/application-guide" className="btn btn--primary">Open the application guide</Link>
      </section>
    </div>
  )
}
