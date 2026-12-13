import { describe, it, expect } from 'vitest'
import { estimateQuote, type QuoteInput } from '../pricing'

const base: QuoteInput = {
  businessType: 'limited-company',
  turnover: 'under-90k',
  bookkeeping: false,
  vat: false,
  employees: 0,
  managementAccounts: false,
  extraDirectors: 0,
}

describe('estimateQuote', () => {
  it('starts from the package price', () => {
    expect(estimateQuote(base).monthly).toBe(100)
    expect(estimateQuote({ ...base, businessType: 'sole-trader' }).monthly).toBe(100)
  })

  it('adds turnover uplift and extras', () => {
    const q = estimateQuote({ ...base, turnover: '90k-250k', bookkeeping: true, vat: true, employees: 4 })
    // 100 + 30 + bookkeeping 90 + VAT 17 + payroll max(20, 24)
    expect(q.monthly).toBe(100 + 30 + 90 + 17 + 24)
    expect(q.lines.map((l) => l.label)).toContain('Payroll for 4 employees')
  })

  it('charges a minimum for small payrolls', () => {
    expect(estimateQuote({ ...base, employees: 1 }).monthly).toBe(100 + 20)
  })

  it('only charges extra directors for limited companies', () => {
    expect(estimateQuote({ ...base, extraDirectors: 2 }).monthly).toBe(100 + 30)
    expect(estimateQuote({ ...base, businessType: 'partnership', extraDirectors: 2 }).monthly).toBe(100)
  })

  it('asks for a tailored quote above £1m turnover', () => {
    expect(estimateQuote({ ...base, turnover: 'over-1m' })).toEqual({ monthly: null, lines: [] })
  })
})
