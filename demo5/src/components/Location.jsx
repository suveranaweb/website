import { Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY } from '../data.js'

function MapPlaceholder() {
  return (
    <div className="relative h-80 overflow-hidden rounded-[3px] bg-[#e4dfd4] lg:h-full lg:min-h-[26rem]">
      <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <path d="M0 0h250L190 170 0 230Z" fill="#d3d2bd" />
        <path d="M610 520 660 390 800 340V520Z" fill="#d3d2bd" />
        <path d="M-20 420C120 380 180 470 320 440S520 330 620 350 760 250 820 240" fill="none" stroke="#c3cdcc" strokeWidth="30" />
        <g fill="#d5cec0">
          <path d="m300 60 90 24-20 74-90-24zM430 96l130 34-18 66-130-34zM260 210l110 30-16 58-110-30zM600 60l110 28-22 84-110-28zM470 262l96 25-14 46-96-20zM90 290l80 20-14 52-80-20z" />
        </g>
        <g fill="none" stroke="#f5f4f0" strokeLinecap="round">
          <path d="M-20 130 820 350" strokeWidth="26" />
          <path d="M260-20 120 540M620-20 500 540" strokeWidth="14" />
          <path d="M-20 270 230 335M420 10 820 112" strokeWidth="10" />
        </g>
        <text transform="translate(140 187) rotate(14.7)" fontSize="15" fontWeight="600" fill="#5f5850" fontFamily="var(--font-sans)">
          Industrijska cesta
        </text>
      </svg>
      <div className="absolute top-[46%] left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="rounded-[3px] bg-walnut px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-stone">{COMPANY.name}</span>
        <span className="h-5 w-0.5 bg-walnut" />
        <span className="size-3 rounded-full bg-oak ring-4 ring-walnut" />
      </div>
      <p className="absolute right-3 bottom-3 rounded-[3px] bg-stone px-2.5 py-1 text-xs text-muted">Shematski prikaz lokacije</p>
    </div>
  )
}

export default function Location() {
  const link = 'inline-flex min-h-11 items-center gap-3 decoration-oak decoration-2 underline-offset-4 hover:underline'
  return (
    <section id="kontakt" className="py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 data-split className="heading">Delovni čas in lokacija</h2>
          <dl data-reveal className="mt-8 border-t border-line">
            {[
              ['Pon–Pet', '8:00–16:00'],
              ['Sob', 'po dogovoru'],
              ['Ned in prazniki', 'zaprto'],
            ].map(([d, h]) => (
              <div key={d} className="flex justify-between gap-4 border-b border-line py-3.5">
                <dt className="text-muted">{d}</dt>
                <dd className="font-semibold tabular-nums">{h}</dd>
              </div>
            ))}
          </dl>
          <address data-reveal className="mt-7 flex flex-col items-start gap-1 not-italic">
            <span className="inline-flex min-h-11 items-center gap-3">
              <MapPin size={20} className="shrink-0 text-oak" aria-hidden="true" />
              {COMPANY.address}
            </span>
            <a href={COMPANY.phoneHref} className={link}>
              <Phone size={20} className="shrink-0 text-oak" aria-hidden="true" />
              {COMPANY.phone}
            </a>
            <a href={COMPANY.emailHref} className={link}>
              <Mail size={20} className="shrink-0 text-oak" aria-hidden="true" />
              {COMPANY.email}
            </a>
          </address>
          <p data-reveal className="mt-5 max-w-sm leading-relaxed text-muted">
            Pred obiskom nas pokličite, da si vzamemo čas in vam pokažemo vzorce lesa.
          </p>
        </div>
        <div data-wipe className="overflow-hidden rounded-[3px]">
          <MapPlaceholder />
        </div>
      </div>
    </section>
  )
}
