export default function ConstructionProgress({ o }) {
  return (
    <section id="progress" className="scroll-mt-20 grid md:grid-cols-2 gap-6">
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-2xl font-extrabold">Ход строительства</h2>
        <ol className="mt-6 space-y-3">
          {o.stages.map((s, i) => (
            <li key={s} className="flex gap-3 text-sm">
              <span className="num text-xs text-muted-foreground mt-0.5">0{i + 1}</span> {s}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted-foreground">Планируемое завершение — <span className="num font-semibold text-foreground">{o.readiness}</span></p>
      </div>
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-2xl font-extrabold">Условия приобретения на этапе строительства</h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{o.conditions}</p>
      </div>
    </section>
  );
}