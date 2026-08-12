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

export function ClientsMarquee() {
  const items = [...clients, ...clients];
  const { ref: sectionRef, isInViewport } = useInViewport<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className={`clients-marquee${isInViewport ? "" : " clients-marquee--paused"}`}
      aria-label={label}
    >
      <div className="clients-marquee__container">
        <p className="clients-marquee__label">{label}</p>

        <div className="clients-marquee__viewport">
          <div className="clients-marquee__track">
            {items.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="clients-marquee__item"
                aria-hidden={index >= clients.length}
              >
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
        </div>
      </div>
    </section>
  );
}
