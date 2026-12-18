import { ArrowRight, Check, Phone } from 'lucide-react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useOfficeOpen } from '@/hooks/useOfficeOpen'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { site } from '@/config/site'

const promises = ['Free initial consultation', 'Fixed fees agreed up front', 'Xero, QuickBooks and Sage']

export function HeroModern() {
  // Laptops and larger screens get the rising-bars animation; phones and
  // tablets get the static photo, since the animation isn't tuned for them.
  const showAnimation = useMediaQuery('(min-width: 1024px)')
  const open = useOfficeOpen()

  return (
    <section className="relative overflow-hidden bg-background lg:h-[calc(100vh-112px)] lg:min-h-[600px]">
      {showAnimation && (
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {/* A ~200 KB recording of the bars rising. It plays once and holds
              on the last frame. Sized by viewport height and pinned to the
              bottom right, with its left and top edges faded into the page
              (see .hero-video-fade). */}
          <video
            src="/hero-bars-gold.mp4"
            className="hero-video-fade absolute max-w-none h-[100vh] w-[177.78vh] bottom-[-22vh] right-[calc(2vw-52vh)] min-[1800px]:h-[130vh] min-[1800px]:w-[231.11vh] min-[1800px]:bottom-[-30vh] min-[1800px]:right-[calc(-2vw-66vh)]"
            autoPlay
            muted
            playsInline
            preload="auto"
          />
        </div>
      )}

      <Container className="relative z-10 flex h-full items-center py-14 sm:py-20 lg:py-0">
        <div className="max-w-xl animate-fade-up xl:max-w-2xl">
          <p className="eyebrow mb-5">Qualified accountants · Barking, East London</p>
          <h1 className="text-[2.6rem] font-semibold leading-[1.08] text-ink sm:text-6xl xl:text-[4.25rem]">
            Accounts, tax and payroll, <span className="text-gold-600">handled properly.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
            Fixed monthly fees, a named accountant who knows your business and every HMRC and Companies House
            deadline taken care of.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/pricing#quote" size="lg">
              Get an instant quote <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/contact?type=consultation" size="lg" variant="outline">
              Book a free consultation
            </Button>
          </div>

          <ul className="mt-8 flex flex-col gap-x-6 gap-y-2 text-[15px] text-slate-700 sm:flex-row sm:flex-wrap">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-gold-600" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <a
            href={site.phoneHref}
            className="mt-8 inline-flex items-center gap-3 rounded-xl border border-stone-200 bg-white/80 px-4 py-3 shadow-card backdrop-blur hover:border-gold/50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-gold-300">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-left">
              <span className="block text-sm font-semibold text-ink">Call {site.phone}</span>
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className={open ? 'h-1.5 w-1.5 rounded-full bg-emerald-500' : 'h-1.5 w-1.5 rounded-full bg-slate-400'} />
                {open ? 'Lines open now' : 'Closed now'} · {site.hoursShort}
              </span>
            </span>
          </a>
        </div>
      </Container>

      {!showAnimation && (
        <Container className="relative z-10 pb-14">
          <img
            src="/title-photo.webp"
            srcSet="/title-photo-960.webp 960w, /title-photo.webp 1920w"
            sizes="100vw"
            width={1920}
            height={972}
            alt="Accounting workspace with financial reports"
            className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lift"
            loading="eager"
            {...{ fetchpriority: 'high' }}
          />
        </Container>
      )}
    </section>
  )
}
