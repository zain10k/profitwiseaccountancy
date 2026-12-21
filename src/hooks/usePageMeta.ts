import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, fullTitle, metaFor } from '@/config/pageMeta'

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value)
}

/**
 * Sets the tab title, description and share tags for the current page from
 * src/config/pageMeta.ts. Called once, in Layout.
 */
export function usePageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = metaFor(pathname)
    const title = fullTitle(meta)
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`
    document.title = title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('link[rel="canonical"]', 'href', url)
  }, [pathname])
}
