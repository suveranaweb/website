import { testimonials } from '../data.js'

function Author({ name, role, place }) {
  return (
    <figcaption className="mt-5 text-[0.9375rem]">
      <span className="block font-semibold text-navy">{name}</span>
      {role}, {place}
    </figcaption>
  )
}

export default function Testimonials() {
  const [lead, ...rest] = testimonials

  return (
    <section id="reference" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <h2 data-reveal className="text-lg font-bold">
          Kaj o sodelovanju pravijo naše stranke
        </h2>

        <figure className="mt-8">
          <blockquote className="font-display text-2xl leading-snug font-semibold tracking-tight text-navy sm:text-3xl sm:leading-snug lg:text-[2.5rem] lg:leading-tight">
            <p data-lines>»{lead.quote}«</p>
          </blockquote>
          <Author {...lead} />
        </figure>

        <div className="mt-14 grid gap-10 border-t border-slate-300 pt-10 md:grid-cols-2 md:gap-16">
          {rest.map((t) => (
            <figure key={t.name} data-reveal>
              <blockquote className="text-lg leading-relaxed text-navy">
                <p>»{t.quote}«</p>
              </blockquote>
              <Author {...t} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
