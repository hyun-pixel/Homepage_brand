import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { experienceItems } from '../data.js'
import { Icon } from './Icon.jsx'
import { SafeImage } from './SafeImage.jsx'

export function ExperienceBento() {
  const [selected, setSelected] = useState(experienceItems[0])
  const reduceMotion = useReducedMotion()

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
            <article
              className={'experience-card experience-card--' + (index + 1) + (selected.id === item.id ? ' experience-card--selected' : '')}
              key={item.id}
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
            </article>
          ))}
        </div>

        <div className="experience-detail" aria-live="polite">
          <AnimatePresence initial={false}>
            <motion.div
              className="experience-detail__media"
              key={selected.id + '-media'}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.32, ease: [0.23, 1, 0.32, 1] }}
              aria-hidden="true"
            >
              <SafeImage
                src={selected.image}
                alt=""
                fallbackLabel={selected.title}
                loading="lazy"
                style={{ objectPosition: selected.position }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="experience-detail__scrim" aria-hidden="true" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="experience-detail__content"
              key={selected.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.24 }}
            >
              <span>SELECTED DETAIL</span>
              <h3>{selected.title}</h3>
              <p>{selected.copy}</p>
              <a
                className="text-link"
                href="#collection"
              >
                컬렉션에서 확인
                <Icon icon={ArrowRight01Icon} size={17} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
