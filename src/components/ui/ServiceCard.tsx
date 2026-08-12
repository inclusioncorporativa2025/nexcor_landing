import type { ServiceGroup } from "@/lib/services";
import "./ServiceCard.css";

type ServiceCardProps = {
  service: ServiceGroup;
};

function ServiceIcon({ type }: { type: ServiceGroup["icon"] }) {
  switch (type) {
    case "code":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M8 8L4 12L8 16M16 8L20 12L16 16M14 4L10 20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5 19H8M16 19H19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "management":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 18V10M10 18V6M16 18V12M22 18V8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "security":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L20 7V12C20 16.5 16.5 19.8 12 21C7.5 19.8 4 16.5 4 12V7L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "growth":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 16L9 11L13 15L20 8M20 8V13M20 8H15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "support":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 8V12L15 14M12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card" id={service.id}>
      <div className="service-card__tab">
        <span className="service-card__index">{service.index}</span>
      </div>

      <div className="service-card__body">
        <span className="service-card__shine" aria-hidden="true" />
        <span className="service-card__glow" aria-hidden="true" />
        <span className="service-card__fold" aria-hidden="true" />

        <div className="service-card__icon">
          <ServiceIcon type={service.icon} />
        </div>

        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__description">{service.description}</p>

        <ul className="service-card__list">
          {service.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
