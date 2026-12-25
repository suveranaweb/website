import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { categories } from '../data.js'
import { gsap } from '../motion.js'
import Dial from './Dial.jsx'

export default function PriceList({ active, onChange, onPick }) {
  const root = useRef(null)
  const previous = useRef(active)

  useGSAP(
    () => {
      if (previous.current === active) return
      previous.current = active
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        `#cenik-${active} li`,
        { opacity: 0, x: 28 },
        { opacity: 1, x: 0, duration: 0.55, ease: 'power2.out', stagger: 0.06, clearProps: 'all' },
      )
      // Številčnice se navijejo do trajanja storitve
      gsap.utils.toArray(`#cenik-${active} [data-arc]`).forEach((arc, i) =>
        gsap.fromTo(arc, { attr: { 'stroke-dasharray': '0 60' } }, { attr: { 'stroke-dasharray': `${arc.dataset.arc} 60` }, duration: 0.05, delay: 0.1 + i * 0.06 }),
      )
    },
    { dependencies: [active], scope: root },
  )

  const onKeyDown = (e) => {
    const i = categories.findIndex((c) => c.id === active)
    const last = categories.length - 1
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    onChange(categories[next].id)
    document.getElementById(`zavihek-${categories[next].id}`)?.focus()
  }

  return (
    <section id="cenik" ref={root} className="bg-sand py-20 sm:py-28">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[21rem_1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-5xl leading-none sm:text-7xl">Cenik</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">
            Cene so končne in vključujejo DDV. Poln krog na številčnici je ena ura za vas.
          </p>
          <div role="tablist" aria-label="Kategorije storitev" onKeyDown={onKeyDown} className="mt-8 grid grid-cols-2 gap-x-5 lg:mt-12 lg:grid-cols-1">
            {categories.map((c) => {
              const selected = c.id === active
              return (
                <button
                  key={c.id}
                  id={`zavihek-${c.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`cenik-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onChange(c.id)}
                  className={`relative min-h-12 border-b border-[#cbbfb0] py-2 text-left font-display text-lg transition-[color,padding] duration-500 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-500 sm:text-2xl lg:py-3 ${
                    selected ? 'text-ink lg:pl-4' : 'text-muted after:scale-x-0 hover:text-ink lg:hover:pl-2'
                  }`}
                >
                  {c.tab}
                </button>
              )
            })}
          </div>
        </div>

        <div data-reveal>
          {/* Vse plošče delijo isto celico mreže, zato se višina strani ob menjavi zavihka ne spremeni. */}
          <div className="grid">
            {categories.map((c) => (
              <div
                key={c.id}
                id={`cenik-${c.id}`}
                role="tabpanel"
                aria-labelledby={`zavihek-${c.id}`}
                className={`col-start-1 row-start-1 min-w-0 ${c.id === active ? '' : 'invisible'}`}
              >
                <ul className="divide-y divide-[#d6cbbd]">
                  {c.services.map((s) => (
                    <li key={s.id} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-5 sm:grid-cols-[auto_1fr_4.5rem_3.5rem_auto] sm:gap-x-6 sm:py-6">
                      <Dial minutes={s.minutes} track="text-[#cbbfb0]" className="row-span-2 size-11 sm:row-span-1 sm:size-14" />
                      <h3 className="text-lg leading-snug transition-transform duration-500 group-hover:translate-x-1.5 sm:text-2xl">{s.name}</h3>
                      <p className="col-start-2 row-start-2 mt-1 text-[0.9375rem] text-muted tabular-nums sm:col-start-3 sm:row-start-1 sm:mt-0 sm:text-right">
                        {s.minutes} min
                        <span className="font-medium text-ink sm:hidden"> · {s.price} €</span>
                      </p>
                      <p className="hidden text-right font-medium tabular-nums sm:block">{s.price} €</p>
                      <button
                        type="button"
                        onClick={() => onPick(s.id)}
                        aria-label={`Izberi: ${s.name}`}
                        className="btn btn-quiet col-start-3 row-span-2 row-start-1 min-h-11 px-5 text-sm sm:col-start-5 sm:row-span-1"
                      >
                        Izberi
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
