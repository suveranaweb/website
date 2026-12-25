import { useRef } from 'react'
import { gsap, SCENE, useMotion, whileVisible } from '../motion.js'

const steps = [
  { title: 'Testo vzhaja dva dni.', text: 'Moka, voda, sol, malo kvasa. Vse ostalo naredi čas.' },
  { title: 'Pelati in nič drugega.', text: 'Zmečkamo jih na roko in dodamo ščepec soli.' },
  { title: 'Mocarela, natrgana na roko.', text: 'Neenaki kosi so namerno neenaki.' },
  { temp: true, text: 'Devetdeset sekund ob ognju iz bukovih drv.' },
  { title: 'Bazilika čisto na koncu.', text: 'Margerita iz krušne peči, 8,90 €.', last: true },
]

const polar = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)]
const f = (n) => n.toFixed(1)

/** Zaprta mehka oblika iz polmerov po obodu. */
function blob(radii) {
  const n = radii.length
  const pts = radii.map((r, i) => polar(r, (i * 360) / n))
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const start = mid(pts[n - 1], pts[0])
  return `M${start.map(f)}${pts.map((p, i) => `Q${p.map(f)} ${mid(p, pts[(i + 1) % n]).map(f)}`).join('')}Z`
}

const DOUGH = blob([236, 228, 241, 232, 226, 239, 230, 242, 227, 235, 240, 229, 237, 231])
const INNER = blob([198, 192, 203, 195, 190, 201, 194, 199, 191, 202, 196, 193])
const SPIRAL = `M0 0${Array.from({ length: 150 }, (_, i) => `L${polar(((i + 1) / 150) * 172, i * 14.4).map(f)}`).join('')}`

const CHEESE = [[40, 20, 34], [105, 62, 40], [118, 128, 32], [112, 196, 38], [122, 250, 35], [108, 318, 41], [52, 150, 30], [150, 95, 24], [60, 275, 30], [152, 165, 23], [150, 355, 26], [150, 285, 22]]
const BASIL = [[78, 35, 20], [130, 80, 140], [80, 110, 250], [140, 215, 60], [85, 230, 170], [135, 330, 300], [30, 330, 100], [96, 168, 20]]
const CHAR = [[214, 12, 15], [218, 48, 9], [212, 86, 17], [217, 130, 11], [213, 171, 14], [217, 205, 9], [213, 243, 18], [216, 290, 12], [214, 328, 15]]
const CRUMBS = Array.from({ length: 34 }, (_, i) => [...polar(165 + ((i * 53) % 105), i * 47), 1.5 + (i % 4)])

/** `live` dele animira časovnica; odrezani kos je že pečena, mirujoča kopija. */
function Pizza({ live }) {
  const part = (name) => (live ? { [`data-${name}`]: '' } : {})
  return (
    <>
      <g {...part('dough')}>
        <path {...part('crust')} d={DOUGH} fill="#d9964e" />
        <path {...part('crumb')} d={INNER} fill="#edc988" />
      </g>
      <g {...part('char')} fill="#7a431f">
        {CHAR.map(([r, a, s]) => {
          const [x, y] = polar(r, a)
          return <ellipse key={a} cx={f(x)} cy={f(y)} rx={s} ry={s * 0.45} transform={`rotate(${a + 90} ${f(x)} ${f(y)})`} opacity=".7" />
        })}
      </g>
      <path {...part('sauce')} d={SPIRAL} pathLength="1" strokeDasharray="1" stroke="#b23e25" strokeWidth="38" strokeLinecap="round" fill="none" />
      <path {...part('swirl')} d={SPIRAL} pathLength="1" strokeDasharray="1" stroke="#c9553a" strokeWidth="6" fill="none" opacity=".7" />
      {CHEESE.map(([r, a, s], i) => {
        const [x, y] = polar(r, a)
        return (
          <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${a * 3})`}>
            <g {...part('cheese')}>
              <path {...part('melt')} d={blob([s, s * 0.8, s * 1.1, s * 0.86, s * 1.05, s * 0.78, s])} fill="#f3d793" />
              <path d={blob([s * 0.66, s * 0.5, s * 0.7, s * 0.56, s * 0.68, s * 0.5])} fill="#fff6dd" />
            </g>
          </g>
        )
      })}
      {BASIL.map(([r, a, rot], i) => {
        const [x, y] = polar(r, a)
        return (
          <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${rot})`}>
            <g {...part('basil')}>
              <path d="M-28 0C-16-20 12-20 30 0C12 19-16 19-28 0Z" fill={i % 2 ? '#4f7434' : '#5f8740'} />
              <path d="M-26 0H24M-8 0l8-8M-8 0l8 8M6 0l7-6M6 0l7 6" stroke="#355022" strokeWidth="1.8" fill="none" />
            </g>
          </g>
        )
      })}
    </>
  )
}

const [ax, ay] = polar(300, 157.5)
const [bx, by] = polar(300, 202.5)
const WEDGE = `M0 0L${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}Z`

