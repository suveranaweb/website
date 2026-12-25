// Ilustracije nadomeščajo fotografije studia. V pravi postavitvi jih zamenjajte z <img>.

function Branch({ from, ctrl, to, leaves, size, color, stem = '#6F765F' }) {
  const at = (t, i) => (1 - t) ** 2 * from[i] + 2 * (1 - t) * t * ctrl[i] + t ** 2 * to[i]
  const slope = (t, i) => 2 * (1 - t) * (ctrl[i] - from[i]) + 2 * t * (to[i] - ctrl[i])
  return (
    <g data-branch>
      <path data-stem d={`M${from} Q${ctrl} ${to}`} pathLength="1" strokeDasharray="1 1.1" fill="none" stroke={stem} strokeWidth="3.5" />
      {Array.from({ length: leaves }, (_, n) => {
        const t = 0.28 + (0.72 * n) / (leaves - 1)
        const angle = (Math.atan2(slope(t, 1), slope(t, 0)) * 180) / Math.PI
        const s = size * (1.15 - t * 0.5)
        const side = n === leaves - 1 ? 0 : n % 2 ? 52 : -52
        return (
          <g key={n} transform={`translate(${at(t, 0)} ${at(t, 1)}) rotate(${angle + side})`}>
          <path
            data-leaf
            data-angle={angle + side}
            d={`M0 0 C${s * 0.25} ${-s * 0.5} ${s * 0.85} ${-s * 0.42} ${s} 0 C${s * 0.85} ${s * 0.42} ${s * 0.25} ${s * 0.5} 0 0Z`}
            fill={color[n % color.length]}
          />
          </g>
        )
      })}
    </g>
  )
}

const sage = ['#8E967F', '#A3AA94', '#7C8570']

export function StillLife({ className }) {
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label="Ilustracija: vaza z evkaliptusom, kamni za masažo in zvite brisače v mehki jutranji svetlobi">
      <defs>
        <linearGradient id="vase" x1="0" x2="1">
          <stop offset="0" stopColor="#BD8A6D" />
          <stop offset=".45" stopColor="#A87457" />
          <stop offset="1" stopColor="#7C503A" />
        </linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7A6F68" />
          <stop offset="1" stopColor="#3F3733" />
        </linearGradient>
        <linearGradient id="towel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFCF7" />
          <stop offset="1" stopColor="#DCCFBF" />
        </linearGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <g data-sun-pointer><g data-sun-in>
        <circle data-sun cx="300" cy="400" r="262" fill="#DFA583" />
      </g></g>
      <g data-window><g data-pointer>
      <g fill="#FFF6E8" opacity=".62" filter="url(#soft)">
        <path d="M330 90 500 20v290L330 400z" />
        <path d="M530 8 720-70v290L530 300z" />
        <path d="M330 440 500 350v250L330 700z" />
        <path d="M530 340 720 250v250L530 590z" />
      </g>
      <g opacity=".2" filter="url(#soft)" transform="translate(150 30)">
        <Branch from={[300, 640]} ctrl={[330, 380]} to={[470, 170]} leaves={11} size={92} color={['#6B4F3E']} stem="#6B4F3E" />
      </g>
      </g></g>
      <g data-ground>
      <g fill="#6B4F3E" opacity=".34" filter="url(#soft)">
        <ellipse cx="330" cy="872" rx="165" ry="20" />
        <ellipse cx="625" cy="884" rx="170" ry="18" />
      </g>
      <Branch from={[272, 600]} ctrl={[250, 370]} to={[110, 190]} leaves={11} size={92} color={sage} />
      <Branch from={[282, 600]} ctrl={[310, 330]} to={[330, 100]} leaves={13} size={90} color={sage} />
      <Branch from={[290, 600]} ctrl={[360, 440]} to={[490, 330]} leaves={9} size={82} color={sage} />
      <path d="M246 580h72c3 0 5 3 4 7-6 42 2 58 34 86 36 32 46 74 34 122-8 34-24 60-46 74-5 3-10 4-16 4h-92c-6 0-11-1-16-4-22-14-38-40-46-74-12-48-2-90 34-122 32-28 40-44 34-86-1-4 1-7 4-7z" fill="url(#vase)" />
      <ellipse cx="282" cy="583" rx="38" ry="7" fill="#5E3B2A" />
      <g data-towel>
        <rect x="490" y="800" width="250" height="78" rx="39" fill="url(#towel)" />
        <circle cx="529" cy="839" r="39" fill="#F7F0E6" />
        <path data-swirl d="M529 839c0-7 11-7 11 2 0 13-23 13-23-3 0-21 36-20 36 3 0 28-48 27-48-3" fill="none" stroke="#C9B8A5" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <ellipse data-stone cx="620" cy="780" rx="74" ry="23" fill="url(#stone)" />
      <ellipse data-stone cx="614" cy="742" rx="57" ry="19" fill="#94867C" />
      <ellipse data-stone cx="622" cy="710" rx="40" ry="15" fill="url(#stone)" />
      </g>
    </svg>
  )
}

