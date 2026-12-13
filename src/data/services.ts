import {
  Calculator,
  TrendingUp,
  FileText,
  Users,
  PieChart,
  Briefcase,
  Search,
  FileCheck,
  Scale,
  type LucideIcon,
} from 'lucide-react'

export interface Service {
  id: string
  title: string
  /** Short name used in menus */
  menuTitle: string
  description: string
  shortDescription: string
  details: string[]
  icon: LucideIcon
  image: string
  group: 'Accounts & tax' | 'Business support' | 'Specialist'
}

export const allServices: Service[] = [
  {
    id: 'tax',
    title: 'Tax Planning & Preparation',
    menuTitle: 'Tax planning',
    description:
      'We go beyond simple compliance. Our proactive tax planning helps you reduce what you owe while meeting every HMRC obligation.',
    shortDescription: 'Corporation tax, capital gains and year-round tax planning.',
    details: [
      'Corporation Tax returns',
      'Corporation Tax advisory',
      'Tax consultancy',
      'Capital Gains Tax advice',
      'Inheritance Tax planning',
    ],
    icon: Calculator,
    image: '/tax.webp',
    group: 'Accounts & tax',
  },
  {
    id: 'self-assessment',
    title: 'Self Assessment',
    menuTitle: 'Self Assessment',
    description:
      'Preparation and filing of your Self Assessment tax return. We make sure it is accurate, claim every allowance you are due and file well before the deadline.',
    shortDescription: 'Personal tax returns for sole traders, landlords and directors.',
    details: [
      'Individual tax returns',
      'Sole trader returns',
      'Partnership returns',
      'Tax calculation and planning',
      'Deadline management',
      'HMRC correspondence',
    ],
    icon: FileCheck,
    image: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=800',
    group: 'Accounts & tax',
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping & Cloud Accounting',
    menuTitle: 'Bookkeeping & VAT',
    description:
      'No more shoeboxes of receipts. We set up Xero or QuickBooks and keep your books accurate and up to date, including MTD-compliant VAT returns.',
    shortDescription: 'Cloud bookkeeping, reconciliations and MTD VAT returns.',
    details: [
      'Cloud software setup and training',
      'Bank reconciliation',
      'VAT returns (MTD compliant)',
      'VAT accounting',
      'Receipt capture (Dext / Hubdoc)',
      'Expense tracking',
    ],
    icon: FileText,
    image: '/book%20keeping.webp',
    group: 'Accounts & tax',
  },
  {
    id: 'payroll',
    title: 'Payroll & Pension',
    menuTitle: 'Payroll & pensions',
    description:
      'We run your payroll end to end: payslips, RTI submissions to HMRC, auto-enrolment pensions and CIS, so your team is paid correctly and on time.',
    shortDescription: 'Payslips, RTI, auto-enrolment and CIS returns.',
    details: [
      'Weekly or monthly payslips',
      'PAYE and NIC calculations',
      'Pension auto-enrolment',
      'P60s and P45s',
      'CIS returns',
    ],
    icon: Users,
    image: '/payroll.webp',
    group: 'Accounts & tax',
  },
  {
    id: 'management',
    title: 'Management Accounts',
    menuTitle: 'Management accounts',
    description:
      'Regular reports that show how your business is really performing, going deeper than the statutory year-end accounts.',
    shortDescription: 'Monthly or quarterly P&L, cash flow and KPIs.',
    details: [
      'Monthly or quarterly profit & loss',
      'Balance sheet analysis',
      'Cash flow analysis',
      'KPI tracking',
      'Board meeting support',
    ],
    icon: PieChart,
    image: '/accounts.webp',
    group: 'Business support',
  },
  {
    id: 'advisory',
    title: 'Business Advisory',
    menuTitle: 'Business advisory',
    description:
      'Practical advice to help you start, grow or sell your business. We act as your sounding board and financial guide.',
    shortDescription: 'Business plans, forecasts, budgets and growth planning.',
    details: ['Business plans', 'Cash flow forecasting', 'Budgeting', 'Growth strategy', 'Exit planning'],
    icon: TrendingUp,
    image: '/advisory.webp',
    group: 'Business support',
  },
  {
    id: 'formation',
    title: 'Company Formation & Secretarial',
    menuTitle: 'Company formation',
    description:
      'We set up your limited company and keep your statutory records and Companies House filings up to date.',
    shortDescription: 'Company registration and Companies House filings.',
    details: [
      'Company registration',
      'Registered office address',
      'Confirmation statement filing',
      'Share transfers',
      'Director appointments',
    ],
    icon: Briefcase,
    image: '/company%20formation.webp',
    group: 'Business support',
  },
  {
    id: 'vat-investigation',
    title: 'VAT & HMRC Investigations',
    menuTitle: 'HMRC investigations',
    description:
      'Support and representation during HMRC VAT enquiries and investigations. We handle the correspondence and work to keep penalties to a minimum.',
    shortDescription: 'Representation and support during HMRC enquiries.',
    details: [
      'HMRC investigation representation',
      'VAT dispute resolution',
      'Penalty mitigation',
      'Documentation review',
      'Correspondence management',
      'Appeal support',
    ],
    icon: Search,
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    group: 'Specialist',
  },
  {
    id: 'wills-trust-probate',
    title: 'Wills, Trusts & Probate',
    menuTitle: 'Wills, trusts & probate',
    description:
      'Estate planning and probate support to protect your assets and make sure your wishes are carried out efficiently and tax-efficiently.',
    shortDescription: 'Wills, trusts, probate and inheritance tax.',
    details: [
      'Will preparation and review',
      'Trust formation and administration',
      'Probate',
      'Inheritance Tax planning',
      'Estate administration',
      'Beneficiary support',
    ],
    icon: Scale,
    image: '/will.webp',
    group: 'Specialist',
  },
]

export const serviceGroups = ['Accounts & tax', 'Business support', 'Specialist'] as const

export function getService(id: string) {
  return allServices.find((s) => s.id === id)
}

export function getServiceImage(id: string) {
  return getService(id)?.image ?? '/accounts.webp'
}
