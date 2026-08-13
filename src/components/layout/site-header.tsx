import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner site-container">
        <Link className="site-brand" href="/es" aria-label="MarketingCalc, inicio">
          MarketingCalc
        </Link>
        <span className="site-header__context">Herramientas de marketing</span>
      </div>
    </header>
  );
}
