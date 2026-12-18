import app from '../../App.tsx?raw'
import { articles } from '@/data/articles'
import { metaFor, notFoundMeta, pageMeta } from '../pageMeta'

describe('pageMeta', () => {
  it('has a title and description for every route in App.tsx', () => {
    const routes = [...app.matchAll(/<Route path="([^"*:]+)"/g)].map((m) => m[1])
    expect(routes.length).toBeGreaterThan(15)
    for (const route of routes) {
      expect(pageMeta[route], route).toBeDefined()
      expect(pageMeta[route].description.length, route).toBeGreaterThan(20)
    }
  })

  it('covers every article', () => {
    for (const a of articles) expect(metaFor(`/insights/${a.slug}`).title).toBe(a.title)
  })

  it('ignores a trailing slash and falls back to "not found"', () => {
    expect(metaFor('/pricing/')).toBe(pageMeta['/pricing'])
    expect(metaFor('/nope')).toBe(notFoundMeta)
  })
})
