import { Award, Cloud, Heart, MapPin, Shield, TrendingUp, UserRound, Zap } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { LogoStrip } from '@/components/LogoStrip'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { site, mapsLink } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const values = [
  {
    icon: Shield,
    title: 'Integrity first',
    text: 'Honest, transparent advice that is always in your interest, backed by professional and ethical standards.',
  },
  {
    icon: Award,
    title: 'Getting it right',
    text: 'Accurate work, filed on time. We keep our knowledge current as tax law and HMRC practice change.',
  },
  {
    icon: Heart,
    title: 'Client-centred',
    text: 'We take time to understand your business and goals, and tailor what we do to fit.',
  },
  {
    icon: TrendingUp,
    title: 'Forward-thinking',
    text: 'We look ahead, so you can plan for tax bills, spot opportunities and avoid problems early.',
  },
]

const howWeWork = [
  {
    icon: UserRound,
    title: 'A dedicated accountant',
    text: 'Every client has a named accountant who knows their business. You can call or email them directly.',
  },
  {
    icon: Cloud,
    title: 'Cloud accounting',
    text: 'We use Xero, QuickBooks and Sage so your figures are always up to date and you can see them anytime.',
  },
  {
    icon: Zap,
    title: 'Proactive, not reactive',
    text: 'We remind you about deadlines well in advance and flag tax-saving opportunities during the year, not after it.',
  },
]

export function About() {
  usePageMeta(
    'About Us',
    `${site.name} is a qualified accountancy practice in Barking, East London, helping small businesses, sole traders and landlords.`
  )

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'About' }]}
        eyebrow="About us"
        title="Qualified accountants who know your business"
        subtitle="ProfitWise is an accountancy practice in Barking, East London. We help small businesses, sole traders and landlords stay compliant, pay the right tax and plan with confidence."
        image="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200"
      />

      {/* Story */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our story" title="Professional accounting, without the jargon" />
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-slate-700">
              <p>
                {site.name} was founded to make professional accounting accessible to businesses of every size. We
                believe every business owner deserves expert financial guidance, explained clearly and delivered without
                fuss.
              </p>
              <p>
                We combine the personal service of a local practice with modern cloud software, so you get accurate,
                up-to-date figures and an accountant you can actually talk to.
              </p>
              <p>
                We've helped start-ups get off the ground, guided growing businesses through expansion and supported
                established companies in tightening up their finances. Your success is what drives us.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <div className="card flex gap-5 p-6">
              <img src="/ifa.png" alt="Institute of Financial Accountants" className="h-16 w-16 shrink-0 object-contain" loading="lazy" />
              <div>
                <h3 className="text-lg font-semibold">Professionally qualified</h3>
                <p className="mt-1 leading-relaxed text-slate-600">
                  Our accountants hold AFA (Institute of Financial Accountants) and MIPA (Institute of Public
                  Accountants) designations and follow their codes of ethics and continuing professional development.
                </p>
              </div>
            </div>
            <div className="card flex gap-5 p-6">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gold-50 ring-1 ring-gold/20">
                <MapPin className="h-7 w-7 text-gold-600" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold">Based in Barking</h3>
                <p className="mt-1 leading-relaxed text-slate-600">
                  Our office is at {site.address.line1}, {site.address.line2}, {site.address.town}. We work with clients
                  in person across East London and Essex, and online across the UK.
                </p>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-gold-600 hover:text-ink">
                  Find us on Google
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="bg-stone-50 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="How we work" title="What it's like to work with us" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {howWeWork.map((h) => (
              <div key={h.title} className="card p-7">
                <h.icon className="h-7 w-7 text-gold-600" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{h.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-ink py-16 text-white sm:py-20">
        <Container>
          <SectionHeading light eyebrow="Our values" title="The principles behind our work" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="border-t border-white/15 pt-6">
                <v.icon className="h-6 w-6 text-gold-300" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <LogoStrip />

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <SectionHeading
            title="Ready to meet your new accountant?"
            intro="Book a free, no-obligation consultation at our office, by phone or on a video call."
          />
          <div className="flex flex-wrap gap-3">
            <Button to="/contact?type=consultation" size="lg">
              Book a consultation
            </Button>
            <Button to="/pricing" variant="outline" size="lg">
              See pricing
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
