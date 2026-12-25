import { gsap, useMotion } from '../hooks/useMotion.js'

// Velik napis v nogi, ki se ob koncu strani napolni kot cisterna.
export default function Wordmark() {
  const ref = useMotion((q) => {
    gsap.from(q('[data-level]'), {
      y: 300,
      ease: 'none',
      scrollTrigger: { trigger: q('svg')[0], start: 'top bottom', end: 'max', scrub: 0.6 },
    })
  })
  const text = { x: 4, y: 288, fontSize: 300, textLength: 992, lengthAdjust: 'spacingAndGlyphs', className: 'font-display font-bold' }
  return (
    <div ref={ref} aria-hidden="true" className="px-5 sm:px-8">
      <svg viewBox="0 0 1000 300" className="w-full">
        <defs>
          <clipPath id="napis">
            <text {...text}>KOVAČ</text>
          </clipPath>
        </defs>
        <text {...text} fill="#24282c">
          KOVAČ
        </text>
        <g clipPath="url(#napis)">
          <g data-level>
            <path
              className="wave"
              d="M-250 14q62-22 125 0t125 0 125 0 125 0 125 0 125 0 125 0 125 0 125 0 125 0V640H-250Z"
              fill="#f56e0f"
            />
          </g>
        </g>
      </svg>
    </div>
  )
}
