import { LEAF } from './Leaf.jsx'

// Ponovljiv naključni niz, da je krošnja ob vsakem nalaganju enaka.
let seed = 7
const rnd = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

const CROWN = [
  [560, 230, 340, 180],
  [290, 330, 190, 110],
  [820, 320, 180, 115],
  [560, 350, 290, 100],
]
// Velika sredinska krošnja dobi več listov kot stranske veje.
const PICK = [0, 0, 0, 0, 1, 2, 3]
// Spodnje liste od spodaj ogrejejo luči, zgornji ostanejo v mraku.
const TONES = ['#2b3428', '#323d2d', '#3b4833', '#4b5638', '#6b6338', '#8f6a38']

const leaves = Array.from({ length: 430 }, (_, i) => {
  const [cx, cy, rx, ry] = CROWN[PICK[i % PICK.length]]
  const a = rnd() * Math.PI * 2
  const r = Math.sqrt(rnd()) * 1.04
  const x = cx + Math.cos(a) * r * rx
  const y = cy + Math.sin(a) * r * ry
  const warmth = Math.min(1, Math.max(0, (y - 130) / 340))
  return {
    x: x.toFixed(0),
    y: y.toFixed(0),
    r: (rnd() * 360).toFixed(0),
    s: (1.1 + rnd() * 0.75).toFixed(2),
    fill: TONES[Math.min(5, Math.max(0, Math.round(warmth * 4.4 + rnd() * 1.6 - 0.8)))],
  }
}).sort((a, b) => a.y - b.y)

const stars = Array.from({ length: 46 }, () => [(-590 + rnd() * 1580).toFixed(0), (rnd() * 520).toFixed(0), (0.8 + rnd() * 1.5).toFixed(1)])

export const LAMPS = [[300, 548], [430, 512], [690, 520], [820, 552]]
const FALLING = [[180, 1.1, '#8f6a38'], [350, 0.8, '#6b6338'], [480, 1, '#c86d3b'], [640, 0.75, '#8f6a38'], [770, 1.15, '#a8602f'], [900, 0.85, '#6b6338']]

/** Točka na prtu, proti kateri se zapelje kamera (v koordinatah viewBoxa). */
export const FOCUS = { x: 560, y: 700 }
export const VIEW = { x: -600, y: 0, w: 1600, h: 900 }

/**
 * Vsaka plast je svoj SVG, da se ob vožnji kamere povečuje s svojo hitrostjo.
 * `soft` plasti se narišejo enkrat in jih nato povečuje grafična kartica: teče gladko, rahla mehkoba pa deluje kot globinska ostrina.
 */
function Layer({ zoom, soft, children }) {
  return (
    <div data-layer data-zoom={zoom} className={`absolute inset-0 origin-top-left ${soft ? 'will-change-transform' : ''}`}>
      <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} preserveAspectRatio="xMaxYMax slice" className="size-full overflow-visible">
        {children}
      </svg>
    </div>
  )
}

function Lamp({ x, y }) {
  return (
    <g data-lamp data-x={x}>
      <path d={`M${x} 380V${y - 34}`} stroke="#0f100e" strokeWidth="2.5" />
      <circle data-glow cx={x} cy={y} r="135" fill="url(#lamp-glow)" />
      <path d={`M${x - 9} ${y - 34}h18l4 10h-26z`} fill="#0f100e" />
      <rect x={x - 13} y={y - 24} width="26" height="40" rx="5" fill="#59452f" />
      <g data-light>
        <rect x={x - 13} y={y - 24} width="26" height="40" rx="5" fill="#f3b56b" />
        <rect x={x - 5} y={y - 10} width="10" height="22" rx="5" fill="#fff1cf" />
      </g>
      <path d={`M${x - 13} ${y - 24}v40M${x + 13} ${y - 24}v40M${x - 16} ${y + 17}h32`} stroke="#0f100e" strokeWidth="3.5" fill="none" />
    </g>
  )
}

function Glass({ x, wine }) {
  return (
    <g transform={`translate(${x} 676)`}>
      <path d="M-9-40h18l-2 17c-1 6-13 6-14 0z" fill="#e9e2cf" opacity=".4" />
      <path d="M-8-32h16l-1 9c-1 6-13 6-14 0z" fill={wine} />
      <path d="M0-18V0M-7 0H7" stroke="#e9e2cf" strokeWidth="2" opacity=".75" />
    </g>
  )
}

