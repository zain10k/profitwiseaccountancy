import { useSearchParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { PackageCard } from '@/components/Cards'
import { QuoteEstimator } from '@/components/QuoteEstimator'
import { FaqList } from '@/components/FaqList'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { addOns, packages, type BusinessTypeId } from '@/config/pricing'
import { faqGroups } from '@/data/faqs'
import { usePageMeta } from '@/hooks/usePageMeta'

const alwaysIncluded = [
  'A named, qualified accountant',
  'Unlimited phone and email support',
  'Deadline reminders and on-time filing',
  'HMRC letters dealt with for you',
  'Free switching from your current accountant',
  'Fixed fee agreed in writing',
]

const packageToType: Record<string, BusinessTypeId> = {
  'sole-trader': 'sole-trader',
  'limited-company': 'limited-company',
  'growing-business': 'limited-company',
}

export function Pricing() {
  usePageMeta(
    'Pricing',
    'Fixed monthly fees for accounts, tax, bookkeeping, VAT and payroll. Get an instant estimate for your business.'
  )
  const [params] = useSearchParams()
  const initialType = packageToType[params.get('package') ?? ''] ?? 'limited-company'
  const feeFaqs = faqGroups.find((g) => g.id === 'fees')?.items ?? []

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Pricing' }]}
        eyebrow="Pricing"
        title="Fixed monthly fees. No surprise bills."
        subtitle="Choose a package or build your own below for an instant estimate. Every fee is confirmed in writing before we start."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 pt-3 md:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-stone-200 bg-stone-50 p-7 sm:p-8">
            <h2 className="font-sans text-base font-semibold text-ink">Included in every package</h2>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {alwaysIncluded.map((item) => (
                <li key={item} className="flex gap-2.5 text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="quote" className="scroll-mt-24 bg-stone-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Instant quote"
            title="Build your quote"
            intro="Answer three quick questions to see an estimated monthly fee, then send it to us to confirm."
          />
          <div className="mt-10">
            <QuoteEstimator key={initialType} initialType={initialType} />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Extras" title="Individual services and add-ons" />
            <table className="mt-8 w-full text-left text-[15px]">
              <thead className="sr-only">
                <tr>
                  <th>Service</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 border-y border-stone-200">
                {addOns.map((a) => (
                  <tr key={a.name}>
                    <td className="py-3.5 pr-4 font-medium text-ink">{a.name}</td>
                    <td className="py-3.5 text-right text-slate-600">{a.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <SectionHeading eyebrow="FAQs" title="Questions about fees" />
            <FaqList items={feeFaqs} defaultOpen={0} className="mt-8" />
          </div>
        </Container>
      </section>
    </>
  )
}
