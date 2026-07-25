import { useState } from 'react'
import { SALES_EMAIL, SALES_PHONE } from '../lib/submit'

/**
 * What the user sees after submitting anything.
 *
 * The honest version. While no backend is connected this says plainly that the request was NOT
 * transmitted, and then gives the sender two working routes out: send it themselves from their own
 * mail client with everything pre-filled, or copy the formatted request. It never says "received".
 */
export default function SubmitResult({ result, kind = 'request', onReset }) {
  const [copied, setCopied] = useState(false)

  if (!result) return null

  if (result.delivered) {
    return (
      <div className="notice notice--ok" role="status">
        <h2>{kind} received</h2>
        <p>We will come back to you by email. For anything urgent, call the warehouse.</p>
      </div>
    )
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.body)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="notice notice--warn submitresult" role="status">
      <h2>This preview cannot send yet</h2>
      <p>
        Your {kind.toLowerCase()} has <strong>not</strong> been transmitted. Online submission is
        connected in the next build. Until then, send it directly and it will be actioned normally.
      </p>

      <div className="submitresult__actions">
        <a className="btn btn--primary" href={result.mailto}>Open in email</a>
        <button type="button" className="btn btn--ghost" onClick={copy}>
          {copied ? 'Copied' : 'Copy request'}
        </button>
        <a className="btn btn--ghost" href={`tel:${SALES_PHONE.replace(/\D/g, '')}`}>
          Call {SALES_PHONE}
        </a>
      </div>

      <details className="submitresult__detail">
        <summary>Show the request</summary>
        <pre className="mono">{result.body}</pre>
      </details>

      <p className="submitresult__to">
        Goes to <span className="mono">{SALES_EMAIL}</span>
      </p>

      {onReset && (
        <p>
          <button type="button" className="btn btn--text" onClick={onReset}>Edit and try again</button>
        </p>
      )}
    </div>
  )
}
