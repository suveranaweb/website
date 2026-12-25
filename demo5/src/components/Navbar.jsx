import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Označi sekcijo, ki je trenutno na sredini zaslona
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const href = `#${e.target.id}`
          setActive((now) => (e.isIntersecting ? href : now === href ? '' : now))
        }),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-stone">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-2">
        <a href="#vrh" className="font-display text-xl font-extrabold tracking-[-0.02em]" aria-label="Hrastnik, na vrh strani">
          HRASTNIK
        </a>
        <nav aria-label="Glavna navigacija" className="hidden gap-9 md:flex">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'location' : undefined}
              className="relative py-2 text-[0.9375rem] font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-oak after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a href="#povprasevanje" className="btn btn-solid min-h-11 px-3.5 py-2 sm:px-5">
            Povpraševanje
          </a>
          <button
            type="button"
            className="-mr-2.5 grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? 'Zapri meni' : 'Odpri meni'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <nav
        id="mobilni-meni"
        aria-label="Mobilna navigacija"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-stone md:hidden"
      >
        <ul className="wrap pb-4">
          {NAV.map((l) => (
            <li key={l.href} className="border-b border-line last:border-0">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-lg font-semibold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
