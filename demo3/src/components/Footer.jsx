import { X } from 'lucide-react'
import { useRef, useState } from 'react'
import { company } from '../data.js'
import { gsap, useMotion } from '../motion.js'
import { LEAF } from './Leaf.jsx'

const legal = {
  privacy: {
    title: 'Politika zasebnosti',
    text: [
      `Upravljavec osebnih podatkov je ${company.legal}, ${company.address}.`,
      'Ime, telefonsko številko in posebne želje iz obrazca bi uporabili samo za potrditev in izvedbo rezervacije mize. V tej demo predlogi se podatki ne pošljejo in ne shranijo.',
      'To je vzorčno besedilo. Pred objavo ga nadomestite s politiko, usklajeno z GDPR in ZVOP-2.',
    ],
  },
  cookies: {
    title: 'Piškotki',
    text: [
      'Ta stran ne uporablja analitičnih ali oglaševalskih piškotkov. Pisave se naložijo s strežnikov Google Fonts.',
      'To je vzorčno besedilo. Če dodate analitiko, zemljevid ali druge zunanje vsebine, dopolnite seznam piškotkov in dodajte obvestilo s privolitvijo.',
    ],
  },
}

const DROPS = [[92, 174, 82, 1, '#c86d3b'], [338, 174, -78, 1.25, '#8f6a38'], [372, 172, 70, 0.9, '#c86d3b'], [540, 174, 96, 1.1, '#6b6338'], [700, 174, -84, 1, '#c86d3b'], [946, 173, 76, 1.2, '#8f6a38'], [1080, 174, -80, 0.95, '#c86d3b']]

export default function Footer() {
  const dialog = useRef(null)
  const [doc, setDoc] = useState('privacy')
  const root = useRef(null)

  // Ime se dvigne iz tal, nanj pa popada listje
  useMotion(root, (q) => {
    const scrollTrigger = { trigger: q('[data-word]')[0], start: 'top bottom', end: 'max', scrub: 0.6 }
    gsap.from(q('[data-letter]'), { yPercent: 105, ease: 'power2.out', stagger: 0.08, scrollTrigger })
    gsap.from(q('[data-drop]'), {
      y: (i) => -260 - (i % 3) * 90, x: (i) => (i % 2 ? 130 : -110), rotation: (i) => (i % 2 ? 260 : -220), transformOrigin: '50% 50%',
      ease: 'sine.inOut', stagger: 0.06, scrollTrigger: { ...scrollTrigger },
    })
  })

  const show = (id) => {
    setDoc(id)
    dialog.current.showModal()
  }

  return (
    <footer ref={root} className="overflow-hidden bg-night pt-14 pb-28 text-sage md:pb-10">
      <div className="wrap">
        <div data-word role="img" aria-label="Pri Hrastu" className="relative mb-14 [container-type:inline-size]">
          <p aria-hidden="true" className="flex justify-between overflow-hidden font-display text-[14.6cqw] leading-none font-semibold text-paper">
            {[...'PRI HRASTU'].map((c, i) => <span key={i} data-letter className={c === ' ' ? 'w-[0.12em]' : ''}>{c}</span>)}
          </p>
          <svg viewBox="0 0 1200 40" className="-mt-[1.2cqw] block w-full overflow-visible" aria-hidden="true">
            <path d="M0 20H1200" stroke="#c86d3b" strokeWidth="2" />
            {DROPS.map(([x, y, a, s, fill], i) => (
              <g key={i} data-drop><path d={LEAF} transform={`translate(${x} ${y - 158}) rotate(${a}) scale(${s})`} fill={fill} /></g>
            ))}
          </svg>
        </div>
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
          <div className="text-[0.9375rem] leading-relaxed">
            <p className="font-semibold text-paper">{company.legal}</p>
            <p>{company.address}</p>
            <p className="mt-3">Matična številka: {company.registration}</p>
            <p>Davčna številka: {company.vat}</p>
          </div>
          <div className="flex flex-col items-start text-[0.9375rem]">
            <a href={`mailto:${company.email}`} className="py-1.5 text-paper underline-offset-4 hover:underline">{company.email}</a>
            <a href={company.phoneHref} className="py-1.5 text-paper underline-offset-4 hover:underline">{company.phone}</a>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-paper/12 pt-6 text-sm">
          <div className="flex gap-6">
            <button type="button" onClick={() => show('privacy')} className="py-2 underline-offset-4 hover:text-paper hover:underline">Politika zasebnosti</button>
            <button type="button" onClick={() => show('cookies')} className="py-2 underline-offset-4 hover:text-paper hover:underline">Piškotki</button>
          </div>
          <p className="rounded-md border border-paper/20 px-3 py-1.5 text-[0.8125rem]">Demo predloga #03 — Izdelala Suverana</p>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="pravno-naslov"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[calc(100%-2.5rem)] max-w-lg bg-paper text-ink"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="pravno-naslov" className="text-2xl font-medium">{legal[doc].title}</h2>
            <button type="button" onClick={() => dialog.current.close()} aria-label="Zapri" className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center"><X size={22} /></button>
          </div>
          <div className="mt-4 space-y-3 leading-relaxed text-muted">
            {legal[doc].text.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </dialog>
    </footer>
  )
}
