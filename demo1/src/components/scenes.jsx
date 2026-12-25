// Ilustracije za "Pred / Po". Pri pravi stranki jih zamenjajte s fotografijami:
// Before: () => <img src="/foto/kotlovnica-pred.jpg" alt="" className="size-full object-cover" />

const range = (n) => Array.from({ length: n }, (_, i) => i)

function Scene({ children }) {
  return (
    <svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      {children}
    </svg>
  )
}

/* ---------- Kotlovnica ---------- */

const BoilerBefore = () => (
  <Scene>
    <rect width="800" height="560" fill="#91887a" />
    <path d="M0 0h260q-30 90-120 110T0 190Z" fill="#7d7466" />
    <path d="M560 440q20-120 110-140t130-60v200Z" fill="#776e60" />
    <path d="M610 440q30-70 90-80t100-30v110Z" fill="#665e51" />
    <path d="M0 440h800v120H0Z" fill="#5a5349" />
    <path d="M90 500q80-22 190 0t160 8q-60 24-190 18T90 500Z" fill="#484239" />
    <path d="M205 0l14 62-18 50 22 70M640 90l-16 46 20 40" fill="none" stroke="#655d50" strokeWidth="3" />
    {/* gola žarnica */}
    <path d="M250 0v74" stroke="#2c2823" strokeWidth="4" />
    <circle cx="250" cy="92" r="17" fill="#e5cf8c" />
    <circle cx="250" cy="92" r="52" fill="#e5cf8c" opacity=".16" />
    {/* dimnik in cevi */}
    <path d="M408 220V118q0-26 30-28L800 66" fill="none" stroke="#4b463f" strokeWidth="46" />
    <path d="M408 160V118q0-26 30-28L800 66" fill="none" stroke="#5e5850" strokeWidth="22" />
    <g fill="none" strokeLinejoin="round" strokeWidth="13">
      <path d="M320 300H236V208H130V0" stroke="#7a4a2c" />
      <path d="M320 344H190V262H76V0" stroke="#5f5648" />
      <path d="M498 330H590V236H660V170H800" stroke="#7a4a2c" />
      <path d="M498 392H624V300H730V440" stroke="#625947" />
      <path d="M190 344V440" stroke="#69431f" />
    </g>
    <g fill="#3c362e">
      <rect x="220" y="238" width="32" height="26" rx="3" />
      <rect x="574" y="266" width="32" height="26" rx="3" />
      <rect x="114" y="120" width="32" height="22" rx="3" />
    </g>
    <circle cx="190" cy="300" r="18" fill="none" stroke="#8d2f1e" strokeWidth="7" />
    {/* star kotel */}
    <path d="M304 206h206v248H304Z" fill="#7b3f28" />
    <path d="M304 206h206v44H304Z" fill="#5d2e1d" />
    <path d="M304 400q50-34 90 0t116-20v74H304Z" fill="#5a2f1c" />
    <rect x="348" y="290" width="118" height="92" rx="4" fill="#3a241a" />
    <rect x="360" y="302" width="94" height="68" rx="3" fill="#4d2d1f" />
    <path d="M446 324v26" stroke="#a69a88" strokeWidth="7" strokeLinecap="round" />
    <circle cx="350" cy="228" r="13" fill="#cbbf9f" />
    <path d="M350 228l7-8" stroke="#222" strokeWidth="2" />
    <rect x="326" y="454" width="24" height="18" fill="#33291f" />
    <rect x="464" y="454" width="24" height="18" fill="#33291f" />
    {/* vedro in kapljanje */}
    <path d="M590 446h72l-9 64h-54Z" fill="#46576a" />
    <ellipse cx="626" cy="446" rx="36" ry="8" fill="#2f3c4a" />
    <path d="M624 312v14M624 350v12M624 400v14" stroke="#a8c3d1" strokeWidth="5" strokeLinecap="round" />
    <path d="M90 420h62v86H90Z" fill="#3e4a3a" />
    <path d="M104 420v-12h22v12" fill="none" stroke="#3e4a3a" strokeWidth="7" />
  </Scene>
)

