import { useState } from 'react'
import { Plus } from 'lucide-react'
import { ScrollTrigger } from '../lib/gsap.js'
import { FAQ } from '../data/site.js'
import SectionHeading from './SectionHeading.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section
      id="faq"
      className="grid gap-12 border-t border-line px-5 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-10 lg:py-28"
    >
      <SectionHeading>FAQ</SectionHeading>

      <div className="border border-line bg-panel/85">
        {FAQ.map((item, i) => {
          const expanded = open === i
          return (
            <div key={item.question} className="border-b border-line last:border-b-0">
              <h3>
                <button
                  type="button"
                  id={`faq-vprasanje-${i}`}
                  aria-expanded={expanded}
                  aria-controls={`faq-odgovor-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 p-5 text-left font-display text-xl font-bold tracking-[-0.02em] -outline-offset-4 transition-colors hover:text-accent-text lg:p-8 lg:text-2xl"
                >
                  {item.question}
                  <Plus
                    aria-hidden="true"
                    className={`size-5 shrink-0 text-accent-text transition-transform duration-300 motion-reduce:transition-none lg:size-6 ${
                      expanded ? 'rotate-45' : ''
                    }`}
                  />
                </button>
              </h3>
              <div
                id={`faq-odgovor-${i}`}
                role="region"
                aria-labelledby={`faq-vprasanje-${i}`}
                inert={!expanded}
                // The page height changed, so triggers further down must be re-measured.
                onTransitionEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh()}
                className={`grid transition-[grid-template-rows] duration-400 ease-out motion-reduce:transition-none ${
                  expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[60ch] px-5 pb-6 leading-relaxed text-pretty text-muted lg:px-8 lg:pb-8 lg:text-lg">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
