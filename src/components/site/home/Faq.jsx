import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHead from "@/components/site/SectionHead";

const ITEMS = [
  ["Можно ли обсудить стоимость?", "Условия приобретения обсуждаются напрямую с собственником. Возможность изменения цены или специальных условий зависит от конкретного объекта, порядка расчётов и сроков выхода на сделку."],
  ["Цена указана с НДС или без НДС?", "Цены на сайте указаны без НДС. Порядок налогообложения и итоговая сумма сделки уточняются в зависимости от условий договора."],
  ["Какие виды деятельности разрешены?", "Возможность размещения конкретного бизнеса необходимо сверить с видом разрешённого использования участка и техническими характеристиками здания."],
  ["Когда будет готов объект на Толедова?", "Планируемая сдача — декабрь 2026. Ход работ и фотографии площадки обновляются в карточке объекта."],
  ["Можно ли изменить планировку или доработать здание?", "Для обоих объектов возможно увеличение площади за счёт второго этажа или строительства дополнительного здания на участке. Конкретные изменения и условия обсуждаются с собственником."],
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-card border-y border-border">
      <div className="max-w-4xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionHead eyebrow="08 / ЧАСТЫЕ ВОПРОСЫ" title="Что важно знать перед просмотром" />
        <Accordion type="single" collapsible className="mt-10">
          {ITEMS.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left font-heading text-base md:text-lg font-bold hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}