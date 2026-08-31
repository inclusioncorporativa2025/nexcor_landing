import type { Metadata } from "next";
import { BelowHero } from "@/components/layout/BelowHero";
import { Footer } from "@/components/layout/Footer";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { Hero } from "@/components/sections/Hero";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { Services } from "@/components/sections/Services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "IA, Automatización y Software a Medida para Empresas",
  description:
    "Digitaliza tu empresa con NexCor: inteligencia artificial, automatización de procesos, CRM, desarrollo web y software a medida. Consultoría tecnológica en España.",
  path: "/",
});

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
