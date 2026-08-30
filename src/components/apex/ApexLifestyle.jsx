import { motion, useReducedMotion } from 'motion/react'
import { apexDetailImages } from '../../data.js'
import { SafeImage } from '../SafeImage.jsx'

export function ApexLifestyle() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="apex-detail-section apex-lifestyle" id="on-wrist" aria-labelledby="lifestyle-title">
      <div className="apex-section-heading">
        <h2 id="lifestyle-title">
          <span>속도 안에서도</span>
          <span>착용은 조용해야 합니다.</span>
        </h2>
        <p>112g의 러버 스트랩 구성과 보호형 푸셔가 콕핏의 움직임 속에서도 손목의 균형을 유지합니다.</p>
      </div>

      <div className="apex-lifestyle__grid">
        <motion.figure
          className="apex-lifestyle-card apex-lifestyle-card--cockpit"
          initial={reduceMotion ? false : { opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="apex-lifestyle-card__image">
            <SafeImage
              src={apexDetailImages.cockpit}
              alt="야간 콕핏에서 APEX를 착용하고 스티어링을 잡은 손목"
              fallbackLabel="COCKPIT"
              width="1672"
              height="941"
              loading="lazy"
            />
          </div>
          <figcaption>
            <h3>조작을 방해하지 않는 높이.</h3>
            <p>외골격은 강하게 보이지만 손목과 장갑 사이의 움직임은 가볍게 유지합니다.</p>
          </figcaption>
        </motion.figure>

        <motion.figure
          className="apex-lifestyle-card apex-lifestyle-card--pit"
          initial={reduceMotion ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.7, delay: reduceMotion ? 0 : 0.08, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="apex-lifestyle-card__image">
            <SafeImage
              src={apexDetailImages.nightPit}
              alt="야간 피트에서 장갑을 벗고 APEX를 확인하는 손목"
              fallbackLabel="NIGHT PIT"
              width="1672"
              height="941"
              loading="lazy"
            />
          </div>
          <figcaption>
            <h3>레이스가 끝난 뒤에도 남는 균형.</h3>
            <p>
              기술적인 구조와 절제된 색상이 피트 밖의
              <br />
              일상까지 자연스럽게 이어집니다.
            </p>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
