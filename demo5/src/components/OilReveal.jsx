import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import surov from '../assets/lesSurov.webp'
import oljen from '../assets/lesOljen.webp'

// Isti kos hrasta, surov in naoljen. Med drsenjem olje potuje čez ploščo.
export default function OilReveal() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          root.current,
          { '--olje': '4%' },
          {
            '--olje': '100%',
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top 65%', end: 'top 15%', scrub: 0.5 },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative size-full [--olje:50%]">
      <img src={surov} alt="Hrastova plošča, ki z oljem dobi toplejši in globlji ton" width="1200" height="900" loading="lazy" className="size-full object-cover" />
      <img src={oljen} alt="" width="1200" height="900" loading="lazy" className="absolute inset-0 size-full object-cover [clip-path:inset(0_calc(100%-var(--olje))_0_0)]" />
      <span aria-hidden="true" className="absolute inset-y-0 left-(--olje) w-0.5 bg-stone" />
    </div>
  )
}
