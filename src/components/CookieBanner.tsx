import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

const STORAGE_KEY = 'cookie_consent'

type ConsentValue = 'all' | 'essential' | 'reject'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const choose = (value: ConsentValue) => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Storage unavailable (private mode); just hide the banner for this visit
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl animate-fade-up rounded-2xl border border-stone-200 bg-white p-5 shadow-lift sm:inset-x-6"
    >
      <p className="text-sm leading-relaxed text-slate-700">
        We use essential cookies to run this site and, with your permission, cookies that help us understand how it is
        used. Read our{' '}
        <Link to="/cookies" className="font-medium text-gold-600 underline underline-offset-2">
          cookie policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => choose('all')}>
          Accept all
        </Button>
        <Button size="sm" variant="outline" onClick={() => choose('essential')}>
          Essential only
        </Button>
        <Button size="sm" variant="ghost" onClick={() => choose('reject')}>
          Reject
        </Button>
      </div>
    </div>
  )
}
