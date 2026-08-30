import { motion, useReducedMotion } from 'motion/react'
import { apexDetailImages } from '../../data.js'
import { SafeImage } from '../SafeImage.jsx'

export function ApexMaterials() {
  const reduceMotion = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 34 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: reduceMotion ? 0.12 : 0.7, delay, ease: [0.23, 1, 0.32, 1] },
  })

  return (
    <section className="apex-detail-section apex-materials" id="materials" aria-labelledby="materials-title">
      <div className="apex-section-heading apex-section-heading--materials">
        <h2 id="materials-title">
          <span>소재보다 중요한 것은</span>
          <span>소재를 다루는 방식입니다.</span>
        </h2>
        <p>
          티타늄은 구조를 만들고, 포지드 카본은 질량을 덜어냅니다.
          <br />
          서로 다른 표면은 하나의 외골격 안에서 이어집니다.
        </p>
      </div>

      <div className="apex-materials__grid">
        <motion.figure className="apex-material apex-material--titanium" {...reveal()}>
          <div className="apex-material__image">
            <SafeImage
              src={apexDetailImages.titaniumMacro}
              alt="브러시드 티타늄 브리지와 검은 체결 나사의 매크로"
              fallbackLabel="GRADE 5 TITANIUM"
              width="1672"
              height="941"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>Grade 5 titanium</span>
            <h3>빛이 구조를 따라 흐릅니다.</h3>
            <p>미세 브러싱과 좁은 폴리시드 챔퍼가 외골격의 경계를 선명하게 나눕니다.</p>
          </figcaption>
        </motion.figure>

        <motion.figure className="apex-material apex-material--carbon" {...reveal(0.09)}>
          <div className="apex-material__image">
            <SafeImage
              src={apexDetailImages.carbonMacro}
              alt="불규칙한 포지드 카본 결이 티타늄 구조 아래로 이어지는 매크로"
              fallbackLabel="FORGED CARBON"
              width="1672"
              height="941"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>Forged carbon</span>
            <h3>같은 패턴은 두 번 나오지 않습니다.</h3>
            <p>압축된 섬유의 불규칙한 결이 무게를 줄이고 각 케이스에 고유한 표정을 만듭니다.</p>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
