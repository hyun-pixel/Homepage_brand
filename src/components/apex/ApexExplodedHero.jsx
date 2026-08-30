import { useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { VolumeHighIcon } from '@hugeicons/core-free-icons'
import { apexDetailImages, formatPrice } from '../../data.js'
import { Icon } from '../Icon.jsx'
import { SafeImage } from '../SafeImage.jsx'

export function ApexExplodedHero({ product, soundBlocked, onProgress, onStartSound }) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const [activeStep, setActiveStep] = useState('intro')
  const activeStepRef = useRef('intro')
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 104, damping: 32, mass: 0.38 })

  useMotionValueEvent(progress, 'change', (value) => {
    onProgress(value)
    const nextStep = value < 0.23
      ? 'intro'
      : value < 0.5
        ? 'structure'
        : value < 0.74
          ? 'movement'
          : 'final'
    if (activeStepRef.current !== nextStep) {
      activeStepRef.current = nextStep
      setActiveStep(nextStep)
    }
  })

  const intactOpacity = useTransform(progress, [0, 0.14, 0.28], [1, 1, 0])
  const intactScale = useTransform(progress, [0, 0.3], [1.015, 1.075])
  const explodedOpacity = useTransform(progress, [0.17, 0.3, 0.55, 0.68], [0, 1, 1, 0])
  const explodedX = useTransform(progress, [0.2, 0.68], ['1.5%', '-1.5%'])
  const explodedScale = useTransform(progress, [0.2, 0.68], [1.02, 1.1])
  const coreOpacity = useTransform(progress, [0.43, 0.52, 0.64, 0.73], [0, 0.9, 0.9, 0])
  const coreScale = useTransform(progress, [0.43, 0.73], [1.06, 1.16])
  const rebuiltOpacity = useTransform(progress, [0.68, 0.84], [0, 1])
  const rebuiltScale = useTransform(progress, [0.68, 1], [1.085, 1])
  const introOpacity = useTransform(progress, [0, 0.13, 0.24], [1, 1, 0])
  const introY = useTransform(progress, [0, 0.24], [0, -22])
  const phaseOpacity = useTransform(progress, [0.21, 0.31, 0.46, 0.54], [0, 1, 1, 0])
  const phaseY = useTransform(progress, [0.21, 0.33, 0.54], [24, 0, -18])
  const coreCopyOpacity = useTransform(progress, [0.47, 0.55, 0.65, 0.72], [0, 1, 1, 0])
  const coreCopyY = useTransform(progress, [0.47, 0.57, 0.72], [22, 0, -17])
  const finalOpacity = useTransform(progress, [0.75, 0.86], [0, 1])
  const finalY = useTransform(progress, [0.75, 0.88], [24, 0])
  const finalX = useTransform(progress, [0.75, 0.88], [-16, 0])
  const heatOpacity = useTransform(progress, [0, 0.26, 0.49, 0.61, 0.76], [0, 0.1, 0.38, 0.2, 0])
  const heatScale = useTransform(progress, [0.26, 0.61], [0.82, 1.16])
  const lineScale = useTransform(progress, [0, 1], [0, 1])

  if (reduceMotion) {
    return (
      <section className="apex-exploded-hero apex-exploded-hero--reduced" id="apex-top" ref={sectionRef}>
        <SafeImage
          className="apex-exploded-hero__reduced-image"
          src={apexDetailImages.hero}
          alt="FLOWAX FX-C01 APEX 티타늄과 포지드 카본 크로노그래프"
          fallbackLabel="FX-C01 APEX"
          fetchPriority="high"
          width="1672"
          height="941"
        />
        <div className="apex-exploded-hero__scrim" aria-hidden="true" />
        <div className="apex-hero-copy">
          <p className="eyebrow">FX-C01 APEX</p>
          <h1>
            <span>속도를 해체하면</span>
            <span>정밀함이 남습니다.</span>
          </h1>
          <p>외골격과 크로노그래프 구조를 한 층씩 확인하십시오.</p>
          <a className="button button--accent" href="#anatomy">구조 확인</a>
        </div>
      </section>
    )
  }

  return (
    <section className="apex-exploded-hero" id="apex-top" ref={sectionRef}>
      <div className="apex-exploded-stage">
        <motion.div className="apex-hero-layer" style={{ opacity: intactOpacity, scale: intactScale }}>
          <SafeImage
            src={apexDetailImages.hero}
            alt="완성된 FLOWAX FX-C01 APEX의 전면 3분의 2 각도"
            fallbackLabel="FX-C01 APEX"
            fetchPriority="high"
            width="1672"
            height="941"
          />
        </motion.div>

        <motion.div
          className="apex-hero-layer apex-hero-layer--exploded"
          style={{ opacity: explodedOpacity, x: explodedX, scale: explodedScale }}
        >
          <SafeImage
            src={apexDetailImages.exploded}
            alt="APEX 외골격, 다이얼, 무브먼트와 케이스백이 한 축으로 분해된 모습"
            fallbackLabel="APEX 구조"
            width="1672"
            height="941"
          />
        </motion.div>

        <motion.div className="apex-hero-layer apex-hero-layer--core" style={{ opacity: coreOpacity, scale: coreScale }}>
          <SafeImage
            src={apexDetailImages.movement}
            alt="FLOWAX FX-M01 컨셉 무브먼트가 보이는 APEX 후면"
            fallbackLabel="FX-M01"
            width="1672"
            height="941"
          />
        </motion.div>

        <motion.div className="apex-hero-layer" style={{ opacity: rebuiltOpacity, scale: rebuiltScale }}>
          <SafeImage
            src={apexDetailImages.hero}
            alt=""
            fallbackLabel="FX-C01 APEX"
            width="1672"
            height="941"
          />
        </motion.div>

        <div className="apex-exploded-hero__scrim" aria-hidden="true" />
        <motion.div
          className="apex-exploded-hero__heat"
          aria-hidden="true"
          style={{ opacity: heatOpacity, scale: heatScale }}
        />

        <motion.div
          className="apex-hero-copy"
          aria-hidden={activeStep !== 'intro'}
          style={{ opacity: introOpacity, y: introY }}
        >
          <p className="eyebrow">FX-C01 APEX</p>
          <h1>
            <span>속도를 해체하면</span>
            <span>정밀함이 남습니다.</span>
          </h1>
          <p>외골격과 크로노그래프 구조를 한 층씩 확인하십시오.</p>
        </motion.div>

        <motion.div
          className="apex-hero-phase"
          aria-hidden={activeStep !== 'structure'}
          style={{ opacity: phaseOpacity, y: phaseY }}
        >
          <span>티타늄 외골격</span>
          <strong>외골격을 분리하고<br />구조를 드러냅니다.</strong>
          <p>포지드 카본, 오픈워크 다이얼, FX-M01이 하나의 축에서 이어집니다.</p>
        </motion.div>

        <motion.div
          className="apex-hero-core-copy"
          aria-hidden={activeStep !== 'movement'}
          style={{ opacity: coreCopyOpacity, y: coreCopyY }}
        >
          <span>FX-M01 movement</span>
          <strong>동력 전달 경로를<br />끝까지 드러냅니다.</strong>
          <p>로터, 컬럼 휠, 수직 클러치가 72시간의 동력을 제어합니다.</p>
        </motion.div>

        <motion.div
          className="apex-hero-final"
          aria-hidden={activeStep !== 'final'}
          style={{ opacity: finalOpacity, x: finalX, y: finalY }}
        >
          <span>컨셉 사양</span>
          <h2>{product.code} {product.name}</h2>
          <strong>{formatPrice(product.price)}부터</strong>
          <a className="button button--accent" href="#anatomy" tabIndex={activeStep === 'final' ? 0 : -1}>구조 확인</a>
        </motion.div>

        <div className="apex-hero-timeline" aria-hidden="true">
          <motion.i style={{ scaleX: lineScale }} />
        </div>

        {soundBlocked && (
          <div className="apex-sound-gate">
            <button className="button button--outline" type="button" onClick={onStartSound}>
              <Icon icon={VolumeHighIcon} size={19} />
              기계음 활성화
            </button>
            <p>브라우저에서 차단된 경우 한 번의 선택이 필요합니다.</p>
          </div>
        )}
      </div>
    </section>
  )
}
