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

export default function App() {
  const heroRef = useRef(null)
  const toastTimerRef = useRef(null)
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
      <div className="site-grain" aria-hidden="true" />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onCheckout={openCheckout}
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
