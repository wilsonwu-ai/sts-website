import { Link } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import { useCart } from '../context/CartContext'
import { unitPrice, formatMoney } from '../lib/catalog'

/**
 * Matrix-first catalog.
 *
 * A flat list of 240 clip-on weights is unusable: it repeats "0.25 oz" four times a row and gives
 * a buyer no sense of what varies between adjacent lines. But the catalog is not really 240
 * unrelated parts. It is ~20 SERIES, each of which is one size ladder, and a buyer picks the
 * series first (material, coating, clip profile) then walks the ladder to a size.
 *
 * So the table groups into ladders and puts the series decision in a header, which is where the
 * shopping actually happens. It also surfaces the trap in this data: pack size is not constant
 * within a ladder. Lead clip-ons drop from 50 to 25 pcs/box at 1.75 oz, which makes the box price
 * FALL as the part gets bigger. A buyer comparing box prices down that column without noticing
 * would draw exactly the wrong conclusion, so the group header flags it and the per-piece column
 * is always present.
 */

function groupKey(p) {
  if (p.category === 'clip-on-wheel-weights') return `${p.material}|${p.coating}|${p.seriesCode}`
  if (p.category === 'adhesive-wheel-weights') return `${p.color}|${p.tape}|${p.profile}`
  if (p.category === 'lug-nuts') return `${p.hex || 'Unspecified'} HEX|${p.thread || 'Unspecified thread'}`
  return p.subcategory || p.series || 'All'
}

function groupLabel(p) {
  if (p.category === 'clip-on-wheel-weights')
    return { title: `${p.material} · ${p.clipProfile} profile`, chips: [p.materialSymbol, p.coating.toUpperCase(), p.clipProfile] }
  if (p.category === 'adhesive-wheel-weights')
    return { title: `${p.color} · ${p.tape}`, chips: [p.color, p.tape, p.profile === 'Low Profile' ? 'LP' : 'SP'].filter(Boolean) }
  if (p.category === 'lug-nuts')
    return { title: p.hex ? `${p.hex} HEX · ${p.thread}` : 'Specification on request', chips: [p.hex && `${p.hex} HEX`, p.thread].filter(Boolean) }
  return { title: p.subcategory === 'tpms' ? 'TPMS valves' : 'Tire valves', chips: [p.series].filter(Boolean) }
}

export default function MatrixTable({ rows }) {
  const { priceFor } = useAccount()
  const { add } = useCart()

  const groups = []
  const index = new Map()
  for (const p of rows) {
    const k = groupKey(p)
    if (!index.has(k)) {
      index.set(k, groups.length)
      groups.push({ key: k, meta: groupLabel(p), items: [] })
    }
    groups[index.get(k)].items.push(p)
  }

  return (
    <div className="matrix">
      {groups.map((g) => {
        const priced = g.items.filter((p) => priceFor(p).amount != null)
        const amounts = priced.map((p) => priceFor(p).amount)
        const packs = [...new Set(g.items.map((p) => p.packQty).filter(Boolean))]
        const packVaries = packs.length > 1

        return (
          <section key={g.key} className="matrix__group">
            <header className="matrix__head">
              <div>
                <h3>{g.meta.title}</h3>
                <p className="matrix__chips">
                  {g.meta.chips.map((c) => (
                    <span key={c} className="badge mono">{c}</span>
                  ))}
                  <span className="matrix__meta mono">
                    {g.items.length} size{g.items.length === 1 ? '' : 's'}
                    {packs.length > 0 && (
                      <> · {packs.sort((a, b) => a - b).join(' or ')} pcs/{g.items[0].uom === 'piece' ? 'bag' : 'box'}</>
                    )}
                  </span>
                  {packVaries && (
                    <span className="matrix__warn" title="Box price falls where the pack size drops. Compare the per-piece column.">
                      pack size varies
                    </span>
                  )}
                </p>
              </div>
              {amounts.length > 0 && (
                <p className="matrix__range mono">
                  {formatMoney(Math.min(...amounts), { precision: 2 })} –{' '}
                  {formatMoney(Math.max(...amounts), { precision: 2 })}
                  <span className="matrix__rangeuom">
                    {g.items[0].uom === 'piece' ? ' each' : ' per box'}
                  </span>
                </p>
              )}
            </header>

            <div className="tablewrap">
              <table className="skutable">
                <thead>
                  <tr>
                    <th scope="col">Part no.</th>
                    <th scope="col">Size</th>
                    <th scope="col">Pack</th>
                    <th scope="col" className="num">Price</th>
                    <th scope="col" className="num">Per piece</th>
                    <th scope="col"><span className="sr-only">Add to cart</span></th>
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((p) => {
                    const price = priceFor(p)
                    const per = unitPrice(p, price.amount)
                    return (
                      <tr key={p.sku}>
                        <th scope="row">
                          <Link className="mono skutable__sku" to={`/products/${p.slug}`}>{p.sku}</Link>
                        </th>
                        <td className="mono">{p.sizeLabel || '—'}</td>
                        <td className="mono skutable__pack">
                          {p.packQty ? `${p.packQty} / ${p.uom === 'piece' ? 'bag' : p.packUnit === 'roll' ? 'roll' : 'box'}` : '—'}
                        </td>
                        <td className="num mono">
                          {price.amount == null ? '—' : formatMoney(price.amount, { precision: 2 })}
                          <span className="skutable__uom">{p.uom === 'piece' ? '/ea' : '/box'}</span>
                        </td>
                        <td className="num mono">{per == null ? '—' : formatMoney(per, { precision: 3 })}</td>
                        <td>
                          <button type="button" className="btn btn--add" onClick={() => add(p, 1)}>
                            Add<span className="sr-only"> {p.sku} to cart</span>
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}
    </div>
  )
}
