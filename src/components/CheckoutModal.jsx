import { formatPrice, getConfiguredPrice } from '../data.js'
import { ModalShell } from './ModalShell.jsx'

export function CheckoutModal({ isOpen, items, onClose }) {
  const total = items.reduce((sum, item) => sum + getConfiguredPrice(item.product, item.strap), 0)

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="주문 전 확인"
      description="현재는 디자인 데모이며 실제 주문과 결제가 진행되지 않습니다."
      className="checkout-modal"
    >
      <div className="checkout-list">
        {items.map((item) => (
          <div key={item.id}>
            <span>{item.product.code} {item.product.name}</span>
            <p>{item.strap.name}</p>
            <strong>{formatPrice(getConfiguredPrice(item.product, item.strap))}</strong>
          </div>
        ))}
      </div>
      <div className="checkout-total">
        <span>화면용 합계</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <div className="demo-alert" role="note">
        배송지, 카드번호, 계좌정보는 입력받지 않습니다. 이 버튼은 외부 요청을 만들지 않습니다.
      </div>
      <button className="button button--accent button--wide" type="button" onClick={onClose}>
        확인했습니다
      </button>
    </ModalShell>
  )
}
