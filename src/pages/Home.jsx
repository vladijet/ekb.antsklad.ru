import Header from "@/components/site/Header";
import Hero from "@/components/site/home/Hero";
import Catalog from "@/components/site/home/Catalog";
import Comparison from "@/components/site/home/Comparison";
import Benefits from "@/components/site/Benefits";
import UseCases from "@/components/site/UseCases";
import DealProcess from "@/components/site/home/DealProcess";
import Faq from "@/components/site/home/Faq";
import ContactBlock from "@/components/site/ContactBlock";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <Catalog />
      <Comparison />
      <Benefits />
      <UseCases />
      <DealProcess />
      <Faq />
      <ContactBlock />
    </div>
  );
}