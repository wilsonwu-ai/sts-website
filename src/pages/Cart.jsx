import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAccount } from '../context/AccountContext'
import { formatMoney, packLabel } from '../lib/catalog'
import { submit, formatOrderRequest } from '../lib/submit'
import SubmitResult from '../components/SubmitResult'

/**
 * Cart.
 *
 * Phase 1 is not transactional: this submits an order REQUEST, which the warehouse prices and
 * confirms. That is stated plainly rather than dressed up as a checkout, because a trade buyer
 * who thinks they have placed an order and has not is a much worse outcome than one who knows
 * they are asking for a confirmation.
 */
export default function Cart() {
  const { lines, summary, setContainers, remove, clear } = useCart()
  const { isMember, account } = useAccount()
  const [result, setResult] = useState(null)
  const [sending, setSending] = useState(false)

  const sendOrder = async () => {
    setSending(true)
    const body = formatOrderRequest({ lines, summary, account })
    const res = await submit('order', {
      subject: `Order request - ${summary.lineCount} lines, ${summary.pieceCount.toLocaleString()} pieces`,
      body,
      meta: { lineCount: summary.lineCount, subtotal: summary.subtotal },
    })
    setSending(false)
    setResult(res)
  }

  if (!lines.length) {
    return (
      <div className="page page--narrow">
        <h1>Your cart is empty</h1>
        <p>Add part numbers from the catalog, or search for one directly.</p>
        <Link to="/catalog" className="btn btn--primary">Browse the catalog</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Cart</h1>

      <SubmitResult result={result} kind="Order request" onReset={() => setResult(null)} />

      <div className="tablewrap">
        <table className="skutable carttable">
          <thead>
            <tr>
              <th scope="col">Part no.</th>
              <th scope="col">Description</th>
              <th scope="col">Pack</th>
              <th scope="col" className="num">Unit price</th>
              <th scope="col" className="num">Qty</th>
              <th scope="col" className="num">Pieces</th>
              <th scope="col" className="num">Line total</th>
              <th scope="col"><span className="sr-only">Remove</span></th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.slug}>
                <th scope="row">
                  <Link className="mono" to={`/products/${l.product.slug}`}>{l.product.sku}</Link>
                </th>
                <td>{l.product.name}</td>
                <td className="mono">{packLabel(l.product) || '—'}</td>
                <td className="num mono">
                  {l.price.amount == null ? '—' : formatMoney(l.price.amount, { precision: 2 })}
                  <span className="skutable__uom">{l.product.uom === 'piece' ? '/ea' : '/box'}</span>
                </td>
                <td className="num">
                  <label className="sr-only" htmlFor={`qty-${l.slug}`}>
                    Quantity of {l.product.sku} in {l.product.uom === 'piece' ? 'pieces' : 'boxes'}
                  </label>
                  <input
                    id={`qty-${l.slug}`}
                    className="mono cart__qty"
                    type="number"
                    min="1"
                    step="1"
                    value={l.containers}
                    onChange={(e) => setContainers(l.slug, parseInt(e.target.value, 10) || 0)}
                  />
                </td>
                <td className="num mono">{l.pieces.toLocaleString()}</td>
                <td className="num mono">{l.lineTotal == null ? '—' : formatMoney(l.lineTotal, { precision: 2 })}</td>
                <td>
                  <button type="button" className="btn btn--text" onClick={() => remove(l.slug)}>
                    Remove<span className="sr-only"> {l.product.sku}</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart__foot">
        <button type="button" className="btn btn--text" onClick={clear}>Empty cart</button>

        <div className="cart__totals">
          <p>
            <span>{summary.lineCount} line{summary.lineCount === 1 ? '' : 's'}</span>
            <span className="mono">{summary.pieceCount.toLocaleString()} pieces</span>
          </p>
          <p className="cart__subtotal">
            <span>Subtotal</span>
            <strong className="mono">{formatMoney(summary.subtotal, { precision: 2 })}</strong>
          </p>
          <p className="cart__note">
            {isMember
              ? 'Indicative member pricing. Freight and tax are quoted separately.'
              : 'Retail pricing. Approved trade accounts see wholesale pricing after login.'}
          </p>
          <button
            type="button"
            className="btn btn--primary btn--lg"
            onClick={sendOrder}
            disabled={sending || lines.length === 0}
          >
            {sending ? 'Preparing…' : 'Submit order request'}
          </button>
          <p className="cart__note">
            This sends the list to the warehouse for pricing and stock confirmation. It is not a
            completed purchase and nothing is charged.
          </p>
        </div>
      </div>
    </div>
  )
}
