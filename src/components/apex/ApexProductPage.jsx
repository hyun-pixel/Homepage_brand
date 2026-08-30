import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useScroll } from 'motion/react'
import { apexDetailImages, formatPrice, getConfiguredPrice, products, straps } from '../../data.js'
import { ApexAnatomy } from './ApexAnatomy.jsx'
import { ApexConfigurator } from './ApexConfigurator.jsx'
import { ApexDetailHeader } from './ApexDetailHeader.jsx'
import { ApexExplodedHero } from './ApexExplodedHero.jsx'
import { ApexLifestyle } from './ApexLifestyle.jsx'
import { ApexMaterials } from './ApexMaterials.jsx'
import { ApexMovement } from './ApexMovement.jsx'
import { ApexRelated } from './ApexRelated.jsx'
import logo from '../../../assets/brand/flowax-logo.svg'

function createMechanicalSoundEngine() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null

  const context = new AudioContext()
  const master = context.createGain()
  const rotor = context.createOscillator()
  const rotorGain = context.createGain()
  const whirr = context.createOscillator()
  const whirrGain = context.createGain()
  const whirrFilter = context.createBiquadFilter()
  const click = context.createOscillator()
  const clickGain = context.createGain()

  master.gain.value = 0
  rotor.type = 'triangle'
  rotor.frequency.value = 52
  rotorGain.gain.value = 0.018
  whirr.type = 'sawtooth'
  whirr.frequency.value = 150
  whirrGain.gain.value = 0.006
  whirrFilter.type = 'lowpass'
  whirrFilter.frequency.value = 540
  click.type = 'square'
  click.frequency.value = 980
  clickGain.gain.value = 0.0001

  rotor.connect(rotorGain).connect(master)
  whirr.connect(whirrFilter).connect(whirrGain).connect(master)
  click.connect(clickGain).connect(master)
  master.connect(context.destination)

  rotor.start()
  whirr.start()
  click.start()

  let tickTimer = null

  const startTicker = () => {
    if (tickTimer) return
    tickTimer = window.setInterval(() => {
      if (context.state !== 'running') return
      const now = context.currentTime
      clickGain.gain.cancelScheduledValues(now)
      clickGain.gain.setValueAtTime(0.0001, now)
      clickGain.gain.exponentialRampToValueAtTime(0.028, now + 0.006)
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052)
    }, 500)
  }

  const dispose = () => {
    if (tickTimer) window.clearInterval(tickTimer)
    ;[rotor, whirr, click].forEach((node) => {
      try {
        node.stop()
      } catch {
        // 이미 정지된 오디오 노드는 추가 처리가 필요하지 않습니다.
      }
    })
    context.close()
  }

  return {
    context,
    master,
    rotor,
    rotorGain,
    whirr,
    whirrGain,
    whirrFilter,
    startTicker,
    dispose,
  }
}

const sectionIds = ['anatomy', 'materials', 'movement', 'configure']

