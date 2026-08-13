import { BelowHero } from "@/components/layout/BelowHero";
import { Footer } from "@/components/layout/Footer";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { Hero } from "@/components/sections/Hero";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <BelowHero>
        <ClientsMarquee />
        <Services />
        <ManifestoSection />
        <Footer />
      </BelowHero>
    </main>
  );
}