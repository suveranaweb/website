// Vsaka ilustracija se med drsenjem »izvede«: maska se obriše, kamni se zložijo, lak se nanese, trepalnice zrastejo.

const FACE = 'M190 250C190 130 410 130 410 250C410 390 350 460 300 460C250 460 190 390 190 250Z'
const hole = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

function Face() {
  return (
    <>
      <clipPath id="wipe"><rect data-wipe x="150" y="150" width="300" height="340" /></clipPath>
      <path d="M70 600C84 530 190 520 255 500h90c65 20 171 30 185 100z" fill="#FBF6EE" />
      <path d="M256 410h88v96c0 44-88 44-88 0z" fill="#DDAE8F" />
      <path d={FACE} fill="#EBC3A6" />
      <g data-glow fill="#D98F73" opacity=".45"><circle cx="232" cy="345" r="26" /><circle cx="368" cy="345" r="26" /></g>
      <path clipPath="url(#wipe)" fillRule="evenodd" fill="#8E967F" d={`${FACE}${hole(250, 288, 37, 22)}${hole(350, 288, 37, 22)}${hole(300, 398, 36, 18)}`} />
      <g fill="none" stroke="#5B3E30" strokeWidth="4.5" strokeLinecap="round">
        <path d="M228 286c13 13 31 13 44 0M328 286c13 13 31 13 44 0" />
        <path d="M303 300c-4 22-14 34-10 42 3 5 10 6 16 3" strokeWidth="3" />
        <path d="M278 394c14 12 30 12 44 0" />
        <path d="M226 248c14-9 32-10 46-4M328 244c14-6 32-5 46 4" strokeWidth="6" />
      </g>
      <path d="M172 262C140 130 200 60 310 58c116-2 146 92 118 204-22-52-70-76-128-76s-106 24-128 76z" fill="#FFFDF9" />
      <path d="M262 74c20-50 98-62 122-24 16 28-16 54-54 58-40 4-78-6-68-34z" fill="#F1E7DA" />
      <path d="M196 200c30-66 76-90 118-96M404 200c-10-46-34-74-66-92M240 188c16-34 44-60 84-76" fill="none" stroke="#D8C8B6" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

const stoneY = [286, 338, 392, 446, 500]
function Back() {
  return (
    <>
      <path d="M262 180c-6 56-66 66-122 86-56 22-66 84-60 164l12 170h416l12-170c6-80-4-142-60-164-56-20-116-30-122-86z" fill="#E7BD9F" />
      <path d="M262 190c24 24 52 24 76 0v26c-22 22-54 22-76 0z" fill="#5B3E30" opacity=".18" />
      <path d="M222 118c0-56 34-84 78-84s78 28 78 84c0 50-34 92-78 92s-78-42-78-92z" fill="#3A2C27" />
      <circle cx="300" cy="34" r="34" fill="#3A2C27" />
      <g fill="none" stroke="#B9805F" strokeWidth="4" strokeLinecap="round">
        <path d="M300 256v268" opacity=".5" />
        <path d="M196 312c26 22 40 60 34 104M404 312c-26 22-40 60-34 104" />
      </g>
      {stoneY.map((y, i) => (
        <g key={y}>
          <ellipse data-ring cx="300" cy={y} rx={74 - i * 2} ry="34" fill="none" stroke="#FFF4E6" strokeWidth="2.5" />
          <g data-stone>
            <ellipse cx="300" cy={y + 5} rx={40 - i} ry="20" fill="#5B3E30" opacity=".3" />
            <ellipse cx="300" cy={y} rx={40 - i} ry="20" fill={i % 2 ? '#6B5F58' : '#3F3733'} />
            <ellipse cx="288" cy={y - 7} rx="14" ry="4" fill="#fff" opacity=".18" />
          </g>
        </g>
      ))}
      <path d="M60 548c150 26 330 26 480 0v52H60z" fill="#FBF6EE" />
    </>
  )
}

const fingers = [
  [70, 330, '#9C6B50'], [168, 200, '#5B2F26'], [266, 150, '#C98B70'], [364, 192, '#F6F0E8'], [462, 290, '#7F543D'],
]
function Nails() {
  return fingers.map(([x, y, color], i) => (
    <g key={x} data-finger>
      <clipPath id={`lak-${i}`}><rect data-polish x={x} y={y} width="80" height="140" /></clipPath>
      <rect x={x} y={y + 22} width="80" height="520" rx="40" fill={i % 2 ? '#EBC6AC' : '#E6BD9F'} />
      <path d={`M${x + 14} ${y + 108}V${y + 36}c0-50 52-50 52 0v72c0 22-52 22-52 0z`} fill="#F7DFD0" />
      <g clipPath={`url(#lak-${i})`}>
        <path d={`M${x + 14} ${y + 108}V${y + 36}c0-50 52-50 52 0v72c0 22-52 22-52 0z`} fill={color} />
        <path d={`M${x + 27} ${y + 90}V${y + 38}`} stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".4" />
      </g>
      <path d={`M${x + 22} ${y + 210}c12 7 24 7 36 0M${x + 24} ${y + 224}c11 6 21 6 32 0`} fill="none" stroke="#B9805F" strokeWidth="3" strokeLinecap="round" />
    </g>
  ))
}

const curve = (a, c, b, t) => [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * c[i] + t * t * b[i])
const f = (n) => n.toFixed(1)
function Eye() {
  const lashes = Array.from({ length: 17 }, (_, i) => {
    const t = 0.06 + (i / 16) * 0.9
    const [x, y] = curve([90, 370], [300, 170], [510, 370], t)
    const lean = (t - 0.42) * 120
    const len = 42 + Math.sin(t * Math.PI) * 28 + t * 16
    return `M${f(x)} ${f(y)}q${f(lean * 0.2)} ${f(-len * 0.35)} ${f(lean)} ${f(-len)}`
  })
  const brow = Array.from({ length: 40 }, (_, i) => {
    const t = i / 39
    const [x, y] = curve([84, 186], [320, 40], [532, 176], t)
    const h = 36 * (1 - t * 0.72)
    return `M${f(x)} ${f(y + h / 2)}q${f(6 + t * 10)} ${f(-h * 0.7)} ${f(22 + t * 18)} ${f(-h + t * 22)}`
  })
  return (
    <>
      <clipPath id="oko"><path d="M90 370Q300 170 510 370Q300 520 90 370Z" /></clipPath>
      <g data-eye>
        <path d="M90 370Q300 170 510 370Q300 520 90 370Z" fill="#F6F0E8" />
        <g clipPath="url(#oko)">
          <g data-iris>
            <circle cx="300" cy="356" r="80" fill="#8E967F" />
            <circle cx="300" cy="356" r="80" fill="none" stroke="#5F6852" strokeWidth="8" />
            <circle cx="300" cy="356" r="36" fill="#231F1D" />
            <circle cx="326" cy="328" r="13" fill="#fff" />
          </g>
          <path d="M90 370Q300 170 510 370" fill="none" stroke="#231F1D" strokeWidth="26" opacity=".22" />
        </g>
        <path d="M90 370Q300 170 510 370" fill="none" stroke="#C98B70" strokeWidth="9" strokeLinecap="round" />
      </g>
      <g fill="none" stroke="#FAF7F2" strokeWidth="5" strokeLinecap="round">
        {lashes.map((d) => <path key={d} data-lash d={d} pathLength="1" />)}
      </g>
      <g fill="none" stroke="#C98B70" strokeWidth="5.5" strokeLinecap="round">
        {brow.map((d) => <path key={d} data-brow d={d} pathLength="1" />)}
      </g>
    </>
  )
}

const art = { obraz: Face, masaze: Back, nohti: Nails, obrvi: Eye }
export default function ServiceArt({ id, className }) {
  const Art = art[id]
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true">
      <Art />
    </svg>
  )
}
