import { ArrowDown } from 'lucide-react'

const HEADLINE = ['Spletne', 'strani, ki', 'prodajajo.']

export default function Hero() {
  return (
    <section data-hero className="relative flex min-h-svh flex-col overflow-hidden">
      <div
        data-sphere-clip
        className="relative flex flex-1 items-start px-5 pt-24 pb-10 lg:items-center lg:px-10 lg:py-8"
      >
        {/* Field.jsx draws the sphere into this box: right of the headline on
            large screens, just below it on small ones. */}
        <div className="relative w-full lg:static">
          <div
            data-sphere
            aria-hidden="true"
            className="pointer-events-none absolute top-[104%] left-[16%] aspect-square w-[104vw] lg:top-1/2 lg:right-[-5vw] lg:left-auto lg:w-[min(58vw,104svh)] lg:-translate-y-1/2"
          />
          <h1 data-hero-title className="hero-title relative font-display font-bold">
            <span className="sr-only">{HEADLINE.join(' ')}</span>
            {/* Lines rise in on load, characters roll out on scroll: see App.jsx. */}
            {HEADLINE.map((line) => (
              <span key={line} aria-hidden="true" className="line-mask">
                <span data-line className="block whitespace-pre">
                  {[...line].map((char, i) => (
                    <span key={i} data-hero-char className={`inline-block ${char === '.' ? 'text-accent-text' : ''}`}>
                      {char}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
        </div>
      </div>

      <div data-hero-actions className="absolute inset-x-5 bottom-6 flex items-center gap-3 lg:inset-x-10 lg:bottom-9">
        <a data-hero-foot href="#primeri" className="btn btn-primary">
          Poglejte dizajne
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
        <a data-hero-foot href="#cene" className="btn btn-ghost bg-ink/70">
          Cena
        </a>
        <div data-hero-foot className="ml-auto lg:ml-5">
          <a
            href="#kako-deluje"
            aria-label="Pomaknite se navzdol"
            className="flex items-center gap-4 px-2 text-sm text-muted transition-colors hover:text-paper"
          >
            <span aria-hidden="true" className="relative block h-12 w-0.5 overflow-hidden bg-[#3a3a3a]">
              <span data-scroll-dash className="absolute inset-x-0 top-0 block h-1/2 bg-accent-text" />
            </span>
            <span className="hidden lg:inline">Pomaknite se</span>
          </a>
        </div>
      </div>
    </section>
  )
}
