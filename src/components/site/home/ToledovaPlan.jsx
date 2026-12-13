// Точная упрощённая трассировка плана участка на Толедова (координаты исходного чертежа)
export default function ToledovaPlan({ label }) {
  return (
    <svg viewBox="30 30 940 470" className="w-full h-auto font-mono" role="img" aria-label={label}>
      <defs>
        <pattern id="tol-green" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" className="stroke-white/15" strokeWidth="2" />
        </pattern>
        <pattern id="tol-bld" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="10" className="stroke-highlight/30" strokeWidth="2" />
        </pattern>
      </defs>

      {/* улица */}
      <path d="M 30 182 L 840 36" className="stroke-white/40" strokeWidth="1.5" fill="none" />
      <text x="260" y="122" fontSize="24" className="fill-white/60" transform="rotate(-10.2 260 122)">ул. Кушвинская</text>

      {/* граница участка */}
      <path d="M 50 200 L 830 58 L 948 468 L 85 488 L 65 300 Z" fill="none" className="stroke-white/70" strokeWidth="2" strokeDasharray="10 6" />

      {/* озеленение */}
      <path d="M 95 240 L 520 150 Q 585 140 588 205 L 588 312 L 95 300 Z" fill="url(#tol-green)" className="stroke-white/35" strokeWidth="1.5" />
      <path d="M 655 175 Q 655 92 725 82 L 828 66 L 862 318 L 670 320 Z" fill="url(#tol-green)" className="stroke-white/35" strokeWidth="1.5" />
      <path d="M 670 320 L 862 318 L 942 462 L 680 446 Z" fill="url(#tol-green)" className="stroke-white/35" strokeWidth="1.5" />
      <circle cx="423" cy="235" r="40" fill="none" className="stroke-white/30" strokeWidth="1.5" />
      <circle cx="785" cy="216" r="40" fill="none" className="stroke-white/30" strokeWidth="1.5" />

      {/* здание */}
      <rect x="88" y="345" width="412" height="125" fill="url(#tol-bld)" className="stroke-highlight" strokeWidth="2.5" />
      <text x="290" y="418" textAnchor="middle" fontSize="30" fontWeight="700" className="fill-white">Здание 509 м²</text>
      <rect x="464" y="392" width="30" height="30" fill="none" className="stroke-highlight" strokeWidth="2" />
      <path d="M 464 392 L 494 422 M 494 392 L 464 422" className="stroke-highlight" strokeWidth="1.5" />

      {/* погрузка */}
      <text x="600" y="372" textAnchor="middle" fontSize="24" fontWeight="700" className="fill-highlight">Погрузка</text>

      {/* парковка */}
      {[572, 604, 636].map((x) => (
        <rect key={x} x={x} y="400" width="32" height="50" fill="none" className="stroke-highlight" strokeWidth="2" />
      ))}
      <text x="620" y="482" textAnchor="middle" fontSize="24" fontWeight="700" className="fill-highlight">Парковка</text>
      <rect x="680" y="318" width="28" height="14" fill="none" className="stroke-white/60" strokeWidth="1.5" />

      {/* въезд с улицы */}
      <path d="M 625 56 V 140 M 613 126 L 625 140 L 637 126" fill="none" className="stroke-highlight" strokeWidth="3.5" />
      <text x="622" y="230" textAnchor="middle" fontSize="22" fontWeight="700" className="fill-highlight">Въезд</text>
    </svg>
  );
}