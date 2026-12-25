import { useState } from 'react'
import { COMPANY, LEGAL } from '../data.js'
import Dialog from './Dialog.jsx'

export default function Footer() {
  const [legal, setLegal] = useState(null)
  const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline'

  return (
    <footer className="bg-walnut text-[#c9c2b8]">
      <div className="wrap pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-[-0.02em] text-stone">HRASTNIK</p>
            <p className="mt-3">Pohištvo po meri & leseni izdelki</p>
          </div>
          <div className="leading-relaxed">
            <p className="font-semibold text-stone">{COMPANY.legal}</p>
            <p className="mt-1">{COMPANY.address}</p>
            <p className="mt-3">Matična številka: {COMPANY.reg}</p>
            <p>Davčna številka: {COMPANY.vat}</p>
          </div>
          <div className="flex flex-col items-start md:-mt-2.5">
            <a href={COMPANY.emailHref} className={link}>
              {COMPANY.email}
            </a>
            <a href={COMPANY.phoneHref} className={link}>
              {COMPANY.phone}
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-[#3d3732] pt-5 text-sm md:flex-row md:items-center md:justify-between">
          <div className="flex gap-7">
            <button type="button" aria-haspopup="dialog" onClick={() => setLegal('zasebnost')} className={link}>
              Politika zasebnosti
            </button>
            <button type="button" aria-haspopup="dialog" onClick={() => setLegal('piskotki')} className={link}>
              Piškotki
            </button>
          </div>
          <p className="self-start rounded-[3px] border border-[#3d3732] px-3 py-1.5 text-[0.8125rem] text-[#a89f94]">
            Demo predloga #05 — Izdelala Suverana
          </p>
        </div>
      </div>

      <Dialog open={!!legal} onClose={() => setLegal(null)} labelledBy="pravno-naslov" className="max-w-xl">
        {legal && (
          <div className="p-6 pt-14 md:p-10 md:pt-14">
            <h2 id="pravno-naslov" className="text-2xl font-bold tracking-[-0.025em]">
              {LEGAL[legal].title}
            </h2>
            {LEGAL[legal].paragraphs.map((t) => (
              <p key={t} className="mt-4 leading-relaxed text-muted">
                {t}
              </p>
            ))}
          </div>
        )}
      </Dialog>
    </footer>
  )
}
