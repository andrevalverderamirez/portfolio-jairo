import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { classNames } from '../../utils/classNames'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white shadow-soft hover:-translate-y-0.5 hover:bg-primary/90 dark:text-background',
  secondary:
    'border border-border/80 bg-surface/70 text-foreground shadow-soft hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surfaceStrong/80',
  ghost:
    'text-foreground hover:bg-primarySoft/70 hover:text-primary dark:hover:bg-primarySoft/60',
}

const baseClassName =
  'focus-ring inline-flex h-10 max-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-all duration-300 ease-product'

interface CommonProps {
  variant?: ButtonVariant
  children: ReactNode
  className?: string
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>
type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(baseClassName, variants[variant], className)}
      title={props['aria-label'] || (typeof children === 'string' ? children : undefined)}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  className,
  children,
  ...props
}: AnchorProps) {
  return (
    <a
      className={classNames(baseClassName, variants[variant], className)}
      title={props['aria-label'] || (typeof children === 'string' ? children : undefined)}
      {...props}
    >
      {children}
    </a>
  )
}
