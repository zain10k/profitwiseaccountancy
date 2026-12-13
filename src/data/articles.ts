export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }

export interface Article {
  slug: string
  title: string
  summary: string
  category: 'Tax' | 'Making Tax Digital' | 'Starting a business' | 'Working with us'
  /** ISO date */
  published: string
  readMinutes: number
  relatedService?: string
  body: Block[]
}

export const articles: Article[] = [
  {
    slug: 'making-tax-digital-income-tax',
    title: 'Making Tax Digital for Income Tax: what sole traders and landlords need to know',
    summary:
      'MTD for Income Tax started in April 2026 and the income threshold drops each year until 2028. Here is who is affected, what changes and how to get ready.',
    category: 'Making Tax Digital',
    published: '2026-11-10',
    readMinutes: 5,
    relatedService: 'self-assessment',
    body: [
      {
        type: 'p',
        text: 'Making Tax Digital (MTD) for Income Tax changes how sole traders and landlords keep records and report to HMRC. Instead of one tax return a year, you keep digital records and send short quarterly updates through compatible software.',
      },
      { type: 'h2', text: 'Who has to join, and when' },
      {
        type: 'p',
        text: 'Whether you are in scope depends on your "qualifying income": your total gross income from self-employment and property, before expenses. HMRC looks at the tax return from two years earlier to decide.',
      },
      {
        type: 'table',
        head: ['From', 'Qualifying income over'],
        rows: [
          ['6 April 2026', '£50,000'],
          ['6 April 2027', '£30,000'],
          ['6 April 2028', '£20,000'],
        ],
      },
      {
        type: 'p',
        text: 'Employment income, pensions and dividends do not count towards the threshold, although you still report them at the end of the year.',
      },
      { type: 'h2', text: 'What changes in practice' },
      {
        type: 'ul',
        items: [
          'You keep your business and property records digitally, in MTD-compatible software.',
          'You send a quarterly update to HMRC by 7 August, 7 November, 7 February and 7 May.',
          'After the tax year you finalise your figures and add any other income in a final declaration, due by 31 January.',
          'Payment dates stay the same: 31 January and 31 July.',
        ],
      },
      { type: 'h2', text: 'How to get ready' },
      {
        type: 'p',
        text: 'Start by checking your qualifying income for the year that decides your start date, then choose software and get into the habit of recording income and expenses as you go. Moving a year of paper records into software at the last minute is where most of the stress comes from.',
      },
      {
        type: 'p',
        text: 'We can set you up with MTD-compatible software, keep your records for you and send every quarterly update and final declaration on your behalf.',
      },
    ],
  },
  {
    slug: 'key-tax-deadlines-small-businesses',
    title: 'The key tax and filing deadlines for UK small businesses',
    summary:
      'Self Assessment, Corporation Tax, Companies House, VAT and payroll each run to their own calendar. A plain list of the dates that matter and what happens if you miss them.',
    category: 'Tax',
    published: '2026-10-21',
    readMinutes: 6,
    relatedService: 'tax',
    body: [
      {
        type: 'p',
        text: 'Missing a deadline usually means an automatic penalty, even when no tax is owed. These are the dates most small businesses need to know. You can also see the next few dates on our tax deadlines tracker.',
      },
      { type: 'h2', text: 'Self Assessment (sole traders, landlords, directors)' },
      {
        type: 'ul',
        items: [
          '5 October: register for Self Assessment if you need to file for the first time.',
          '31 October: paper tax returns due.',
          '31 January: online tax returns due, along with any balance of tax and your first payment on account.',
          '31 July: second payment on account due.',
        ],
      },
      {
        type: 'p',
        text: 'A return filed even a day late attracts a £100 penalty, with further penalties after three, six and twelve months. Interest is charged on late payments.',
      },
      { type: 'h2', text: 'Limited companies' },
      {
        type: 'table',
        head: ['What', 'When'],
        rows: [
          ['Corporation Tax payment (most small companies)', '9 months and 1 day after the end of the accounting period'],
          ['Corporation Tax return (CT600)', '12 months after the end of the accounting period'],
          ['Annual accounts to Companies House', '9 months after the financial year end (21 months after incorporation for first accounts)'],
          ['Confirmation statement', 'At least once every 12 months, within 14 days of the review date'],
        ],
      },
      { type: 'h2', text: 'VAT' },
      {
        type: 'p',
        text: 'VAT returns and payments are usually due one calendar month and seven days after the end of each VAT period, and must be filed through MTD-compatible software.',
      },
      { type: 'h2', text: 'Employers' },
      {
        type: 'ul',
        items: [
          'Every payday: report pay and deductions to HMRC through RTI.',
          '22nd of each month: pay PAYE and National Insurance electronically.',
          '31 May: give P60s to employees.',
          '6 July: file P11D forms for benefits and expenses.',
        ],
      },
      {
        type: 'p',
        text: 'Our clients never need to keep this calendar themselves: we track every date for you and send reminders well in advance.',
      },
    ],
  },
  {
    slug: 'sole-trader-or-limited-company',
    title: 'Sole trader or limited company: which is right for you?',
    summary:
      'Tax is only part of the decision. We compare liability, tax, paperwork and how you take money out, so you can choose the right structure.',
    category: 'Starting a business',
    published: '2026-09-30',
    readMinutes: 6,
    relatedService: 'formation',
    body: [
      {
        type: 'p',
        text: 'Most people start out as sole traders because it is quick and simple. As profits grow, a limited company can become more tax-efficient, but it brings more responsibilities. Here is how the two compare.',
      },
      { type: 'h2', text: 'Liability' },
      {
        type: 'p',
        text: 'As a sole trader you and the business are legally the same, so you are personally responsible for its debts. A limited company is a separate legal entity, which generally limits your risk to what you put into it.',
      },
      { type: 'h2', text: 'How profits are taxed' },
      {
        type: 'p',
        text: 'Sole traders pay Income Tax and Class 4 National Insurance on all their profits, whether or not they take the money out. A company pays Corporation Tax on its profits: 19% on profits up to £50,000, 25% above £250,000, with marginal relief in between. Directors then pay personal tax on the salary and dividends they take.',
      },
      { type: 'h2', text: 'Paperwork and cost' },
      {
        type: 'ul',
        items: [
          'Sole trader: register with HMRC, keep records and file a Self Assessment return (and MTD quarterly updates if you are in scope).',
          'Limited company: annual accounts and a confirmation statement at Companies House, a Corporation Tax return, payroll for directors and a Self Assessment return for each director.',
          'Company accounts are public, and directors have legal duties under the Companies Act.',
        ],
      },
      { type: 'h2', text: 'So which should you choose?' },
      {
        type: 'p',
        text: 'There is no single profit level at which a company always wins. It depends on how much you take out, other income, pension plans and your attitude to admin. We run the numbers on both options as part of a free consultation, and can set up your company for you if it makes sense.',
      },
    ],
  },
  {
    slug: 'switching-accountants',
    title: 'Switching accountants: how it works and what to expect',
    summary:
      'Changing accountant is simpler than most people think and can be done at any time of year. Here is each step and how long it takes.',
    category: 'Working with us',
    published: '2026-09-02',
    readMinutes: 4,
    body: [
      {
        type: 'p',
        text: 'Many business owners stay with an accountant they are unhappy with because switching sounds like a hassle. In reality your new accountant does almost all of the work, and there is no need to wait for your year end.',
      },
      { type: 'h2', text: 'The steps' },
      {
        type: 'ul',
        items: [
          'An initial conversation, so we understand your business and give you a fixed fee.',
          'You sign our engagement letter and we complete the identity checks required by anti-money laundering rules.',
          'We write to your previous accountant for "professional clearance" and to request the records we need.',
          'We become your authorised agent with HMRC and, for companies, get access to your Companies House filings.',
          'We take over your software subscriptions or move you onto Xero or QuickBooks.',
        ],
      },
      { type: 'h2', text: 'How long does it take?' },
      {
        type: 'p',
        text: 'A handover usually takes a few weeks, depending on how quickly your previous accountant responds. If a deadline is close, tell us when you first get in touch and we will prioritise it.',
      },
      { type: 'h2', text: 'Do I need to tell my old accountant?' },
      {
        type: 'p',
        text: 'It is courteous to let them know, but we handle the formal handover. Check your current engagement letter for any notice period.',
      },
    ],
  },
]

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
