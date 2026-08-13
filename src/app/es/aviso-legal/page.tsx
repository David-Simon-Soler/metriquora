import type { Metadata } from "next";

import { LegalPage, LegalReviewNotice } from "@/components/legal/legal-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  ...createPageMetadata({
    description:
      "Información legal, condiciones de uso y datos del responsable de Metriquora.",
    path: "/es/aviso-legal",
    title: "Aviso legal",
  }),
  robots: { follow: true, index: false },
};

export default function LegalNoticePage() {
  return (
    <LegalPage
      summary="Información sobre el responsable del sitio y las condiciones de uso de las herramientas de Metriquora."
      title="Aviso legal"
    >
      <LegalReviewNotice />

      <section aria-labelledby="owner-title">
        <h2 id="owner-title">Identificación del responsable</h2>
        <dl className="legal-data">
          <div>
            <dt>Titular</dt>
            <dd>David José Simón Soler</dd>
          </div>
          <div>
            <dt>NIF</dt>
            <dd>29525867P</dd>
          </div>
          <div>
            <dt>Domicilio</dt>
            <dd>Calle la Huerta, 12, 03300 Orihuela, Alicante, España</dd>
          </div>
          <div>
            <dt>Correo electrónico</dt>
            <dd>
              <a href="mailto:davidsimonsoler2002@gmail.com">
                davidsimonsoler2002@gmail.com
              </a>
            </dd>
          </div>
          <div>
            <dt>Teléfono</dt>
            <dd>
              <a href="tel:+34654249039">654 249 039</a>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="purpose-title">
        <h2 id="purpose-title">Objeto del sitio</h2>
        <p>
          Metriquora ofrece calculadoras gratuitas y un simulador para ayudar a
          comprender métricas de campañas digitales. Los cálculos se basan en
          los datos y supuestos introducidos por cada persona y tienen carácter
          informativo y educativo.
        </p>
      </section>

      <section aria-labelledby="use-title">
        <h2 id="use-title">Condiciones de uso</h2>
        <p>
          La persona usuaria debe emplear el sitio de forma lícita y comprobar
          que los datos, unidades y supuestos utilizados son adecuados para su
          caso. Metriquora no sustituye asesoramiento financiero, contable,
          jurídico ni una evaluación profesional de campañas.
        </p>
        <p>
          Se procura mantener fórmulas y contenidos claros, pero no se garantiza
          que una estimación prediga resultados futuros ni que sea adecuada para
          una decisión concreta. La disponibilidad puede interrumpirse por
          mantenimiento, incidencias o cambios técnicos.
        </p>
      </section>

      <section aria-labelledby="rights-title">
        <h2 id="rights-title">Propiedad intelectual</h2>
        <p>
          La marca, los textos, el código, el diseño y los demás recursos del
          sitio están protegidos por la normativa de propiedad intelectual e
          industrial y pertenecen a sus respectivos titulares. Salvo en los
          casos permitidos por la ley o por una licencia aplicable, su
          reproducción, distribución, transformación o explotación requiere la
          autorización correspondiente.
        </p>
      </section>

      <section aria-labelledby="liability-title">
        <h2 id="liability-title">Responsabilidad y enlaces externos</h2>
        <p>
          Las herramientas ofrecen estimaciones basadas en los valores y
          supuestos introducidos. El titular no garantiza resultados comerciales
          futuros ni la idoneidad de una estimación para una decisión concreta.
          Nada de lo publicado constituye asesoramiento financiero, contable o
          jurídico.
        </p>
        <p>
          Cuando el sitio incluya enlaces a recursos externos, se facilitarán
          como referencia. Sus contenidos, disponibilidad y políticas dependen
          de sus respectivos responsables.
        </p>
      </section>

      <section aria-labelledby="law-title">
        <h2 id="law-title">Legislación aplicable</h2>
        <p>
          Este sitio se opera desde España y se rige por la normativa española
          que resulte aplicable. Cualquier controversia se resolverá conforme a
          las reglas legales de competencia, sin limitar los derechos ni los
          fueros imperativos que correspondan a consumidores y usuarios.
        </p>
      </section>

      <p className="legal-updated">Última revisión técnica: 14 de agosto de 2026.</p>
    </LegalPage>
  );
}
