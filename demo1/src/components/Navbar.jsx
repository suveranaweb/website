import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { company, navLinks } from '../data/site.js'

export function Logo() {
  return (
    <a
      href="#domov"
      aria-label={`${company.name}, na vrh strani`}
      className="flex items-center gap-2.5 py-2 font-display text-2xl font-bold tracking-tight text-white"
    >
      <span aria-hidden="true" className="h-6 w-2 -skew-x-12 bg-accent" />
      {company.logo}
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
    <header className="sticky top-0 z-50 bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-ink-3">
        <div data-progress className="h-full origin-left bg-accent" />
      </div>
      <div className="mx-auto flex h-18 w-full max-w-[100rem] px-5 sm:px-8 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Glavna navigacija" className="hidden md:block">
          <ul className="flex gap-1 lg:gap-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded px-3 py-3.5 text-[0.95rem] font-medium text-white/80 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={company.phoneHref}
            aria-label={`Pokliči: ${company.phoneShort}`}
            className="btn btn-accent px-3.5 sm:px-5"
          >
            <Phone size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Pokliči: {company.phoneShort}</span>
          </a>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-md hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? 'Zapri meni' : 'Odpri meni'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <nav
        id="mobilni-meni"
        aria-label="Mobilna navigacija"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-white/10 bg-ink md:hidden"
      >
        <ul className="wrap py-3">
          {navLinks.map((l) => (
            <li key={l.href} className="border-b border-white/10 last:border-0">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4 text-lg font-medium">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
