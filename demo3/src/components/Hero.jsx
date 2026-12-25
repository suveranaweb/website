import { useRef } from 'react'
import { gsap, SCENE, SplitText, useMotion, whileVisible } from '../motion.js'
import OakScene, { FOCUS, VIEW } from './OakScene.jsx'

const NAV = 72
const badges = ['Brezplačno parkirišče', 'Letni vrt', 'Dostava in prevzem']

export default function Hero() {
  const root = useRef(null)
  const stage = useRef(null)
  const scene = useRef(null)

  // Prihod in življenje pod krošnjo
  useMotion(root, (q) => {
    SplitText.create(q('h1'), {
      type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
      onSplit: ({ lines }) => gsap.from(lines, { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.09 }),
    })
    gsap.from(q('[data-hero]'), { opacity: 0, y: 22, duration: 0.8, ease: 'power2.out', stagger: 0.1, delay: 0.35 })
    // Luči se prižgejo druga za drugo, z rahlim utripom
    gsap.from(q('[data-light]'), { opacity: 0, duration: 0.7, ease: 'bounce.out', stagger: 0.25, delay: 0.5 })
    gsap.from(q('[data-glow]'), { opacity: 0, duration: 1, stagger: 0.2, delay: 0.5 })

    const st = () => whileVisible(root.current)
    q('[data-lamp]').forEach((lamp, i) =>
      gsap.fromTo(lamp, { rotation: -1.6 }, {
        rotation: 1.6, svgOrigin: `${lamp.dataset.x} 380`, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, scrollTrigger: st(),
      }),
    )
    q('[data-fall]').forEach((leaf, i) => {
      const time = 7 + (i % 3) * 1.6
      gsap.timeline({ repeat: -1, delay: i * 1.3, repeatDelay: i % 2, scrollTrigger: st() })
        .fromTo(leaf, { y: 0 }, { y: 460, duration: time, ease: 'none' }, 0)
        .fromTo(leaf, { x: -40, rotation: -50 }, { x: 45, rotation: 70, transformOrigin: '50% 50%', duration: time / 4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 0)
        .fromTo(leaf, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0)
        .to(leaf, { opacity: 0, duration: 0.8 }, time - 0.8)
    })
    gsap.fromTo(q('[data-steam]'), { y: 14, opacity: 0 }, {
      keyframes: { y: [14, -4, -26], opacity: [0, 0.35, 0] }, duration: 3.2, ease: 'none', stagger: { each: 0.9, repeat: -1 }, scrollTrigger: st(),
    })
  })

  // Kamera se ob drsenju zapelje pod krošnjo do pogrnjene mize, prt pa postane ozadje naslednjega razdelka.
  useMotion(
    root,
    (q) => {
      const focus = (axis, zoom) => {
        const { offsetWidth: w, offsetHeight: h, offsetLeft, offsetTop } = scene.current
        const s = Math.max(w / VIEW.w, h / VIEW.h)
        return axis === 'x'
          ? stage.current.offsetWidth / 2 - offsetLeft - zoom * (w - (VIEW.x + VIEW.w - FOCUS.x) * s)
          : stage.current.offsetHeight / 2 - offsetTop - zoom * (h - (VIEW.h - FOCUS.y) * s)
      }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: `top ${NAV}px`, end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true },
      })
      q('[data-layer]').forEach((layer) => {
        const zoom = Number(layer.dataset.zoom)
        tl.to(layer, { scale: zoom, x: () => focus('x', zoom), y: () => focus('y', zoom), duration: 0.8, ease: 'power2.in' }, 0)
      })
      tl.to(q('[data-copy]'), { y: -140, autoAlpha: 0, duration: 0.26, ease: 'power1.in' }, 0)
        .to(q('[data-shade]'), { opacity: 0, duration: 0.3 }, 0.05)
        .to(q('[data-cloth]'), { opacity: 1, duration: 0.14 }, 0.64)
        .fromTo(q('[data-laid] span span'), { yPercent: 120 }, { yPercent: 0, duration: 0.14, stagger: 0.035, ease: 'power2.out' }, 0.74)
        // Pod prtom ni več česa risati
        .set(q('[data-layer]'), { visibility: 'hidden' }, 0.79)
        .to({}, { duration: 0.06 }, 0.94)
    },
    { query: SCENE },
  )

  return (
    <section ref={root} className="relative bg-night text-paper tall:h-[300svh]">
      <div ref={stage} className="relative h-[calc(100svh-4.5rem)] min-h-[42rem] overflow-hidden tall:sticky tall:top-18 tall:min-h-0">
        <div ref={scene} aria-hidden="true" className="absolute inset-x-0 bottom-14 h-[50%] md:bottom-0 md:h-[62%] lg:h-full">
          <OakScene />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-0 h-14 bg-[#20231d] md:hidden" />
        <div data-shade aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-night from-48% to-transparent to-72% lg:bg-linear-to-r lg:from-night/95 lg:from-12% lg:to-58%" />

        <div data-copy className="wrap relative z-10 flex h-full flex-col pt-8 sm:pt-14 lg:justify-center lg:pt-0">
          <h1 className="max-w-[12em] text-[clamp(2.375rem,min(1rem+5.4vw,10.5svh),6rem)] leading-[1.02] font-medium tracking-[-0.02em] lg:max-w-[8.6em]">
            Domača kuhinja, sveže malice in prostor za dobra druženja.
          </h1>
          <p data-hero className="mt-5 max-w-[27rem] text-[1.0625rem] leading-relaxed text-paper/85 lg:mt-7 lg:text-lg">
            Vsak dan sveže pripravljena kosila, pizze iz krušne peči in prijeten ambient v Velenju.
          </p>
          <div data-hero className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <a href="#rezervacija" className="btn btn-amber px-5 sm:px-6">Rezerviraj mizo</a>
            <a href="#malice" className="btn btn-ghost px-5 sm:px-6">Današnje malice</a>
          </div>
          <p data-hero className="mt-6 text-sm leading-relaxed text-paper/85 lg:mt-8">
            {badges.map((b, i) => <span key={b}>{i > 0 && <span className="text-amber-light"> • </span>}<span className="whitespace-nowrap">{b}</span></span>)}
          </p>
        </div>

        <div data-cloth aria-hidden="true" className="absolute inset-0 z-20 hidden place-items-center bg-paper opacity-0 tall:pointer-events-none tall:grid">
          <p data-laid className="flex flex-wrap justify-center gap-x-[0.25em] px-5 font-display text-[clamp(3rem,10vw,9.5rem)] leading-[1.1] font-medium tracking-[-0.02em] text-ink">
            {['Miza', 'je', 'pogrnjena.'].map((w) => (
              <span key={w} className="overflow-hidden pb-[0.15em]"><span className="inline-block">{w}</span></span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
