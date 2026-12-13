/**
 * UK tax helpers for the free calculators on /tools.
 * Rates are for the 2026/27 tax year in England, Wales and Northern Ireland.
 * Update TAX_YEAR and the constants below each April.
 */

export const TAX_YEAR = '2026/27'

export const VAT_RATES = [
  { label: 'Standard (20%)', value: 20 },
  { label: 'Reduced (5%)', value: 5 },
] as const

const PERSONAL_ALLOWANCE = 12_570
const ALLOWANCE_TAPER_START = 100_000
const BASIC_RATE_LIMIT = 37_700 // taxable income taxed at 20%
const ADDITIONAL_RATE_THRESHOLD = 125_140
const NI_PRIMARY_THRESHOLD = 12_570
const NI_UPPER_EARNINGS_LIMIT = 50_270

const round2 = (n: number) => Math.round(n * 100) / 100

export interface VatResult {
  net: number
  vat: number
  gross: number
}

/** Add VAT to a net amount, or take it out of a gross amount. */
export function calculateVat(amount: number, ratePercent: number, mode: 'add' | 'remove'): VatResult {
  const rate = ratePercent / 100
  if (!Number.isFinite(amount) || amount < 0) return { net: 0, vat: 0, gross: 0 }
  if (mode === 'add') {
    const vat = round2(amount * rate)
    return { net: round2(amount), vat, gross: round2(amount + vat) }
  }
  const net = round2(amount / (1 + rate))
  return { net, vat: round2(amount - net), gross: round2(amount) }
}

export function personalAllowance(adjustedIncome: number) {
  if (adjustedIncome <= ALLOWANCE_TAPER_START) return PERSONAL_ALLOWANCE
  const reduction = Math.floor((adjustedIncome - ALLOWANCE_TAPER_START) / 2)
  return Math.max(0, PERSONAL_ALLOWANCE - reduction)
}

export function incomeTax(taxableIncome: number) {
  const income = Math.max(0, taxableIncome)
  const allowance = personalAllowance(income)
  const taxable = Math.max(0, income - allowance)

  const basic = Math.min(taxable, BASIC_RATE_LIMIT)
  // The higher band runs up to £125,140 of total income
  const higherLimit = Math.max(0, ADDITIONAL_RATE_THRESHOLD - allowance - BASIC_RATE_LIMIT)
  const higher = Math.min(Math.max(0, taxable - BASIC_RATE_LIMIT), higherLimit)
  const additional = Math.max(0, taxable - BASIC_RATE_LIMIT - higherLimit)

  return {
    allowance,
    basic: round2(basic * 0.2),
    higher: round2(higher * 0.4),
    additional: round2(additional * 0.45),
    total: round2(basic * 0.2 + higher * 0.4 + additional * 0.45),
  }
}

/** Employee Class 1 National Insurance, worked out on an annual basis */
export function employeeNi(gross: number) {
  const main = Math.max(0, Math.min(gross, NI_UPPER_EARNINGS_LIMIT) - NI_PRIMARY_THRESHOLD)
  const upper = Math.max(0, gross - NI_UPPER_EARNINGS_LIMIT)
  return round2(main * 0.08 + upper * 0.02)
}

export interface TakeHomeResult {
  gross: number
  pension: number
  tax: number
  ni: number
  net: number
  allowance: number
}

/**
 * Tax code used by the take-home calculator.
 * - standard: 1257L, the usual code with the Personal Allowance and all tax bands
 * - BR: basic rate, every pound taxed at 20% with no allowance (common for a second job)
 */
export type TaxCode = 'standard' | 'BR'

/**
 * Annual take-home pay for an employee.
 * Pension contributions are treated as a net pay arrangement (taken before tax, not before NI).
 */
export function takeHomePay(gross: number, pensionPercent = 0, taxCode: TaxCode = 'standard'): TakeHomeResult {
  const salary = Math.max(0, Number.isFinite(gross) ? gross : 0)
  const pension = round2(salary * (Math.min(Math.max(pensionPercent, 0), 100) / 100))
  const tax =
    taxCode === 'BR'
      ? { total: round2(Math.max(0, salary - pension) * 0.2), allowance: 0 }
      : incomeTax(salary - pension)
  const ni = employeeNi(salary)
  return {
    gross: round2(salary),
    pension,
    tax: tax.total,
    ni,
    net: round2(salary - pension - tax.total - ni),
    allowance: tax.allowance,
  }
}

export type PayBasis = 'year' | 'month' | 'week' | 'hour'

