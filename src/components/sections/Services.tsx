import { ServiceCard } from "@/components/ui/ServiceCard";
import { serviceGroups, servicesIntro } from "@/lib/services";
import "./Services.css";

export function Services() {
  return (
    <section className="services" id="servicios">
      <div className="services__container">
        <header className="services__header">
          <div className="services__header-main">
            <h2 className="services__title">
              {servicesIntro.title}{" "}
              <span className="services__title-muted">
                {servicesIntro.titleMuted}
              </span>
            </h2>
          </div>
          <p className="services__intro">{servicesIntro.description}</p>
        </header>

        <div className="services__grid">
          {serviceGroups.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
