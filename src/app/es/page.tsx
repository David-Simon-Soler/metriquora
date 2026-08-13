import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Herramientas de marketing gratuitas",
  description:
    "MarketingCalc está preparando calculadoras gratuitas, rápidas y transparentes para marketing digital.",
};

export default function SpanishHomePage() {
  return (
    <main className="landing site-container">
      <section className="landing__content" aria-labelledby="landing-title">
        <p className="landing__eyebrow">Herramientas de marketing</p>
        <h1 id="landing-title">Decisiones más claras, números más útiles.</h1>
        <p className="landing__summary">
          MarketingCalc reunirá calculadoras gratuitas, rápidas y transparentes
          para entender campañas y tomar mejores decisiones de negocio.
        </p>
        <p className="landing__status" role="status">
          Fundación técnica preparada. La primera calculadora llegará en una
          fase posterior.
        </p>
      </section>
    </main>
  );
}
