/**
 * Submission layer.
 *
 * Every inbound message on this site - order request, quote request, dealer application - goes
 * through here, so there is exactly one place to swap in a real backend.
 *
 * WHY THIS EXISTS AS ITS OWN MODULE
 * ---------------------------------
 * The approval build is static, so there is no server to POST to. The tempting shortcut is to show
 * a success message and drop the data, and that is what the first version of these forms did. That
 * is the one failure mode worse than a broken button: it tells a buyer their order was received
 * when nothing was received, and the first anyone learns of it is a customer asking where their
 * weights are.
 *
 * So until a backend is connected, submissions:
 *   1. are recorded locally so nothing is silently lost,
 *   2. produce a fully formatted, copyable request the sender can send themselves, and
 *   3. tell the truth about what just happened.
 *
 * When the backend lands, implement `deliver()` and everything else stays as it is.
 */

const STORE_KEY = 'sts.submissions.v1'

export const SALES_EMAIL = 'info@steadytiresupply.com'
export const SALES_PHONE = '1-404-695-7300'

/** Set once a real endpoint exists. Until then the UI states plainly that nothing was transmitted. */
export const DELIVERY_CONFIGURED = false

function record(entry) {
  try {
    const prev = JSON.parse(localStorage.getItem(STORE_KEY) || '[]')
    prev.push(entry)
    localStorage.setItem(STORE_KEY, JSON.stringify(prev.slice(-50)))
  } catch {
    /* private browsing: the copyable summary is still the sender's route out */
  }
}

export function storedSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '[]')
  } catch {
    return []
  }
}

/* ------------------------------------------------------------------ formatting */

const money = (n) => (n == null ? '—' : `$${Number(n).toFixed(2)}`)

export function formatOrderRequest({ lines, summary, account }) {
  const when = new Date().toISOString().slice(0, 16).replace('T', ' ')
  const who = [
    account?.company && `Company: ${account.company}`,
    account?.name && `Contact: ${account.name}`,
    account?.email && `Email:   ${account.email}`,
  ].filter(Boolean)

  const rows = lines.map((l) => {
    const p = l.product
    const unit = p.uom === 'piece' ? 'ea' : p.packUnit === 'roll' ? 'roll' : 'box'
    const container = p.uom === 'piece' ? 'pieces' : p.packUnit === 'roll' ? 'rolls' : 'boxes'
    return [
      `${p.sku}`,
      `  ${p.name}`,
      `  ${l.containers} ${container}` +
        (p.uom !== 'piece' && p.packQty ? ` = ${l.pieces.toLocaleString()} pieces` : '') +
        `  @ ${money(l.price.amount)}/${unit}` +
        `  = ${money(l.lineTotal)}`,
    ].join('\n')
  })

  return [
    'STEADY TIRE SUPPLY - ORDER REQUEST',
    `Submitted ${when}`,
    who.length ? '\n' + who.join('\n') : '',
    '\n--- LINES ---\n',
    rows.join('\n\n'),
    '\n--- TOTALS ---',
    `Lines:    ${summary.lineCount}`,
    `Pieces:   ${summary.pieceCount.toLocaleString()}`,
    `Subtotal: ${money(summary.subtotal)}`,
    '',
    'Pricing shown is indicative. Please confirm price, stock and freight.',
  ]
    .filter(Boolean)
    .join('\n')
}

export function formatEnquiry(kind, fields) {
  const when = new Date().toISOString().slice(0, 16).replace('T', ' ')
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k.padEnd(12)}: ${v}`)
    .join('\n')
  return `STEADY TIRE SUPPLY - ${kind.toUpperCase()}\nSubmitted ${when}\n\n${body}`
}

/* ------------------------------------------------------------------ delivery */

/**
 * Attempt delivery. Returns what actually happened so the UI can say so honestly rather than
 * assuming success.
 *
 * PHASE 2: replace the body of this function with a Firestore create-only write (or a Worker
 * POST). Nothing else in the app needs to change.
 */
export async function submit(kind, { subject, body, meta = {} }) {
  const entry = { kind, subject, body, meta, at: new Date().toISOString() }
  record(entry)

  if (!DELIVERY_CONFIGURED) {
    return {
      delivered: false,
      reason: 'no-backend',
      body,
      mailto: `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    }
  }

  // Placeholder for the real transport.
  return { delivered: true, body }
}