const BoilerAfter = () => (
  <Scene>
    <rect width="800" height="560" fill="#e8eae7" />
    <path d="M0 0h800v26H0Z" fill="#d6d9d6" />
    <rect x="200" y="26" width="400" height="9" rx="4" fill="#fff" />
    <path d="M200 35h400l110 180H90Z" fill="#fff" opacity=".4" />
    <path d="M0 440h800v120H0Z" fill="#aeb4b5" />
    <path d="M0 428h800v14H0Z" fill="#8d9496" />
    {/* cevi v ravnih linijah */}
    <g fill="none" strokeWidth="13" strokeLinejoin="round">
      <path d="M330 180V82H40" stroke="#c9763f" />
      <path d="M368 180V108H40" stroke="#5a6165" />
      <path d="M406 180V82H590V126" stroke="#c9763f" />
      <path d="M444 180V108H550V150" stroke="#5a6165" />
      <path d="M660 220H800" stroke="#c9763f" />
      <path d="M660 340H800" stroke="#4f88ad" />
    </g>
    <g fill="#33383b">
      {[90, 180].map((x) => (
        <g key={x}>
          <rect x={x} y="70" width="10" height="50" rx="2" />
          <rect x={x + 90} y="70" width="10" height="50" rx="2" />
        </g>
      ))}
    </g>
    <g fill="#f56e0f">
      <rect x="320" y="136" width="20" height="16" rx="2" />
      <rect x="396" y="136" width="20" height="16" rx="2" />
      <rect x="722" y="211" width="20" height="18" rx="2" />
    </g>
    <g fill="#2f78a8">
      <rect x="358" y="136" width="20" height="16" rx="2" />
      <rect x="434" y="136" width="20" height="16" rx="2" />
      <rect x="722" y="331" width="20" height="18" rx="2" />
    </g>
    {/* notranja enota */}
    <rect x="298" y="180" width="182" height="236" rx="10" fill="#c4c9c9" />
    <rect x="294" y="174" width="182" height="236" rx="10" fill="#fff" />
    <rect x="334" y="214" width="102" height="54" rx="6" fill="#111315" />
    <path d="M350 246h22M350 234h34" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <circle cx="416" cy="241" r="8" fill="#f56e0f" />
    <path d="M294 352h182" stroke="#e0e3e1" strokeWidth="3" />
    {/* hranilnik */}
    <rect x="524" y="126" width="140" height="322" rx="26" fill="#c3c8c9" />
    <rect x="516" y="122" width="140" height="322" rx="26" fill="#f9faf9" />
    <path d="M516 190h140M516 376h140" stroke="#dfe2e1" strokeWidth="3" />
    <circle cx="586" cy="250" r="22" fill="#111315" />
    <circle cx="586" cy="250" r="15" fill="#fff" />
    <path d="M586 250l8-9" stroke="#f56e0f" strokeWidth="4" strokeLinecap="round" />
    <rect x="534" y="444" width="16" height="12" fill="#4b5154" />
    <rect x="622" y="444" width="16" height="12" fill="#4b5154" />
    {/* raztezna posoda in razdelilna omarica */}
    <path d="M190 108v92" stroke="#5a6165" strokeWidth="9" />
    <ellipse cx="190" cy="246" rx="48" ry="54" fill="#e4572e" />
    <path d="M142 246h96" stroke="#b8411f" strokeWidth="5" />
    <rect x="78" y="336" width="150" height="80" rx="5" fill="#fff" stroke="#c4c9c9" strokeWidth="3" />
    {range(5).map((i) => (
      <g key={i}>
        <path d={`M${98 + i * 27} 354v32`} stroke={i % 2 ? '#2f78a8' : '#f56e0f'} strokeWidth="8" strokeLinecap="round" />
        <path d={`M${98 + i * 27} 402v36`} stroke="#8d9496" strokeWidth="6" />
      </g>
    ))}
  </Scene>
)

