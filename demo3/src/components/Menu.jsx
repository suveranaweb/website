import { QRCodeSVG } from 'qrcode.react'
import { useRef } from 'react'
import { allergens, menu } from '../data.js'
import { gsap, ScrollTrigger, useMotion } from '../motion.js'
import Tabs from './Tabs.jsx'

export default function Menu({ active, onChange }) {
  const panel = useRef(null)
  const touched = useRef(false)
  const category = menu[active]

  useMotion(panel, (q) => {
    if (!touched.current) return
    gsap.from(q('[data-row]'), { opacity: 0, y: 12, duration: 0.4, ease: 'power2.out', stagger: 0.035 })
    ScrollTrigger.refresh() // višina seznama se med kategorijami razlikuje
  }, { dependencies: [active] })

  return (
    <section id="jedilni-list" className="section bg-linen">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 data-lines className="section-title">Jedilni list</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted">
              Meso in zelenjavo kupujemo pri kmetijah iz Šaleške in Savinjske doline, testo za pizze pa vzhaja dva dni.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-paper p-3 pr-5">
            <QRCodeSVG
              value={`${location.origin}${location.pathname}#jedilni-list`}
              size={76}
              bgColor="#f9f7f2"
              fgColor="#1c1e1b"
              title="QR koda do jedilnega lista"
            />
            <div className="max-w-[13rem]">
              <p className="font-semibold">QR Jedilni list</p>
              <p className="mt-0.5 text-sm leading-snug text-muted">Prilagojen telefonu: gost ga odpre kar za mizo.</p>
            </div>
          </div>
        </div>

        <Tabs
          id="jedilni-list"
          label="Kategorije jedilnega lista"
          tabs={menu}
          active={active}
          onChange={(i) => { touched.current = true; onChange(i) }}
          className="no-scrollbar -mx-5 mt-10 flex overflow-x-auto px-5 shadow-[inset_0_-1px_0_var(--color-line)] sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
          tabClass="mr-7 min-h-13 shrink-0 border-b-[3px] border-transparent py-3 font-medium whitespace-nowrap text-muted transition-colors duration-300 last:mr-0 hover:text-ink focus-visible:-outline-offset-2 aria-selected:border-amber aria-selected:text-ink"
        >
          {(c) => c.label}
        </Tabs>

        <div ref={panel} role="tabpanel" id="jedilni-list-panel" aria-labelledby={`jedilni-list-tab-${active}`} className="mt-4">
          <ul className="grid gap-x-16 lg:grid-cols-2">
            {category.items.map((item) => (
              <li key={item.name} data-row className="group border-b border-ink/20 py-6">
                <div className="flex items-baseline justify-between gap-5">
                  <h3 className="text-xl leading-snug font-medium transition-colors group-hover:text-amber-deep sm:text-2xl">{item.name}</h3>
                  <span className="font-semibold whitespace-nowrap tabular-nums">{item.price} €</span>
                </div>
                <p className="mt-1 max-w-[32rem] pr-4 text-[0.9375rem] leading-relaxed text-muted">
                  {item.note}
                  {item.tags.map((t) => (
                    <abbr key={t} title={allergens[t]} className="ml-1.5 text-[0.8125rem] font-semibold text-amber-deep no-underline">[{t}]</abbr>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted">
          <span className="font-semibold text-ink">Alergeni: </span>
          {Object.entries(allergens).map(([k, v]) => `[${k}] ${v}`).join(', ')}. O sestavi jedi in možnih sledeh alergenov povprašajte osebje.
        </p>
      </div>
    </section>
  )
}
