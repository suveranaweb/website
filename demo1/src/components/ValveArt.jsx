import { useRef, useState } from 'react'
import { gsap, useMotion } from '../hooks/useMotion.js'

const TICKS = Array.from({ length: 11 }, (_, i) => -130 + i * 26)
const OPEN = 52 // kot kazalca pri odprtem ventilu
const SHUT = -130

function Flange({ y }) {
  return (
    <g>
      <rect x="172" y={y} width="156" height="34" rx="5" fill="url(#jeklo)" />
      <path d={`M172 ${y + 17}h156`} stroke="#111315" strokeOpacity=".55" strokeWidth="3" />
      {[186, 294].map((x) => (
        <rect key={x} x={x} y={y - 7} width="20" height="48" rx="3" fill="#30353a" />
      ))}
    </g>
  )
}

export default function ValveArt() {
  const [open, setOpen] = useState(true)
  const parts = useRef({})
  const part = (name) => (el) => {
    parts.current[name] = el
  }

  const turn = (toOpen, instant) => {
    const { wheel, needle, water } = parts.current
    const d = instant ? 0 : 1.5
    gsap.to(wheel, { rotation: toOpen ? 0 : -216, svgOrigin: '250 640', duration: d, ease: 'power2.inOut', overwrite: true })
    gsap.to(needle, {
      rotation: toOpen ? OPEN : SHUT,
      svgOrigin: '418 176',
      duration: d * 1.2,
      delay: d * 0.3,
      ease: toOpen ? 'elastic.out(1,.5)' : 'power2.inOut',
      overwrite: true,
    })
    gsap.to(water, { y: toOpen ? 0 : 262, duration: d, delay: d * 0.2, ease: 'power1.inOut', overwrite: true })
  }

  const ref = useMotion((q, { mobile }) => {
    const { wheel, needle, water } = parts.current
    gsap.set(wheel, { rotation: -216, svgOrigin: '250 640' })
    gsap.set(needle, { rotation: SHUT, svgOrigin: '418 176' })
    gsap.set(water, { y: 262 })
    const start = gsap.delayedCall(0.6, () => turn(true))

    const st = { trigger: document.getElementById('domov'), start: 'top top', end: 'bottom top', scrub: 0.4 }
    gsap.to(q('[data-wheel-scroll]'), { rotation: 300, svgOrigin: '250 640', ease: 'none', scrollTrigger: st })
    gsap.to(q('[data-art]'), { y: mobile ? 0 : 90, ease: 'none', scrollTrigger: st })
    return () => start.kill()
  })

  const toggle = () => {
    turn(!open, window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setOpen(!open)
  }

  return (
    <div
      ref={ref}
      className="relative h-[40rem] overflow-hidden bg-ink-2 wide:absolute wide:inset-y-0 wide:right-0 wide:h-auto wide:w-[42%] wide:bg-transparent"
    >
      <svg
        data-art
        viewBox="0 0 560 900"
        preserveAspectRatio="xMidYMin meet"
        className="absolute inset-x-0 top-0 h-[112%] w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="jeklo">
            <stop offset="0" stopColor="#2a2e32" />
            <stop offset=".28" stopColor="#a9b0b5" />
            <stop offset=".42" stopColor="#e4e8ea" />
            <stop offset=".62" stopColor="#7d858b" />
            <stop offset="1" stopColor="#1f2326" />
          </linearGradient>
          <linearGradient id="jeklo-v" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2e32" />
            <stop offset=".35" stopColor="#d5dadd" />
            <stop offset="1" stopColor="#1f2326" />
          </linearGradient>
          <linearGradient id="voda">
            <stop offset="0" stopColor="#1f5f88" />
            <stop offset=".35" stopColor="#7cc4ea" />
            <stop offset="1" stopColor="#1b5478" />
          </linearGradient>
          <linearGradient id="kolo" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9446" />
            <stop offset="1" stopColor="#d65a05" />
          </linearGradient>
          <clipPath id="steklo">
            <rect x="203" y="264" width="94" height="236" />
          </clipPath>
        </defs>

        {/* navpična cev, gre čez rob na obeh straneh */}
        <rect x="200" y="-400" width="100" height="3000" fill="url(#jeklo)" />

        {/* odcep z manometrom */}
        <rect x="290" y="160" width="60" height="32" fill="url(#jeklo-v)" />
        <rect x="186" y="140" width="128" height="72" rx="8" fill="url(#jeklo)" />
        <circle cx="418" cy="176" r="98" fill="#2a2e32" />
        <circle data-gauge="" cx="418" cy="176" r="98" fill="none" stroke="#a9b0b5" strokeWidth="7" />
        <circle cx="418" cy="176" r="82" fill="#f7f7f5" />
        <path d="M371 215.500A61 61 0 0 1 418 115" fill="none" stroke="#7db8dc" strokeWidth="9" />
        <path d="M418 115A61 61 0 0 1 478 187" fill="none" stroke="#f56e0f" strokeWidth="9" />
        {TICKS.map((a) => (
          <path key={a} d="M418 104v13" stroke="#111315" strokeWidth="4" transform={`rotate(${a} 418 176)`} />
        ))}
        <text x="418" y="232" textAnchor="middle" fontSize="20" fontWeight="600" fill="#111315">
          bar
        </text>
        <g ref={part('needle')} transform={`rotate(${OPEN} 418 176)`}>
          <path d="M413 192l5-74 5 74Z" fill="#111315" />
        </g>
        <circle cx="418" cy="176" r="10" fill="#111315" />

        {/* stekleni del, kjer se vidi voda */}
        <rect x="200" y="260" width="100" height="244" fill="#15191c" />
        <g clipPath="url(#steklo)">
          <g ref={part('water')}>
            <path d="M203 268q24-12 47 0t47 0V800H203Z" fill="url(#voda)" />
            <g className="bubbles" fill="#d9f0fb" fillOpacity=".75">
              <circle cx="230" cy="470" r="6" />
              <circle cx="268" cy="430" r="4" />
              <circle cx="250" cy="380" r="5" />
              <circle cx="276" cy="330" r="7" />
              <circle cx="226" cy="310" r="4" />
            </g>
          </g>
        </g>
        <path d="M216 268v228" stroke="#fff" strokeOpacity=".4" strokeWidth="7" strokeLinecap="round" />
        <Flange y={234} />
        <Flange y={498} />

        {/* telo ventila */}
        <path d="M184 548h132l18 60v64l-18 60H184l-18-60v-64Z" fill="url(#jeklo)" />
        <Flange y={742} />

        {/* kolo: zunanja skupina se vrti s pomikanjem, notranja s klikom */}
        <circle cx="258" cy="654" r="142" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="34" />
        <g data-wheel-scroll="">
          <g ref={part('wheel')}>
            {[0, 72, 144, 216, 288].map((a) => (
              <path key={a} d="M236 640l6-142h16l6 142Z" fill="url(#kolo)" transform={`rotate(${a} 250 640)`} />
            ))}
            <circle cx="250" cy="640" r="142" fill="none" stroke="url(#kolo)" strokeWidth="34" />
            <circle cx="250" cy="640" r="151" fill="none" stroke="#ffc08f" strokeOpacity=".55" strokeWidth="4" />
            {[36, 108, 180, 252, 324].map((a) => (
              <circle key={a} cx="250" cy="498" r="8" fill="#b34700" transform={`rotate(${a} 250 640)`} />
            ))}
            <circle cx="250" cy="640" r="40" fill="url(#kolo)" />
            <path d="M250 618l19 11v22l-19 11-19-11v-22Z" fill="#30353a" />
          </g>
        </g>
      </svg>

      <button
        type="button"
        onClick={toggle}
        className="btn absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:left-auto sm:translate-x-0 short:right-5 short:bottom-4 border border-white/30 bg-ink text-white hover:border-accent sm:right-8"
      >
        {open ? 'Zaprite ventil' : 'Odprite ventil'}
      </button>
    </div>
  )
}
