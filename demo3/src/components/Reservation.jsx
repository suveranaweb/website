import { CircleCheck, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { company } from '../data.js'
import { addDays, DAY_NAMES, formatDate, now, slotsOn, weekday } from '../dates.js'
import { gsap, ScrollTrigger, useMotion } from '../motion.js'
import TableSeats from './TableSeats.jsx'

const EMPTY = { name: '', phone: '', date: '', time: '', guests: '2', notes: '' }
const GUESTS = [...Array.from({ length: 11 }, (_, i) => String(i + 1)), '12+']
const guestLabel = (g) => `${g} ${g === '1' ? 'oseba' : g === '2' ? 'osebi' : g === '3' || g === '4' ? 'osebe' : 'oseb'}`

function validate(v) {
  const errors = {}
  const today = now().iso
  if (v.name.trim().length < 3) errors.name = 'Vpišite ime in priimek.'
  if (!/^\+?\d{8,15}$/.test(v.phone.replace(/[\s()/.-]/g, ''))) errors.phone = 'Vpišite veljavno telefonsko številko, npr. 031 555 888.'
  if (!v.date) errors.date = 'Izberite datum.'
  else if (v.date < today) errors.date = 'Izbrani datum je že mimo.'
  else if (v.date > addDays(today, 180)) errors.date = 'Rezervacije sprejemamo do šest mesecev vnaprej.'
  else if (!slotsOn(v.date).length) errors.date = 'Za danes ni več prostih terminov. Izberite drug dan.'
  if (!errors.date && !slotsOn(v.date).includes(v.time)) errors.time = 'Izberite uro prihoda.'
  return errors
}

function Field({ name, label, error, hint, className = '', children }) {
  const note = error || hint
  return (
    <div className={className}>
      <label htmlFor={`r-${name}`} className="mb-1.5 block text-[0.9375rem] font-medium">{label}</label>
      {children({
        id: `r-${name}`,
        name,
        className: 'field',
        'aria-invalid': error ? true : undefined,
        'aria-describedby': note ? `r-${name}-note` : undefined,
      })}
      {note && <p id={`r-${name}-note`} className={`mt-1.5 text-sm ${error ? 'text-[#a8321f]' : 'text-muted'}`}>{note}</p>}
    </div>
  )
}

function Confirmation({ data, onReset }) {
  const card = useRef(null)
  useEffect(() => {
    card.current.focus({ preventScroll: true })
    card.current.scrollIntoView({ block: 'start' })
  }, [])
  useMotion(card, (q) => {
    gsap.from(q('[data-row]'), { opacity: 0, y: 14, duration: 0.5, ease: 'power2.out', stagger: 0.08 })
  })
  const rows = [
    ['Datum', `${DAY_NAMES[weekday(data.date)]}, ${formatDate(data.date, true)}`],
    ['Ura', data.time],
    ['Število oseb', guestLabel(data.guests)],
    ['Telefon', data.phone],
    ...(data.notes.trim() ? [['Posebne želje', data.notes]] : []),
  ]
  return (
    <div ref={card} tabIndex={-1} role="status" className="scroll-mt-10 outline-none">
      <CircleCheck data-row size={44} strokeWidth={1.5} className="text-amber-deep" aria-hidden="true" />
      <h3 data-row className="mt-4 text-3xl font-medium">Hvala, vaša rezervacija je zabeležena.</h3>
      <p data-row className="mt-3 leading-relaxed text-muted">
        {data.name.trim()}, mizo vam bomo v kratkem potrdili po telefonu.
      </p>
      <dl data-row className="mt-6 border-t border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-6 border-b border-line py-3">
            <dt className="shrink-0 text-muted">{k}</dt>
            <dd className="min-w-0 text-right font-medium break-words">{v}</dd>
          </div>
        ))}
      </dl>
      <p data-row className="mt-5 text-sm text-muted">Demo prikaz: podatki se ne pošljejo in ne shranijo.</p>
      <button data-row type="button" onClick={onReset} className="btn mt-5 border border-ink/40 hover:border-ink hover:bg-ink hover:text-paper">
        Nova rezervacija
      </button>
    </div>
  )
}

