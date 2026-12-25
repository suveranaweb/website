import { useRef } from 'react'
import { gsap, MOTION, SCENE, useMotion, whileVisible } from '../motion.js'
import { Desserts, DiningRoom, Garden, Oven } from './scenes.jsx'

const rooms = [
  { Art: DiningRoom, title: 'Jedilnica', note: '60 sedežev in ločen prostor za praznovanja' },
  { Art: Oven, title: 'Krušna peč', note: 'Kurimo z bukovimi drvmi' },
  { Art: Desserts, title: 'Domače sladice', note: 'Gibanica, štruklji in zavitek izpod domačih rok' },
  { Art: Garden, title: 'Letni vrt', note: '40 sedežev v senci, odprt od maja do septembra' },
]

function Walk() {
  const root = useRef(null)

  // Prizori živijo tudi, ko stran miruje
  useMotion(root, (q) => {
    const st = () => whileVisible(root.current)
    const loop = { yoyo: true, repeat: -1, ease: 'sine.inOut' }
    gsap.fromTo(q('[data-swing]'), { rotation: -2.5 }, { rotation: 2.5, svgOrigin: '326 -60', duration: 2.8, ...loop, scrollTrigger: st() })
    q('[data-flame]').forEach((el, i) =>
      gsap.fromTo(el, { scaleY: 0.88, skewX: -4 }, { scaleY: 1.08, skewX: 4, transformOrigin: '50% 100%', duration: 0.38 + i * 0.12, ...loop, scrollTrigger: st() }),
    )
    gsap.fromTo(q('[data-bulb]'), { opacity: 0.55 }, { opacity: 1, duration: 1.1, ...loop, stagger: { each: 0.25, yoyo: true, repeat: -1 }, scrollTrigger: st() })
    gsap.fromTo(q('[data-sugar]'), { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6, ease: 'none', stagger: { each: 0.14, repeat: -1 }, scrollTrigger: st() })
  }, { query: MOTION })

  // Navpično drsenje nas pelje od jedilnice do vrta
  useMotion(root, (q) => {
    const stage = q('[data-stage]')[0]
    const track = q('[data-track]')[0]
    const walk = gsap.to(track, {
      x: () => stage.clientWidth - track.scrollWidth, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
    })
    q('[data-room]').forEach((room) => {
      gsap.fromTo(room.querySelector('[data-art]'), { xPercent: -10 }, {
        xPercent: 0, ease: 'none',
        scrollTrigger: { trigger: room, containerAnimation: walk, start: 'left right', end: 'right left', scrub: true },
      })
    })
  }, { query: SCENE })

  return (
    <div ref={root} className="relative tall:h-[380svh]">
      <div data-stage className="overflow-x-auto tall:sticky tall:top-0 tall:h-svh tall:overflow-hidden">
        <ul data-track className="flex w-max gap-4 px-5 pb-6 sm:px-8 tall:h-full tall:gap-[5vw] tall:pt-[6.5rem] tall:pb-22 md:tall:pb-8">
          {rooms.map(({ Art, title, note }) => (
            <li key={title} data-room className="flex w-[82vw] shrink-0 flex-col lg:w-[68vw]">
              <div className="h-80 overflow-hidden lg:h-[28rem] tall:h-auto tall:min-h-0 tall:flex-1">
                <div data-art className="h-full w-[111%]"><Art /></div>
              </div>
              <div className="mt-4 flex min-h-26 flex-wrap content-start items-baseline sm:min-h-0 justify-between gap-x-8 gap-y-1">
                <h3 className="text-4xl leading-tight font-medium tracking-[-0.02em] sm:text-5xl lg:text-7xl">{title}</h3>
                <p className="text-muted lg:text-lg">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="galerija" className="pt-24 pb-20 lg:pt-32">
      <div className="wrap pb-12 lg:pb-16">
        <h2 data-lines className="section-title max-w-[11em]">Za isto mizo že tretjo generacijo</h2>
        <div data-reveal className="mt-10 grid gap-x-16 gap-y-5 text-lg leading-relaxed text-muted lg:ml-auto lg:w-[72%] lg:grid-cols-2">
          <p>
            Babica Ivanka je prve goste postregla pod hrastom, ki še danes dela senco našemu vrtu. Njeni recepti za obaro, štruklje in gibanico so ostali, kuhinjo pa zdaj vodi vnuk Marko.
          </p>
          <p>
            Krompir, jajca in meso dobimo od kmetov iz okolice, zelišča naberemo za hišo. Kadar česa ni v sezoni, tega preprosto ne kuhamo.
          </p>
        </div>
      </div>
      <Walk />
      <aside className="wrap mt-10">
        <p className="border-y border-ink/20 py-7 text-lg leading-relaxed">
          <strong className="font-semibold">Imate apartma ali turistično kmetijo?</strong> To predlogo prilagodimo tudi za neposredne rezervacije sob brez provizije Bookinga.
        </p>
      </aside>
    </section>
  )
}
