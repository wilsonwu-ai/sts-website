import { useMemo, useState } from 'react'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import {
  categoryBySlug,
  categoryProducts,
  computeFacets,
  applyFilters,
  unitPrice,
  formatMoney,
  packLabel,
} from '../lib/catalog'
import { useAccount } from '../context/AccountContext'
import { useCart } from '../context/CartContext'
import NotFound from './NotFound'
import SpecPlate from '../components/SpecPlate'
import MatrixTable from '../components/MatrixTable'
import { asset } from '../lib/asset'

/**
 * Category browse.
 *
 * Defaults to a TABLE, not a card grid. This is the deliberate divergence from every consumer
 * commerce pattern: a buyer choosing between 240 clip-on weights is comparing part numbers,
 * sizes, pack quantities and unit costs across rows. Cards hide exactly the columns they need
 * and force scrolling to compare two things. Density is the feature.
 *
 * The per-piece column sits next to the per-box column on every row, permanently, because that
 * is the number buyers actually compare between suppliers and the box price alone is misleading
 * whenever pack size changes (lead clip-ons drop from 50 to 25 pcs/box at 1.75 oz).
 */

const SORTS = {
  size: { label: 'Size, low to high', fn: (a, b) => (a.grams ?? a.sizeValue ?? 0) - (b.grams ?? b.sizeValue ?? 0) },
  priceAsc: { label: 'Price, low to high', fn: (a, b) => (a.priceRetail ?? 1e9) - (b.priceRetail ?? 1e9) },
  unitAsc: {
    label: 'Unit price, low to high',
    fn: (a, b) => (unitPrice(a, a.priceRetail) ?? 1e9) - (unitPrice(b, b.priceRetail) ?? 1e9),
  },
  sku: { label: 'Part number', fn: (a, b) => a.sku.localeCompare(b.sku, undefined, { numeric: true }) },
}

export default function Category() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()
  const [view, setView] = useState('matrix')
  const [sort, setSort] = useState('size')
  const [limit, setLimit] = useState(120)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const meta = categoryBySlug.get(category)
  const pool = useMemo(() => (meta ? categoryProducts(category) : []), [category, meta])

  // Filters live in the URL so a filtered view is linkable - a rep sends a buyer a link to
  // "coated zinc, MC profile" and it opens exactly there.
  const activeFilters = useMemo(() => {
    const f = {}
    for (const [k, v] of params.entries()) {
      if (k === 'sort' || k === 'view') continue
      f[k] = v.split('|').filter(Boolean)
    }
    return f
  }, [params])

  const facets = useMemo(
    () => (meta ? computeFacets(pool, activeFilters, meta.facets) : []),
    [pool, activeFilters, meta]
  )

  const filtered = useMemo(() => {
    const rows = applyFilters(pool, activeFilters)
    return [...rows].sort(SORTS[sort]?.fn || SORTS.size.fn)
  }, [pool, activeFilters, sort])

  if (!meta) return <NotFound />

  const toggle = (key, value) => {
    const next = new URLSearchParams(params)
    const current = (next.get(key) || '').split('|').filter(Boolean)
    const updated = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
    if (updated.length) next.set(key, updated.join('|'))
    else next.delete(key)
    setParams(next, { replace: true })
    setLimit(120)
  }

  const clearAll = () => setParams(new URLSearchParams(), { replace: true })

  const chips = Object.entries(activeFilters).flatMap(([k, vals]) => vals.map((v) => ({ key: k, value: v })))

  return (
    <div className="category">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
        <Link to="/catalog">Catalog</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">{meta.name}</span>
      </nav>

      <header className="category__head">
        <h1>{meta.name}</h1>
        <p className="category__blurb">{meta.blurb}</p>
      </header>

      <div className="category__body">
        <button
          type="button"
          className="facets__toggle btn btn--ghost"
          aria-expanded={filtersOpen}
          aria-controls="facet-rail"
          onClick={() => setFiltersOpen((v) => !v)}
        >
          {filtersOpen ? 'Hide filters' : 'Filter'}
          {chips.length > 0 && <span className="facets__badge mono">{chips.length}</span>}
        </button>

        <aside
          id="facet-rail"
          className={`facets ${filtersOpen ? 'is-open' : ''}`}
          aria-label="Filter products"
        >
          <div className="facets__head">
            <h2>Filter</h2>
            {chips.length > 0 && (
              <button type="button" className="btn btn--text" onClick={clearAll}>
                Clear all
              </button>
            )}
          </div>

          {facets.map((facet) => (
            <fieldset key={facet.key} className="facet">
              <legend>{facet.label}</legend>
              {facet.options.map((opt) => {
                const checked = (activeFilters[facet.key] || []).includes(opt.value)
                return (
                  <label key={opt.value} className="facet__option">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(facet.key, opt.value)}
                    />
                    <span className="facet__label">{opt.value}</span>
                    <span className="facet__count mono">{opt.count}</span>
                  </label>
                )
              })}
            </fieldset>
          ))}
        </aside>

        <section className="results" aria-live="polite">
          <div className="results__bar">
            <p className="results__count">
              <strong className="mono">{filtered.length}</strong> of{' '}
              <span className="mono">{pool.length}</span> part numbers
              {filtered.length > limit && <> · showing {Math.min(limit, filtered.length)}</>}
            </p>

            <div className="results__controls">
              <label className="sr-only" htmlFor="sort">Sort by</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(SORTS).map(([k, s]) => (
                  <option key={k} value={k}>{s.label}</option>
                ))}
              </select>

              <div className="viewtoggle" role="group" aria-label="View">
                <button
                  type="button"
                  aria-pressed={view === 'matrix'}
                  onClick={() => setView('matrix')}
                >
                  Series
                </button>
                <button
                  type="button"
                  aria-pressed={view === 'table'}
                  onClick={() => setView('table')}
                >
                  Flat
                </button>
                <button
                  type="button"
                  aria-pressed={view === 'grid'}
                  onClick={() => setView('grid')}
                >
                  Grid
                </button>
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <ul className="chips" aria-label="Active filters">
              {chips.map((c) => (
                <li key={`${c.key}:${c.value}`}>
                  <button type="button" onClick={() => toggle(c.key, c.value)}>
                    {c.value} <span aria-hidden="true">×</span>
                    <span className="sr-only">Remove filter</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>No part numbers match those filters.</h3>
              <p>Remove a filter to widen the search.</p>
              <button type="button" className="btn btn--primary" onClick={clearAll}>
                Clear all filters
              </button>
            </div>
          ) : view === 'matrix' ? (
            <MatrixTable rows={filtered.slice(0, limit)} />
          ) : view === 'table' ? (
            <ResultTable rows={filtered.slice(0, limit)} />
          ) : (
            <ResultGrid rows={filtered.slice(0, limit)} />
          )}

          {filtered.length > limit && (
            <button type="button" className="btn btn--ghost results__more" onClick={() => setLimit((l) => l + 120)}>
              Show more part numbers
            </button>
          )}
        </section>
      </div>
    </div>
  )
}

