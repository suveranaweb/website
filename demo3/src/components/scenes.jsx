import { LEAF } from './Leaf.jsx'

const Scene = ({ viewBox = '0 0 600 450', align = 'xMid', children }) => (
  <svg viewBox={viewBox} preserveAspectRatio={`${align}YMid slice`} className="size-full" aria-hidden="true">{children}</svg>
)

const Chair = ({ x, flip, color }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`} stroke={color} strokeWidth="9" strokeLinecap="round" fill="none">
    <path d="M0 236L8 330H62M8 330L2 420M60 330L66 420M3 262H8M5 288H8" />
  </g>
)

export function DiningRoom() {
  return (
    <Scene>
      <rect width="600" height="450" fill="#e6d8bf" />
      <rect y="250" width="600" height="150" fill="#414d3b" />
      <path d="M0 250H600" stroke="#2f382b" strokeWidth="9" />
      <path d="M75 256V400M150 256V400M225 256V400M300 256V400M375 256V400M450 256V400M525 256V400" stroke="#364131" strokeWidth="3" />
      <rect y="396" width="600" height="54" fill="#8a5a38" />
      <path d="M0 420H600M120 396V420M330 396V420M500 396V420M210 420V450M420 420V450" stroke="#74492c" strokeWidth="3" />
      {/* Okno */}
      <rect x="52" y="60" width="152" height="156" fill="#bccbb4" />
      <path d="M52 170C90 140 130 150 204 128V216H52Z" fill="#7f9270" />
      <path d="M52 192C100 172 150 186 204 172V216H52Z" fill="#5f7354" />
      <path d="M52 60h152v156H52zM128 60v156M52 130h152" stroke="#7b4f31" strokeWidth="9" fill="none" />
      <path d="M40 220h176" stroke="#7b4f31" strokeWidth="11" />
      {/* Slika */}
      <rect x="448" y="72" width="92" height="116" fill="#f9f7f2" stroke="#7b4f31" strokeWidth="7" />
      <path d={LEAF} transform="translate(494 168) scale(1.9)" fill="#c86d3b" />
      {/* Luč */}
      <g data-swing>
      <path d="M326-60V106" stroke="#1c1e1b" strokeWidth="3" />
      <path d="M326 128L130 330H522Z" fill="#fff3d3" opacity=".28" />
      <path d="M326 98c-36 0-52 20-56 44h112c-4-24-20-44-56-44z" fill="#c86d3b" />
      <ellipse cx="326" cy="143" rx="28" ry="8" fill="#fff3d3" />
      </g>
      {/* Miza */}
      <Chair x="124" color="#5e3b25" />
      <Chair x="528" flip color="#5e3b25" />
      <path d="M326 316V416M282 420H370" stroke="#5e3b25" strokeWidth="13" strokeLinecap="round" />
      <path d="M190 300H462V356C430 366 410 350 372 360S300 350 262 361 210 354 190 360Z" fill="#f9f7f2" />
      <path d="M190 344C220 340 240 348 262 346S340 338 372 345 430 352 462 342" stroke="#c86d3b" strokeWidth="4" fill="none" />
      <rect x="182" y="294" width="288" height="9" rx="4" fill="#f9f7f2" />
      <path d="M222 294h62l-7-7h-48zM370 294h62l-7-7h-48z" fill="#cfc3a9" />
      <path d="M314 294c-7-14-4-26 4-32h16c8 6 11 18 4 32z" fill="#5f7354" />
      <path d="M326 264V226M326 250l-13-16M326 246l13-14" stroke="#5f7354" strokeWidth="3" />
      <circle cx="326" cy="222" r="8" fill="#c86d3b" /><circle cx="311" cy="231" r="6" fill="#d99a4e" /><circle cx="341" cy="229" r="6" fill="#d99a4e" />
    </Scene>
  )
}

export function Garden() {
  const bulbs = [[52, 104], [118, 127], [186, 138], [254, 133], [320, 118], [398, 124], [468, 124], [536, 106]]
  return (
    <Scene align="xMax">
      <rect width="600" height="450" fill="#dfe4cd" />
      <path d="M0 210C90 150 180 170 280 200S470 130 600 180V450H0Z" fill="#b5c2a0" />
      <path d="M0 262C40 226 70 246 100 236S170 222 210 244 290 226 330 240 420 222 460 242 550 226 600 246V360H0Z" fill="#71855f" />
      <path d="M0 340H600V450H0Z" fill="#cdbb95" />
      <path d="M0 340H600" stroke="#b7a37a" strokeWidth="4" />
      {/* Hrastova veja */}
      <path d="M0 40C100 62 230 58 360 30" stroke="#5e4229" strokeWidth="13" fill="none" strokeLinecap="round" />
      {[[20, 50, 170], [58, 54, 200], [92, 56, 150], [128, 58, 185], [168, 56, 215], [204, 54, 165], [244, 50, 195], [284, 44, 150], [322, 38, 185], [360, 32, 120], [40, 40, 20], [110, 48, -15], [186, 48, 10], [262, 42, -10], [338, 30, 30]].map(([x, y, r], i) => (
        <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${r}) scale(1.35)`} fill={['#4b5e3d', '#5f7549', '#748a56'][i % 3]} />
      ))}
      <path d="M0 78Q180 190 340 112Q470 146 600 76M340 112V34" stroke="#3a3a30" strokeWidth="2.5" fill="none" />
      {bulbs.map(([x, y]) => <g key={x} data-bulb><circle cx={x} cy={y + 7} r="16" fill="#f6cf8b" opacity=".4" /><circle cx={x} cy={y + 7} r="7" fill="#e79a4c" /></g>)}
      {/* Senčnik in miza */}
      <path d="M430 178V406" stroke="#7b4f31" strokeWidth="9" />
      <path d="M430 150C340 158 296 196 280 226H580C564 196 520 158 430 150Z" fill="#f9f7f2" />
      <path d="M430 150C396 160 372 196 364 226H280C296 196 340 158 430 150ZM430 150C464 160 488 196 496 226H580C564 196 520 158 430 150Z" fill="#c86d3b" />
      <path d="M392 412H468" stroke="#7b4f31" strokeWidth="14" strokeLinecap="round" />
      <g transform="translate(94 20) scale(.98)"><Chair x="196" color="#414d3b" /><Chair x="494" flip color="#414d3b" /></g>
      <rect x="336" y="314" width="190" height="13" rx="4" fill="#9a623a" />
      <path d="M362 327L350 414M500 327L512 414" stroke="#7b4f31" strokeWidth="9" strokeLinecap="round" />
      <path d="M368 314l-4-30h24l-4 30z" fill="#eabf5c" /><path d="M364 284h24v7h-24z" fill="#fffaf0" />
      <path d="M470 314l-4-30h24l-4 30z" fill="#eabf5c" /><path d="M466 284h24v7h-24z" fill="#fffaf0" />
      {/* Lonec z rožmarinom */}
      <path d="M70 356h84l-12 62H82z" fill="#b35c30" /><path d="M64 346h96v16H64z" fill="#c86d3b" />
      <path d="M112 346V256M112 330L82 272M112 330L142 268M112 340L66 304M112 340L158 300" stroke="#4b5e3d" strokeWidth="10" strokeLinecap="round" />
    </Scene>
  )
}

