import { BelowHero } from "@/components/layout/BelowHero";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <BelowHero>
        <ClientsMarquee />
        <Services />
      </BelowHero>
    </main>
  );
}