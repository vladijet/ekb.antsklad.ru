import SectionHead from "@/components/site/SectionHead";
import ObjectCard from "@/components/site/ObjectCard";
import { OBJECTS } from "@/lib/objects";

export default function Catalog() {
  return (
    <section id="catalog" className="scroll-mt-16 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
      <SectionHead
        eyebrow="01 / ОБЪЕКТЫ В ПРОДАЖЕ"
        title="Два коммерческих здания в Екатеринбурге"
        lead="Не агентство и не витрина чужих объявлений. Продаём два собственных объекта: один полностью готов к работе, второй возводится на ул. Толедова."
      />
      <div className="mt-12 grid lg:grid-cols-2 gap-6">
        {OBJECTS.map((o) => <ObjectCard key={o.slug} o={o} />)}
      </div>
    </section>
  );
}