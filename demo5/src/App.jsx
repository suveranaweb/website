import { useCallback, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MOTION_OK, initReveals } from './animations.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Catalog from './components/Catalog.jsx'
import QuickView from './components/QuickView.jsx'
import Process from './components/Process.jsx'
import Workshop from './components/Workshop.jsx'
import InquiryForm from './components/InquiryForm.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'

gsap.registerPlugin(useGSAP)

export default function App() {
  const root = useRef(null)
  const [viewed, setViewed] = useState(null)
  const [product, setProduct] = useState('')

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => initReveals(root.current))
    },
    { scope: root },
  )

  const inquire = useCallback((name) => {
    setProduct(name)
    setViewed(null)
    // Počakamo, da se pogovorno okno zapre in sprosti drsenje.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById('povprasevanje')?.scrollIntoView()
        document.getElementById('povprasevanje-naslov')?.focus({ preventScroll: true })
      }),
    )
  }, [])

  return (
    <div ref={root}>
      <a
        href="#vsebina"
        className="btn btn-solid fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0"
      >
        Na vsebino
      </a>
      <Navbar />
      <main id="vsebina">
        <Hero />
        <Catalog onView={setViewed} onInquire={inquire} />
        <Process />
        <Workshop />
        <InquiryForm product={product} setProduct={setProduct} />
        <Location />
      </main>
      <Footer />
      <QuickView product={viewed} onClose={() => setViewed(null)} onInquire={inquire} />
    </div>
  )
}
