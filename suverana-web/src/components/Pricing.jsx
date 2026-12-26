import { useRef } from 'react'
import { Check } from 'lucide-react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap.js'
import { PRICE } from '../data/site.js'
import SectionHeading from './SectionHeading.jsx'

export default function Pricing() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('[data-price]', {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.1,
          ease: 'expo.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: '[data-price]', start: 'top 80%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="cene" ref={root} className="border-t border-line px-5 py-20 lg:px-10 lg:py-28">
      <SectionHeading>Cena</SectionHeading>

      <div
        data-price
        className="mt-12 grid gap-10 border border-line bg-panel/85 p-6 md:grid-cols-2 lg:mt-16 lg:gap-16 lg:p-10"
      >
        <div className="flex flex-col">
          <p className="flex items-baseline gap-3 font-display font-bold tracking-[-0.05em]">
            <span className="text-2xl text-muted">od</span>
            <span className="text-6xl whitespace-nowrap lg:text-8xl">{PRICE.amount}</span>
          </p>
          <p className="mt-5 mb-10 max-w-[40ch] leading-relaxed text-pretty text-muted lg:text-lg">{PRICE.text}</p>
          <a href="#kontakt" className="btn btn-primary mt-auto self-start">
            Pošljite povpraševanje
          </a>
        </div>
        <ul className="border-b border-line">
          {PRICE.features.map((feature) => (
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
      </div>
    </section>
  )
}
