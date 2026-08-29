import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { VolumeHighIcon } from '@hugeicons/core-free-icons'
import { heroScenes } from '../data.js'
import { Icon } from './Icon.jsx'
import { SafeImage } from './SafeImage.jsx'

function createNoiseBuffer(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1
  }
  return buffer
}

function createSoundEngine() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null

  const context = new AudioContext()
  const master = context.createGain()
  const engineGain = context.createGain()
  const subGain = context.createGain()
  const tireGain = context.createGain()
  const brakeGain = context.createGain()
  const engine = context.createOscillator()
  const sub = context.createOscillator()
  const brake = context.createOscillator()
  const tire = context.createBufferSource()
  const tireFilter = context.createBiquadFilter()

  master.gain.value = 0
  engineGain.gain.value = 0
  subGain.gain.value = 0
  tireGain.gain.value = 0
  brakeGain.gain.value = 0

  engine.type = 'sawtooth'
  sub.type = 'triangle'
  brake.type = 'sine'
  tire.buffer = createNoiseBuffer(context)
  tire.loop = true
  tireFilter.type = 'bandpass'
  tireFilter.Q.value = 0.7

  engine.connect(engineGain).connect(master)
  sub.connect(subGain).connect(master)
  tire.connect(tireFilter).connect(tireGain).connect(master)
  brake.connect(brakeGain).connect(master)
  master.connect(context.destination)

  engine.start()
  sub.start()
  tire.start()
  brake.start()

  return {
    context,
    master,
    engine,
    engineGain,
    sub,
    subGain,
    tireFilter,
    tireGain,
    brake,
    brakeGain,
    nodes: [engine, sub, tire, brake],
  }
}

