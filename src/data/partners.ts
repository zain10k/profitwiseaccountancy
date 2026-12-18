export interface Partner {
  name: string
  url: string
  description: string
  logo: string
  /** Pixel size of the logo file, so the browser can reserve its space before it loads */
  logoWidth: number
  logoHeight: number
  kind: 'Software' | 'Pensions' | 'Professional body'
}

export const partners: Partner[] = [
  {
    name: 'Xero',
    url: 'https://www.xero.com/uk/',
    description: 'Cloud accounting software for small businesses, with bank feeds and MTD VAT filing.',
    logo: '/logos/xero.webp',
    logoWidth: 96,
    logoHeight: 96,
    kind: 'Software',
  },
  {
    name: 'QuickBooks',
    url: 'https://quickbooks.intuit.com/uk/',
    description: 'Online accounting software for invoicing, expenses and VAT.',
    logo: '/logos/quickbooks.webp',
    logoWidth: 96,
    logoHeight: 96,
    kind: 'Software',
  },
  {
    name: 'Sage',
    url: 'https://www.sage.com/en-gb/',
    description: 'Accounting, payroll and payment software.',
    logo: '/logos/sage.webp',
    logoWidth: 171,
    logoHeight: 96,
    kind: 'Software',
  },
  {
    name: 'TaxCalc',
    url: 'https://www.taxcalc.com/',
    description: 'Tax return and accounts production software.',
    logo: '/logos/taxcalc.webp',
    logoWidth: 170,
    logoHeight: 96,
    kind: 'Software',
  },
  {
    name: 'Moneysoft',
    url: 'https://moneysoft.co.uk/',
    description: 'Payroll and HR software.',
    logo: '/logos/moneysoft.webp',
    logoWidth: 76,
    logoHeight: 76,
    kind: 'Software',
  },
  {
    name: 'Croner-i',
    url: 'https://www.croneri.co.uk/',
    description: 'Technical tax and accounting guidance for professionals.',
    logo: '/croner-i.svg',
    logoWidth: 130,
    logoHeight: 36,
    kind: 'Software',
  },
  {
    name: 'Nest Pensions',
    url: 'https://www.nestpensions.org.uk/',
    description: 'The government-backed workplace pension scheme for auto-enrolment.',
    logo: '/logos/nest-pension.webp',
    logoWidth: 89,
    logoHeight: 96,
    kind: 'Pensions',
  },
  {
    name: 'Smart Pension',
    url: 'https://www.smartpension.co.uk/',
    description: 'Workplace pension provider for auto-enrolment.',
    logo: '/logos/smart-pension.webp',
    logoWidth: 294,
    logoHeight: 96,
    kind: 'Pensions',
  },
  {
    name: 'Institute of Financial Accountants',
    url: 'https://www.ifa.org.uk/',
    description: 'The professional membership body for financial accountants.',
    logo: '/logos/ifa.webp',
    logoWidth: 173,
    logoHeight: 96,
    kind: 'Professional body',
  },
]
