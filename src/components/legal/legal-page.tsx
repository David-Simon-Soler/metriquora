import type { ReactNode } from "react";
import Link from "next/link";

type LegalPageProps = {
  children: ReactNode;
  summary: string;
  title: string;
};

export function LegalPage({ children, summary, title }: LegalPageProps) {
  return (
    <main className="legal-page">
      <article>
        <header className="legal-page__header site-container">
          <nav className="breadcrumb" aria-label="Migas de pan">
            <ol>
              <li>
                <Link href="/es">Inicio</Link>
              </li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <p className="eyebrow">Información legal</p>
          <h1>{title}</h1>
          <p className="legal-page__summary">{summary}</p>
        </header>
        <div className="legal-content site-container">{children}</div>
      </article>
    </main>
  );
}

export function LegalReviewNotice() {
  return (
    <aside className="legal-draft" aria-labelledby="legal-draft-title">
      <h2 id="legal-draft-title">Revisión jurídica pendiente</h2>
      <p>
        Este texto refleja el estado técnico y los datos confirmados del sitio,
        pero no sustituye una revisión jurídica profesional adaptada a la
        actividad y a sus mercados.
      </p>
    </aside>
  );
}
