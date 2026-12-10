import { FileText } from "lucide-react";
import CallButton from "@/components/site/CallButton";

export default function ObjectDocs({ o }) {
  return (
    <section>
      <h2 className="text-2xl font-extrabold">{o.ready ? "Документы для предварительной проверки" : "Документы по объекту"}</h2>
      <ul className="mt-6 rounded-lg border border-border bg-card divide-y divide-border">
        {o.docs.map((d) => (
          <li key={d} className="flex items-start gap-3 px-5 py-3.5 text-sm">
            <FileText className="w-4 h-4 mt-0.5 shrink-0 text-primary" strokeWidth={1.75} /> {d}
          </li>
        ))}
      </ul>
      <CallButton label="Запросить документы у собственника" variant="outline" className="mt-5 h-11 px-5 text-sm" icon={false} />
    </section>
  );
}