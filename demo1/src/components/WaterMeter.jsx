import { gsap, useMotion } from '../hooks/useMotion.js'

// Števec v obliki vodomera: vsaka števka je trak 0-9, ki se zavrti na pravo mesto.
export default function WaterMeter({ value, suffix, label }) {
  const digits = String(value).padStart(4, '0').split('')
  const firstReal = 4 - String(value).length

  const ref = useMotion((q) => {
    gsap.from(q('[data-strip]'), {
      y: 0,
      yPercent: 0,
      duration: (i) => 1.1 + i * 0.35,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: q('[data-strip]')[0].parentElement, start: 'top 88%', once: true },
    })
  })

  return (
    <div ref={ref} className="flex flex-col-reverse">
      <dt className="mt-4 text-lg text-white/75">{label}</dt>
      <dd>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
        <span aria-hidden="true" className="flex items-center gap-1.5 font-display text-[3.25rem] font-bold sm:text-6xl md:text-[2.6rem] lg:text-6xl xl:text-7xl">
          {digits.map((d, i) => (
            <span
              key={i}
              className={`meter-digit relative block h-[1.35em] w-[0.92em] overflow-hidden rounded-md text-center leading-[1.35em] ${
                i < firstReal ? 'bg-ink-2 text-white/20' : 'bg-paper text-ink'
              }`}
            >
              <span data-strip className="block" style={{ transform: `translateY(-${Number(d) * 10}%)` }}>
                {Array.from({ length: 10 }, (_, n) => (
                  <span key={n} className="block h-[1.35em]">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          ))}
          <span className="ml-1 text-accent">{suffix.trim()}</span>
        </span>
      </dd>
    </div>
  )
}
