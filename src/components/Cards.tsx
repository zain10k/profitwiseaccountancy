import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { Service } from '@/data/services'
import type { Package } from '@/config/pricing'
import { formatDate, type Article } from '@/data/articles'
import { Button } from '@/components/ui/Button'

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-lift"
    >
      <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold/20">
        <service.icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="text-xl font-semibold text-ink">{service.title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-slate-600">{service.shortDescription}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-gold-600">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}

export function PackageCard({ pkg, compact = false }: { pkg: Package; compact?: boolean }) {
  return (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-2xl border p-7',
        pkg.featured ? 'border-ink bg-ink text-white shadow-lift' : 'border-stone-200 bg-white shadow-card'
      )}
    >
      {pkg.featured && (
        <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
          Most popular
        </span>
      )}
      <h3 className={cn('text-xl font-semibold', pkg.featured ? 'text-white' : 'text-ink')}>{pkg.name}</h3>
      <p className={cn('mt-1 text-sm', pkg.featured ? 'text-slate-300' : 'text-slate-500')}>{pkg.forWho}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className={cn('text-sm', pkg.featured ? 'text-slate-300' : 'text-slate-500')}>from</span>
        <span className={cn('tabular font-serif text-4xl font-semibold', pkg.featured ? 'text-white' : 'text-ink')}>
          £{pkg.monthlyFrom}
        </span>
        <span className={cn('text-sm', pkg.featured ? 'text-slate-300' : 'text-slate-500')}>/ month</span>
      </p>
      {!compact && (
        <ul className="mt-6 flex-1 space-y-2.5 text-[15px]">
          {pkg.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Check className={cn('mt-0.5 h-4 w-4 shrink-0', pkg.featured ? 'text-gold-300' : 'text-gold-600')} aria-hidden />
              <span className={pkg.featured ? 'text-slate-200' : 'text-slate-700'}>{f}</span>
            </li>
          ))}
        </ul>
      )}
      <Button
        to={`/pricing?package=${pkg.id}#quote`}
        variant={pkg.featured ? 'primary' : 'outline'}
        className={cn('w-full', compact ? 'mt-6' : 'mt-8')}
      >
        Get a quote
      </Button>
    </div>
  )
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      to={`/insights/${article.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-card transition hover:border-gold/50 hover:shadow-lift"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{article.category}</p>
      <h3 className="mt-3 text-xl font-semibold leading-snug text-ink group-hover:text-gold-600">{article.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-slate-600">{article.summary}</p>
      <p className="mt-5 flex items-center gap-3 text-sm text-slate-500">
        <time dateTime={article.published}>{formatDate(article.published)}</time>
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" aria-hidden /> {article.readMinutes} min read
        </span>
      </p>
    </Link>
  )
}
