import { useRef } from 'react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useGSAP } from '@gsap/react'
import { ArrowDown, Ruler, Trees, Truck } from 'lucide-react'
import { splitLines } from '../animations.js'
import hero from '../assets/hero.webp'

gsap.registerPlugin(DrawSVGPlugin)

const TRUST = [
  { icon: Trees, label: '100 % slovenski les' },
  { icon: Ruler, label: 'Izdelava po meri' },
  { icon: Truck, label: 'Dostava in montaža' },
]

// Kotirne črte so v koordinatah slike (1800 × 1600), zato se vedno ujemajo z mizo.
function Dimensions() {
  return (
    <svg viewBox="0 0 1800 1600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
      <g fill="none" stroke="#f5f4f0" strokeWidth="3">
        <path data-dim d="M253 1444 1411 1490" />
        <path data-dim d="M253 1420v48M1411 1466v48" />
        <path data-dim d="M1564 828 1554 1191" />
        <path data-dim d="M1540 828h48M1530 1191h48" />
      </g>
      <g data-dim-label fill="#f5f4f0" fontFamily="var(--font-sans)" fontWeight="600" fontSize="38">
        <text data-count="220" x="780" y="1446" textAnchor="middle" transform="rotate(2.3 780 1446)">
          220 cm
        </text>
        <text data-count="75" x="1534" y="1010" textAnchor="middle" transform="rotate(-90 1534 1010)">
          75 cm
        </text>
      </g>
    </svg>
  )
}

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const title = splitLines('[data-title]', { delay: 0.1 })
        // Meri se odštejeta skupaj s kotirnima črtama
        gsap.utils.toArray('[data-count]').forEach((el, i) => {
          const n = { v: 0 }
          gsap.to(n, {
            v: +el.dataset.count,
            duration: 1.1,
            delay: 0.9 + i * 0.25,
            ease: 'power2.out',
            onUpdate: () => (el.textContent = `${Math.round(n.v)} cm`),
          })
        })
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('[data-hero]', { y: 26, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, 0.45)
          .from('[data-shot]', { scale: 1.07, duration: 1.6 }, 0)
          .from('[data-dim]', { drawSVG: 0, duration: 0.6, stagger: 0.12 }, 0.9)
          .from('[data-dim-label]', { opacity: 0, duration: 0.4 }, 0.9)
        gsap.fromTo(
          '[data-parallax]',
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
          },
        )
        return () => title.revert()
      })
    },
    { scope: root },
  )

  return (
    <section id="vrh" ref={root} className="@container">
      <div className="lg:grid lg:min-h-[34rem] xl:min-h-[clamp(34rem,calc(100svh-9.5rem),54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <div className="flex items-center px-5 pt-10 pb-10 md:px-10 md:pt-14 lg:py-12 lg:pr-12 lg:pl-[max(2.5rem,calc((100cqw-82rem)/2+2.5rem))]">
          <div className="max-w-xl">
            <h1
              data-title
              className="font-display text-[clamp(2.25rem,1.5rem+3vw,3.9rem)] lg:max-xl:text-[2.875rem] leading-[1.06] font-bold tracking-[-0.035em]"
            >
              Masivno pohištvo in leseni izdelki po vaši meri.
            </h1>
            <p data-hero className="mt-6 max-w-[30rem] text-lg leading-relaxed text-muted">
              Ročna izdelava iz slovenskega hrasta in oreha v naši delavnici v Velenju. Brez posrednikov, neposredno od
              mojstra.
            </p>
            <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#katalog" className="btn btn-solid">
                Razišči katalog
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a href="#povprasevanje" className="btn btn-line">
                Pošlji povpraševanje po meri
              </a>
            </div>
          </div>
        </div>
        <div className="relative aspect-[9/8] overflow-hidden bg-stone-deep sm:aspect-[6/5] lg:aspect-auto">
          <div data-parallax className="absolute inset-x-0 -inset-y-[5%]">
            <div data-shot className="absolute inset-0">
              <img
                src={hero}
                width="1800"
                height="1600"
                fetchPriority="high"
                alt="Hrastova jedilna miza s klopema v svetlem prostoru"
                className="size-full object-cover"
              />
              <Dimensions />
            </div>
          </div>
        </div>
      </div>
      <div className="border-y border-line">
        <ul className="wrap grid gap-x-8 sm:grid-cols-3">
          {TRUST.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 border-b border-line py-4 font-medium last:border-0 sm:border-0 sm:py-6"
            >
              <Icon size={22} strokeWidth={1.75} className="shrink-0 text-oak" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
