import { describe, expect, it } from 'vitest'
import { SITE_URL, pageMeta } from '../pageMeta'
import { pageUrl, robotsTxt, sitemapXml } from '../sitemap'
import { articles } from '../../data/articles'
import vercelJson from '../../../vercel.json?raw'

const locs = [...sitemapXml().matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

describe('sitemap.xml', () => {
  it('lists every page once, with its full address', () => {
    expect(locs).toHaveLength(Object.keys(pageMeta).length)
    expect(new Set(locs).size).toBe(locs.length)
    for (const route of Object.keys(pageMeta)) expect(locs).toContain(pageUrl(route))
  })

  it('uses https://www addresses with no trailing slash except the home page', () => {
    for (const loc of locs) expect(loc.startsWith(`${SITE_URL}/`)).toBe(true)
    expect(locs).toContain(`${SITE_URL}/`)
    expect(locs.filter((l) => l.endsWith('/'))).toEqual([`${SITE_URL}/`])
  })

  it('gives each article its publish date', () => {
    const xml = sitemapXml()
    for (const a of articles) {
      expect(xml).toContain(`<loc>${SITE_URL}/insights/${a.slug}</loc>\n    <lastmod>${a.published}</lastmod>`)
    }
  })
})

describe('robots.txt', () => {
  it('allows crawling and points to the sitemap', () => {
    expect(robotsTxt()).toContain('User-agent: *\nAllow: /')
    expect(robotsTxt()).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`)
  })
})

describe('vercel.json', () => {
  const config = JSON.parse(vercelJson) as {
    rewrites?: unknown[]
    redirects?: { source: string; destination: string }[]
  }

  it('has no catch-all rewrite, so unknown addresses get a real 404', () => {
    expect(config.rewrites ?? []).toEqual([])
  })

  it('redirects old service addresses to pages that exist', () => {
    const redirect = config.redirects?.find((r) => r.destination === '/services/:service')
    const names = redirect?.source.match(/\(([^)]+)\)/)?.[1].split('|') ?? []
    expect(names.length).toBeGreaterThan(0)
    for (const name of names) expect(pageMeta).toHaveProperty([`/services/${name}`])
  })
})
