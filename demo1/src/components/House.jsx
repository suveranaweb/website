// Prerez hiše za sekcijo Storitve. Narisan je v končnem stanju (vse dela, luči gorijo);
// Services.jsx ga med pomikanjem "sestavi" prek data-h atributov.
const WATER = '#5fb4e5'
const HEAT = '#f56e0f'
const POWER = '#ffd978'
const WALL = '#eceae4'

const Pipe = ({ d, color, k, w = 8 }) => (
  <g fill="none" strokeLinejoin="round">
    <path d={d} stroke="#0c0e0f" strokeWidth={w + 5} opacity=".55" />
    <path d={d} stroke="#6b7278" strokeWidth={w} />
    <path data-h={k} d={d} stroke={color} strokeWidth={w} pathLength="1" strokeDasharray="1 2" />
  </g>
)

const Radiator = ({ x, y }) => (
  <g>
    <rect x={x} y={y} width="66" height="48" rx="5" fill="#d9dcdc" />
    <rect data-h="rad" x={x} y={y} width="66" height="48" rx="5" fill={HEAT} />
    <path d={`M${x + 13} ${y + 7}v34M${x + 26} ${y + 7}v34M${x + 39} ${y + 7}v34M${x + 52} ${y + 7}v34`} stroke="#111315" strokeOpacity=".3" strokeWidth="4" />
    <path data-h="wave" d={`M${x + 16} ${y - 8}q-7-8 0-16t0-16M${x + 34} ${y - 8}q-7-8 0-16t0-16M${x + 52} ${y - 8}q-7-8 0-16t0-16`} fill="none" stroke={HEAT} strokeWidth="4" strokeLinecap="round" />
  </g>
)

const Lamp = ({ x, y }) => (
  <g>
    <circle data-h="glow" cx={x} cy={y + 14} r="58" fill={POWER} opacity=".28" />
    <path d={`M${x - 17} ${y + 12}q17-26 34 0Z`} fill="#30353a" />
    <circle data-h="glow" cx={x} cy={y + 14} r="8" fill="#fff3cf" />
  </g>
)

const Window = ({ x, y }) => (
  <g>
    <rect x={x} y={y} width="62" height="62" fill="#1c2c3c" stroke="#fff" strokeWidth="6" />
    <path d={`M${x + 31} ${y}v62`} stroke="#fff" strokeWidth="4" />
  </g>
)