export default function OakScene() {
  return (
    <>
      <Layer zoom="1.7" soft>
        <defs>
          <radialGradient id="lamp-glow">
            <stop offset="0" stopColor="#f0a45c" stopOpacity=".55" />
            <stop offset=".4" stopColor="#d97f40" stopOpacity=".2" />
            <stop offset="1" stopColor="#c86d3b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset=".25" stopColor="#1c1e1b" />
            <stop offset=".62" stopColor="#6b452b" />
            <stop offset=".72" stopColor="#a85a30" />
          </linearGradient>
        </defs>
        <rect x="-600" width="1600" height="900" fill="url(#dusk)" />
                <g fill="#f9f1dd" opacity=".7">
          {stars.map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} />)}
        </g>
        <path d="M-600 600C-470 520-360 590-240 560S-60 640 0 610C120 540 220 560 330 600S560 520 700 570 900 540 1000 580V1000H-600Z" fill="#35302a" />
        <path d="M-600 660C-450 640-300 690-150 670S-60 700 0 670C150 610 260 640 400 650S760 610 1000 650V1000H-600Z" fill="#282a22" />
        {/* Gostilna */}
        <path d="M812 584H1010V740H812Z" fill="#57493a" />
        <path d="M788 592L842 496H1010V592Z" fill="#31241c" />
        <path d="M812 592h198v9H812z" fill="#1c1712" />
        <path d="M948 470h26v40h-26z" fill="#31241c" />
        {[836, 892, 948].map((x) => (
          <g key={x}>
            <rect x={x} y="620" width="34" height="46" fill="#f1ae62" />
            <path d={`M${x + 17} 620v46M${x} 641h34`} stroke="#57391f" strokeWidth="3" />
            <path d={`M${x - 3} 670h40v7h-40z`} fill="#8a4a28" />
          </g>
        ))}
      </Layer>

      <Layer zoom="3.4" soft>
        <defs>
          <linearGradient id="bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6d4a2f" />
            <stop offset=".35" stopColor="#4a3524" />
            <stop offset=".75" stopColor="#3b2b1f" />
            <stop offset="1" stopColor="#654429" />
          </linearGradient>
        </defs>
        <path d="M-600 730C-400 700-200 736 0 716C260 694 700 696 1000 712V1100H-600Z" fill="#20231d" />
        <ellipse data-glow cx="560" cy="775" rx="560" ry="90" fill="url(#lamp-glow)" />
        <path
          d="M470 742C512 722 520 650 516 570C512 510 470 462 372 408L388 394C462 424 508 448 530 470C536 420 530 380 512 330L540 322C558 370 566 400 572 440C596 400 640 360 700 332L712 350C650 392 618 440 612 500C608 590 614 706 664 744C620 734 596 740 570 752C540 738 510 736 470 742Z"
          fill="url(#bark)"
        />
        <path d="M540 700C552 640 546 570 540 520M580 712C574 640 582 560 588 500M560 640C562 600 560 560 558 530" stroke="#2a1e15" strokeWidth="4" fill="none" strokeLinecap="round" />
      </Layer>

      <Layer zoom="4.6" soft>
        <defs><path id="oak-leaf" d={LEAF} /></defs>
        {CROWN.map(([cx, cy, rx, ry]) => (
          <ellipse key={cx + cy} cx={cx} cy={cy} rx={rx * 0.95} ry={ry * 0.93} fill="#262e23" />
        ))}
        {leaves.map((l, i) => (
          <use key={i} href="#oak-leaf" fill={l.fill} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`} />
        ))}
      </Layer>

      <Layer zoom="5.4" soft>
        {LAMPS.map(([x, y]) => <Lamp key={x} x={x} y={y} />)}
        {FALLING.map(([x, s, fill]) => (
          <g key={x} data-fall opacity="0"><path d={LEAF} transform={`translate(${x} 400) scale(${s})`} fill={fill} /></g>
        ))}
      </Layer>

      <Layer zoom="7.5">
        {/* Miza s klopjo */}
        <path d="M300 690L276 832M820 690L844 832M330 690L350 832M790 690L770 832" stroke="#3a2618" strokeWidth="15" strokeLinecap="round" />
        <path d="M312 770H808" stroke="#3a2618" strokeWidth="10" />
        <rect x="236" y="674" width="648" height="22" rx="4" fill="#b9733f" />
        <rect x="236" y="674" width="648" height="6" rx="3" fill="#dd9a5f" />
        <path d="M446 674H674V738C640 746 610 732 560 740S480 746 446 736Z" fill="#f9f7f2" />
        <path d="M446 724C480 734 520 728 560 728S640 720 674 726" stroke="#c86d3b" strokeWidth="4" fill="none" />
        <rect x="200" y="782" width="720" height="17" rx="4" fill="#8a5330" />
        <path d="M250 798V868M870 798V868" stroke="#3a2618" strokeWidth="15" strokeLinecap="round" />
        {/* Pogrinjek */}
        <Glass x="356" wine="#8e2f2a" />
        <Glass x="396" wine="#8e2f2a" />
        <Glass x="752" wine="#e3bd6a" />
        <g stroke="#f9f1dd" strokeWidth="5" strokeLinecap="round" fill="none">
          {[[524, 0], [560, 1], [596, 2]].map(([x]) => (
            <path key={x} data-steam opacity=".25" d={`M${x} 640c-10-14 10-22 0-38s8-20 0-34`} />
          ))}
        </g>
        <ellipse cx="560" cy="668" rx="88" ry="9" fill="#5d3a23" />
        <path d="M486 663C496 640 624 640 634 663C620 671 500 671 486 663Z" fill="#d8954e" />
        <path d="M498 658C520 646 600 646 622 658C600 664 520 664 498 658Z" fill="#a83c25" />
        <circle cx="530" cy="655" r="5" fill="#f4e6c4" /><circle cx="560" cy="653" r="6" fill="#f4e6c4" /><circle cx="592" cy="656" r="5" fill="#f4e6c4" />
        <path d="M542 658l9-5M574 658l10-4" stroke="#4e6a35" strokeWidth="5" strokeLinecap="round" />
        <path d="M690 676C680 660 684 640 694 630L692 612H720L718 630C730 640 732 660 722 676Z" fill="#7b8a6b" />
        <path d="M720 622c20-2 20 30 6 32" stroke="#7b8a6b" strokeWidth="6" fill="none" />
        <path d="M272 674h48c0-26-48-26-48 0z" fill="#c88a4c" />
        <path d="M284 660l8 8M296 656l8 9" stroke="#8a5528" strokeWidth="3" strokeLinecap="round" />
        <path d="M788 670h58l-5 5h-48z" fill="#efe6d2" />
      </Layer>
    </>
  )
}
