import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { productsBySlug, products, categoryBySlug, packLabel, unitPrice, formatMoney } from '../lib/catalog'
import { useCart } from '../context/CartContext'
import Price from '../components/Price'
import NotFound from './NotFound'
import { asset } from '../lib/asset'

/**
 * Product detail.
 *
 * Structured for a buyer who already knows roughly what they want and is confirming three things:
 * is this the right part, what does it actually cost per piece, and how many come in a box. Those
 * three answers are above the fold. Everything else is reference material below.
 *
 * The variant table is the important part: a buyer landing on "1.00 oz Zinc, MC profile" almost
 * always wants a different SIZE of the same series, so the whole size ladder is on the page with
 * live prices and an add control per row. That removes a whole browse loop.
 */
export default function Product() {
  const { slug } = useParams()
  const product = productsBySlug.get(slug)
  const { add } = useCart()
  const [containers, setContainers] = useState(1)

  // Same material + coating + clip series, every size. The ladder a buyer actually shops.
  const ladder = useMemo(() => {
    if (!product) return []
    if (product.category !== 'clip-on-wheel-weights') return []
    return products
      .filter(
        (p) =>
          p.category === product.category &&
          p.material === product.material &&
          p.coating === product.coating &&
          p.seriesCode === product.seriesCode
      )
      .sort((a, b) => (a.sizeValue ?? 0) - (b.sizeValue ?? 0))
  }, [product])

  if (!product) return <NotFound />

  const category = categoryBySlug.get(product.category)
  const pieces = product.uom === 'piece' ? containers : (product.packQty || 0) * containers

  const specs = [
    ['Part number', product.sku],
    ['Material', product.material],
    ['Coating', product.coating],
    ['Clip profile', product.clipProfile],
    ['Size', product.sizeLabel],
    ['Mass', product.grams ? `${product.grams} g` : null],
    ['Colour', product.color],
    ['Tape', product.tape],
    ['Segment profile', product.profile],
    ['Thickness', product.thickness],
    ['HEX', product.hex ? `${product.hex} mm` : null],
    ['Thread', product.thread],
    ['Length', product.length],
    ['Pack', packLabel(product)],
    ['Sold by', product.uom === 'piece' ? 'The piece' : product.packUnit === 'roll' ? 'The roll' : 'The box'],
  ].filter(([, v]) => v)

  return (
    <article className="pdp">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
        <Link to="/catalog">Catalog</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/catalog/${product.category}`}>{category?.name}</Link>{' '}
        <span aria-hidden="true">/</span> <span aria-current="page" className="mono">{product.sku}</span>
      </nav>

      <div className="pdp__top">
        <div className="pdp__media">
          <div className="pdp__placeholder">
            <img src={asset("brand/sts-badge-512.png")} alt="" width="120" height="120" />
            <p className="mono">{product.sku}</p>
            <p className="pdp__photonote">Product photography to follow</p>
          </div>
        </div>

        <div className="pdp__buy">
          <p className="pdp__eyebrow mono">{product.sku}</p>
          <h1>{product.name}</h1>

          <div className="badges badges--lg">
            {[product.materialSymbol, product.coating, product.clipProfile, product.color, product.tape]
              .filter(Boolean)
              .map((b) => (
                <span key={b} className="badge mono">{b}</span>
              ))}
          </div>

          <Price product={product} size="lg" />

          <div className="pdp__order">
            <label htmlFor="qty">
              {product.uom === 'piece' ? 'Pieces' : product.packUnit === 'roll' ? 'Rolls' : 'Boxes'}
            </label>
            <input
              id="qty"
              className="mono"
              type="number"
              min="1"
              step="1"
              value={containers}
              onChange={(e) => setContainers(Math.max(1, parseInt(e.target.value, 10) || 1))}
            />
            <button type="button" className="btn btn--primary btn--lg" onClick={() => add(product, containers)}>
              Add to cart
            </button>
          </div>

          {/* Restating the real piece count is what stops a buyer ordering 10 boxes thinking
              they ordered 10 weights. */}
          <p className="pdp__resolves">
            {containers} {product.uom === 'piece' ? 'piece' : product.packUnit === 'roll' ? 'roll' : 'box'}
            {containers === 1 ? '' : 's'}
            {product.uom !== 'piece' && product.packQty ? (
              <>
                {' '}= <strong className="mono">{pieces.toLocaleString()}</strong> pieces
              </>
            ) : null}
          </p>

          <p className="pdp__ship">Ships from Peachtree City, Georgia.</p>
        </div>
      </div>

      <div className="pdp__detail">
        <section className="pdp__specs">
          <h2>Specifications</h2>
          <table className="spectable">
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td className="mono">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {product.clipProfileNote && <p className="pdp__note">{product.clipProfileNote}</p>}
        </section>

        {ladder.length > 1 && (
          <section className="pdp__ladder">
            <h2>
              All sizes in this series
              <span className="pdp__laddersub">
                {product.material} · {product.coating} · {product.clipProfile} profile
              </span>
            </h2>
            <div className="tablewrap">
              <table className="skutable">
                <thead>
                  <tr>
                    <th scope="col">Part no.</th>
                    <th scope="col">Size</th>
                    <th scope="col">Pack</th>
                    <th scope="col" className="num">Price</th>
                    <th scope="col" className="num">Per piece</th>
                    <th scope="col"><span className="sr-only">Add</span></th>
                  </tr>
                </thead>
                <tbody>
                  {ladder.map((p) => {
                    const per = unitPrice(p, p.priceRetail)
                    return (
                      <tr key={p.sku} className={p.sku === product.sku ? 'is-current' : undefined}>
                        <th scope="row">
                          {p.sku === product.sku ? (
                            <span className="mono">{p.sku}</span>
                          ) : (
                            <Link className="mono" to={`/products/${p.slug}`}>{p.sku}</Link>
                          )}
                        </th>
                        <td className="mono">{p.sizeLabel}</td>
                        <td className="mono">{packLabel(p)}</td>
                        <td className="num mono">{formatMoney(p.priceRetail, { precision: 2 })}</td>
                        <td className="num mono">{per == null ? '—' : formatMoney(per, { precision: 3 })}</td>
                        <td>
                          <button type="button" className="btn btn--add" onClick={() => add(p, 1)}>
                            Add<span className="sr-only"> {p.sku}</span>
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </article>
  )
}
