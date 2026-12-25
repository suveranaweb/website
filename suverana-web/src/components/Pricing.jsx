import { useRef } from 'react'
import { Check } from 'lucide-react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap.js'
import { PLANS } from '../data/site.js'
import SectionHeading from './SectionHeading.jsx'

export default function Pricing() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('[data-plan]', {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.1,
          ease: 'expo.inOut',
          stagger: 0.12,
          clearProps: 'clipPath',
          scrollTrigger: { trigger: '[data-plans]', start: 'top 80%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="cene" ref={root} className="border-t border-line px-5 py-20 lg:px-10 lg:py-28">
      <SectionHeading>Cene</SectionHeading>

      <div data-plans className="mt-12 grid border border-line md:grid-cols-2 lg:mt-16">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            data-plan
            className="flex flex-col border-b border-line bg-panel/85 p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-10"
          >
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-balance md:min-h-[2lh] lg:min-h-0 lg:text-3xl">
              {plan.name}
            </h3>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-pretty text-muted md:min-h-[2lh]">{plan.text}</p>
            <p className="mt-10 flex items-baseline gap-3 font-display font-bold tracking-[-0.05em] lg:mt-14">
              <span className="text-2xl text-muted">od</span>
              <span className="text-6xl whitespace-nowrap lg:text-8xl">{plan.price}</span>
            </p>
            <ul className="mt-10 mb-10 lg:mt-14">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 border-t border-line py-3.5 lg:text-lg">
                  <Check
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-accent-text lg:size-5"
                    strokeWidth={2.5}
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#kontakt" className={`btn mt-auto self-start ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}>
              Pošljite povpraševanje
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
