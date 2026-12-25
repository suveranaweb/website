import { useEffect, useRef, useState } from 'react'
import { CircleCheck, Mail, MapPin, Phone } from 'lucide-react'
import { company, documentOptions, legalFormOptions } from '../data.js'

const validators = {
  ime: (v) => (v ? '' : 'Vpišite ime in priimek.'),
  oblika: (v) => (v ? '' : 'Izberite obliko podjetja.'),
  email: (v) =>
    !v
      ? 'Vpišite e-poštni naslov.'
      : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? ''
        : 'Preverite e-poštni naslov, npr. ime@podjetje.si.',
  telefon: (v) =>
    !v || (/^[+\d\s()/-]+$/.test(v) && v.replace(/\D/g, '').length >= 8)
      ? ''
      : 'Preverite telefonsko številko, npr. 041 123 456.',
}

function Field({ name, label, optional, error, wide, children }) {
  return (
    <div className={`row-span-2 grid grid-rows-subgrid gap-y-1.5 ${wide ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={name} className="self-end text-[0.9375rem] font-medium text-navy">
        {label}
        {optional && <span className="font-normal text-body"> (neobvezno)</span>}
      </label>
      <div>
        {children({
          id: name,
          name,
          className: 'field',
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `${name}-napaka` : undefined,
        })}
        {error && (
          <p id={`${name}-napaka`} className="mt-1.5 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}

export default function Contact() {
  const [errors, setErrors] = useState({})
  const [sentTo, setSentTo] = useState(null)
  const confirmation = useRef(null)

  useEffect(() => {
    if (sentTo) confirmation.current?.focus()
  }, [sentTo])

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = {}
    for (const [name, validate] of Object.entries(validators)) {
      const message = validate((data[name] ?? '').trim())
      if (message) found[name] = message
    }
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.elements[firstInvalid].focus()
      return
    }
    // DEMO: tukaj povežite pravo pošiljanje (API, Formspree, e-pošta …).
    setSentTo(data.email.trim())
  }

  // Napaka izgine takoj, ko je polje popravljeno.
  const onChange = ({ target }) => {
    if (errors[target.name] && !validators[target.name](target.value.trim())) {
      setErrors((prev) => ({ ...prev, [target.name]: '' }))
    }
  }

  return (
    <section id="kontakt" className="on-navy bg-cobalt py-20 text-white sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div data-reveal>
          <h2 className="section-title text-white">Dogovorite se za brezplačen posvet</h2>
          <p className="mt-4 leading-relaxed">
            Povejte nam nekaj osnovnih podatkov o podjetju. Odgovorimo v enem delovnem dnevu.
          </p>
          <ul className="mt-8 space-y-4">
            <li>
              <a href={company.phoneHref} className="inline-flex items-center gap-3 font-medium underline-offset-4 hover:underline">
                <Phone className="size-5" aria-hidden="true" />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-3 font-medium underline-offset-4 hover:underline">
                <Mail className="size-5" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li className="flex items-center gap-3 font-medium">
              <MapPin className="size-5 shrink-0" aria-hidden="true" />
              {company.address}
            </li>
          </ul>
        </div>

        <div data-reveal className="light-panel rounded-lg bg-white p-5 text-body sm:p-9">
          {sentTo ? (
            <div ref={confirmation} tabIndex={-1} role="status" className="py-10 text-center outline-none sm:py-16">
              <CircleCheck className="mx-auto size-14 text-cobalt" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold">Hvala za povpraševanje!</h3>
              <p className="mx-auto mt-3 max-w-md leading-relaxed">
                V enem delovnem dnevu vam bomo pisali na{' '}
                <strong className="font-semibold break-words text-navy">{sentTo}</strong> in predlagali
                termin za posvet.
              </p>
              <button type="button" onClick={() => setSentTo(null)} className="btn btn-outline mt-8">
                Pošlji novo povpraševanje
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} onChange={onChange} className="grid gap-5 sm:grid-cols-2">
              <Field name="ime" label="Ime in priimek" error={errors.ime}>
                {(p) => <input {...p} type="text" autoComplete="name" required />}
              </Field>
              <Field name="podjetje" label="Naziv podjetja" optional>
                {(p) => <input {...p} type="text" autoComplete="organization" />}
              </Field>
              <Field name="oblika" label="Oblika podjetja" error={errors.oblika}>
                {(p) => (
                  <select {...p} defaultValue="" required>
                    <option value="" disabled>
                      Izberite
                    </option>
                    {legalFormOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field name="dokumenti" label="Okvirno število dokumentov na mesec" optional>
                {(p) => (
                  <select {...p} defaultValue="">
                    <option value="">Izberite</option>
                    {documentOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field name="email" label="E-pošta" error={errors.email}>
                {(p) => <input {...p} type="email" autoComplete="email" required />}
              </Field>
              <Field name="telefon" label="Telefon" optional error={errors.telefon}>
                {(p) => <input {...p} type="tel" autoComplete="tel" />}
              </Field>
              <Field name="sporocilo" label="Sporočilo" optional wide>
                {(p) => (
                  <textarea {...p} rows={4} placeholder="Na kratko opišite, pri čem potrebujete pomoč." />
                )}
              </Field>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-primary shrink-0">
                  Pošljite povpraševanje
                </button>
                <p className="text-sm leading-relaxed">
                  Vaše podatke uporabimo samo za odgovor na povpraševanje.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
