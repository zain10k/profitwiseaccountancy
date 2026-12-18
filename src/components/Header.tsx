import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  Calculator,
  CalendarClock,
  ChevronDown,
  Clock,
  HelpCircle,
  Mail,
  Menu,
  Newspaper,
  Phone,
  X,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { site } from '@/config/site'
import { allServices, serviceGroups } from '@/data/services'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { useOfficeOpen } from '@/hooks/useOfficeOpen'

type MenuId = 'services' | 'resources'

const resourceLinks = [
  { to: '/tools', label: 'Tax calculators', description: 'VAT and take-home pay calculators', icon: Calculator },
  { to: '/tools#deadlines', label: 'Tax deadlines', description: 'Upcoming HMRC and Companies House dates', icon: CalendarClock },
  { to: '/insights', label: 'Insights', description: 'Plain-English guides for business owners', icon: Newspaper },
  { to: '/faq', label: 'FAQs', description: 'How we work, fees and switching', icon: HelpCircle },
]

const simpleLinks = [
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function OpenBadge() {
  const open = useOfficeOpen()
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn('h-2 w-2 rounded-full', open ? 'bg-emerald-400' : 'bg-slate-500')} aria-hidden />
      {open ? 'Open now' : 'Closed now'} · {site.hoursShort}
    </span>
  )
}

