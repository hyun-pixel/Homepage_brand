import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { apexAnatomy, straps } from '../../data.js'
import { SafeImage } from '../SafeImage.jsx'

export function ApexAnatomy() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const mobileViewport = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
    if (reduceMotion || mobileViewport || value < 0.12 || value > 0.88) return
    const next = Math.min(apexAnatomy.length - 1, Math.floor(((value - 0.12) / 0.76) * apexAnatomy.length))
    setActiveIndex((current) => (current === next ? current : next))
  })

  const active = apexAnatomy[activeIndex]

  return (
    <section className="apex-detail-section apex-anatomy" id="anatomy" ref={sectionRef} aria-labelledby="anatomy-title">
      <div className="apex-section-heading">
        <h2 id="anatomy-title">
          <span>하나의 외골격.</span>
          <span>네 개의 설계 목적.</span>
        </h2>
        <p>오렌지 포인트를 선택하면 각 부품이 어떤 역할을 위해 설계됐는지 확인할 수 있습니다.</p>
      </div>

      <div className="apex-anatomy__layout">
        <div className="apex-anatomy__visual">
          <SafeImage
            src={straps[0].image}
            alt="APEX 전면에서 확인하는 티타늄 외골격, 포지드 카본, 푸셔와 오픈워크 다이얼"
            fallbackLabel="APEX 구조"
            width="1672"
            height="941"
            loading="lazy"
          />
          {apexAnatomy.map((item, index) => (
            <button
              className={activeIndex === index ? 'apex-hotspot apex-hotspot--active' : 'apex-hotspot'}
              key={item.id}
              type="button"
              aria-label={item.title}
              aria-pressed={activeIndex === index}
              style={{ left: item.x + '%', top: item.y + '%' }}
              onClick={() => setActiveIndex(index)}
            >
              <span>{index + 1}</span>
            </button>
          ))}
        </div>

        <div className="apex-anatomy__detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <h3>{active.title}</h3>
              <p>{active.copy}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="apex-anatomy__tabs" role="group" aria-label="APEX 구조 선택">
        {apexAnatomy.map((item, index) => (
          <button
            className={activeIndex === index ? 'apex-anatomy-tab apex-anatomy-tab--active' : 'apex-anatomy-tab'}
            key={item.id}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            {item.title}
          </button>
        ))}
      </div>
    </section>
  )
}
