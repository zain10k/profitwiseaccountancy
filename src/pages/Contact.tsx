import { useSearchParams } from 'react-router-dom'
import { Clock, Instagram, Linkedin, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { ContactForm } from '@/components/ContactForm'
import { FaqList } from '@/components/FaqList'
import { TrustpilotWidget } from '@/components/TrustpilotWidget'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { site, mapsEmbed, mapsLink } from '@/config/site'
import { faqGroups } from '@/data/faqs'
import { useOfficeOpen } from '@/hooks/useOfficeOpen'

export function Contact() {
  const [params] = useSearchParams()
  const initialType = params.get('type') === 'consultation' ? 'consultation' : 'message'
  const open = useOfficeOpen()
  const contactFaqs = faqGroups.find((g) => g.id === 'contact')?.items ?? []

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Contact' }]}
        eyebrow="Contact us"
        title="Let's talk about your business"
        subtitle={`Call, email or send us a message. We reply to every enquiry ${site.responseTime}, and your first consultation is free.`}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          <ContactForm key={initialType} initialType={initialType} />

          <aside className="space-y-5">
            <div className="card divide-y divide-stone-200">
              <a href={site.phoneHref} className="group flex gap-4 p-6 hover:bg-stone-50">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                <span>
                  <span className="block text-sm text-slate-500">Call us</span>
                  <span className="block text-lg font-semibold text-ink group-hover:text-gold-600">{site.phone}</span>
                </span>
              </a>
              <a href={`mailto:${site.email}`} className="group flex gap-4 p-6 hover:bg-stone-50">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-sm text-slate-500">Email us</span>
                  <span className="block break-all font-semibold text-ink group-hover:text-gold-600">{site.email}</span>
                </span>
              </a>
              <div className="flex gap-4 p-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                <div>
                  <p className="text-sm text-slate-500">Visit us</p>
                  <address className="not-italic font-semibold leading-relaxed text-ink">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.town} {site.address.postcode}
                  </address>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:text-ink"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden /> Find us on Google
                  </a>
                </div>
              </div>
              <div className="flex gap-4 p-6">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                <div className="flex-1">
                  <p className="flex items-center justify-between text-sm text-slate-500">
                    Opening hours
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-semibold',
                        open ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-slate-600'
                      )}
                    >
                      {open ? 'Open now' : 'Closed now'}
                    </span>
                  </p>
                  <dl className="mt-2 space-y-1 text-[15px]">
                    {site.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4">
                        <dt className="text-slate-600">{h.days}</dt>
                        <dd className="font-medium text-ink">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
            <Button href={site.linkedin} target="_blank" rel="noopener noreferrer" variant="outline" className="w-full">
              <Linkedin className="h-4 w-4" /> Follow us on LinkedIn
            </Button>
            <Button href={site.instagram} target="_blank" rel="noopener noreferrer" variant="outline" className="w-full">
              <Instagram className="h-4 w-4" /> Follow us on Instagram
            </Button>
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="text-sm font-medium text-ink">Already a client? Review us on Trustpilot</p>
              <TrustpilotWidget className="mt-3" />
            </div>
          </aside>
        </Container>
      </section>

      <section aria-label="Map" className="border-y border-stone-200">
        <iframe
          title={`Map showing ${site.name}, ${site.address.town}`}
          src={mapsEmbed}
          className="block h-[380px] w-full grayscale-[30%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQs" title="Before you get in touch" />
          <FaqList items={contactFaqs} className="mt-10" />
        </Container>
      </section>
    </>
  )
}
