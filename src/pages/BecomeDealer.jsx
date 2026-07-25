import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'

export default function BecomeDealer() {
  const { applyForAccount, account } = useAccount()
  const [sent, setSent] = useState(account.status === 'pending')

  return (
    <div className="page page--narrow">
      <h1>Open a wholesale account</h1>
      <p className="page__lede">
        Approved trade accounts see our wholesale price list: one nationwide price, not tiered by
        store, region or customer.
      </p>

      {sent ? (
        <div className="notice notice--ok" role="status">
          <h2>Application received</h2>
          <p>We review applications and respond by email.</p>
          <p><Link to="/catalog">Browse the catalog</Link> while you wait.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const f = new FormData(e.currentTarget)
            applyForAccount({
              company: f.get('company'),
              name: f.get('name'),
              email: f.get('email'),
            })
            setSent(true)
          }}
        >
          <div className="field">
            <label htmlFor="d-company">Legal business name</label>
            <input id="d-company" name="company" required autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="d-name">Contact name</label>
            <input id="d-name" name="name" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="d-email">Business email</label>
            <input id="d-email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="d-phone">Phone</label>
            <input id="d-phone" name="phone" type="tel" required autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="d-resale">Resale certificate number</label>
            <input id="d-resale" name="resale" className="mono" />
            <p className="field__help">Required before wholesale pricing is enabled.</p>
          </div>
          <div className="field">
            <label htmlFor="d-address">Shipping address</label>
            <textarea id="d-address" name="address" rows="3" required autoComplete="street-address" />
          </div>
          <button type="submit" className="btn btn--primary btn--lg">Submit application</button>
          <p className="form__note">
            Preview build: applications are not yet delivered to the warehouse.
          </p>
        </form>
      )}
    </div>
  )
}
