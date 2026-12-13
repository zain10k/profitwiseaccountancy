import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Calculator,
  FileSignature,
  Handshake,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { HeroModern } from '@/components/HeroModern'
import { LogoStrip } from '@/components/LogoStrip'
import { ServiceCard, PackageCard, ArticleCard } from '@/components/Cards'
import { DeadlineList } from '@/components/DeadlineList'
import { ReviewsWidget } from '@/components/ReviewsWidget'
import { TrustpilotWidget } from '@/components/TrustpilotWidget'
import { FaqList } from '@/components/FaqList'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { allServices } from '@/data/services'
import { clientTypes } from '@/data/clientTypes'
import { packages } from '@/config/pricing'
import { articles } from '@/data/articles'
import { allFaqs } from '@/data/faqs'
import { site, mapsLink } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const reasons = [
  {
    icon: BadgeCheck,
    title: 'Professionally qualified',
    text: 'Members of the Institute of Financial Accountants (AFA) and the Institute of Public Accountants (MIPA), bound by their professional standards.',
  },
  {
    icon: UserRound,
    title: 'A named accountant',
    text: 'One person who knows your business and answers your calls, not a call centre or a ticket queue.',
  },
  {
    icon: ShieldCheck,
    title: 'Fixed fees, no surprises',
    text: 'One monthly fee agreed in writing before we start, covering everything in your package.',
  },
  {
    icon: CalendarCheck,
    title: 'Deadlines handled',
    text: 'We track every HMRC and Companies House date for you and file in good time, every time.',
  },
]

const steps = [
  {
    icon: MessagesSquare,
    title: 'Free consultation',
    text: 'Tell us about your business by phone, video or at our Barking office. No obligation.',
  },
  {
    icon: FileSignature,
    title: 'Fixed-fee proposal',
    text: 'We send a clear proposal and engagement letter with one fixed monthly fee.',
  },
  {
    icon: Handshake,
    title: 'We take it from there',
    text: 'We handle the switch from your old accountant, set up your software and start on your deadlines.',
  },
]

export function Home() {
  usePageMeta(
    '',
    'ProfitWise Accountants – qualified accountants in Barking, East London. Fixed-fee accounts, tax returns, bookkeeping, VAT and payroll for limited companies, sole traders and landlords.'
  )

  return (
    <>
      <HeroModern />
      <LogoStrip />

      {/* Services */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our services"
              title="Everything your business needs from an accountant"
              intro="From your first tax return to monthly management accounts, choose the services you need or let us put together a package."
            />
            <Button to="/services" variant="outline" className="shrink-0">
              All services <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Why ProfitWise"
              title="The care of a local practice, with modern cloud accounting"
              intro="We're a qualified accountancy practice in Barking, working with businesses across London, Essex and the rest of the UK."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about" variant="outline-light">
                About us
              </Button>
              <Button to="/contact?type=consultation">Book a consultation</Button>
            </div>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title}>
                <r.icon className="h-7 w-7 text-gold-300" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold text-white">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Who we help */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Who we help"
            title="Accountants for the way you work"
            intro="Whatever your business structure, we know the rules that apply to you and the reliefs you can claim."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-3">
            {clientTypes.map((c) => (
              <div key={c.id} className="bg-white p-7">
                <c.icon className="h-6 w-6 text-gold-600" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{c.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-stone-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Getting started"
            title="Switching to ProfitWise takes three steps"
            intro="You can join us at any time of year. We do the paperwork with HMRC, Companies House and your previous accountant."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="card relative p-7">
                <span className="absolute right-6 top-5 font-serif text-5xl font-semibold text-stone-200">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <s.icon className="h-7 w-7 text-gold-600" aria-hidden />
                <h3 className="mt-5 text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Pricing preview */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Transparent pricing"
              title="Simple, fixed monthly fees"
              intro="Every package includes unlimited phone and email support. Get a tailored figure in under a minute with our quote estimator."
            />
            <Button to="/pricing" variant="outline" className="shrink-0">
              Compare packages <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 grid gap-6 pt-3 md:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Tools and deadlines */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Free tools"
              title="Never miss a tax deadline"
              intro="The next key dates for Self Assessment, payroll and Making Tax Digital, kept up to date automatically. Plus free VAT and take-home pay calculators."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                to="/tools#vat"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 hover:border-gold/50"
              >
                <Calculator className="h-5 w-5 text-gold-300" aria-hidden />
                <span className="font-semibold">VAT calculator</span>
                <ArrowRight className="ml-auto h-4 w-4 text-slate-400 group-hover:text-gold-300" />
              </Link>
              <Link
                to="/tools#take-home"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 hover:border-gold/50"
              >
                <Calculator className="h-5 w-5 text-gold-300" aria-hidden />
                <span className="font-semibold">Take-home pay</span>
                <ArrowRight className="ml-auto h-4 w-4 text-slate-400 group-hover:text-gold-300" />
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-ink-800/60 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-slate-300">Coming up</h3>
              <Link to="/tools#deadlines" className="text-sm font-semibold text-gold-300 hover:text-gold-400">
                All dates
              </Link>
            </div>
            <DeadlineList count={4} light />
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <section className="py-20 sm:py-24">
        <Container>
          {/* The widget brings its own "What our customers say" heading */}
          <p className="eyebrow flex justify-center">Client reviews on Google</p>
          <div className="mt-4">
            <ReviewsWidget />
          </div>
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-card">
            <p className="font-serif text-lg font-semibold text-ink">Worked with us? We'd love your feedback</p>
            <p className="mt-1 text-sm text-slate-600">Leave a review on Trustpilot. It takes a minute and helps other businesses choose.</p>
            <TrustpilotWidget className="mt-4" />
          </div>
        </Container>
      </section>

      {/* Insights */}
      <section className="bg-stone-50 py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Insights"
              title="Guides for business owners"
              intro="Plain-English explanations of the tax rules that affect you."
            />
            <Button to="/insights" variant="outline" className="shrink-0">
              All insights <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ + visit */}
      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="FAQs" title="Common questions" />
            <FaqList items={allFaqs.filter((_, i) => [0, 5, 6, 8, 9].includes(i))} defaultOpen={0} className="mt-8" />
            <Link to="/faq" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-ink hover:text-gold-600">
              See all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <aside className="card h-fit overflow-hidden">
            <img src="/accounts.webp" alt="" className="h-44 w-full object-cover" loading="lazy" />
            <div className="p-7">
              <h3 className="text-xl font-semibold text-ink">Visit our office</h3>
              <p className="mt-3 flex gap-2.5 leading-relaxed text-slate-600">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden />
                <span>
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.town} {site.address.postcode}
                </span>
              </p>
              <dl className="mt-5 space-y-1.5 text-[15px]">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt className="text-slate-600">{h.days}</dt>
                    <dd className="font-medium text-ink">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/contact" size="sm">
                  Contact us
                </Button>
                <Button href={mapsLink} target="_blank" rel="noopener noreferrer" variant="outline" size="sm">
                  Find us on Google
                </Button>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  )
}
