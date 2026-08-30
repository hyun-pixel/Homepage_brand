import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { formatPrice, getConfiguredPrice, straps } from '../../data.js'
import { SafeImage } from '../SafeImage.jsx'

export function ApexConfigurator({ product, selectedStrap, onSelectStrap, onAddToCart }) {
  const reduceMotion = useReducedMotion()
  const total = getConfiguredPrice(product, selectedStrap)
  const selectedIndex = straps.findIndex((strap) => strap.id === selectedStrap.id)
  const transition = { duration: reduceMotion ? 0.12 : 0.28, ease: [0.23, 1, 0.32, 1] }

  return (
    <section className="apex-detail-section apex-configurator" id="configure" aria-labelledby="configure-title">
      <div className="apex-configurator__layout">
        <div className="apex-configurator__visual">
          <div className="apex-configurator__image-stage">
            <span className="apex-configurator__frame-index" aria-hidden="true">
              {'0' + (selectedIndex + 1)} / 03
            </span>
            <span className="apex-configurator__focus-mark" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="apex-configurator__image"
                key={selectedStrap.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 18, scale: 1.018 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -10, scale: 0.992 }}
                transition={transition}
              >
                <SafeImage
                  src={selectedStrap.image}
                  alt={'FLOWAX APEX ' + selectedStrap.name + ' 구성'}
                  fallbackLabel={selectedStrap.name}
                  width="1672"
                  height="941"
                  loading="lazy"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="apex-configurator__visual-meta" aria-live="polite">
            <div>
              <span>현재 구성</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.strong
                  key={selectedStrap.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
                  transition={transition}
                >
                  {selectedStrap.shortName}
                </motion.strong>
              </AnimatePresence>
            </div>
            <div>
              <span>체결 구조</span>
              <strong>퀵 릴리스</strong>
            </div>
            <div className="apex-configurator__visual-price">
              <span>구성 총액</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.strong
                  key={total}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
                  transition={transition}
                >
                  {formatPrice(total)}
                </motion.strong>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="apex-configurator__controls">
          <p className="apex-configurator__eyebrow">APEX FIT SYSTEM</p>
          <div className="apex-section-heading">
            <h2 id="configure-title">
              <span>하나의 외골격.</span>
              <span>세 가지 착용 방식.</span>
            </h2>
            <p>스트랩을 선택하면 제품 이미지와 화면용 총액이 함께 바뀝니다.</p>
          </div>

          <fieldset className="apex-strap-fieldset">
            <legend>스트랩 선택</legend>
            <div className="apex-strap-list">
              {straps.map((strap) => (
                <button
                  className={selectedStrap.id === strap.id ? 'apex-strap-choice apex-strap-choice--active' : 'apex-strap-choice'}
                  key={strap.id}
                  type="button"
                  aria-pressed={selectedStrap.id === strap.id}
                  onClick={() => onSelectStrap(strap)}
                >
                  <span className="apex-strap-choice__thumb" aria-hidden="true">
                    <SafeImage
                      src={strap.image}
                      alt=""
                      fallbackLabel={strap.shortName}
                      width="1672"
                      height="941"
                      loading="lazy"
                    />
                  </span>
                  <span className="apex-strap-choice__copy">
                    <strong>{strap.name}</strong>
                    <small>{strap.detail}</small>
                  </span>
                  <span className="apex-strap-choice__price">
                    <b>{strap.priceDelta ? '+' + formatPrice(strap.priceDelta) : '기본 포함'}</b>
                    <small>{selectedStrap.id === strap.id ? '선택됨' : '선택'}</small>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="apex-configurator__total" aria-live="polite">
            <div>
              <span>제품 + 선택 스트랩</span>
              <small>화면 표시 기준</small>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={total}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
                transition={transition}
              >
                {formatPrice(total)}
              </motion.strong>
            </AnimatePresence>
          </div>

          <button
            className="button button--accent button--wide"
            type="button"
            onClick={() => onAddToCart(product, selectedStrap)}
          >
            선택 구성으로 데모 장바구니 담기
          </button>
          <div className="apex-configurator__assurances" aria-label="구성 안내">
            <span>공구 없이 교체</span>
            <span>실제 결제 없음</span>
          </div>
          <p className="apex-demo-disclaimer">실제 재고, 세금, 배송과 결제는 연결되지 않습니다.</p>
        </div>
      </div>

      <div className="apex-policy-list">
        <details>
          <summary>소재 관리</summary>
          <p>부드러운 마른 천으로 닦고, 알칸타라는 물에 오래 닿지 않게 관리해 주세요. 강한 화학 세정제는 사용하지 않습니다.</p>
        </details>
        <details>
          <summary>배송 및 보증</summary>
          <p>판매 준비 중입니다. 실제 배송 일정과 보증 조건은 운영 정책 확정 후 제공됩니다.</p>
        </details>
        <details>
          <summary>교환 및 반품</summary>
          <p>판매 준비 중입니다. 실제 교환 및 반품 기준은 전자상거래 정책 확정 후 제공됩니다.</p>
        </details>
      </div>
    </section>
  )
}
