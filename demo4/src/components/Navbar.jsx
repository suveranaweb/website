import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data.js'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef(null)

  // Označi povezavo sekcije, ki je trenutno na sredini zaslona.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main > section').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onDesktop = (e) => e.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onDesktop)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <nav aria-label="Glavna navigacija" className="wrap flex h-18 items-center justify-between gap-4">
        <a href="#domov" aria-label="Modri – na začetek" className="flex rounded-sm">
          <Logo compact />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className="relative py-2 text-[0.9375rem] font-medium text-navy transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[5px] after:origin-left after:scale-x-0 after:border-y-[1.5px] after:border-cobalt after:transition-transform after:duration-300 hover:text-cobalt aria-[current]:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#kontakt"
            onClick={() => setOpen(false)}
            className="btn btn-primary min-h-11 px-4 py-2 text-sm whitespace-nowrap sm:px-5 sm:text-[0.9375rem]"
          >
            Brezplačen posvet
          </a>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? 'Zapri meni' : 'Odpri meni'}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 grid size-11 place-items-center rounded-md text-navy lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobilni-meni"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg shadow-navy/5 lg:hidden"
      >
        <ul className="wrap divide-y divide-line py-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-4 font-display text-lg font-semibold text-navy"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