export function Header() {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null)
  const closeTimer = useRef<number | null>(null)
  const location = useLocation()

  // Close menus whenever the page changes
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Stop the page scrolling behind the mobile menu
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const open = (id: MenuId) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setOpenMenu(id)
  }
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120)
  }

  const isServicesActive = location.pathname.startsWith('/services')
  const isResourcesActive = ['/tools', '/insights', '/faq'].some((p) => location.pathname.startsWith(p))

  const topLinkClass = (active: boolean) =>
    cn(
      'relative inline-flex h-10 items-center gap-1 rounded-md px-3 text-[15px] font-medium transition-colors',
      active ? 'text-gold-300' : 'text-slate-200 hover:text-white'
    )

  return (
    <>
      {/* Utility bar */}
      {/* Shown only where the mobile menu isn't, so the header is always at the top when the menu opens */}
      <div className="hidden bg-ink-950 text-[13px] text-slate-400 lg:block">
        <Container className="flex h-10 items-center justify-between gap-6">
          <p className="truncate">{site.credentials} · Barking, East London</p>
          <div className="flex shrink-0 items-center gap-6">
            <OpenBadge />
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-white lg:inline-flex">
              <Mail className="h-3.5 w-3.5" aria-hidden />
              {site.email}
            </a>
          </div>
        </Container>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/95 backdrop-blur supports-[backdrop-filter]:bg-ink/90">
        <Container className="flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="shrink-0" aria-label={`${site.name} home`}>
            <img src="/Logo-header.svg" alt={site.name} className="h-11 w-auto sm:h-12" width={176} height={56} />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => topLinkClass(isActive)}>
              Home
            </NavLink>

            <div className="relative" onMouseEnter={() => open('services')} onMouseLeave={scheduleClose}>
              <button
                type="button"
                className={topLinkClass(isServicesActive)}
                aria-expanded={openMenu === 'services'}
                aria-controls="menu-services"
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              >
                Services
                <ChevronDown className={cn('h-4 w-4 transition-transform', openMenu === 'services' && 'rotate-180')} />
              </button>
              {openMenu === 'services' && (
                <div id="menu-services" className="absolute left-1/2 top-full w-[min(860px,calc(100vw-2rem))] -translate-x-1/2 pt-3">
                  <div className="grid grid-cols-[1fr_1fr_1fr_220px] gap-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-lift">
                    {serviceGroups.map((group) => (
                      <div key={group}>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{group}</p>
                        <ul className="space-y-1">
                          {allServices
                            .filter((s) => s.group === group)
                            .map((s) => (
                              <li key={s.id}>
                                <Link
                                  to={`/services/${s.id}`}
                                  className="group flex items-start gap-2.5 rounded-lg p-2 -mx-2 hover:bg-stone-50"
                                >
                                  <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden />
                                  <span>
                                    <span className="block text-sm font-semibold text-ink group-hover:text-gold-600">
                                      {s.menuTitle}
                                    </span>
                                    <span className="block text-[13px] leading-snug text-slate-500">
                                      {s.shortDescription}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                    <div className="flex flex-col justify-between rounded-xl bg-ink p-5 text-white">
                      <div>
                        <p className="font-serif text-lg font-semibold leading-snug text-white">Not sure what you need?</p>
                        <p className="mt-2 text-sm text-slate-300">
                          Book a free, no-obligation consultation and we'll recommend the right package.
                        </p>
                      </div>
                      <Link
                        to="/contact?type=consultation"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold-400"
                      >
                        Book a consultation <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                    <div className="col-span-4 -mb-2 border-t border-stone-200 pt-3">
                      <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-gold-600">
                        View all services <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/pricing" className={({ isActive }) => topLinkClass(isActive)}>
              Pricing
            </NavLink>

            <div className="relative" onMouseEnter={() => open('resources')} onMouseLeave={scheduleClose}>
              <button
                type="button"
                className={topLinkClass(isResourcesActive)}
                aria-expanded={openMenu === 'resources'}
                aria-controls="menu-resources"
                onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              >
                Resources
                <ChevronDown className={cn('h-4 w-4 transition-transform', openMenu === 'resources' && 'rotate-180')} />
              </button>
              {openMenu === 'resources' && (
                <div id="menu-resources" className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
                  <ul className="rounded-2xl border border-stone-200 bg-white p-3 shadow-lift">
                    {resourceLinks.map((r) => (
                      <li key={r.to}>
                        <Link to={r.to} className="group flex items-start gap-3 rounded-lg p-3 hover:bg-stone-50">
                          <r.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                          <span>
                            <span className="block text-sm font-semibold text-ink group-hover:text-gold-600">{r.label}</span>
                            <span className="block text-[13px] text-slate-500">{r.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <NavLink to="/about" className={({ isActive }) => topLinkClass(isActive)}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => topLinkClass(isActive)}>
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-white hover:bg-white/5 xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-gold-300" aria-hidden />
              {site.phone}
            </a>
            <Button to="/pricing#quote" size="sm" className="hidden sm:inline-flex">
              Get a quote
            </Button>
            <a
              href={site.phoneHref}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 sm:hidden"
              aria-label={`Call ${site.phone}`}
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </Container>
      </header>

        {/* Mobile menu. It sits outside <header>, whose backdrop blur would
            otherwise trap this fixed panel inside the header's own box. */}
        {mobileOpen && (
          <div className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-white/10 bg-ink lg:hidden">
            <Container className="flex min-h-full flex-col py-4">
              <nav className="flex-1" aria-label="Mobile">
                <MobileLink to="/" label="Home" />
                <MobileSection
                  label="Services"
                  open={mobileSection === 'services'}
                  onToggle={() => setMobileSection(mobileSection === 'services' ? null : 'services')}
                >
                  {allServices.map((s) => (
                    <MobileSubLink key={s.id} to={`/services/${s.id}`} label={s.menuTitle} />
                  ))}
                  <MobileSubLink to="/services" label="All services" strong />
                </MobileSection>
                {simpleLinks.slice(0, 1).map((l) => (
                  <MobileLink key={l.to} {...l} />
                ))}
                <MobileSection
                  label="Resources"
                  open={mobileSection === 'resources'}
                  onToggle={() => setMobileSection(mobileSection === 'resources' ? null : 'resources')}
                >
                  {resourceLinks.map((r) => (
                    <MobileSubLink key={r.to} to={r.to} label={r.label} />
                  ))}
                </MobileSection>
                {simpleLinks.slice(1).map((l) => (
                  <MobileLink key={l.to} {...l} />
                ))}
              </nav>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                <Button to="/pricing#quote" className="w-full" size="lg">
                  Get a quote
                </Button>
                <Button href={site.phoneHref} variant="outline-light" className="w-full" size="lg">
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </Button>
                <p className="flex items-center justify-center gap-2 pt-2 text-sm text-slate-400">
                  <Clock className="h-4 w-4" aria-hidden /> <OpenBadge />
                </p>
              </div>
            </Container>
          </div>
        )}
    </>
  )
}

function MobileLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'flex h-14 items-center border-b border-white/10 text-lg font-medium',
          isActive ? 'text-gold-300' : 'text-white'
        )
      }
    >
      {label}
    </NavLink>
  )
}

function MobileSection({
  label,
  open,
  onToggle,
  children,
}: {
  label: string
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex h-14 w-full items-center justify-between text-lg font-medium text-white"
      >
        {label}
        <ChevronDown className={cn('h-5 w-5 text-slate-400 transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  )
}

function MobileSubLink({ to, label, strong }: { to: string; label: string; strong?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        'block rounded-md py-2.5 pl-4 text-[15px]',
        strong ? 'font-semibold text-gold-300' : 'text-slate-300 hover:text-white'
      )}
    >
      {label}
    </Link>
  )
}
