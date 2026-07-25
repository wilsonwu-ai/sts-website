import { useState } from 'react'
import { submit, formatEnquiry } from '../lib/submit'
import SubmitResult from '../components/SubmitResult'

export default function Contact() {
  const [result, setResult] = useState(null)

  return (
    <div className="page">
      <h1>Contact</h1>

      <div className="contact">
        <div className="contact__details">
          <h2>Warehouse</h2>
          <address className="contact__nap">
            465 Hwy 74 South<br />
            Peachtree City, GA 30269<br />
            United States
          </address>
          <p>
            <a className="mono contact__phone" href="tel:+14046957300">1-404-695-7300</a>
          </p>
          <p className="contact__note">
            Orders ship from Peachtree City. Call during business hours and you will reach someone
            who can look up a part number directly.
          </p>
        </div>

        <div className="contact__form">
          <h2>Request a quote</h2>
          {result ? (
            <SubmitResult result={result} kind="Quote request" onReset={() => setResult(null)} />
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                const f = new FormData(e.currentTarget)
                const body = formatEnquiry('quote request', {
                  Company: f.get('company'),
                  Name: f.get('name'),
                  Email: f.get('email'),
                  Phone: f.get('phone'),
                  Type: f.get('type'),
                  Parts: f.get('parts'),
                  ShipTo: f.get('zip'),
                })
                setResult(await submit('quote', { subject: `Quote request - ${f.get('company') || 'new enquiry'}`, body }))
              }}
            >
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" required autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="type">Business type</label>
                <select id="type" name="type" defaultValue="">
                  <option value="" disabled>Select one</option>
                  <option>Tire shop</option>
                  <option>Multi-location service chain</option>
                  <option>Jobber / reseller</option>
                  <option>Distributor</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="parts">Part numbers and quantities</label>
                <textarea
                  id="parts"
                  name="parts"
                  rows="5"
                  className="mono"
                  placeholder={'REG-100-Zn, 10 boxes\nTR413, 500 pieces'}
                />
              </div>
              <div className="field">
                <label htmlFor="zip">Shipping ZIP</label>
                <input id="zip" name="zip" className="mono" inputMode="numeric" autoComplete="postal-code" />
              </div>
              <button type="submit" className="btn btn--primary btn--lg">Send request</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
