import OwnerCard from "@/components/site/home/OwnerCard";

const STEPS = [
  ["Разговор с собственником", "Вы рассказываете, для каких задач рассматриваете здание. Собственник отвечает на вопросы по объекту, стоимости, техническим параметрам и условиям."],
  ["Просмотр объекта", "Согласовываем удобное время и показываем здание, земельный участок, подъездные пути и инженерную инфраструктуру."],
  ["Проверка документов", "Передаём документы на здание, участок и коммуникации для юридической проверки вашей командой и отвечаем на технические вопросы."],
  ["Сделка и передача", "Согласовываем договор и порядок расчётов, регистрируем переход права собственности и оформляем акт приёма-передачи объекта."],
];

export default function DealProcess() {
  return (
    <section id="deal" className="scroll-mt-16 max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-14">
      <div className="lg:col-span-7">
        <div className="num text-xs font-medium tracking-widest text-primary">06 / ПОРЯДОК РАБОТЫ</div>
        <h2 className="mt-4 text-3xl md:text-[40px] md:leading-[1.1] font-extrabold">От первого разговора до передачи объекта</h2>
        <ol className="mt-10 border-l border-border">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="relative pl-8 pb-9 last:pb-0">
              <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary" />
              <div className="num text-xs text-muted-foreground">0{i + 1}</div>
              <h3 className="mt-1 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground max-w-xl">{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="lg:col-span-5"><OwnerCard /></div>
    </section>
  );
}