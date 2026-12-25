import { MapPin } from 'lucide-react'
import { projects } from '../data/site.js'
import CompareSlider from './CompareSlider.jsx'
import { scenes } from './scenes.jsx'

export default function Gallery() {
  return (
    <section id="pred-po" className="section-y bg-white">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <h2 className="section-title">Pred in po: razlika, ki se vidi</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Povlecite drsnik levo ali desno in primerjajte stanje pred našim prihodom in po
            končanem delu.
          </p>
        </div>

        <div data-reveal-group className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {projects.map((p, i) => {
            const { Before, After } = scenes[p.id]
            const big = i === 0
            return (
              <article key={p.id} className={`flex flex-col ${big ? 'md:col-span-2 lg:row-span-2' : ''}`}>
                <CompareSlider
                  label={p.title}
                  before={<Before />}
                  after={<After />}
                  className={big ? 'lg:aspect-auto lg:flex-1' : ''}
                />
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className={big ? 'text-2xl' : 'text-xl'}>{p.title}</h3>
                  <span className="flex items-center gap-1.5 text-sm text-muted">
                    <MapPin size={15} aria-hidden="true" />
                    {p.place}
                  </span>
                </div>
                <p className="mt-1.5 leading-relaxed text-muted">{p.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
