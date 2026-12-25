import { ArrowDown } from 'lucide-react'
import { Fragment, useRef } from 'react'
import { categories } from '../data.js'
import { MOTION, useMotion } from '../motion.js'
import { playArt } from '../serviceScenes.js'
import ServiceArt from './ServiceArt.jsx'

const tone = {
  obraz: 'bg-[#e6cdbd]',
  masaze: 'bg-accent-deep text-cream',
  nohti: 'bg-[#a9b09b]',
  obrvi: 'bg-ink text-cream',
}

export default function Services({ onOpenCategory }) {
  const root = useRef(null)
  useMotion(root, (q) => q('[data-panel]').forEach((el) => playArt(el.dataset.panel, el)), MOTION)

  return (
    <section id="storitve" ref={root}>
      <div className="wrap py-24 sm:py-36">
        <h2 data-ink className="max-w-4xl text-4xl leading-[1.15] sm:text-6xl">
          Štiri storitve, pri katerih se nikamor ne mudi.
        </h2>
      </div>
      {/* Plošče se s CSS sticky zlagajo druga čez drugo; distančnik da vsaki čas, da se odvije. */}
      <div>
        {categories.map(({ id, title, text, icon: Icon, services }) => (
          <Fragment key={id}>
            <article
              data-panel={id}
              className={`overflow-hidden tall:sticky tall:top-18 tall:h-[calc(100svh-4.5rem)] ${tone[id]}`}
            >
              <div className="wrap flex h-full flex-col-reverse justify-end gap-6 pt-8 pb-10 max-md:tall:pb-24 md:grid md:grid-cols-2 md:items-center md:gap-10 md:py-0">
                <div>
                  <Icon size={34} strokeWidth={1.25} aria-hidden="true" className="max-md:hidden" />
                  <h3 className="text-[2rem] leading-[1.1] sm:text-5xl md:mt-7 lg:text-6xl">{title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed md:mt-6 md:text-lg">{text}</p>
                  <a
                    href="#cenik"
                    onClick={() => onOpenCategory(id)}
                    className="group mt-5 inline-flex items-center gap-3 border-b border-current py-2 font-medium outline-current md:mt-9"
                  >
                    Cenik, od {Math.min(...services.map((s) => s.price))} €
                    <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1" />
                  </a>
                </div>
                <ServiceArt id={id} className="mx-auto h-[38svh] min-h-52 w-full md:h-[min(100%,46rem)] md:self-end" />
              </div>
            </article>
            <div aria-hidden="true" className="hidden h-[55svh] tall:block" />
          </Fragment>
        ))}
      </div>
    </section>
  )
}
