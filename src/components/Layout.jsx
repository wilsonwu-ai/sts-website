import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import { useCart } from '../context/CartContext'
import { searchProducts, catalogStats } from '../lib/catalog'
import { asset } from '../lib/asset'

const NAP = {
  street: '465 Hwy 74 South',
  city: 'Peachtree City, GA 30269',
  phone: '1-404-695-7300',
  phoneHref: '+14046957300',
}

/**
 * Header search.
 *
 * Roughly the whole point of the header. A tire tech arrives holding a part number; the fastest
 * possible path from "I have TR413 written on a slip" to "it is in the cart" is the single most
 * valuable interaction on this site. Matches resolve locally against all 370 SKUs, so there is
 * no network round trip on bad shop-floor LTE.
 */
function PartSearch() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const boxRef = useRef(null)

  const results = q.trim().length >= 2 ? searchProducts(q, { limit: 8 }) : []

  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const go = (product) => {
    setOpen(false)
    setQ('')
    navigate(`/products/${product.slug}`)
  }

  const onKeyDown = (e) => {
    if (!results.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(results[active] || results[0]) }
    else if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div className="partsearch" ref={boxRef}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          if (results.length) return go(results[active] || results[0])
          if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`)
        }}
      >
        <label htmlFor="part-search" className="sr-only">
          Search by part number or description
        </label>
        <input
          id="part-search"
          className="partsearch__input mono"
          type="search"
          autoComplete="off"
          placeholder="Part number, e.g. REG-100-Zn or TR413"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0) }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          aria-expanded={open && results.length > 0}
          aria-controls="part-search-results"
          aria-autocomplete="list"
        />
      </form>

      {open && results.length > 0 && (
        <ul className="partsearch__results" id="part-search-results" role="listbox">
          {results.map((p, i) => (
            <li key={p.sku} role="option" aria-selected={i === active}>
              <button
                type="button"
                className={i === active ? 'is-active' : undefined}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(p)}
              >
                <span className="mono partsearch__sku">{p.sku}</span>
                <span className="partsearch__name">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && q.trim().length >= 2 && results.length === 0 && (
        <div className="partsearch__results partsearch__empty">
          No part matches “{q}”. Search all {catalogStats.skuCount} part numbers, or{' '}
          <Link to="/contact" onClick={() => setOpen(false)}>ask us</Link>.
        </div>
      )}
    </div>
  )
}

export default function Layout({ children }) {
  const { account, isMember, signOut } = useAccount()
  const { summary } = useCart()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  // Sticky table headers and the sticky facet rail both need to clear the site header. Its height
  // changes with viewport (the nav wraps, the preview banner wraps), so measure it rather than
  // guessing - a wrong constant here parks the column headers on top of row two.
  const headerRef = useRef(null)
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const apply = () => {
      document.documentElement.style.setProperty('--sts-sticky-top', `${Math.round(el.getBoundingClientRect().height)}px`)
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    window.addEventListener('resize', apply)
    return () => { ro.disconnect(); window.removeEventListener('resize', apply) }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      {/*
        This banner is deliberately unmissable. The build carries indicative member pricing and
        placeholder retail figures, and the single worst outcome of this project would be the
        client forwarding a preview URL to a customer who then quotes a price off it.
      */}
      <div className="preview-banner" role="status">
        <strong>Preview build.</strong> Prices shown are placeholders for design review, not the
        published price list.
      </div>

      <header className="siteheader" ref={headerRef}>
        <div className="siteheader__bar">
          <Link to="/" className="siteheader__logo" aria-label="Steady Tire Supply, home">
            <img src={asset("brand/steady-wordmark.png")} alt="" width="150" height="44" />
            <span className="sr-only">Steady Tire Supply</span>
          </Link>

          <button
            type="button"
            className="siteheader__toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>

          <nav id="primary-nav" className={`siteheader__nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
            <NavLink to="/catalog">Catalog</NavLink>
            <NavLink to="/application-guide">Application Guide</NavLink>
            <NavLink to="/resources">Resources</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="siteheader__search"><PartSearch /></div>

          <div className="siteheader__actions">
            <Link to="/cart" className="siteheader__cart">
              Cart
              {summary.lineCount > 0 && (
                <span className="siteheader__count mono" aria-label={`${summary.lineCount} lines in cart`}>
                  {summary.lineCount}
                </span>
              )}
            </Link>
            {isMember ? (
              <>
                <Link to="/account" className="btn btn--ghost">{account.company || 'My account'}</Link>
                <button type="button" className="btn btn--text" onClick={signOut}>Sign out</button>
              </>
            ) : (
              <>
                <Link to="/become-a-dealer" className="btn btn--ghost">Apply for an account</Link>
                <Link to="/account/login" className="btn btn--primary">Wholesale login</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="sitefooter">
        <div className="sitefooter__grid">
          <div className="sitefooter__brand">
            <img src={asset("brand/steady-wordmark.png")} alt="Steady Tire Supply" width="160" height="47" />
            <p className="sitefooter__descriptor">Wheel Accessories Distributor</p>
          </div>

          <nav aria-label="Products">
            <h2>Products</h2>
            <Link to="/catalog/clip-on-wheel-weights">Clip-On Wheel Weights</Link>
            <Link to="/catalog/adhesive-wheel-weights">Adhesive Wheel Weights</Link>
            <Link to="/catalog/tpms-and-valves">TPMS &amp; Tire Valves</Link>
            <Link to="/catalog/lug-nuts">Lug Nuts</Link>
          </nav>

          <nav aria-label="Company">
            <h2>Company</h2>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/become-a-dealer">Become a dealer</Link>
          </nav>

          <nav aria-label="Support">
            <h2>Support</h2>
            <Link to="/application-guide">Application guide</Link>
            <Link to="/resources">Technical resources</Link>
            <Link to="/resources#part-number-decoder">Part number decoder</Link>
          </nav>

          <address className="sitefooter__nap">
            <h2>Warehouse</h2>
            {NAP.street}
            <br />
            {NAP.city}
            <br />
            <a className="mono" href={`tel:${NAP.phoneHref}`}>{NAP.phone}</a>
          </address>
        </div>

        <p className="sitefooter__legal">
          © {new Date().getFullYear()} Steady Tire Supply. All rights reserved.
        </p>
      </footer>
    </>
  )
}
