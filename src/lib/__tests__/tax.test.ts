import { describe, it, expect } from 'vitest'
import { annualise, calculateVat, daysUntil, employeeNi, incomeTax, personalAllowance, takeHomePay, upcomingDeadlines } from '../tax'

describe('calculateVat', () => {
  it('adds VAT to a net amount', () => {
    expect(calculateVat(100, 20, 'add')).toEqual({ net: 100, vat: 20, gross: 120 })
  })
  it('takes VAT out of a gross amount', () => {
    expect(calculateVat(120, 20, 'remove')).toEqual({ net: 100, vat: 20, gross: 120 })
    expect(calculateVat(105, 5, 'remove')).toEqual({ net: 100, vat: 5, gross: 105 })
  })
  it('returns zeros for invalid amounts', () => {
    expect(calculateVat(-5, 20, 'add')).toEqual({ net: 0, vat: 0, gross: 0 })
  })
})

describe('income tax', () => {
  it('tapers the personal allowance above £100,000', () => {
    expect(personalAllowance(100_000)).toBe(12_570)
    expect(personalAllowance(110_000)).toBe(7_570)
    expect(personalAllowance(125_140)).toBe(0)
  })
  it('matches known figures', () => {
    expect(incomeTax(12_570).total).toBe(0)
    expect(incomeTax(30_000).total).toBe(3_486)
    expect(incomeTax(60_000).total).toBe(11_432)
    expect(incomeTax(110_000).total).toBe(33_432)
    expect(incomeTax(130_000).total).toBe(44_703)
  })
})

describe('employee National Insurance', () => {
  it('charges 8% to £50,270 and 2% above', () => {
    expect(employeeNi(12_570)).toBe(0)
    expect(employeeNi(30_000)).toBe(1_394.4)
    expect(employeeNi(60_000)).toBeCloseTo(3_210.6, 2)
  })
})

describe('takeHomePay', () => {
  it('deducts tax and NI', () => {
    const r = takeHomePay(30_000)
    expect(r.net).toBeCloseTo(25_119.6, 2)
  })
  it('takes pension before tax but not before NI', () => {
    const r = takeHomePay(30_000, 5)
    expect(r.pension).toBe(1_500)
    expect(r.tax).toBe(3_186)
    expect(r.ni).toBe(1_394.4)
  })
})

describe('basic rate (BR) tax code', () => {
  it('taxes every pound at 20% with no allowance', () => {
    const r = takeHomePay(30_000, 0, 'BR')
    expect(r.allowance).toBe(0)
    expect(r.tax).toBe(6_000)
    expect(r.ni).toBe(1_394.4)
    expect(r.net).toBeCloseTo(22_605.6, 2)
  })
  it('stays at 20% even on higher pay', () => {
    expect(takeHomePay(80_000, 0, 'BR').tax).toBe(16_000)
  })
  it('takes pension before tax', () => {
    expect(takeHomePay(30_000, 5, 'BR').tax).toBe(5_700)
  })
})

describe('annualise', () => {
  it('converts monthly and hourly pay to a year', () => {
    expect(annualise(35_000, 'year')).toBe(35_000)
    expect(annualise(2_500, 'month')).toBe(30_000)
    expect(annualise(600, 'week')).toBe(31_200)
    expect(annualise(15, 'hour', 37.5)).toBe(29_250)
    expect(annualise(12.5, 'hour', 20)).toBe(13_000)
  })
})

describe('upcomingDeadlines', () => {
  it('lists future dates in order', () => {
    const today = new Date(2026, 10, 22)
    const list = upcomingDeadlines(today, 5)
    expect(list).toHaveLength(5)
    expect(list[0].title).toBe('PAYE and National Insurance payment')
    expect(list[0].date).toEqual(new Date(2026, 10, 22))
    for (let i = 1; i < list.length; i++) {
      expect(list[i].date.getTime()).toBeGreaterThanOrEqual(list[i - 1].date.getTime())
    }
    expect(list.some((d) => d.title === 'Self Assessment online filing and payment')).toBe(true)
  })
  it('names the right tax year for the January deadline', () => {
    const jan = upcomingDeadlines(new Date(2027, 0, 1), 10).find((d) => d.date.getMonth() === 0 && d.date.getDate() === 31)
    expect(jan?.detail).toContain('2025/26')
  })
  it('counts days between dates', () => {
    expect(daysUntil(new Date(2026, 11, 1), new Date(2026, 10, 22))).toBe(9)
  })
})
