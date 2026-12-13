/**
 * Fees shown on /pricing and used by the instant quote estimator.
 * All figures are "from" prices per month and are confirmed in each
 * client's engagement letter. Edit them here to change the whole site.
 */

export interface Package {
  id: string
  name: string
  forWho: string
  monthlyFrom: number
  featured?: boolean
  features: string[]
}

export const packages: Package[] = [
  {
    id: 'sole-trader',
    name: 'Sole Trader & Landlord',
    forWho: 'Self-employed, freelancers and property landlords',
    monthlyFrom: 100,
    features: [
      'Annual Self Assessment tax return',
      'Business or rental income accounts',
      'Making Tax Digital quarterly updates',
      'Allowable expenses review',
      'HMRC letters handled for you',
      'Unlimited phone and email support',
    ],
  },
  {
    id: 'limited-company',
    name: 'Limited Company',
    forWho: 'Contractors and small limited companies',
    monthlyFrom: 100,
    featured: true,
    features: [
      'Year-end statutory accounts',
      'Corporation Tax return (CT600)',
      "Director's Self Assessment return",
      'Confirmation statement filing',
      'Director payroll and dividend paperwork',
      'Salary and dividend tax planning',
      'Unlimited phone and email support',
    ],
  },
  {
    id: 'growing-business',
    name: 'Growing Business',
    forWho: 'VAT-registered companies with staff',
    monthlyFrom: 225,
    features: [
      'Everything in Limited Company',
      'Monthly bookkeeping in Xero or QuickBooks',
      'Quarterly MTD VAT returns',
      'Payroll for up to 5 employees',
      'Quarterly management accounts',
      'Quarterly review meeting',
    ],
  },
]

export const addOns = [
  { name: 'One-off Self Assessment tax return', price: 'from £175' },
  { name: 'VAT returns (MTD)', price: 'from £50 per quarter' },
  { name: 'Payroll', price: 'from £6 per employee per month' },
  { name: 'Monthly bookkeeping', price: 'from £60 per month' },
  { name: 'Management accounts', price: 'from £85 per month' },
  { name: 'Company formation', price: 'from £99 one-off' },
  { name: 'Registered office address', price: 'from £15 per month' },
  { name: 'HMRC enquiry support', price: 'quoted per case' },
]

// ---------------------------------------------------------------------------
// Instant quote estimator

export const businessTypes = [
  { id: 'sole-trader', label: 'Sole trader / freelancer', base: 100 },
  { id: 'landlord', label: 'Landlord', base: 100 },
  { id: 'partnership', label: 'Partnership', base: 100 },
  { id: 'limited-company', label: 'Limited company', base: 100 },
] as const

export const turnoverBands = [
  { id: 'under-90k', label: 'Under £90,000', uplift: 0 },
  { id: '90k-250k', label: '£90,000 – £250,000', uplift: 30 },
  { id: '250k-500k', label: '£250,000 – £500,000', uplift: 70 },
  { id: '500k-1m', label: '£500,000 – £1 million', uplift: 140 },
  { id: 'over-1m', label: 'Over £1 million', uplift: null },
] as const

export type BusinessTypeId = (typeof businessTypes)[number]['id']
export type TurnoverId = (typeof turnoverBands)[number]['id']

export interface QuoteInput {
  businessType: BusinessTypeId
  turnover: TurnoverId
  bookkeeping: boolean
  vat: boolean
  employees: number
  managementAccounts: boolean
  extraDirectors: number
}

export interface QuoteLine {
  label: string
  monthly: number
}

export interface QuoteResult {
  /** null when the business is large enough that we quote after a call */
  monthly: number | null
  lines: QuoteLine[]
}

const BOOKKEEPING_BY_TURNOVER: Record<TurnoverId, number> = {
  'under-90k': 60,
  '90k-250k': 90,
  '250k-500k': 140,
  '500k-1m': 200,
  'over-1m': 0,
}

export function estimateQuote(input: QuoteInput): QuoteResult {
  const type = businessTypes.find((b) => b.id === input.businessType) ?? businessTypes[0]
  const band = turnoverBands.find((t) => t.id === input.turnover) ?? turnoverBands[0]
  if (band.uplift === null) return { monthly: null, lines: [] }

  const lines: QuoteLine[] = [{ label: `${type.label} accounts and tax`, monthly: type.base + band.uplift }]
  if (input.bookkeeping) lines.push({ label: 'Monthly bookkeeping', monthly: BOOKKEEPING_BY_TURNOVER[band.id] })
  if (input.vat) lines.push({ label: 'Quarterly VAT returns', monthly: 17 })
  if (input.employees > 0) {
    const staff = Math.min(Math.floor(input.employees), 250)
    lines.push({ label: `Payroll for ${staff} employee${staff === 1 ? '' : 's'}`, monthly: Math.max(20, staff * 6) })
  }
  if (input.managementAccounts) lines.push({ label: 'Management accounts', monthly: 85 })
  if (input.businessType === 'limited-company' && input.extraDirectors > 0) {
    const n = Math.min(Math.floor(input.extraDirectors), 10)
    lines.push({ label: `Self Assessment for ${n} more director${n === 1 ? '' : 's'}`, monthly: n * 15 })
  }

  return { monthly: lines.reduce((sum, l) => sum + l.monthly, 0), lines }
}
