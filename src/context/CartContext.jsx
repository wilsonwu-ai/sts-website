import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react'
import { productsBySlug, unitPrice } from '../lib/catalog'
import { useAccount } from './AccountContext'

/**
 * Cart.
 *
 * The unit-of-measure split is the thing that makes this cart non-generic. Clip-on and adhesive
 * weights are sold and priced BY THE BOX; valves and lug nuts are priced PER PIECE but supplied in
 * bags. A line item therefore always carries both numbers - how many selling units, and how many
 * actual pieces that works out to - because a buyer ordering "10" needs to know whether that is
 * 10 boxes of 25 (250 weights) or 10 individual lug nuts.
 */

const CartContext = createContext(null)
const STORAGE_KEY = 'sts.cart.v1'

export function CartProvider({ children }) {
  const { priceFor } = useAccount()
  const [lines, setLines] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      // Drop anything whose SKU no longer exists rather than rendering a broken line.
      return Array.isArray(parsed) ? parsed.filter((l) => productsBySlug.has(l.slug) && l.containers > 0) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* ignore */
    }
  }, [lines])

  const add = useCallback((product, containers = 1) => {
    const n = Math.max(1, Math.floor(containers) || 1)
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === product.slug)
      if (i === -1) return [...prev, { slug: product.slug, containers: n }]
      const next = [...prev]
      next[i] = { ...next[i], containers: next[i].containers + n }
      return next
    })
  }, [])

  const setContainers = useCallback((slug, containers) => {
    const n = Math.floor(containers)
    setLines((prev) =>
      n <= 0 ? prev.filter((l) => l.slug !== slug) : prev.map((l) => (l.slug === slug ? { ...l, containers: n } : l))
    )
  }, [])

  const remove = useCallback((slug) => setLines((prev) => prev.filter((l) => l.slug !== slug)), [])
  const clear = useCallback(() => setLines([]), [])

  const detailed = useMemo(
    () =>
      lines.map((line) => {
        const product = productsBySlug.get(line.slug)
        const price = priceFor(product)
        const lineTotal = price.amount == null ? null : Math.round(price.amount * line.containers * 100) / 100
        return {
          ...line,
          product,
          price,
          lineTotal,
          // How many physical pieces this line actually represents.
          pieces: product.uom === 'piece' ? line.containers : (product.packQty || 0) * line.containers,
          perPiece: unitPrice(product, price.amount),
        }
      }),
    [lines, priceFor]
  )

  const summary = useMemo(() => {
    const priced = detailed.filter((l) => l.lineTotal != null)
    const subtotal = Math.round(priced.reduce((a, l) => a + l.lineTotal, 0) * 100) / 100
    return {
      lineCount: detailed.length,
      containerCount: detailed.reduce((a, l) => a + l.containers, 0),
      pieceCount: detailed.reduce((a, l) => a + l.pieces, 0),
      subtotal,
      hasQuoteOnly: detailed.some((l) => l.lineTotal == null),
    }
  }, [detailed])

  const value = useMemo(
    () => ({ lines: detailed, summary, add, setContainers, remove, clear }),
    [detailed, summary, add, setContainers, remove, clear]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
