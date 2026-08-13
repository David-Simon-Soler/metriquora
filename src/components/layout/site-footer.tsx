import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner site-container">
        <p className="site-footer__identity">
          <strong>METRIQUORA</strong>
          <span>Entiende los números detrás de tus campañas.</span>
        </p>
        <nav className="site-footer__legal" aria-label="Información legal">
          <Link href="/es/aviso-legal">Aviso legal</Link>
          <Link href="/es/privacidad">Privacidad</Link>
          <Link href="/es/cookies">Cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