export default function House() {
  return (
    <svg viewBox="0 0 1000 900" className="size-full overflow-visible" role="img" aria-label="Prerez hiše z vodovodno, ogrevalno in električno napeljavo ter kombijem Kovač pred hišo">
      <defs>
        <pattern id="h-ploscice" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#9d8c6c" />
          <rect width="20.500" height="20.500" fill="#c4b48f" />
        </pattern>
        <clipPath id="h-kopalnica">
          <rect data-h="wipe" x="225" y="300" width="270" height="200" />
        </clipPath>
        <clipPath id="h-klet">
          <rect x="225" y="705" width="550" height="145" />
        </clipPath>
      </defs>

      <g data-h="cam">
        {/* teren */}
        <path d="M-2000 700H3000V2600H-2000Z" fill="#25211d" />
        <path d="M-2000 700H3000" stroke="#4a5443" strokeWidth="10" />
        <g fill="#312c27">
          <ellipse cx="90" cy="860" rx="34" ry="12" />
          <ellipse cx="880" cy="800" rx="28" ry="10" />
          <ellipse cx="960" cy="880" rx="40" ry="13" />
          <ellipse cx="420" cy="930" rx="46" ry="14" />
        </g>

        {/* streha */}
        <path d="M612 172V84h54v124" fill="#3a3f44" stroke={WALL} strokeWidth="8" />
        <path d="M220 300 500 96 780 300Z" fill="#2a2f33" />
        <path d="M340 300l90-66h140l90 66" fill="none" stroke="#40464b" strokeWidth="8" />

        {/* kopalnica, stara */}
        <rect x="220" y="300" width="280" height="200" fill="#d3c9ad" />
        <rect x="220" y="368" width="280" height="132" fill="url(#h-ploscice)" />
        <path d="M284 432h130v14q-4 46-30 46h-70q-26 0-30-46Z" fill="#e9dfc4" />
        <rect x="278" y="426" width="142" height="11" rx="5" fill="#f2ebd6" />
        <path d="M372 440q5 26-3 50" stroke="#a5814e" strokeWidth="5" fill="none" />
        <path d="M424 436h56q-4 24-22 24h-12q-18 0-22-24Z" fill="#e2d8bd" />
        <rect x="430" y="372" width="44" height="42" fill="#a9b3ac" stroke="#6b4d33" strokeWidth="6" />

        {/* kopalnica, nova */}
        <g clipPath="url(#h-kopalnica)">
          <rect x="220" y="300" width="280" height="200" fill="#e8e6e0" />
          <rect x="220" y="300" width="188" height="200" fill="#3f464a" />
          <path d="M220 366h188M220 432h188M314 300v200" stroke="#2f3539" strokeWidth="2" />
          <rect x="350" y="380" width="40" height="22" fill="#23282b" />
          <path d="M350 382h40" stroke={POWER} strokeWidth="3" />
          <rect x="358" y="389" width="7" height="13" fill={HEAT} />
          <rect x="370" y="386" width="7" height="16" fill="#e8e6e0" />
          <path d="M290 493h84" stroke="#aab0b2" strokeWidth="4" />
          <rect x="398" y="318" width="14" height="180" fill="#cfe3e8" opacity=".55" />
          <path d="M412 318v180" stroke="#111315" strokeWidth="4" />
          <circle cx="456" cy="384" r="29" fill="#fff0d2" />
          <circle cx="456" cy="384" r="24" fill="#bfd0d3" />
          <path d="M443 394l20-24" stroke="#eef5f5" strokeWidth="4" strokeLinecap="round" />
          <rect x="422" y="438" width="70" height="7" fill="#fff" />
          <rect x="425" y="445" width="64" height="28" fill="#a5774c" />
          <path d="M440 438q0-10 6-10h22q6 0 6 10Z" fill="#fff" />
        </g>

        {/* spalnica */}
        <rect x="500" y="300" width="280" height="200" fill="#b9c4c1" />
        <Window x={696} y={342} />
        <path d="M526 416v82M526 452h140v46" stroke="#6b4d33" strokeWidth="9" fill="none" />
        <rect x="532" y="446" width="132" height="34" rx="8" fill="#f1efe9" />
        <path d="M580 442h78q8 0 8 10v28h-86Z" fill="#46627a" />
        <rect x="536" y="430" width="38" height="20" rx="8" fill="#fff" />

        {/* kuhinja */}
        <rect x="220" y="500" width="280" height="200" fill="#dccfae" />
        <rect x="286" y="572" width="54" height="124" rx="5" fill="#f4f4f1" />
        <path d="M286 614h54M296 590v14M296 626v22" stroke="#a9aeb0" strokeWidth="4" />
        <rect x="352" y="634" width="142" height="62" fill="#4b6358" />
        <path d="M400 634v62M447 634v62" stroke="#384a42" strokeWidth="3" />
        <rect x="346" y="626" width="150" height="10" fill="#f4f4f1" />
        <rect x="420" y="536" width="74" height="44" fill="#4b6358" />
        <path d="M388 626v-26q0-11 10-11t10 11v5" stroke="#4d5458" strokeWidth="6" fill="none" />

        {/* dnevna soba */}
        <rect x="500" y="500" width="280" height="200" fill="#cf9f78" />
        <Window x={696} y={534} />
        <path d="M530 632q0-14 14-14h112q14 0 14 14v56H530Z" fill="#2f4152" />
        <rect x="518" y="646" width="24" height="46" rx="9" fill="#3b5165" />
        <rect x="658" y="646" width="24" height="46" rx="9" fill="#3b5165" />
        <rect x="542" y="654" width="116" height="24" rx="6" fill="#48627a" />
        <rect x="560" y="562" width="60" height="38" fill="#f1efe9" stroke="#6b4d33" strokeWidth="5" />

        {/* klet */}
        <rect x="220" y="700" width="560" height="155" fill="#8b8f8d" />
        <path d="M220 750h560M220 802h560M320 700v50M440 750v52M600 700v50M720 750v52M360 802v50" stroke="#7a7e7c" strokeWidth="3" />
        <rect x="330" y="782" width="66" height="68" rx="5" fill="#f4f4f1" />
        <circle cx="363" cy="820" r="20" fill="#30353a" />
        <circle cx="363" cy="820" r="12" fill="#7f99a8" />

        {/* tema po prostorih */}
        {[
          [220, 300, 280, 200],
          [500, 300, 280, 200],
          [220, 500, 280, 200],
          [500, 500, 280, 200],
          [220, 700, 560, 155],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}${y}`} data-h="dark" x={x} y={y} width={w} height={h} fill="#0f1417" opacity="0" />
        ))}

        <path d="M220 300H780V852H220ZM500 300V700M220 500H780M220 700H780" fill="none" stroke={WALL} strokeWidth="11" />
        <path d="M172 334 500 92 828 334" fill="none" stroke={WALL} strokeWidth="16" strokeLinejoin="round" />

        {/* ogrevanje */}
        <Pipe k="heat" color={HEAT} d="M840 676H806V806H690" />
        <Pipe k="heat" color={HEAT} d="M690 752H767V462H756" />
        <Pipe k="heat" color={HEAT} d="M767 662H756" />
        <Radiator x={694} y={438} />
        <Radiator x={694} y={638} />
        <rect x="620" y="722" width="72" height="126" rx="16" fill="#f7f7f5" />
        <rect data-h="tank" x="630" y="734" width="52" height="104" rx="10" fill={HEAT} />
        <circle cx="656" cy="766" r="12" fill="#111315" />
        <rect x="838" y="612" width="104" height="86" rx="7" fill="#e4e7e7" />
        <circle cx="884" cy="655" r="34" fill="#23282b" />
        <g data-h="fan" fill="#aeb6ba">
          {[0, 120, 240].map((a) => (
            <path key={a} d="M884 655q-15-16-3-31 16 8 3 31Z" transform={`rotate(${a} 884 655)`} />
          ))}
          <circle cx="884" cy="655" r="5" />
        </g>
        <path d="M928 628v54" stroke="#a9aeb0" strokeWidth="5" />

        {/* elektrika */}
        <Pipe k="power" w={5} color={POWER} d="M553 740V716H512V316H630V330" />
        <Pipe k="power" w={5} color={POWER} d="M512 316H440V326" />
        <Pipe k="power" w={5} color={POWER} d="M512 516H600V526" />
        <Pipe k="power" w={5} color={POWER} d="M512 516H314V526" />
        <Pipe k="power" w={5} color={POWER} d="M512 716H456V724" />
        <rect x="528" y="738" width="50" height="66" rx="4" fill="#f7f7f5" />
        <path d="M555 750l-11 20h12l-6 18 15-23h-12l7-15Z" fill="#111315" />
        <Lamp x={440} y={326} />
        <Lamp x={630} y={330} />
        <Lamp x={314} y={526} />
        <Lamp x={600} y={526} />
        <Lamp x={456} y={724} />

        {/* voda */}
        <Pipe k="water" w={10} color={WATER} d="M-1200 806H252V326H330V338" />
        <Pipe k="water" w={8} color={WATER} d="M252 480H457V462" />
        <Pipe k="water" w={8} color={WATER} d="M252 676H398V630" />
        <path d="M312 340h36l5 8h-46Z" fill="#23282b" />
        <g data-h="drops" stroke={WATER} strokeWidth="3.500" strokeLinecap="round" className="rain">
          {[314, 322, 330, 338, 346].map((x, i) => (
            <path key={x} d={`M${x} ${354 + (i % 2) * 8}V424`} strokeDasharray="9 11" />
          ))}
          <path d="M408 610v14" strokeDasharray="5 5" />
        </g>

        {/* počena cev: v končnem stanju popravljena */}
        <g clipPath="url(#h-klet)">
          <path data-h="flood" d="M200 850q30-9 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V990H200Z" fill="#3a94c8" fillOpacity=".8" />
        </g>
        <g data-h="burst" opacity="0" stroke="#9bd6f5" strokeWidth="6" strokeLinecap="round" fill="none">
          <g className="rain">
            <path d="M260 756q50-34 92 18" strokeDasharray="14 10" />
            <path d="M260 760q44-6 66 50" strokeDasharray="12 10" />
            <path d="M260 750q30-40 74-36" strokeDasharray="10 12" />
          </g>
          <path d="M256 742l-8 10 9 8-9 10" stroke="#fff" strokeWidth="4" />
        </g>
        <g data-h="clamp">
          <rect x="238" y="734" width="28" height="44" rx="4" fill={HEAT} />
          <path d="M238 746h28M238 766h28" stroke="#111315" strokeWidth="3" />
        </g>

        {/* kombi */}
        <g data-h="van">
          <path d="M20 608h112q8 0 12 6l26 34 18 8q6 3 6 10v22H14v-74q0-6 6-6Z" fill="#f7f7f5" />
          <path d="M126 620h9l22 30h-31Z" fill="#1c2c3c" />
          <path d="M14 666h180v10H14Z" fill={HEAT} />
          <text x="22" y="652" fontSize="26" className="font-display font-bold" fill="#111315">
            KOVAČ
          </text>
          <circle cx="52" cy="688" r="15" fill="#16191b" stroke="#aeb6ba" strokeWidth="5" />
          <circle cx="158" cy="688" r="15" fill="#16191b" stroke="#aeb6ba" strokeWidth="5" />
        </g>
      </g>
    </svg>
  )
}
