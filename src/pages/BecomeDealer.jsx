import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import { submit, formatEnquiry } from '../lib/submit'
import SubmitResult from '../components/SubmitResult'

export default function BecomeDealer() {
  const { applyForAccount, account } = useAccount()
  const [result, setResult] = useState(null)

  return (
    <div className="page page--narrow">
      <h1>Open a wholesale account</h1>
      <p className="page__lede">
        Approved trade accounts see our wholesale price list: one nationwide price, not tiered by
        store, region or customer.
      </p>

      {result ? (
        <>
          <SubmitResult result={result} kind="Application" onReset={() => setResult(null)} />
          <p><Link to="/catalog">Browse the catalog</Link> in the meantime.</p>
        </>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault()
            const f = new FormData(e.currentTarget)
            applyForAccount({
              company: f.get('company'),
              name: f.get('name'),
              email: f.get('email'),
            })
            const body = formatEnquiry('wholesale account application', {
              Company: f.get('company'),
              Contact: f.get('name'),
              Email: f.get('email'),
              Phone: f.get('phone'),
              Resale: f.get('resale'),
              ShipTo: f.get('address'),
            })
            setResult(await submit('dealer', { subject: `Wholesale application - ${f.get('company')}`, body }))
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
        </form>
      )}
    </div>
  )
}
