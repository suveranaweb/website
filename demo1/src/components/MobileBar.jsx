import { Phone, Send } from 'lucide-react'
import { company } from '../data/site.js'

export default function MobileBar() {
  return (
    <div className="mobile-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-[2fr_3fr] gap-2 border-t border-white/15 bg-ink p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={company.phoneHref} className="btn btn-outline px-2 text-[0.95rem]">
        <Phone size={18} aria-hidden="true" />
        Pokliči
      </a>
      <a href="#povprasevanje" className="btn btn-accent px-2 text-[0.95rem]">
        <Send size={18} aria-hidden="true" />
        Pošlji povpraševanje
      </a>
    </div>
  )
}
