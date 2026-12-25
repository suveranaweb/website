import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger, SplitText)

const MOTION = '(prefers-reduced-motion: no-preference)'

export const formatNumber = (value, decimals) =>
  value.toLocaleString('sl-SI', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

function animateHero() {
  SplitText.create('[data-headline]', {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, { yPercent: 105, duration: 0.9, stagger: 0.1, ease: 'power4.out' }),
  })
  gsap.from('[data-hero]', {
    opacity: 0,
    y: 16,
    duration: 0.7,
    delay: 0.35,
    stagger: 0.09,
    ease: 'power3.out',
    clearProps: 'opacity,transform',
  })
}

/** Razmetani listi drug za drugim odletijo na svoj dan v koledarju. */
function animateCalendar() {
  const card = document.querySelector('[data-calendar]')
  const slips = gsap.utils.toArray('[data-slip]', card)
  const find = (name, day) => card.querySelector(`[data-${name}="${day}"]`)
  const angles = [-7, 6, -3]

  // Razdalja med sredino lista in sredino dneva, neodvisna od trenutnih transformacij.
  const distance = (slip, axis) => {
    const day = find('day', slip.dataset.slip).getBoundingClientRect()
    const box = card.getBoundingClientRect()
    return axis === 'x'
      ? day.left + day.width / 2 - box.left - (slip.offsetLeft + slip.offsetWidth / 2)
      : day.top + day.height / 2 - box.top - (slip.offsetTop + slip.offsetHeight / 2)
  }

  const tl = gsap.timeline({ delay: 0.3 })
  tl.from(card, { opacity: 0, y: 32, duration: 0.8, ease: 'power3.out', clearProps: 'opacity,transform' })
  tl.fromTo(
    slips,
    { autoAlpha: 0, y: -50, rotation: (i) => angles[i % 3] * 2.5 },
    { autoAlpha: 1, y: 0, rotation: (i) => angles[i % 3], duration: 0.6, stagger: 0.13, ease: 'power3.out' },
    0.35,
  )

  slips.forEach((slip, i) => {
    const day = slip.dataset.slip
    const at = 1.75 + i * 0.6
    tl.to(
      slip,
      {
        x: () => distance(slip, 'x'),
        y: () => distance(slip, 'y'),
        rotation: 0,
        scale: 0.16,
        duration: 0.75,
        ease: 'power3.inOut',
      },
      at,
    )
    tl.to(slip, { autoAlpha: 0, duration: 0.15 }, at + 0.62)
    tl.from(find('fill', day), { opacity: 0, scale: 0.5, duration: 0.45, ease: 'power3.out' }, at + 0.62)
    tl.from(find('status', day), { opacity: 0, x: 10, duration: 0.45, ease: 'power3.out' }, at + 0.7)
  })
}

function animateReveals() {
  gsap.set('[data-reveal]', { opacity: 0, y: 24 })
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      }),
  })

  // Ikone se izrišejo s potezo.
  gsap.utils.toArray('[data-draw]').forEach((icon) => {
    gsap.from(icon.querySelectorAll('path, rect, circle, line, polyline'), {
      drawSVG: 0,
      duration: 1,
      stagger: 0.08,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: icon, start: 'top 88%', once: true },
    })
  })

  gsap.utils.toArray('[data-lines]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          opacity: 0,
          y: 18,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }),
    })
  })
}

/** Številke se seštejejo, nato se pod zadnjo potegne računovodska dvojna črta. */
function animateLedger() {
  const counters = gsap.utils.toArray('[data-count]')
  const render = (el, value) => {
    el.textContent = formatNumber(value, Number(el.dataset.decimals))
  }

  counters.forEach((el) => {
    const state = { value: 0 }
    const row = el.closest('dl > div')
    // Rezervira končno širino, da se vrstica med štetjem ne prelomi drugače.
    gsap.set(el, { display: 'inline-block', textAlign: 'right', minWidth: `${(el.offsetWidth + 1) / parseFloat(getComputedStyle(el).fontSize)}em` })
    render(el, 0)
    gsap
      .timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } })
      .from(row.querySelector('[data-rule]'), { scaleX: 0, duration: 0.9, ease: 'power3.inOut' })
      .to(
        state,
        {
          value: Number(el.dataset.count),
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => render(el, state.value),
        },
        0.15,
      )
  })

  gsap.from('[data-total]', {
    scaleX: 0,
    duration: 0.8,
    delay: 1.1,
    stagger: 0.18,
    ease: 'power3.inOut',
    scrollTrigger: { trigger: '[data-total]', start: 'top 92%', once: true },
  })

  return () => counters.forEach((el) => render(el, Number(el.dataset.count)))
}

/** Napredek po korakih sledi drsenju, strani pa nikoli ne zadrži. */
function animateSteps(axis) {
  const numbers = gsap.utils.toArray('[data-step-number]')
  const tl = gsap.timeline({
    scrollTrigger: { trigger: '[data-steps]', start: 'top 78%', end: 'bottom 62%', scrub: 0.6 },
  })
  gsap.utils.toArray('[data-step-line]').forEach((line, i) => {
    tl.from(line, { [axis]: 0, duration: 1, ease: 'none' }, i)
    tl.from(numbers[i], { color: '#94a3b8', duration: 0.3, ease: 'none' }, i)
  })
}

/**
 * Vse animacije strani na enem mestu. Vsebina je privzeto vidna; ob vklopljeni
 * nastavitvi »zmanjšaj gibanje« se ne izvede nič in ostanejo končne vrednosti.
 */
export function useAnimations(scope) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(scope)

    mm.add(MOTION, () => {
      animateHero()
      animateCalendar()
      animateReveals()
      return animateLedger()
    })
    mm.add(`${MOTION} and (min-width: 48rem)`, () => animateSteps('scaleX'))
    mm.add(`${MOTION} and (max-width: 47.99rem)`, () => animateSteps('scaleY'))

    // Pisave spremenijo višine, zato znova izračunamo sprožilce. `true` počaka na konec
    // drsenja, sicer bi osvežitev prekinila skok na sidro takoj po nalaganju.
    let active = true
    document.fonts?.ready.then(() => active && ScrollTrigger.refresh(true))

    return () => {
      active = false
      mm.revert()
    }
  }, [scope])
}
