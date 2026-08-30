import { useState } from 'react'
import { motion, useMotionValueEvent } from 'motion/react'
import {
  ArrowLeft01Icon,
  ShoppingBag02Icon,
  VolumeHighIcon,
  VolumeOffIcon,
} from '@hugeicons/core-free-icons'
import { Icon } from '../Icon.jsx'
import logo from '../../../assets/brand/flowax-logo.svg'

const detailNavigation = [
  { id: 'anatomy', label: '구조' },
  { id: 'materials', label: '소재' },
  { id: 'movement', label: '무브먼트' },
  { id: 'configure', label: '스트랩' },
]

export function ApexDetailHeader({
  activeSection,
  cartCount,
  pageProgress,
  soundEnabled,
  soundBlocked,
  onBack,
  onOpenCart,
  onToggleSound,
}) {
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(pageProgress, 'change', (value) => {
    const next = value > 0.015
    setScrolled((current) => (current === next ? current : next))
  })

  return (
    <header className={scrolled ? 'apex-detail-header apex-detail-header--scrolled' : 'apex-detail-header'}>
      <div className="apex-detail-header__progress" aria-hidden="true">
        <motion.i style={{ scaleX: pageProgress }} />
      </div>

      <button className="apex-back-button" type="button" onClick={onBack}>
        <Icon icon={ArrowLeft01Icon} size={19} />
        <span>컬렉션으로</span>
      </button>

      <img className="apex-detail-header__logo" src={logo} alt="FLOWAX" width="1100" height="300" />

      <nav className="apex-mini-nav" aria-label="APEX 상세 메뉴">
        {detailNavigation.map((item) => (
          <a
            className={activeSection === item.id ? 'apex-mini-nav__link apex-mini-nav__link--active' : 'apex-mini-nav__link'}
            href={'#' + item.id}
            key={item.id}
            aria-current={activeSection === item.id ? 'location' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="apex-detail-header__actions">
        <button
          className="icon-button apex-detail-sound"
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? '기계음 끄기' : '기계음 켜기'}
          title={soundBlocked ? '클릭하여 기계음 시작' : soundEnabled ? '기계음 끄기' : '기계음 켜기'}
        >
          <Icon icon={soundEnabled ? VolumeHighIcon : VolumeOffIcon} />
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={onOpenCart}
          aria-label={'장바구니, 담긴 제품 ' + cartCount + '개'}
        >
          <Icon icon={ShoppingBag02Icon} />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}
