import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import StatusBadge from "@/components/site/StatusBadge";
import { OBJECTS } from "@/lib/objects";

export default function ComparisonMobile({ rows }) {
  const [active, setActive] = useState(0);
  const o = OBJECTS[active];
  return (
    <div className="mt-10 md:hidden">
      <div className="flex flex-wrap gap-2" role="tablist">
        {OBJECTS.map((x, i) => (
          <button key={x.slug} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${i === active ? "bg-ink text-ink-foreground" : "bg-background text-muted-foreground hover:text-foreground"}`}>
            ул. {x.street}
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-background p-5">
        <StatusBadge o={o} />
        <dl className="mt-4">
          {rows.map(([label, key]) => (
            <div key={key} className="flex items-start justify-between gap-4 border-t border-border py-3 first:border-t-0">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className={`num text-sm font-semibold text-right ${key === "price" ? "text-primary" : ""}`}>{o[key]}</dd>
            </div>
          ))}
        </dl>
        <Link to={`/objects/${o.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Карточка объекта <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}