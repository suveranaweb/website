import { stats, values } from '../data.js'
import { formatNumber } from '../useAnimations.js'

export default function WhyUs() {
  return (
    <section id="zakaj-mi" className="on-navy bg-navy py-20 text-slate-300 sm:py-28">
      <div className="wrap">
        <h2 data-reveal className="section-title max-w-2xl text-white">
          Številke, za katerimi stojimo
        </h2>

        {/* Zapisano kot v poslovni knjigi: postavka levo, znesek desno, na koncu dvojna črta. */}
        <dl data-ledger className="mt-10 sm:mt-12">
          {stats.map((s) => (
            <div key={s.label} className="relative flex items-baseline justify-between gap-4 py-5 sm:py-6">
              <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-white/25" />
              <dt className="text-base sm:text-xl">{s.label}</dt>
              <dd className="font-display text-5xl leading-none font-extrabold tracking-tight whitespace-nowrap text-white tabular-nums sm:text-7xl lg:text-8xl">
                <span data-count={s.value} data-decimals={s.decimals}>
                  {formatNumber(s.value, s.decimals)}
                </span>
                {s.suffix}
              </dd>
            </div>
          ))}
          <div aria-hidden="true" className="space-y-1.5">
            <div data-total className="h-0.5 origin-right bg-sky" />
            <div data-total className="h-0.5 origin-right bg-sky" />
          </div>
        </dl>

        <ul className="mt-16 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} data-reveal>
              <Icon data-draw className="size-7 text-sky" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
