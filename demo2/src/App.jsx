import { useRef, useState } from 'react'
import Booking from './components/Booking.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Hour from './components/Hour.jsx'
import Location from './components/Location.jsx'
import Navbar, { MobileBar } from './components/Navbar.jsx'
import PriceList from './components/PriceList.jsx'
import Reviews from './components/Reviews.jsx'
import Services from './components/Services.jsx'
import Team from './components/Team.jsx'
import { gsap, ScrollTrigger, SplitText, useMotion } from './motion.js'

export default function App() {
  const root = useRef(null)
  const [category, setCategory] = useState('obraz')
  // `pick` se ob vsakem kliku spremeni, zato obrazec zazna tudi ponovno izbiro iste storitve.
  const [pick, setPick] = useState({ serviceId: '', count: 0 })

  useMotion(root, (q) => {
    // Samo opacity (brez visibility), da lahko fokus skoči v obrazec še pred razkritjem.
    gsap.set(q('[data-reveal]'), { opacity: 0, y: 26 })
    ScrollTrigger.batch(q('[data-reveal]'), {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.1, overwrite: true }),
    })
    // Besedilo se med branjem obarva, beseda za besedo
    q('[data-ink]').forEach((el) => {
      const { words } = SplitText.create(el, { type: 'words' })
      gsap.fromTo(words, { opacity: 0.16 }, {
        opacity: 1, ease: 'none', stagger: 0.1, duration: 0.3,
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 50%', scrub: 0.4 },
      })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })

  return (
    <div ref={root}>
      <a href="#vsebina" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
        Preskoči na vsebino
      </a>
      <Navbar />
      <main id="vsebina">
        <Hero />
        <Hour />
        <Services onOpenCategory={setCategory} />
        <PriceList
          active={category}
          onChange={setCategory}
          onPick={(serviceId) => setPick((p) => ({ serviceId, count: p.count + 1 }))}
        />
        <Team />
        <Reviews />
        <Booking pick={pick} />
        <Location />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
