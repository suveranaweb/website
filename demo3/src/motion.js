import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export const MOTION = '(prefers-reduced-motion: no-preference)'
/** Lepljive scene: enak pogoj kot različica `tall` v index.css. */
export const SCENE = `(min-height: 560px) and ${MOTION}`

/** Zažene animacije samo, kadar velja `query`. `fn` dobi selektor znotraj `scope`. */
export function useMotion(scope, fn, { dependencies = [], query = MOTION } = {}) {
  useGSAP(
    () => {
      gsap.matchMedia().add(query, () => fn(gsap.utils.selector(scope)))
    },
    { scope, dependencies, revertOnUpdate: true },
  )
}

/** Neskončna animacija teče le, dokler je `trigger` na zaslonu. */
export const whileVisible = (trigger) => ({
  trigger, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause',
})

export { gsap, ScrollTrigger, SplitText }
