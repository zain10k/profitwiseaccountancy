import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { DeadlineList } from '@/components/DeadlineList'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import {
  TAX_YEAR,
  VAT_RATES,
  annualise,
  calculateVat,
  money,
  takeHomePay,
  type PayBasis,
  type TaxCode,
} from '@/lib/tax'
import { usePageMeta } from '@/hooks/usePageMeta'

function parseAmount(value: string) {
  const n = Number(value.replace(/[£,\s]/g, ''))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { label: string; value: T }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-1">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'rounded-md px-3.5 py-1.5 text-sm font-medium transition',
            value === o.value ? 'bg-white text-ink shadow-sm ring-1 ring-stone-200' : 'text-slate-600 hover:text-ink'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function ResultRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={cn('flex justify-between gap-4 py-2.5', strong && 'border-t border-stone-200 pt-3.5')}>
      <dt className={strong ? 'font-semibold text-ink' : 'text-slate-600'}>{label}</dt>
      <dd className={cn('tabular', strong ? 'font-serif text-2xl font-semibold text-ink' : 'font-medium text-ink')}>
        {value}
      </dd>
    </div>
  )
}

function VatCalculator() {
  const [amount, setAmount] = useState('1000')
  const [rate, setRate] = useState<number>(20)
  const [mode, setMode] = useState<'add' | 'remove'>('add')
  const result = calculateVat(parseAmount(amount), rate, mode)

  return (
    <div className="card p-6 sm:p-8">
      <h3 className="text-2xl font-semibold">VAT calculator</h3>
      <p className="mt-1 text-slate-600">Add VAT to a price, or work out the VAT inside a total.</p>
      <div className="mt-6 space-y-5">
        <Segmented
          label="Calculation"
          value={mode}
          onChange={setMode}
          options={[
            { label: 'Add VAT', value: 'add' },
            { label: 'Remove VAT', value: 'remove' },
          ]}
        />
        <div>
          <label htmlFor="vat-amount" className="field-label">
            {mode === 'add' ? 'Amount before VAT' : 'Amount including VAT'}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">£</span>
            <input
              id="vat-amount"
              inputMode="decimal"
              className="field tabular pl-8"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>
        <Segmented
          label="VAT rate"
          value={rate}
          onChange={setRate}
          options={VAT_RATES.map((r) => ({ label: r.label, value: r.value as number }))}
        />
      </div>
      <dl className="mt-6 rounded-xl bg-stone-50 px-5 py-2">
        <ResultRow label="Net amount" value={money(result.net)} />
        <ResultRow label={`VAT at ${rate}%`} value={money(result.vat)} />
        <ResultRow label="Gross amount" value={money(result.gross)} strong />
      </dl>
    </div>
  )
}

const payLabels: Record<PayBasis, string> = {
  year: 'Annual salary',
  month: 'Monthly salary',
  week: 'Weekly pay',
  hour: 'Hourly rate',
}

type ShowPer = 'year' | 'month' | 'week' | 'hour'

