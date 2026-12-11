import { useState } from "react";
import { Phone } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { PHONE, PHONE_HREF } from "@/lib/objects";

const VARIANTS = {
  primary: "bg-primary text-primary-foreground hover:bg-highlight",
  outline: "border border-ink/20 text-ink hover:border-ink",
  outlineDark: "border border-white/25 text-ink-foreground hover:border-white",
};

export default function CallButton({ className = "", iconClass = "w-4 h-4", label = "Позвонить", variant = "primary", icon = true }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ${VARIANTS[variant]} ${className}`}>
        {icon && <Phone className={iconClass} />} {label}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border rounded-lg text-center">
          <DialogTitle className="font-heading text-lg">Прямой номер собственника</DialogTitle>
          <p className="mt-2 num text-2xl md:text-3xl font-bold">{PHONE}</p>
          <a href={PHONE_HREF} className="mt-4 flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-primary-foreground font-semibold transition-colors hover:bg-highlight">
            <Phone className="w-5 h-5" /> Позвонить
          </a>
        </DialogContent>
      </Dialog>
    </>
  );
}