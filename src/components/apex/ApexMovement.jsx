import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { apexDetailImages, apexSpecs } from '../../data.js'
import { SafeImage } from '../SafeImage.jsx'

export function ApexMovement() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageRotate = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-2.4, 2.4])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [1.05, 1, 1.04])

  return (
    <section className="apex-detail-section apex-movement" id="movement" ref={sectionRef} aria-labelledby="movement-title">
      <div className="apex-movement__lead">
        <div className="apex-section-heading">
          <p className="eyebrow">FLOWAX FX-M01</p>
          <h2 id="movement-title">
            <span>72시간의 동력을</span>
            <span>한 번의 흐름으로.</span>
          </h2>
          <p>로터에서 크로노그래프까지 이어지는 동력의 경로를 후면 사파이어 아래에 드러냈습니다.</p>
        </div>
        <div className="concept-spec-note">
          <strong>컨셉 사양</strong>
          <span>실제 판매 전 제조 및 시험 자료로 교체됩니다.</span>
        </div>
      </div>

      <div className="apex-movement__visual">
        <motion.div className="apex-movement__image" style={{ rotate: imageRotate, scale: imageScale }}>
          <SafeImage
            src={apexDetailImages.movement}
            alt="사파이어 케이스백을 통해 보이는 FLOWAX FX-M01 가상 오토매틱 크로노그래프 무브먼트"
            fallbackLabel="FX-M01"
            width="1672"
            height="941"
            loading="lazy"
          />
        </motion.div>
      </div>

      <div className="apex-spec-grid">
        {apexSpecs.map((spec, index) => (
          <motion.article
            className={'apex-spec apex-spec--' + (index + 1)}
            key={spec.label}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.48, delay: reduceMotion ? 0 : index * 0.06 }}
          >
            <span>{spec.label}</span>
            <strong>{spec.value}</strong>
            <p>{spec.note}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
