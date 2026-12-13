import type { ReactNode } from 'react'
import { PageHero } from '@/components/PageHero'
import { Container } from '@/components/ui/Container'
import { usePageMeta } from '@/hooks/usePageMeta'

interface LegalPageProps {
  title: string
  subtitle: string
  updated: string
  children: ReactNode
}

export function LegalPage({ title, subtitle, updated, children }: LegalPageProps) {
  usePageMeta(title, subtitle)
  return (
    <>
      <PageHero breadcrumbs={[{ label: title }]} title={title} subtitle={subtitle} />
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="mb-8 text-sm text-slate-500">Last updated: {updated}</p>
          <div className="prose-site [&>div>h2:first-child]:mt-0 [&>div]:mb-10">{children}</div>
        </Container>
      </section>
    </>
  )
}
