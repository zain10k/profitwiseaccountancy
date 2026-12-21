import { partners } from '@/data/partners'
import { Container } from '@/components/ui/Container'

/** Scrolling row of the software and professional bodies we work with */
export function LogoStrip() {
  const row = [...partners, ...partners]
  return (
    <section className="border-y border-stone-200 bg-white py-8" aria-label="Software and professional bodies we work with">
      <Container className="flex flex-col items-center gap-6 lg:flex-row lg:gap-10">
        <p className="shrink-0 text-center text-sm font-medium text-slate-500 lg:max-w-[11rem] lg:text-left">
          Software and professional bodies we work with
        </p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-14 hover:[animation-play-state:paused]">
            {row.map((p, i) => (
              <li key={`${p.name}-${i}`} aria-hidden={i >= partners.length}>
                <img
                  src={p.logo}
                  width={p.logoWidth}
                  height={p.logoHeight}
                  alt={i < partners.length ? p.name : ''}
                  className="h-9 w-auto max-w-[130px] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
