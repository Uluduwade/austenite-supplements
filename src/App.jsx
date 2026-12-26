import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
const Shop = lazy(() => import('./pages/Shop.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Privacy = lazy(() => import('./pages/Privacy.jsx'))
const Cart = lazy(() => import('./pages/Cart.jsx'))
const GhostCursor = lazy(() => import('./components/GhostCursor.jsx'))
const PatternWaves = lazy(() => import('./components/PatternWaves.jsx'))
import CartDrawer from './components/CartDrawer.jsx'
import SEO from './components/SEO.jsx'
import { products } from './data/products.js'
import { Analytics } from '@vercel/analytics/react'

export default function App() {
  const { pathname } = useLocation()
  const [effectsReady, setEffectsReady] = useState(false)

  useEffect(() => {
    const activate = () => setEffectsReady(true)
    window.addEventListener('pointermove', activate, { once: true, passive: true })
    window.addEventListener('scroll', activate, { once: true, passive: true })
    window.addEventListener('keydown', activate, { once: true })
    return () => {
      window.removeEventListener('pointermove', activate)
      window.removeEventListener('scroll', activate)
      window.removeEventListener('keydown', activate)
    }
  }, [])
  const [mobileViewport, setMobileViewport] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 820px)').matches
  ))

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 820px)')
    const updateViewport = () => setMobileViewport(mobileQuery.matches)

    updateViewport()
    mobileQuery.addEventListener('change', updateViewport)
    return () => {
      mobileQuery.removeEventListener('change', updateViewport)
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    return undefined
  }, [pathname])
  return (
    <>
      {!mobileViewport && effectsReady && (
        <Suspense fallback={null}>
          <PatternWaves
            preset="silk"
            pattern="line"
            wave="silk"
            color="#667085"
            backgroundColor="#eef1f4"
            spacing={13}
            markSize={0.42}
            depth={0.8}
            shine={0.8}
            contrast={1.15}
            speed={0.24}
            scale={1.05}
            direction={20}
            opacity={0.42}
            fade="edges"
            fadeSize={0.35}
            interactive
            className="pattern-waves-background"
          />
          <GhostCursor
            color="#111111"
            theme="light"
            size={58}
            trailLength={38}
            turbulence={0.35}
            detail={0.65}
            targetPixels={260000}
            zIndex={30}
          />
        </Suspense>
      )}
      <Navbar />
      <CartDrawer />
      <SEO pathname={pathname} products={products} />
      <main>
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
