import { Component } from 'react'

/**
 * A blank white screen is the worst possible failure for a trade buyer who is mid-order: they
 * cannot tell whether the site is broken or their order went through. Always render something
 * with a phone number on it - the fallback path for this business is a phone call.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[STS] render error', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <main className="fatal">
        <h1>Something went wrong on this page.</h1>
        <p>
          The rest of the site is still working. If you were placing an order, nothing has been
          submitted.
        </p>
        <p>
          Call <a className="mono" href="tel:+14046957300">1-404-695-7300</a> and we will take the
          order directly.
        </p>
        <p>
          <a href="/">Back to the homepage</a>
        </p>
        {import.meta.env.DEV && <pre className="fatal__detail">{String(this.state.error?.stack || this.state.error)}</pre>}
      </main>
    )
  }
}
