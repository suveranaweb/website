import { useRef, useState } from 'react'
import { company } from '../data.js'
import { gsap, useMotion } from '../motion.js'

const legal = {
  privacy: {
    title: 'Politika zasebnosti',
    text: [
      `Upravljavec osebnih podatkov je ${company.legal}, ${company.street}, ${company.city}.`,
      'Podatke iz obrazca za naročanje (ime, telefonska številka, izbrana storitev in opomba) uporabimo samo za dogovor in izvedbo termina.',
      `Za vpogled, popravek ali izbris podatkov pišite na ${company.email}.`,
    ],
  },
  cookies: {
    title: 'Piškotki',
    text: [
      'Ta stran ne uporablja analitičnih ali oglaševalskih piškotkov.',
      'Pisave se naložijo s strežnikov Google Fonts, ki ob tem prejmejo vaš naslov IP.',
    ],
  },
}

export default function Footer() {
  const root = useRef(null)
  const dialog = useRef(null)
  useMotion(root, (q) => {
    gsap.from(q('[data-letter]'), {
      yPercent: 70, opacity: 0, ease: 'none', stagger: 0.12,
      scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 45%', scrub: 0.5 },
    })
  })
  const [doc, setDoc] = useState('privacy')
  const open = (id) => {
    setDoc(id)
    dialog.current.showModal()
  }
  const link = 'py-2 underline decoration-cream/35 underline-offset-4 hover:decoration-cream'

  return (
    <footer ref={root} className="overflow-hidden bg-ink pt-10 pb-28 text-[#cfc5bb] md:pb-12">
      <div className="wrap">
        <p aria-hidden="true" className="mb-10 flex justify-between font-display text-[25vw] leading-[1.05] text-cream xl:text-[18rem]">
          {['A', 'u', 'r', 'a'].map((l, i) => (
            <span key={i} data-letter className={`inline-block ${i ? '' : 'text-accent'}`}>{l}</span>
          ))}
        </p>
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
          <div>
            <p className="font-display text-2xl text-cream">Studio Aura</p>
            <p className="mt-2 text-[0.9375rem]">Masaže & kozmetika</p>
          </div>
          <div className="text-[0.9375rem] leading-7">
            <p className="font-medium text-cream">{company.legal}</p>
            <p>{company.street}, {company.city}</p>
            <p>Matična številka: {company.registration}</p>
            <p>Davčna številka: {company.tax}</p>
          </div>
          <div className="flex flex-col items-start text-[0.9375rem] leading-7">
            <a href={`mailto:${company.email}`} className="hover:text-cream">{company.email}</a>
            <a href={company.phoneHref} className="hover:text-cream">{company.phone}</a>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-cream/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-6">
            <button type="button" className={link} onClick={() => open('privacy')}>Politika zasebnosti</button>
            <button type="button" className={link} onClick={() => open('cookies')}>Piškotki</button>
          </div>
          <p className="self-start rounded-full border border-cream/20 px-3.5 py-1.5 text-xs">Demo predloga #02 — Izdelala Suverana</p>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="pravno-naslov"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(34rem,calc(100vw-2.5rem))] rounded-2xl bg-cream text-ink backdrop:bg-ink/60"
      >
        <div className="p-7 sm:p-9">
          <h2 id="pravno-naslov" className="text-2xl">{legal[doc].title}</h2>
          {legal[doc].text.map((p) => (
            <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>
          ))}
          <p className="mt-4 text-sm text-muted">Vzorčno besedilo predloge. Pred objavo ga prilagodite dejanskemu poslovanju.</p>
          <button type="button" className="btn btn-quiet mt-7" onClick={() => dialog.current.close()}>Zapri</button>
        </div>
      </dialog>
    </footer>
  )
}
