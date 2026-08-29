import { useState } from 'react'

export function SafeImage({ fallbackLabel, className = '', ...props }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={props.alt || fallbackLabel}>
        <span>FX</span>
        <strong>{fallbackLabel}</strong>
      </div>
    )
  }

  return <img className={className} onError={() => setFailed(true)} {...props} />
}