/* ---------- Kopalnica ---------- */

const BathBefore = () => (
  <Scene>
    <defs>
      <pattern id="stare-ploscice" width="40" height="40" patternUnits="userSpaceOnUse">
        <rect width="40" height="40" fill="#8f7f66" />
        <rect x="1.5" y="1.5" width="37" height="37" fill="#bfae8a" />
      </pattern>
      <pattern id="stara-tla" width="50" height="26" patternUnits="userSpaceOnUse">
        <rect width="50" height="26" fill="#594636" />
        <rect x="1" y="1" width="48" height="24" fill="#755d47" />
      </pattern>
    </defs>
    <rect width="800" height="560" fill="#c9c0a6" />
    <rect y="120" width="800" height="320" fill="url(#stare-ploscice)" />
    <rect y="440" width="800" height="120" fill="url(#stara-tla)" />
    <g fill="#a08d62">
      <rect x="121.5" y="241.500" width="37" height="37" />
      <rect x="561.5" y="161.5" width="37" height="37" />
      <rect x="361.5" y="321.5" width="37" height="37" />
    </g>
    <rect x="641.5" y="281.5" width="37" height="37" fill="#7d725f" />
    <rect x="681.5" y="321.5" width="37" height="37" fill="#7d725f" />
    <path d="M170 130l18 40-10 24 26 40M600 210l22 24-8 30" fill="none" stroke="#6d5f49" strokeWidth="3" />
    <path d="M0 0h190q-20 60-90 66T0 100Z" fill="#aa9f82" />
    {/* zavesa */}
    <path d="M30 92H410" stroke="#77736a" strokeWidth="7" />
    <path d="M46 92h92q-14 150 6 292H40Q56 230 46 92Z" fill="#9db0a0" />
    <path d="M70 96q-6 150 2 286M100 96q-6 150 6 286" fill="none" stroke="#82968a" strokeWidth="5" />
    {/* kad */}
    <path d="M40 352h380v26q-8 92-60 92H100q-52 0-60-92Z" fill="#ddd2b4" />
    <rect x="30" y="342" width="400" height="22" rx="9" fill="#eae1c8" />
    <path d="M330 372q8 50-6 92" fill="none" stroke="#a5814e" strokeWidth="9" opacity=".6" />
    <path d="M350 342v-46h-30v14" fill="none" stroke="#8d8a80" strokeWidth="9" />
    {/* umivalnik z vidnimi cevmi */}
    <rect x="520" y="150" width="104" height="120" fill="#6b4d33" />
    <rect x="530" y="160" width="84" height="100" fill="#a9b3ac" />
    <path d="M490 318h166q0 56-52 56h-62q-52 0-52-56Z" fill="#e2d8bd" />
    <path d="M572 318v-24h-18" fill="none" stroke="#8d8a80" strokeWidth="8" />
    <path d="M573 374v32q0 18 18 18t18-18v-20h34v54M545 372v68" fill="none" stroke="#6f6a5f" strokeWidth="9" />
    {/* WC */}
    <rect x="700" y="260" width="80" height="74" rx="5" fill="#ddd2b4" />
    <path d="M688 366h100q0 48-30 58v32h-44v-32q-26-10-26-58Z" fill="#ddd2b4" />
    <rect x="684" y="352" width="108" height="18" rx="8" fill="#5f442d" />
    <path d="M740 334v20" stroke="#ddd2b4" strokeWidth="34" />
  </Scene>
)

