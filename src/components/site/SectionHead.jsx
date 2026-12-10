export default function SectionHead({ eyebrow, title, lead, dark = false }) {
  return (
    <div className="max-w-3xl">
      <div className="num text-xs font-medium tracking-widest text-primary">{eyebrow}</div>
      <h2 className="mt-4 text-3xl md:text-[44px] md:leading-[1.1] font-extrabold">{title}</h2>
      {lead && <p className={`mt-5 text-base md:text-lg leading-relaxed ${dark ? "text-ink-foreground/70" : "text-muted-foreground"}`}>{lead}</p>}
    </div>
  );
}