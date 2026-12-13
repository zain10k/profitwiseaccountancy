import { Link } from 'react-router-dom'
import { ArrowRight, Check, MapPin } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { allServices, serviceGroups } from '@/data/services'
import { clientTypes } from '@/data/clientTypes'
import { usePageMeta } from '@/hooks/usePageMeta'

const londonAreas: Record<string, string[]> = {
  'East London': ['Barking', 'Dagenham', 'Ilford', 'Romford', 'Stratford', 'Canary Wharf'],
  'Central London': ['Soho', 'Mayfair', 'Marylebone', 'Paddington', 'Knightsbridge'],
  'North London': ['Camden', 'Islington', 'Enfield', 'Barnet', 'Haringey'],
  'South London': ['Croydon', 'Bromley', 'Sutton', 'Merton', 'Wandsworth', 'Lewisham'],
  'West London': ['Ealing', 'Hounslow', 'Hillingdon', 'Brentford', 'Hammersmith'],
}

export function Services() {
  usePageMeta(
    'Accountancy Services',
    'Accounts, tax returns, bookkeeping, VAT, payroll, management accounts, company formation and more from qualified accountants in Barking.'
  )

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Services' }]}
        eyebrow="Our services"
        title="Accountancy services for small businesses and individuals"
        subtitle="Pick the services you need, or let us build a fixed-fee package around your business."
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/pricing#quote">Get a quote</Button>
          <Button to="/contact?type=consultation" variant="outline-light">
            Book a free consultation
          </Button>
        </div>
      </PageHero>

      {serviceGroups.map((group, gi) => (
        <section key={group} className={gi % 2 === 1 ? 'bg-stone-50 py-16 sm:py-20' : 'py-16 sm:py-20'}>
          <Container>
            <h2 className="text-2xl font-semibold sm:text-3xl">{group}</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {allServices
                .filter((s) => s.group === group)
                .map((s) => (
                  <article
                    key={s.id}
                    id={s.id}
                    className="card grid overflow-hidden sm:grid-cols-[200px_1fr]"
                  >
                    <img src={s.image} alt="" className="h-48 w-full object-cover sm:h-full" loading="lazy" />
                    <div className="flex flex-col p-6">
                      <div className="flex items-center gap-3">
                        <s.icon className="h-5 w-5 text-gold-600" aria-hidden />
                        <h3 className="text-xl font-semibold">{s.title}</h3>
                      </div>
                      <p className="mt-3 leading-relaxed text-slate-600">{s.description}</p>
                      <ul className="mt-4 grid gap-x-4 gap-y-1.5 text-sm text-slate-700 sm:grid-cols-2">
                        {s.details.slice(0, 4).map((d) => (
                          <li key={d} className="flex gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden />
                            {d}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/services/${s.id}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-gold-600"
                      >
                        More about {s.menuTitle.toLowerCase()} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-ink py-16 text-white sm:py-20">
        <Container>
          <SectionHeading light eyebrow="Who we help" title="Built around your business structure" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {clientTypes.map((c) => (
              <div key={c.id} className="flex gap-4">
                <c.icon className="mt-1 h-6 w-6 shrink-0 text-gold-300" aria-hidden />
                <div>
                  <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-300">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Areas we cover"
            title="Local to East London, working across the UK"
            intro="Meet us at our Barking office, or work with us entirely online with cloud software and video calls."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {Object.entries(londonAreas).map(([area, places]) => (
              <div key={area}>
                <h3 className="flex items-center gap-2 font-sans text-base font-semibold text-ink">
                  <MapPin className="h-4 w-4 text-gold-600" aria-hidden /> {area}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{places.join(' · ')}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
