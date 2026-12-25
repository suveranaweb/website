import { useRef } from 'react'
import { company, team } from '../data.js'
import { gsap, ScrollTrigger, useMotion } from '../motion.js'
import { Portrait, Room } from './Art.jsx'

const place = ['md:col-span-5', 'md:col-span-4 md:mt-40', 'md:col-span-3 md:mt-16']

export default function Team() {
  const root = useRef(null)

  useMotion(root, (q) => {
    q('[data-person]').forEach((el, i) => {
      // Portreti odprejo oči, ko pridete do njih
      ScrollTrigger.create({ trigger: el, start: 'top 50%', end: 'bottom 12%', toggleClass: 'awake' })
      gsap.from(el.querySelector('[data-frame]'), {
        clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut', delay: i * 0.12,
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      })
      gsap.fromTo(el.querySelector('svg'), { scale: 1.16, yPercent: 5 }, {
        scale: 1, yPercent: 0, ease: 'none', transformOrigin: '50% 100%',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 60%', scrub: 0.5 },
      })
    })

    // Soba se razpre čez cel zaslon in luč se prižge
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: q('[data-room]'), start: 'top 90%', end: 'center center', scrub: 0.5 } })
      .fromTo(q('[data-room]'), { clipPath: 'inset(14% 20% 14% 20%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 })
      .fromTo(q('[data-dark]'), { opacity: 0.72 }, { opacity: 0, duration: 0.35 }, 0.65)
      .fromTo(q('[data-lamp]'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.65)

    // Bon zdrsne iz kuverte
    gsap.fromTo(q('[data-voucher]'), { yPercent: 52, rotate: 0 }, {
      yPercent: -24, rotate: -5, ease: 'none',
      scrollTrigger: { trigger: q('[data-envelope]'), start: 'top 78%', end: 'center 45%', scrub: 0.5 },
    })
  })

  return (
    <section id="ekipa" ref={root}>
      <div className="wrap py-24 sm:py-36">
        <h2 data-ink className="max-w-4xl text-4xl leading-[1.15] sm:text-6xl">
          Tri specialistke z isto navado: najprej prisluhnejo.
        </h2>
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:mt-20 md:grid-cols-12">
          {team.map((m, i) => (
            <li key={m.id} data-person className={place[i]}>
              <div data-frame className="overflow-hidden">
                <Portrait look={m.look} name={m.name} className="aspect-[5/6] w-full" />
              </div>
              <h3 className="mt-5 text-3xl leading-tight lg:text-4xl">{m.name}</h3>
              <p className="mt-1.5 text-sm font-medium text-accent-deep">{m.role}</p>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{m.bio}</p>
            </li>
          ))}
        </ul>
      </div>

      <div data-room className="aspect-[1000/640] md:aspect-auto md:h-[88svh]">
        <Room className="size-full" />
      </div>

      <div className="overflow-hidden bg-[#cdd0c1] py-24 sm:py-32">
        <div className="wrap grid items-center gap-16 md:grid-cols-2">
          <div>
            <h3 className="text-4xl leading-[1.12] sm:text-5xl">Darilni boni za vsako priložnost</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#494a40]">
              Podarite izbrano storitev ali poljuben znesek. Bon pripravimo v studiu ali ga pošljemo po e‑pošti.
            </p>
            <a href={`mailto:${company.email}?subject=Darilni%20bon`} className="btn mt-8 bg-ink text-cream hover:bg-accent-deep">
              Naroči darilni bon
            </a>
          </div>
          <div data-envelope aria-hidden="true" className="relative mx-auto aspect-[8/7] w-full max-w-md">
            <div className="absolute inset-x-0 bottom-0 h-[62%] bg-[#6d4633]" />
            <div data-voucher className="absolute inset-x-[7%] top-[12%] flex aspect-[8/5] flex-col justify-between bg-cream p-5 sm:p-7">
              <span className="flex items-baseline justify-between">
                <span className="font-display text-xl font-semibold tracking-[0.2em]">AURA</span>
                <span className="text-sm text-muted">Darilni bon</span>
              </span>
              <span className="font-display text-4xl sm:text-5xl"><span className="text-accent">Ura</span> za vas</span>
              <span />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[62%] bg-accent [clip-path:polygon(0_0,50%_52%,100%_0,100%_100%,0_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[62%] bg-[#8c5e45] [clip-path:polygon(0_100%,50%_44%,100%_100%)]" />
          </div>
        </div>
      </div>
    </section>
  )
}
