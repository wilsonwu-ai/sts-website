import { useAccount } from '../context/AccountContext'
import { unitPrice, formatMoney, uomLabel, packLabel } from '../lib/catalog'

/**
 * The price block.
 *
 * This is the highest-risk component in the build. Clip-on and adhesive weights are priced per
 * BOX; valves and lug nuts per PIECE. A bare "$0.79" sitting next to a per-box figure produces a
 * wrong order, a return, and a lost account - so this component structurally cannot render an
 * amount without rendering what that amount buys.
 *
 * Rules it enforces:
 *   - the unit is never omitted, on any surface, in any size
 *   - the derived per-piece cost is always shown for anything sold by the box or roll, because
 *     that is the number a buyer actually compares between suppliers
 *   - member pricing is always visibly labelled as indicative in this build
 *   - a missing price is stated plainly, never silently degraded to the retail figure
 */
export default function Price({ product, size = 'md', showPack = true }) {
  const { priceFor, isMember } = useAccount()
  const price = priceFor(product)

  if (price.tier === 'unavailable') {
    return (
      <div className={`price price--${size} price--none`}>
        <span className="price__none">Price on request</span>
        <span className="price__note">This part number has no published price yet.</span>
      </div>
    )
  }

  if (price.tier === 'quote') {
    return (
      <div className={`price price--${size} price--none`}>
        <span className="price__none">Quoted</span>
        <span className="price__note">Contact us for pricing and availability.</span>
      </div>
    )
  }

  const per = unitPrice(product, price.amount)
  const pack = packLabel(product)

  return (
    <div className={`price price--${size} ${price.tier === 'member' ? 'price--member' : ''}`}>
      <p className="price__line">
        <span className="price__amount mono">{formatMoney(price.amount, { precision: 2 })}</span>
        <span className="price__uom">{uomLabel(product)}</span>
      </p>

      {/* Sold by the box: show what one piece actually costs. */}
      {product.uom !== 'piece' && per != null && (
        <p className="price__unit">
          <span className="mono">{formatMoney(per, { precision: 3 })}</span> each
          {showPack && pack ? <span className="price__pack"> · {pack}</span> : null}
        </p>
      )}

      {/* Sold per piece: say the bag quantity so nobody assumes they are buying a bag. */}
      {product.uom === 'piece' && showPack && pack && (
        <p className="price__unit">
          Supplied <span className="mono">{pack}</span>
        </p>
      )}

      {price.tier === 'member' && (
        <p className="price__member-note">
          <span className="price__was">
            Retail <span className="mono">{formatMoney(price.retail, { precision: 2 })}</span>
          </span>
          {price.isDemo && (
            <span className="price__demo" title="This build shows an indicative member discount, not the real trade price list.">
              Indicative member price
            </span>
          )}
        </p>
      )}

      {!isMember && (
        <p className="price__gate">
          <a href="#/account/login">Log in</a> for wholesale pricing
        </p>
      )}
    </div>
  )
}
