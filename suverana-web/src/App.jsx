import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from './lib/gsap.js'
import { startSmoothScroll, pauseScroll, resumeScroll, jumpTo, returnTo } from './lib/scroll.js'
import { scene } from './gl/scene.js'
import { useRichMotion } from './lib/useRichMotion.js'
import Field from './components/Field.jsx'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Process from './components/Process.jsx'
import Showcase from './components/Showcase.jsx'
import Pricing from './components/Pricing.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // The background turns light by itself (Field.jsx); without it the sections do.
  const lightTheme = `theme-light ${useRichMotion() ? '' : 'bg-[#e4e4e4]'}`
  const root = useRef(null)
  const loader = useRef(null)
  const contact = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        let cancelled = false
        const state = scene.sphere
        state.reveal = 0

        const stopSmoothScroll = startSmoothScroll()
        pauseScroll()

        const hero = gsap
          .timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
          .from('[data-nav-item]', { autoAlpha: 0, scale: 0.4, duration: 0.9, stagger: 0.07 }, 0.3)
          .from('[data-line]', { yPercent: 115, stagger: 0.1 }, 0.1)
          .to(state, { reveal: 1, duration: 2.2, ease: 'power2.out' }, 0.2)
          .from('[data-hero-foot]', { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.08, clearProps: 'transform' }, 0.8)

        const intro = gsap
          .timeline({ paused: true })
          .add(loader.current.timeline(), 0)
          .add(hero, 1.7) // as the green starts to drain
          .call(resumeScroll, null, 2.1)

        // Start once the fonts are in so the wordmark does not change shape
        // mid-animation, but never keep the visitor waiting for them.
        const timeout = new Promise((resolve) => setTimeout(resolve, 1000))
        Promise.race([document.fonts.ready, timeout]).then(() => {
          if (cancelled) return
          // Opened through a link to a section, such as /#cene. Not on a reload,
          // where the browser puts the visitor back by itself.
          const [visit] = performance.getEntriesByType('navigation')
          const linked = visit?.type === 'navigate' && document.getElementById(window.location.hash.slice(1))
          if (returnTo === null && !linked) {
            intro.play()
            return
          }
          // There, or back from a demo: no opening sequence, straight to the place.
          intro.progress(1)
          ScrollTrigger.refresh()
          jumpTo(returnTo ?? linked.getBoundingClientRect().top + window.scrollY)
        })

        // Late fonts change text heights, which moves every trigger below.
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh()
        })

        gsap.fromTo(
          '[data-scroll-dash]',
          { yPercent: -100 },
          { yPercent: 200, duration: 1.8, ease: 'power2.inOut', repeat: -1, repeatDelay: 0.4 },
        )

        gsap.to(state, {
          scroll: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
        })
        // Leaving the hero: the headline lags behind the scroll while its letters
        // roll up out of their lines in a wave, the green full stop last.
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: '[data-hero]',
              start: 'top top',
              end: () => `+=${window.innerHeight * (window.innerWidth >= 1024 ? 0.62 : 0.36)}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(
            '[data-hero-title]',
            { y: () => window.innerHeight * (window.innerWidth >= 1024 ? 0.3 : 0.12), duration: 1 },
            0,
          )
          .fromTo(
            '[data-hero-char]',
            { yPercent: 0, rotation: 0 },
            { yPercent: -125, rotation: -14, duration: 0.34, ease: 'power2.in', stagger: { amount: 0.6 } },
            0.03,
          )
        // Gone before the lagging headline reaches them.
        gsap.to('[data-hero-actions]', {
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: () => `+=${window.innerHeight * 0.16}`, scrub: true },
        })

        return () => {
          cancelled = true
          stopSmoothScroll()
        }
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <Field />
      <Loader ref={loader} />
      <Navbar />
      <main>
        <Hero />
        <Process />
        <div className={lightTheme}>
          <Showcase onPick={(id) => contact.current.pick(id)} />
          <Pricing />
          <Faq />
          <Contact ref={contact} />
        </div>
      </main>
      <div className={lightTheme}>
        <Footer />
      </div>
    </div>
  )
}
