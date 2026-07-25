import { artFor, plateCaption, plateSpecs } from '../lib/art'
import { asset } from '../lib/asset'

/**
 * The spec plate.
 *
 * Every product image slot on the site is one of these. It is a designed drafting sheet, not an
 * empty box, and it resolves through a four-tier waterfall without ever changing size:
 *
 *   1  real client photography, when it lands
 *   2  a generated drawing from the product's own spec record  (the default today)
 *   3  the branded empty state, where the record cannot support a drawing
 *   4  client photography again later, dropping into the identical slot
 *
 * The slot is locked to 1:1 with `aspect-ratio`, so nothing on any page moves when photos arrive.
 *
 * Deliberately absent: the words "photo pending", "coming soon", "empty", and any dashed
 * placeholder border. A finished drawing does not need an apology, and a page that apologises
 * eight times reads as unfinished to the one person whose confidence this project needs.
 */
export default function SpecPlate({ product, tier = 'A', photo = null, className = '' }) {
  const svg = photo ? null : artFor(product, tier)
  const caption = plateCaption(product, photo ? 'photo' : tier)
  const specs = tier === 'A' ? plateSpecs(product) : []

  return (
    <figure className={`plate plate--${tier.toLowerCase()} ${className}`}>
      {tier === 'A' && (
        <figcaption className="plate__caption mono">
          <span>{caption}</span>
          <span className="plate__sku">{product.sku}</span>
        </figcaption>
      )}

      <div className="plate__frame">
        {photo ? (
          <img src={asset(photo)} alt={product.name} loading="lazy" />
        ) : svg ? (
          <div className="plate__art" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          // Tier 3. Reached when the record genuinely cannot support a drawing - a lug nut with no
          // HEX and no thread. Drawing a generic hexagon there would imply a fitment the data does
          // not specify, which on a wheel fastener is not a cosmetic problem.
          <div className="plate__blank">
            <img src={asset('brand/sts-badge-512.png')} alt="" width="96" height="96" />
            <span className="mono">{product.sku}</span>
          </div>
        )}
      </div>

      {specs.length > 0 && (
        <div className="plate__specs mono">
          {specs.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      )}
    </figure>
  )
}
