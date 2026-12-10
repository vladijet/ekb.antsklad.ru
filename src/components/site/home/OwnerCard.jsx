import { UserRound } from "lucide-react";
import CallButton from "@/components/site/CallButton";
import { PHONE, PHONE_HREF } from "@/lib/objects";

export default function OwnerCard() {
  return (
    <div>
      <div className="num text-xs font-medium tracking-widest text-primary">07 / СОБСТВЕННИК</div>
      <h2 className="mt-4 text-3xl md:text-[40px] md:leading-[1.1] font-extrabold">Кто отвечает за объект и сделку</h2>
      <div className="mt-10 rounded-lg border border-border bg-card p-7">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-md bg-muted flex items-center justify-center"><UserRound className="w-7 h-7 text-muted-foreground" strokeWidth={1.5} /></div>
          <div>
            <div className="font-heading text-lg font-bold">Собственник объектов</div>
            <span className="mt-1 inline-block rounded bg-primary/10 text-primary px-2 py-0.5 text-xs font-semibold">Прямой контакт без посредников</span>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Вы можете напрямую обсудить характеристики здания, документы и условия приобретения.</p>
        <a href={PHONE_HREF} className="num mt-6 block text-xl font-bold hover:text-primary">{PHONE}</a>
        <CallButton label="Написать или позвонить собственнику" className="mt-6 w-full h-12 px-5" />
      </div>
    </div>
  );
}