function TakeHomeCalculator() {
  const [basis, setBasis] = useState<PayBasis>('year')
  const [pay, setPay] = useState('35000')
  const [hours, setHours] = useState('37.5')
  const [pension, setPension] = useState('5')
  const [taxCode, setTaxCode] = useState<TaxCode>('standard')
  const [period, setPeriod] = useState<ShowPer>('month')

  const hoursPerWeek = parseAmount(hours)
  const annual = annualise(parseAmount(pay), basis, hoursPerWeek)
  const result = useMemo(() => takeHomePay(annual, parseAmount(pension), taxCode), [annual, pension, taxCode])

  // Showing "per hour" only makes sense when we know the hours worked
  const showPer: ShowPer = period === 'hour' && basis !== 'hour' ? 'month' : period
  const divisor = { year: 1, month: 12, week: 52, hour: Math.max(hoursPerWeek, 0.01) * 52 }[showPer]

  // Switching between yearly, monthly and hourly keeps the same pay, just shown in the new unit
  const changeBasis = (next: PayBasis) => {
    if (next === basis) return
    const perUnit = {
      year: annual,
      month: annual / 12,
      week: annual / 52,
      hour: annual / (Math.max(hoursPerWeek, 0.01) * 52),
    }[next]
    setPay(String(next === 'year' || next === 'month' ? Math.round(perUnit) : Math.round(perUnit * 100) / 100))
    setBasis(next)
    if (next === 'hour' || next === 'week') setPeriod(next)
    else if (period === 'hour') setPeriod('month')
  }

  return (
    <div className="card p-6 sm:p-8">
      <h3 className="text-2xl font-semibold">Take-home pay calculator</h3>
      <p className="mt-1 text-slate-600">
        Income Tax and National Insurance for an employee, {TAX_YEAR} tax year.
      </p>
      <div className="mt-6 space-y-2">
        <p className="field-label">I'm paid</p>
        <Segmented
          label="I'm paid"
          value={basis}
          onChange={changeBasis}
          options={[
            { label: 'Yearly', value: 'year' },
            { label: 'Monthly', value: 'month' },
            { label: 'Weekly', value: 'week' },
            { label: 'Hourly', value: 'hour' },
          ]}
        />
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="th-salary" className="field-label">
            {payLabels[basis]}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">£</span>
            <input
              id="th-salary"
              inputMode="decimal"
              className="field tabular pl-8"
              value={pay}
              onChange={(e) => setPay(e.target.value)}
            />
          </div>
        </div>
        {basis === 'hour' && (
          <div>
            <label htmlFor="th-hours" className="field-label">
              Hours per week
            </label>
            <input
              id="th-hours"
              inputMode="decimal"
              className="field tabular"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>
        )}
        <div>
          <label htmlFor="th-pension" className="field-label">
            Pension contribution
          </label>
          <div className="relative">
            <input
              id="th-pension"
              inputMode="decimal"
              className="field tabular pr-9"
              value={pension}
              onChange={(e) => setPension(e.target.value)}
            />
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500">%</span>
          </div>
        </div>
      </div>
      <div className="mt-5 space-y-2">
        <p className="field-label">Tax code</p>
        <Segmented
          label="Tax code"
          value={taxCode}
          onChange={setTaxCode}
          options={[
            { label: 'Standard (1257L)', value: 'standard' },
            { label: 'Basic rate (BR)', value: 'BR' },
          ]}
        />
        <p className="text-xs text-slate-500">
          {taxCode === 'BR'
            ? 'BR: all pay taxed at 20% with no tax-free allowance. Usually used for a second job or pension.'
            : 'The usual code: the first £12,570 a year is tax-free, then 20%, 40% and 45% bands apply.'}
        </p>
      </div>
      <div className="mt-5 space-y-2">
        <p className="field-label">Show amounts per</p>
        <Segmented
          label="Show amounts per"
          value={showPer}
          onChange={setPeriod}
          options={[
            { label: 'Year', value: 'year' as ShowPer },
            { label: 'Month', value: 'month' as ShowPer },
            { label: 'Week', value: 'week' as ShowPer },
            ...(basis === 'hour' ? [{ label: 'Hour', value: 'hour' as ShowPer }] : []),
          ]}
        />
      </div>
      <dl className="mt-6 rounded-xl bg-stone-50 px-5 py-2">
        <ResultRow label="Gross pay" value={money(result.gross / divisor)} />
        <ResultRow label="Pension" value={`− ${money(result.pension / divisor)}`} />
        <ResultRow label="Income Tax" value={`− ${money(result.tax / divisor)}`} />
        <ResultRow label="National Insurance" value={`− ${money(result.ni / divisor)}`} />
        <ResultRow label={`Take-home pay per ${showPer}`} value={money(result.net / divisor)} strong />
      </dl>
      {basis !== 'year' && (
        <p className="mt-3 text-sm text-slate-600">
          That's <span className="tabular font-medium text-ink">{money(annual, 0)}</span> a year before tax
          {basis === 'hour' && ` (${hoursPerWeek} hours a week, 52 weeks)`}.
        </p>
      )}
      <p className="mt-4 flex gap-2 text-xs leading-relaxed text-slate-500">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        Estimate for England, Wales and Northern Ireland. Pension is treated as a net pay arrangement. Excludes
        student loans and Scottish rates. Not tax advice.
      </p>
    </div>
  )
}

