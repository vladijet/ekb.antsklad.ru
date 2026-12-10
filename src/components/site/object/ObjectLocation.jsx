import { MapPin, ExternalLink } from "lucide-react";

export default function ObjectLocation({ o }) {
  const ll = o.coords.join(",");
  return (
    <section>
      <h2 className="text-2xl font-extrabold">Расположение и подъездные пути</h2>
      <p className="mt-4 text-sm text-muted-foreground">Адрес: <span className="text-foreground font-medium">{o.address}</span></p>
      {o.distance && <p className="mt-1 text-sm text-muted-foreground">{o.distance}</p>}
      {o.metro.length > 0 && (
        <ul className="mt-3 num text-xs text-muted-foreground space-y-1">{o.metro.map((m) => <li key={m}>м. {m}</li>)}</ul>
      )}
      <iframe title="Карта" loading="lazy" className="mt-6 w-full h-[400px] rounded-lg border border-border" src={`https://yandex.ru/map-widget/v1/?ll=${ll}&pt=${ll},pm2rdl&z=16`} />
      <a href={`https://yandex.ru/maps/?pt=${ll}&z=17&l=map`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-highlight">
        <MapPin className="w-4 h-4" /> Открыть в Яндекс Картах <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </section>
  );
}