import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner site-container">
        <Link
          className="site-brand"
          href="/es"
          aria-label="Metriquora, inicio"
        >
          <span className="site-brand__wordmark">METRIQUORA</span>
        </Link>
        <nav className="site-header__nav" aria-label="Navegación principal">
          <Link href="/es#calculators">Calculadoras</Link>
          <Link href="/es/campaign-profitability-simulator">Simulador</Link>
        </nav>
      </div>
    </header>
  );
}
