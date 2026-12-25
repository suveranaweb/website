import { useEffect, useRef, useState } from 'react'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Location from './components/Location.jsx'
import Lunch from './components/Lunch.jsx'
import Menu from './components/Menu.jsx'
import Navbar, { MobileBar } from './components/Navbar.jsx'
import PizzaScene from './components/PizzaScene.jsx'
import Reservation from './components/Reservation.jsx'
import { gsap, ScrollTrigger, SplitText, useMotion } from './motion.js'

export default function App() {
  const root = useRef(null)
  const [category, setCategory] = useState(0)

  // Obisk prek QR kode (#jedilni-list): vsebina nastane šele v brskalniku, zato do sidra skočimo sami.
  useEffect(() => {
    if (location.hash.length > 1) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  useMotion(root, (q) => {
    // Samo opacity (brez visibility), da ostanejo vsebine dosegljive s tipkovnico.
    gsap.set(q('[data-reveal]'), { opacity: 0, y: 24 })
    ScrollTrigger.batch(q('[data-reveal]'), {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.1 }),
    })
    // Veliki naslovi se dvignejo izza vrstice
    q('[data-lines]').forEach((el) =>
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
        onSplit: ({ lines }) =>
          gsap.from(lines, {
            yPercent: 115, rotation: 2.5, transformOrigin: '0 100%', duration: 1.1, ease: 'power4.out', stagger: 0.1,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
      }),
    )
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })

  return (
    <div ref={root}>
      <a href="#vsebina" className="btn btn-amber fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
        Preskoči na vsebino
      </a>
      <Navbar />
      <main id="vsebina">
        <Hero />
        <Lunch />
        <PizzaScene onOpenPizzas={() => setCategory(2)} />
        <Menu active={category} onChange={setCategory} />
        <Reservation />
        <About />
        <Location />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
