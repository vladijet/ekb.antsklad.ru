import { useState } from "react";
import { PHONE, PHONE_HREF } from "@/lib/objects";

let isRevealed = false;

export default function MaskedPhone({ className = "", fadeClass = "from-foreground/60 to-foreground/0" }) {
  const [revealed, setRevealed] = useState(isRevealed);
  const reveal = () => {
    isRevealed = true;
    setRevealed(true);
  };
  return (
    <a href={PHONE_HREF} onMouseEnter={reveal} className={className}>
      {revealed ? PHONE : (
        <>
          {PHONE.slice(0, 9)}
          <span className={`bg-gradient-to-r bg-clip-text text-transparent ${fadeClass}`}>{PHONE.slice(9, -1)}</span>
        </>
      )}
    </a>
  );
}