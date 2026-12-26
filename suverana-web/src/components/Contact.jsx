import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Check, ChevronDown } from 'lucide-react'
import { TEMPLATES } from '../data/site.js'
import { submitInquiry } from '../lib/submitInquiry.js'
import { travelTo } from '../lib/scroll.js'
import SectionHeading from './SectionHeading.jsx'

const isEmailOrPhone = (value) =>
  /^\S+@\S+\.\S+$/.test(value) || (/^[\d\s+()/.-]+$/.test(value) && value.replace(/\D/g, '').length >= 8)

function validate(data) {
  const errors = {}
  if (!data.name) errors.name = 'Vpišite ime in priimek.'
  if (!data.company) errors.company = 'Vpišite naziv podjetja.'
  if (!isEmailOrPhone(data.contact)) errors.contact = 'Vpišite veljaven e-poštni naslov ali telefonsko številko.'
  return errors
}

function Field({ name, label, error, className = '', children }) {
  return (
    <div className={`field ${className}`} data-invalid={error ? '' : undefined}>
      <label htmlFor={name} className="block px-5 pt-4 text-sm text-muted lg:px-7 lg:pt-5">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="px-5 pb-4 text-sm text-error lg:px-7">
          {error}
        </p>
      )}
    </div>
  )
}

/** `ref` exposes pick(id): preselects a template and brings the form into view. */
export default function Contact({ ref }) {
  const [style, setStyle] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const form = useRef(null)
  const select = useRef(null)
  const confirmation = useRef(null)

  useImperativeHandle(ref, () => ({
    pick(id) {
      flushSync(() => {
        setStyle(id)
        setStatus((current) => (current === 'sent' ? 'idle' : current))
      })
      travelTo(form.current, 96) // clear of the header buttons
      select.current.focus({ preventScroll: true })
    },
  }))

  useEffect(() => {
    if (status === 'sent') confirmation.current.focus()
  }, [status])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    const data = Object.fromEntries([...new FormData(form.current)].map(([key, value]) => [key, value.trim()]))
    const found = validate(data)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      form.current.elements[firstInvalid].focus()
      return
    }

    setStatus('sending')
    try {
      await submitInquiry(data)
      setSent(data)
      setStyle('')
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('failed')
    }
  }

  const control = (name) => ({
    id: name,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onInput: () => errors[name] && setErrors(({ [name]: _, ...rest }) => rest),
  })

  const sentTemplate = sent && TEMPLATES.find((t) => t.id === sent.style)

  return (
    <section
      id="kontakt"
      className="grid gap-12 border-t border-line px-5 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-10 lg:py-28"
    >
      <div>
        <SectionHeading>Kontakt</SectionHeading>
        <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-pretty text-muted lg:text-xl">
          Izberite stil in nam povejte nekaj o svojem podjetju.
        </p>
      </div>

      {status === 'sent' ? (
        <div
          ref={confirmation}
          tabIndex={-1}
          role="status"
          className="flex min-h-96 flex-col justify-between gap-12 border border-line bg-panel p-6 outline-none lg:p-10"
        >
          <span className="grid size-14 place-items-center bg-accent text-on-accent">
            <Check aria-hidden="true" className="size-7" strokeWidth={2.5} />
          </span>
          <div>
            <h3 className="font-display text-4xl font-bold tracking-[-0.04em] text-balance lg:text-6xl">
              Povpraševanje je poslano.
            </h3>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-pretty text-muted">
              Hvala. Odgovorili vam bomo na <span className="break-words text-paper">{sent.contact}</span>.
              {sentTemplate && (
                <>
                  {' '}
                  Izbrani stil:{' '}
                  <span className="text-paper">
                    #{sentTemplate.id} {sentTemplate.title}
                  </span>
                  .
                </>
              )}
            </p>
            <button type="button" className="btn btn-ghost mt-8" onClick={() => setStatus('idle')}>
              Novo povpraševanje
            </button>
          </div>
        </div>
      ) : (
        <form
          ref={form}
          noValidate
          onSubmit={onSubmit}
          aria-label="Povpraševanje"
          className="grid content-start gap-px border border-line bg-line sm:grid-cols-2"
        >
          {/* Hidden from people; bots fill it in and Formspree then drops the message. */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <Field name="name" label="Ime in priimek" error={errors.name}>
            <input {...control('name')} type="text" autoComplete="name" required className="field-control" />
          </Field>
          <Field name="company" label="Naziv podjetja" error={errors.company}>
            <input {...control('company')} type="text" autoComplete="organization" required className="field-control" />
          </Field>
          <Field name="contact" label="E-pošta / Telefon" error={errors.contact}>
            <input {...control('contact')} type="text" autoCapitalize="none" required className="field-control" />
          </Field>
          <Field name="style" label="Izbrani stil" className="relative">
            <select
              {...control('style')}
              ref={select}
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="field-control cursor-pointer appearance-none truncate pr-12"
            >
              <option value="">Še ne vem</option>
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  #{t.id} {t.title}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-11.5 right-5 size-5 text-accent-text lg:top-12.5 lg:right-7"
            />
          </Field>
          <Field name="message" label="Sporočilo" className="sm:col-span-2">
            <textarea {...control('message')} rows={5} className="field-control block resize-y" />
          </Field>
          <div className="flex flex-wrap items-center gap-5 bg-panel p-5 sm:col-span-2 lg:p-7">
            <button type="submit" aria-disabled={status === 'sending'} className="btn btn-primary">
              {status === 'sending' ? 'Pošiljanje …' : 'Pošljite povpraševanje'}
            </button>
            <p className="max-w-[44ch] text-sm text-muted">
              Podatke uporabimo za odgovor na povpraševanje. Več v{' '}
              <a href="/politika-zasebnosti/" className="underline underline-offset-4 hover:text-paper">
                politiki zasebnosti
              </a>
              .
            </p>
            <p role="alert" className="text-sm text-error">
              {status === 'failed' && 'Pošiljanje ni uspelo. Poskusite znova čez nekaj trenutkov.'}
            </p>
          </div>
        </form>
      )}
    </section>
  )
}
