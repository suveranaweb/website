import { useImperativeHandle, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

const PITCH = 30

/**
 * Opening sequence: the wordmark rises, then a wave of green halftone dots
 * floods the screen and drains away to uncover the hero.
 * `ref` exposes timeline(); hidden entirely with reduced motion.
 */
export default function Loader({ ref }) {
  const root = useRef(null)
  const screen = useRef(null)
  const count = useRef(null)
  const canvas = useRef(null)

  useImperativeHandle(ref, () => ({
    timeline() {
      const ctx = canvas.current.getContext('2d')
      const wipe = { cover: 0, drain: 0 }
      const counter = { value: 0 }

      const draw = () => {
        const { innerWidth: w, innerHeight: h } = window
        if (canvas.current.width !== w || canvas.current.height !== h) {
          canvas.current.width = w
          canvas.current.height = h
        }
        ctx.clearRect(0, 0, w, h)
        ctx.fillStyle = '#0d4230'
        ctx.beginPath()
        for (let row = 0, y = 0; y < h + PITCH; y += PITCH, row++) {
          for (let x = row % 2 ? PITCH / 2 : 0; x < w + PITCH; x += PITCH) {
            const along = (x / w + 1 - y / h) / 2 // lower left to upper right
            const grow = gsap.utils.clamp(0, 1, wipe.cover * 1.8 - along * 0.8)
            const shrink = gsap.utils.clamp(0, 1, wipe.drain * 1.8 - along * 0.8)
            const r = PITCH * 0.72 * grow * (1 - shrink)
            if (r < 0.3) continue
            ctx.moveTo(x + r, y)
            ctx.arc(x, y, r, 0, Math.PI * 2)
          }
        }
        ctx.fill()
      }

      return gsap
        .timeline()
        .set(root.current, { display: 'block' })
        .fromTo(
          root.current.querySelectorAll('[data-letter]'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05 },
          0,
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.1,
            ease: 'power2.inOut',
            onUpdate: () => {
              count.current.textContent = Math.round(counter.value)
            },
          },
          0,
        )
        .to(wipe, { cover: 1, duration: 0.65, ease: 'power2.in', onUpdate: draw }, 1.0)
        .set(screen.current, { autoAlpha: 0 })
        .addLabel('covered')
        .to(wipe, { drain: 1, duration: 0.8, ease: 'power2.out', onUpdate: draw })
        .set(root.current, { display: 'none' })
    },
  }))

  return (
    <div ref={root} data-loader aria-hidden="true" className="fixed inset-0 z-60 motion-reduce:hidden">
      <div ref={screen} className="absolute inset-0 flex flex-col justify-between bg-ink p-5 lg:p-10">
        <p className="self-end font-display text-2xl font-bold text-accent-text tabular-nums lg:text-4xl">
          <span ref={count}>0</span>
        </p>
        <p className="flex overflow-hidden font-display text-[19.2vw] leading-[0.86] font-bold tracking-[-0.06em]">
          {[...'SUVERANA'].map((letter, i) => (
            <span key={i} data-letter className="block">
              {letter}
            </span>
          ))}
        </p>
      </div>
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  )
}
