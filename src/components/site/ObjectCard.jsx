import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import StatusBadge from "@/components/site/StatusBadge";
import CallButton from "@/components/site/CallButton";

export default function ObjectCard({ o }) {
  const specs = o.cardSpecs.filter(([, v]) => v);
  return (
    <article className="flex flex-col rounded-lg border border-border bg-card overflow-hidden">
      <Link to={`/objects/${o.slug}`} className="group relative block aspect-[16/10] overflow-hidden bg-muted">
        <img src={o.cardCover} alt={o.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="num rounded bg-ink/90 text-white px-2.5 py-1 text-xs">{o.lot}</span>
          <StatusBadge o={o} solid />
        </div>
        {o.renderIndexes.includes(0) && <span className="absolute bottom-3 left-3 rounded bg-ink/80 text-white px-2.5 py-1 text-xs">Визуализация проекта</span>}
      </Link>
      <div className="flex flex-col flex-1 p-6 md:p-7">
        <div className="text-sm text-muted-foreground">{o.district}</div>
        <h3 className="mt-1.5 text-xl md:text-2xl font-bold">{o.cardName}</h3>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {specs.map(([k, v]) => (
            <div key={k} className="rounded border border-border bg-background/60 p-3">
              <div className="text-[11px] leading-tight text-muted-foreground">{k}</div>
              <div className="num mt-1.5 text-sm font-bold">{v}</div>
            </div>
          ))}
        </div>
        <ul className="mt-5 space-y-2 text-sm">
          {o.bullets.map((b) => <li key={b} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" />{b}</li>)}
        </ul>
        <div className="mt-auto pt-6">
          <div className="num text-2xl font-bold">{o.price} <span className="text-sm font-normal text-muted-foreground">без НДС ({o.pricePerM})</span></div>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <Link to={`/objects/${o.slug}`} className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-ink text-ink-foreground text-sm font-semibold transition-colors hover:bg-primary">
              {o.cardCta} <ArrowRight className="w-4 h-4" />
            </Link>
            <CallButton label="Обсудить с собственником" variant="outline" className="h-11 px-5 text-sm" icon={false} />
          </div>
        </div>
      </div>
    </article>
  );
}