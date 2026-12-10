export default function SpecTable({ title, rows }) {
  const visible = rows.filter(([, v]) => v);
  return (
    <section>
      <h2 className="text-2xl font-extrabold">{title}</h2>
      <dl className="mt-6 rounded-lg border border-border bg-card divide-y divide-border">
        {visible.map(([k, v]) => (
          <div key={k} className="grid sm:grid-cols-5 gap-1 sm:gap-4 px-5 py-3.5 text-sm">
            <dt className="sm:col-span-2 text-muted-foreground">{k}</dt>
            <dd className="sm:col-span-3 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}