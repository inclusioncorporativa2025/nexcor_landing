import { ParticleMesh } from "@/components/ui/ParticleMesh";
import "./BelowHero.css";

type BelowHeroProps = {
  children: React.ReactNode;
};

export function BelowHero({ children }: BelowHeroProps) {
  return (
    <div className="below-hero">
      <ParticleMesh />
      <div className="below-hero__grid" aria-hidden="true" />
      <div className="below-hero__content">{children}</div>
    </div>
  );
}
