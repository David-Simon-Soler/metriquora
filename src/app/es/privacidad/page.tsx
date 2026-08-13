import type { Metadata } from "next";

import { LegalPage, LegalReviewNotice } from "@/components/legal/legal-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  ...createPageMetadata({
    description:
      "Información sobre el tratamiento de datos y la privacidad en Metriquora.",
    path: "/es/privacidad",
    title: "Política de privacidad",
  }),
  robots: { follow: true, index: false },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      summary="Qué datos procesa actualmente Metriquora, cuáles no recoge y cómo ejercer los derechos de protección de datos."
      title="Política de privacidad"
    >
      <LegalReviewNotice />

      <section aria-labelledby="controller-title">
        <h2 id="controller-title">Responsable del tratamiento</h2>
        <p>
          Responsable: David José Simón Soler. Contacto de privacidad y
          ejercicio de derechos: {" "}
          <a href="mailto:davidsimonsoler2002@gmail.com">
            davidsimonsoler2002@gmail.com
          </a>
          . Domicilio: Calle la Huerta, 12, 03300 Orihuela, Alicante, España.
        </p>
      </section>

      <section aria-labelledby="calculator-data-title">
        <h2 id="calculator-data-title">Datos de calculadoras y simulador</h2>
        <p>
          Los valores introducidos y los resultados calculados permanecen en el
          estado local de la página. Las fórmulas se ejecutan en el navegador y
          el código actual no envía esos valores mediante API, formularios de
          servidor, analítica ni otros servicios.
        </p>
        <p>
          La aplicación tampoco guarda esos valores en cookies, localStorage,
          sessionStorage ni IndexedDB. Al recargar o abandonar la página se
          pierde el estado del cálculo. No existen cuentas, perfiles, base de
          datos ni historial de escenarios.
        </p>
      </section>

      <section aria-labelledby="technical-data-title">
        <h2 id="technical-data-title">Datos técnicos de navegación</h2>
        <p>
          Metriquora se aloja y distribuye mediante Vercel. Al servir una
          solicitud, esta infraestructura puede procesar datos técnicos como la
          dirección IP, ubicación aproximada derivada de ella, fecha y hora,
          agente de usuario, host, ruta solicitada, estado HTTP y región de
          procesamiento. El repositorio no define logs propios, Log Drains ni
          su conservación.
        </p>
        <p>
          La documentación pública de Vercel describe información de tráfico y
          observabilidad, pero el plan, los servicios opcionales, la retención
          efectiva y las condiciones contractuales de esta cuenta no se afirman
          aquí porque no han sido verificados.
        </p>
      </section>

      <section aria-labelledby="purposes-title">
        <h2 id="purposes-title">Finalidades, base y conservación</h2>
        <p>
          Los inputs de cálculo no son tratados por el servidor de Metriquora y
          no tienen un plazo de conservación. Los datos técnicos se procesan
          para entregar el sitio, mantener su seguridad y diagnosticar
          incidencias. La determinación jurídica definitiva de este tratamiento
          y de su conservación queda sujeta a revisar la configuración y las
          condiciones efectivamente aplicables a la cuenta de Vercel.
        </p>
        <p>
          Actualmente no se realizan perfiles, decisiones automatizadas con
          efectos jurídicos, publicidad comportamental ni medición de audiencia.
        </p>
      </section>

      <section aria-labelledby="recipients-title">
        <h2 id="recipients-title">Destinatarios y transferencias</h2>
        <p>
          No se han integrado proveedores de analytics, publicidad, formularios
          o CRM. Vercel es el proveedor técnico de hosting y CDN. Su DPA público
          contempla subencargados y mecanismos para transferencias cuando resulte
          aplicable, pero no se afirma que un DPA concreto resulte aplicable a
          esta cuenta sin confirmar previamente su plan y acuerdo efectivo.
        </p>
      </section>

      <section aria-labelledby="rights-title">
        <h2 id="rights-title">Derechos</h2>
        <p>
          Cuando exista un tratamiento de datos personales, podrán ejercerse los
          derechos que correspondan —acceso, rectificación, supresión,
          oposición, limitación y portabilidad— ante el responsable. El canal
          operativo actual es {" "}
          <a href="mailto:davidsimonsoler2002@gmail.com">
            davidsimonsoler2002@gmail.com
          </a>
          .
          También puede presentarse una reclamación ante la autoridad de control
          competente; para el lanzamiento en España, la Agencia Española de
          Protección de Datos.
        </p>
      </section>

      <section aria-labelledby="changes-title">
        <h2 id="changes-title">Cambios en esta política</h2>
        <p>
          Esta política deberá actualizarse antes de añadir formularios,
          persistencia, analytics, publicidad, proveedores nuevos o cualquier
          tratamiento que cambie el inventario descrito.
        </p>
      </section>

      <p className="legal-updated">Última revisión técnica: 14 de agosto de 2026.</p>
    </LegalPage>
  );
}
