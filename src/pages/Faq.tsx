import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { faqGroups } from '@/data/faqs'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export function Faq() {
  usePageMeta('FAQs', 'Answers to common questions about our services, fees, switching accountant and getting in touch.')

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'FAQs' }]}
        eyebrow="FAQs"
        title="Frequently asked questions"
        subtitle="Quick answers about how we work, our fees and switching to us."
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-24 lg:h-fit">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-slate-700 hover:border-gold/50 hover:text-ink lg:border-0 lg:px-3"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-3xl space-y-14">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">{g.title}</h2>
                <FaqList items={g.items} className="mt-5" />
              </section>
            ))}
            <div className="rounded-2xl bg-stone-50 p-7">
              <h2 className="text-xl font-semibold">Still have a question?</h2>
              <p className="mt-2 text-slate-600">
                Call us on {site.phone} ({site.hoursShort}) or send us a message.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button to="/contact">Contact us</Button>
                <Button href={site.phoneHref} variant="outline">
                  Call {site.phone}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
