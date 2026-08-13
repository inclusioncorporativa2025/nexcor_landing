import { ClientStories } from "@/components/sections/ClientStories";
import { Manifesto } from "@/components/sections/Manifesto";
import "./ManifestoSection.css";

export function ManifestoSection() {
  return (
    <section className="manifesto-section" aria-label="Manifiesto y testimonios">
      <Manifesto />
      <ClientStories />
    </section>
  );
}
