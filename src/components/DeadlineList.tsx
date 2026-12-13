import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import { daysUntil, upcomingDeadlines } from '@/lib/tax'

interface DeadlineListProps {
  count?: number
  /** For use on dark (ink) sections */
  light?: boolean
}

export function DeadlineList({ count = 6, light = false }: DeadlineListProps) {
  const deadlines = useMemo(() => upcomingDeadlines(new Date(), count), [count])

  return (
    <ol className={cn('divide-y', light ? 'divide-white/10' : 'divide-stone-200')}>
      {deadlines.map((d) => {
        const days = daysUntil(d.date)
        return (
          <li key={`${d.title}-${d.date.toISOString()}`} className="flex gap-4 py-4">
            <div
              className={cn(
                'flex w-14 shrink-0 flex-col items-center justify-center rounded-xl py-2 text-center',
                light ? 'bg-white/5 ring-1 ring-white/10' : 'bg-gold-50 ring-1 ring-gold/20'
              )}
            >
              <span className={cn('text-[11px] font-semibold uppercase', light ? 'text-gold-300' : 'text-gold-600')}>
                {d.date.toLocaleDateString('en-GB', { month: 'short' })}
              </span>
              <span className={cn('tabular font-serif text-2xl font-semibold leading-none', light ? 'text-white' : 'text-ink')}>
                {d.date.getDate()}
              </span>
            </div>
            <div className="min-w-0">
              <p className={cn('font-semibold', light ? 'text-white' : 'text-ink')}>{d.title}</p>
              <p className={cn('mt-0.5 text-sm leading-relaxed', light ? 'text-slate-400' : 'text-slate-600')}>{d.detail}</p>
              <p className={cn('mt-1 text-xs font-medium', light ? 'text-slate-500' : 'text-slate-500')}>
                {d.who} ·{' '}
                {days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `in ${days} days`}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
