import { Link } from "react-router-dom";
import SectionHead from "@/components/site/SectionHead";
import StatusBadge from "@/components/site/StatusBadge";
import { OBJECTS } from "@/lib/objects";
import ComparisonMobile from "@/components/site/home/ComparisonMobile";

const ROWS = [
  ["Площадь здания", "area"],
  ["Земельный участок", "land"],
  ["Электрическая мощность", "power"],
  ["Высота", "height"],
  ["Ворота", "gates"],
  ["Готовность", "readiness"],
  ["Цена без НДС", "price"],
  ["Цена за м²", "pricePerM"],
];

export default function Comparison() {
  return (
    <section id="compare" className="scroll-mt-16 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionHead eyebrow="02 / СРАВНЕНИЕ ПАРАМЕТРОВ" title="Какой из двух объектов подходит под вашу задачу" />
        <ComparisonMobile rows={ROWS} />
        <div className="mt-12 hidden md:block overflow-x-auto rounded-lg">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-background">
                <th className="text-left font-medium text-muted-foreground p-4 w-1/3">Параметр</th>
                {OBJECTS.map((o) => (
                  <th key={o.slug} className="text-left p-4 align-top">
                    <Link to={`/objects/${o.slug}`} className="font-heading text-base font-bold hover:text-primary">{o.street}</Link>
                    <div className="mt-2"><StatusBadge o={o} /></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, key]) => (
                <tr key={key} className="border-t border-border">
                  <td className="p-4 text-muted-foreground">{label}</td>
                  {OBJECTS.map((o) => <td key={o.slug} className={`num p-4 font-semibold ${key === "price" ? "text-primary" : ""}`}>{o[key]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}