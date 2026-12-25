import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { STEPS } from '../data.js'
import AssemblyCanvas from './AssemblyCanvas.jsx'

export default function Process() {
  const root = useRef(null)
  const film = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const steps = gsap.utils.toArray('[data-step]')
        // Sličice sledijo drsenju; stran se ne ustavi, slika je le "sticky".
        const state = { p: 0 }
        film.current.seek(0)
        gsap.to(state, {
          p: 1,
          ease: 'none',
          onUpdate: () => film.current?.seek(state.p),
          scrollTrigger: { trigger: '[data-steps]', start: 'top 55%', end: 'bottom 85%', scrub: 0.4 },
        })
        gsap.fromTo(
          '[data-progress]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 70%', scrub: 0.4 },
          },
        )
        steps.forEach((el) => {
          gsap.fromTo(
            el.querySelector('[data-step-body]'),
            { opacity: 0.3, y: 30 },
            {
              opacity: 1,
              y: 0,
              ease: 'power1.out',
              scrollTrigger: { trigger: el.querySelector('[data-step-body]'), start: 'top 92%', end: 'top 62%', scrub: 0.3 },
            },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="po-meri" ref={root} className="bg-walnut pt-20 text-stone md:pt-28 motion-reduce:pb-20">
      <div className="wrap">
        <h2 data-split className="heading max-w-2xl">
          Kako poteka naročilo po meri
        </h2>
        <div className="mt-6 lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div className="sticky top-[4.5rem] z-10 -mx-5 bg-walnut md:-mx-10 lg:order-2 lg:mx-0 lg:flex lg:h-[calc(100svh-4.5rem)] lg:items-center lg:self-start motion-reduce:static motion-reduce:lg:h-auto">
            <AssemblyCanvas
              ref={film}
              className="mx-auto block aspect-[4/3] max-h-[42svh] w-auto max-w-full film-mask lg:max-h-none lg:w-full"
            />
          </div>
          <ol data-steps className="relative pl-7 md:pl-10">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-[#3d3732]" />
            <span data-progress aria-hidden="true" className="absolute inset-y-0 left-0 w-px origin-top bg-oak-light" />
            {STEPS.map((s) => (
              <li
                key={s.n}
                data-step
                className="flex min-h-[52svh] flex-col justify-center py-8 lg:min-h-[78svh] motion-reduce:min-h-0 motion-reduce:lg:min-h-0"
              >
                <div data-step-body>
                  <span className="font-display text-5xl font-light tracking-[-0.04em] text-oak-light tabular-nums md:text-7xl">
                    {s.n}
                  </span>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] md:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-lg leading-relaxed text-[#c9c2b8]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
