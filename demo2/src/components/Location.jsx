import { ArrowUpRight, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { company, hours } from '../data.js'
import { gsap, useMotion } from '../motion.js'

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${company.street}, ${company.city}`)}`

// Odprto kot delež dneva med 8. in 20. uro
const share = { 1: 1, 6: 5 / 12, 0: 0 }

export default function Location() {
  const root = useRef(null)
  useMotion(root, (q) => {
    gsap.from(q('[data-bar]'), {
      scaleX: 0, transformOrigin: 'left', ease: 'none', stagger: 0.15,
      scrollTrigger: { trigger: q('dl'), start: 'top 85%', end: 'bottom 60%', scrub: 0.5 },
    })
    gsap.timeline({ scrollTrigger: { trigger: q('[data-map]'), start: 'top 70%', end: 'center 50%', scrub: 0.5 } })
      .fromTo(q('[data-route]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 })
      .from(q('[data-pin]'), { y: -70, opacity: 0, ease: 'bounce.out', duration: 0.5 }, 0.8)
  })
  const [today] = useState(() => new Date().getDay())
  return (
    <section id="delovni-cas" ref={root} className="py-24 sm:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div data-reveal>
          <h2 className="text-4xl leading-[1.12] sm:text-5xl">Delovni čas & lokacija</h2>
          <dl className="mt-9">
            {hours.map((h) => (
              <div key={h.label} className="relative flex items-baseline justify-between gap-4 pt-5 pb-6">
                <dt className={h.days.includes(today) ? 'font-medium' : 'text-muted'}>
                  {h.label}
                  {h.days.includes(today) && <span className="ml-2 text-sm font-normal text-accent-deep">danes</span>}
                </dt>
                <dd className="font-medium whitespace-nowrap tabular-nums">
                  {h.value}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-sand">
                    <span data-bar className={`block h-full ${h.days.includes(today) ? 'bg-accent' : 'bg-[#cdb09d]'}`} style={{ width: `${share[h.days[0]] * 100}%` }} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <address className="mt-8 leading-relaxed not-italic">
            <span className="font-display text-xl">Studio Aura</span>
            <br />
            {company.street}, {company.city}
            <br />
            <a href={company.phoneHref} className="inline-block py-1 hover:text-accent-deep">{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`} className="inline-block py-1 hover:text-accent-deep">{company.email}</a>
          </address>
          <p className="mt-4 text-[0.9375rem] text-muted">Za stranke je na voljo brezplačno parkirišče.</p>
        </div>

        <div data-map className="relative h-96 overflow-hidden bg-[#E8E0D4] lg:h-auto lg:min-h-[30rem]">
          <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M-20 60h230l60 130-70 130H-20z" fill="#CFD3C3" />
            <path d="M560 430h260v190H500z" fill="#CFD3C3" />
            <path d="M-20 520C140 470 210 560 360 610" fill="none" stroke="#C7D0CF" strokeWidth="34" />
            <g fill="#DDD2C3">
              <path d="M310 60h110v80H310zM450 40h130v100H450zM620 70h120v70H620zM300 380h90v80h-90zM420 370h100v60H420zM600 200h150v70H600zM600 320h130v60H600zM60 370h110v70H60zM310 200h60v70h-60z" />
            </g>
            <g fill="none" stroke="#FAF7F2" strokeLinecap="round">
              <path d="M-20 350 820 270" strokeWidth="30" />
              <path d="M270-20 290 330 420 640M560-20l10 315-40 330" strokeWidth="18" />
              <path d="M280 165 820 160M300 480l520-60M-20 470l320 10" strokeWidth="11" />
            </g>
            <path data-route d="M270-20 284 230 290 320 400 311" pathLength="1" strokeDasharray="1 1.1" fill="none" stroke="#9C6B50" strokeWidth="7" strokeLinejoin="round" />
            <text transform="translate(425 319) rotate(-5.4)" fontSize="15" fill="#655B54" fontFamily="Inter, sans-serif">Rudarska cesta</text>
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
            <MapPin data-pin size={52} strokeWidth={1.25} className="fill-accent text-white" aria-hidden="true" />
          </div>
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-cream px-5 py-3">
            <p className="text-sm text-muted">Shematski prikaz lokacije</p>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-2 text-[0.9375rem] font-medium text-accent-deep hover:underline">
              Odpri v Google Zemljevidih
              <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
