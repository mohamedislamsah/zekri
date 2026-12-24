import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'

type Variant = 'primary' | 'outline-light' | 'ink' | 'outline-ink'
type Size = 'sm' | 'md' | 'lg'

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  'outline-light': 'btn-outline-light',
  ink: 'btn-ink',
  'outline-ink': 'btn-outline-ink',
}

const sizeClass: Record<Size, string> = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
}

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  /** true renders the default arrow, false hides it, a node replaces it. */
  icon?: boolean | ReactNode
  className?: string
}

interface ButtonAsLink extends BaseProps {
  to: string
  href?: never
  type?: never
  onClick?: () => void
}

interface ButtonAsAnchor extends BaseProps {
  href: string
  to?: never
  type?: never
  onClick?: () => void
}

interface ButtonAsButton extends BaseProps {
  to?: never
  href?: never
  type?: 'button' | 'submit' | 'reset'
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  disabled?: boolean
}

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton

function renderIcon(icon: boolean | ReactNode | undefined) {
  if (icon === false) return null
  if (icon === true || icon === undefined) {
    return (
      <ArrowUpRight
        aria-hidden="true"
        className="dir-flip h-[15px] w-[15px] shrink-0 transition-transform duration-500 ease-lux group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]"
        strokeWidth={2}
      />
    )
  }
  return (
    <span aria-hidden="true" className="shrink-0">
      {icon}
    </span>
  )
}

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', icon = true, className } = props
  const classes = clsx('btn group/btn', variantClass[variant], sizeClass[size], className)

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        <span>{children}</span>
        {renderIcon(icon)}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    const external = /^https?:\/\//.test(props.href)
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <span>{children}</span>
        {renderIcon(icon)}
      </a>
    )
  }

  const { type = 'button', onClick, disabled } = props as ButtonAsButton
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      <span>{children}</span>
      {renderIcon(icon)}
    </button>
  )
}

interface TextLinkProps {
  children: ReactNode
  to?: string
  href?: string
  tone?: 'light' | 'dark'
  className?: string
  icon?: boolean | ReactNode
  onClick?: () => void
}

/** Inline uppercase editorial link with animated rule. */
export function TextLink({ children, to, href, tone = 'light', className, icon = true, onClick }: TextLinkProps) {
  const classes = clsx(
    'group/link inline-flex items-center gap-2.5 pb-1 text-[0.6875rem] font-bold uppercase tracking-[0.2em] transition-colors duration-300',
    tone === 'dark'
      ? 'text-ivory/85 hover:text-champagne-light'
      : 'text-ink hover:text-bronze',
    className,
  )
  const content = (
    <>
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 start-0 h-px w-full origin-left scale-x-100 bg-current opacity-30 transition-transform duration-500 ease-lux group-hover/link:scale-x-0 rtl:origin-right"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-1 start-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-lux group-hover/link:scale-x-100 rtl:origin-left"
        />
      </span>
      {icon !== false &&
        (typeof icon === 'object' && icon !== null ? (
          icon
        ) : (
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={2}
            className="dir-flip h-[14px] w-[14px] transition-transform duration-500 ease-lux group-hover/link:translate-x-[3px] group-hover/link:-translate-y-[3px]"
          />
        ))}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    )
  }
  const external = href ? /^https?:\/\//.test(href) : false
  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}
