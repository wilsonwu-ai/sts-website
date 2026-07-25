import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react'

/**
 * Account + pricing tier.
 *
 * The brief specifies two pricing tiers: guests see a public retail price, approved trade members
 * see ONE unified nationwide wholesale price (explicitly not tiered by store, region or customer).
 *
 * WHY MEMBER PRICES ARE NOT IN THIS BUNDLE
 * ----------------------------------------
 * This approval build is a public static site. Anything shipped in the bundle is readable by anyone
 * who opens devtools, so the client's real wholesale price list is deliberately NOT included - the
 * ETL writes it to a git-ignored file instead (see scripts/build_catalog.py).
 *
 * So member pricing here is DEMONSTRATION pricing: a flat indicative discount applied at runtime, so
 * the whole gated-pricing experience can be reviewed without publishing a single real trade price.
 * The UI labels it as such wherever it appears. In Phase 2 the real prices come from Firestore, read
 * only after an approved sign-in, gated by security rules - and `priceFor` is the only function that
 * has to change.
 */

/**
 * Demo member pricing.
 *
 * A single flat discount is dangerous here: retail was derived from the real trade price, so any
 * constant close to `1 - 1/markup` renders the client's actual wholesale figure in the browser.
 * Instead each SKU gets its own discount from an 18-32% band, chosen by hashing the SKU. That is
 * deterministic - the same SKU always shows the same demo price, so screenshots and client review
 * stay stable - while no single constant exists for an attacker to divide by.
 */
const DEMO_BAND = { min: 0.18, max: 0.32 }

function seededDiscount(sku) {
  let h = 2166136261
  for (let i = 0; i < sku.length; i += 1) {
    h ^= sku.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const unit = ((h >>> 0) % 100000) / 100000
  return DEMO_BAND.min + unit * (DEMO_BAND.max - DEMO_BAND.min)
}

const AccountContext = createContext(null)

const STORAGE_KEY = 'sts.account.v1'

const GUEST = { status: 'guest', email: null, company: null, name: null }

export function AccountProvider({ children }) {
  const [account, setAccount] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : GUEST
    } catch {
      return GUEST
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(account))
    } catch {
      /* private browsing - session-only is an acceptable degradation */
    }
  }, [account])

  const signInAsMember = useCallback((details = {}) => {
    setAccount({
      status: 'member',
      email: details.email || 'buyer@example-tire.com',
      company: details.company || 'Demo Tire & Auto',
      name: details.name || 'Trade Member',
      demo: true,
    })
  }, [])

  const applyForAccount = useCallback((details) => {
    setAccount({ status: 'pending', ...details, demo: true })
  }, [])

  const signOut = useCallback(() => setAccount(GUEST), [])

  const isMember = account.status === 'member'

  /**
   * The single pricing entry point. Every price shown anywhere in the app comes through here so
   * there is exactly one place to swap in real Firestore pricing later.
   */
  const priceFor = useCallback(
    (product) => {
      const retail = product.priceRetail

      // Distinct from 'quote': 'quote' means we deliberately sell this by quotation. 'unavailable'
      // means we expected a price and do not have one, which the UI must surface as a problem and
      // must never silently degrade into a retail figure a member would be overcharged on.
      if (retail == null) {
        return { amount: null, tier: product.quoteOnly ? 'quote' : 'unavailable', isDemo: false }
      }
      if (!isMember) return { amount: retail, tier: 'retail', isDemo: false }
      return {
        amount: Math.round(retail * (1 - seededDiscount(product.sku)) * 100) / 100,
        tier: 'member',
        retail,
        isDemo: true,
      }
    },
    [isMember]
  )

  const value = useMemo(
    () => ({ account, isMember, signInAsMember, applyForAccount, signOut, priceFor }),
    [account, isMember, signInAsMember, applyForAccount, signOut, priceFor]
  )

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}

export function useAccount() {
  const ctx = useContext(AccountContext)
  if (!ctx) throw new Error('useAccount must be used inside AccountProvider')
  return ctx
}
