import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// Naslov razdelimo na vrstice, ki se dvignejo izza maske.
export function splitLines(el, vars) {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, { yPercent: 115, duration: 1, ease: 'power4.out', stagger: 0.1, ...vars }),
  })
}

// data-seen označi elemente, ki so že prikazani (npr. ko filter kataloga prehiti animacijo).
const fresh = (batch) => batch.filter((el) => !el.dataset.seen && (el.dataset.seen = '1'))

export function initReveals(root) {
  const q = gsap.utils.selector(root)

  const items = q('[data-reveal]')
  gsap.set(items, { autoAlpha: 0, y: 28 })
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      const els = fresh(batch)
      if (!els.length) return
      gsap.to(els, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.09,
        clearProps: 'transform,opacity,visibility',
      })
    },
  })

  // Slike se odkrijejo od spodaj navzgor, vsebina pa se pri tem rahlo umiri.
  const wipes = q('[data-wipe]')
  gsap.set(wipes, { clipPath: 'inset(100% 0% 0% 0%)' })
  gsap.set(q('[data-wipe] > *'), { scale: 1.18 })
  ScrollTrigger.batch(wipes, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      const els = fresh(batch)
      if (!els.length) return
      const opts = { duration: 1.15, ease: 'power3.inOut', stagger: 0.12 }
      gsap.to(els, { clipPath: 'inset(0% 0% 0% 0%)', ...opts, clearProps: 'clipPath' })
      gsap.to(els.map((el) => el.firstElementChild), { scale: 1, ...opts, duration: 1.5, clearProps: 'transform' })
    },
  })

  const splits = q('[data-split]').map((el) =>
    splitLines(el, { scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
  )

  // Rahel zamik fotografije delavnice znotraj okvirja
  q('[data-drift]').forEach((el) =>
    gsap.fromTo(
      el,
      { scale: 1.12, yPercent: -5 },
      { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    ),
  )

  return () => {
    splits.forEach((s) => s.revert())
    ;[...items, ...wipes].forEach((el) => delete el.dataset.seen)
  }
}

// Takoj pokaže vse znotraj elementa (uporabi katalog pred filtriranjem).
export function showAll(root) {
  const els = [...root.querySelectorAll('[data-reveal], [data-wipe], [data-wipe] > *')]
  gsap.killTweensOf(els)
  gsap.set(els, { clearProps: 'transform,opacity,visibility,clipPath' })
  els.forEach((el) => (el.dataset.seen = '1'))
}
