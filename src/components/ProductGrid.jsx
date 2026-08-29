import { motion } from 'motion/react'
import { formatPrice, products } from '../data.js'
import { SafeImage } from './SafeImage.jsx'

export function ProductGrid({ onSelectProduct }) {
  return (
    <section className="section product-section" aria-labelledby="product-title">
      <div className="section-heading section-heading--wide reveal">
        <h2 id="product-title">레이스의 성격을 고르는 여섯 가지 방식.</h2>
        <p className="manual-copy manual-copy--single">
          각 모델은 동일한 외골격을 공유하며 다이얼 색상, 표면 마감, 레이스 목적에 따라 달라집니다.
        </p>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <motion.article
            className="product-card"
            key={product.code}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 0.68, 0, 1] }}
          >
            <button type="button" onClick={() => onSelectProduct(product)} aria-label={`${product.name} 미리보기`}>
              <div className="product-card__image">
                {product.limited && <span className="limited-badge">{product.limited}</span>}
                <SafeImage
                  src={product.image}
                  alt={`FLOWAX ${product.code} ${product.name} ${product.color} 시계`}
                  fallbackLabel={`${product.code} ${product.name}`}
                  loading="lazy"
                  style={{ objectPosition: product.objectPosition }}
                />
              </div>
              <div className="product-card__meta">
                <div>
                  <span>{product.code}</span>
                  <h3>{product.name}</h3>
                </div>
                <strong>{formatPrice(product.price)}</strong>
              </div>
              <p>{product.description}</p>
            </button>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
