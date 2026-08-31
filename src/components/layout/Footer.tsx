import Image from "next/image";
import Link from "next/link";
import "./Footer.css";

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  {
    label: "Productos",
    href: "https://timecor.es",
    external: true,
  },
  { label: "Contacto", href: "mailto:info@nexcor.es" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Pie de página">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="footer__logo-link" href="#inicio" aria-label="NexCor">
              <span className="footer__logo-stack">
                <Image
                  src="/images/nexcor-mark.png"
                  alt=""
                  width={72}
                  height={48}
                  className="footer__logo-mark"
                  aria-hidden
                />
                <Image
                  src="/images/nexcor-logo.png"
                  alt="NexCor"
                  width={168}
                  height={36}
                  className="footer__logo-wordmark"
                />
              </span>
            </a>
            <p className="footer__tagline">
              Tecnología e inteligencia artificial para empresas que quieren
              crecer.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Enlaces del pie de página">
            <ul className="footer__links">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="footer__link"
                    href={link.href}
                    {...(link.external
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© {year} NexCor</p>
          <div className="footer__legal-links">
            <Link className="footer__legal" href="/privacidad">
              Privacidad
            </Link>
            <Link className="footer__legal" href="/condiciones">
              Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
