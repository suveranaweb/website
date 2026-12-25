import { useRef } from 'react'
import { gsap, SCENE, useMotion } from '../motion.js'

const moments = [
  { at: 0, title: 'Prihod', text: 'Telefon na tiho, plašč na obešalnik. Čaj vas že čaka.' },
  { at: 10, title: 'Pogovor', text: 'Vi poveste, kako ste. Mi povemo, kaj bi vam danes dobro delo.' },
  { at: 20, title: 'Nega', text: 'Topla brisača, mirne roke in nič, kar bi morali postoriti.' },
  { at: 50, title: 'Tišina', text: 'Ko končamo, vas še nekaj minut pustimo čisto pri miru.' },
  { at: 60, title: 'Nazaj v dan', text: 'Brez hitenja. Svet je to uro zdržal tudi brez vas.' },
]

// Scena se začne prosojno nad koncem heroja, zato »Aura« pripluje, ko se sonce še razliva.
export default function Hour() {
  const root = useRef(null)

  useMotion(
    root,
    (q) => {
      const count = { v: 0 }
      const number = q('[data-minute]')[0]
      const ticks = q('[data-tick]')
      const items = q('[data-moment]')
      const paint = () => {
        const m = Math.round(count.v)
        number.textContent = m
        ticks.forEach((t, i) => t.setAttribute('opacity', i < m ? 1 : 0.22))
      }
      paint()

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      // 1. AURA izgubi A, ostane URA
      tl.to(q('[data-a]'), { opacity: 0, xPercent: -60, rotate: -14, duration: 1, ease: 'power1.in' }, 0.35)
        .to(q('[data-ura]'), { x: () => -q('[data-a]')[0].offsetWidth / 2, duration: 1, ease: 'power1.inOut' }, 0.5)
        .from(q('[data-tagline]'), { opacity: 0, y: 24, duration: 0.5 }, 1.2)
        .to(q('[data-intro]'), { opacity: 0, scale: 1.25, duration: 0.7, ease: 'power1.in' }, 2.1)
        .from(q('[data-clock]'), { opacity: 0, scale: 0.8, rotate: -40, duration: 0.8, ease: 'power1.out' }, 2.5)
      // 2. Ura teče: vsak trenutek dobi svoj del drsenja
      items.forEach((el, i) => {
        const t = 2.9 + i * 1.3
        tl.fromTo(el, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.35 }, t)
        if (i) tl.to(count, { v: moments[i].at, duration: 0.6, onUpdate: paint }, t - 0.35)
        if (i < items.length - 1) tl.to(el, { opacity: 0, y: -36, duration: 0.3 }, t + 0.95)
      })
      // 3. Svetloba potuje po steni, dan se prevesi v večer
      tl.fromTo(q('[data-light]'), { xPercent: -35 }, { xPercent: 75, duration: 6.4 }, 0)
        .fromTo(q('[data-light]'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
        .fromTo(q('[data-stage]'), { backgroundColor: '#f1ece4' }, { backgroundColor: '#e2c6b0', duration: 3, immediateRender: false }, 2)
        .to(q('[data-stage]'), { backgroundColor: '#231f1d', color: '#faf7f2', duration: 0.3 }, 6.45)
        .to(q('[data-light]'), { opacity: 0, duration: 0.4 }, 6.05)
        .to({}, { duration: 0.6 })
    },
    SCENE,
  )

  return (
    <section ref={root} aria-labelledby="ura-naslov" className="relative tall:-mt-[85svh] tall:h-[560svh] tall:bg-[linear-gradient(transparent_85svh,var(--color-sand)_85svh)]">
      <div data-stage className="overflow-hidden bg-sand py-20 tall:bg-transparent tall:sticky tall:top-0 tall:h-svh tall:py-0">
        <div data-light aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[70vw] blur-2xl tall:block">
          <div className="absolute top-[4%] left-[8%] h-[40%] w-[34%] -skew-y-12 bg-[#fffaf0]/75" />
          <div className="absolute top-[-6%] left-[48%] h-[40%] w-[34%] -skew-y-12 bg-[#fffaf0]/75" />
          <div className="absolute top-[50%] left-[8%] h-[36%] w-[34%] -skew-y-12 bg-[#fffaf0]/60" />
          <div className="absolute top-[40%] left-[48%] h-[36%] w-[34%] -skew-y-12 bg-[#fffaf0]/60" />
        </div>

        <div data-intro className="relative px-5 text-center tall:absolute tall:inset-0 tall:flex tall:flex-col tall:items-center tall:justify-center">
          <h2 id="ura-naslov" aria-label="V Auri je ura. Samo za vas." className="contents">
            <span aria-hidden="true" className="flex justify-center font-display text-[27vw] leading-none lg:text-[24vw]">
              <span data-a className="inline-block text-accent">A</span>
              <span data-ura className="inline-block">ura</span>
            </span>
            <span data-tagline aria-hidden="true" className="mt-6 block font-display text-2xl sm:text-4xl">V Auri je ura. Samo za vas.</span>
          </h2>
        </div>

        <div className="wrap relative mt-12 tall:mt-0 tall:grid tall:h-full tall:grid-rows-[1fr_auto] tall:items-center tall:pt-20 tall:pb-24 md:tall:pb-8 lg:tall:grid-cols-[1.1fr_1fr] lg:tall:grid-rows-1 lg:tall:gap-20 lg:tall:py-20">
          <div data-clock aria-hidden="true" className="relative mx-auto hidden aspect-square w-[min(78vw,46svh)] tall:block lg:w-[min(42vw,74svh)]">
            <svg viewBox="-100 -100 200 200" className="size-full">
              {Array.from({ length: 60 }, (_, i) => (
                <path key={i} data-tick transform={`rotate(${i * 6})`} d={i % 5 ? 'M0-95V-86' : 'M0-98V-80'} stroke="currentColor" strokeWidth={i % 5 ? 1 : 1.8} />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span data-minute className="font-display text-[clamp(5rem,15vw,13rem)] leading-none lining-nums tabular-nums">0</span>
              <span className="mt-1 text-sm sm:text-base">minut</span>
            </div>
          </div>
          <ol className="mx-auto max-w-md space-y-10 tall:relative tall:h-48 tall:w-full tall:space-y-0 lg:tall:h-64">
            {moments.map((m) => (
              <li key={m.title} data-moment className="tall:absolute tall:inset-x-0 tall:top-0 lg:tall:top-1/2 lg:tall:-mt-24">
                <p className="text-sm tall:sr-only">{m.at}. minuta</p>
                <h3 className="text-4xl sm:text-5xl lg:text-6xl">{m.title}</h3>
                <p className="mt-4 text-lg leading-relaxed lg:text-xl">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
