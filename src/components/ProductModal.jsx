import { useEffect, useState } from 'react'
import { formatPrice, straps } from '../data.js'
import { ModalShell } from './ModalShell.jsx'
import { SafeImage } from './SafeImage.jsx'

export function ProductModal({ product, onClose, onAddToCart, onViewDetails }) {
  const [selectedStrap, setSelectedStrap] = useState(straps[0])

  useEffect(() => {
    setSelectedStrap(straps[0])
  }, [product])

  return (
    <ModalShell
      isOpen={Boolean(product)}
      onClose={onClose}
      title={product ? `${product.code} ${product.name}` : '제품 미리보기'}
      description={product?.description}
      className="product-modal"
    >
      {product && (
        <div className="product-modal__layout">
          <div className="product-modal__image">
            <SafeImage
              src={product.image}
              alt={`FLOWAX ${product.name} 큰 제품 이미지`}
              fallbackLabel={product.name}
              style={{ objectPosition: product.objectPosition }}
            />
          </div>
          <div className="product-modal__content">
            <div className="product-modal__price">
              <span>{product.discipline}</span>
              <strong>{formatPrice(product.price)}</strong>
            </div>
            <fieldset>
              <legend>스트랩 선택</legend>
              <div className="strap-options">
                {straps.map((strap) => (
                  <button
                    type="button"
                    className={selectedStrap.id === strap.id ? 'strap-option strap-option--active' : 'strap-option'}
                    key={strap.id}
                    onClick={() => setSelectedStrap(strap)}
                    aria-pressed={selectedStrap.id === strap.id}
                  >
                    <strong>{strap.name}</strong>
                    <span className="strap-option__detail">{strap.detail}</span>
                    <span className="strap-option__price">
                      {strap.priceDelta ? '+' + formatPrice(strap.priceDelta) : '기본 포함'}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="demo-note">
              {product.detailPath
                ? 'APEX의 구조와 스트랩을 상세 페이지에서 확인할 수 있습니다.'
                : '상세 페이지 준비 중. 현재 선택은 이 브라우저 세션에서만 유지됩니다.'}
            </p>
            <div className="product-modal__actions">
              {product.detailPath && (
                <button
                  className="button button--outline button--wide"
                  type="button"
                  onClick={() => onViewDetails(product)}
                >
                  APEX 자세히 보기
                </button>
              )}
              <button
                className="button button--accent button--wide"
                type="button"
                onClick={() => onAddToCart(product, selectedStrap)}
              >
                데모 장바구니에 담기
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  )
}