export default function Reservation() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const form = useRef(null)
  const today = now().iso
  const slots = values.date >= today ? slotsOn(values.date) : []

  useEffect(() => ScrollTrigger.refresh(), [sent])

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => {
      const next = { ...v, [name]: value }
      // Ob drugem dnevu veljajo druge ure: neveljavno izbiro počistimo.
      if (name === 'date' && !(value >= today && slotsOn(value).includes(v.time))) next.time = ''
      return next
    })
    setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      const field = form.current.elements[first]
      field.focus({ preventScroll: true })
      field.scrollIntoView({ block: 'center' })
      return
    }
    // Tu priključite zaledje (e-pošta, rezervacijski sistem).
    setSent(true)
  }

  const bind = (name) => ({ value: values[name], onChange })

  return (
    <section id="rezervacija" className="section scroll-mt-0 bg-night text-paper">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2 data-lines className="section-title">Rezervacija mize</h2>
          <p className="mt-5 max-w-md leading-relaxed text-sage">
            Izberite dan in uro, mi pa vam mizo potrdimo po telefonu. Poleti lahko v posebnih željah pripišete, da bi sedeli na vrtu.
          </p>
          <p className="mt-8 max-w-md leading-relaxed text-sage">Za večje družbe, praznovanja in rezervacije za isti dan nas raje pokličite.</p>
          <a href={company.phoneHref} className="mt-3 inline-flex min-h-12 items-center gap-3 font-display text-2xl text-paper underline decoration-amber decoration-2 underline-offset-8 hover:text-amber-light">
            <Phone size={22} className="text-amber-light" aria-hidden="true" />
            {company.phone}
          </a>
          <TableSeats guests={values.guests} className="mt-12 hidden w-full max-w-lg lg:block" />
        </div>

        <div className="self-start bg-paper p-5 text-ink sm:p-9">
          {sent ? (
            <Confirmation data={values} onReset={() => { setValues(EMPTY); setSent(false) }} />
          ) : (
            <form ref={form} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field name="name" label="Ime in priimek" error={errors.name}>
                {(p) => <input {...p} {...bind('name')} type="text" autoComplete="name" />}
              </Field>
              <Field name="phone" label="Telefonska številka" error={errors.phone}>
                {(p) => <input {...p} {...bind('phone')} type="tel" autoComplete="tel" />}
              </Field>
              <Field name="date" label="Datum" error={errors.date}>
                {(p) => <input {...p} {...bind('date')} type="date" min={today} max={addDays(today, 180)} />}
              </Field>
              <Field name="time" label="Ura" error={errors.time}>
                {(p) => (
                  <select {...p} {...bind('time')} disabled={!slots.length}>
                    <option value="">{!values.date ? 'Najprej izberite datum' : slots.length ? 'Izberite uro' : 'Ni prostih terminov'}</option>
                    {slots.map((s) => <option key={s}>{s}</option>)}
                  </select>
                )}
              </Field>
              <TableSeats guests={values.guests} className="-mx-5 w-[calc(100%+2.5rem)] bg-night px-6 py-3 sm:col-span-2 sm:-mx-9 sm:w-[calc(100%+4.5rem)] lg:hidden" />
              <Field name="guests" label="Število oseb" className="sm:col-span-2" hint={values.guests === '12+' ? 'Za večjo družbo vas pokličemo in se dogovorimo o postavitvi miz in meniju.' : undefined}>
                {(p) => (
                  <select {...p} {...bind('guests')}>
                    {GUESTS.map((g) => <option key={g} value={g}>{guestLabel(g)}</option>)}
                  </select>
                )}
              </Field>
              <Field name="notes" label="Posebne želje / alergije" className="sm:col-span-2">
                {(p) => <textarea {...p} {...bind('notes')} rows={3} maxLength={400} placeholder="Npr. otroški stolček, miza na vrtu, brez glutena" />}
              </Field>
              <button type="submit" className="btn btn-amber w-full sm:col-span-2">Rezerviraj mizo</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
