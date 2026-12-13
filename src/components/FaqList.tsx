import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { FaqItem } from '@/data/faqs'

interface FaqListProps {
  items: FaqItem[]
  /** Index of the item open by default (-1 for none) */
  defaultOpen?: number
  className?: string
}

export function FaqList({ items, defaultOpen = -1, className }: FaqListProps) {
  const [open, setOpen] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div className={cn('divide-y divide-stone-200 border-y border-stone-200', className)}>
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={item.question}>
            <h3 className="font-sans text-base">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-semibold text-ink hover:text-gold-600"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {item.question}
                <Plus
                  className={cn('h-5 w-5 shrink-0 text-gold-600 transition-transform', isOpen && 'rotate-45')}
                  aria-hidden
                />
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen} className="pb-5 pr-10 leading-relaxed text-slate-600">
              {item.answer}
            </div>
          </div>
        )
      })}
    </div>
  )
}
