import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/tokens.css'
import './styles/site.css'

// GitHub Pages serves public/404.html for every unknown path, which on a SPA means every route
// except the base. That shim stashes the original path here; replay it before the router mounts
// so a deep link or a refresh lands where the user actually asked to go.
const redirect = sessionStorage.getItem('sts.redirect')
if (redirect) {
  sessionStorage.removeItem('sts.redirect')
  const base = __BASE_PATH__.replace(/\/$/, '')
  const target = redirect.startsWith(base) ? redirect.slice(base.length) || '/' : redirect
  if (target !== window.location.pathname) {
    window.history.replaceState(null, '', base + target)
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
