import { useRef, useState } from 'react'
import { lunches } from '../data.js'
import { formatDate, lunchWeek } from '../dates.js'
import { gsap, useMotion } from '../motion.js'
import Tabs from './Tabs.jsx'

export default function Lunch() {
  const [{ dates, today }] = useState(lunchWeek)
  const [active, setActive] = useState(Math.max(today, 0))
  const root = useRef(null)
  const panel = useRef(null)
  const direction = useRef(0)
  const day = lunches[active]

  const change = (i) => {
    direction.current = Math.sign(i - active)
    setActive(i)
  }

  // Dnevi prihajajo kot listi koledarja: s strani, na katero smo kliknili
  useMotion(panel, (q) => {
    if (!direction.current) return
    gsap.from(q('[data-row]'), { opacity: 0, x: 90 * direction.current, duration: 0.6, ease: 'power3.out', stagger: 0.05 })
  }, { dependencies: [active] })

  // Vezeni rob prta se vtke, ko pridemo do mize
  useMotion(root, (q) => {
    gsap.from(q('[data-thread]'), {
      strokeDashoffset: 1, ease: 'none', stagger: 0.15,
      scrollTrigger: { trigger: q('[data-hem]')[0], start: 'top 95%', end: 'top 35%', scrub: 0.5 },
    })
    gsap.from(q('[role=tab]'), {
      yPercent: 70, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07,
      scrollTrigger: { trigger: q('[role=tablist]')[0], start: 'top 90%', once: true },
    })
  })

  return (
    <section ref={root} id="malice" className="overflow-hidden pt-10 pb-24 lg:pb-32">
      <svg data-hem viewBox="0 0 1440 60" preserveAspectRatio="none" className="h-10 w-full sm:h-14" fill="none" stroke="#c86d3b" aria-hidden="true">
        <path data-thread pathLength="1" strokeDasharray="1" d="M0 8H1440" strokeWidth="5" />
        <path data-thread pathLength="1" strokeDasharray="1" d={`M0 40${Array.from({ length: 48 }, (_, i) => `L${i * 30 + 15} 22L${i * 30 + 30} 40`).join('')}`} strokeWidth="2.5" />
        <path data-thread pathLength="1" strokeDasharray="1" d="M0 54H1440" strokeWidth="2.5" />
      </svg>

      <div className="wrap mt-14 lg:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 data-lines className="section-title">Tedenske malice</h2>
          <p className="max-w-xs leading-relaxed lg:pb-3">Malice strežemo vsak delavnik od 10:00 do 14:00.</p>
        </div>

        <Tabs
          id="malice"
          label="Dan v tednu"
          tabs={lunches}
          active={active}
          onChange={change}
          className="mt-12 grid grid-cols-5 border-b-2 border-ink lg:mt-16"
          tabClass="group relative pb-3 text-left text-[#85826f] transition-colors duration-300 hover:text-amber-deep aria-selected:text-ink sm:pb-5"
        >
          {(d, i) => (
            <>
              <span className={`block text-[0.8125rem] sm:text-base ${i === today ? 'font-semibold text-amber-deep' : 'text-muted'}`}>
                {i === today ? 'Danes' : formatDate(dates[i])}
              </span>
              <span className="block font-display text-[clamp(1.75rem,8.6vw,7.5rem)] leading-[1.15] font-medium tracking-[-0.03em]">{d.short}</span>
              <span className="absolute inset-x-0 -bottom-[5px] h-2 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-out group-aria-selected:scale-x-100" />
            </>
          )}
        </Tabs>

        <div ref={panel} role="tabpanel" id="malice-panel" aria-labelledby={`malice-tab-${active}`} className="mt-6">
          <ul>
            {day.dishes.map((dish) => (
              <li key={dish.name} data-row className="group flex items-baseline justify-between gap-6 border-b border-ink/20 py-6 lg:py-8">
                <div className="transition-transform duration-500 ease-out lg:group-hover:translate-x-4">
                  <h3 className="text-[1.625rem] leading-[1.12] font-medium sm:text-4xl lg:text-5xl">{dish.name}</h3>
                  <p className="mt-2 text-muted lg:text-lg">{dish.note}</p>
                </div>
                <span className="font-display text-[1.625rem] font-medium whitespace-nowrap text-amber-deep lining-nums sm:text-4xl lg:text-5xl">{dish.price} €</span>
              </li>
            ))}
          </ul>
          <p data-row className="mt-7 max-w-2xl leading-relaxed text-muted lg:text-lg">
            Pri vsaki malici je tudi juha dneva: <strong className="font-semibold text-ink">{day.soup.toLowerCase()}</strong>, in kos domačega kruha.
          </p>
        </div>
      </div>
    </section>
  )
}