export const CinematicHero = forwardRef(function CinematicHero({ onSoundStateChange }, ref) {
  const sectionRef = useRef(null)
  const engineRef = useRef(null)
  const enabledRef = useRef(false)
  const progressRef = useRef(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [soundBlocked, setSoundBlocked] = useState(true)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.35 })

  const sceneOneOpacity = useTransform(progress, [0, 0.2, 0.34], [1, 1, 0])
  const sceneOneScale = useTransform(progress, [0, 0.34], [1.02, 1.17])
  const sceneTwoOpacity = useTransform(progress, [0.2, 0.34, 0.55, 0.67], [0, 1, 1, 0])
  const sceneTwoX = useTransform(progress, [0.24, 0.67], ['9%', '-8%'])
  const sceneTwoScale = useTransform(progress, [0.24, 0.67], [1.04, 1.14])
  const sceneThreeOpacity = useTransform(progress, [0.52, 0.68, 0.84], [0, 1, 1])
  const sceneThreeScale = useTransform(progress, [0.58, 0.88], [1.04, 1.3])
  const sceneThreeRotate = useTransform(progress, [0.58, 0.84], [-1.2, 0.8])
  const apexClip = useTransform(progress, [0.73, 0.9], ['circle(0% at 55% 54%)', 'circle(86% at 55% 54%)'])
  const apexOpacity = useTransform(progress, [0.76, 0.9], [0, 1])
  const apexScale = useTransform(progress, [0.76, 1], [1.08, 1])
  const stageOneText = useTransform(progress, [0, 0.24, 0.33], [1, 1, 0])
  const stageTwoText = useTransform(progress, [0.27, 0.39, 0.5, 0.61], [0, 1, 1, 0])
  const stageThreeText = useTransform(progress, [0.57, 0.68, 0.75, 0.83], [0, 1, 1, 0])
  const stageOneY = useTransform(progress, [0, 0.28], [0, -20])
  const stageTwoY = useTransform(progress, [0.27, 0.39, 0.56], [34, 0, -24])
  const stageThreeY = useTransform(progress, [0.57, 0.68, 0.79], [34, 0, -20])
  const speedOpacity = useTransform(progress, [0.24, 0.38, 0.58, 0.69], [0, 0.75, 0.55, 0])
  const speedX = useTransform(progress, [0.24, 0.69], ['9%', '-12%'])
  const brakeFlareOpacity = useTransform(progress, [0.58, 0.68, 0.78, 0.87], [0, 0.85, 0.5, 0])
  const brakeFlareScale = useTransform(progress, [0.58, 0.87], [0.65, 1.55])
  const finalText = useTransform(progress, [0.82, 0.93], [0, 1])
  const finalTextY = useTransform(progress, [0.82, 0.94], [30, 0])
  const progressScale = useTransform(progress, [0, 1], [0, 1])

  const reportSound = useCallback(
    (enabled, blocked) => {
      setSoundEnabled(enabled)
      setSoundBlocked(blocked)
      onSoundStateChange?.({ enabled, blocked })
    },
    [onSoundStateChange],
  )

  const applySoundProgress = useCallback((value) => {
    progressRef.current = value
    const graph = engineRef.current
    if (!graph || !enabledRef.current || graph.context.state !== 'running') return

    const now = graph.context.currentTime
    const acceleration = Math.sin(Math.min(value / 0.66, 1) * Math.PI * 0.5)
    const finalFade = value > 0.84 ? Math.max(0.18, 1 - (value - 0.84) / 0.16) : 1
    const brakeAmount = value > 0.62 && value < 0.86 ? Math.sin(((value - 0.62) / 0.24) * Math.PI) : 0
    const engineFrequency = 54 + acceleration * 168 - brakeAmount * 42

    graph.master.gain.setTargetAtTime(0.17 * finalFade, now, 0.055)
    graph.engine.frequency.setTargetAtTime(engineFrequency, now, 0.045)
    graph.engineGain.gain.setTargetAtTime(0.23 + acceleration * 0.16, now, 0.06)
    graph.sub.frequency.setTargetAtTime(engineFrequency * 0.5, now, 0.055)
    graph.subGain.gain.setTargetAtTime(0.2 + acceleration * 0.08, now, 0.08)
    graph.tireFilter.frequency.setTargetAtTime(520 + acceleration * 1800, now, 0.07)
    graph.tireGain.gain.setTargetAtTime(0.025 + acceleration * 0.08, now, 0.08)
    graph.brake.frequency.setTargetAtTime(1760 - brakeAmount * 530, now, 0.035)
    graph.brakeGain.gain.setTargetAtTime(brakeAmount * 0.055, now, 0.025)
  }, [])

  const startSound = useCallback(async () => {
    if (!engineRef.current) {
      engineRef.current = createSoundEngine()
    }
    const graph = engineRef.current
    if (!graph) {
      reportSound(false, false)
      return false
    }

    try {
      await graph.context.resume()
      const running = graph.context.state === 'running'
      enabledRef.current = running
      reportSound(running, !running)
      if (running) applySoundProgress(progressRef.current)
      return running
    } catch {
      enabledRef.current = false
      reportSound(false, true)
      return false
    }
  }, [applySoundProgress, reportSound])

  const toggleSound = useCallback(async () => {
    if (!engineRef.current || engineRef.current.context.state !== 'running') {
      await startSound()
      return
    }

    const next = !enabledRef.current
    enabledRef.current = next
    reportSound(next, false)
    const graph = engineRef.current
    const now = graph.context.currentTime
    graph.master.gain.setTargetAtTime(next ? 0.14 : 0, now, 0.05)
    if (next) applySoundProgress(progressRef.current)
  }, [applySoundProgress, reportSound, startSound])

  useImperativeHandle(ref, () => ({ toggleSound, startSound }), [startSound, toggleSound])
  useMotionValueEvent(progress, 'change', applySoundProgress)

  useEffect(() => {
    startSound()
    return () => {
      const graph = engineRef.current
      enabledRef.current = false
      if (!graph) return
      graph.nodes.forEach((node) => {
        try {
          node.stop()
        } catch {
          // A stopped audio node needs no additional cleanup.
        }
      })
      graph.context.close()
      engineRef.current = null
    }
  }, [startSound])

  return (
    <section className="cinematic-hero" id="home" ref={sectionRef}>
      <div className="cinematic-stage">
        <motion.div className="hero-scene" style={{ opacity: sceneOneOpacity, scale: sceneOneScale }}>
          <SafeImage
            className="hero-scene__ambient"
            src={heroScenes.ignition}
            alt="매트 그래파이트 레이스카가 야간 피트에서 출발을 준비하는 장면"
            fallbackLabel="IGNITION"
            fetchPriority="high"
          />
        </motion.div>
        <motion.div
          className="hero-scene hero-scene--wide"
          style={{ opacity: sceneTwoOpacity, x: sceneTwoX, scale: sceneTwoScale }}
        >
          <SafeImage
            src={heroScenes.velocity}
            alt="오렌지 핀스트라이프 레이스카가 야간 서킷을 질주하는 장면"
            fallbackLabel="VELOCITY"
            fetchPriority="low"
          />
        </motion.div>
        <motion.div
          className="hero-scene"
          style={{ opacity: sceneThreeOpacity, scale: sceneThreeScale, rotate: sceneThreeRotate }}
        >
          <SafeImage
            src={heroScenes.braking}
            alt="강한 제동으로 브레이크 디스크가 빛나는 야간 레이스 장면"
            fallbackLabel="BRAKING"
            fetchPriority="low"
          />
        </motion.div>
        <motion.div
          className="hero-scene hero-scene--apex"
          style={{ clipPath: apexClip, opacity: apexOpacity, scale: apexScale }}
        >
          <SafeImage
            src={heroScenes.apex}
            alt="FLOWAX FX-C01 APEX 레이싱 레드 오토매틱 크로노그래프"
            fallbackLabel="FX-C01 APEX"
            fetchPriority="low"
          />
        </motion.div>

        <div className="hero-scrim" aria-hidden="true" />
        <motion.div
          className="hero-speed-lines"
          aria-hidden="true"
          style={{ opacity: speedOpacity, x: speedX }}
        />
        <motion.div
          className="hero-brake-flare"
          aria-hidden="true"
          style={{ opacity: brakeFlareOpacity, scale: brakeFlareScale }}
        />
        <div className="hero-grain" aria-hidden="true" />

        <motion.p className="hero-beat hero-beat--one" style={{ opacity: stageOneText, y: stageOneY }}>
          정적 속에서
          <br />
          시작되는 정밀함
        </motion.p>
        <motion.p className="hero-beat hero-beat--two" style={{ opacity: stageTwoText, y: stageTwoY }}>
          한계를 도전하는
          <br />
          공학의 기술
        </motion.p>
        <motion.p className="hero-beat hero-beat--three" style={{ opacity: stageThreeText, y: stageThreeY }}>
          제동의 열기까지
          <br />
          제어하다
        </motion.p>

        <motion.div className="hero-content" style={{ opacity: finalText, y: finalTextY }}>
          <p className="eyebrow">FLOWAX WATCHBOX</p>
          <h1>서킷의 공학을 손목 위에.</h1>
          <p>속도와 제어를 위해 설계된 여섯 개의 오토매틱 크로노그래프.</p>
          <a className="button button--light" href="#collection">
            컬렉션 보기
          </a>
        </motion.div>

        <div className="hero-progress" aria-hidden="true">
          <span>00</span>
          <div className="hero-progress__track">
            <motion.i style={{ scaleY: progressScale }} />
          </div>
          <span>15</span>
        </div>

        {soundBlocked && (
          <div className="sound-gate">
            <button className="button button--sound" type="button" onClick={startSound}>
              <Icon icon={VolumeHighIcon} size={19} />
              사운드와 함께 시작
            </button>
            <p>브라우저 정책상 사운드를 위해 한 번의 클릭이 필요합니다.</p>
          </div>
        )}

        <span className="sr-only" aria-live="polite">
          {soundEnabled ? '레이스 사운드가 재생 중입니다.' : '레이스 사운드가 꺼져 있습니다.'}
        </span>
      </div>
    </section>
  )
})
