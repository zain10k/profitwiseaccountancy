import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import { Layout } from '@/components/Layout'

// Each page is its own chunk, loaded when first visited
const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })))
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })))
const Services = lazy(() => import('@/pages/Services').then((m) => ({ default: m.Services })))
const Pricing = lazy(() => import('@/pages/Pricing').then((m) => ({ default: m.Pricing })))
const Tools = lazy(() => import('@/pages/Tools').then((m) => ({ default: m.Tools })))
const Insights = lazy(() => import('@/pages/Insights').then((m) => ({ default: m.Insights })))
const Article = lazy(() => import('@/pages/Article').then((m) => ({ default: m.Article })))
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })))
const Partners = lazy(() => import('@/pages/Partners').then((m) => ({ default: m.Partners })))
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))
const Faq = lazy(() => import('@/pages/Faq').then((m) => ({ default: m.Faq })))
const Privacy = lazy(() => import('@/pages/Privacy').then((m) => ({ default: m.Privacy })))
const Terms = lazy(() => import('@/pages/Terms').then((m) => ({ default: m.Terms })))
const Cookies = lazy(() => import('@/pages/Cookies').then((m) => ({ default: m.Cookies })))

// Individual service pages
const Tax = lazy(() => import('@/pages/services/Tax').then((m) => ({ default: m.Tax })))
const Bookkeeping = lazy(() => import('@/pages/services/Bookkeeping').then((m) => ({ default: m.Bookkeeping })))
const VatInvestigation = lazy(() => import('@/pages/services/VatInvestigation').then((m) => ({ default: m.VatInvestigation })))
const Payroll = lazy(() => import('@/pages/services/Payroll').then((m) => ({ default: m.Payroll })))
const Management = lazy(() => import('@/pages/services/Management').then((m) => ({ default: m.Management })))
const Advisory = lazy(() => import('@/pages/services/Advisory').then((m) => ({ default: m.Advisory })))
const Formation = lazy(() => import('@/pages/services/Formation').then((m) => ({ default: m.Formation })))
const SelfAssessment = lazy(() => import('@/pages/services/SelfAssessment').then((m) => ({ default: m.SelfAssessment })))
const WillsTrustProbate = lazy(() => import('@/pages/services/WillsTrustProbate').then((m) => ({ default: m.WillsTrustProbate })))

/**
 * Scrolls to the top on every page change, or to the #section in the URL.
 * Pages load lazily, so it waits briefly for a #section to appear.
 */
function ScrollManager() {
  const { pathname, hash, search } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0
    const timer = window.setInterval(() => {
      const el = document.getElementById(id)
      if (el || ++tries > 40) {
        window.clearInterval(timer)
        if (el) el.scrollIntoView({ block: 'start' })
        else window.scrollTo(0, 0)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [pathname, hash, search])

  return null
}

const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-gold/25 border-t-gold" />
  </div>
)

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/tax" element={<Tax />} />
            <Route path="/services/bookkeeping" element={<Bookkeeping />} />
            <Route path="/services/vat-investigation" element={<VatInvestigation />} />
            <Route path="/services/payroll" element={<Payroll />} />
            <Route path="/services/management" element={<Management />} />
            <Route path="/services/advisory" element={<Advisory />} />
            <Route path="/services/formation" element={<Formation />} />
            <Route path="/services/self-assessment" element={<SelfAssessment />} />
            <Route path="/services/wills-trust-probate" element={<WillsTrustProbate />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<Article />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  )
}

export default App
