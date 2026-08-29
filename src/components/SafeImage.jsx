import { useState } from 'react'

export function SafeImage({ fallbackLabel, className = '', width = 1536, height = 1024, ...props }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={props.alt || fallbackLabel}>
        <span>FX</span>
        <strong>{fallbackLabel}</strong>
      </div>
    )
  }

  return <img className={className} width={width} height={height} onError={() => setFailed(true)} {...props} />
}
