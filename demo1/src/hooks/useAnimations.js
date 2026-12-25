import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from './useMotion.js'

/**
 * Skupne animacije (posebne so v posameznih komponentah prek useMotion):
 *  data-hero          vstopna animacija ob nalaganju
 *  data-reveal        prikaz ob pomikanju
 *  data-reveal-group  zaporedni prikaz neposrednih otrok
 *  data-progress      črta napredka v glavi strani
 */
export function useAnimations(scope) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(scope)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(scope)

      gsap.from(q('[data-hero]'), {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all',
      })

      const reveal = (targets, trigger) =>
        gsap.from(targets, {
          y: 32,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger, start: 'top 86%', once: true },
        })
      q('[data-reveal]').forEach((el) => reveal(el, el))
      q('[data-reveal-group]').forEach((el) => reveal([...el.children], el))

      gsap.fromTo(
        q('[data-progress]'),
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
      )
    })

    // Po nalaganju pisav se višine spremenijo, zato sprožilce preračunamo.
    let alive = true
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh())

    return () => {
      alive = false
      mm.revert()
    }
  }, [scope])
}
