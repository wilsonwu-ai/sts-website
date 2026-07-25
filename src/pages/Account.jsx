import { Routes, Route, Link } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'

function Login() {
  const { signInAsMember, isMember, account, signOut } = useAccount()

  if (isMember) {
    return (
      <div className="page page--narrow">
        <h1>Signed in</h1>
        <p>
          You are signed in as <strong>{account.company}</strong>. Wholesale pricing is now shown
          throughout the catalog.
        </p>
        <p>
          <Link to="/catalog" className="btn btn--primary">Browse the catalog</Link>{' '}
          <button type="button" className="btn btn--ghost" onClick={signOut}>Sign out</button>
        </p>
      </div>
    )
  }

  return (
    <div className="page page--narrow">
      <h1>Wholesale login</h1>

      <div className="notice notice--info">
        <h2>Preview build</h2>
        <p>
          Sign-in is not connected to a real account system yet. Use the button below to see the
          member experience. Prices shown to members in this build are an indicative discount, not
          the real wholesale price list.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          const f = new FormData(e.currentTarget)
          signInAsMember({ email: f.get('email'), company: 'Demo Tire & Auto' })
        }}
      >
        <div className="field">
          <label htmlFor="l-email">Email</label>
          <input id="l-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="l-pass">Password</label>
          <input id="l-pass" name="password" type="password" autoComplete="current-password" />
        </div>
        <button type="submit" className="btn btn--primary btn--lg">Sign in (preview)</button>
      </form>

      <p>
        No account yet? <Link to="/become-a-dealer">Apply for wholesale access</Link>.
      </p>
    </div>
  )
}

function Dashboard() {
  const { account, isMember } = useAccount()
  if (!isMember) return <Login />
  return (
    <div className="page">
      <h1>Account</h1>
      <p className="page__lede">{account.company}</p>
      <ul className="cathub">
        <li className="cathub__item"><div><h2>Wholesale price list</h2><p>The full nationwide price list, one price per part number.</p></div></li>
        <li className="cathub__item"><div><h2>Quick order</h2><p>Paste part numbers and quantities from a spreadsheet.</p></div></li>
        <li className="cathub__item"><div><h2>Order history</h2><p>Past orders, with one-click reorder.</p></div></li>
        <li className="cathub__item"><div><h2>Invoices and terms</h2><p>Statements, payment methods and credit terms.</p></div></li>
      </ul>
      <p className="form__note">Preview build: these screens are specified but not yet built.</p>
    </div>
  )
}

export default function Account() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="*" element={<Dashboard />} />
    </Routes>
  )
}
