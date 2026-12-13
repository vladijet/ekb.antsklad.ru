import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { OBJECTS } from "@/lib/objects";
import SitePlan from "@/components/site/home/SitePlan";
import StatusBadge from "@/components/site/StatusBadge";

export default function HeroLots() {
  const [active, setActive] = useState(0);
  const o = OBJECTS[active];
  return (
    <div className="rounded-2xl bg-white/[0.04] backdrop-blur-sm">
      <div className="grid grid-cols-2 border-b border-white/10" role="tablist">
        {OBJECTS.map((x, i) => (
          <button key={x.slug} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
            className={`num text-xs md:text-sm py-3.5 px-3 text-left transition-colors border-b-2 -mb-px ${i === active ? "border-primary text-white" : "border-transparent text-white/50 hover:text-white/80"}`}>
            {x.street}
          </button>
        ))}
      </div>
      <div className="p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <StatusBadge o={o} />
          <span className="num shrink-0 whitespace-nowrap text-xs md:text-sm text-white/70">{o.area} · {o.land}</span>
        </div>
        <div className="mt-5 rounded-xl border border-white/10 bg-ink/60 p-3">
          {o.slug === "toledova"
            ? <img src="https://base44.app/api/apps/6b1a4275cbd56834f5490eb8/files/mp/public/6b1a4275cbd56834f5490eb8/f8e18cc6e6e0fa575d4c2e1796de4154_toledova-plan-v2.svg" alt={o.planCaption} className="w-full h-auto rounded-lg" />
            : o.slug === "pilotnaya-11"
            ? <img src="https://base44.app/api/apps/6b1a4275cbd56834f5490eb8/files/mp/public/6b1a4275cbd56834f5490eb8/0c873de72c829a64f32147000a0490cc_pilotnaya-plan.svg" alt={o.planCaption} className="w-full h-auto rounded-lg" />
            : <SitePlan key={o.slug} plan={o.plan} label={o.planCaption} />}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-white/50">{o.planCaption}. Схема условная.</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="num text-2xl font-bold text-highlight">{o.price}</div>
            <div className="num text-xs text-white/50 mt-1">без НДС · {o.pricePerM}</div>
          </div>
          <Link to={`/objects/${o.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-highlight transition-colors">
            Карточка объекта <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}