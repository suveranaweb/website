import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { company } from '../data.js'
import Logo from './Logo.jsx'

const legalTexts = {
  zasebnost: {
    title: 'Politika zasebnosti',
    paragraphs: [
      `Upravljavec osebnih podatkov je ${company.legalName}, ${company.address}.`,
      'Podatke iz kontaktnega obrazca uporabimo izključno za odgovor na povpraševanje in jih ne posredujemo tretjim osebam za trženjske namene.',
      `Za vpogled, popravek ali izbris podatkov nam pišite na ${company.email}.`,
      'To je vzorčno besedilo demo predloge. Pred objavo ga nadomestite s pravno pregledano politiko zasebnosti.',
    ],
  },
  piskotki: {
    title: 'Piškotki',
    paragraphs: [
      'Ta spletna stran ne nastavlja analitičnih ali oglaševalskih piškotkov, zato privolitev ni potrebna.',
      'Pisave se nalagajo s strežnikov Google Fonts, ki ob tem prejmejo vaš naslov IP.',
      'To je vzorčno besedilo demo predloge. Če dodate analitiko ali druga orodja, ga ustrezno dopolnite.',
    ],
  },
}

const details = [
  ['Matična številka', company.registrationNumber],
  ['Davčna številka', company.taxNumber],
  ['Registrski organ', company.court],
  ['Osnovni kapital', company.capital],
]

export default function Footer() {
  const dialog = useRef(null)
  const [legal, setLegal] = useState('zasebnost')

  const openLegal = (key) => {
    setLegal(key)
    dialog.current.showModal()
  }

  const linkClass = 'py-1 underline-offset-4 hover:text-white hover:underline'

  return (
    <footer className="on-navy bg-navy text-[0.9375rem] text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Logo light />
          <address className="mt-6 leading-relaxed not-italic">
            <strong className="font-semibold text-white">{company.legalName}</strong>
            <br />
            {company.address}
          </address>
          <p className="mt-3 flex flex-col items-start">
            <a href={`mailto:${company.email}`} className={linkClass}>
              {company.email}
            </a>
            <a href={company.phoneHref} className={linkClass}>
              {company.phone}
            </a>
          </p>
        </div>

        <dl className="grid content-start gap-x-8 gap-y-5 sm:grid-cols-2">
          {details.map(([term, value]) => (
            <div key={term} className="border-t border-white/15 pt-3">
              <dt className="text-sm text-slate-400">{term}</dt>
              <dd className="mt-0.5 font-medium text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              © {new Date().getFullYear()} {company.legalName}
            </span>
            <button type="button" onClick={() => openLegal('zasebnost')} className={linkClass}>
              Politika zasebnosti
            </button>
            <button type="button" onClick={() => openLegal('piskotki')} className={linkClass}>
              Piškotki
            </button>
          </div>
          <span className="self-start rounded border border-white/15 px-2.5 py-1 text-xs text-slate-400">
            Demo predloga #04 — Izdelala Suverana
          </span>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="pravno-naslov"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[calc(100%-2.5rem)] max-w-xl rounded-lg bg-white text-base text-body"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="pravno-naslov" className="text-2xl font-bold">
              {legalTexts[legal].title}
            </h2>
            <button
              type="button"
              aria-label="Zapri"
              onClick={() => dialog.current.close()}
              className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-md text-navy hover:bg-mist"
            >
              <X aria-hidden="true" />
            </button>
          </div>
          {legalTexts[legal].paragraphs.map((p) => (
            <p key={p} className="mt-4 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </dialog>
    </footer>
  )
}
