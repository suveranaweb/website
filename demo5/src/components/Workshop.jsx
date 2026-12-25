import { ArrowRight } from 'lucide-react'
import { WOODS } from '../data.js'
import OilReveal from './OilReveal.jsx'
import delavnica from '../assets/delavnica.webp'

export default function Workshop() {
  return (
    <>
      <section id="materiali" className="pt-20 md:pt-28">
        <div className="wrap">
          <h2 data-split className="heading max-w-3xl">
            Les, ki ga poznamo, in obdelava, ki ga ne skrije
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {WOODS.map((w) => (
              <li key={w.title} data-reveal className="overflow-hidden rounded-[3px] bg-white">
                <div data-wipe className="aspect-[16/10] overflow-hidden">
                  {w.image ? (
                    <img
                      src={w.image}
                      alt={w.alt}
                      width="1200"
                      height="900"
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  ) : (
                    <OilReveal />
                  )}
                </div>
                <div className="p-6 lg:p-7">
                  <h3 className="text-xl font-bold tracking-[-0.015em]">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="delavnica" className="py-20 md:py-28">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div data-wipe className="overflow-hidden rounded-[3px]">
            <div className="overflow-hidden">
              <img
                data-drift
                src={delavnica}
                alt="Delovna miza z obličem, ob steni prislonjene hrastove in orehove deske"
                width="1600"
                height="1200"
                loading="lazy"
                className="w-full"
              />
            </div>
          </div>
          <div>
            <h2 data-split className="heading">
              O delavnici
            </h2>
            <p data-reveal className="mt-6 text-lg leading-relaxed">
              Sem Luka Hrastnik, mizar iz Velenja. V delavnici na Industrijski cesti vsak kos spremljam od izbire desk
              do zadnjega nanosa olja, zato se o svoji mizi vedno pogovarjate s tistim, ki jo dejansko izdeluje.
            </p>
            <p data-reveal className="mt-4 leading-relaxed text-muted">
              Raje naredimo manj kosov in te dobro. Če vaša zamisel v lesu ne bo delovala, vam to povemo, še preden
              začnemo žagati.
            </p>
            <div data-reveal className="mt-8 border-t border-line pt-6">
              <h3 className="text-lg font-bold tracking-[-0.015em]">Sodelujemo tudi z arhitekti in gostinci</h3>
              <p className="mt-2 leading-relaxed text-muted">
                Izdelujemo po načrtih, pripravimo vzorce lesa in uskladimo roke z drugimi izvajalci na objektu.
              </p>
              <a
                href="#povprasevanje"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-oak-deep decoration-2 underline-offset-4 hover:underline"
              >
                Predstavite nam projekt
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