/** Turn a yearly, monthly, weekly or hourly pay figure into an annual salary */
export function annualise(amount: number, basis: PayBasis, hoursPerWeek = 37.5) {
  const n = Math.max(0, Number.isFinite(amount) ? amount : 0)
  if (basis === 'month') return round2(n * 12)
  if (basis === 'week') return round2(n * 52)
  if (basis === 'hour') return round2(n * Math.max(0, hoursPerWeek) * 52)
  return round2(n)
}

export const money = (n: number, digits = 2) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: digits, maximumFractionDigits: digits })

// ---------------------------------------------------------------------------
// Key dates

export interface Deadline {
  date: Date
  title: string
  detail: string
  who: 'Self Assessment' | 'Employers' | 'MTD Income Tax' | 'Everyone'
}

const taxYear = (startYear: number) => `${startYear}/${String((startYear + 1) % 100).padStart(2, '0')}`

function deadlinesForYear(y: number): Deadline[] {
  return [
    {
      date: new Date(y, 0, 31),
      title: 'Self Assessment online filing and payment',
      detail: `Online return for ${taxYear(y - 2)} due, plus the balancing payment and the first payment on account for ${taxYear(y - 1)}.`,
      who: 'Self Assessment',
    },
    {
      date: new Date(y, 1, 7),
      title: 'MTD quarterly update (Oct–Jan)',
      detail: 'Quarterly update for the period to 5 January, for those using Making Tax Digital for Income Tax.',
      who: 'MTD Income Tax',
    },
    {
      date: new Date(y, 3, 5),
      title: 'End of the tax year',
      detail: `The ${taxYear(y - 1)} tax year ends. Last day to use this year's ISA and pension allowances.`,
      who: 'Everyone',
    },
    {
      date: new Date(y, 4, 7),
      title: 'MTD quarterly update (Jan–Apr)',
      detail: 'Quarterly update for the period to 5 April, for those using Making Tax Digital for Income Tax.',
      who: 'MTD Income Tax',
    },
    {
      date: new Date(y, 4, 31),
      title: 'P60s to employees',
      detail: `Give every employee on your payroll at 5 April their P60 for ${taxYear(y - 1)}.`,
      who: 'Employers',
    },
    {
      date: new Date(y, 6, 6),
      title: 'P11D and P11D(b) deadline',
      detail: `Report employee benefits and expenses for ${taxYear(y - 1)} to HMRC.`,
      who: 'Employers',
    },
    {
      date: new Date(y, 6, 31),
      title: 'Second payment on account',
      detail: `Second Self Assessment payment on account for ${taxYear(y - 1)} due.`,
      who: 'Self Assessment',
    },
    {
      date: new Date(y, 7, 7),
      title: 'MTD quarterly update (Apr–Jul)',
      detail: 'Quarterly update for the period to 5 July, for those using Making Tax Digital for Income Tax.',
      who: 'MTD Income Tax',
    },
    {
      date: new Date(y, 9, 5),
      title: 'Register for Self Assessment',
      detail: `Deadline to tell HMRC you need to file a return for ${taxYear(y - 1)} if you haven't before.`,
      who: 'Self Assessment',
    },
    {
      date: new Date(y, 9, 31),
      title: 'Paper Self Assessment deadline',
      detail: `Paper tax returns for ${taxYear(y - 1)} must reach HMRC.`,
      who: 'Self Assessment',
    },
    {
      date: new Date(y, 10, 7),
      title: 'MTD quarterly update (Jul–Oct)',
      detail: 'Quarterly update for the period to 5 October, for those using Making Tax Digital for Income Tax.',
      who: 'MTD Income Tax',
    },
  ]
}

/** The next PAYE/NIC payment date (22nd of each month, for electronic payments) */
function nextPayeDate(from: Date): Deadline {
  const candidate = new Date(from.getFullYear(), from.getMonth(), 22)
  const date = candidate >= from ? candidate : new Date(from.getFullYear(), from.getMonth() + 1, 22)
  return {
    date,
    title: 'PAYE and National Insurance payment',
    detail: "Electronic payment of last tax month's PAYE and NICs to HMRC (due on the 22nd every month).",
    who: 'Employers',
  }
}

export function upcomingDeadlines(today = new Date(), count = 6): Deadline[] {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const all = [
    ...deadlinesForYear(start.getFullYear()),
    ...deadlinesForYear(start.getFullYear() + 1),
    nextPayeDate(start),
  ]
  return all
    .filter((d) => d.date >= start)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, count)
}

export function daysUntil(date: Date, today = new Date()) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.round((date.getTime() - start.getTime()) / 86_400_000)
}
