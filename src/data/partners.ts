export interface Partner {
  name: string
  url: string
  description: string
  logo: string
  kind: 'Software' | 'Pensions' | 'Professional body'
}

export const partners: Partner[] = [
  {
    name: 'Xero',
    url: 'https://www.xero.com/uk/',
    description: 'Cloud accounting software for small businesses, with bank feeds and MTD VAT filing.',
    logo: '/xero.png',
    kind: 'Software',
  },
  {
    name: 'QuickBooks',
    url: 'https://quickbooks.intuit.com/uk/',
    description: 'Online accounting software for invoicing, expenses and VAT.',
    logo: '/quickbooks.png',
    kind: 'Software',
  },
  {
    name: 'Sage',
    url: 'https://www.sage.com/en-gb/',
    description: 'Accounting, payroll and payment software.',
    logo: '/sage.png',
    kind: 'Software',
  },
  {
    name: 'TaxCalc',
    url: 'https://www.taxcalc.com/',
    description: 'Tax return and accounts production software.',
    logo: '/taxcalc.jpg',
    kind: 'Software',
  },
  {
    name: 'Moneysoft',
    url: 'https://moneysoft.co.uk/',
    description: 'Payroll and HR software.',
    logo: '/moneysoft.png',
    kind: 'Software',
  },
  {
    name: 'Croner-i',
    url: 'https://www.croneri.co.uk/',
    description: 'Technical tax and accounting guidance for professionals.',
    logo: '/croner-i.svg',
    kind: 'Software',
  },
  {
    name: 'Nest Pensions',
    url: 'https://www.nestpensions.org.uk/',
    description: 'The government-backed workplace pension scheme for auto-enrolment.',
    logo: '/nest-pension.png',
    kind: 'Pensions',
  },
  {
    name: 'Smart Pension',
    url: 'https://www.smartpension.co.uk/',
    description: 'Workplace pension provider for auto-enrolment.',
    logo: '/smart-pension.png',
    kind: 'Pensions',
  },
  {
    name: 'Institute of Financial Accountants',
    url: 'https://www.ifa.org.uk/',
    description: 'The professional membership body for financial accountants.',
    logo: '/ifa.png',
    kind: 'Professional body',
  },
]
