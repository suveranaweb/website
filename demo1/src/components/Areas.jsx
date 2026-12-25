import { areas } from '../data/site.js'
import { useMotion, gsap } from '../hooks/useMotion.js'

// Slovenj Gradec, Šoštanj, Velenje, Žalec, Celje
const ROUTE = 'M86 45C100 105 30 150 60 201C76 226 96 216 114 223C160 245 118 310 156 355C176 376 205 364 235 380'

export default function Areas() {
  const ref = useMotion((q, { mobile }) => {
    const path = q('[data-route]')[0]
    const total = path.getTotalLength()
    // Delež poti, pri katerem je kombi najbližje kraju.
    const arrival = ({ x, y }) => {
      let best = [Infinity, 0]
      for (let i = 0; i <= 100; i++) {
        const pt = path.getPointAtLength((total * i) / 100)
        const d = Math.hypot(pt.x - x, pt.y - y)
        if (d < best[0]) best = [d, i / 100]
      }
      return best[1]
    }

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      // Na telefonu je seznam nad zemljevidom, zato vožnjo sproži zemljevid, seznam pa ostane berljiv.
      scrollTrigger: mobile
        ? { trigger: q('svg')[0], start: 'top 75%', end: 'bottom 80%', scrub: 0.6 }
        : { trigger: q('[data-area-grid]')[0], start: 'top 65%', end: 'bottom 85%', scrub: 0.6 },
    })
    tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 0)
    tl.fromTo(
      q('[data-van]'),
      { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], start: 0, end: 0 } },
      { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 1 },
      0,
    )
    areas.forEach((a) => {
      const at = Math.max(0, arrival(a) - 0.03)
      tl.fromTo(q(`${mobile ? 'svg ' : ''}[data-town="${a.name}"]`), { opacity: 0.35 }, { opacity: 1, duration: 0.05 }, at)
    })
  })

  return (
    <section id="obmocje" ref={ref} className="section-y overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <p data-reveal className="max-w-xl text-lg leading-relaxed text-white/75">
          Doma smo v Velenju, na teren pa se redno odpravimo po vsej Savinjski dolini in na Koroško.
        </p>
        <h2 className="sr-only">Območje delovanja</h2>

        <div data-area-grid className="mt-10 grid items-center gap-12 wide:grid-cols-[3fr_2fr]">
          <ul>
            {areas.map((a) => (
              <li
                key={a.name}
                data-town={a.name}
                className="font-display text-[clamp(2.75rem,12vw,5rem)] leading-[1.06] font-bold tracking-[-0.045em] lg:text-[clamp(4.5rem,8.3vw,8.5rem)] lg:leading-none short:text-5xl"
              >
                <span className={a.home ? 'text-accent' : ''}>{a.name}</span>
              </li>
            ))}
            <li className="mt-4 text-xl text-white/75">in okolica</li>
          </ul>

          <svg
            viewBox="-34 10 354 400"
            role="img"
            aria-label="Shematski zemljevid poti: Slovenj Gradec, Šoštanj, Velenje, Žalec in Celje"
            className="mx-auto w-full max-w-md overflow-visible lg:max-w-none short:max-h-[calc(100svh-6rem)]"
          >
            <path d={ROUTE} fill="none" stroke="#3a4045" strokeWidth="13" strokeLinecap="round" />
            <path data-route d={ROUTE} fill="none" stroke="#f56e0f" strokeWidth="5" pathLength="1" strokeDasharray="1 2" />
            {areas.map((a) => (
              <g key={a.name} data-town={a.name}>
                <circle cx={a.x} cy={a.y} r={a.home ? 11 : 8} fill="#111315" stroke={a.home ? '#f56e0f' : '#fff'} strokeWidth="4" />
                <text x={a.x + a.dx * 1.6} y={a.y + a.dy * 1.4} textAnchor={a.anchor} fill="#fff" className="font-display text-[15px] font-bold">
                  {a.name}
                </text>
              </g>
            ))}
            <g data-van transform="translate(216 366)">
              <path d="M2 0h22q2 0 3 2l6 8 4 2v10H0V2q0-2 2-2Z" fill="#f7f7f5" stroke="#111315" strokeWidth="2" />
              <path d="M23 3h2l5 7h-7Z" fill="#1c2c3c" />
              <path d="M0 14h37v3H0Z" fill="#f56e0f" />
              <circle cx="8" cy="22" r="4" fill="#111315" stroke="#fff" strokeWidth="1.500" />
              <circle cx="29" cy="22" r="4" fill="#111315" stroke="#fff" strokeWidth="1.500" />
            </g>
          </svg>
        </div>
        <p data-reveal className="mt-10 max-w-md leading-relaxed text-white/75">
          Če vašega kraja ni na seznamu, nas pokličite in se dogovorimo.
        </p>
      </div>
    </section>
  )
}
