import { useState } from "react";
import { Link } from "react-router-dom";
import CallButton from "@/components/site/CallButton";
import { PHONE, PHONE_HREF } from "@/lib/objects";

const NAV = [
  ["Объекты", "catalog"],
  ["Сравнение", "compare"],
  ["Сделка и документы", "deal"],
  ["Вопросы", "faq"],
];

const COUNTER_IDS = [115070595];
let isTracked = false;

function trackPhoneHover() {
  const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isDesktop && !isTracked && typeof window.ym === 'function') {
    COUNTER_IDS.forEach((id) => window.ym(id, 'reachGoal', 'hover_tel_number_header_desktop'));
    isTracked = true;
  }
}

let isRevealed = false;

export default function Header() {
  const [revealed, setRevealed] = useState(isRevealed);
  const onPhoneHover = () => {
    trackPhoneHover();
    isRevealed = true;
    setRevealed(true);
  };
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img src="/images/logo-orange.svg" width="379" height="61" fetchpriority="high" alt="AntSklad" className="h-[22px] md:h-[26px] w-auto" />
          <span className="hidden 2xl:block text-[11px] leading-tight text-muted-foreground border-l border-border pl-3">Коммерческие здания<br />Екатеринбург</span>
        </Link>
        <nav className="hidden lg:flex gap-5 whitespace-nowrap text-sm font-medium text-muted-foreground">
          {NAV.map(([label, id]) => <a key={id} href={`/#${id}`} className="hover:text-foreground transition-colors">{label}</a>)}
        </nav>
        <div className="flex items-center gap-5">
          <a href={PHONE_HREF} onMouseEnter={onPhoneHover} className="hidden md:block text-right leading-tight">
            <span className="num block text-sm font-bold">
              {revealed ? PHONE : (
                <>
                  {PHONE.slice(0, 9)}
                  <span className="bg-gradient-to-r from-foreground/60 to-foreground/0 bg-clip-text text-transparent">{PHONE.slice(9, -1)}</span>
                </>
              )}
            </span>
            <span className="block text-[11px] text-muted-foreground">Прямой номер собственника</span>
          </a>
          <CallButton label="Позвонить" className="md:hidden h-9 px-3 text-xs" iconClass="w-3.5 h-3.5" />
        </div>
      </div>
    </header>
  );
}