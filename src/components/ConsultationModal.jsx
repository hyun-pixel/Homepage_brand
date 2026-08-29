import { useEffect, useState } from 'react'
import { products } from '../data.js'
import { ModalShell } from './ModalShell.jsx'

const initialForm = {
  name: '',
  contact: '',
  model: products[0].code,
  time: '오전 10시-오후 1시',
  message: '',
}

const fieldIds = {
  name: 'consultation-name',
  contact: 'consultation-contact',
  message: 'consultation-message',
}

export function ConsultationModal({ isOpen, onClose }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setErrors({})
      setSubmitted(false)
    }
  }, [isOpen])

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = '이름을 입력해 주세요.'
    if (!form.contact.trim()) nextErrors.contact = '연락처를 입력해 주세요.'
    if (form.contact.trim() && !/^[0-9+() -]{7,20}$/.test(form.contact.trim())) {
      nextErrors.contact = '숫자와 전화 기호로 7자 이상 입력해 주세요.'
    }
    if (!form.message.trim()) nextErrors.message = '문의 내용을 입력해 주세요.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0]
      window.requestAnimationFrame(() => document.getElementById(fieldIds[firstError])?.focus())
      return
    }

    setSubmitted(true)
  }

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="구매 상담 데모"
      description="입력 내용은 전송되거나 저장되지 않습니다."
      className="consultation-modal"
    >
      {submitted ? (
        <div className="consultation-success" role="status">
          <span>DEMO COMPLETE</span>
          <h3>화면 동작이 완료되었습니다.</h3>
          <p>현재는 디자인 데모이며 입력한 정보는 어디에도 전송되지 않았습니다.</p>
          <button className="button button--accent" type="button" onClick={onClose}>
            닫기
          </button>
        </div>
      ) : (
        <form className="consultation-form" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="consultation-name">이름</label>
            <input
              id="consultation-name"
              name="name"
              value={form.name}
              onChange={update}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <p className="field-error" id="name-error" aria-live="polite">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="consultation-contact">연락처</label>
            <input
              id="consultation-contact"
              name="contact"
              type="tel"
              value={form.contact}
              onChange={update}
              inputMode="tel"
              autoComplete="tel"
              spellCheck={false}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? 'contact-error' : undefined}
            />
            {errors.contact && <p className="field-error" id="contact-error" aria-live="polite">{errors.contact}</p>}
          </div>
          <div className="field">
            <label htmlFor="consultation-model">관심 모델</label>
            <select id="consultation-model" name="model" value={form.model} onChange={update} autoComplete="off">
              {products.map((product) => (
                <option value={product.code} key={product.code}>
                  {product.code} {product.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="consultation-time">희망 연락 시간</label>
            <select id="consultation-time" name="time" value={form.time} onChange={update} autoComplete="off">
              <option>오전 10시-오후 1시</option>
              <option>오후 1시-오후 4시</option>
              <option>오후 4시-오후 7시</option>
            </select>
          </div>
          <div className="field field--full">
            <label htmlFor="consultation-message">문의 내용</label>
            <textarea
              id="consultation-message"
              name="message"
              value={form.message}
              onChange={update}
              autoComplete="off"
              rows="4"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && <p className="field-error" id="message-error" aria-live="polite">{errors.message}</p>}
          </div>
          <p className="demo-note field--full">
            실제 기능 연결 전 개인정보 동의와 개인정보처리방침이 필요합니다.
          </p>
          <button className="button button--accent field--full" type="submit">
            데모 상담 완료
          </button>
        </form>
      )}
    </ModalShell>
  )
}
