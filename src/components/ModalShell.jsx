import { motion } from 'motion/react'
import { Cancel01Icon } from '@hugeicons/core-free-icons'
import { useModalFocus } from '../hooks/useModalFocus.js'
import { Icon } from './Icon.jsx'

export function ModalShell({
  isOpen,
  onClose,
  title,
  description,
  className = '',
  children,
}) {
  const modalRef = useModalFocus(isOpen, onClose)

  if (!isOpen) return null

  return (
    <motion.div
      className="modal-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <button className="modal-backdrop" type="button" onClick={onClose} aria-label="모달 닫기" />
      <motion.div
        className={`modal-panel ${className}`}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby={description ? 'modal-description' : undefined}
        tabIndex="-1"
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.99 }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="modal-heading">
          <div>
            <h2 id="modal-title">{title}</h2>
            {description && <p id="modal-description">{description}</p>}
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="모달 닫기">
            <Icon icon={Cancel01Icon} size={23} />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  )
}
