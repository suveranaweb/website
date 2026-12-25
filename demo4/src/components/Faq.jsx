import { useState } from 'react'
import { Plus } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { company, faqs } from '../data.js'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div data-reveal>
          <h2 className="section-title">Pogosta vprašanja</h2>
          <p className="mt-4 leading-relaxed">
            Niste našli odgovora? Pokličite nas na{' '}
            <a
              href={company.phoneHref}
              className="font-semibold whitespace-nowrap text-cobalt underline underline-offset-4 hover:text-cobalt-dark"
            >
              {company.phone}
            </a>
            .
          </p>
        </div>

        <div data-reveal className="divide-y divide-line border-y border-line">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-vprasanje-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-odgovor-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-cobalt"
                  >
                    {item.q}
                    <Plus
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-cobalt transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-odgovor-${i}`}
                  role="region"
                  aria-labelledby={`faq-vprasanje-${i}`}
                  inert={!isOpen}
                  data-open={isOpen}
                  className="accordion-panel"
                  onTransitionEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh(true)}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
