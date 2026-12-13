import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Phone, Users, type LucideIcon } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { allServices } from '@/data/services'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { FAQ } from '@/data/serviceFaqs'
import type { Benefit } from '@/data/serviceBenefits'

export interface ServiceProcess {
  number: string
  title: string
  description: string
}

interface ServicePageTemplateProps {
  heroImage: string
  title: string
  subtitle: string
  overviewTitle: string
  overviewParagraphs: string[]
  targetAudience: string
  includedItems: string[]
  benefits: Benefit[]
  process: ServiceProcess[]
  faqs: FAQ[]
  ServiceIcon: LucideIcon
}

export function ServicePageTemplate({
  heroImage,
  title,
  subtitle,
  overviewTitle,
  overviewParagraphs,
  targetAudience,
  includedItems,
  benefits,
  process,
  faqs,
  ServiceIcon,
}: ServicePageTemplateProps) {
  usePageMeta(title, subtitle)
  // Each service has its own image, so it identifies the current page
  const others = allServices.filter((s) => s.image !== heroImage).slice(0, 6)

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: title }]}
        title={title}
        subtitle={subtitle}
        image={heroImage}
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/pricing#quote">Get a fixed-fee quote</Button>
          <Button href={site.phoneHref} variant="outline-light">
            <Phone className="h-4 w-4" /> {site.phone}
          </Button>
        </div>
      </PageHero>

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div className="min-w-0">
          {/* Overview */}
          <section>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold/20">
                <ServiceIcon className="h-5 w-5" aria-hidden />
              </span>
              <p className="eyebrow">Overview</p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold">{overviewTitle}</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-slate-700">
              {overviewParagraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex gap-4 rounded-2xl border border-gold/30 bg-gold-50 p-6">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
              <div>
                <h3 className="font-sans text-base font-semibold text-ink">Who it's for</h3>
                <p className="mt-1 leading-relaxed text-slate-700">{targetAudience}</p>
              </div>
            </div>
          </section>

          {/* Included */}
          <section className="mt-16">
            <h2 className="text-2xl font-semibold sm:text-3xl">What's included</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                  <span className="font-medium text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Benefits */}
          <section className="mt-16">
            <h2 className="text-2xl font-semibold sm:text-3xl">How it helps your business</h2>
            <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {benefits.map((b) => (
                <div key={b.title}>
                  <b.icon className="h-6 w-6 text-gold-600" aria-hidden />
                  <h3 className="mt-3 text-lg font-semibold">{b.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-600">{b.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Process */}
          <section className="mt-16">
            <h2 className="text-2xl font-semibold sm:text-3xl">How we work</h2>
            <ol className="mt-6 space-y-0">
              {process.map((step, i) => (
                <li key={step.number} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < process.length - 1 && (
                    <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-stone-200" aria-hidden />
                  )}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-sm font-semibold text-gold-300">
                    {step.number}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-sans text-lg font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQs */}
          {faqs.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-semibold sm:text-3xl">Frequently asked questions</h2>
              <FaqList items={faqs} defaultOpen={0} className="mt-6" />
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl bg-ink p-7 text-white">
            <h2 className="text-2xl font-semibold text-white">Get a fixed-fee quote</h2>
            <p className="mt-2 text-slate-300">
              Tell us about your business and we'll reply {site.responseTime} with a fixed monthly fee.
            </p>
            <div className="mt-6 space-y-3">
              <Button to="/pricing#quote" className="w-full">
                Get an instant estimate
              </Button>
              <Button to="/contact?type=consultation" variant="outline-light" className="w-full">
                Book a free consultation
              </Button>
            </div>
            <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-slate-300">
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 text-gold-300" aria-hidden /> {site.phone}
              </a>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold-300" aria-hidden /> {site.hoursShort}
              </p>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-slate-500">Other services</h2>
            <ul className="mt-3 divide-y divide-stone-200">
              {others.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.id}`}
                    className="group flex items-center justify-between py-3 text-[15px] font-medium text-ink hover:text-gold-600"
                  >
                    {s.menuTitle}
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-gold-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </>
  )
}
