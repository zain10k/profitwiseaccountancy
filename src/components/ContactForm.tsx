import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, CheckCircle2, Loader2, MessageSquare } from 'lucide-react'
import { cn } from '@/utils/cn'
import { allServices } from '@/data/services'
import { site } from '@/config/site'
import { submitEnquiry, type FormStatus } from '@/lib/submitForm'
import { Button } from '@/components/ui/Button'

export type EnquiryType = 'message' | 'consultation'

const meetingTypes = ['Video call', 'Phone call', 'At our Barking office'] as const
const timeSlots = ['Morning (9am – 12pm)', 'Afternoon (12pm – 3pm)', 'Late afternoon (3pm – 6pm)'] as const

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  contactMethod: 'Email',
  message: '',
  meetingType: meetingTypes[0] as string,
  date: '',
  time: timeSlots[0] as string,
}

function toInputDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function isWeekend(value: string) {
  if (!value) return false
  const day = new Date(`${value}T12:00:00`).getDay()
  return day === 0 || day === 6
}

export function ContactForm({ initialType = 'message' }: { initialType?: EnquiryType }) {
  const [type, setType] = useState<EnquiryType>(initialType)
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<FormStatus>('idle')

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const weekendChosen = type === 'consultation' && isWeekend(form.date)
  const busy = status === 'submitting'
  const successRef = useRef<HTMLDivElement>(null)

  // The confirmation is shorter than the form, so bring it into view
  useEffect(() => {
    if (status === 'success') successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [status])

  const update = (field: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (weekendChosen) return
    setStatus('submitting')
    const serviceTitle = allServices.find((s) => s.id === form.service)?.title ?? 'Not specified'
    try {
      if (type === 'consultation') {
        await submitEnquiry(`Consultation request – ${form.name}`, {
          enquiryType: 'Free consultation',
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          service: serviceTitle,
          meetingType: form.meetingType,
          preferredDate: form.date
            ? new Date(`${form.date}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
            : 'Any',
          preferredTime: form.time,
          message: form.message,
        })
      } else {
        await submitEnquiry(`Website enquiry – ${form.name}`, {
          enquiryType: 'General enquiry',
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          service: serviceTitle,
          preferredContact: form.contactMethod,
          message: form.message,
        })
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div ref={successRef} className="card p-8 text-center sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-gold-600" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">
          {type === 'consultation' ? 'Consultation requested' : 'Message sent'}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          Thank you, {form.name.split(' ')[0]}.{' '}
          {type === 'consultation'
            ? `We'll contact you ${site.responseTime} to confirm a time.`
            : `We'll reply ${site.responseTime}.`}{' '}
          If it's urgent, call us on{' '}
          <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-2">
            {site.phone}
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setForm(emptyForm)
            setStatus('idle')
          }}
        >
          Send another enquiry
        </Button>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-2 border-b border-stone-200" role="tablist" aria-label="Enquiry type">
        {(
          [
            ['message', 'Send a message', MessageSquare],
            ['consultation', 'Book a free consultation', CalendarCheck],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={type === id}
            onClick={() => setType(id)}
            className={cn(
              'flex items-center justify-center gap-2 px-3 py-4 text-sm font-semibold transition sm:text-[15px]',
              type === id ? 'bg-white text-ink shadow-[inset_0_-2px_0_#c4841e]' : 'bg-stone-50 text-slate-500 hover:text-ink'
            )}
          >
            <Icon className="hidden h-4 w-4 sm:block" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <p className="text-sm text-slate-600 sm:col-span-2">
          {type === 'consultation'
            ? 'Choose how and when you would like to meet. We will confirm the exact time with you.'
            : `Tell us how we can help and we'll reply ${site.responseTime}.`}
        </p>

        <div>
          <label htmlFor="cf-name" className="field-label">
            Full name <span className="text-gold-600">*</span>
          </label>
          <input id="cf-name" className="field" autoComplete="name" required value={form.name} onChange={update('name')} disabled={busy} />
        </div>
        <div>
          <label htmlFor="cf-company" className="field-label">
            Business name <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input id="cf-company" className="field" autoComplete="organization" value={form.company} onChange={update('company')} disabled={busy} />
        </div>
        <div>
          <label htmlFor="cf-email" className="field-label">
            Email <span className="text-gold-600">*</span>
          </label>
          <input id="cf-email" type="email" className="field" autoComplete="email" required value={form.email} onChange={update('email')} disabled={busy} />
        </div>
        <div>
          <label htmlFor="cf-phone" className="field-label">
            Phone{' '}
            {type === 'consultation' ? (
              <span className="text-gold-600">*</span>
            ) : (
              <span className="font-normal text-slate-400">(optional)</span>
            )}
          </label>
          <input
            id="cf-phone"
            type="tel"
            className="field"
            autoComplete="tel"
            required={type === 'consultation'}
            value={form.phone}
            onChange={update('phone')}
            disabled={busy}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-service" className="field-label">
            What do you need help with?
          </label>
          <select id="cf-service" className="field" value={form.service} onChange={update('service')} disabled={busy}>
            <option value="">Not sure yet</option>
            {allServices.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {type === 'consultation' ? (
          <>
            <fieldset className="sm:col-span-2">
              <legend className="field-label">How would you like to meet?</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {meetingTypes.map((m) => (
                  <label
                    key={m}
                    className={cn(
                      'flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-3 text-sm font-medium transition',
                      form.meetingType === m ? 'border-gold bg-gold-50 text-ink ring-1 ring-gold' : 'border-stone-200 text-slate-700 hover:border-stone-300'
                    )}
                  >
                    <input
                      type="radio"
                      name="meetingType"
                      value={m}
                      checked={form.meetingType === m}
                      onChange={update('meetingType')}
                      className="accent-[#c4841e]"
                      disabled={busy}
                    />
                    {m}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="cf-date" className="field-label">
                Preferred date
              </label>
              <input
                id="cf-date"
                type="date"
                className="field"
                min={toInputDate(tomorrow)}
                value={form.date}
                onChange={update('date')}
                aria-describedby="cf-date-hint"
                aria-invalid={weekendChosen}
                disabled={busy}
              />
              <p id="cf-date-hint" className={cn('mt-1.5 text-xs', weekendChosen ? 'font-medium text-red-600' : 'text-slate-500')}>
                {weekendChosen ? 'We are closed at weekends. Please choose a weekday.' : `${site.hoursShort}`}
              </p>
            </div>
            <div>
              <label htmlFor="cf-time" className="field-label">
                Preferred time
              </label>
              <select id="cf-time" className="field" value={form.time} onChange={update('time')} disabled={busy}>
                {timeSlots.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <fieldset className="sm:col-span-2">
            <legend className="field-label">How should we contact you?</legend>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {['Email', 'Phone', 'Either'].map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-2 text-[15px] text-slate-700">
                  <input
                    type="radio"
                    name="contactMethod"
                    value={m}
                    checked={form.contactMethod === m}
                    onChange={update('contactMethod')}
                    className="accent-[#c4841e]"
                    disabled={busy}
                  />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="field-label">
            {type === 'consultation' ? 'Anything you would like to discuss?' : 'Your message'}{' '}
            {type === 'message' ? (
              <span className="text-gold-600">*</span>
            ) : (
              <span className="font-normal text-slate-400">(optional)</span>
            )}
          </label>
          <textarea
            id="cf-message"
            rows={5}
            className="field resize-y"
            required={type === 'message'}
            value={form.message}
            onChange={update('message')}
            disabled={busy}
          />
        </div>

        {status === 'error' && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2" role="alert">
            Sorry, your enquiry didn't send. Please try again, or call us on {site.phone}.
          </p>
        )}

        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            By sending this form you agree to us contacting you about your enquiry. See our{' '}
            <Link to="/privacy" className="underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
          <Button type="submit" size="lg" disabled={busy || weekendChosen} className="shrink-0">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending…
              </>
            ) : type === 'consultation' ? (
              'Request consultation'
            ) : (
              'Send message'
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
