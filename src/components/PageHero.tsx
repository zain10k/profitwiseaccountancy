import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { cn } from '@/utils/cn'

interface Crumb {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  /** Trail shown above the title; "Home" is added automatically */
  breadcrumbs?: Crumb[]
  /** Extra content below the subtitle (buttons, facts) */
  children?: ReactNode
  /** Optional image shown to the right on large screens */
  image?: string
  className?: string
}

export function PageHero({ eyebrow, title, subtitle, breadcrumbs, children, image, className }: PageHeroProps) {
  return (
    <section className={cn('relative overflow-hidden bg-ink text-white', className)}>
      <div className="bg-grid-ink absolute inset-0" aria-hidden />
      <div
        className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />
      <Container
        className={cn(
          'relative grid items-center gap-10 py-14 sm:py-16 lg:py-20',
          image && 'lg:grid-cols-[1.2fr_1fr]'
        )}
      >
        <div className="max-w-3xl">
          {breadcrumbs && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
                <li>
                  <Link to="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                {breadcrumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    {c.to ? (
                      <Link to={c.to} className="hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-slate-200" aria-current="page">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow && <p className="eyebrow eyebrow-light mb-4">{eyebrow}</p>}
          <h1 className="text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="hidden lg:block">
            <img
              src={image}
              alt=""
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/10"
              loading="eager"
            />
          </div>
        )}
      </Container>
    </section>
  )
}
