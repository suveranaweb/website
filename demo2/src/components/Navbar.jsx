import { CalendarDays, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { company, nav } from '../data.js'
import { gsap, useMotion } from '../motion.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef(null)
  const bar = useRef(null)

  // Kazalec v znaku naredi en krog od vrha do dna strani
  useMotion(bar, (q) => {
    gsap.to(q('[data-hand]'), { rotation: 360, svgOrigin: '12 12', ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } })
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      ref={bar}
      className={`sticky top-0 z-40 border-b bg-cream transition-colors duration-300 ${
        scrolled || open ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#vsebina" aria-label="Studio Aura, na vrh strani" className="font-display flex items-center gap-3 text-2xl leading-none font-semibold tracking-[0.2em]">
          <svg viewBox="0 0 24 24" className="size-6 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10.5" />
            <path data-hand d="M12 12V4.5" />
          </svg>
          AURA
        </a>
        <nav aria-label="Glavna navigacija" className="hidden gap-7 md:flex lg:gap-10">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="py-2 text-[0.9375rem] underline-offset-8 hover:underline hover:decoration-accent">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#rezervacija" className="btn btn-primary hidden md:inline-flex">
          Rezerviraj termin
        </a>
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobilni-meni"
          aria-label={open ? 'Zapri meni' : 'Odpri meni'}
          className="-mr-3 grid size-12 place-items-center md:hidden"
        >
          {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>
      </div>
      <nav
        id="mobilni-meni"
        aria-label="Mobilna navigacija"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-cream px-5 pb-5 md:hidden"
      >
        {nav.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-t border-line py-4 font-display text-xl first:border-0">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-cream px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
      <a href="#rezervacija" className="btn btn-primary flex-1">
        <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" />
        Rezerviraj
      </a>
      <a href={company.phoneHref} className="btn btn-quiet flex-1">
        <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
        Pokliči
      </a>
    </div>
  )
}
