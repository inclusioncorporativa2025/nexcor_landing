import Image from "next/image";
import Link from "next/link";
import "./Footer.css";

const footerProducts = [
  { label: "TimeCor", href: "https://timecor.es" },
  { label: "NormaCor", href: "https://nexcor.es" },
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
              <li>
                <a className="footer__link" href="#inicio">
                  Inicio
                </a>
              </li>
              <li>
                <a className="footer__link" href="#servicios">
                  Servicios
                </a>
              </li>

              <li className="footer__dropdown">
                <details className="footer__products">
                  <summary className="footer__link footer__link--summary">
                    Productos
                  </summary>
                  <ul className="footer__submenu">
                    {footerProducts.map((product) => (
                      <li key={product.label}>
                        <a
                          className="footer__submenu-link"
                          href={product.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {product.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>

              <li>
                <a className="footer__link" href="mailto:info@nexcor.es">
                  Contacto
                </a>
              </li>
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
