import { Check, Clock } from 'lucide-react'
import { calendar } from '../data.js'

const weekdays = ['P', 'T', 'S', 'Č', 'P', 'S', 'N']

// Začetni »nered«: položaji listov, preden se razvrstijo v koledar.
const slipPositions = ['top-[7%] left-[3%]', 'top-[25%] right-[3%]', 'top-[36%] left-[14%]']

function Slip({ day, title, position }) {
  return (
    <div
      data-slip={day}
      aria-hidden="true"
      className={`invisible absolute z-10 w-[46%] max-w-52 rounded-sm bg-white p-3.5 text-navy shadow-xl shadow-black/40 sm:p-4 ${position}`}
    >
      <p className="font-display text-xs font-bold sm:text-sm">{title}</p>
      <div className="mt-3 space-y-2">
        {['w-3/5', 'w-2/5', 'w-1/2'].map((w) => (
          <div key={w} className="flex justify-between">
            <span className={`h-1 bg-slate-300 ${w}`} />
            <span className="h-1 w-1/5 bg-slate-300" />
          </div>
        ))}
      </div>
      <div className="mt-3 ml-auto h-[5px] w-1/3 border-y-[1.5px] border-navy" />
    </div>
  )
}

export default function DeadlineCalendar() {
  const byDay = new Map(calendar.deadlines.map((d) => [d.day, d]))
  const slips = calendar.deadlines.filter((d) => d.slip)

  return (
    <figure
      data-calendar
      className="relative z-10 mx-auto w-full max-w-lg rounded-xl bg-navy p-5 text-white sm:p-7 lg:-mb-36 lg:max-w-none"
    >
      <p className="font-display text-lg font-bold">Vaši roki v aprilu</p>

      <div aria-hidden="true" className="mt-5 grid grid-cols-7 gap-1 text-center text-sm tabular-nums">
        {weekdays.map((d, i) => (
          <span key={i} className="pb-1 text-xs font-medium text-slate-400">
            {d}
          </span>
        ))}
        {Array.from({ length: calendar.leadingBlanks }, (_, i) => (
          <span key={`prazno-${i}`} />
        ))}
        {Array.from({ length: calendar.days }, (_, i) => {
          const day = i + 1
          const deadline = byDay.get(day)
          return (
            <span
              key={day}
              data-day={day}
              className={`relative grid h-9 place-items-center ${deadline ? 'font-semibold text-white' : 'text-slate-300'}`}
            >
              {deadline && (
                <span
                  data-fill={day}
                  className={`absolute inset-0 rounded-md ${deadline.done ? 'bg-cobalt' : 'ring-2 ring-sky ring-inset'}`}
                />
              )}
              <span className="relative">{day}</span>
            </span>
          )
        })}
      </div>

      <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
        {calendar.deadlines.map((d) => (
          <li key={d.day} className="flex items-center gap-3 py-2.5 text-sm">
            <span className="w-7 font-semibold tabular-nums">{d.day}.</span>
            <span className="flex-1 text-slate-200">{d.label}</span>
            <span data-status={d.day} className="flex items-center gap-1.5 font-medium text-sky">
              {d.done ? (
                <Check className="size-4" strokeWidth={2.75} aria-hidden="true" />
              ) : (
                <Clock className="size-4" aria-hidden="true" />
              )}
              {d.done ? 'Urejeno' : 'V pripravi'}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-pretty text-slate-400">
        Primer za s.p. z zaposlenimi, ki je zavezanec za DDV.
      </figcaption>

      {slips.map((d, i) => (
        <Slip key={d.day} day={d.day} title={d.slip} position={slipPositions[i % slipPositions.length]} />
      ))}
    </figure>
  )
}
