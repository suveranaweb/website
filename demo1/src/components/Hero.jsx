import { CircleCheck, Clock, Phone, Send, ShieldCheck } from 'lucide-react'
import { company } from '../data/site.js'
import ValveArt from './ValveArt.jsx'

const badges = [
  { icon: Clock, label: 'Odziv v 24 urah' },
  { icon: ShieldCheck, label: 'Garancija na delo' },
  { icon: CircleCheck, label: '200+ zaključenih projektov' },
]

export default function Hero() {
  return (
    <section
      id="domov"
      className="relative overflow-hidden bg-ink text-white wide:min-h-[min(calc(100svh-4.5rem),62rem)]"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[100rem] flex-col justify-center px-5 pt-14 pb-10 sm:px-8 wide:min-h-[min(calc(100svh-4.5rem),62rem)] wide:py-12 short:py-8">
        <h1
          data-hero
          className="text-[clamp(2.75rem,13vw,6rem)] leading-[0.95] tracking-[-0.045em] wide:max-w-[64%] wide:text-[clamp(4rem,min(7.4vw,13svh),8.25rem)] short:text-[clamp(2.4rem,5.2vw,3.25rem)]"
        >
          Zanesljive inštalacije in hitra popravila na terenu.
        </h1>
        <div className="wide:max-w-[56%]">
          <p data-hero className="mt-8 max-w-xl short:mt-5 text-lg leading-relaxed text-white/75">
            Vodovod, ogrevanje in elektrika za dom in podjetja v Velenju ter Savinjski dolini. Jasna
            cena pred začetkom del.
          </p>
          <div data-hero className="mt-8 flex flex-col gap-3 short:mt-5 sm:flex-row">
            <a href="#povprasevanje" className="btn btn-accent">
              <Send size={18} aria-hidden="true" />
              Pošlji povpraševanje
            </a>
            <a href={company.phoneHref} className="btn btn-outline">
              <Phone size={18} aria-hidden="true" />
              Pokliči takoj
            </a>
          </div>
          <ul data-hero className="mt-9 flex flex-col short:mt-6 gap-x-7 gap-y-3 sm:flex-row sm:flex-wrap">
            {badges.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-[0.95rem] font-medium text-white/90">
                <Icon size={20} className="shrink-0 text-accent" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ValveArt />
    </section>
  )
}
