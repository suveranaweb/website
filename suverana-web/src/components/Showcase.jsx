import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { useRichMotion } from '../lib/useRichMotion.js'
import { scrollToTarget, pauseScroll, resumeScroll, rememberPosition } from '../lib/scroll.js'
import { scene } from '../gl/scene.js'
import { createCoil } from '../gl/coil.js'
import { TEMPLATES } from '../data/site.js'

const LAST = TEMPLATES.length - 1
// The section is LENGTH screens of scrolling. The coil runs from FIRST_PHASE
// (first card still out of sight) to LAST_PHASE (last card just past the front).
const LENGTH = 5.2
const FIRST_PHASE = -2.15
const LAST_PHASE = LAST + 0.3
const MAX_SHEAR = 0.06

const phaseAt = (u) => FIRST_PHASE + (u / LENGTH) * (LAST_PHASE - FIRST_PHASE)
const positionOf = (phase) => ((phase - FIRST_PHASE) / (LAST_PHASE - FIRST_PHASE)) * LENGTH

/** Slows each card down at the front without ever stopping the coil. */
const ease = (phase) => phase - (Math.sin(phase * Math.PI * 2) / (Math.PI * 2)) * 0.55

/** `onOpen(event)` runs before the browser follows a link to the demo. */
function Caption({ template, onPick, onOpen }) {
  return (
    <>
      <div>
        <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-balance lg:text-3xl">
          <span className="text-accent-text">#{template.id}</span> {template.title}
        </h3>
        <p className="mt-1 text-muted lg:text-lg">{template.text}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => onPick(template.id)}>
          Želim ta stil<span className="sr-only">: {template.title}</span>
        </button>
        <a
          href={template.previewUrl}
          onClick={onOpen}
          className="btn btn-ghost"
        >
          Ogled primera<span className="sr-only">: {template.title}</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </>
  )
}

