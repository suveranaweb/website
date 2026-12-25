import { testimonials } from '../data/site.js'
import { gsap, useMotion } from '../hooks/useMotion.js'

const place = ['', 'lg:ml-auto', 'lg:ml-[12%]']

export default function Testimonials() {
  const ref = useMotion((q) => {
    q('blockquote').forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll('span'),
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 58%', scrub: 0.3 },
        },
      )
    })
  })

  return (
    <section id="mnenja" ref={ref} className="section-y bg-paper">
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8">
        <h2 data-reveal className="section-title">
          Kaj pravijo naše stranke
        </h2>
        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-32">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`max-w-4xl ${place[i]}`}>
              <blockquote className="font-display text-[1.6rem] leading-[1.22] font-medium tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]">
                {`„${t.text}“`.split(' ').map((w, j) => (
                  <span key={j}>{w} </span>
                ))}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span aria-hidden="true" className="h-8 w-2.5 -skew-x-12 bg-accent" />
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-muted">
                    {t.service}, {t.place}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
