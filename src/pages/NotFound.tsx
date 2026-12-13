import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const popular = [
  { to: '/services', label: 'Our services' },
  { to: '/pricing', label: 'Pricing and quotes' },
  { to: '/tools', label: 'Tax calculators' },
  { to: '/contact', label: 'Contact us' },
]

export function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-2xl text-center">
        <p className="font-serif text-7xl font-semibold text-gold">404</p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">We couldn't find that page</h1>
        <p className="mt-4 text-lg text-slate-600">
          It may have moved or no longer exists. Try one of these instead, or call us on{' '}
          <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-2">
            {site.phone}
          </a>
          .
        </p>
        <ul className="mx-auto mt-8 grid max-w-md gap-2 text-left">
          {popular.map((p) => (
            <li key={p.to}>
              <Link
                to={p.to}
                className="flex items-center justify-between rounded-lg border border-stone-200 bg-white px-4 py-3 font-medium text-ink hover:border-gold/50"
              >
                {p.label} <ArrowRight className="h-4 w-4 text-gold-600" />
              </Link>
            </li>
          ))}
        </ul>
        <Button to="/" className="mt-8">
          Back to the home page
        </Button>
      </Container>
    </section>
  )
}
