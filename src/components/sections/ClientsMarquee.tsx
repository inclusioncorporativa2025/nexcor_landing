"use client";

import Image from "next/image";
import { useInViewport } from "@/hooks/useInViewport";
import "./ClientsMarquee.css";

const clients: { id: string; name: string; logo?: string }[] = [
  { id: "innova", name: "Grupo Innova" },
  { id: "technova", name: "TechNova" },
  { id: "logistica-sur", name: "Logística Sur" },
  { id: "finanzas-plus", name: "Finanzas Plus" },
  { id: "medicare", name: "MediCare Digital" },
  { id: "retail-forward", name: "Retail Forward" },
  { id: "energia-norte", name: "Energía Norte" },
  { id: "constructora-alfa", name: "Constructora Alfa" },
];

const label = "Empresas que ya han trabajado con nosotros";

const rowSecondary = [
  ...clients.slice(4),
  ...clients.slice(0, 4),
];

type MarqueeRowProps = {
  items: typeof clients;
  reverse?: boolean;
  duration?: number;
};

function MarqueeRow({ items, reverse = false, duration = 46 }: MarqueeRowProps) {
  return (
    <div className="clients-marquee__viewport">
      <div
        className={`clients-marquee__track${reverse ? " clients-marquee__track--reverse" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="clients-marquee__group">
          {items.map((client) => (
            <div key={client.id} className="clients-marquee__item">
              {client.logo ? (
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={120}
                  height={40}
                  className="clients-marquee__logo"
                />
              ) : (
                <span className="clients-marquee__name">{client.name}</span>
              )}
            </div>
          ))}
        </div>
        <div className="clients-marquee__group" aria-hidden="true">
          {items.map((client) => (
            <div key={`${client.id}-clone`} className="clients-marquee__item">
              {client.logo ? (
                <Image
                  src={client.logo}
                  alt=""
                  width={120}
                  height={40}
                  className="clients-marquee__logo"
                  aria-hidden
                />
              ) : (
                <span className="clients-marquee__name">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClientsMarquee() {
  const { ref: sectionRef, isInViewport } = useInViewport<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className={`clients-marquee${isInViewport ? "" : " clients-marquee--paused"}`}
      aria-label={label}
    >
      <div className="clients-marquee__container">
        <p className="clients-marquee__label">{label}</p>

        <div className="clients-marquee__rows">
          <MarqueeRow items={clients} duration={48} />
          <MarqueeRow items={rowSecondary} reverse duration={54} />
        </div>
      </div>
    </section>
  );
}
