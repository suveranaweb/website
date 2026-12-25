import { Check, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Dial from './Dial.jsx'
import { allServices, categories, company, holidays, team } from '../data.js'

const empty = { name: '', phone: '', service: '', person: 'kdorkoli', date: '', time: 'Dopoldne', note: '' }
const order = ['name', 'phone', 'service', 'date', 'time']

const parseDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const tomorrow = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 3) e.name = 'Vpišite ime in priimek.'
  const digits = v.phone.replace(/\D/g, '').length
  if (!/^[+\d\s()/-]+$/.test(v.phone.trim()) || digits < 8 || digits > 15)
    e.phone = 'Vpišite veljavno telefonsko številko, npr. 031 234 567.'
  if (!v.service) e.service = 'Izberite storitev.'
  if (!v.date) e.date = 'Izberite datum.'
  else if (v.date < tomorrow()) e.date = 'Izberite datum od jutri naprej. Za danes nas pokličite.'
  else if (holidays.includes(v.date.slice(5))) e.date = 'Na praznik je studio zaprt. Izberite drug dan.'
  else {
    const day = parseDate(v.date).getDay()
    if (day === 0) e.date = 'Ob nedeljah je studio zaprt. Izberite drug dan.'
    if (day === 6 && v.time === 'Popoldne') e.time = 'Ob sobotah delamo do 13. ure. Izberite dopoldne ali drug dan.'
  }
  return e
}

function Field({ id, label, error, optional, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> (neobvezno)</span>}
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  )
}

const FieldError = ({ id, error }) =>
  error ? <p id={`${id}-napaka`} className="mt-2 text-sm text-[#9a3525]">{error}</p> : null

