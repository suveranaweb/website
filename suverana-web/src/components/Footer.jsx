// Placeholder links: set href once the pages exist.
const LINKS = [
  { label: 'Politika zasebnosti', href: '/politika-zasebnosti/' },
  { label: 'Pogoji uporabe', href: null },
]

export default function Footer() {
  return (
    <footer className="flex flex-col gap-6 border-t border-line bg-panel/85 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between lg:px-10">
      <p className="font-display text-2xl font-bold tracking-[-0.02em] text-paper">SUVERANA</p>
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href ?? '#'}
              onClick={link.href ? undefined : (e) => e.preventDefault()}
              className="transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p>© 2026 Suverana</p>
    </footer>
  )
}