function ResultTable({ rows }) {
  const { priceFor } = useAccount()
  const { add } = useCart()

  return (
    <div className="tablewrap">
      <table className="skutable">
        <thead>
          <tr>
            <th scope="col">Part no.</th>
            <th scope="col">Size</th>
            <th scope="col">Spec</th>
            <th scope="col">Pack</th>
            <th scope="col" className="num">Price</th>
            <th scope="col" className="num">Per piece</th>
            <th scope="col"><span className="sr-only">Add to cart</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => {
            const price = priceFor(p)
            const per = unitPrice(p, price.amount)
            return (
              <tr key={p.sku}>
                <th scope="row">
                  <Link className="mono skutable__sku" to={`/products/${p.slug}`}>{p.sku}</Link>
                </th>
                <td className="mono">{p.sizeLabel || '—'}</td>
                <td>
                  <SpecBadges product={p} />
                </td>
                <td className="mono skutable__pack">{packLabel(p) || '—'}</td>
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
  )
}

/**
 * Spec badges. The highest-value, lowest-effort technique in the whole reference set: a trade
 * buyer scans `Zn · COATED · MC · 25/box` and never opens the product page.
 */
function SpecBadges({ product: p }) {
  const badges = [
    p.materialSymbol,
    p.coated === true ? 'COATED' : p.coated === false ? 'UNCOATED' : null,
    p.clipProfile,
    p.color,
    p.tape,
    p.profile === 'Low Profile' ? 'LP' : p.profile === 'Standard Profile' ? 'SP' : null,
    p.hex ? `${p.hex} HEX` : null,
    p.thread,
  ].filter(Boolean)

  return (
    <span className="badges">
      {badges.map((b) => (
        <span key={b} className="badge mono">{b}</span>
      ))}
    </span>
  )
}

function ResultGrid({ rows }) {
  const { priceFor } = useAccount()
  const { add } = useCart()

  return (
    <ul className="grid">
      {rows.map((p) => {
        const price = priceFor(p)
        const per = unitPrice(p, price.amount)
        return (
          <li key={p.sku} className="card">
            {/*
              Image slot with a locked aspect ratio and a designed empty state. Nothing on this
              page moves when the client's photography finally lands.
            */}
            <Link to={`/products/${p.slug}`} className="card__media" aria-hidden="true" tabIndex={-1}>
              <SpecPlate product={p} tier="B" />
            </Link>
            <div className="card__body">
              <Link className="card__title" to={`/products/${p.slug}`}>{p.name}</Link>
              <p className="mono card__sku">{p.sku}</p>
              <SpecBadges product={p} />
              <p className="card__price">
                <span className="mono">{price.amount == null ? '—' : formatMoney(price.amount, { precision: 2 })}</span>
                <span className="card__uom">{p.uom === 'piece' ? 'each' : 'per box'}</span>
              </p>
              {per != null && p.uom !== 'piece' && (
                <p className="card__unit mono">{formatMoney(per, { precision: 3 })} each · {packLabel(p)}</p>
              )}
              <button type="button" className="btn btn--add" onClick={() => add(p, 1)}>
                Add to cart
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
