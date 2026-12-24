import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Clock, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { site, mapsLink } from '@/config/site'
import { allServices } from '@/data/services'

const companyLinks = [
  { to: '/about', label: 'About us' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/partners', label: 'Software & partners' },
  { to: '/contact', label: 'Contact us' },
  { to: '/contact?type=consultation', label: 'Book a consultation' },
]

const resourceLinks = [
  { to: '/tools', label: 'Tax calculators' },
  { to: '/tools#deadlines', label: 'Tax deadlines' },
  { to: '/insights', label: 'Insights' },
  { to: '/faq', label: 'FAQs' },
]

function FooterCta() {
  return (
    <section className="border-b border-white/10">
      <Container className="flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Talk to a qualified accountant</h2>
          <p className="mt-2 max-w-xl text-slate-300">
            Free initial consultation, fixed fees agreed up front and a reply {site.responseTime}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/pricing#quote" size="lg">
            Get a quote <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href={site.phoneHref} variant="outline-light" size="lg">
            <Phone className="h-4 w-4" /> {site.phone}
          </Button>
        </div>
      </Container>
    </section>
  )
}

export function Footer() {
  const { pathname } = useLocation()
  const showCta = pathname !== '/contact'

  return (
    <footer className="bg-ink text-slate-400">
      {showCta && <FooterCta />}
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.8fr_1.6fr]">
        <div className="space-y-5">
          <Link to="/" aria-label={`${site.name} home`} className="inline-block">
            <img src="/Logo.svg" alt={site.name} className="h-14 w-auto" width={176} height={56} loading="lazy" />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed">
            Accounts, tax, bookkeeping and payroll for small businesses, sole traders and landlords across London and
            the UK.
          </p>
          <div className="flex items-center gap-4">
            <img src="/ifa-badge.png" alt="Member of the Institute of Financial Accountants" className="h-16 w-auto shrink-0 rounded-lg bg-white px-2.5 py-2" width={104} height={64} loading="lazy" />
            <p className="text-xs leading-snug text-slate-400">{site.credentials}</p>
          </div>
        </div>

        <FooterColumn title="Services">
          {allServices.slice(0, 7).map((s) => (
            <FooterLink key={s.id} to={`/services/${s.id}`}>
              {s.menuTitle}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Company">
          {companyLinks.map((l) => (
            <FooterLink key={l.to} to={l.to}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Resources">
          {resourceLinks.map((l) => (
            <FooterLink key={l.to} to={l.to}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <div>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-white">Visit or call</h2>
          <ul className="space-y-3.5 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.town} {site.address.postcode}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <span>{site.hoursShort}</span>
            </li>
            <li className="flex gap-3">
              <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Follow us on LinkedIn
              </a>
            </li>
            <li className="flex gap-3">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Follow us on Instagram
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav className="-my-1.5 flex flex-wrap gap-x-5 [&>a]:py-1.5" aria-label="Legal">
            <Link to="/privacy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms &amp; conditions
            </Link>
            <Link to="/cookies" className="hover:text-white">
              Cookie policy
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-white">{title}</h2>
      <ul className="space-y-1 text-sm">{children}</ul>
    </div>
  )
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="inline-block py-1 hover:text-white">
        {children}
      </Link>
    </li>
  )
}
