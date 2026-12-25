import { gsap } from './motion.js'

const hidden = { strokeDasharray: '1 2', strokeDashoffset: 1.05, opacity: 0 }
const drawn = { strokeDashoffset: 0, opacity: 1 }

const scenes = {
  obraz: (tl, q) =>
    tl
      .fromTo(q('[data-wipe]'), { attr: { y: 150 } }, { attr: { y: 480 }, duration: 1 })
      .from(q('[data-glow]'), { opacity: 0, duration: 0.4 }, 0.6),
  masaze: (tl, q) =>
    tl
      .from(q('[data-stone]'), { y: -70, opacity: 0, duration: 0.3, stagger: 0.17, ease: 'power2.in' })
      .fromTo(q('[data-ring]'), { opacity: 0, scale: 0.5, transformOrigin: 'center' }, { keyframes: [{ opacity: 0.8, scale: 0.8 }, { opacity: 0, scale: 1.5 }], duration: 0.4, stagger: 0.17 }, 0.28),
  nohti: (tl, q) =>
    tl
      .from(q('[data-finger]'), { y: 260, duration: 0.5, stagger: 0.06, ease: 'power2.out' })
      .from(q('[data-polish]'), { attr: { height: 0 }, duration: 0.35, stagger: 0.11 }, 0.45),
  obrvi: (tl, q) =>
    tl
      .from(q('[data-eye]'), { scaleY: 0.04, transformOrigin: '50% 60%', duration: 0.35, ease: 'power1.out' })
      .fromTo(q('[data-lash]'), hidden, { ...drawn, duration: 0.2, stagger: 0.025 }, 0.3)
      .fromTo(q('[data-brow]'), hidden, { ...drawn, duration: 0.15, stagger: 0.012 }, 0.5)
      .fromTo(q('[data-iris]'), { x: -46 }, { x: 24, duration: 0.6, ease: 'power1.inOut' }, 0.5),
}

export function playArt(id, panel) {
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: panel, start: 'top 55%', end: () => `top+=${window.innerHeight * 0.4} top`, scrub: 0.5, invalidateOnRefresh: true },
  })
  scenes[id](tl, gsap.utils.selector(panel))
}
