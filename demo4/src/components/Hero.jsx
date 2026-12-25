import { ArrowRight, Check } from 'lucide-react'
import { trustIndicators } from '../data.js'
import DeadlineCalendar from './DeadlineCalendar.jsx'

export default function Hero() {
  return (
    <section id="domov" className="scroll-mt-24 bg-mist">
      <div className="wrap grid items-end gap-12 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:py-20">
        <div className="lg:self-center">
          <h1
            data-headline
            className="text-[2.25rem] leading-[1.12] font-extrabold tracking-tight sm:text-6xl sm:leading-[1.08] lg:text-[3.75rem] xl:text-[4.25rem]"
          >
            Urejene finance in mirna glava za vaše podjetje.
          </h1>
          <p data-hero className="mt-6 max-w-xl text-lg leading-relaxed">
            Sodobno računovodstvo, davčno svetovanje in kadrovska podpora za s.p., d.o.o. ter rastoča
            podjetja.
          </p>
          <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className="btn btn-primary group">
              Dogovorite se za posvet
              <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#storitve" className="btn btn-outline">
              Preverite storitve
            </a>
          </div>
          <ul data-hero className="mt-10 flex flex-col gap-x-7 gap-y-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
            {trustIndicators.map((text) => (
              <li key={text} className="flex items-center gap-2 text-[0.9375rem] font-medium text-navy">
                <Check className="size-4.5 shrink-0 text-cobalt" strokeWidth={2.75} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <DeadlineCalendar />
      </div>
    </section>
  )
}
