// Точная упрощённая трассировка плана участка на Толедова (координаты исходного чертежа)
const MARKS = [
  { n: 3, x: 628, y: 313 },
  { n: 2, x: 647, y: 357 },
  { n: 4, x: 633, y: 408 },
  { n: 5, x: 727, y: 354 },
];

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
      <text x="300" y="118" fontSize="15" className="fill-white/60" transform="rotate(-10.2 300 118)">ул. Кушвинская</text>

      {/* граница участка */}
      <path d="M 50 200 L 830 58 L 948 468 L 85 488 L 65 300 Z" fill="none" className="stroke-white/70" strokeWidth="2" strokeDasharray="10 6" />

      {/* озеленение */}
      <path d="M 95 240 L 520 150 Q 585 140 588 205 L 588 312 L 95 300 Z" fill="url(#tol-green)" className="stroke-white/35" strokeWidth="1.5" />
      <path d="M 655 175 Q 655 92 725 82 L 828 66 L 862 318 L 670 320 Z" fill="url(#tol-green)" className="stroke-white/35" strokeWidth="1.5" />
      <path d="M 670 320 L 862 318 L 942 462 L 680 446 Z" fill="url(#tol-green)" className="stroke-white/35" strokeWidth="1.5" />
      <circle cx="423" cy="235" r="40" fill="none" className="stroke-white/30" strokeWidth="1.5" />
      <circle cx="785" cy="216" r="40" fill="none" className="stroke-white/30" strokeWidth="1.5" />

      {/* здание 1 */}
      <path d="M 88 368 L 500 338 L 500 460 L 90 485 Z" fill="url(#tol-bld)" className="stroke-highlight" strokeWidth="2.5" />
      <text x="295" y="410" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-white">Здание 509 м²</text>
      <text x="295" y="436" textAnchor="middle" fontSize="13" className="fill-white/60">1</text>
      <rect x="466" y="408" width="30" height="30" fill="none" className="stroke-highlight" strokeWidth="2" />
      <path d="M 466 408 L 496 438 M 496 408 L 466 438" className="stroke-highlight" strokeWidth="1.5" />

      {/* погрузка и проезд */}
      <text x="545" y="280" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-highlight">Погрузка</text>

      {/* парковка */}
      {[572, 604, 636].map((x) => (
        <rect key={x} x={x} y="400" width="32" height="50" fill="none" className="stroke-highlight" strokeWidth="2" />
      ))}
      <text x="620" y="472" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-highlight">Парковка</text>
      <rect x="680" y="318" width="28" height="14" fill="none" className="stroke-white/60" strokeWidth="1.5" />

      {MARKS.map((m) => (
        <g key={m.n}>
          <circle cx={m.x} cy={m.y} r="17" className="fill-ink stroke-white/80" strokeWidth="1.5" />
          <text x={m.x} y={m.y + 5} textAnchor="middle" fontSize="15" className="fill-white">{m.n}</text>
        </g>
      ))}

      {/* въезд с улицы */}
      <path d="M 640 52 V 130 M 630 118 L 640 130 L 650 118" fill="none" className="stroke-highlight" strokeWidth="3" />
      <text x="662" y="128" fontSize="14" fontWeight="700" className="fill-highlight">Въезд</text>
    </svg>
  );
}