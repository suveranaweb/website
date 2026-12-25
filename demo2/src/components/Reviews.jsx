import { reviews } from '../data.js'

const place = ['', 'lg:ml-auto', 'lg:ml-[12%]']

export default function Reviews() {
  return (
    <section aria-labelledby="mnenja-naslov" className="py-24 sm:py-36">
      <div className="wrap">
        <h2 id="mnenja-naslov" className="text-2xl text-accent-deep sm:text-3xl">Mnenja strank</h2>
        <ul className="mt-12 space-y-20 sm:mt-16 sm:space-y-32">
          {reviews.map((r, i) => (
            <li key={r.name} className={`max-w-3xl ${place[i]}`}>
              <figure>
                <blockquote data-ink className="font-display text-[1.75rem] leading-[1.35] sm:text-[2.625rem] sm:leading-[1.3]">„{r.text}“</blockquote>
                <figcaption data-reveal className="mt-6">
                  <span className="font-medium">{r.name}</span>
                  <span className="text-muted">, {r.service}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
