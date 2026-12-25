import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { useRichMotion } from '../lib/useRichMotion.js'
import { scene } from '../gl/scene.js'
import { STEPS } from '../data/site.js'
import SectionHeading from './SectionHeading.jsx'

// The section is LENGTH screens of scrolling; the timeline below uses the same unit.
const LENGTH = 5
const LAST_DAY = STEPS.at(-1).day
const DAYS = Array.from({ length: LAST_DAY }, (_, i) => i + 1)
const CLOSING = [...'Zdaj izberite svoj ']
  .map((char) => ({ char }))
  .concat([...'stil.'].map((char) => ({ char, accent: true })))

const stepStart = (i) => 0.85 + i * 0.9

/**
 * A halftone ruler (drawn by Field.jsx) runs past while the steps change, then
 * tilts into a road that floods the screen with light: from here on the page
 * uses the light theme.
 */
function RulerProcess() {
  const root = useRef(null)
  const stage = useRef(null)

  useGSAP(
    (_, contextSafe) => {
      const { ruler } = scene
      const labels = gsap.utils.toArray('[data-day]')
      const drive = { x: 0 } // 0 = beside the text, 1 = screen centre
      Object.assign(ruler, { day: -1.4, lens: 0, tilt: 0, widen: 1, flood: 0, drain: 0 })

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })

      tl.fromTo('[data-title-char]', { opacity: 0.12 }, { opacity: 1, duration: 0.12, stagger: 0.03 }, 0)
        .to('[data-title]', { opacity: 0, y: -60, duration: 0.25, ease: 'power1.in' }, 0.6)
        .to(ruler, { lens: 1, duration: 0.5, ease: 'sine.inOut' }, 0.65)

      // Keep the ruler moving at a near constant pace, with each step's day centred mid-step.
      let at = 0
      STEPS.forEach((step, i) => {
        const middle = stepStart(i) + 0.45
        tl.to(ruler, { day: step.day, duration: middle - at }, at)
        at = middle
      })
      tl.to(ruler, { day: LAST_DAY + 0.35, duration: 0.35, ease: 'sine.out' }, at).to(
        ruler,
        { day: LAST_DAY - 2.6, duration: LENGTH - at - 0.35, ease: 'sine.in' },
        at + 0.35,
      )

      gsap.utils.toArray('[data-step]').forEach((step, i) => {
        const rise = step.querySelectorAll('[data-rise]')
        const fade = step.querySelector('[data-fade]')
        const start = stepStart(i)
        tl.fromTo(rise, { yPercent: 110 }, { yPercent: 0, duration: 0.24, stagger: 0.04, ease: 'power3.out' }, start)
          .fromTo(fade, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }, start + 0.08)
          .to(rise, { yPercent: -110, duration: 0.18, stagger: 0.02, ease: 'power2.in' }, start + 0.7)
          .to(fade, { opacity: 0, y: -24, duration: 0.16, ease: 'power2.in' }, start + 0.7)
      })

      tl.to(ruler, { tilt: 1.2, duration: 1, ease: 'sine.inOut' }, 3.35)
        .fromTo('[data-closing-char]', { opacity: 0 }, { opacity: 1, duration: 0.1, stagger: 0.018 }, 3.55)
        .to('[data-closing]', { opacity: 0, y: -40, duration: 0.22, ease: 'power1.in' }, 4.2)
        .to(drive, { x: 1, duration: 0.75, ease: 'sine.inOut' }, 4.05)
        .to(ruler, { widen: 40, duration: 0.95, ease: 'power3.in' }, 4.0)
        .to(ruler, { flood: 1, duration: 0.7, ease: 'power1.in' }, 4.25)
        // From here on the showcase is in place and the dots dissolve behind it.
        .to(ruler, { drain: 1, duration: 0.65, ease: 'sine.inOut' }, LENGTH + 0.02)

      let head = null
      let jumps = scene.jumps
      const tick = contextSafe((_time, deltaMs) => {
        const box = root.current.getBoundingClientRect()
        const vh = window.innerHeight
        const height = stage.current.offsetHeight
        const top = parseFloat(getComputedStyle(stage.current).top)
        const raw = ((top - box.top) / (box.height - height)) * LENGTH

        ruler.visible = raw > -1.2 && raw < LENGTH + 0.9
        if (!ruler.visible) {
          scene.light = raw > 0 ? 1 : 0
          head = null
          return
        }
        // A little inertia on top of the scroll keeps notchy wheels and touch smooth.
        if (jumps !== scene.jumps) head = null
        jumps = scene.jumps
        head = head === null ? raw : head + (raw - head) * (1 - Math.exp(-deltaMs / 70))
        tl.time(gsap.utils.clamp(0, tl.duration(), head))
        scene.light = head >= LENGTH - 0.03 ? 1 : 0 // swapped while the flood hides it

        const wide = box.width >= 768
        const beside = box.width * (wide ? 0.27 : 0.13)
        const spacing = vh * 0.31
        ruler.x = beside + (box.width / 2 - beside) * drive.x
        ruler.y = top + height / 2 + Math.max(0, box.top - top)
        ruler.halfWidth = wide ? 34 : 18

        const nearest = STEPS.reduce((a, s) => (Math.abs(s.day - ruler.day) < Math.abs(a - ruler.day) ? s.day : a), 99)
        ruler.active = nearest
        ruler.glow =
          gsap.utils.clamp(0, 1, 1.5 - Math.abs(nearest - ruler.day) * 2.2) * ruler.lens * (1 - ruler.tilt / 1.2)

        labels.forEach((label, i) => {
          const offset = (DAYS[i] - ruler.day) * spacing
          const near = gsap.utils.clamp(0, 1, 1.25 - Math.abs(offset) / (vh * 0.27))
          label.style.transform = `translate3d(${ruler.x}px, ${height / 2 + offset}px, 0) translate(calc(-100% - 64px), -50%)`
          label.style.opacity = near * Math.max(0, 1 - ruler.tilt * 4)
          label.style.color = DAYS[i] === nearest && ruler.glow > 0.4 ? '#f5f5f5' : ''
        })
      })

      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        ruler.visible = false
        scene.light = 0
      }
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-[600svh]">
      {/* Link target: a little way in, where the title is fully lit. */}
      <span id="kako-deluje" className="absolute top-[45svh]" />
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        {DAYS.map((day) => (
          <span
            key={day}
            data-day
            aria-hidden="true"
            className="absolute top-0 left-0 hidden font-display text-sm font-bold whitespace-nowrap text-muted opacity-0 md:block"
          >
            Dan {day}
          </span>
        ))}

        <div className="absolute inset-y-0 right-5 left-[34%] grid items-center md:left-[46%] lg:right-10">
          <h2
            data-title
            aria-label="Kako deluje"
            className="col-start-1 row-start-1 font-display text-[15vw] leading-[0.94] font-bold tracking-[-0.055em] md:text-[min(10.5vw,24svh)]"
          >
            {['Kako', 'deluje'].map((line) => (
              <span key={line} aria-hidden="true" className="block">
                {[...line].map((char, i) => (
                  <span key={i} data-title-char>
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          {STEPS.map((step) => (
            <div key={step.number} data-step className="col-start-1 row-start-1">
              <p className="line-mask font-display text-2xl font-bold text-accent-text lg:text-3xl">
                <span data-rise className="block">
                  {step.number} /
                </span>
              </p>
              <h3 className="line-mask mt-2 font-display text-[8.4vw] leading-[1] font-bold tracking-[-0.045em] md:text-[min(5.4vw,11svh)]">
                <span data-rise className="block">
                  {step.title}
                </span>
              </h3>
              <p
                data-fade
                className="mt-4 max-w-[38ch] leading-relaxed text-pretty text-muted sm:text-lg lg:mt-6 lg:text-xl lg:leading-relaxed"
              >
                {step.text}
              </p>
            </div>
          ))}

          <p
            data-closing
            aria-label={CLOSING.map(({ char }) => char).join('')}
            className="col-start-1 row-start-1 font-display text-[9vw] leading-[1.02] font-bold tracking-[-0.045em] md:text-[min(5.4vw,11svh)]"
          >
            {CLOSING.map(({ char, accent }, i) => (
              <span key={i} data-closing-char aria-hidden="true" className={accent ? 'text-accent-text' : ''}>
                {char}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

function StaticProcess() {
  return (
    <section id="kako-deluje" className="px-5 py-20 lg:px-10 lg:py-28">
      <SectionHeading>Kako deluje</SectionHeading>
      <ol className="mt-12 grid border border-line lg:mt-16 lg:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.number}
            className="border-b border-line bg-panel/85 p-6 last:border-b-0 lg:border-r lg:border-b-0 lg:p-9 lg:last:border-r-0"
          >
            <p className="font-display text-2xl font-bold text-accent-text">{step.number} /</p>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em]">{step.title}</h3>
            <p className="mt-3 max-w-[38ch] leading-relaxed text-pretty text-muted lg:text-lg">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Process() {
  return useRichMotion() ? <RulerProcess /> : <StaticProcess />
}
