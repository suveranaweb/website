import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from './gsap.js'
import { scene } from '../gl/scene.js'

let lenis = null
let travelling = false

const MENU_CLOSE = 320 // ms, lets the menu fold away before the page is captured

const positionOf = (target, gap) =>
  typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - gap

/** Smooth-scrolls when Lenis runs, jumps otherwise. Accepts an element or a y position. */
export function scrollToTarget(target, gap = 0, duration = 1.6) {
  const y = positionOf(target, gap)
  if (lenis) lenis.scrollTo(y, { duration, easing: (t) => 1 - (1 - t) ** 4, force: true })
  else window.scrollTo(0, y)
}

/** Follows a finger: no easing, and unlike jumpTo() the sections keep their inertia. */
export function dragTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
  else window.scrollTo(0, y)
}

/**
 * Moves to another part of the page as if changing pages: the view shrinks to a
 * sheet, slides off while the destination slides in, and grows back to full size
 * (keyframes in index.css). Falls back to scrolling without View Transitions,
 * and to a plain jump with reduced motion.
 */
export function travelTo(target, gap = 0) {
  if (travelling) return
  if (!lenis || !document.startViewTransition) {
    scrollToTarget(target, gap)
    return
  }
  travelling = true
  const y = gsap.utils.clamp(0, lenis.limit, positionOf(target, gap))
  document.documentElement.style.setProperty('--travel', y >= window.scrollY ? 1 : -1)
  lenis.stop()

  const transition = document.startViewTransition(() => {
    lenis?.scrollTo(y, { immediate: true, force: true })
    ScrollTrigger.update()
    scene.jumps++
    gsap.ticker.tick() // draw the destination before it is captured
  })
  transition.finished.finally(() => {
    travelling = false
    lenis?.start()
  })
}

/** Marks where the visitor leaves for a demo, so the back button can return them there. */
export const rememberPosition = () => history.replaceState({ returnTo: window.scrollY }, '')

/** Set when this page was loaded again by going back from a demo. */
export const returnTo = globalThis.history?.state?.returnTo ?? null
if (returnTo !== null) history.replaceState(null, '')

/** Moves without any animation. */
export function jumpTo(y) {
  lenis.resize()
  lenis.scrollTo(y, { immediate: true, force: true })
  ScrollTrigger.update()
  scene.jumps++
}

export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()

/** Starts smooth scrolling, including for in-page links. Returns a cleanup function. */
export function startSmoothScroll() {
  lenis = new Lenis({ lerp: 0.1 })
  const raf = (time) => lenis.raf(time * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  const onClick = (e) => {
    const link = e.target.closest('a[href^="#"]')
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    const hash = link.getAttribute('href')
    const target = hash === '#' ? 0 : document.querySelector(hash)
    if (target === null) return
    e.preventDefault()
    history.pushState(null, '', hash === '#' ? location.pathname + location.search : hash)
    setTimeout(
      () => {
        travelTo(target)
        // Carry keyboard focus along, as a native anchor jump would.
        if (target !== 0) {
          target.tabIndex = -1
          target.focus({ preventScroll: true })
        }
      },
      link.closest('#meni') ? MENU_CLOSE : 0,
    )
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    gsap.ticker.remove(raf)
    gsap.ticker.lagSmoothing(500, 33)
    lenis.destroy()
    lenis = null
  }
}
