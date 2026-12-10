export default function SitePlan({ plan, label }) {
  const { building: b, gates, zone, parking, entry } = plan;
  const ex = entry.x + entry.w / 2;
  return (
    <svg viewBox="0 0 400 240" className="w-full h-auto font-mono" role="img" aria-label={label}>
      <defs>
        <pattern id="plan-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className="stroke-white/20" strokeWidth="2" />
        </pattern>
      </defs>
      <path d={`M ${entry.x} 224 H 12 V 12 H 388 V 224 H ${entry.x + entry.w}`} fill="none" className="stroke-white/50" strokeWidth="1.5" strokeDasharray="6 4" />
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="url(#plan-hatch)" className="stroke-white" strokeWidth="1.5" />
      <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" className="fill-white">{b.label}</text>
      {gates.map((g) => (
        <g key={g.label}>
          <rect x={g.x - 12} y={b.y + b.h - 3} width="24" height="6" className="fill-highlight" />
          <text x={g.x} y={b.y + b.h + 18} textAnchor="middle" fontSize="9" className="fill-highlight">{g.label}</text>
        </g>
      ))}
      <circle cx={zone.cx} cy={zone.cy} r={zone.r} fill="none" className="stroke-highlight" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x={zone.cx} y={zone.cy + 3} textAnchor="middle" fontSize="9" className="fill-white/80">{zone.label}</text>
      {parking && (
        <g>
          <rect x={parking.x} y={parking.y} width={parking.w} height={parking.h} fill="none" className="stroke-white/40" strokeDasharray="3 3" />
          <text x={parking.x + parking.w / 2} y={parking.y + parking.h / 2 + 3} textAnchor="middle" fontSize="9" className="fill-white/70">{parking.label}</text>
        </g>
      )}
      <path d={`M ${ex} 236 V 196 M ${ex - 6} 204 L ${ex} 196 L ${ex + 6} 204`} fill="none" className="stroke-highlight" strokeWidth="2" />
      <text x={ex} y={188} textAnchor="middle" fontSize="9" className="fill-highlight">Въезд</text>
    </svg>
  );
}