export default function Booking({ pick }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [seenPick, setSeenPick] = useState(pick.count)
  const section = useRef(null)
  const form = useRef(null)
  const heading = useRef(null)

  // Izbira iz cenika: prednastavi storitev in po potrebi znova odpre obrazec.
  if (pick.count !== seenPick) {
    setSeenPick(pick.count)
    setValues((v) => ({ ...v, service: pick.serviceId }))
    setErrors((e) => ({ ...e, service: undefined }))
    setSent(false)
  }

  useEffect(() => {
    if (!pick.count) return
    section.current.scrollIntoView()
    form.current?.elements.service.focus({ preventScroll: true })
  }, [pick.count])

  useEffect(() => {
    if (!sent) return
    section.current.scrollIntoView()
    heading.current.focus({ preventScroll: true })
  }, [sent])

  const set = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined, ...(name === 'date' && { time: undefined }) }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = order.find((k) => found[k])
    if (first) {
      const el = form.current.elements[first]
      ;(el instanceof RadioNodeList ? el[0] : el).focus()
      return
    }
    // Demo: tukaj povežite pošiljanje (e-pošta, CRM ali rezervacijski sistem).
    setSent(true)
  }

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: set,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-napaka` : undefined,
  })

  const service = allServices.find((s) => s.id === values.service)

  return (
    <section id="rezervacija" ref={section} className="bg-sand py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div data-reveal>
          <h2 className="text-4xl leading-[1.12] sm:text-5xl">Spletno naročanje na termin</h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Povejte nam, kaj si želite in kdaj vam ustreza. Točno uro potrdimo po telefonu, običajno še isti delovni dan.
          </p>
          <p className="mt-8 text-sm text-muted">Raje pokličete?</p>
          <a href={company.phoneHref} className="mt-1 inline-flex items-center gap-2.5 py-1 font-display text-2xl lining-nums hover:text-accent-deep">
            <Phone size={20} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
            {company.phone}
          </a>
          {/* Listek se izpolnjuje sproti */}
          <div aria-hidden="true" className="mt-12 hidden max-w-sm -rotate-2 bg-cream p-7 lg:block">
            <div className="flex items-center gap-5">
              <Dial minutes={service?.minutes ?? 0} className="size-20 shrink-0" />
              <p className="font-display text-2xl leading-tight">
                {service ? `${service.minutes} minut za vas` : 'Koliko časa si boste vzeli?'}
              </p>
            </div>
            <div className="mt-6 space-y-2 border-t border-dashed border-[#a3968a] pt-5 text-[0.9375rem]">
              <p className="font-medium">{service ? service.name : 'Storitev še izbirate'}</p>
              <p className="text-muted">
                {values.date
                  ? parseDate(values.date).toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long' })
                  : 'Datum po želji'}
                , {values.time.toLowerCase()}
              </p>
              <p className="text-muted">Izvajalec: {team.find((m) => m.id === values.person)?.name ?? 'kdorkoli'}</p>
            </div>
          </div>
        </div>

        <div data-reveal className="bg-cream p-5 sm:p-9">
          {sent ? (
            <div>
              <span className="grid size-12 place-items-center rounded-full bg-[#dfe2d6] text-[#515a45]">
                <Check strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 ref={heading} tabIndex={-1} className="mt-6 text-2xl leading-tight outline-none sm:text-3xl">
                Hvala, vaše povpraševanje je pripravljeno
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                Termin je potrjen, ko vas pokličemo na {values.phone.trim()} in uskladimo uro.
              </p>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {[
                  ['Ime in priimek', values.name.trim()],
                  ['Storitev', `${service.name}, ${service.minutes} min`],
                  ['Cena', `${service.price} €`],
                  ['Izvajalec', team.find((m) => m.id === values.person)?.name ?? 'Kdorkoli'],
                  ['Želeni datum', parseDate(values.date).toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })],
                  ['Del dneva', values.time],
                  values.note.trim() && ['Opomba', values.note.trim()],
                ]
                  .filter(Boolean)
                  .map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[10rem_1fr]">
                      <dt className="text-[0.9375rem] text-muted">{k}</dt>
                      <dd className="min-w-0 font-medium break-words">{v}</dd>
                    </div>
                  ))}
              </dl>
              <p className="mt-5 text-sm text-muted">To je demo predloga, zato podatki niso bili nikamor poslani.</p>
              <button
                type="button"
                onClick={() => {
                  setValues(empty)
                  setSent(false)
                  section.current.scrollIntoView()
                }}
                className="btn btn-quiet mt-7"
              >
                Novo povpraševanje
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={onSubmit} noValidate className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
              <Field id="name" label="Ime in priimek" error={errors.name}>
                <input {...bind('name')} type="text" autoComplete="name" required className="field" />
              </Field>
              <Field id="phone" label="Telefonska številka" error={errors.phone}>
                <input {...bind('phone')} type="tel" autoComplete="tel" required className="field" />
              </Field>
              <Field id="service" label="Izbrana storitev" error={errors.service} className="sm:col-span-2">
                <select {...bind('service')} required className="field">
                  <option value="">Izberite storitev</option>
                  {categories.map((c) => (
                    <optgroup key={c.id} label={c.tab}>
                      {c.services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.minutes} min, {s.price} €)
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </Field>
              <Field id="person" label="Izbrani izvajalec">
                <select {...bind('person')} className="field">
                  <option value="kdorkoli">Kdorkoli</option>
                  {team.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </Field>
              <Field id="date" label="Želeni datum" error={errors.date}>
                <input {...bind('date')} type="date" min={tomorrow()} required className="field appearance-none" />
              </Field>
              <fieldset className="sm:col-span-2" aria-describedby={errors.time ? 'time-napaka' : undefined}>
                <legend className="mb-2 text-sm font-medium">Želeni del dneva</legend>
                <div className="grid grid-cols-2 gap-3">
                  {['Dopoldne', 'Popoldne'].map((t) => (
                    <label
                      key={t}
                      className="field flex cursor-pointer items-center gap-3 has-checked:border-accent has-checked:bg-[#f5ebe3] has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
                    >
                      <input type="radio" name="time" value={t} checked={values.time === t} onChange={set} className="size-4 accent-accent outline-none" />
                      {t}
                    </label>
                  ))}
                </div>
                <FieldError id="time" error={errors.time} />
              </fieldset>
              <Field id="note" label="Opomba" optional className="sm:col-span-2">
                <textarea {...bind('note')} rows={3} placeholder="Npr. alergije, nosečnost ali ura, ki vam najbolj ustreza" className="field resize-y" />
              </Field>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-primary">Pošlji povpraševanje</button>
                <p className="text-sm leading-relaxed text-muted">Podatke uporabimo samo za dogovor o terminu.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
