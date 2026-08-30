import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CartDrawer } from './components/CartDrawer.jsx'
import { CheckoutModal } from './components/CheckoutModal.jsx'
import { CinematicHero } from './components/CinematicHero.jsx'
import { CollectionShowcase } from './components/CollectionShowcase.jsx'
import { ConsultationModal } from './components/ConsultationModal.jsx'
import { ConsultationSection } from './components/ConsultationSection.jsx'
import { CraftSection } from './components/CraftSection.jsx'
import { ExperienceBento } from './components/ExperienceBento.jsx'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { MakerNotes } from './components/MakerNotes.jsx'
import { ProductGrid } from './components/ProductGrid.jsx'
import { ProductModal } from './components/ProductModal.jsx'
import { ApexProductPage } from './components/apex/ApexProductPage.jsx'
import { products } from './data.js'

const APEX_PATH = '/products/fx-c01-apex'

function getCurrentRoute() {
  return window.location.pathname.replace(/\/+$/, '') === APEX_PATH ? 'apex' : 'home'
}

export default function App() {
  const heroRef = useRef(null)
  const toastTimerRef = useRef(null)
  const homeRestoreRef = useRef({ scrollY: 0, product: products[0], targetCollection: false })
  const [route, setRoute] = useState(getCurrentRoute)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [consultationOpen, setConsultationOpen] = useState(false)
  const [soundState, setSoundState] = useState({ enabled: false, blocked: true })
  const [toast, setToast] = useState('')

  const showToast = useCallback((message) => {
    window.clearTimeout(toastTimerRef.current)
    setToast(message)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), [])

  const restoreHomeContext = useCallback(() => {
    const restore = homeRestoreRef.current
    setSelectedProduct(restore.product)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (restore.targetCollection) {
          document.querySelector('#collection')?.scrollIntoView({ behavior: 'auto', block: 'start' })
        } else {
          window.scrollTo({ top: restore.scrollY, left: 0, behavior: 'auto' })
        }
      })
    })
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = getCurrentRoute()
      setRoute(nextRoute)
      if (nextRoute === 'home') restoreHomeContext()
      else window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [restoreHomeContext])

  const navigateToApex = useCallback((product) => {
    homeRestoreRef.current = {
      scrollY: window.scrollY,
      product,
      targetCollection: false,
    }
    setSelectedProduct(null)
    window.history.pushState({ flowaxRoute: 'apex', fromHome: true }, '', product.detailPath)
    setRoute('apex')
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  const returnToHome = useCallback((product = products[0], targetCollection = false) => {
    homeRestoreRef.current = {
      ...homeRestoreRef.current,
      product,
      targetCollection,
    }

    if (window.history.state?.flowaxRoute === 'apex' && window.history.state?.fromHome) {
      window.history.back()
      return
    }

    window.history.pushState({ flowaxRoute: 'home' }, '', targetCollection ? '/#collection' : '/#home')
    setRoute('home')
    restoreHomeContext()
  }, [restoreHomeContext])

  const addToCart = (product, strap) => {
    setCartItems((items) => [
      ...items,
      {
        id: `${product.code}-${strap.id}-${Date.now()}`,
        product,
        strap,
      },
    ])
    setSelectedProduct(null)
    setCartOpen(true)
    showToast(`${product.name}와 ${strap.name} 조합을 담았습니다.`)
  }

  const removeFromCart = (itemId) => {
    setCartItems((items) => items.filter((item) => item.id !== itemId))
  }

  const openCheckout = () => {
    setCartOpen(false)
    window.setTimeout(() => setCheckoutOpen(true), 40)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>
      {route === 'apex' ? (
        <ApexProductPage
          cartCount={cartItems.length}
          soundState={soundState}
          onSoundStateChange={setSoundState}
          onBack={() => returnToHome(homeRestoreRef.current.product || products[0], false)}
          onOpenCart={() => setCartOpen(true)}
          onOpenConsultation={() => setConsultationOpen(true)}
          onAddToCart={addToCart}
          onRelatedProduct={(product) => returnToHome(product, true)}
        />
      ) : (
        <>
          <Header
            cartCount={cartItems.length}
            soundEnabled={soundState.enabled}
            soundBlocked={soundState.blocked}
            onToggleSound={() => heroRef.current?.toggleSound()}
            onOpenCart={() => setCartOpen(true)}
            onOpenConsultation={() => setConsultationOpen(true)}
          />

          <main id="main-content">
            <CinematicHero ref={heroRef} onSoundStateChange={setSoundState} />
            <CollectionShowcase onSelectProduct={setSelectedProduct} />
            <CraftSection />
            <ProductGrid onSelectProduct={setSelectedProduct} />
            <MakerNotes />
            <ExperienceBento />
            <ConsultationSection onOpenConsultation={() => setConsultationOpen(true)} />
          </main>

          <Footer />
        </>
      )}
      <div className="site-grain" aria-hidden="true" />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onViewDetails={navigateToApex}
      />
      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onCheckout={openCheckout}
        onGoToCollection={() => returnToHome(products[0], true)}
      />
      <CheckoutModal
        isOpen={checkoutOpen}
        items={cartItems}
        onClose={() => setCheckoutOpen(false)}
      />
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
