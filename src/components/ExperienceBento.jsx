import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { experienceItems } from '../data.js'
import { Icon } from './Icon.jsx'
import { SafeImage } from './SafeImage.jsx'

export function ExperienceBento() {
  const [selected, setSelected] = useState(experienceItems[0])

  return (
    <section className="section experience-section" id="experience">
      <div className="section-heading section-heading--wide reveal">
        <h2>보이는 구조, 선택해서 확인하는 제작 경험.</h2>
        <p className="manual-copy manual-copy--single">
          오렌지 포인트를 선택하면 각 부품이 어떤 역할을 위해 설계됐는지 확인할 수 있습니다.
        </p>
      </div>

      <div className="experience-layout">
        <div className="experience-grid">
          {experienceItems.map((item, index) => (
            <motion.article
              className={`experience-card experience-card--${index + 1}`}
              key={item.id}
              initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
              whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: index * 0.08, ease: [0.22, 0.68, 0, 1] }}
            >
              <SafeImage
                src={item.image}
                alt={`FLOWAX ${item.title} 이미지`}
                fallbackLabel={item.title}
                loading="lazy"
                style={{ objectPosition: item.position }}
              />
              <div className="experience-card__scrim" aria-hidden="true" />
              <h3>{item.title}</h3>
              <button
                type="button"
                className={selected.id === item.id ? 'hotspot hotspot--active' : 'hotspot'}
                style={{ '--hotspot-x': `${item.hotspot.x}%`, '--hotspot-y': `${item.hotspot.y}%` }}
                onClick={() => setSelected(item)}
                aria-label={`${item.title} 설명 보기`}
                aria-pressed={selected.id === item.id}
              >
                <span />
              </button>
            </motion.article>
          ))}
        </div>

        <div className="experience-detail" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <span>SELECTED DETAIL</span>
              <h3>{selected.title}</h3>
              <p>{selected.copy}</p>
              <button
                className="text-link"
                type="button"
                onClick={() => document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' })}
              >
                컬렉션에서 확인
                <Icon icon={ArrowRight01Icon} size={17} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
