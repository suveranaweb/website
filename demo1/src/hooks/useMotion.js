import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

/**
 * Animacija ene sekcije. `setup(q, { mobile })` se zažene samo, če uporabnik ni izklopil
 * gibanja. HTML/SVG je vedno napisan v KONČNEM stanju, zato je brez animacij vse vidno.
 */
export function useMotion(setup) {
  const ref = useRef(null)
  const fn = useRef(setup)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref)
    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 639px), (max-width: 1023px) and (min-height: 521px)' },
      ({ conditions }) => {
        if (conditions.motion) return fn.current(gsap.utils.selector(ref), conditions)
      },
    )
    return () => mm.revert()
  }, [])
  return ref
}

export { gsap, ScrollTrigger }