export function ApexProductPage({
  cartCount,
  soundState,
  onSoundStateChange,
  onBack,
  onOpenCart,
  onOpenConsultation,
  onAddToCart,
  onRelatedProduct,
}) {
  const product = products.find((item) => item.code === 'FX-C01')
  const [selectedStrap, setSelectedStrap] = useState(straps[0])
  const [activeSection, setActiveSection] = useState('anatomy')
  const [soundEnabled, setSoundEnabled] = useState(soundState.enabled)
  const [soundBlocked, setSoundBlocked] = useState(soundState.blocked)
  const soundEngineRef = useRef(null)
  const soundEnabledRef = useRef(soundState.enabled)
  const soundProgressRef = useRef(0)
  const initialSoundRef = useRef(soundState)
  const { scrollYProgress: pageProgress } = useScroll()
  const total = getConfiguredPrice(product, selectedStrap)

  const reportSound = useCallback((enabled, blocked) => {
    soundEnabledRef.current = enabled
    setSoundEnabled(enabled)
    setSoundBlocked(blocked)
    onSoundStateChange({ enabled, blocked })
  }, [onSoundStateChange])

  const applySoundProgress = useCallback((value) => {
    soundProgressRef.current = value
    const graph = soundEngineRef.current
    if (!graph || !soundEnabledRef.current || graph.context.state !== 'running') return

    const now = graph.context.currentTime
    const separation = Math.sin(Math.min(Math.max(value, 0), 1) * Math.PI)
    graph.master.gain.setTargetAtTime(0.045 + separation * 0.018, now, 0.06)
    graph.rotor.frequency.setTargetAtTime(46 + value * 78, now, 0.05)
    graph.rotorGain.gain.setTargetAtTime(0.012 + separation * 0.018, now, 0.06)
    graph.whirr.frequency.setTargetAtTime(126 + value * 154, now, 0.05)
    graph.whirrGain.gain.setTargetAtTime(0.004 + separation * 0.012, now, 0.07)
    graph.whirrFilter.frequency.setTargetAtTime(420 + separation * 520, now, 0.06)
  }, [])

  const startSound = useCallback(async () => {
    if (!soundEngineRef.current) soundEngineRef.current = createMechanicalSoundEngine()
    const graph = soundEngineRef.current
    if (!graph) {
      reportSound(false, false)
      return false
    }

    try {
      await graph.context.resume()
      const running = graph.context.state === 'running'
      if (!running) {
        reportSound(false, true)
        return false
      }
      graph.startTicker()
      reportSound(true, false)
      applySoundProgress(soundProgressRef.current)
      return true
    } catch {
      reportSound(false, true)
      return false
    }
  }, [applySoundProgress, reportSound])

  const toggleSound = useCallback(async () => {
    const graph = soundEngineRef.current
    if (!graph || graph.context.state !== 'running') {
      await startSound()
      return
    }

    const next = !soundEnabledRef.current
    reportSound(next, false)
    const now = graph.context.currentTime
    graph.master.gain.setTargetAtTime(next ? 0.05 : 0, now, 0.045)
    if (next) applySoundProgress(soundProgressRef.current)
  }, [applySoundProgress, reportSound, startSound])

  useEffect(() => {
    const initial = initialSoundRef.current
    if (initial.enabled || initial.blocked) startSound()

    return () => {
      soundEnabledRef.current = false
      soundEngineRef.current?.dispose()
      soundEngineRef.current = null
    }
  }, [startSound])

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'FX-C01 APEX | FLOWAX WATCHBOX'
    document.body.classList.add('apex-detail-open')
    return () => {
      document.title = previousTitle
      document.body.classList.remove('apex-detail-open')
    }
  }, [])

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target?.id) setActiveSection(visible.target.id)
    }, {
      rootMargin: '-24% 0px -56% 0px',
      threshold: [0.08, 0.25, 0.5],
    })

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ApexDetailHeader
        activeSection={activeSection}
        cartCount={cartCount}
        pageProgress={pageProgress}
        soundEnabled={soundEnabled}
        soundBlocked={soundBlocked}
        onBack={onBack}
        onOpenCart={onOpenCart}
        onToggleSound={toggleSound}
      />

      <main className="apex-detail-page" id="main-content">
        <ApexExplodedHero
          product={product}
          soundBlocked={soundBlocked}
          onProgress={applySoundProgress}
          onStartSound={startSound}
        />
        <ApexAnatomy />
        <ApexMaterials />
        <ApexMovement />
        <ApexLifestyle />
        <ApexConfigurator
          product={product}
          selectedStrap={selectedStrap}
          onSelectStrap={setSelectedStrap}
          onAddToCart={onAddToCart}
        />

        <section className="apex-purchase" aria-labelledby="apex-purchase-title">
          <img src={apexDetailImages.hero} alt="" width="1672" height="941" loading="lazy" />
          <div className="apex-purchase__scrim" aria-hidden="true" />
          <div className="apex-purchase__content">
            <h2 id="apex-purchase-title">
              <span>구조를 선택했다면</span>
              <span>다음은 손목의 방식입니다.</span>
            </h2>
            <div className="apex-purchase__selection" aria-live="polite">
              <span>현재 선택</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="apex-purchase__selection-value"
                  key={selectedStrap.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                >
                  <strong>{selectedStrap.name}</strong>
                  <span>{formatPrice(total)}</span>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="apex-purchase__actions">
              <button className="button button--accent" type="button" onClick={() => onAddToCart(product, selectedStrap)}>
                데모 장바구니에 담기
              </button>
              <button className="button button--outline" type="button" onClick={onOpenConsultation}>
                구매 상담
              </button>
            </div>
          </div>
        </section>

        <ApexRelated onSelectProduct={onRelatedProduct} />
      </main>

      <footer className="apex-detail-footer">
        <img src={logo} alt="FLOWAX" width="1100" height="300" />
        <p>FX-C01 APEX는 현재 화면 제작용 가상 제품입니다.</p>
        <button className="text-link" type="button" onClick={onBack}>컬렉션으로 돌아가기</button>
      </footer>

      <aside className="apex-sticky-summary" aria-label="APEX 선택 요약">
        <div>
          <span>FX-C01 APEX</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.small
              key={selectedStrap.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2 }}
            >
              {selectedStrap.shortName}
            </motion.small>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.strong
            key={total}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.2 }}
          >
            {formatPrice(total)}
          </motion.strong>
        </AnimatePresence>
        <button className="button button--accent" type="button" onClick={() => onAddToCart(product, selectedStrap)}>
          장바구니 담기
        </button>
        <button className="button button--outline apex-sticky-summary__consult" type="button" onClick={onOpenConsultation}>
          구매 상담
        </button>
      </aside>
    </MotionConfig>
  )
}
