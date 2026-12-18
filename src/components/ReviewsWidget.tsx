import { ArrowUpRight, Star } from 'lucide-react'
import { mapsLink } from '@/config/site'
import { googleRating, googleReviews } from '@/data/reviews'

function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-gold" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} fill-current`} />
      ))}
    </span>
  )
}

/**
 * Our Google rating and a few reviews from the Barking Google Business listing.
 * Static on purpose: no third-party script, no view limits, nothing to load.
 * The reviews themselves live in src/data/reviews.ts.
 */
export function ReviewsWidget() {
  return (
    <div>
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-4">
          <span className="font-serif text-5xl font-semibold text-ink">{googleRating.score.toFixed(1)}</span>
          <span>
            <Stars className="h-5 w-5" />
            <span className="mt-1 block text-sm text-slate-600">
              From {googleRating.count} reviews on Google
              <span className="sr-only">, rated {googleRating.score.toFixed(1)} out of 5</span>
            </span>
          </span>
        </div>
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold/60 underline-offset-4 hover:decoration-gold"
        >
          Read all reviews on Google
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {googleReviews.map((r) => (
          <li key={r.name} className="card flex flex-col p-6">
            <Stars />
            <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-slate-700">“{r.text}”</blockquote>
            <p className="mt-5 text-sm">
              <span className="font-semibold text-ink">{r.name}</span>
              <span className="text-slate-500"> · Google review, {r.when}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
