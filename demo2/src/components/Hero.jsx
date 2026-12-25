import { useLayoutEffect, useRef } from 'react'
import { gsap, SCENE, SplitText, useMotion } from '../motion.js'
import { StillLife } from './Art.jsx'

const NAV = 72

/** Oder se prilepi, ko je viden v celoti: na telefonu, kjer je višji od zaslona, šele ob svojem spodnjem robu. */
const stickAt = (stage) => Math.min(NAV, document.documentElement.clientHeight - stage.offsetHeight)

export default function Hero() {
  const root = useRef(null)
  const stage = useRef(null)

  useLayoutEffect(() => {
    const el = stage.current
    const place = () => el.style.setProperty('--stick', `${stickAt(el)}px`)
    place()
    const ro = new ResizeObserver(place)
    ro.observe(el)
    window.addEventListener('resize', place)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [])

  // Prihod in mirovanje
  useMotion(root, (q) => {
    gsap.set(q('[data-leaf]'), { transformOrigin: '0% 50%' })
    gsap.from(q('[data-sun-in]'), { scale: 0, svgOrigin: '300 400', duration: 1.8, ease: 'power3.out' })
    gsap.from(q('[data-hero]'), { opacity: 0, y: 20, duration: 1, ease: 'power2.out', stagger: 0.12, delay: 0.6 })
    gsap.from(q('[data-stem]'), { strokeDashoffset: 1, duration: 1.6, ease: 'power2.out', stagger: 0.15, delay: 0.3 })
    gsap.from(q('[data-leaf]'), { scale: 0, duration: 1, ease: 'back.out(1.5)', stagger: 0.026, delay: 0.6 })

    q('[data-branch]').forEach((b, i) =>
      gsap.fromTo(b, { rotation: -1.3 }, {
        rotation: 1.5, svgOrigin: '282 600', duration: 4 + i * 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1,
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      }),
    )

    // Naslov: besede se dvignejo ob prihodu in se ob drsenju razidejo vsaka s svojo hitrostjo
    const { words } = SplitText.create(q('h1'), { type: 'words' })
    gsap.from(words, { opacity: 0, rotate: 5, duration: 1.1, ease: 'power3.out', stagger: 0.07 })
    gsap.to(words, {
      y: (i) => -250 + i * 24, x: (i) => ((i % 3) - 1) * 40, ease: 'power1.in',
      scrollTrigger: { trigger: root.current, start: `top ${NAV}px`, end: () => `+=${window.innerHeight * 0.6}`, scrub: 0.4, invalidateOnRefresh: true },
    })
    gsap.to(q('[data-copy]'), {
      autoAlpha: 0, ease: 'power1.in',
      scrollTrigger: { trigger: root.current, start: `top ${NAV - 40}px`, end: () => `+=${window.innerHeight * 0.5}`, scrub: 0.4, invalidateOnRefresh: true },
    })

    if (!window.matchMedia('(hover: hover)').matches) return
    const el = root.current
    const follow = (name) => gsap.quickTo(q(name), 'x', { duration: 1.4, ease: 'power2.out' })
    const light = follow('[data-pointer]')
    const sun = follow('[data-sun-pointer]')
    const move = (e) => {
      const x = e.clientX / window.innerWidth - 0.5
      light(x * -70)
      sun(x * 44)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  })

  // Scena ob drsenju
  useMotion(
    root,
    (q) => {
      const wind = gsap.utils.random
      const cover = () => {
        const unit = q('svg')[0].clientHeight / 1000
        return Math.hypot(window.innerWidth, window.innerHeight) / unit
      }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: () => `top ${stickAt(stage.current)}px`,
          end: () => `bottom ${stickAt(stage.current) + stage.current.offsetHeight}px`,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })

      // Veter odnese liste. Vsak list je v zasukani skupini, zato smer vetra preračunamo v njegov prostor.
      q('[data-leaf]').forEach((leaf) => {
        const a = (leaf.dataset.angle * Math.PI) / 180
        const dx = wind(260, 900)
        const dy = wind(-520, 60)
        tl.to(leaf, {
          x: dx * Math.cos(a) + dy * Math.sin(a), y: dy * Math.cos(a) - dx * Math.sin(a),
          rotation: wind(-260, 320), duration: wind(0.3, 0.45), ease: 'power1.in',
        }, wind(0.03, 0.32))
        tl.to(leaf, { opacity: 0, duration: 0.1 }, 0.66)
      })

      tl.to(q('[data-window]'), { x: -170, y: 110, skewX: -9, duration: 0.55 }, 0)
        .to(q('[data-window]'), { opacity: 0, duration: 0.2 }, 0.45)
        // Kamni zalebdijo, brisača se odkotali
        .to(q('[data-stone]'), { y: (i) => [-60, -150, -250][i], x: (i) => [-8, 22, -26][i], rotation: (i) => [-5, 9, -14][i], transformOrigin: '50% 50%', duration: 0.5, ease: 'sine.inOut' }, 0)
        .to(q('[data-towel]'), { x: 74, duration: 0.5, ease: 'sine.inOut' }, 0)
        .to(q('[data-swirl]'), { rotation: 160, svgOrigin: '529 839', duration: 0.5, ease: 'sine.inOut' }, 0)
        // Miza se spusti, sonce zraste in postane ozadje naslednje scene
        .to(q('[data-ground]'), { y: 1100, duration: 0.42, ease: 'power1.in' }, 0.46)
        .to(q('[data-table]'), { yPercent: 160, duration: 0.3, ease: 'power1.in' }, 0.46)
        .fromTo(q('[data-sun]'), { attr: { r: 262, cy: 400 } }, { attr: { r: 330, cy: 350 }, duration: 0.45 }, 0)
        .to(q('[data-sun]'), { attr: { r: cover }, duration: 0.5, ease: 'power2.in' }, 0.45)
        .to(q('[data-sun]'), { fill: '#f1ece4', duration: 0.3 }, 0.66)
        // Zadnji del poti: čez že enobarvno ozadje pridrsi napis »Aura«
        .to({}, { duration: 0.42 }, 0.96)
    },
    SCENE,
  )

  return (
    <section ref={root} className="relative bg-sand">
      <div
        ref={stage}
        className="relative overflow-hidden bg-[linear-gradient(110deg,#f3eadf,#e9ddce_45%,#d8c3ae)] pb-20 md:pb-0 tall:sticky tall:top-(--stick) wide:h-[calc(100svh-4.5rem)] wide:max-h-[max(36rem,min(66vw,90rem))] wide:min-h-[36rem]"
      >
        <div data-table aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/5 border-t-4 border-[#f8f0e5] bg-[#eadfd1] wide:block" />
        <div data-copy className="wrap relative z-10 pt-12 sm:pt-16 wide:flex wide:h-[80%] wide:flex-col wide:justify-center wide:pt-0">
          <h1 className="max-w-[7.2em] text-[2.75rem] leading-[1.08] tracking-[-0.02em] sm:text-7xl wide:text-[clamp(3.25rem,min(6.4vw,11.5svh),7rem)]">
            Prostor za vaš mir, nego in dobro počutje.
          </h1>
          <p data-hero className="mt-6 max-w-md text-lg leading-relaxed text-[#574d46]">
            Sodobna nega obraza, sprostitvene masaže in profesionalna manikura v srcu Velenja.
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <a href="#rezervacija" className="btn btn-primary">Rezerviraj termin</a>
            <a href="#cenik" className="btn btn-quiet">Poglej cenik</a>
          </div>
          <p data-hero className="mt-7 text-sm leading-relaxed text-[#574d46] wide:absolute wide:bottom-[-18%] wide:left-8 wide:mt-0">
            Brezplačno&nbsp;parkirišče • Darilni&nbsp;boni • Spletno&nbsp;naročanje
          </p>
        </div>
        <div className="relative mx-auto mt-6 aspect-[4/5] h-[min(118vw,72svh)] wide:absolute wide:right-[max(0rem,calc((100vw-108rem)/8))] wide:bottom-0 wide:mt-0 wide:h-full">
          <div data-table aria-hidden="true" className="absolute -inset-x-[100vw] -bottom-20 h-[calc(20%+5rem)] border-t-4 border-[#f8f0e5] bg-[#eadfd1] md:bottom-0 md:h-1/5 wide:hidden" />
          <StillLife className="relative size-full overflow-visible" />
        </div>
      </div>
      <div aria-hidden="true" className="hidden h-[180svh] tall:block" />
    </section>
  )
}