/** Scroll-driven reel: each template rolls past on a coil, carrying its caption with it. */
function CoilReel({ onPick }) {
  const root = useRef(null)
  const stage = useRef(null)
  const canvas = useRef(null)
  const zoomTo = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const captions = gsap.utils.toArray('[data-caption]')
      const coil = createCoil(
        canvas.current,
        TEMPLATES.map((t) => t.image),
      )

      // The headline lights up as the flood dissolves, then steps back for the cards.
      const headline = gsap
        .timeline({ paused: true, defaults: { ease: 'none' } })
        .fromTo(
          '[data-char]',
          { opacity: 0, color: '#0d4230' },
          { opacity: 1, color: '#0a0a0a', duration: 0.2, stagger: 0.018 },
          0.2,
        )
        .to('[data-headline]', { opacity: 0.07, duration: 0.45, ease: 'sine.inOut' }, 1.05)
        .fromTo('[data-ticks]', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.9)

      const tilt = { x: 0, y: 0, toX: 0, toY: 0 }
      let shear = 0
      let head = null
      let jumps = scene.jumps
      let captionHeight = 0
      let view = null // what the coil last drew
      let zoom = null // { t: 0..1 } while the front card grows into its demo

      const measure = () => {
        if (zoom) return
        coil.resize()
        captionHeight = Math.max(...captions.map((c) => c.offsetHeight))
        stage.current.style.setProperty('--card', `${coil.layout(captionHeight + 72).visibleWidth}px`)
      }

      const tick = (_, deltaMs) => {
        if (zoom) {
          coil.render({ ...view, zoom: zoom.t })
          return
        }
        const box = root.current.getBoundingClientRect()
        const top = parseFloat(getComputedStyle(stage.current).top)
        const raw = ((top - box.top) / (box.height - stage.current.offsetHeight)) * LENGTH
        if (raw < -0.1 || box.bottom < 0) {
          if (head !== null) stage.current.style.visibility = 'hidden'
          head = null
          return
        }
        if (jumps !== scene.jumps) head = null
        jumps = scene.jumps
        if (head === null) {
          stage.current.style.visibility = ''
          head = raw
        }

        const before = head
        head += (raw - head) * (1 - Math.exp(-deltaMs / 110))
        const u = gsap.utils.clamp(0, LENGTH, head)
        const k = 1 - Math.exp(-deltaMs / 180)
        const speed = ((head - before) / Math.max(deltaMs, 1)) * 1000 // screens per second
        shear += (gsap.utils.clamp(-MAX_SHEAR, MAX_SHEAR, speed * 0.03) - shear) * k
        tilt.x += (tilt.toX - tilt.x) * k
        tilt.y += (tilt.toY - tilt.y) * k

        headline.time(Math.min(u, headline.duration()))
        const phase = phaseAt(u)
        setActive(gsap.utils.clamp(0, LAST, Math.round(phase)))

        view = { phase: ease(phase), shear, tiltX: tilt.x, tiltY: tilt.y, below: captionHeight + 72 }
        const placed = coil.render(view)
        placed.forEach(({ x, bottom, scale, theta, distance }, i) => {
          const { style } = captions[i]
          const opacity = gsap.utils.clamp(0, 1, 1.35 - Math.abs(theta) * 1.9)
          style.opacity = opacity
          style.visibility = opacity > 0 ? 'visible' : 'hidden'
          if (opacity > 0) {
            // Same place, turn and perspective as the card above it.
            style.transform = `translate3d(${x}px, ${bottom + 20}px, 0) translateX(-50%) scale(${scale}) perspective(${distance}px) rotateY(${theta}rad)`
          }
        })
      }

      // Opts this page into the dissolve only for this navigation, so coming back stays plain.
      const dissolve = document.createElement('style')
      dissolve.textContent = '@view-transition { navigation: auto }'

      const endZoom = () => {
        if (!zoom) return
        gsap.killTweensOf(zoom)
        zoom = null
        dissolve.remove()
        delete stage.current.dataset.zooming
        coil.endZoom()
        measure()
        resumeScroll()
      }

      zoomTo.current = (url) => {
        if (zoom || !view) return
        zoom = { t: 0 }
        pauseScroll()
        const { top } = stage.current.getBoundingClientRect()
        stage.current.dataset.zooming = ''
        coil.startZoom(top)
        coil.render(view)
        document.head.append(dissolve)
        rememberPosition()
        gsap.to(zoom, { t: 1, duration: 0.95, ease: 'power3.inOut', onComplete: () => window.location.assign(url) })
      }

      const onPointerMove = (e) => {
        if (e.pointerType === 'touch') return
        tilt.toX = (e.clientX / window.innerWidth - 0.5) * -28
        tilt.toY = (e.clientY / window.innerHeight - 0.5) * 16
      }

      const resize = new ResizeObserver(measure)
      resize.observe(canvas.current)
      captions.forEach((c) => resize.observe(c))
      measure()
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pageshow', endZoom) // back from a demo, with this page kept as it was left
      gsap.ticker.add(tick)
      return () => {
        endZoom()
        gsap.ticker.remove(tick)
        window.removeEventListener('pageshow', endZoom)
        window.removeEventListener('pointermove', onPointerMove)
        resize.disconnect()
        coil.dispose()
      }
    },
    { scope: root },
  )

  const open = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // new tab or window
    e.preventDefault()
    zoomTo.current(e.currentTarget.getAttribute('href'))
  }

  const goTo = (i) => {
    const travel = root.current.offsetHeight - stage.current.offsetHeight
    const top =
      root.current.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage.current).top)
    scrollToTarget(top + (positionOf(i) / LENGTH) * travel)
  }

  // Pulled up over the end of the process section, so the reel is already in
  // place when the flood dissolves. The link target sits just past that moment.
  return (
    <section ref={root} className="relative -mt-[100svh] h-[620svh]">
      <span id="primeri" className="absolute top-[92svh]" />
      <div ref={stage} className="reel-stage sticky top-0 h-svh overflow-hidden">
        <h2
          data-headline
          aria-label="Pet dizajnov. Eden bo vaš."
          className="absolute inset-0 flex flex-col items-center justify-center font-display text-[15vw] leading-[0.92] font-bold tracking-[-0.055em] lg:text-[min(12.5vw,25svh)]"
        >
          {['Pet dizajnov.', 'Eden bo vaš.'].map((line) => (
            <span key={line} aria-hidden="true" className="block whitespace-pre">
              {[...line].map((char, i) => (
                <span key={i} data-char>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />

        <ul>
          {TEMPLATES.map((template, i) => (
            <li
              key={template.id}
              data-caption
              inert={i !== active}
              className="invisible absolute top-0 left-0 flex w-[max(var(--card,20rem),min(20.5rem,100vw-2.5rem))] lg:min-w-[40rem] origin-top flex-col justify-between gap-4 will-change-transform lg:flex-row lg:items-start"
            >
              {/* The card itself, drawn on the canvas, is clickable too. */}
              <a
                href={template.previewUrl}
                onClick={open}
                tabIndex={-1}
                aria-hidden="true"
                className="absolute bottom-full left-1/2 mb-5 aspect-[16/10] w-(--card) -translate-x-1/2"
              />
              <Caption template={template} onPick={onPick} onOpen={open} />
            </li>
          ))}
        </ul>

        <div data-ticks className="absolute inset-x-0 bottom-1 flex justify-center lg:bottom-2">
          {TEMPLATES.map((template, i) => (
            <button
              key={template.id}
              type="button"
              aria-label={`Pokaži #${template.id} ${template.title}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
              className="group grid h-11 w-12 cursor-pointer place-items-center -outline-offset-4"
            >
              <span className="h-0.5 w-8 bg-[#9a9a9a] transition-colors duration-300 group-hover:bg-paper group-aria-[current]:bg-accent" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Same content as a plain grid. */
function StaticGrid({ onPick }) {
  return (
    <section id="primeri" className="border-t border-line px-5 py-20 lg:px-10 lg:py-28">
      <h2 className="section-title font-display font-bold">
        Pet dizajnov.
        <br />
        Eden bo vaš.
      </h2>
      <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-16">
        {TEMPLATES.map((template, i) => (
          <li key={template.id} className={`flex flex-col gap-5 ${i === 0 ? 'md:col-span-2' : ''}`}>
            <img
              src={template.image}
              alt={`Primer spletne strani: ${template.title}`}
              width="1440"
              height="900"
              loading="lazy"
              className="block h-auto w-full rounded-[10px]"
            />
            <Caption template={template} onPick={onPick} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Showcase({ onPick }) {
  return useRichMotion() ? <CoilReel onPick={onPick} /> : <StaticGrid onPick={onPick} />
}
