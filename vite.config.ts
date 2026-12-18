import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { SITE_URL, fullTitle, notFoundMeta, pageMeta } from './src/config/pageMeta'
import { robotsTxt, sitemapXml } from './src/config/sitemap'

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Link previews (WhatsApp, LinkedIn, Facebook) and search engines read the HTML
 * before any JavaScript runs, so every page would show the home page's title.
 * After the build, write one HTML file per page (dist/pricing.html,
 * dist/services/tax.html, ...) with that page's title, description and URL.
 * Vercel serves them at /pricing etc. because vercel.json sets cleanUrls.
 *
 * Also writes 404.html (Vercel sends it, with a real 404 status, for any
 * address that has no file), sitemap.xml and robots.txt.
 */
function pageShareTags(): Plugin {
  let outDir = 'dist'
  return {
    name: 'page-share-tags',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const setAttr = (html: string, pattern: RegExp, value: string) => {
        if (!pattern.test(html)) throw new Error(`page-share-tags: ${pattern} not found in index.html`)
        return html.replace(pattern, `$1${escapeHtml(value)}$2`)
      }
      for (const [route, meta] of Object.entries(pageMeta)) {
        if (route === '/') continue
        const title = fullTitle(meta)
        const url = `${SITE_URL}${route}`
        let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
        html = setAttr(html, /(<meta name="description" content=")[^"]*(")/, meta.description)
        html = setAttr(html, /(<meta property="og:title" content=")[^"]*(")/, title)
        html = setAttr(html, /(<meta property="og:description" content=")[^"]*(")/, meta.description)
        html = setAttr(html, /(<meta property="og:url" content=")[^"]*(")/, url)
        html = setAttr(html, /(<meta name="twitter:title" content=")[^"]*(")/, title)
        html = setAttr(html, /(<meta name="twitter:description" content=")[^"]*(")/, meta.description)
        html = setAttr(html, /(<link rel="canonical" href=")[^"]*(")/, url)
        const file = path.join(outDir, `${route.slice(1)}.html`)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, html)
      }

      // The React app still shows its own "page not found" screen; this file
      // makes the status a real 404 and tells search engines to skip it.
      const notFound = setAttr(
        template.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle(notFoundMeta))}</title>`),
        /(<meta name="description" content=")[^"]*(")/,
        notFoundMeta.description,
      )
        .replace(/(<meta name="description"[^>]*>)/, '$1\n    <meta name="robots" content="noindex" />')
        .replace(/\s*<link rel="canonical"[^>]*>/, '')
        .replace(/\s*<meta property="og:url"[^>]*>/, '')
      fs.writeFileSync(path.join(outDir, '404.html'), notFound)
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml())
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt())
    },
  }
}

/**
 * The headers vercel.json sends with every page, so that `npm run preview`
 * behaves like the live site (a script the Content Security Policy would
 * block fails locally too).
 */
function liveSiteHeaders(): Record<string, string> {
  const config = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'vercel.json'), 'utf8')) as {
    headers?: { source: string; headers: { key: string; value: string }[] }[]
  }
  const everyPage = config.headers?.find((h) => h.source === '/(.*)')
  return Object.fromEntries((everyPage?.headers ?? []).map((h) => [h.key, h.value]))
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageShareTags()],
  preview: {
    headers: liveSiteHeaders(),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/pages': path.resolve(__dirname, './src/pages'),
      '@/hooks': path.resolve(__dirname, './src/hooks'),
      '@/utils': path.resolve(__dirname, './src/utils'),
      '@/store': path.resolve(__dirname, './src/store'),
      '@/services': path.resolve(__dirname, './src/services'),
      '@/types': path.resolve(__dirname, './src/types'),
      '@/assets': path.resolve(__dirname, './src/assets'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
