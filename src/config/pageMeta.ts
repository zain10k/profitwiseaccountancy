/**
 * Title and description for every page. The browser tab uses them
 * (see usePageMeta), and the build copies them into a separate HTML file per
 * page so that WhatsApp, LinkedIn, Facebook and Google show the right text
 * when someone shares a link (see vite.config.ts).
 *
 * Keep this file free of React imports: vite.config.ts loads it at build time.
 */
import { site } from './site'
import { articles } from '../data/articles'
import { TAX_YEAR } from '../lib/tax'

export interface PageMeta {
  /** Shown before " | ProfitWise Accountants". Empty for the home page. */
  title: string
  description: string
}

export const SITE_URL = 'https://www.profitwiseaccountants.com'
export const SHARE_IMAGE = `${SITE_URL}/og-image.jpg`

export const homeMeta: PageMeta = {
  title: '',
  description:
    'ProfitWise Accountants – qualified accountants in Barking, East London. Fixed-fee accounts, tax returns, bookkeeping, VAT and payroll for limited companies, sole traders and landlords.',
}

export const notFoundMeta: PageMeta = {
  title: 'Page not found',
  description: homeMeta.description,
}

const staticPages: Record<string, PageMeta> = {
  '/': homeMeta,
  '/about': {
    title: 'About Us',
    description: `${site.name} is a qualified accountancy practice in Barking, East London, helping small businesses, sole traders and landlords.`,
  },
  '/services': {
    title: 'Accountancy Services',
    description:
      'Accounts, tax returns, bookkeeping, VAT, payroll, management accounts, company formation and more from qualified accountants in Barking.',
  },
  '/services/tax': {
    title: 'Tax Planning & Preparation',
    description: 'Strategic tax planning that keeps your tax bill down while ensuring full HMRC compliance.',
  },
  '/services/bookkeeping': {
    title: 'Bookkeeping & Cloud Accounting',
    description: 'Modern cloud accounting that keeps your financial records accurate and up to date.',
  },
  '/services/vat-investigation': {
    title: 'VAT Investigation',
    description: 'Expert representation and support during HMRC VAT investigations to protect your business.',
  },
  '/services/payroll': {
    title: 'Payroll & Pension',
    description: 'Hassle-free payroll processing with full pension auto-enrolment compliance.',
  },
  '/services/management': {
    title: 'Management Accounts',
    description: 'Regular financial reports that show how your business is really performing.',
  },
  '/services/advisory': {
    title: 'Business Advisory',
    description: 'Financial guidance to help you start, grow and scale your business.',
  },
  '/services/formation': {
    title: 'Company Formation & Secretarial',
    description: 'Fast, professional company registration with ongoing Companies House support.',
  },
  '/services/self-assessment': {
    title: 'Self Assessment',
    description: 'Personal tax returns prepared by qualified accountants, claiming every allowance and meeting every HMRC deadline.',
  },
  '/services/wills-trust-probate': {
    title: 'Wills, Trust & Probate',
    description: 'Estate planning and probate services that protect your wealth for future generations.',
  },
  '/pricing': {
    title: 'Pricing',
    description: 'Fixed monthly fees for accounts, tax, bookkeeping, VAT and payroll. Get an instant estimate for your business.',
  },
  '/tools': {
    title: 'Free Tax Calculators & Deadlines',
    description: `Free VAT and take-home pay calculators for ${TAX_YEAR}, plus the upcoming UK tax deadlines for Self Assessment, payroll and Making Tax Digital.`,
  },
  '/insights': {
    title: 'Insights',
    description: 'Plain-English guides to UK tax, Making Tax Digital and running a small business.',
  },
  '/partners': {
    title: 'Software & Partners',
    description: 'The accounting software, pension providers and professional bodies ProfitWise Accountants works with.',
  },
  '/contact': {
    title: 'Contact Us',
    description: `Contact ${site.name} in Barking. Call ${site.phone}, email us or book a free consultation by video, phone or at our office.`,
  },
  '/faq': {
    title: 'FAQs',
    description: 'Answers to common questions about our services, fees, switching accountant and getting in touch.',
  },
  '/privacy': { title: 'Privacy policy', description: 'How we collect, use and protect your personal information.' },
  '/terms': { title: 'Terms & conditions', description: 'The terms that apply when you use this website and our services.' },
  '/cookies': { title: 'Cookie policy', description: 'How and why we use cookies on this website.' },
}

/** Every page of the site, keyed by its path. */
export const pageMeta: Record<string, PageMeta> = {
  ...staticPages,
  ...Object.fromEntries(articles.map((a) => [`/insights/${a.slug}`, { title: a.title, description: a.summary }])),
}

export function fullTitle(meta: PageMeta): string {
  return meta.title ? `${meta.title} | ${site.name}` : `${site.name} | Accountants in Barking, East London`
}

/** Looks up a path, ignoring a trailing slash. Unknown paths get the "not found" title. */
export function metaFor(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return pageMeta[path] ?? notFoundMeta
}
