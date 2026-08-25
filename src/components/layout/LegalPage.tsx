import Link from "next/link";
import "./LegalPage.css";

type LegalPageProps = {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
};

export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <div className="legal-page">
      <div className="legal-page__glow" aria-hidden="true" />
      <header className="legal-page__header">
        <Link className="legal-page__back" href="/">
          ← Volver a Nexcor
        </Link>
        <p className="legal-page__eyebrow">Documento legal</p>
        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__updated">Última actualización: {updatedAt}</p>
      </header>
      <article className="legal-page__content">{children}</article>
      <footer className="legal-page__footer">
        <nav className="legal-page__nav" aria-label="Enlaces legales">
          <Link href="/privacidad">Política de privacidad</Link>
          <Link href="/condiciones">Condiciones de servicio</Link>
          <a href="mailto:info@nexcor.es">info@nexcor.es</a>
        </nav>
      </footer>
    </div>
  );
}