const BathAfter = () => (
  <Scene>
    <rect width="800" height="560" fill="#e3e2dd" />
    <path d="M0 150h800M0 296h800M230 0v440M460 0v440M690 0v440" stroke="#cfcdc6" strokeWidth="2.5" />
    <rect width="440" height="440" fill="#454b4f" />
    <path d="M0 150h440M0 296h440M220 0v440" stroke="#363b3f" strokeWidth="2.5" />
    <path d="M0 440h800v120H0Z" fill="#b8b3a8" />
    <path d="M0 500h800M170 440l-60 120M430 440v120M690 440l60 120" stroke="#a5a094" strokeWidth="2.5" />
    {/* niša z lučjo */}
    <rect x="60" y="206" width="130" height="60" fill="#2a2e31" />
    <path d="M60 209h130" stroke="#ffd9a8" strokeWidth="5" />
    <rect x="78" y="228" width="16" height="38" rx="3" fill="#e8e5dc" />
    <rect x="102" y="238" width="16" height="28" rx="3" fill="#f56e0f" />
    <rect x="126" y="224" width="14" height="42" rx="3" fill="#aab4b2" />
    {/* tuš */}
    <path d="M330 380V76H262" fill="none" stroke="#111315" strokeWidth="9" />
    <rect x="212" y="76" width="100" height="10" rx="4" fill="#111315" />
    <rect x="310" y="272" width="40" height="13" rx="5" fill="#111315" />
    <g stroke="#c7dde6" strokeWidth="3" strokeLinecap="round" opacity=".55">
      {range(6).map((i) => (
        <path key={i} d={`M${222 + i * 16} ${104 + (i % 2) * 18}v70M${222 + i * 16} ${206 + (i % 2) * 18}v70`} />
      ))}
    </g>
    <path d="M150 470h180" stroke="#6b675f" strokeWidth="6" strokeLinecap="round" />
    {/* steklena stena */}
    <path d="M400 26h44v430h-44Z" fill="#cfe3e8" opacity=".4" />
    <path d="M444 26v430" stroke="#111315" strokeWidth="6" />
    {/* ogledalo in viseča omarica */}
    <circle cx="570" cy="176" r="82" fill="#fff3dd" />
    <circle cx="570" cy="176" r="70" fill="#c9d6d8" />
    <path d="M530 200l56-66M556 216l56-66" stroke="#e6eeee" strokeWidth="9" strokeLinecap="round" />
    <rect x="484" y="312" width="172" height="14" rx="3" fill="#fff" />
    <rect x="490" y="326" width="160" height="66" fill="#a5774c" />
    <path d="M490 358h160" stroke="#855c37" strokeWidth="3" />
    <path d="M526 312q0-26 12-26h64q12 0 12 26Z" fill="#fff" />
    <path d="M630 312v-54h-28" fill="none" stroke="#111315" strokeWidth="7" />
    {/* viseč WC */}
    <rect x="716" y="232" width="56" height="34" rx="4" fill="#fff" stroke="#c6c4bd" strokeWidth="2" />
    <path d="M694 346h106v56h-54q-46 0-52-56Z" fill="#fff" />
    <rect x="688" y="334" width="112" height="14" rx="6" fill="#f4f4f1" />
  </Scene>
)

/* ---------- Elektro omarica ---------- */

