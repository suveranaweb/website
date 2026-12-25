import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap.js'

/** Oversized section title that rises out of a mask, like the hero headline. */
export default function SectionHeading({ children, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('[data-heading-line]', {
          yPercent: 115,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        })
      })
    },
    { scope: ref },
  )

  return (
    <h2 ref={ref} className={`section-title font-display font-bold ${className}`}>
      <span className="line-mask">
        <span data-heading-line className="block">
          {children}
        </span>
      </span>
    </h2>
  )
}
