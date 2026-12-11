import { Link } from "react-router-dom";
import CallButton from "@/components/site/CallButton";
import { PHONE, PHONE_HREF } from "@/lib/objects";

const NAV = [
  ["Объекты", "catalog"],
  ["Сравнение", "compare"],
  ["Сделка и документы", "deal"],
  ["Вопросы", "faq"],
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img src="https://base44.app/api/apps/6b1a4275cbd56834f5490eb8/files/mp/public/6b1a4275cbd56834f5490eb8/d182052844416302364539bf93c40254_logo-orange.svg" alt="AntSklad" className="h-[22px] md:h-[26px] w-auto" />
          <span className="hidden 2xl:block text-[11px] leading-tight text-muted-foreground border-l border-border pl-3">Коммерческие здания<br />Екатеринбург</span>
        </Link>
        <nav className="hidden lg:flex gap-5 whitespace-nowrap text-sm font-medium text-muted-foreground">
          {NAV.map(([label, id]) => <a key={id} href={`/#${id}`} className="hover:text-foreground transition-colors">{label}</a>)}
        </nav>
        <div className="flex items-center gap-5">
          <a href={PHONE_HREF} className="hidden md:block text-right leading-tight">
            <span className="num block text-sm font-bold">{PHONE}</span>
            <span className="block text-[11px] text-muted-foreground">Прямой номер собственника</span>
          </a>
          <CallButton label="Связаться с собственником" className="hidden sm:inline-flex h-10 px-4 text-sm" />
          <CallButton label="Позвонить" className="sm:hidden h-9 px-3 text-xs" iconClass="w-3.5 h-3.5" />
        </div>
      </div>
    </header>
  );
}