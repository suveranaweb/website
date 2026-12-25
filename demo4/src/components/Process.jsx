import { steps } from '../data.js'

export default function Process() {
  return (
    <section id="sodelovanje" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 data-reveal className="section-title max-w-2xl">
          Kako poteka sodelovanje
        </h2>

        <ol data-steps className="mt-12 grid md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative pb-12 pl-7 last:pb-0 md:pt-8 md:pr-8 md:pb-0 md:pl-0"
            >
              {/* Črta se riše z drsenjem: navpično na telefonu, vodoravno na večjih zaslonih. */}
              <span aria-hidden="true" className="absolute top-0 left-0 h-full w-[3px] bg-line md:h-[3px] md:w-full">
                <span data-step-line className="block size-full origin-top bg-cobalt md:origin-left" />
              </span>
              <span
                data-step-number
                className="block font-display text-5xl leading-none font-extrabold tracking-tight text-cobalt tabular-nums lg:text-7xl"
              >
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