const rates = [
  ['Personal Allowance', 'Up to £12,570', '0%'],
  ['Basic rate', '£12,571 – £50,270', '20%'],
  ['Higher rate', '£50,271 – £125,140', '40%'],
  ['Additional rate', 'Over £125,140', '45%'],
]

const companyDeadlines = [
  ['Corporation Tax payment', '9 months and 1 day after your accounting period ends'],
  ['Corporation Tax return (CT600)', '12 months after your accounting period ends'],
  ['Accounts to Companies House', '9 months after your financial year end'],
  ['Confirmation statement', 'Within 14 days of your annual review date'],
  ['VAT return and payment', '1 month and 7 days after each VAT period ends'],
]

export function Tools() {
  usePageMeta(
    'Free Tax Calculators & Deadlines',
    `Free VAT and take-home pay calculators for ${TAX_YEAR}, plus the upcoming UK tax deadlines for Self Assessment, payroll and Making Tax Digital.`
  )

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Tax tools' }]}
        eyebrow="Free resources"
        title="Tax calculators and key dates"
        subtitle={`Quick, free tools for UK business owners and employees, updated for the ${TAX_YEAR} tax year.`}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div id="vat" className="scroll-mt-24">
            <VatCalculator />
          </div>
          <div id="take-home" className="scroll-mt-24">
            <TakeHomeCalculator />
          </div>
        </Container>
      </section>

      <section id="deadlines" className="scroll-mt-24 bg-stone-50 py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Tax calendar"
              title="Upcoming tax deadlines"
              intro="The next dates for Self Assessment, employers and Making Tax Digital for Income Tax. This list updates itself."
            />
            <div className="card mt-8 px-6">
              <DeadlineList count={10} />
            </div>
          </div>
          <div className="space-y-8">
            <div className="card p-6">
              <h3 className="text-xl font-semibold">Limited company deadlines</h3>
              <p className="mt-1 text-sm text-slate-600">These depend on your own year end.</p>
              <dl className="mt-4 divide-y divide-stone-200">
                {companyDeadlines.map(([what, when]) => (
                  <div key={what} className="py-3">
                    <dt className="font-medium text-ink">{what}</dt>
                    <dd className="text-sm text-slate-600">{when}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-semibold">Income Tax rates {TAX_YEAR}</h3>
              <p className="mt-1 text-sm text-slate-600">England, Wales and Northern Ireland.</p>
              <table className="mt-4 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 text-slate-500">
                    <th className="py-2 font-medium">Band</th>
                    <th className="py-2 font-medium">Taxable income</th>
                    <th className="py-2 text-right font-medium">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {rates.map(([band, range, rate]) => (
                    <tr key={band}>
                      <td className="py-2.5 font-medium text-ink">{band}</td>
                      <td className="tabular py-2.5 text-slate-600">{range}</td>
                      <td className="tabular py-2.5 text-right font-medium text-ink">{rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-slate-500">
                The Personal Allowance reduces by £1 for every £2 of income over £100,000.
              </p>
            </div>
            <div className="rounded-2xl bg-ink p-6 text-white">
              <p className="font-serif text-xl font-semibold text-white">Let us keep track for you</p>
              <p className="mt-2 text-slate-300">Our clients get reminders well before every deadline, and we file on time.</p>
              <Button to="/pricing#quote" className="mt-5">
                Get a quote <ArrowRight className="h-4 w-4" />
              </Button>
              <Link to="/insights/key-tax-deadlines-small-businesses" className="mt-4 block text-sm font-semibold text-gold-300 hover:text-gold-400">
                Read our guide to key deadlines
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
