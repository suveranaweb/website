import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Paperclip, X } from 'lucide-react'
import { COMPANY, OTHER_OPTIONS, PRODUCTS } from '../data.js'

const MAX_MB = 10

// DEMO: tukaj povežite svoj strežnik ali storitev za obrazce (podatki so v FormData).
async function submitInquiry(formData) {
  void formData
}

function validate(data) {
  const e = {}
  if (!data.get('ime').trim()) e.ime = 'Vpišite ime in priimek.'
  if (!/^\S+@\S+\.\S+$/.test(data.get('email').trim())) e.email = 'Vpišite veljaven e-poštni naslov, npr. ime@domena.si.'
  if (!data.get('izdelek')) e.izdelek = 'Izberite izdelek ali kategorijo.'
  if (!data.get('sporocilo').trim()) e.sporocilo = 'Na kratko opišite, kaj potrebujete.'
  return e
}

function Field({ id, label, optional, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.9375rem] font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> (neobvezno)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-napaka`} className="mt-1.5 text-sm font-medium text-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default function InquiryForm({ product, setProduct }) {
  const [errors, setErrors] = useState({})
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [sent, setSent] = useState(null)
  const [sending, setSending] = useState(false)
  const fileInput = useRef(null)
  const done = useRef(null)

  // Nov izbor iz kataloga po oddaji znova odpre obrazec.
  const [lastProduct, setLastProduct] = useState(product)
  if (product !== lastProduct) {
    setLastProduct(product)
    if (product) {
      setSent(null)
      setErrors((e) => ({ ...e, izdelek: undefined }))
    }
  }

  useEffect(() => {
    if (sent) done.current?.focus({ preventScroll: true })
    ScrollTrigger.refresh()
  }, [sent])

  const clear = (name) => errors[name] && setErrors({ ...errors, [name]: undefined })
  const aria = (name) => ({
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-napaka` : undefined,
  })

  const removeFile = () => {
    setFile(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  const pickFile = (e) => {
    const f = e.target.files[0]
    setFileError('')
    if (f && f.size > MAX_MB * 1024 * 1024) {
      setFileError(`Datoteka je prevelika. Največja velikost je ${MAX_MB} MB.`)
      removeFile()
      return
    }
    setFile(f ?? null)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.elements[first].focus()
      return
    }
    setSending(true)
    await submitInquiry(data)
    setSending(false)
    setSent({ email: data.get('email').trim(), izdelek: data.get('izdelek') })
    setFile(null)
    setProduct('')
    document.getElementById('povprasevanje')?.scrollIntoView()
  }

  return (
    <section id="povprasevanje" className="bg-stone-deep py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 data-split id="povprasevanje-naslov" tabIndex={-1} className="heading outline-none">
            Povpraševanje po meri
          </h2>
          <p data-reveal className="mt-5 max-w-md leading-relaxed text-muted">
            Opišite, kaj potrebujete, tudi če mere še niso dokončne. Odgovorimo v dveh delovnih dneh, ponudba je brezplačna.
          </p>
          <p data-reveal className="mt-6 leading-relaxed">
            Raje pokličete?
            <br />
            <a href={COMPANY.phoneHref} className="inline-flex min-h-11 items-center font-display text-xl font-bold hover:text-oak-deep">
              {COMPANY.phone}
            </a>
          </p>
        </div>

        {sent ? (
          <div ref={done} tabIndex={-1} role="status" className="self-start rounded-[3px] bg-white p-7 outline-none md:p-10">
            <span className="grid size-12 place-items-center rounded-full bg-oak text-white">
              <Check size={26} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]">Hvala, povpraševanje je oddano.</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-muted">
              Izbrano: <strong className="font-semibold text-ink">{sent.izdelek}</strong>. Odgovor boste prejeli na{' '}
              <strong className="font-semibold break-words text-ink">{sent.email}</strong> v dveh delovnih dneh.
            </p>
            <p className="mt-4 text-sm text-muted">To je demo predloga, zato podatki niso bili zares poslani.</p>
            <button type="button" onClick={() => setSent(null)} className="btn btn-line mt-8">
              Pošlji novo povpraševanje
            </button>
          </div>
        ) : (
          <form data-reveal noValidate onSubmit={onSubmit} className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <Field id="ime" label="Ime in priimek" error={errors.ime} className="sm:col-span-2">
              <input id="ime" name="ime" autoComplete="name" required className="field" onChange={() => clear('ime')} {...aria('ime')} />
            </Field>
            <Field id="email" label="E-pošta" error={errors.email}>
              <input id="email" name="email" type="email" autoComplete="email" required className="field" onChange={() => clear('email')} {...aria('email')} />
            </Field>
            <Field id="telefon" label="Telefonska številka" optional>
              <input id="telefon" name="telefon" type="tel" autoComplete="tel" className="field" />
            </Field>
            <Field id="izdelek" label="Izdelek / kategorija" error={errors.izdelek}>
              <select
                id="izdelek"
                name="izdelek"
                required
                value={product}
                onChange={(e) => {
                  setProduct(e.target.value)
                  clear('izdelek')
                }}
                className="field"
                {...aria('izdelek')}
              >
                <option value="">Izberite</option>
                <optgroup label="Iz kataloga">
                  {PRODUCTS.map((p) => (
                    <option key={p.id}>{p.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Po meri">
                  {OTHER_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </optgroup>
              </select>
            </Field>
            <Field id="dimenzije" label="Okvirne dimenzije" optional>
              <input id="dimenzije" name="dimenzije" placeholder="npr. 200 × 90 cm" className="field" />
            </Field>
            <Field id="sporocilo" label="Sporočilo / želje" error={errors.sporocilo} className="sm:col-span-2">
              <textarea id="sporocilo" name="sporocilo" rows={5} required className="field resize-y" onChange={() => clear('sporocilo')} {...aria('sporocilo')} />
            </Field>

            <div className="sm:col-span-2">
              <div className="relative">
                <input
                  ref={fileInput}
                  id="skica"
                  name="skica"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={pickFile}
                  aria-describedby="skica-opis"
                  className="peer sr-only"
                />
                <label
                  htmlFor="skica"
                  className="flex min-h-16 items-center gap-3 rounded-[3px] border border-dashed border-field px-4 py-3 pr-14 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-oak hover:border-ink"
                >
                  <Paperclip size={20} className="shrink-0 text-oak-deep" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[0.9375rem] font-medium">Dodajte skico ali fotografijo prostora (neobvezno)</span>
                    <span id="skica-opis" className="block truncate text-sm text-muted">
                      {file ? file.name : `Slika ali PDF, do ${MAX_MB} MB`}
                    </span>
                  </span>
                </label>
                {file && (
                  <button type="button" onClick={removeFile} aria-label="Odstrani datoteko" className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center">
                    <X size={20} />
                  </button>
                )}
              </div>
              {fileError && (
                <p role="alert" className="mt-1.5 text-sm font-medium text-error">
                  {fileError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" disabled={sending} className="btn btn-solid shrink-0 px-8 disabled:opacity-60">
                {sending ? 'Pošiljanje …' : 'Pošlji povpraševanje'}
              </button>
              <p className="text-sm leading-relaxed text-muted">Podatke uporabimo le za odgovor na vaše povpraševanje.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
