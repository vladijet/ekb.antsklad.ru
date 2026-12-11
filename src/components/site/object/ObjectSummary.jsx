import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CallButton from "@/components/site/CallButton";
import StatusBadge from "@/components/site/StatusBadge";

export default function ObjectSummary({ o }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="w-4 h-4" /> Назад к двум объектам</Link>
        <span className="num text-xs text-muted-foreground">|</span>
        <span className="num text-xs font-medium">{o.lot}</span>
        <StatusBadge o={o} />
      </div>
      <h1 className="mt-6 text-3xl md:text-[42px] md:leading-[1.1] font-extrabold">{o.title}</h1>
      <p className="mt-5 text-base leading-relaxed text-muted-foreground">{o.description}</p>
      <div className="mt-7 rounded-lg border border-border bg-card p-5">
        <div className="num text-3xl font-bold text-primary">{o.price}</div>
        <div className="num mt-1 text-xs text-muted-foreground">без НДС · ориентировочно {o.pricePerM.replace("~", "")}</div>
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <CallButton label={o.primaryCta} className="h-12 px-5" icon={false} />
        {o.ready
          ? <CallButton label={o.secondaryCta} variant="outline" className="h-12 px-5" icon={false} />
          : <a href="#progress" className="inline-flex items-center justify-center h-12 px-5 rounded-full border border-ink/20 font-semibold hover:border-ink transition-colors">{o.secondaryCta}</a>}
      </div>
    </div>
  );
}