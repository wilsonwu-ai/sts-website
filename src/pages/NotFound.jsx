import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page page--narrow">
      <h1>That page does not exist.</h1>
      <p>
        If you were looking for a part number, search for it directly. Every one of our part
        numbers resolves.
      </p>
      <p>
        <Link to="/catalog" className="btn btn--primary">Browse the catalog</Link>{' '}
        <Link to="/contact" className="btn btn--ghost">Contact us</Link>
      </p>
    </div>
  )
}
