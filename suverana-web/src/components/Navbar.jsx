import { useEffect, useRef, useState } from 'react'
import { LayoutGrid, MessageCircle } from 'lucide-react'

const LINKS = [
  { label: 'Kako deluje', id: 'kako-deluje' },
  { label: 'Primeri', id: 'primeri' },
  { label: 'Cene', id: 'cene' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Kontakt', id: 'kontakt' },
]

/** Round button that stretches into a labelled pill on hover, focus or when `open`. */
function Pill({ href, icon, label, open = false, className = '' }) {
  return (
    <a href={href} aria-label={label} data-open={open || undefined} className={`pill ${className}`}>
      <span aria-hidden="true" className="pill-icon">
        {icon}
      </span>
      <span aria-hidden="true" className="pill-label">
        <span>{label}</span>
      </span>
    </a>
  )
}

const currentSection = () =>
  LINKS.findLast(({ id }) => document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.4)?.id

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const [current, setCurrent] = useState()
  const menu = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const onToggle = () => {
    if (!open) setCurrent(currentSection())
    setOpen(!open)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between p-4 lg:p-6">
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/55 transition-opacity duration-400 ${
          open ? 'pointer-events-auto' : 'opacity-0'
        }`}
      />

      {/* Wordmark: written out at the top of the page, folded to its S further down. */}
      <div data-nav-item className="relative">
        <a href="#" aria-label="SUVERANA, na vrh strani" data-open={atTop || undefined} className="pill pill-logo">
          <span aria-hidden="true" className="pill-icon">
            S
          </span>
          <span aria-hidden="true" className="pill-label">
            <span>UVERANA</span>
          </span>
        </a>
      </div>

      <nav aria-label="Glavna navigacija" className="pill-row relative flex gap-2">
        <div data-nav-item>
          <Pill
            href="#primeri"
            label="Izberi stil"
            open={atTop}
            icon={<LayoutGrid className="size-[1.1rem]" strokeWidth={2.25} />}
            className="pill-accent"
          />
        </div>
        <div data-nav-item className="hidden sm:block">
          <Pill href="#kontakt" label="Kontakt" icon={<MessageCircle className="size-[1.1rem]" strokeWidth={2.25} />} />
        </div>

        <div
          data-nav-item
          ref={menu}
          onBlur={(e) => {
            if (open && e.relatedTarget && !menu.current.contains(e.relatedTarget)) setOpen(false)
          }}
          className="relative"
        >
          <div
            id="meni"
            inert={!open}
            data-open={open || undefined}
            className="menu-panel pointer-events-auto absolute top-0 right-0 w-[min(20rem,100vw-2rem)] border border-[#333] bg-[#161616] p-2"
          >
            <p className="flex h-10 items-center px-3 text-sm text-muted">Meni</p>
            <ul className="mt-1">
              {LINKS.map((link, i) => (
                <li key={link.id} className="menu-item" style={{ '--i': i }}>
                  <a
                    href={`#${link.id}`}
                    aria-current={link.id === current ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-4 rounded-xl px-3 py-3 font-display text-xl font-bold tracking-[-0.02em] -outline-offset-2 transition-colors duration-200 hover:bg-[#262626]"
                  >
                    <span aria-hidden="true" className="w-6 text-sm font-medium tracking-normal text-muted">
                      0{i + 1}
                    </span>
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto size-1.5 rounded-full bg-accent-text opacity-0 group-aria-[current]:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="meni"
            aria-label={open ? 'Zapri meni' : 'Odpri meni'}
            onClick={onToggle}
            className="pill pill-menu"
          >
            <span aria-hidden="true" className="pill-icon">
              <span className="menu-dots">
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
            <span aria-hidden="true" className="pill-label">
              <span>Meni</span>
            </span>
          </button>
        </div>
      </nav>
    </header>
  )
}
