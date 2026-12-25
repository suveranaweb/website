import { company, navLinks } from '../data/site.js'
import { Logo } from './Navbar.jsx'
import Wordmark from './Wordmark.jsx'

const link = 'inline-flex min-h-11 items-center text-white/75 hover:text-white'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-16 pb-28 text-white md:pb-10">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo />
            <address className="mt-6 leading-relaxed text-white/75 not-italic">
              <strong className="font-semibold text-white">{company.legalName}</strong>
              <br />
              {company.address}
              <br />
              Matična številka: {company.registrationNo}
              <br />
              Davčna številka: {company.taxNo}
            </address>
            <p className="mt-3 flex flex-col items-start">
              <a href={`mailto:${company.email}`} className={link}>
                {company.email}
              </a>
              <a href={company.phoneHref} className={link}>
                {company.phone}
              </a>
            </p>
          </div>
          <nav aria-label="Navigacija v nogi">
            <h2 className="text-lg">Na strani</h2>
            <ul className="mt-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-lg">Pravne informacije</h2>
            {/* Začasni povezavi: zamenjajte z dejanskima stranema. */}
            <ul className="mt-3">
              {['Politika zasebnosti', 'Piškotki'].map((t) => (
                <li key={t}>
                  <a href="#" onClick={(e) => e.preventDefault()} className={link}>
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60">
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <span className="rounded border border-white/15 px-3 py-1.5">Demo predloga #01 — Izdelala Suverana</span>
        </div>
      </div>
      <div className="mt-12">
        <Wordmark />
      </div>
    </footer>
  )
}
