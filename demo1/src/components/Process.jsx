import { Check } from 'lucide-react'
import { stats, steps } from '../data/site.js'
import { gsap, useMotion } from '../hooks/useMotion.js'
import WaterMeter from './WaterMeter.jsx'

const offer = [
  ['Odstranitev starega bojlerja', '60 €'],
  ['Bojler 80 l z varnostnim ventilom', '290 €'],
  ['Montaža, priklop in preizkus', '150 €'],
]
const done = ['Tla zaščitena', 'Bojler priklopljen', 'Tlak preverjen', 'Prostor pospravljen']

function Message() {
  return (
    <div className="max-w-sm">
      <div data-p="msg" className="origin-bottom-right rounded-2xl rounded-br-sm bg-ink p-3 text-white">
        <svg viewBox="0 0 320 170" className="w-full rounded-lg" aria-hidden="true">
          <rect width="320" height="170" fill="#c9c0a6" />
          <path d="M0 130h320v40H0Z" fill="#8f8270" />
          <rect x="104" y="14" width="112" height="92" rx="22" fill="#f4f1e6" />
          <path d="M112 88q48 14 96 0" stroke="#a5814e" strokeWidth="5" fill="none" />
          <path d="M136 106v64M184 106v64" stroke="#8a5a36" strokeWidth="9" />
          <path d="M160 112v10M160 130v8" stroke="#4f9cc8" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="160" cy="150" rx="44" ry="9" fill="#4f9cc8" opacity=".8" />
        </svg>
        <p className="px-1 pt-3 pb-1 leading-snug">Živjo, bojler pušča. Kdaj lahko pridete pogledat?</p>
      </div>
    </div>
  )
}

function Offer() {
  return (
    <table className="w-full text-left">
      <caption className="pb-3 text-left text-sm text-muted">Primer ponudbe</caption>
      <tbody>
        {offer.map(([item, price]) => (
          <tr key={item} data-p="row" className="border-t border-line">
            <td className="py-3 pr-4">{item}</td>
            <td className="py-3 text-right whitespace-nowrap tabular-nums">{price}</td>
          </tr>
        ))}
        <tr data-p="row" className="border-t-2 border-ink font-display text-2xl font-bold sm:text-3xl">
          <td className="pt-4">Fiksna cena</td>
          <td className="pt-4 text-right whitespace-nowrap">500 €</td>
        </tr>
      </tbody>
    </table>
  )
}

function Done() {
  return (
    <div className="relative">
      <ul className="space-y-3">
        {done.map((t) => (
          <li key={t} className="flex items-center gap-3">
            <span className="grid size-6 place-items-center border-2 border-ink">
              <Check data-p="check" size={18} strokeWidth={3.5} className="text-accent-deep" aria-hidden="true" />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <div
        data-p="stamp"
        aria-hidden="true"
        className="mt-8 w-fit -rotate-8 rounded border-4 border-accent-deep px-4 py-1.5 font-display text-2xl font-bold tracking-wide text-accent-deep sm:text-3xl lg:absolute lg:right-0 lg:bottom-0 lg:mt-0"
      >
        OPRAVLJENO
      </div>
    </div>
  )
}

const exhibits = [Message, Offer, Done]

export default function Process() {
  const ref = useMotion((q) => {
    const p = (k) => q(`[data-p="${k}"]`)
    const on = (trigger, start = 'top 78%') => ({ trigger, start, once: true })

    // Nalog se med pomikanjem "tiska" iz reže.
    gsap.from(q('[data-sheet]'), {
      yPercent: -28,
      ease: 'none',
      scrollTrigger: { trigger: q('[data-printer]')[0], start: 'top 90%', end: 'top 15%', scrub: 0.4 },
    })
    gsap.from(p('msg'), { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.6)', scrollTrigger: on(p('msg')[0]) })
    gsap.from(p('row'), { autoAlpha: 0, x: -24, duration: 0.45, stagger: 0.18, scrollTrigger: on(p('row')[0]) })
    gsap
      .timeline({ scrollTrigger: on(p('check')[0], 'top 72%') })
      .from(p('check'), { scale: 0, duration: 0.3, stagger: 0.15, ease: 'back.out(3)' })
      .from(p('stamp'), { scale: 2.6, autoAlpha: 0, duration: 0.28, ease: 'power3.in' })
      .fromTo(q('[data-sheet-inner]'), { y: 0 }, { y: 7, duration: 0.06, yoyo: true, repeat: 3 })
  })

  return (
    <section id="potek" ref={ref} className="bg-paper pt-20 lg:pt-32">
      <div className="wrap">
        <h2 data-reveal className="section-title max-w-[16ch]">
          Kako poteka delo
        </h2>

        <div data-printer className="relative mt-12 pb-20 lg:mt-16 lg:pb-28">
          <div className="relative z-10 h-5 rounded-full bg-ink" />
          <div className="-mt-2.5 overflow-hidden px-3 pb-3 sm:px-8">
            <div data-sheet>
              <div data-sheet-inner className="sheet bg-white px-5 pt-14 pb-16 sm:px-12 lg:px-16">
                <ol>
                  {steps.map((s, i) => {
                    const Exhibit = exhibits[i]
                    return (
                      <li
                        key={s.title}
                        className="grid gap-8 border-t-2 border-dashed border-[#b9bab5] py-12 first:border-0 first:pt-0 last:pb-0 md:grid-cols-2 md:gap-14 lg:py-16"
                      >
                        <div>
                          <h3 className="text-3xl leading-[1.05] tracking-[-0.03em] lg:text-[2.75rem]">
                            <span className="text-accent-deep">{i + 1}.</span> {s.title}
                          </h3>
                          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{s.text}</p>
                        </div>
                        <Exhibit />
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink py-16 text-white lg:py-24">
        <dl className="wrap grid gap-10 md:grid-cols-3 md:gap-6">
          {stats.map((s) => (
            <WaterMeter key={s.label} {...s} />
          ))}
        </dl>
      </div>
    </section>
  )
}
