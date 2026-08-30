import { AnimatePresence, motion } from 'motion/react'
import { Cancel01Icon, ShoppingBag02Icon } from '@hugeicons/core-free-icons'
import { formatPrice, getConfiguredPrice } from '../data.js'
import { useModalFocus } from '../hooks/useModalFocus.js'
import { Icon } from './Icon.jsx'
import { SafeImage } from './SafeImage.jsx'

export function CartDrawer({ isOpen, items, onClose, onRemove, onCheckout, onGoToCollection }) {
  const drawerRef = useModalFocus(isOpen, onClose)
  const total = items.reduce((sum, item) => sum + getConfiguredPrice(item.product, item.strap), 0)

  const goToCollection = () => {
    onClose()
    window.setTimeout(() => {
      if (onGoToCollection) {
        onGoToCollection()
        return
      }
      document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' })
    }, 30)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="drawer-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button className="modal-backdrop" type="button" onClick={onClose} aria-label="장바구니 닫기" />
          <motion.aside
            className="cart-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            tabIndex="-1"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="drawer-heading">
              <div>
                <span>SESSION CART</span>
                <h2 id="cart-title">데모 장바구니</h2>
              </div>
              <button className="icon-button" type="button" onClick={onClose} aria-label="장바구니 닫기">
                <Icon icon={Cancel01Icon} size={23} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-empty">
                <Icon icon={ShoppingBag02Icon} size={38} />
                <h3>아직 선택한 시계가 없습니다.</h3>
                <p>컬렉션에서 모델과 스트랩을 조합해 보세요.</p>
                <button className="button button--outline" type="button" onClick={goToCollection}>
                  컬렉션 보기
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {items.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <div className="cart-item__image">
                        <SafeImage
                          src={item.product.image}
                          alt={`${item.product.name} 장바구니 이미지`}
                          fallbackLabel={item.product.name}
                        />
                      </div>
                      <div>
                        <span>{item.product.code}</span>
                        <h3>{item.product.name}</h3>
                        <p>{item.strap.name}</p>
                        <strong>{formatPrice(getConfiguredPrice(item.product, item.strap))}</strong>
                      </div>
                      <button className="cart-item__remove" type="button" onClick={() => onRemove(item.id)}>
                        삭제
                      </button>
                    </article>
                  ))}
                </div>
                <div className="cart-summary">
                  <div>
                    <span>합계</span>
                    <strong>{formatPrice(total)}</strong>
                  </div>
                  <p>세금·배송·실제 재고가 연결되지 않은 화면용 금액입니다.</p>
                  <button className="button button--accent button--wide" type="button" onClick={onCheckout}>
                    구매하기
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
