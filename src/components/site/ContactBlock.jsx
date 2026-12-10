import CallButton from "@/components/site/CallButton";
import { PHONE, PHONE_HREF } from "@/lib/objects";

export default function ContactBlock() {
  return (
    <footer id="contact" className="bg-blueprint text-ink-foreground">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <div className="num text-xs font-medium tracking-widest text-highlight">09 / ПРЯМОЙ КОНТАКТ</div>
          <h2 className="mt-4 text-3xl md:text-[44px] md:leading-[1.1] font-extrabold">Обсудите покупку напрямую с собственником</h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-white/70 max-w-2xl">
            Позвоните собственнику — он ответит на вопросы по объекту, документам и условиям сделки и договорится о просмотре в удобное время.
          </p>
        </div>
        <div className="lg:col-span-5 rounded-lg border border-white/10 bg-white/[0.03] p-7">
          <div className="text-xs text-white/50">Прямой номер собственника</div>
          <a href={PHONE_HREF} className="num mt-2 block text-2xl md:text-3xl font-bold hover:text-highlight">{PHONE}</a>
          <CallButton label="Позвонить собственнику" className="mt-6 w-full h-12 px-5" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/40">
          <span>© {new Date().getFullYear()} AntSklad</span>
          <span>Коммерческие здания · Екатеринбург</span>
        </div>
      </div>
    </footer>
  );
}