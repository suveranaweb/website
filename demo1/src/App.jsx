import { useRef } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Gallery from './components/Gallery.jsx'
import Process from './components/Process.jsx'
import Testimonials from './components/Testimonials.jsx'
import Areas from './components/Areas.jsx'
import InquiryForm from './components/InquiryForm.jsx'
import Footer from './components/Footer.jsx'
import MobileBar from './components/MobileBar.jsx'
import { useAnimations } from './hooks/useAnimations.js'

export default function App() {
  const root = useRef(null)
  useAnimations(root)

  return (
    <div ref={root}>
      <a
        href="#vsebina"
        className="btn btn-accent fixed top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0"
      >
        Preskoči na vsebino
      </a>
      <Navbar />
      <main id="vsebina">
        <Hero />
        <Services />
        <Gallery />
        <Process />
        <Testimonials />
        <Areas />
        <InquiryForm />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
