import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { products } from '../../data.js'
import { Icon } from '../Icon.jsx'
import { SafeImage } from '../SafeImage.jsx'

const relatedProducts = products.filter((product) => ['FX-A05', 'FX-N06'].includes(product.code))

export function ApexRelated({ onSelectProduct }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="apex-detail-section apex-related" aria-labelledby="related-title">
      <div className="apex-section-heading">
        <h2 id="related-title">다음 레이스를 고르십시오.</h2>
        <p>APEX와 같은 외골격을 공유하지만 목적과 표면의 온도는 다릅니다.</p>
      </div>

      <div className="apex-related__grid">
        {relatedProducts.map((product, index) => (
          <motion.article
            className="apex-related-card"
            key={product.code}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.58, delay: reduceMotion ? 0 : index * 0.08 }}
          >
            <button type="button" onClick={() => onSelectProduct(product)}>
              <div className="apex-related-card__image">
                <SafeImage
                  src={product.image}
                  alt={'FLOWAX ' + product.code + ' ' + product.name}
                  fallbackLabel={product.name}
                  width="1536"
                  height="1024"
                  loading="lazy"
                  style={{ objectPosition: product.objectPosition }}
                />
              </div>
              <div className="apex-related-card__copy">
                <span>{product.code}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong>
                  상세 페이지 준비 중
                  <Icon icon={ArrowRight01Icon} size={18} />
                </strong>
              </div>
            </button>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
