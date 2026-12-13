import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  /** For use on dark (ink) sections */
  light?: boolean
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  className,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', 'max-w-2xl', className)}>
      {eyebrow && <p className={cn('eyebrow mb-3', light && 'eyebrow-light')}>{eyebrow}</p>}
      <Tag
        className={cn(
          'text-3xl font-semibold leading-tight sm:text-4xl',
          light ? 'text-white' : 'text-ink'
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cn('mt-4 text-lg leading-relaxed', light ? 'text-slate-300' : 'text-slate-600')}>
          {intro}
        </p>
      )}
    </div>
  )
}
