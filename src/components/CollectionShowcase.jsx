import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { products } from '../data.js'
import { Icon } from './Icon.jsx'
import { SafeImage } from './SafeImage.jsx'

export function CollectionShowcase({ onSelectProduct }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const product = products[index]

  const move = (nextDirection) => {
    const next = index + nextDirection
    if (next < 0 || next >= products.length) return
    setDirection(nextDirection)
    setIndex(next)
  }

  return (
    <section className="section collection-showcase" id="collection">
      <div className="section-heading reveal">
        <p className="eyebrow">THE COLLECTION</p>
        <h2>여섯 개의 레이스. 하나의 기계적 태도.</h2>
      </div>

      <div className="collection-frame">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            className="collection-slide"
            key={product.code}
            custom={direction}
            initial={{ opacity: 0, x: direction * 90 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -70 }}
            transition={{ duration: 0.46, ease: [0.22, 0.68, 0, 1] }}
          >
            <div className="collection-slide__image">
              <SafeImage
                src={product.image}
                alt={`FLOWAX ${product.code} ${product.name}, ${product.color} 모델`}
                fallbackLabel={`${product.code} ${product.name}`}
                style={{ objectPosition: product.objectPosition }}
              />
            </div>
            <motion.div
              className="collection-slide__copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
            >
              <span>{product.code}</span>
              <h3>{product.name}</h3>
              <p>{product.discipline}</p>
              <strong>{product.description}</strong>
              <button className="text-link" type="button" onClick={() => onSelectProduct(product)}>
                제품 미리보기
                <Icon icon={ArrowRight01Icon} size={17} />
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="collection-controls" aria-label="컬렉션 이동">
          <button
            className="icon-button icon-button--large"
            type="button"
            onClick={() => move(-1)}
            disabled={index === 0}
            aria-label="이전 제품"
          >
            <Icon icon={ArrowLeft01Icon} size={24} />
          </button>
          <span aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
          </span>
          <button
            className="icon-button icon-button--large"
            type="button"
            onClick={() => move(1)}
            disabled={index === products.length - 1}
            aria-label="다음 제품"
          >
            <Icon icon={ArrowRight01Icon} size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}
