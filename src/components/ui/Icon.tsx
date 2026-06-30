import type { IconName } from '../../types/portfolio'
import { icons } from '../../utils/icons'

interface IconProps {
  name: IconName
  className?: string
  decorative?: boolean
}

export function Icon({ name, className, decorative = true }: IconProps) {
  const LucideIcon = icons[name]

  return (
    <LucideIcon
      aria-hidden={decorative}
      className={className}
      focusable="false"
      strokeWidth={1.8}
    />
  )
}