export function Oven() {
  const bricks = []
  for (let r = 0; r < 10; r++) for (let c = -1; c < 8; c++) bricks.push([c * 84 + (r % 2) * 42, r * 38, (r * 5 + c * 3 + 9) % 4])
  return (
    <Scene viewBox="-30 34 660 495">
      <rect x="-30" width="660" height="450" fill="#3c2a20" />
      {bricks.map(([x, y, t]) => <rect key={`${x}-${y}`} x={x + 2} y={y + 2} width="80" height="34" rx="2" fill={['#7a4a34', '#855139', '#6f432f', '#8d5a40'][t]} />)}
      {/* Obok */}
      <path d="M118 372V252C118 130 200 62 300 62S482 130 482 252V372Z" fill="#c9b491" />
      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI * (i / 12)
        return <path key={i} d={`M${300 - Math.cos(a) * 138} ${246 - Math.sin(a) * 140}L${300 - Math.cos(a) * 180} ${246 - Math.sin(a) * 184}`} stroke="#a08a68" strokeWidth="4" />
      })}
      <path d="M160 372V254C160 158 222 104 300 104S440 158 440 254V372Z" fill="#17120e" />
      <path d="M180 372V260C180 180 232 128 300 128S420 180 420 260V372Z" fill="#3b1c10" />
      {/* Ogenj */}
      <ellipse cx="300" cy="330" rx="120" ry="80" fill="#c8501f" opacity=".45" />
      <path data-flame d="M212 352C196 300 236 290 230 236C262 262 264 284 270 296C280 262 300 240 292 184C338 222 342 262 340 290C352 280 356 264 354 246C388 284 396 320 380 352Z" fill="#d9662a" />
      <path data-flame d="M236 352C228 322 252 312 254 284C272 300 276 312 282 318C290 296 304 280 302 246C330 276 330 304 328 320C338 314 342 306 344 296C360 318 364 338 356 352Z" fill="#f0a040" />
      <path data-flame d="M264 352C262 334 276 328 284 334C290 320 300 312 302 296C318 314 316 330 318 336C326 332 332 340 328 352Z" fill="#fde3a0" />
      <path d="M206 350L300 338M394 350L292 336" stroke="#5d3a23" strokeWidth="18" strokeLinecap="round" />
      {/* Polica in pizza na loparju */}
      <rect x="-30" y="368" width="660" height="170" fill="#d8c6a4" /><rect x="-30" y="368" width="660" height="11" fill="#eadcc0" />
      <path d="M372 414L640 435" stroke="#9a623a" strokeWidth="16" />
      <ellipse cx="282" cy="410" rx="122" ry="26" fill="#9a623a" />
      <ellipse cx="282" cy="402" rx="104" ry="22" fill="#dc9d55" />
      <ellipse cx="282" cy="399" rx="88" ry="16" fill="#b5442a" />
      {[[232, 398], [268, 391], [310, 396], [342, 401], [282, 407]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="14" ry="5" fill="#f7ecd0" />)}
      <path d="M248 405l14-5M296 402l13 4M322 391l12 3" stroke="#4e6a35" strokeWidth="6" strokeLinecap="round" />
    </Scene>
  )
}

