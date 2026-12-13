import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Clock, Phone } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { ArticleCard } from '@/components/Cards'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { articles, formatDate, getArticle, type Block } from '@/data/articles'
import { getService } from '@/data/services'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { NotFound } from '@/pages/NotFound'

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case 'h2':
      return <h2 key={i}>{block.text}</h2>
    case 'p':
      return <p key={i}>{block.text}</p>
    case 'ul':
      return (
        <ul key={i}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'table':
      return (
        <div key={i} className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export function Article() {
  const { slug = '' } = useParams()
  const article = getArticle(slug)
  usePageMeta(article?.title ?? 'Article not found', article?.summary)

  if (!article) return <NotFound />

  const service = article.relatedService ? getService(article.relatedService) : undefined
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Insights', to: '/insights' }, { label: article.category }]}
        title={article.title}
        subtitle={article.summary}
      >
        <p className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span>By {site.name}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.published}>{formatDate(article.published)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {article.readMinutes} min read
          </span>
        </p>
      </PageHero>

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_320px] lg:gap-16">
        <article className="prose-site max-w-3xl">{article.body.map(renderBlock)}</article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl bg-ink p-6 text-white">
            <p className="font-serif text-xl font-semibold text-white">Need help with this?</p>
            <p className="mt-2 text-slate-300">
              Talk it through with a qualified accountant. The first consultation is free.
            </p>
            <Button to="/contact?type=consultation" className="mt-5 w-full">
              Book a consultation
            </Button>
            <a href={site.phoneHref} className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-300 hover:text-white">
              <Phone className="h-4 w-4 text-gold-300" aria-hidden /> {site.phone}
            </a>
          </div>
          {service && (
            <Link to={`/services/${service.id}`} className="card group block p-6 hover:border-gold/50">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Related service</p>
              <p className="mt-2 flex items-center gap-2 font-semibold text-ink group-hover:text-gold-600">
                <service.icon className="h-4 w-4 text-gold-600" aria-hidden /> {service.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{service.shortDescription}</p>
            </Link>
          )}
        </aside>
      </Container>

      <section className="bg-stone-50 py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl font-semibold sm:text-3xl">More insights</h2>
            <Link to="/insights" className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-gold-600">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
