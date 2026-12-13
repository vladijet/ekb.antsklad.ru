// Упрощённая трассировка плана участка на Пилотной, 11 (координаты исходного чертежа)
const SLOTS = [0, 1, 2, 3, 4, 5];

export default function PilotnayaPlan({ label, area }) {
  return (
    <svg viewBox="0 15 385 395" className="w-full h-auto max-h-[440px] font-mono" role="img" aria-label={label}>
      <defs>
        <pattern id="pil-green" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" className="stroke-white/15" strokeWidth="1.2" />
        </pattern>
        <pattern id="pil-bld" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="6" className="stroke-highlight/30" strokeWidth="1.2" />
        </pattern>
        <pattern id="pil-lane" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" className="stroke-highlight/40" strokeWidth="2" />
        </pattern>
      </defs>

      {/* проезд (асфальт) */}
      <path d="M 75 332 L 298 94 L 335 98 L 346 135 L 205 212 L 195 388 L 105 345 Z" className="fill-white/[0.06]" />

      {/* озеленение */}
      <path d="M 250 30 L 300 28 L 346 90 L 335 98 L 298 94 Z" fill="url(#pil-green)" className="stroke-white/35" strokeWidth="1" />
      <path d="M 182 240 L 205 212 L 195 388 L 184 384 Z" fill="url(#pil-green)" className="stroke-white/35" strokeWidth="1" />

      {/* граница участка */}
      <path d="M 14 276 L 243 26 L 300 26 L 354 94 L 350 140 L 207 214 L 197 392 L 104 350 L 16 340 Z" fill="none" className="stroke-white/70" strokeWidth="1.2" strokeDasharray="6 4" />

      {/* пожарный проезд и разворотная площадка */}
      <path d="M 108 310 L 298 108 L 318 126 L 128 328 Z" fill="url(#pil-lane)" className="stroke-highlight/60" strokeWidth="1" />
      <circle cx="140" cy="318" r="30" fill="none" className="stroke-highlight" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* здание */}
      <path d="M 22 282 L 245 44 L 298 94 L 75 332 Z" fill="url(#pil-bld)" className="stroke-highlight" strokeWidth="2" strokeLinejoin="miter" />
      <text x="160" y="192" textAnchor="middle" fontSize="15" fontWeight="700" className="fill-white" transform="rotate(-46.9 160 192)">Здание {area}</text>

      {/* КПП и вспомогательные постройки */}
      <g transform="rotate(-28 290 165)">
        <rect x="270" y="158" width="14" height="14" fill="none" className="stroke-white/60" strokeWidth="1" />
        <rect x="288" y="158" width="14" height="14" fill="none" className="stroke-white/60" strokeWidth="1" />
        <rect x="306" y="158" width="14" height="14" fill="none" className="stroke-white/60" strokeWidth="1" />
      </g>

      {/* парковка */}
      <g transform="rotate(-47 150 345)">
        {SLOTS.map((i) => (
          <rect key={i} x={116 + i * 13} y="330" width="13" height="26" fill="none" className="stroke-highlight" strokeWidth="1.2" />
        ))}
      </g>
      <text x="150" y="404" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-highlight">Парковка</text>

      {/* надпись проезда */}
      <text x="250" y="178" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-highlight" transform="rotate(-46.9 250 178)">Проезд</text>

      {/* въезд */}
      <path d="M 372 52 L 340 92 M 342 78 L 340 92 L 353 86" fill="none" className="stroke-highlight" strokeWidth="2.5" />
      <text x="335" y="42" fontSize="13" fontWeight="700" className="fill-highlight">Въезд</text>
    </svg>
  );
}