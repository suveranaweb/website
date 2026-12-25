import { useRef } from 'react'
import { useAnimations } from './useAnimations.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import Process from './components/Process.jsx'
import Testimonials from './components/Testimonials.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const root = useRef(null)
  useAnimations(root)

  return (
    <div ref={root}>
      <a
        href="#vsebina"
        className="sr-only z-50 rounded-md bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Preskoči na vsebino
      </a>
      <Navbar />
      <main id="vsebina" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
