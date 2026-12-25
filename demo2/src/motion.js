import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export const MOTION = '(prefers-reduced-motion: no-preference)'
// Enako kot različica `tall:` v index.css: lepljive scene samo tam, kjer je dovolj višine.
export const SCENE = `${MOTION} and (min-height: 560px)`

/** Animacije, omejene na `scope`, ki se izvedejo le, ko medijski pogoj drži. Drsenja nikoli ne prevzamejo. */
export function useMotion(scope, setup, query = MOTION) {
  useGSAP(
    () => {
      gsap.matchMedia().add(query, () => setup(gsap.utils.selector(scope)))
    },
    { scope },
  )
}

export { gsap, ScrollTrigger, SplitText }