const PanelBefore = () => (
  <Scene>
    <rect width="800" height="560" fill="#a59b89" />
    <path d="M0 0h800v90q-180 40-330 10T0 130Z" fill="#978c79" />
    <path d="M610 330l40 40-14 40 40 50M130 400l-24 40 18 60" fill="none" stroke="#756b5a" strokeWidth="4" />
    <rect x="202" y="72" width="404" height="424" fill="#3b2a1c" />
    <rect x="216" y="86" width="376" height="396" fill="#6e4e31" />
    <path d="M216 180h376M216 300h376M216 410h376" stroke="#5b3f27" strokeWidth="4" />
    {/* prepletene žice */}
    <g fill="none" strokeWidth="7" strokeLinecap="round">
      <path d="M260 0q10 90 60 120t-30 110 60 90" stroke="#1f1c19" />
      <path d="M300 0q-10 120 80 130t60 130-120 100" stroke="#7d2d20" />
      <path d="M540 0q-30 110 10 160t-90 110 60 120" stroke="#1f1c19" />
      <path d="M500 0q40 130-60 180t-150 50 20 190" stroke="#b39b45" />
      <path d="M290 420q60 60 130 20t130 30 20 90" stroke="#3f5a78" />
      <path d="M340 400q-20 80 60 90t-10 70" stroke="#7d2d20" />
      <path d="M592 380q60-20 90 30t118 20" stroke="#1f1c19" />
    </g>
    {/* keramične varovalke */}
    {range(8).map((i) => {
      const x = 270 + (i % 4) * 90
      const y = 216 + Math.floor(i / 4) * 126
      const burnt = i === 5
      return (
        <g key={i}>
          <rect x={x - 32} y={y - 38} width="64" height="84" rx="5" fill={burnt ? '#8d8069' : '#ddd3bc'} />
          <circle cx={x} cy={y} r="24" fill={burnt ? '#4a4034' : '#c4b797'} />
          <circle cx={x} cy={y} r="12" fill={burnt ? '#1c1814' : '#8c7f63'} />
        </g>
      )
    })}
    <path d="M330 300q30-60 60-10" fill="none" stroke="#2a221a" strokeWidth="18" opacity=".45" strokeLinecap="round" />
    <rect x="350" y="104" width="110" height="60" rx="4" fill="#26221e" />
    <rect x="366" y="118" width="78" height="20" fill="#b9b29b" />
    <rect x="480" y="420" width="84" height="26" fill="#d8cda6" transform="rotate(-7 520 430)" />
  </Scene>
)

const PanelAfter = () => (
  <Scene>
    <rect width="800" height="560" fill="#e6e8e5" />
    <path d="M0 470h800v90H0Z" fill="#d9dcd8" />
    <rect x="360" width="90" height="72" fill="#f7f8f7" stroke="#c9cecb" strokeWidth="3" />
    <rect x="212" y="78" width="404" height="424" rx="8" fill="#bfc5c4" />
    <rect x="202" y="68" width="404" height="424" rx="8" fill="#fff" />
    <rect x="224" y="90" width="360" height="380" rx="4" fill="#eef0ee" stroke="#d3d8d5" strokeWidth="2" />
    {[112, 236, 360].map((y, row) => (
      <g key={y}>
        <rect x="240" y={y} width="328" height="80" fill="#fff" stroke="#cfd4d2" strokeWidth="2" />
        {range(9).map((i) => {
          const x = 246 + i * 35.6
          const rcd = row === 0 && i < 2
          return (
            <g key={i}>
              <rect x={x} y={y + 6} width="31" height="68" rx="2" fill="#f4f5f4" stroke="#b9bfbd" strokeWidth="1.5" />
              <rect x={x + 8} y={y + 26} width="15" height="26" rx="2" fill={rcd ? '#f56e0f' : '#2a2f33'} />
              <path d={`M${x + 8} ${y + 14}h15`} stroke={rcd ? '#f56e0f' : '#2f78a8'} strokeWidth="4" />
              <path d={`M${x + 6} ${y + 63}h19`} stroke="#c6cbc9" strokeWidth="3" />
            </g>
          )
        })}
        <rect x="240" y={y + 86} width="328" height="18" fill="#fff" />
        {range(9).map((i) => (
          <path key={i} d={`M${252 + i * 35.6} ${y + 95}h19`} stroke="#858c8f" strokeWidth="4" />
        ))}
      </g>
    ))}
    {/* odprta vratca */}
    <path d="M606 68l84 34v424l-84-34Z" fill="#d5dad8" />
    <path d="M626 118l44 17v120l-44-15Z" fill="#fff" />
    <path d="M634 142l28 10M634 162l28 10M634 182l28 10M634 202l28 10" stroke="#858c8f" strokeWidth="4" />
  </Scene>
)

export const scenes = {
  kotlovnica: { Before: BoilerBefore, After: BoilerAfter },
  kopalnica: { Before: BathBefore, After: BathAfter },
  omarica: { Before: PanelBefore, After: PanelAfter },
}
