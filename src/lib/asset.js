/**
 * Resolve a public asset path.
 *
 * A relative "./brand/logo.png" resolves against the CURRENT ROUTE, so it 404s on every nested
 * URL (/catalog/clip-on-wheel-weights/brand/logo.png). Vite's BASE_URL is the deploy base, which
 * is "/" on the client's own domain and "/sts-website/" on GitHub Pages, so this works on both
 * without the components knowing which.
 */
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`
