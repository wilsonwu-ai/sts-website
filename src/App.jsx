import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AccountProvider } from './context/AccountContext'
import { CartProvider } from './context/CartContext'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Home from './pages/Home'

// The catalog data is the bulk of the payload. Keep it off the homepage's critical path.
const Catalog = lazy(() => import('./pages/Catalog'))
const Category = lazy(() => import('./pages/Category'))
const Product = lazy(() => import('./pages/Product'))
const Search = lazy(() => import('./pages/Search'))
const Cart = lazy(() => import('./pages/Cart'))
const Account = lazy(() => import('./pages/Account'))
const BecomeDealer = lazy(() => import('./pages/BecomeDealer'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Resources = lazy(() => import('./pages/Resources'))
const ApplicationGuide = lazy(() => import('./pages/ApplicationGuide'))
const NotFound = lazy(() => import('./pages/NotFound'))

const basename = __BASE_PATH__.replace(/\/$/, '')

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter basename={basename || undefined}>
        <AccountProvider>
          <CartProvider>
            <Layout>
              <Suspense fallback={<div className="route-loading" aria-live="polite">Loading…</div>}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalog" element={<Catalog />} />
                  <Route path="/catalog/:category" element={<Category />} />
                  <Route path="/products/:slug" element={<Product />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/application-guide" element={<ApplicationGuide />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/account/*" element={<Account />} />
                  <Route path="/become-a-dealer" element={<BecomeDealer />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          </CartProvider>
        </AccountProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