const flames = (heights) => {
  const w = 1200 / heights.length
  return `M0 500V400${heights.map((h, i) => `C${i * w + w * 0.1} ${500 - h * 0.4} ${i * w + w * 0.62} ${500 - h * 0.55} ${i * w + w * 0.5} ${500 - h}C${i * w + w * 0.95} ${500 - h * 0.7} ${i * w + w * 1.02} ${500 - h * 0.35} ${(i + 1) * w} 400`).join('')}V500Z`
}
const FIRE = [
  ['#8f3517', [330, 430, 300, 470, 380, 450, 320, 480, 340]],
  ['#cf5a22', [250, 330, 370, 260, 390, 300, 360, 270, 380, 300]],
  ['#ef9a3a', [210, 170, 280, 230, 180, 290, 200, 260, 190, 240, 200]],
  ['#fbd98a', [130, 170, 140, 190, 130, 160, 180, 130, 170, 150, 180, 140]],
]

export default function PizzaScene({ onOpenPizzas }) {
  const root = useRef(null)

  useMotion(
    root,
    (q) => {
      const items = q('[data-step]')
      const temp = { v: 20 }
      const number = q('[data-temp]')[0]
      const paint = () => { number.textContent = Math.round(temp.v) }
      const O = { svgOrigin: '0 0' }
      // Na ozkem zaslonu pizza sega skoraj do robov: testo ne zaniha čez, kos pa se odmakne manj.
      const wide = window.matchMedia('(min-width: 64rem)').matches

      // Začetek: surova krogla testa. Privzeto stanje v HTML je pečena pica (omejeno gibanje).
      paint()
      gsap.set(q('[data-dough]'), { scale: 0.36, ...O })
      gsap.set(q('[data-crust]'), { fill: '#f6e8c9' })
      gsap.set(q('[data-crumb]'), { fill: '#efdcb4' })
      gsap.set(q('[data-melt]'), { fill: '#fffaf0' })
      gsap.set(q('[data-char], [data-cut]'), { opacity: 0 })
      gsap.set(q('[data-sauce], [data-swirl]'), { strokeDashoffset: 1, opacity: 0 })
      gsap.set(q('[data-cheese]'), { scale: 3.4, y: -90, opacity: 0, ...O })
      gsap.set(q('[data-basil]'), { scale: 4, x: -160, rotation: 200, opacity: 0, ...O })
      gsap.set(q('[data-fire]'), { yPercent: 105 })
      gsap.set(q('[data-turn]'), { rotation: -420, ...O })
      gsap.set(items.slice(1), { autoAlpha: 0, y: 70 })
      gsap.set(q('[data-stage]'), { backgroundColor: '#c86d3b', color: '#1c1e1b' })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      tl.to(q('[data-turn]'), { rotation: 0, duration: 5.4, ease: 'power1.out' }, 0)
      items.forEach((el, i) => {
        const t = i * 1.2
        if (i) tl.to(el, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' }, t)
        if (i < items.length - 1) tl.to(el, { autoAlpha: 0, y: -70, duration: 0.24, ease: 'power2.in' }, t + 0.94)
      })
      // 1 testo, 2 pelati, 3 mocarela
      tl.to(q('[data-dough]'), { scale: 1, duration: 1.05, ease: wide ? 'back.out(1.3)' : 'power2.out' }, 0.1)
        .set(q('[data-sauce], [data-swirl]'), { opacity: (i) => (i ? 0.7 : 1) }, 1.2)
        .to(q('[data-sauce], [data-swirl]'), { strokeDashoffset: 0, duration: 0.95 }, 1.2)
        .to(q('[data-cheese]'), { scale: 0.86, y: 0, duration: 0.3, ease: 'power2.in', stagger: 0.055 }, 2.35)
        .to(q('[data-cheese]'), { opacity: 1, duration: 0.12, stagger: 0.055 }, 2.35)
        // 4 v peč
        .to(q('[data-stage]'), { backgroundColor: '#17110d', color: '#f9f7f2', duration: 0.35 }, 3.4)
        .to(q('[data-fire]'), { yPercent: 0, duration: 0.5, ease: 'power2.out', stagger: 0.05 }, 3.45)
        .to(q('[data-plate]'), { scale: 0.7, duration: 0.5, ease: 'power1.inOut' }, 3.4)
        .to(q('[data-flour]'), { opacity: 0, duration: 0.2 }, 3.4)
        .to(temp, { v: 430, duration: 0.75, ease: 'power1.out', onUpdate: paint }, 3.55)
        .to(q('[data-crust]'), { fill: '#d9964e', duration: 0.7 }, 3.85)
        .to(q('[data-crumb]'), { fill: '#edc988', duration: 0.7 }, 3.85)
        .to(q('[data-melt]'), { fill: '#f3d793', duration: 0.7 }, 3.85)
        .to(q('[data-cheese]'), { scale: 1, duration: 0.7 }, 3.85)
        .to(q('[data-char]'), { opacity: 1, duration: 0.5 }, 4.05)
        // 5 iz peči, bazilika in prvi kos
        .to(q('[data-fire]'), { yPercent: 105, duration: 0.4, ease: 'power2.in', stagger: 0.04 }, 4.6)
        .to(q('[data-stage]'), { backgroundColor: '#efeadf', color: '#1c1e1b', duration: 0.35 }, 4.65)
        .to(q('[data-plate]'), { scale: 1, duration: 0.5, ease: 'power1.inOut' }, 4.6)
        .to(q('[data-basil]'), { scale: 1, x: 0, rotation: 0, duration: 0.4, ease: 'power2.out', stagger: 0.04 }, 4.9)
        .to(q('[data-basil]'), { opacity: 1, duration: 0.1, stagger: 0.04 }, 4.9)
        .set(q('[data-cut]'), { opacity: 1 }, 5.62)
        .fromTo(q('[data-slice]'), { x: 0, rotation: 0 }, { x: wide ? -74 : -38, rotation: wide ? -5 : -3, ...O, duration: 0.5, ease: 'power2.out' }, 5.62)
        .to({}, { duration: 0.5 })

      q('[data-flame]').forEach((el, i) =>
        gsap.fromTo(el, { scaleY: 0.86, skewX: -3 }, {
          scaleY: 1.06, skewX: 3, transformOrigin: '50% 100%', duration: 0.42 + i * 0.13, ease: 'sine.inOut', yoyo: true, repeat: -1,
          scrollTrigger: whileVisible(root.current),
        }),
      )
    },
    { query: SCENE },
  )

  return (
    <section ref={root} aria-labelledby="pizza-naslov" className="relative tall:h-[620svh]">
      <h2 id="pizza-naslov" className="sr-only">Kako nastane pizza iz krušne peči</h2>
      <div data-stage className="overflow-hidden bg-linen py-20 tall:sticky tall:top-0 tall:h-svh tall:py-0">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[54%] tall:block">
          {FIRE.map(([fill, h]) => (
            <div key={fill} data-fire className="absolute inset-0">
              <svg data-flame viewBox="0 0 1200 500" preserveAspectRatio="none" className="size-full"><path d={flames(h)} fill={fill} /></svg>
            </div>
          ))}
        </div>

        <div className="wrap relative grid gap-10 lg:grid-cols-2 lg:items-center tall:h-full tall:block">
          <ol className="space-y-9 tall:absolute tall:inset-x-5 tall:top-23 tall:h-56 tall:space-y-0 sm:tall:inset-x-8 lg:tall:inset-x-auto lg:tall:inset-y-0 lg:tall:left-8 lg:tall:z-10 lg:tall:h-auto lg:tall:w-[46%]">
            {steps.map((s, i) => (
              <li key={i} data-step className="tall:absolute tall:inset-x-0 tall:top-0 lg:tall:top-[36%]">
                <h3 className={`text-[clamp(2.375rem,1.4rem+4.4vw,6rem)] leading-[1.02] font-medium tracking-[-0.02em] ${s.last ? 'lg:max-w-[5.6em]' : ''}`}>
                  {s.temp ? <span className="lining-nums tabular-nums"><span data-temp>430</span> °C</span> : s.title}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed lg:mt-6 lg:text-xl">{s.text}</p>
                {s.last && (
                  <a href="#jedilni-list" onClick={onOpenPizzas} className="btn mt-4 bg-night text-paper hover:bg-amber-deep lg:mt-8">Vse pizze</a>
                )}
              </li>
            ))}
          </ol>
          {/* Prostor med besedilom in spodnjo vrstico; pizza se mu prilagodi, zato nikoli ne sega čez rob. */}
          <div className="tall:absolute tall:inset-x-0 tall:top-[19.5rem] tall:bottom-20 tall:flex tall:items-center tall:justify-center md:tall:top-[20rem] md:tall:bottom-6 lg:tall:top-18 lg:tall:right-[-4vw] lg:tall:bottom-0 lg:tall:left-auto">
            <div data-plate className="mx-auto aspect-square w-full max-w-xl tall:mx-0 tall:w-[min(86vw,100svh-24.5rem)] tall:max-w-none tall:shrink-0 md:tall:w-[min(84vw,100svh-21.5rem)] lg:tall:w-[min(54vw,96svh)]">
            <svg viewBox="-270 -270 540 540" className="size-full overflow-visible" aria-hidden="true">
              <defs><clipPath id="kos"><path d={WEDGE} /></clipPath></defs>
              <g data-flour fill="#fffaf0" className="hidden tall:block">
                {CRUMBS.map(([x, y, r], i) => <circle key={i} cx={f(x)} cy={f(y)} r={r} />)}
              </g>
              <g data-turn>
                <Pizza live />
                <g data-cut>
                  <path d={WEDGE} fill="#efeadf" />
                  <g data-slice transform="translate(-60 0)"><g clipPath="url(#kos)"><Pizza /></g></g>
                </g>
              </g>
            </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
