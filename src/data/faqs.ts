import { site } from '@/config/site'

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqGroup {
  id: string
  title: string
  items: FaqItem[]
}

export const faqGroups: FaqGroup[] = [
  {
    id: 'general',
    title: 'Working with us',
    items: [
      {
        question: 'What services do you offer?',
        answer:
          'Accounts and tax returns for limited companies, sole traders, partnerships and landlords; bookkeeping and VAT; payroll and pensions; management accounts; business advisory; company formation; help with HMRC investigations; and wills, trusts and probate.',
      },
      {
        question: 'Who do you typically work with?',
        answer:
          'Mainly small and medium-sized businesses, contractors, sole traders and landlords. Many of our clients are in London and Essex, but we work with clients across the UK using cloud software, phone and video calls.',
      },
      {
        question: 'Are you qualified?',
        answer: `Yes. ${site.name} are qualified financial accountants: members of the Institute of Financial Accountants (AFA) and the Institute of Public Accountants (MIPA).`,
      },
      {
        question: 'What accounting software do you use?',
        answer:
          'We work with Xero, QuickBooks and Sage, and can set up and train you on whichever suits your business.',
      },
      {
        question: 'Will I have a named accountant?',
        answer:
          'Yes. You will have a named accountant who knows your business, and you can reach them directly by phone or email. No call centres.',
      },
    ],
  },
  {
    id: 'fees',
    title: 'Fees',
    items: [
      {
        question: 'How do your fees work?',
        answer:
          'We charge a fixed monthly fee agreed before we start, so there are no surprise bills. The fee depends on the services you need and the size of your business. You can get an instant estimate on our pricing page.',
      },
      {
        question: 'Do you offer a free consultation?',
        answer:
          'Yes. The first consultation is free and there is no obligation. We will talk through your situation, explain how we can help and give you a fixed-fee quote.',
      },
      {
        question: 'Is there a minimum contract?',
        answer:
          'Our engagement letter sets out the services and fees. You can end the engagement by giving notice in writing; we will explain the notice period before you sign.',
      },
    ],
  },
  {
    id: 'switching',
    title: 'Switching accountant',
    items: [
      {
        question: 'Can I switch to you part-way through the year?',
        answer:
          'Yes. You can switch at any time. We contact your previous accountant for professional clearance and take over your records, HMRC agent access and filings.',
      },
      {
        question: 'Do I have to deal with my old accountant?',
        answer:
          'No. We handle the formal handover for you. It is courteous to let them know you are moving, but we do the rest.',
      },
      {
        question: 'Do you help with HMRC deadlines?',
        answer:
          'Yes. We track every deadline for VAT, payroll, Corporation Tax and Self Assessment, remind you in good time and make sure you are compliant with Making Tax Digital.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Getting in touch',
    items: [
      {
        question: 'What are your opening hours?',
        answer: `We are open ${site.hoursShort}. Emails and voicemails are answered ${site.responseTime}.`,
      },
      {
        question: 'How quickly will you reply to my enquiry?',
        answer: `We reply to every enquiry ${site.responseTime}, by your preferred contact method.`,
      },
      {
        question: 'Can we meet by video call instead of at your office?',
        answer:
          'Of course. We meet clients at our Barking office, by phone or on Zoom, Teams or Google Meet. Choose your preference when you book.',
      },
      {
        question: 'What should I have ready for the first call?',
        answer:
          'Nothing is required. If you have them to hand, your last accounts or tax return and a rough idea of your turnover help us give a more accurate quote.',
      },
      {
        question: 'Is my information secure?',
        answer:
          'Yes. Enquiries are sent over an encrypted connection and handled in confidence, in line with UK GDPR and our professional obligations. See our privacy policy for details.',
      },
    ],
  },
]

export const allFaqs = faqGroups.flatMap((g) => g.items)
