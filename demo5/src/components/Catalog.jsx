import { useRef, useState } from 'react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { showAll } from '../animations.js'
import { CATEGORIES, PRODUCTS } from '../data.js'

gsap.registerPlugin(Flip, ScrollTrigger)

export default function Catalog({ onView, onInquire }) {
  const [filter, setFilter] = useState('vsi')
  const grid = useRef(null)
  const flipState = useRef(null)

  const choose = (id) => {
    if (id === filter) return
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Kartice, ki še niso bile v pogledu, morajo biti vidne, preden jih premešamo.
      showAll(grid.current)
      flipState.current = Flip.getState(grid.current.children)
    }
    setFilter(id)
  }

  useGSAP(
    () => {
      if (flipState.current) {
        Flip.from(flipState.current, {
          duration: 0.55,
          ease: 'power2.inOut',
          absoluteOnLeave: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.15 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.2 }),
          onComplete: () => gsap.set(grid.current.children, { clearProps: 'all' }),
        })
        flipState.current = null
      }
      ScrollTrigger.refresh()
    },
    { dependencies: [filter] },
  )

  const count = PRODUCTS.filter((p) => filter === 'vsi' || p.category === filter).length

  return (
    <section id="katalog" className="py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 data-split className="heading">
            Katalog izdelkov
          </h2>
          <p data-reveal className="max-w-md leading-relaxed text-muted">
            Izdelki so izhodišče. Mere, les in obdelavo prilagodimo vašemu prostoru, zato so cene okvirne.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter po kategorijah"
          className="mt-10 grid grid-cols-2 border-line sm:flex sm:gap-8 sm:border-b"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => choose(c.id)}
              className="-mb-px min-h-12 border-b-2 border-line pr-2 text-left text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-pressed:border-oak aria-pressed:text-ink sm:border-transparent sm:pr-0"
            >
              {c.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Število prikazanih izdelkov: {count}
        </p>

        <ul ref={grid} className="relative mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <li key={p.id} className={filter === 'vsi' || p.category === filter ? '' : 'hidden'}>
              <article className="group relative flex h-full flex-col">
                <div data-wipe className="aspect-[4/3] overflow-hidden rounded-[3px] bg-stone-deep">
                  <div className="size-full">
                    <img
                      src={p.image}
                      alt={p.alt}
                      width="1200"
                      height="900"
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
                    />
                  </div>
                </div>
                <div data-reveal className="flex flex-1 flex-col">
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="text-lg leading-snug font-bold tracking-[-0.015em]">
                      <button
                        type="button"
                        onClick={() => onView(p)}
                        aria-haspopup="dialog"
                        className="text-left decoration-oak decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
                      >
                        {p.name}
                      </button>
                    </h3>
                    <p className="shrink-0 font-semibold tabular-nums">{p.price}</p>
                  </div>
                  <p className="mt-2 text-[0.9375rem] text-muted">{p.spec}</p>
                  <p className="mt-1 mb-5 text-[0.9375rem] text-muted">Dimenzije: {p.dimensions}</p>
                  <button
                    type="button"
                    onClick={() => onInquire(p.name)}
                    className="btn btn-line relative z-10 mt-auto w-full"
                  >
                    Povprašaj za ta izdelek
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
