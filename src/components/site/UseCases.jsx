import { Warehouse, Factory, Wrench, KeyRound } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";

const ITEMS = [
  [Warehouse, "Склад и логистика", "Для хранения товаров, организации приёмки и отгрузки. Возможность использования зависит от планировки, высоты помещений, ворот, площадки и подъездных путей."],
  [Factory, "Производство и мастерские", "Для размещения производственных процессов и оборудования, которым требуется собственное помещение и электрическая мощность до 200 кВт."],
  [Wrench, "Сервисные компании", "Для технических центров, мастерских и других сервисных форматов — при соответствии деятельности разрешённому использованию участка и характеристикам здания."],
  [KeyRound, "Бизнес, уходящий от аренды", "Собственное здание и земельный участок дают контроль над помещением, планировкой и долгосрочными расходами без зависимости от арендодателя."],
];

export default function UseCases() {
  return (
    <section className="bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionHead
          eyebrow="05 / СЦЕНАРИИ ИСПОЛЬЗОВАНИЯ"
          title="Для каких задач подойдут здания"
          lead="Возможность размещения конкретного вида деятельности определяется ВРИ участка и техническими параметрами выбранного лота."
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map(([Icon, title, text]) => (
            <div key={title} className="rounded-lg border border-border bg-background p-6">
              <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}