import { motion } from 'motion/react'
import { heroScenes } from '../data.js'
import { SafeImage } from './SafeImage.jsx'

export function ConsultationSection({ onOpenConsultation }) {
  return (
    <section className="section consultation-section" id="consultation">
      <motion.div
        className="consultation-frame"
        initial={{ opacity: 0, scale: 1.035 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 0.68, 0, 1] }}
      >
        <SafeImage
          src={heroScenes.ignition}
          alt="야간 피트에서 출발을 기다리는 FLOWAX 레이스카"
          fallbackLabel="FLOWAX PIT"
          loading="lazy"
        />
        <div className="consultation-frame__scrim" aria-hidden="true" />
        <div className="consultation-frame__content">
          <h2>당신의 레이스에 맞는 한 점을 고르세요.</h2>
          <p>모델과 스트랩 조합을 함께 살펴보는 로컬 상담 데모입니다. 입력 정보는 전송되지 않습니다.</p>
          <button className="button button--light" type="button" onClick={onOpenConsultation}>
            구매 상담
          </button>
        </div>
      </motion.div>
    </section>
  )
}
