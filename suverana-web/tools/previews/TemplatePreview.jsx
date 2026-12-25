import HalftoneShape from './HalftoneShape.jsx'

/*
 * Stand-ins for the five templates, drawn in code until real screenshots exist. Sizes use cqw, so each one scales with its card.
 */

function Bar({ name, items, className = '' }) {
  return (
    <div className={`flex items-center justify-between px-[4cqw] py-[2.4cqw] text-[1.7cqw] ${className}`}>
      <span className="font-display text-[2.3cqw] font-bold">{name}</span>
      <span className="flex gap-[2.6cqw]">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </span>
    </div>
  )
}

function Trades() {
  return (
    <div className="flex h-full flex-col bg-[#ffc91f] text-ink">
      <Bar name="MOJSTER" items={['Storitve', 'Reference', 'Kontakt']} className="border-b border-ink/20" />
      <div className="relative flex-1 px-[4cqw] pt-[5cqw]">
        <p className="font-display text-[9.4cqw] leading-[0.92] font-bold tracking-[-0.05em]">
          POPRAVIMO
          <br />
          ŠE DANES.
        </p>
        <span className="mt-[3cqw] inline-block bg-ink px-[2.6cqw] py-[1.4cqw] text-[1.9cqw] font-semibold text-paper">
          Pokličite nas
        </span>
        <HalftoneShape shape="nut" className="absolute right-[3cqw] bottom-[-5cqw] w-[37cqw]" />
      </div>
      <div className="relative grid grid-cols-3 bg-ink text-[2cqw] font-medium text-paper">
        {['Vodovod', 'Elektrika', 'Gradnja'].map((s) => (
          <span key={s} className="border-r border-white/20 px-[4cqw] py-[2.6cqw] last:border-r-0">
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

function Beauty() {
  return (
    <div className="grid h-full grid-cols-2 bg-[#e9b7bd] font-serif text-[#4a1020]">
      <div className="flex flex-col justify-between p-[5cqw]">
        <span className="text-[2.6cqw] tracking-[0.02em]">Salon</span>
        <div>
          <p className="text-[10.5cqw] leading-[0.95] tracking-[-0.03em]">Čas zase.</p>
          <p className="mt-[2.4cqw] font-sans text-[1.9cqw]">Nega, frizura, masaža</p>
        </div>
        <span className="self-start rounded-full border border-current px-[3cqw] py-[1.2cqw] font-sans text-[1.8cqw]">
          Rezervirajte termin
        </span>
      </div>
      <div className="flex items-end justify-center">
        <div className="flex h-[90%] w-[78%] items-center justify-center rounded-t-full bg-[#4a1020] text-[#ffd9dc]">
          <HalftoneShape shape="flower" className="w-[84%]" />
        </div>
      </div>
    </div>
  )
}

function Hospitality() {
  const menu = [
    ['Juha dneva', '4'],
    ['Pizza margerita', '9'],
    ['Domači njoki', '12'],
    ['Skutni štruklji', '6'],
  ]
  return (
    <div className="relative h-full overflow-hidden bg-[#b3201c] text-[#fff1dc]">
      <HalftoneShape shape="pizza" className="absolute top-[4cqw] left-[-13cqw] w-[58cqw]" />
      <div className="absolute inset-y-0 right-0 flex w-[46cqw] flex-col justify-center pr-[5cqw]">
        <p className="font-serif text-[6.6cqw] leading-none tracking-[-0.03em]">Danes kuhamo</p>
        <ul className="mt-[4cqw] text-[2.2cqw]">
          {menu.map(([dish, price]) => (
            <li key={dish} className="flex justify-between border-t border-white/25 py-[1.5cqw]">
              <span>{dish}</span>
              <span>{price} €</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Shop() {
  return (
    <div className="flex h-full flex-col bg-[#eef0ff] text-[#1722c9]">
      <Bar name="Butik" items={['Novo', 'Izdelki', 'Košarica']} />
      <div className="grid flex-1 grid-cols-[1.5fr_1fr] gap-[1.4cqw] px-[4cqw] pb-[4cqw]">
        <div className="relative flex items-center justify-center overflow-hidden bg-[#c5ccff]">
          <HalftoneShape shape="bag" className="mb-[6cqw] h-[36cqw]" />
          <p className="absolute bottom-[2cqw] left-[2.4cqw] font-display text-[4.4cqw] leading-none font-bold tracking-[-0.04em]">
            Nova kolekcija
          </p>
        </div>
        <div className="grid grid-rows-2 gap-[1.4cqw]">
          <div className="flex items-center justify-center bg-[#1722c9]">
            <span className="size-[13cqw] rounded-full border-[2.4cqw] border-[#eef0ff]" />
          </div>
          <div className="flex items-end bg-[#d8ff5c] p-[2cqw] text-[2cqw] font-medium">Odprto do 19. ure</div>
        </div>
      </div>
    </div>
  )
}

function Professional() {
  return (
    <div className="flex h-full flex-col bg-[#0d3b2e] text-[#d9f5e4]">
      <Bar name="Pisarna" items={['O nas', 'Področja', 'Kontakt']} className="border-b border-white/20" />
      <div className="grid flex-1 grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-between border-r border-white/20 p-[4cqw]">
          <p className="font-serif text-[6.8cqw] leading-[1.02] tracking-[-0.03em]">Številke, ki se izidejo.</p>
          <span className="self-start border-b border-current pb-[0.5cqw] text-[2cqw]">Dogovorite se za posvet</span>
        </div>
        <div className="flex items-end justify-center">
          <HalftoneShape shape="columns" className="w-[88%]" />
        </div>
      </div>
    </div>
  )
}

const PREVIEWS = { '01': Trades, '02': Beauty, '03': Hospitality, '04': Shop, '05': Professional }

export default function TemplatePreview({ id }) {
  const Preview = PREVIEWS[id]
  return (
    <div aria-hidden="true" className="@container aspect-16/10 overflow-hidden select-none">
      <Preview />
    </div>
  )
}
