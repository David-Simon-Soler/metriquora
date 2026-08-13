import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  ...createPageMetadata({
    description:
      "Inventario actual de cookies y tecnologías de almacenamiento de Metriquora.",
    path: "/es/cookies",
    title: "Política de cookies",
  }),
  robots: { follow: true, index: false },
};

export default function CookiesPage() {
  return (
    <LegalPage
      summary="Inventario de cookies y tecnologías similares realmente utilizadas por la aplicación."
      title="Política de cookies"
    >
      <section aria-labelledby="current-use-title">
        <h2 id="current-use-title">Uso actual</h2>
        <p>
          El código actual de Metriquora no crea cookies propias o de terceros y
          no utiliza localStorage, sessionStorage ni IndexedDB. Tampoco carga
          Analytics, AdSense, píxeles, CMP ni otros sistemas de seguimiento.
        </p>
        <p>
          Por ese motivo no se muestra un banner de consentimiento: no existen
          ahora tecnologías no esenciales que aceptar o rechazar.
        </p>
      </section>

      <section aria-labelledby="inventory-title">
        <h2 id="inventory-title">Inventario verificado</h2>
        <div className="legal-table-wrap">
          <table>
            <caption>Cookies y almacenamiento utilizados por la aplicación</caption>
            <thead>
              <tr>
                <th scope="col">Tecnología</th>
                <th scope="col">Estado</th>
                <th scope="col">Finalidad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Cookies de aplicación</th>
                <td>Ninguna</td>
                <td>No se utilizan</td>
              </tr>
              <tr>
                <th scope="row">Almacenamiento local del navegador</th>
                <td>Ninguno</td>
                <td>No se utiliza</td>
              </tr>
              <tr>
                <th scope="row">Analytics o publicidad</th>
                <td>No integrados</td>
                <td>No se utilizan</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="platform-title">
        <h2 id="platform-title">Comprobación de producción</h2>
        <p>
          Las respuestas públicas de Vercel revisadas el 14 de agosto de 2026 no
          incluyeron una cabecera Set-Cookie. Esta observación puntual complementa
          la auditoría del código y deberá repetirse tras cada cambio de
          plataforma o integración. Si Vercel o un servicio futuro añadiera
          cookies u otra tecnología, el inventario y los controles deberán
          actualizarse antes de su activación.
        </p>
      </section>

      <section aria-labelledby="future-title">
        <h2 id="future-title">Cambios futuros</h2>
        <p>
          Analytics o publicidad no se cargarán anticipadamente. Si se aprueban,
          las tecnologías no esenciales quedarán bloqueadas por defecto hasta
          obtener el consentimiento que corresponda, con opciones equivalentes
          para aceptar, rechazar y cambiar la elección. Esta arquitectura está
          documentada, pero no implementada en la aplicación actual.
        </p>
      </section>

      <section aria-labelledby="browser-title">
        <h2 id="browser-title">Controles del navegador</h2>
        <p>
          Los navegadores permiten consultar, bloquear o eliminar cookies y
          datos de sitios desde su configuración. Esos controles son adicionales
          y no sustituyen el consentimiento previo cuando una tecnología lo
          requiera.
        </p>
      </section>

      <p className="legal-updated">Última verificación técnica: 14 de agosto de 2026.</p>
    </LegalPage>
  );
}