export function Desserts() {
  // Plasti prekmurske gibanice: testo, mak, skuta, orehi, jabolka
  const layers = [['#e2b36f', 9], ['#33302f', 21], ['#e2b36f', 6], ['#fbf3df', 24], ['#e2b36f', 6], ['#8f5b34', 21], ['#e2b36f', 6], ['#edcf7e', 24], ['#e2b36f', 6], ['#33302f', 17], ['#cf8f49', 14]]
  let y = 330
  return (
    <Scene>
      <rect width="600" height="450" fill="#d58d62" />
      <rect y="316" width="600" height="134" fill="#f1e8d6" />
      <path d="M0 338H600M0 428H600" stroke="#c86d3b" strokeWidth="4" opacity=".55" />
      {/* Kozarec z marmelado */}
      <path d="M72 190H176V330C176 342 166 348 156 348H92C82 348 72 342 72 330Z" fill="#fbf3df" opacity=".55" />
      <path d="M80 232H168V328C168 336 162 340 154 340H94C86 340 80 336 80 328Z" fill="#8e2f3a" />
      <rect x="66" y="166" width="116" height="28" rx="5" fill="#414d3b" />
      <rect x="92" y="256" width="64" height="50" fill="#fbf3df" />
      <path d={LEAF} transform="translate(124 300) scale(.95)" fill="#c86d3b" />
      {/* Krožnik in gibanica */}
      <ellipse cx="350" cy="352" rx="196" ry="38" fill="#cbb995" />
      <ellipse cx="350" cy="342" rx="196" ry="38" fill="#fffdf7" />
      <ellipse cx="350" cy="338" rx="150" ry="25" fill="#eee4d0" />
      {layers.map(([fill, h], i) => {
        y -= h
        return (
          <g key={i} fill={fill}>
            <path d={`M244 ${y}H400V${y + h + 0.6}H244Z`} />
            <path d={`M400 ${y}L458 ${y - 24}V${y - 24 + h + 0.6}L400 ${y + h + 0.6}Z`} style={{ filter: 'brightness(.82)' }} />
          </g>
        )
      })}
      <path d="M244 176L306 152H458L400 176Z" fill="#dba75c" />
      <path d="M268 174l22-12M306 174l26-18M346 174l28-18M386 172l26-16" stroke="#fffdf7" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} data-sugar cx={262 + ((i * 67) % 190)} cy={160 + (i % 3) * 5} r={1.6 + (i % 3) * 0.7} fill="#fffdf7" />)}
      {/* Slive */}
      <g><ellipse cx="492" cy="318" rx="30" ry="25" fill="#4b3553" /><ellipse cx="482" cy="310" rx="8" ry="5" fill="#8a7396" /><path d="M492 294q2-12 10-16" stroke="#5d4229" strokeWidth="4" fill="none" /></g>
      <path d={LEAF} transform="translate(508 284) rotate(70) scale(.9)" fill="#5f7549" />
    </Scene>
  )
}
