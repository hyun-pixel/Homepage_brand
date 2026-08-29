import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import {
  Cancel01Icon,
  Menu01Icon,
  ShoppingBag02Icon,
  VolumeHighIcon,
  VolumeOffIcon,
} from '@hugeicons/core-free-icons'
import { Icon } from './Icon.jsx'
import { useModalFocus } from '../hooks/useModalFocus.js'
import logo from '../../assets/brand/flowax-logo.svg'

const navigation = [
  { label: '홈', href: '#home' },
  { label: '컬렉션', href: '#collection' },
  { label: '제작 철학', href: '#craft' },
  { label: 'FLOWAX 경험', href: '#experience' },
  { label: '상담', href: '#consultation' },
]

export function Header({
  cartCount,
  soundEnabled,
  soundBlocked,
  onToggleSound,
  onOpenCart,
  onOpenConsultation,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const menuRef = useModalFocus(menuOpen, closeMenu)

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 34
    setScrolled((current) => (current === next ? current : next))
  })

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <a className="brand-lockup" href="#home" aria-label="FLOWAX WATCHBOX 홈">
          <img src={logo} alt="FLOWAX" width="1100" height="300" />
          <span>WATCHBOX</span>
        </a>

        <nav className="desktop-nav" aria-label="주요 메뉴">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button sound-button"
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? '사운드 끄기' : '사운드 켜기'}
            title={soundBlocked ? '클릭하여 사운드 시작' : soundEnabled ? '사운드 끄기' : '사운드 켜기'}
          >
            <Icon icon={soundEnabled ? VolumeHighIcon : VolumeOffIcon} />
            <span className="sound-button__label">
              {soundBlocked ? '사운드 시작' : soundEnabled ? '사운드 켜짐' : '사운드 꺼짐'}
            </span>
          </button>
          <button
            className="icon-button cart-button"
            type="button"
            onClick={onOpenCart}
            aria-label={`장바구니, 담긴 제품 ${cartCount}개`}
          >
            <Icon icon={ShoppingBag02Icon} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="button button--outline desktop-consultation" type="button" onClick={onOpenConsultation}>
            구매 상담
          </button>
          <button
            className="icon-button mobile-menu-button"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="전체 메뉴 열기"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Icon icon={Menu01Icon} size={23} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="전체 메뉴"
            tabIndex="-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-menu__backdrop" aria-hidden="true" />
            <div className="mobile-menu__top">
              <img src={logo} alt="FLOWAX" width="1100" height="300" />
              <button className="icon-button" type="button" onClick={closeMenu} aria-label="전체 메뉴 닫기">
                <Icon icon={Cancel01Icon} size={24} />
              </button>
            </div>
            <nav className="mobile-menu__nav" aria-label="모바일 주요 메뉴">
              {navigation.map((item, index) => (
                <motion.a
                  href={item.href}
                  key={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.055 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <button
              className="button button--accent mobile-menu__cta"
              type="button"
              onClick={() => {
                closeMenu()
                onOpenConsultation()
              }}
            >
              구매 상담
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
