import { useEffect, useState } from 'react'
import { site } from '@/config/site'

/** Whether the office is open right now, by UK (Europe/London) time. */
export function isOfficeOpen(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekday)
  const { days, open, close } = site.openingHours
  return (days as readonly number[]).includes(day) && hour >= open && hour < close
}

export function useOfficeOpen() {
  const [open, setOpen] = useState(() => isOfficeOpen())
  useEffect(() => {
    const id = window.setInterval(() => setOpen(isOfficeOpen()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  return open
}
