import CallButton from "@/components/site/CallButton";
import HeroLots from "@/components/site/home/HeroLots";
import { PHONE, PHONE_HREF } from "@/lib/objects";

const STATS = [
  ["Стоимость", "от 105 млн ₽", "без НДС · здание + земля"],
  ["Мощность", "145–200 кВт", "под производство и склад"],
  ["Земельные участки", "14 и 27 сот.", "в собственности"],
];

export default function Hero() {
  return (
    <section className="bg-blueprint text-ink-foreground pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded border border-white/15 px-3 py-1.5 text-xs text-white/70">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Екатеринбург · Верх-Исетский район (ВИЗ) · Без комиссии брокеров
          </div>
          <h1 className="mt-6 text-[34px] leading-[1.08] md:text-[56px] md:leading-[1.04] font-extrabold">
            Отдельно стоящие здания с землёй в собственности для склада и производства
          </h1>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-white/70 max-w-2xl">
            Два собственных объекта в черте Екатеринбурга: готовое здание 806 м² на Пилотной, 11 и строящееся 509 м² на Толедова. Электрическая мощность до 200 кВт, своя огороженная территория для разворота фур, полный пакет документов для проверки до сделки.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 rounded-md overflow-hidden">
            {STATS.map(([k, v, s]) => (
              <div key={k} className="bg-ink/90 p-4">
                <div className="text-xs text-white/50">{k}</div>
                <div className="num mt-1.5 text-xl font-bold text-highlight">{v}</div>
                <div className="mt-1 text-xs text-white/50">{s}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <CallButton label="Обсудить объект с собственником" className="h-12 px-6" icon={false} />
            <CallButton label="Записаться на просмотр" variant="outlineDark" className="h-12 px-6" icon={false} />
          </div>
          <p className="mt-6 text-sm text-white/50">
            Прямая связь: <a href={PHONE_HREF} className="num text-white hover:text-highlight">{PHONE}</a>
          </p>
        </div>
        <div className="lg:col-span-5"><HeroLots /></div>
      </div>
    </section>
  );
}