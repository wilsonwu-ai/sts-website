import productsRaw from '../../data/products.json'
import categoriesRaw from '../../data/categories.json'

export const products = productsRaw
export const categories = categoriesRaw

export const productsBySlug = new Map(products.map((p) => [p.slug, p]))
export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]))

/* ------------------------------------------------------------------ pricing */

/**
 * Trade buyers compare on unit cost, not box cost. A 0.25oz weight at $3.08 a box is
 * meaningless until you know the box holds 50 - so every price is shown alongside its
 * true per-piece cost.
 */
export function unitPrice(product, price) {
  if (price == null) return null
  if (product.uom === 'piece') return price
  const qty = product.packQty
  if (!qty) return null
  return price / qty
}

export function formatMoney(value, { precision } = {}) {
  if (value == null) return null
  const digits = precision ?? (Math.abs(value) < 1 ? 4 : 2)
  return `$${value.toFixed(digits).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '.00')}`
}

export function uomLabel(product) {
  if (product.uom === 'piece') return 'each'
  if (product.packUnit === 'roll') return 'per roll'
  return 'per box'
}

export function packLabel(product) {
  if (!product.packQty) return null
  const unit = product.packUnit === 'strips' ? 'strips' : product.packUnit === 'roll' ? 'pc roll' : 'pcs'
  const container = product.uom === 'piece' ? 'bag' : product.packUnit === 'roll' ? 'roll' : 'box'
  return `${product.packQty} ${unit} / ${container}`
}

/* ------------------------------------------------------------------ search */

// Part-number search is the primary job. A tire tech types "TR413" or "REG-025-Pb" and expects
// that exact part first, not a relevance-ranked guess. Everything else is secondary.
const normalise = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '')

const searchIndex = products.map((p) => ({
  product: p,
  sku: normalise(p.sku),
  partNumber: normalise(p.partNumber || p.sku),
  haystack: normalise(
    [p.sku, p.partNumber, p.name, p.material, p.coating, p.clipProfile, p.color, p.tape, p.hex, p.thread, p.series]
      .filter(Boolean)
      .join(' ')
  ),
}))

export function searchProducts(query, { limit = 60 } = {}) {
  const q = normalise(query)
  if (!q) return []
  const exact = []
  const prefix = []
  const contains = []
  for (const entry of searchIndex) {
    if (entry.sku === q || entry.partNumber === q) exact.push(entry.product)
    else if (entry.sku.startsWith(q) || entry.partNumber.startsWith(q)) prefix.push(entry.product)
    else if (entry.haystack.includes(q)) contains.push(entry.product)
    if (exact.length + prefix.length + contains.length > limit * 4) break
  }
  return [...exact, ...prefix, ...contains].slice(0, limit)
}

/* ------------------------------------------------------------------ facets */

const FACET_LABELS = {
  material: 'Material',
  coating: 'Coating',
  clipProfile: 'Clip profile',
  sizeSystem: 'Sizing',
  sizeLabel: 'Size',
  color: 'Colour',
  tape: 'Tape',
  profile: 'Profile',
  packUnit: 'Sold as',
  subcategory: 'Type',
  series: 'Series',
  hex: 'HEX',
  thread: 'Thread',
  packQty: 'Pack quantity',
}

export function facetLabel(key) {
  return FACET_LABELS[key] || key
}

const SIZE_SORT = (a, b) => {
  const n = (v) => parseFloat(String(v).replace(/[^\d.]/g, ''))
  const [na, nb] = [n(a), n(b)]
  if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb
  return String(a).localeCompare(String(b), undefined, { numeric: true })
}

/**
 * Facet counts are computed against the products that match every OTHER active filter, so a
 * facet never shows a zero-result option and selecting within one group does not collapse
 * that group's own alternatives. This is the behaviour McMaster-Carr gets right and most
 * parts catalogs get wrong.
 */
export function computeFacets(pool, activeFilters, facetKeys) {
  return facetKeys
    .map((key) => {
      const others = Object.entries(activeFilters).filter(([k, v]) => k !== key && v?.length)
      const scoped = pool.filter((p) => others.every(([k, vals]) => vals.includes(String(p[k]))))
      const counts = new Map()
      for (const p of scoped) {
        const v = p[key]
        if (v == null || v === '') continue
        counts.set(String(v), (counts.get(String(v)) || 0) + 1)
      }
      if (counts.size < 2) return null
      const options = [...counts.entries()]
        .map(([value, count]) => ({ value, count }))
        .sort((a, b) =>
          key === 'sizeLabel' || key === 'packQty' || key === 'hex'
            ? SIZE_SORT(a.value, b.value)
            : a.value.localeCompare(b.value)
        )
      return { key, label: facetLabel(key), options }
    })
    .filter(Boolean)
}

export function applyFilters(pool, activeFilters) {
  const active = Object.entries(activeFilters).filter(([, v]) => v?.length)
  if (!active.length) return pool
  return pool.filter((p) => active.every(([k, vals]) => vals.includes(String(p[k]))))
}

export function categoryProducts(slug) {
  return products.filter((p) => p.category === slug)
}

export const catalogStats = {
  skuCount: products.length,
  categoryCount: categories.length,
  categoryCounts: Object.fromEntries(
    categories.map((c) => [c.slug, products.filter((p) => p.category === c.slug).length])
  ),
}

/* --------------------------------------------------- integrity guard (P1)

   Seven lug nuts share a part number across two bag sizes (10-pc and 40-pc). Any Map keyed on
   `partNumber` therefore silently drops rows, and a silently-shorter catalog is the kind of bug
   nobody notices until a customer cannot find a part. `sku` disambiguates; `partNumber` must
   never be used as a unique key. This asserts that in development so the mistake cannot be
   reintroduced quietly. */
export const partNumberCollisions = (() => {
  const seen = new Map()
  for (const p of products) {
    const pn = p.partNumber || p.sku
    seen.set(pn, (seen.get(pn) || 0) + 1)
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([pn, n]) => ({ partNumber: pn, count: n }))
})()

if (import.meta.env?.DEV) {
  const bySku = new Set(products.map((p) => p.sku))
  if (bySku.size !== products.length) {
    throw new Error(`catalog: sku is not unique (${products.length - bySku.size} duplicates). sku is the primary key.`)
  }
  if (partNumberCollisions.length) {
    console.info(
      `[catalog] ${partNumberCollisions.length} part numbers appear at more than one pack size ` +
        `(${partNumberCollisions.map((c) => c.partNumber).join(', ')}). Key on sku, never partNumber.`
    )
  }
}
