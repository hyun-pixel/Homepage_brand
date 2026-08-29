import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { craftFragments } from '../data.js'
import { SafeImage } from './SafeImage.jsx'

function CraftFragment({ fragment, index, progress }) {
  const y = useTransform(progress, [0, 1], [fragment.speed * -1, fragment.speed])
  const rotate = useTransform(progress, [0, 1], [index % 2 ? -2 : 2, index % 2 ? 2 : -2])

  return (
    <motion.figure className={`craft-fragment craft-fragment--${index + 1}`} style={{ y, rotate }}>
      <SafeImage
        src={fragment.image}
        alt={`FLOWAX ${fragment.title} 디테일`}
        fallbackLabel={fragment.title}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: fragment.position }}
      />
      <figcaption>{fragment.title}</figcaption>
    </motion.figure>
  )
}

export function CraftSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section className="section craft-section" id="craft" ref={sectionRef}>
      <div className="carbon-field" aria-hidden="true" />
      {craftFragments.map((fragment, index) => (
        <CraftFragment fragment={fragment} index={index} key={fragment.title} progress={scrollYProgress} />
      ))}
      <motion.div
        className="craft-core"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 0.68, 0, 1] }}
      >
        <p className="eyebrow">MECHANICAL CRAFT</p>
        <h2>속도를 견디는 구조는 손끝에서 완성됩니다.</h2>
        <p className="manual-copy">
          티타늄 외골격, 포지드 카본, 노출된 무브먼트가
          <br />
          하나의 기계적 흐름으로 이어집니다.
        </p>
      </motion.div>
    </section>
  )
}
