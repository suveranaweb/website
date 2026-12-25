import { CalendarDays, Menu as MenuIcon, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { company, links } from '../data.js'
import Leaf from './Leaf.jsx'

export function Brand() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-paper" aria-label="Pri Hrastu, na vrh strani">
      <Leaf className="h-9 text-amber" />
      <span className="font-display text-[1.1875rem] font-semibold tracking-[0.08em] whitespace-nowrap">PRI HRASTU</span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-paper/10 bg-night">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Glavna navigacija" className="hidden gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-3 text-[0.9375rem] font-medium text-paper/85 underline-offset-8 transition-colors hover:text-paper hover:underline hover:decoration-amber hover:decoration-2">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#rezervacija" className="btn btn-amber hidden md:inline-flex">Rezerviraj mizo</a>
          <button
            type="button"
            className="-mr-3 grid size-12 place-items-center text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? 'Zapri meni' : 'Odpri meni'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <nav
        id="mobilni-meni"
        aria-label="Mobilna navigacija"
        className={`absolute inset-x-0 top-full border-b border-paper/10 bg-night transition-[opacity,visibility] duration-200 lg:hidden ${open ? 'opacity-100' : 'invisible opacity-0'}`}
      >
        <div className="wrap py-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-paper/10 py-4 font-display text-xl text-paper last:border-0">
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[2fr_3fr] gap-2.5 border-t border-paper/10 bg-night px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
      <a href={company.phoneHref} className="btn btn-ghost px-3"><Phone size={18} aria-hidden="true" />Pokliči</a>
      <a href="#rezervacija" className="btn btn-amber px-3"><CalendarDays size={18} aria-hidden="true" />Rezerviraj mizo</a>
    </div>
  )
}
