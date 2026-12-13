import React from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'ink' | 'outline' | 'outline-light' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
}

type ButtonProps = CommonProps &
  (
    | ({ to: string; href?: never } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>)
    | ({ href: string; to?: never } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ to?: never; href?: never } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  )

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-ink hover:bg-gold-400 shadow-sm',
  ink: 'bg-ink text-white hover:bg-ink-800 shadow-sm',
  outline: 'border border-ink/20 bg-white text-ink hover:border-ink/40 hover:bg-stone-50',
  'outline-light': 'border border-white/25 text-white hover:border-white/50 hover:bg-white/5',
  ghost: 'text-ink hover:bg-stone-100',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-base',
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-colors duration-200',
    'disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className
  )
}

/** Props left over once the Button-only ones are removed, for the DOM element */
function domProps(props: Record<string, unknown>) {
  const rest = { ...props }
  for (const key of ['variant', 'size', 'className', 'children', 'to', 'href']) delete rest[key]
  return rest
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props
  const classes = buttonClasses(variant, size, className)
  const rest = domProps(props as unknown as Record<string, unknown>)

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
