import { services } from '../data.js'

export default function Services() {
  return (
    <section id="storitve" className="py-20 sm:py-28 lg:pt-36">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <h2 className="section-title">Vse, kar vaše podjetje potrebuje za urejeno poslovanje</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Izberete lahko posamezno storitev ali nam prepustite celoto.
          </p>
        </div>

        <ul className="mt-12 border-t-2 border-navy">
          {services.map(({ icon: Icon, title, text, items }) => (
            <li
              key={title}
              className="group relative border-b border-line after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-cobalt after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100"
            >
              <div
                data-reveal
                className="grid gap-x-10 gap-y-5 py-8 md:grid-cols-[3.5rem_1fr_1fr] lg:grid-cols-[3.5rem_1.15fr_1.2fr_1fr] lg:py-10"
              >
                <span className="grid size-14 place-items-center rounded-md bg-mist text-cobalt transition-colors duration-300 group-hover:bg-cobalt group-hover:text-white">
                  <Icon data-draw className="size-7" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold sm:text-2xl md:col-span-2 md:self-center lg:col-span-1 lg:self-start">
                  {title}
                </h3>
                <p className="leading-relaxed md:col-start-2 lg:col-start-auto">{text}</p>
                <ul className="space-y-2 text-[0.9375rem] text-navy">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-0.5 w-3 shrink-0 bg-cobalt" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
