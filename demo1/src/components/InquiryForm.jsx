import { useEffect, useRef, useState } from 'react'
import { CircleCheck, ImagePlus, Mail, Phone, Send, Trash2 } from 'lucide-react'
import { company, services } from '../data/site.js'

const MAX_MB = 10

const rules = {
  ime: (v) => (v ? '' : 'Vpišite ime in priimek.'),
  telefon: (v) =>
    !v
      ? 'Vpišite telefonsko številko.'
      : /^[+\d\s/()-]+$/.test(v) && v.replace(/\D/g, '').length >= 8
        ? ''
        : 'Preverite številko, na primer 041 123 456.',
  kraj: (v) => (v ? '' : 'Vpišite kraj, kjer bi izvedli delo.'),
  storitev: (v) => (v ? '' : 'Izberite vrsto storitve.'),
  opis: (v) => (v ? '' : 'Na kratko opišite težavo ali delo.'),
}

function Field({ id, label, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children({
        id,
        name: id,
        className: 'field',
        'aria-invalid': !!error,
        'aria-describedby': error ? `${id}-napaka` : undefined,
      })}
      {error && (
        <p id={`${id}-napaka`} className="mt-1.5 text-sm font-medium text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  )
}

function PhotoInput({ file, onFile }) {
  const input = useRef(null)
  const [over, setOver] = useState(false)
  const [error, setError] = useState('')

  const pick = (f) => {
    if (!f) return
    if (!f.type.startsWith('image/')) return setError('Dodate lahko samo fotografijo (JPG, PNG, HEIC ...).')
    if (f.size > MAX_MB * 1024 * 1024) return setError(`Fotografija je prevelika. Največja velikost je ${MAX_MB} MB.`)
    setError('')
    onFile(f)
  }

  return (
    <div>
      <label
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          pick(e.dataTransfer.files[0])
        }}
        className={`flex cursor-pointer items-center gap-4 rounded-md border-2 border-dashed p-5 transition-colors focus-within:outline-3 focus-within:outline-accent ${
          over ? 'border-accent bg-accent/10' : 'border-[#8b9096] bg-paper hover:border-ink'
        }`}
      >
        <ImagePlus size={30} strokeWidth={1.75} className="shrink-0 text-accent-deep" aria-hidden="true" />
        <span className="min-w-0">
          <span className="block font-medium">Dodajte fotografijo težave (neobvezno)</span>
          <span className="block text-sm text-muted">
            Povlecite jo sem ali kliknite za izbiro, do {MAX_MB} MB
          </span>
        </span>
        <input
          ref={input}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            pick(e.target.files[0])
            e.target.value = '' // omogoči ponovno izbiro iste datoteke
          }}
        />
      </label>
      <div aria-live="polite">
        {error && <p className="mt-1.5 text-sm font-medium text-[#b42318]">{error}</p>}
        {file && (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-md border border-line py-1 pr-1 pl-4">
            <span className="min-w-0 truncate text-sm">
              Izbrana datoteka: <strong className="font-semibold">{file.name}</strong>
            </span>
            <button
              type="button"
              aria-label="Odstrani fotografijo"
              onClick={() => {
                onFile(null)
                input.current.focus()
              }}
              className="grid size-11 shrink-0 place-items-center rounded text-muted hover:bg-paper hover:text-ink"
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function InquiryForm() {
  const [errors, setErrors] = useState({})
  const [file, setFile] = useState(null)
  const [sent, setSent] = useState(false)
  const confirmation = useRef(null)

  useEffect(() => {
    if (sent) confirmation.current.focus()
  }, [sent])

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found = {}
    for (const [name, check] of Object.entries(rules)) {
      const msg = check(String(data.get(name) ?? '').trim())
      if (msg) found[name] = msg
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus()

    // Demo: podatki se nikamor ne pošljejo. Pri pravi stranki tukaj dodajte
    // data.append('fotografija', file) in fetch() na svoj strežnik ali storitev za obrazce.
    setSent(true)
  }

  // Napaka izgine, ko uporabnik polje popravi.
  const onChange = (e) => {
    const { name } = e.target
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  return (
    <section id="povprasevanje" className="section-y bg-accent">
      <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div data-reveal>
          <h2 className="section-title">Opišite težavo, mi poskrbimo za rešitev</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Na povpraševanje odgovorimo v 24 urah. Ogled in ponudba vas ne zavezujeta k naročilu.
          </p>
          <div className="mt-8 border-t-2 border-ink pt-6">
            <p className="font-medium">Mudi se? Raje pokličite.</p>
            <a
              href={company.phoneHref}
              className="mt-1 inline-flex min-h-12 items-center gap-3 font-display text-2xl font-bold hover:underline sm:text-3xl"
            >
              <Phone size={24} aria-hidden="true" />
              {company.phoneShort}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex min-h-11 items-center gap-3 font-medium hover:underline"
            >
              <Mail size={20} aria-hidden="true" />
              {company.email}
            </a>
          </div>
        </div>

        {sent ? (
          <div
            ref={confirmation}
            tabIndex={-1}
            role="status"
            className="self-start rounded-lg bg-ink p-8 text-white outline-none sm:p-12"
          >
            <CircleCheck size={44} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
            <h3 className="mt-6 text-2xl sm:text-3xl">Hvala, povpraševanje je oddano.</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-white/80">
              Poklicali vas bomo v 24 urah in se dogovorili za ogled. Če je nujno, nas pokličite na{' '}
              <a href={company.phoneHref} className="font-semibold whitespace-nowrap text-accent underline">
                {company.phoneShort}
              </a>
              .
            </p>
            <p className="mt-6 text-sm text-white/65">
              To je demo predloga, zato vaši podatki niso bili zares poslani.
            </p>
            <button
              type="button"
              onClick={() => {
                setFile(null)
                setSent(false)
              }}
              className="btn btn-outline mt-8"
            >
              Novo povpraševanje
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} onChange={onChange} className="grid gap-5 rounded-lg bg-white p-5 sm:grid-cols-2 sm:p-10">
            <Field id="ime" label="Ime in priimek" error={errors.ime}>
              {(p) => <input {...p} type="text" autoComplete="name" />}
            </Field>
            <Field id="telefon" label="Telefonska številka" error={errors.telefon}>
              {(p) => <input {...p} type="tel" autoComplete="tel" />}
            </Field>
            <Field id="kraj" label="Kraj" error={errors.kraj}>
              {(p) => <input {...p} type="text" autoComplete="address-level2" />}
            </Field>
            <Field id="storitev" label="Vrsta storitve" error={errors.storitev}>
              {(p) => (
                <select {...p} defaultValue="">
                  <option value="" disabled>
                    Izberite storitev
                  </option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Drugo</option>
                </select>
              )}
            </Field>
            <Field id="opis" label="Kratek opis težave/dela" error={errors.opis} className="sm:col-span-2">
              {(p) => (
                <textarea {...p} rows={4} placeholder="Na primer: pod umivalnikom pušča cev, voda kaplja že od včeraj." />
              )}
            </Field>
            <div className="sm:col-span-2">
              <PhotoInput file={file} onFile={setFile} />
            </div>
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" className="btn bg-ink text-white hover:bg-ink-3">
                <Send size={18} aria-hidden="true" />
                Pošlji povpraševanje
              </button>
              <p className="text-sm text-muted">Vaše podatke uporabimo samo za odgovor na povpraševanje.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
