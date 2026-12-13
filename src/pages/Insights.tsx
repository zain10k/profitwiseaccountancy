import { useState } from 'react'
import { PageHero } from '@/components/PageHero'
import { ArticleCard } from '@/components/Cards'
import { Container } from '@/components/ui/Container'
import { cn } from '@/utils/cn'
import { articles } from '@/data/articles'
import { usePageMeta } from '@/hooks/usePageMeta'

export function Insights() {
  usePageMeta('Insights', 'Plain-English guides to UK tax, Making Tax Digital and running a small business.')
  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category)))]
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? articles : articles.filter((a) => a.category === active)

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Insights' }]}
        eyebrow="Insights"
        title="Guides for business owners"
        subtitle="Plain-English explanations of the tax rules and deadlines that affect you, from our accountants."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by topic">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-medium transition',
                  active === c ? 'border-ink bg-ink text-white' : 'border-stone-200 bg-white text-slate-700 hover:border-stone-300'
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
