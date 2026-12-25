import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { useRef, useState } from 'react'
import { company, hours } from '../data.js'
import { now, openStatus, weekday } from '../dates.js'
import { gsap, useMotion } from '../motion.js'
import { LEAF } from './Leaf.jsx'

function MapArt() {
  return (
    <svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" data-map className="absolute inset-0 size-full" role="img" aria-label="Ilustrativni zemljevid z oznako gostilne ob Šaleški cesti">
      <rect width="800" height="560" fill="#e4dfcf" />
      <path d="M0 0H250C230 70 150 120 0 130Z" fill="#c3ccb0" />
      <path d="M560 560C580 470 680 430 800 440V560Z" fill="#c3ccb0" />
      <path d="M520 0C540 60 620 96 800 84V0Z" fill="#cdd5bb" />
      {[[70, 180, 80, 46], [176, 164, 60, 70], [90, 262, 110, 34], [300, 70, 90, 44], [420, 60, 56, 70], [300, 150, 60, 50], [560, 150, 100, 44], [690, 140, 60, 70], [600, 226, 60, 40], [80, 400, 70, 60], [180, 420, 100, 40], [320, 440, 60, 60], [420, 420, 90, 44], [660, 330, 90, 44], [500, 330, 60, 36]].map(([x, y, w, h]) => (
        <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} rx="3" fill="#d3ccb8" transform={`rotate(-7 ${x} ${y})`} />
      ))}
      <path d="M-10 520C120 480 180 540 300 526S470 520 560 400 700 250 810 256" stroke="#a9bfc0" strokeWidth="17" fill="none" />
      <g stroke="#f9f7f2" fill="none">
        <path d="M250-10C262 120 250 220 270 330S300 480 290 570M500-10C510 110 520 200 560 300S620 480 610 570M-10 150C160 138 330 130 500 120S700 100 810 110" strokeWidth="13" />
        <path d="M-10 374C160 356 330 322 480 290S700 236 810 190" strokeWidth="30" />
      </g>
      <path d="M-10 374C160 356 330 322 480 290S700 236 810 190" stroke="#d9a47f" strokeWidth="3" strokeDasharray="14 12" fill="none" />
      <path id="cesta" d="M40 342C180 326 330 292 480 260" fill="none" />
      <text fontSize="19" fontWeight="600" fill="#5b5d54" fontFamily="Inter, sans-serif"><textPath href="#cesta">Šaleška cesta</textPath></text>
      <g transform="translate(400 306)">
        <ellipse data-shadow cy="2" rx="22" ry="7" fill="#1c1e1b" opacity=".25" />
        <g data-pin>
          <path d="M0 0C-12-24-40-42-40-74A40 40 0 0 1 40-74C40-42 12-24 0 0Z" fill="#1c1e1b" />
          <path d={LEAF} transform="translate(0 -52) scale(1.15)" fill="#c86d3b" />
        </g>
      </g>
    </svg>
  )
}

export default function Location() {
  const [status] = useState(openStatus)
  const today = weekday(now().iso)
  const root = useRef(null)

  useMotion(root, (q) => {
    const map = q('[data-map]')[0]
    gsap.fromTo(map, { scale: 1.35, rotation: -5 }, {
      scale: 1, rotation: 0, ease: 'none',
      scrollTrigger: { trigger: map.parentElement, start: 'top bottom', end: 'center 55%', scrub: 0.4 },
    })
    gsap.timeline({ scrollTrigger: { trigger: map.parentElement, start: 'center 75%', once: true } })
      .from(q('[data-pin]'), { y: -420, duration: 0.55, ease: 'power2.in' })
      .from(q('[data-shadow]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'power2.in' }, 0)
      .to(q('[data-pin]'), { scaleY: 0.8, scaleX: 1.12, svgOrigin: '0 0', duration: 0.09, yoyo: true, repeat: 1 })
  })

  return (
    <section ref={root} id="lokacija" className="pt-16 pb-20 lg:pt-20 lg:pb-28">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 data-lines className="section-title">Delovni čas in lokacija</h2>
          <p className="mt-5 flex items-center gap-2.5 font-medium">
            <span className={`size-2.5 rounded-full ${status.open ? 'bg-[#4f7a3c]' : 'bg-amber'}`} aria-hidden="true" />
            {status.text}
          </p>
          <dl className="mt-6 border-t border-line">
            {hours.map((h) => (
              <div key={h.label} className={`flex justify-between border-b border-line py-3.5 ${h.days.includes(today) ? 'font-semibold' : 'text-muted'}`}>
                <dt>{h.label}</dt>
                <dd className="tabular-nums">{h.open}–{h.close}</dd>
              </div>
            ))}
          </dl>
          <address className="mt-6 not-italic">
            <p className="flex min-h-11 items-center gap-3"><MapPin size={20} className="shrink-0 text-amber-deep" aria-hidden="true" />{company.address}</p>
            <a href={company.phoneHref} className="flex min-h-11 w-fit items-center gap-3 underline-offset-4 hover:underline"><Phone size={20} className="shrink-0 text-amber-deep" aria-hidden="true" />{company.phone}</a>
          </address>
        </div>
        <div className="relative min-h-[24rem] overflow-hidden sm:min-h-[34rem]">
          <MapArt />
          <a href={company.maps} target="_blank" rel="noreferrer" className="btn absolute bottom-4 left-4 bg-night text-paper hover:bg-moss">
            Pokaži pot<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> v Google Zemljevidih (novo okno)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
