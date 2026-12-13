import { useMemo, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Minus, Plus } from 'lucide-react'
import { cn } from '@/utils/cn'
import {
  businessTypes,
  estimateQuote,
  turnoverBands,
  type BusinessTypeId,
  type QuoteInput,
  type TurnoverId,
} from '@/config/pricing'
import { site } from '@/config/site'
import { submitEnquiry, type FormStatus } from '@/lib/submitForm'
import { Button } from '@/components/ui/Button'

interface QuoteEstimatorProps {
  initialType?: BusinessTypeId
}

function Choice({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'rounded-lg border px-4 py-3 text-left text-[15px] font-medium transition',
        selected ? 'border-gold bg-gold-50 text-ink ring-1 ring-gold' : 'border-stone-200 bg-white text-slate-700 hover:border-stone-300'
      )}
    >
      {children}
    </button>
  )
}

function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  hint: string
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition',
        checked ? 'border-gold bg-gold-50' : 'border-stone-200 bg-white hover:border-stone-300'
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 accent-[#c4841e]"
      />
      <span>
        <span className="block font-medium text-ink">{label}</span>
        <span className="block text-sm text-slate-500">{hint}</span>
      </span>
    </label>
  )
}

function Stepper({ value, onChange, label, max }: { value: number; onChange: (v: number) => void; label: string; max: number }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4">
      <span className="font-medium text-ink">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-stone-200 hover:bg-stone-50 disabled:opacity-40"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value === 0}
          aria-label={`Fewer: ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="tabular w-8 text-center font-semibold" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-stone-200 hover:bg-stone-50 disabled:opacity-40"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`More: ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export function QuoteEstimator({ initialType = 'limited-company' }: QuoteEstimatorProps) {
  const [input, setInput] = useState<QuoteInput>({
    businessType: initialType,
    turnover: 'under-90k',
    bookkeeping: false,
    vat: false,
    employees: 0,
    managementAccounts: false,
    extraDirectors: 0,
  })
  const [contact, setContact] = useState({ name: '', email: '', phone: '', notes: '' })
  const [status, setStatus] = useState<FormStatus>('idle')

  const quote = useMemo(() => estimateQuote(input), [input])
  const set = <K extends keyof QuoteInput>(key: K, value: QuoteInput[K]) => setInput((prev) => ({ ...prev, [key]: value }))

  const typeLabel = businessTypes.find((b) => b.id === input.businessType)?.label ?? ''
  const turnoverLabel = turnoverBands.find((t) => t.id === input.turnover)?.label ?? ''

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      await submitEnquiry(`Quote request: ${typeLabel} – ${contact.name}`, {
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        businessType: typeLabel,
        turnover: turnoverLabel,
        bookkeeping: input.bookkeeping ? 'Yes' : 'No',
        vatReturns: input.vat ? 'Yes' : 'No',
        employees: input.employees,
        managementAccounts: input.managementAccounts ? 'Yes' : 'No',
        extraDirectors: input.extraDirectors,
        estimate: quote.monthly === null ? 'Tailored quote (turnover over £1m)' : `from £${quote.monthly} per month`,
        breakdown: quote.lines.map((l) => `${l.label}: £${l.monthly}`).join('; '),
        notes: contact.notes,
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      {/* Questions */}
      <div className="space-y-8">
        <fieldset>
          <legend className="mb-3 font-semibold text-ink">1. What kind of business are you?</legend>
          <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
            {businessTypes.map((b) => (
              <Choice key={b.id} selected={input.businessType === b.id} onClick={() => set('businessType', b.id)}>
                {b.label}
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 font-semibold text-ink">2. What is your annual turnover?</legend>
          <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
            {turnoverBands.map((t) => (
              <Choice key={t.id} selected={input.turnover === t.id} onClick={() => set('turnover', t.id as TurnoverId)}>
                {t.label}
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 font-semibold text-ink">3. What else do you need?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            <Toggle
              checked={input.bookkeeping}
              onChange={(v) => set('bookkeeping', v)}
              label="Bookkeeping"
              hint="We keep your books up to date every month"
            />
            <Toggle
              checked={input.vat}
              onChange={(v) => set('vat', v)}
              label="VAT returns"
              hint="Quarterly MTD VAT returns filed for you"
            />
            <Toggle
              checked={input.managementAccounts}
              onChange={(v) => set('managementAccounts', v)}
              label="Management accounts"
              hint="Quarterly profit, cash flow and KPI reports"
            />
          </div>
          <div className="mt-2 grid gap-2">
            <Stepper label="Employees on payroll" value={input.employees} onChange={(v) => set('employees', v)} max={250} />
            {input.businessType === 'limited-company' && (
              <Stepper
                label="Extra directors needing a tax return"
                value={input.extraDirectors}
                onChange={(v) => set('extraDirectors', v)}
                max={10}
              />
            )}
          </div>
        </fieldset>

        {/* Phones and tablets: keep the running total in view while answering */}
        <div className="sticky bottom-3 z-10 flex items-center justify-between gap-4 rounded-xl bg-ink px-5 py-3.5 text-white shadow-lift lg:hidden">
          <span className="text-sm text-slate-300">Estimated fee</span>
          <span className="tabular font-serif text-xl font-semibold" aria-hidden>
            {quote.monthly === null ? 'Tailored quote' : `from £${quote.monthly}/mo`}
          </span>
        </div>
      </div>

      {/* Summary and request */}
      <div className="lg:sticky lg:top-24 lg:h-fit">
        <div className="overflow-hidden rounded-2xl border border-ink bg-ink text-white shadow-lift">
          <div className="p-7">
            <p className="text-sm font-medium text-slate-300">Your estimated fee</p>
            {quote.monthly === null ? (
              <p className="mt-2 font-serif text-3xl font-semibold text-white">Tailored quote</p>
            ) : (
              <p className="mt-1 flex items-baseline gap-1.5" aria-live="polite">
                <span className="text-slate-300">from</span>
                <span className="tabular font-serif text-5xl font-semibold text-white">£{quote.monthly}</span>
                <span className="text-slate-300">/ month</span>
              </p>
            )}
            {quote.monthly === null ? (
              <p className="mt-3 text-sm text-slate-300">
                For businesses turning over more than £1 million we agree a fee after a short call about your needs.
              </p>
            ) : (
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
                {quote.lines.map((l) => (
                  <li key={l.label} className="flex justify-between gap-4">
                    <span className="text-slate-300">{l.label}</span>
                    <span className="tabular font-medium text-white">£{l.monthly}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              An estimate only. We confirm your fixed fee in writing after a free consultation.
            </p>
          </div>

          <div className="bg-white p-7 text-ink">
            {status === 'success' ? (
              <div className="py-4 text-center" role="status">
                <CheckCircle2 className="mx-auto h-10 w-10 text-gold-600" aria-hidden />
                <p className="mt-3 font-serif text-xl font-semibold">Quote request sent</p>
                <p className="mt-1 text-sm text-slate-600">
                  Thank you, {contact.name.split(' ')[0]}. We'll be in touch {site.responseTime}.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3">
                <p className="font-semibold">Get this quote confirmed</p>
                <div>
                  <label htmlFor="q-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="q-name"
                    className="field"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    disabled={status === 'submitting'}
                  />
                </div>
                <div>
                  <label htmlFor="q-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    className="field"
                    placeholder="Email"
                    autoComplete="email"
                    required
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    disabled={status === 'submitting'}
                  />
                </div>
                <div>
                  <label htmlFor="q-phone" className="sr-only">
                    Phone (optional)
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    className="field"
                    placeholder="Phone (optional)"
                    autoComplete="tel"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    disabled={status === 'submitting'}
                  />
                </div>
                <div>
                  <label htmlFor="q-notes" className="sr-only">
                    Anything else we should know? (optional)
                  </label>
                  <textarea
                    id="q-notes"
                    rows={2}
                    className="field resize-y"
                    placeholder="Anything else we should know? (optional)"
                    value={contact.notes}
                    onChange={(e) => setContact({ ...contact, notes: e.target.value })}
                    disabled={status === 'submitting'}
                  />
                </div>
                {status === 'error' && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
                    Sorry, that didn't send. Please try again or call us on {site.phone}.
                  </p>
                )}
                <Button type="submit" className="w-full" disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    'Request my quote'
                  )}
                </Button>
                <p className="text-center text-xs text-slate-500">No obligation. We never share your details.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
