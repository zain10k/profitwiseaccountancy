/**
 * robots.txt and sitemap.xml, written into dist/ by the build (see
 * vite.config.ts). The sitemap lists every page in pageMeta, so a new page or
 * article is added to it automatically.
 *
 * Keep this file free of React imports: vite.config.ts loads it at build time.
 */
import { SITE_URL, pageMeta } from './pageMeta'
import { articles } from '../data/articles'

/** The page's full address. The home page keeps its trailing slash. */
export const pageUrl = (route: string) => (route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`)

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function sitemapXml(): string {
  const published = new Map(articles.map((a) => [`/insights/${a.slug}`, a.published]))
  const urls = Object.keys(pageMeta).map((route) => {
    const lastmod = published.get(route)
    return [
      '  <url>',
      `    <loc>${escapeXml(pageUrl(route))}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '  </url>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

export function robotsTxt(): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n')
}
