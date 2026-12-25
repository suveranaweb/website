const PITCH = 62

/** Razpored: do deset gostov ob dolgih stranicah, enajsti in dvanajsti na čelih mize. */
function layout(n) {
  const sides = Math.min(n, 10)
  const top = Math.ceil(sides / 2)
  const half = Math.max(top, 1) * (PITCH / 2) + 14
  const seats = Array.from({ length: 12 }, (_, i) => {
    const on = i < n
    if (i >= 10) return { on, x: i === 10 ? -half - 26 : half + 26, y: 0, r: i === 10 ? -90 : 90 }
    const row = i % 2
    const count = row ? Math.floor(sides / 2) : top
    const col = Math.floor(i / 2)
    return { on, x: on ? (col - (count - 1) / 2) * PITCH : 0, y: row ? 70 : -70, r: row ? 180 : 0 }
  })
  return { half, seats }
}

const accusative = (g) => (g === '1' ? 'osebo' : g === '2' ? 'osebi' : g === '3' || g === '4' ? 'osebe' : 'oseb')
const move = 'transition-[transform,opacity] duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] motion-reduce:transition-none'

/** Tloris mize, ki se sproti prilagaja izbranemu številu oseb. */
export default function TableSeats({ guests, className }) {
  const { half, seats } = layout(parseInt(guests, 10))
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="-230 -100 460 200" className="mx-auto block max-h-64 w-full">
        {seats.map((s, i) => (
          <g key={i} className={move} style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${s.on ? 1 : 0})`, opacity: s.on ? 1 : 0, transitionDelay: `${s.on ? i * 25 : 0}ms` }}>
            <rect x="-19" y="-16" width="38" height="34" rx="7" fill="#7d8a6c" />
            <rect x="-21" y="-22" width="42" height="9" rx="4.5" fill="#56644a" />
          </g>
        ))}
        <rect x="-100" y="-46" width="200" height="92" fill="#b9733f" className={move} style={{ transform: `scaleX(${half / 100})` }} />
        <rect x="-100" y="-14" width="200" height="28" fill="#f9f7f2" className={move} style={{ transform: `scaleX(${half / 100})` }} />
        <path d="M-100-9H100M-100 9H100" stroke="#c86d3b" strokeWidth="2.5" className={move} style={{ transform: `scaleX(${half / 100})` }} />
        {seats.map((s, i) => (
          <g key={i} className={move} style={{ transform: `translate(${i > 9 ? Math.sign(s.x) * (half - 20) : s.x}px, ${s.y * 0.43}px) scale(${s.on ? 1 : 0})`, transitionDelay: `${s.on ? 80 + i * 25 : 0}ms` }}>
            <circle r="13" fill="#fffdf7" stroke="#d9cdb6" />
            <circle r="8" fill="none" stroke="#d9cdb6" />
          </g>
        ))}
      </svg>
      <p className="mt-1 text-center font-display text-xl text-paper lg:text-2xl">Miza za {guests} {accusative(guests)}</p>
    </div>
  )
}
