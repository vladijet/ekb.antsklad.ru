import { useEffect } from "react";
import { setPageSeo, HOME_SEO } from "@/lib/seo";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/site/Header";
import ContactBlock from "@/components/site/ContactBlock";
import ObjectGallery from "@/components/site/object/ObjectGallery";
import ObjectSummary from "@/components/site/object/ObjectSummary";
import SpecTable from "@/components/site/object/SpecTable";
import ObjectDocs from "@/components/site/object/ObjectDocs";
import ConstructionProgress from "@/components/site/object/ConstructionProgress";
import ObjectLocation from "@/components/site/object/ObjectLocation";
import { OBJECTS } from "@/lib/objects";

export default function ObjectPage() {
  const { slug } = useParams();
  const o = OBJECTS.find((x) => x.slug === slug);
  useEffect(() => {
    if (!o) return;
    const description = `${o.title}. Цена ${o.price} без НДС. Участок ${o.land}, мощность ${o.power}.`;
    setPageSeo({
      title: `${o.title} — AntSklad`,
      description,
      path: `/objects/${o.slug}`,
      image: o.cardCover,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Product",
        name: o.title,
        description,
        image: `https://antsklad1.base44.app${o.cardCover}`,
        offers: { "@type": "Offer", price: o.price.replace(/\D/g, ""), priceCurrency: "RUB", url: `https://antsklad1.base44.app/objects/${o.slug}` },
      },
    });
    return () => setPageSeo(HOME_SEO);
  }, [o]);
  if (!o) return <div className="min-h-screen p-10">Объект не найден. <Link to="/" className="text-primary underline">К объектам</Link></div>;
  const other = OBJECTS.find((x) => x.slug !== slug);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main className="max-w-7xl mx-auto px-5 md:px-10 pt-24 md:pt-28 pb-20 space-y-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 min-w-0"><ObjectGallery o={o} /></div>
          <div className="lg:col-span-5"><ObjectSummary o={o} /></div>
        </div>
        {!o.ready && <ConstructionProgress o={o} />}
        <div className="grid lg:grid-cols-2 gap-10">
          <SpecTable title={o.ready ? "Основные характеристики" : "Технические характеристики (проект)"} rows={o.mainSpecs} />
          <SpecTable title="Конструктив" rows={o.buildSpecs} />
        </div>
        <div className="grid lg:grid-cols-2 gap-10">
          <ObjectDocs o={o} />
          <ObjectLocation o={o} />
        </div>
        {other && (
          <Link to={`/objects/${other.slug}`} className="block rounded-lg border border-border bg-card p-6 hover:border-primary transition-colors">
            <div className="num text-xs text-muted-foreground">Второй объект · {other.lot}</div>
            <div className="mt-2 font-heading text-xl font-bold">{other.title} →</div>
          </Link>
        )}
      </main>
      <ContactBlock />
    </div>
  );
}