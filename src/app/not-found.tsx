import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="landing site-container">
      <section className="landing__content" aria-labelledby="not-found-title">
        <p className="landing__eyebrow">Error 404</p>
        <h1 id="not-found-title">Esta página no existe.</h1>
        <p className="landing__summary">
          Comprueba la dirección o vuelve al inicio de MarketingCalc.
        </p>
        <p>
          <Link href="/es">Volver al inicio</Link>
        </p>
      </section>
    </main>
  );
}
