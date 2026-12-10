export default function StatusBadge({ o, solid = false }) {
  const cls = o.ready
    ? solid ? "bg-success text-white" : "bg-success/15 text-success"
    : solid ? "bg-warning text-ink" : "bg-warning/15 text-warning";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold ${cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" /> {o.statusLabel}
    </span>
  );
}