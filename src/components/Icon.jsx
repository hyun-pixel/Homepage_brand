import { HugeiconsIcon } from '@hugeicons/react'

export function Icon({ icon, size = 20, strokeWidth = 1.6, ...props }) {
  return (
    <HugeiconsIcon
      aria-hidden="true"
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      {...props}
    />
  )
}