export function Room({ className }) {
  return (
    <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Ilustracija: masažni prostor s posteljo, zaveso in toplo svetilko">
      <defs>
        <linearGradient id="room-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D8DACD" />
          <stop offset="1" stopColor="#BFC3B1" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#FFF1D6" stopOpacity=".95" />
          <stop offset="1" stopColor="#FFF1D6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fold" x1="0" x2="1">
          <stop offset="0" stopColor="#FBF6EE" />
          <stop offset="1" stopColor="#DDD0C0" />
        </linearGradient>
      </defs>
      <rect width="1000" height="640" fill="url(#room-wall)" />
      <rect y="490" width="1000" height="150" fill="#CDB59D" />
      <rect y="484" width="1000" height="8" fill="#F1ECE4" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={i * 38} y="0" width="38" height="560" fill="url(#fold)" />
      ))}
      <circle data-lamp cx="800" cy="190" r="330" fill="url(#glow)" />
      <path d="M800 0v128" stroke="#4A3D36" strokeWidth="3" />
      <path d="M738 192c0-38 26-66 62-66s62 28 62 66z" fill="#9C6B50" />
      <ellipse cx="800" cy="192" rx="62" ry="9" fill="#FFF4DF" />
      <ellipse cx="560" cy="585" rx="300" ry="16" fill="#8D6F58" opacity=".4" />
      <path d="M350 430 330 585M770 430l20 155" stroke="#7F543D" strokeWidth="14" strokeLinecap="round" />
      <rect x="300" y="386" width="520" height="54" rx="18" fill="#7F543D" />
      <path d="M296 372c0-16 12-26 28-26h474c16 0 28 10 28 26v34H296z" fill="#FBF6EE" />
      <path d="M470 346h230v112c-60 12-170 12-230 0z" fill="#C08F74" />
      <path d="M470 346h230v14H470z" fill="#D9B49E" />
      <rect x="322" y="312" width="122" height="42" rx="20" fill="#FFFDF9" />
      <rect x="888" y="430" width="78" height="130" fill="#A87C61" />
      <rect x="878" y="420" width="98" height="14" rx="4" fill="#7F543D" />
      <Branch from={[926, 392]} ctrl={[915, 330]} to={[880, 280]} leaves={7} size={36} color={sage} />
      <Branch from={[928, 392]} ctrl={[942, 330]} to={[968, 268]} leaves={7} size={36} color={sage} />
      <path d="M906 384h42l-5 36h-32z" fill="#F6F0E8" />
      <rect data-dark width="1000" height="640" fill="#1b1614" opacity="0" />
    </svg>
  )
}

export function Portrait({ look, name, className }) {
  const { bg, hair, skin, top, style } = look
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label={`Ilustriran portret: ${name}`}>
      <rect width="400" height="480" fill={bg} />
      <circle cx="200" cy="215" r="150" fill="#fff" opacity=".24" />
      {style === 'bun' && <circle cx="200" cy="84" r="38" fill={hair} />}
      {style === 'long' && <path d="M200 100c-66 0-94 48-92 112 2 66-22 110-10 170h204c12-60-8-104-10-170-2-64-26-112-92-112z" fill={hair} />}
      {style === 'bob' && <path d="M200 100c-68 0-98 48-98 108 0 42-2 74 10 96h176c12-22 10-54 10-96 0-60-30-108-98-108z" fill={hair} />}
      <path d="M52 480c2-78 40-108 104-122h88c64 14 102 44 104 122z" fill={top} />
      <path d="M172 280h56v72c0 40-56 40-56 0z" fill={skin} />
      <path d="M172 312c18 20 40 18 56 2v-18h-56z" fill="#5B3E30" opacity=".2" />
      <path d="M134 210c0-58 26-88 66-88s66 30 66 88c0 62-32 104-66 104s-66-42-66-104z" fill={skin} />
      {style === 'bun' && <path d="M128 218c-6-76 24-112 72-112s78 36 72 112c-10-44-30-68-72-70-42 2-62 26-72 70z" fill={hair} />}
      {style === 'bob' && <path d="M126 224c-6-82 26-118 74-118s80 36 74 118c-4-34-12-52-22-62H148c-10 10-18 28-22 62z" fill={hair} />}
      {style === 'long' && <path d="M126 232c-8-88 28-126 74-126s82 38 74 126c-8-46-32-78-92-92-14 40-40 52-56 92z" fill={hair} />}
      <g fill="none" stroke="#5B3E30" strokeWidth="3" strokeLinecap="round" opacity=".7">
        <path className="eyes-closed" d="M160 222c7 6 16 6 23 0M217 222c7 6 16 6 23 0" />
        <path d="M186 270c9 7 19 7 28 0" />
      </g>
      <g className="eyes-open">
        <path d="M159 223c7-12 18-12 25 0-7 8-18 8-25 0zM216 223c7-12 18-12 25 0-7 8-18 8-25 0z" fill="#FFFDF9" />
        <circle cx="171.5" cy="221" r="6" fill="#3A2C27" />
        <circle cx="228.5" cy="221" r="6" fill="#3A2C27" />
        <path d="M158 223c7-13 19-13 27 0M215 223c7-13 19-13 27 0" fill="none" stroke="#3A2C27" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}
