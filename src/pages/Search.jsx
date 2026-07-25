import { useSearchParams, Link } from 'react-router-dom'
import { searchProducts, formatMoney, packLabel, unitPrice } from '../lib/catalog'

export default function Search() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const results = searchProducts(q, { limit: 200 })

  return (
    <div className="page">
      <h1>Search</h1>
      <p className="page__lede">
        {results.length} result{results.length === 1 ? '' : 's'} for <span className="mono">{q}</span>
      </p>

      {results.length === 0 ? (
        <div className="empty">
          <h2>No part matches that.</h2>
          <p>Check the part number, or contact us and we will identify it for you.</p>
          <Link to="/contact" className="btn btn--primary">Contact us</Link>
        </div>
      ) : (
        <div className="tablewrap">
          <table className="skutable">
            <thead>
              <tr>
                <th scope="col">Part no.</th>
                <th scope="col">Description</th>
                <th scope="col">Pack</th>
                <th scope="col" className="num">Price</th>
                <th scope="col" className="num">Per piece</th>
              </tr>
            </thead>
            <tbody>
              {results.map((p) => {
                const per = unitPrice(p, p.priceRetail)
                return (
                  <tr key={p.sku}>
                    <th scope="row"><Link className="mono" to={`/products/${p.slug}`}>{p.sku}</Link></th>
                    <td>{p.name}</td>
                    <td className="mono">{packLabel(p) || '—'}</td>
                    <td className="num mono">
                      {formatMoney(p.priceRetail, { precision: 2 })}
                      <span className="skutable__uom">{p.uom === 'piece' ? '/ea' : '/box'}</span>
                    </td>
                    <td className="num mono">{per == null ? '—' : formatMoney(per, { precision: 3 })}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
