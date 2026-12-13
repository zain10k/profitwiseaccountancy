import { ExternalLink } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { partners, type Partner } from '@/data/partners'
import { usePageMeta } from '@/hooks/usePageMeta'

const groups: { kind: Partner['kind']; title: string; intro: string }[] = [
  {
    kind: 'Software',
    title: 'Accounting and payroll software',
    intro: 'We set up, train you on and work in the software that suits your business.',
  },
  {
    kind: 'Pensions',
    title: 'Workplace pensions',
    intro: 'We run auto-enrolment for employers through the main workplace pension providers.',
  },
  {
    kind: 'Professional body',
    title: 'Professional membership',
    intro: 'Our professional body sets the ethical and technical standards we work to.',
  },
]

export function Partners() {
  usePageMeta('Software & Partners', 'The accounting software, pension providers and professional bodies ProfitWise Accountants works with.')

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Software & partners' }]}
        eyebrow="Software & partners"
        title="The tools and organisations we work with"
        subtitle="Cloud software keeps your figures accurate and up to date, and our professional membership holds us to high standards."
      />

      {groups.map((g, i) => (
        <section key={g.kind} className={i % 2 === 1 ? 'bg-stone-50 py-16' : 'py-16'}>
          <Container>
            <SectionHeading title={g.title} intro={g.intro} />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {partners
                .filter((p) => p.kind === g.kind)
                .map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group flex flex-col p-6 hover:border-gold/50 hover:shadow-lift"
                  >
                    <div className="flex h-16 items-center">
                      <img src={p.logo} alt={`${p.name} logo`} className="max-h-12 max-w-[160px] object-contain" loading="lazy" />
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 text-lg font-semibold group-hover:text-gold-600">
                      {p.name}
                      <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden />
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{p.description}</p>
                  </a>
                ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-ink py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <SectionHeading
            light
            title="Moving to cloud accounting?"
            intro="We'll recommend the right software, migrate your records and train you to use it."
          />
          <Button to="/services/bookkeeping" size="lg">
            Bookkeeping & cloud accounting
          </Button>
        </Container>
      </section>
    </>
  )
}
