import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner site-container">
        <Link
          className="site-brand"
          href="/es"
          aria-label="Metriquora"
        >
          {/* The approved 1.6 KB SVG needs no image optimization pipeline. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="site-brand__logo"
            height="128"
            src="/brand/metriquora-logo-horizontal.svg"
            width="550"
          />
        </Link>
        <nav className="site-header__nav" aria-label="Navegación principal">
          <Link href="/es#calculators">Calculadoras</Link>
          <Link href="/es/campaign-profitability-simulator">Simulador</Link>
        </nav>
      </div>
    </header>
  );
}
