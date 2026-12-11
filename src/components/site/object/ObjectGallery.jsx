import { useState } from "react";

export default function ObjectGallery({ o }) {
  const [img, setImg] = useState(0);
  return (
    <div>
      <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-border bg-muted">
        <img src={o.gallery[img]} alt={o.title} loading="eager" fetchPriority="high" decoding="async" className="w-full h-full object-cover" />
        {o.renderIndexes.includes(img) && <span className="absolute bottom-3 left-3 rounded bg-ink/80 text-white px-2.5 py-1 text-xs">Визуализация проекта</span>}
        <span className="num absolute top-3 right-3 rounded bg-ink/70 text-white px-2 py-1 text-xs">{img + 1} / {o.gallery.length}</span>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
        {o.gallery.map((g, i) => (
          <button key={g} onClick={() => setImg(i)} aria-label={`Фото ${i + 1}`}
            className={`shrink-0 w-24 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-opacity ${i === img ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}>
            <img src={g} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}