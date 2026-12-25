import { hours } from './data.js'

const TZ = 'Europe/Ljubljana'
export const DAY_NAMES = ['nedelja', 'ponedeljek', 'torek', 'sreda', 'četrtek', 'petek', 'sobota']

const toDate = (iso) => new Date(`${iso}T12:00:00Z`)
export const addDays = (iso, n) => new Date(toDate(iso).getTime() + n * 864e5).toISOString().slice(0, 10)
export const weekday = (iso) => toDate(iso).getUTCDay()
export const formatDate = (iso, withYear = false) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}. ${m}.${withYear ? ` ${y}` : ''}`
}
export const toMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const toTime = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

/** Trenutni datum in minute dneva po slovenskem času, ne glede na uro naprave. */
export function now() {
  const d = new Date()
  const iso = d.toLocaleDateString('en-CA', { timeZone: TZ })
  const time = d.toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' })
  return { iso, minutes: toMinutes(time) }
}

export const hoursOn = (iso) => hours.find((h) => h.days.includes(weekday(iso)))

/** Prosti termini na pol ure, zadnji eno uro pred zaprtjem. Za danes samo še prihodnji. */
export function slotsOn(iso) {
  const { open, close } = hoursOn(iso)
  const { iso: today, minutes } = now()
  const slots = []
  for (let m = toMinutes(open); m <= toMinutes(close) - 60; m += 30) {
    if (iso !== today || m > minutes + 30) slots.push(toTime(m))
  }
  return slots
}

export function openStatus() {
  const { iso, minutes } = now()
  const today = hoursOn(iso)
  if (minutes < toMinutes(today.open)) return { open: false, text: `Zaprto, odpremo danes ob ${today.open}` }
  if (minutes < toMinutes(today.close)) return { open: true, text: `Odprto danes do ${today.close}` }
  return { open: false, text: `Zaprto, odpremo jutri ob ${hoursOn(addDays(iso, 1)).open}` }
}

/** Datumi od ponedeljka do petka. Ob koncu tedna pokaže že naslednji teden. */
export function lunchWeek() {
  const { iso } = now()
  const day = weekday(iso)
  const monday = addDays(iso, day === 0 ? 1 : day === 6 ? 2 : 1 - day)
  const dates = [0, 1, 2, 3, 4].map((i) => addDays(monday, i))
  return { dates, today: dates.indexOf(iso) }
}
