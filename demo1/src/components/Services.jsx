import { Phone } from 'lucide-react'
import { company, services } from '../data/site.js'
import { useMotion, gsap } from '../hooks/useMotion.js'
import House from './House.jsx'

// Kamera: točka (cx, cy) v risbi pride na sredino, s je povečava.
const cam = (cx, cy, s) => ({ cx, cy, s })

export default function Services() {
  // Vsako poglavje (storitev) je ena časovna enota: 0 voda, 1 ogrevanje, 2 elektrika, 3 nujno, 4 kopalnica.
  const ref = useMotion((q, { mobile }) => {
    const h = (k) => q(`[data-h="${k}"]`)

    const view = cam(500, 470, 0.95)
    const stage = h('cam')[0]
    const frame = () =>
      stage.setAttribute(
        'transform',
        `translate(${500 - view.cx * view.s} ${450 - view.cy * view.s}) scale(${view.s})`,
      )
    frame()
    gsap.set([...h('water'), ...h('heat'), ...h('power')], { strokeDashoffset: 1 })
    gsap.set([...h('drops'), ...h('rad'), ...h('wave'), ...h('tank'), ...h('glow')], { opacity: 0 })
    gsap.set(h('dark'), { opacity: 0.68 })
    gsap.set(h('flood'), { y: 14 })
    gsap.set(h('clamp'), { opacity: 0, x: -60 })
    gsap.set(h('van'), { x: -900 })
    gsap.set(h('wipe'), { attr: { width: 0 } })

    const line = mobile ? '82%' : '62%'
    const tl = gsap.timeline({
      onUpdate: frame,
      defaults: { ease: 'none', duration: 0.3 },
      scrollTrigger: {
        trigger: q('[data-chapters]')[0],
        start: `top ${line}`,
        end: `bottom ${line}`,
        scrub: 0.5,
      },
    })
    const move = (at, c, duration = 0.35) => tl.to(view, { ...c, duration, ease: 'power1.inOut' }, at)

    move(0, cam(340, 570, 1.3))
    tl.to(h('water')[0], { strokeDashoffset: 0, duration: 0.45 }, 0.05)
      .to(h('water').slice(1), { strokeDashoffset: 0, duration: 0.15 }, 0.4)
      .to(h('drops'), { opacity: 1, duration: 0.08 }, 0.52)

    move(1, cam(740, 610, 1.45))
    tl.to(h('fan'), { rotation: 1440, svgOrigin: '884 655', duration: 4 }, 1)
      .to(h('heat')[0], { strokeDashoffset: 0, duration: 0.18 }, 1.15)
      .to(h('tank'), { opacity: 1, duration: 0.1 }, 1.3)
      .to(h('heat').slice(1), { strokeDashoffset: 0, duration: 0.2, stagger: 0.05 }, 1.36)
      .to(h('rad'), { opacity: 1, duration: 0.12, stagger: 0.05 }, 1.52)
      .to(h('wave'), { opacity: 1, duration: 0.1, stagger: 0.05 }, 1.58)

    move(2, cam(500, 480, 0.98))
    tl.to(h('power'), { strokeDashoffset: 0, duration: 0.25, stagger: 0.03 }, 2.1)
    // vrstni red luči: kopalnica, spalnica, kuhinja, dnevna, klet (kot v House.jsx)
    h('dark').forEach((room, i) => {
      const at = 2.3 + i * 0.07
      tl.to(h('glow').slice(i * 2, i * 2 + 2), { opacity: (j) => (j ? 1 : 0.28), duration: 0.03 }, at)
      tl.to(room, { opacity: 0, duration: 0.03 }, at)
    })

    move(3, cam(300, 700, 1.55), 0.25)
    tl.to(h('burst'), { opacity: 1, duration: 0.04 }, 3.12)
      .to(h('drops'), { opacity: 0, duration: 0.04 }, 3.14)
      .to(h('flood'), { y: -46, duration: 0.33 }, 3.14)
      .to(h('van'), { x: 0, duration: 0.28, ease: 'power2.out' }, 3.24)
      .to(h('clamp'), { opacity: 1, x: 0, duration: 0.08 }, 3.52)
      .to(h('burst'), { opacity: 0, duration: 0.04 }, 3.58)
      .to(h('flood'), { y: 14, duration: 0.25 }, 3.62)
      .to(h('drops'), { opacity: 1, duration: 0.05 }, 3.7)

    move(4, cam(360, 400, mobile ? 2.4 : 2.7), 0.3)
    tl.to(h('wipe'), { attr: { width: 270 }, duration: 0.32 }, 4.28)
    move(4.8, cam(500, 470, 0.95), 0.2)

    return () => stage.removeAttribute('transform')
  })

  return (
    <section id="storitve" ref={ref} className="bg-ink-2 text-white">
      <div className="mx-auto max-w-[100rem] px-5 pt-20 pb-10 sm:px-8 lg:pt-32 lg:pb-0">
        <h2 data-reveal className="section-title max-w-[14ch]">
          Ena ekipa za celo hišo
        </h2>
        <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
          Voda, toplota in elektrika so med seboj povezane. Zato jih uredimo skupaj in vam ni treba
          usklajevati treh različnih mojstrov.
        </p>
      </div>

      <div className="mx-auto max-w-[100rem] wide:grid wide:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="sticky top-18 z-10 h-[44svh] overflow-hidden border-b border-white/10 bg-ink-2 wide:order-2 wide:h-[calc(100svh-4.5rem)] wide:border-0 wide:mask-[linear-gradient(to_right,transparent,black_7%)]">
          <House />
        </div>

        <ol data-chapters className="px-5 sm:px-8">
          {services.map(({ title, text, urgent }) => (
            <li
              key={title}
              className="flex flex-col justify-center py-12 motion-safe:min-h-[64svh] wide:motion-safe:min-h-svh"
            >
              <h3 className="text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[clamp(2.5rem,3.9vw,4rem)] short:text-2xl">
                {title}
              </h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">{text}</p>
              {urgent && (
                <a href={company.phoneHref} className="btn btn-accent mt-7 self-start">
                  <Phone size={18} aria-hidden="true" />
                  {company.phoneShort}
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
