import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Metric } from "@/components/ui/metric";

export const metadata: Metadata = {
  title: "Herramientas de marketing gratuitas",
  description:
    "MarketingCalc está preparando calculadoras gratuitas, rápidas y transparentes para marketing digital.",
};

export default function SpanishHomePage() {
  return (
    <main>
      <section className="hero site-container" aria-labelledby="page-title">
        <p className="eyebrow">Sistema visual · Phase 2</p>
        <h1 className="type-display" id="page-title">
          Métricas claras para decisiones mejores.
        </h1>
        <p className="hero__summary">
          Una interfaz analítica, rápida y transparente para entender el
          rendimiento de marketing sin ruido innecesario.
        </p>
      </section>

      <section className="showcase section-space" aria-labelledby="preview-title">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Primitivas principales</p>
              <h2 id="preview-title">Vista previa de una herramienta</h2>
            </div>
            <p className="section-heading__note">
              Ejemplo estático. La lógica ROAS se implementará en Phase 3.
            </p>
          </div>

          <div className="tool-preview">
            <div className="tool-preview__inputs">
              <div className="panel-heading">
                <p className="type-label">Datos de campaña</p>
                <h3>Introduce tus métricas</h3>
              </div>

              <div className="field-stack">
                <Field
                  defaultValue="1.000"
                  helperText="Importe total destinado a publicidad."
                  id="preview-ad-spend"
                  inputMode="decimal"
                  label="Inversión publicitaria"
                  readOnly
                  type="text"
                  unit={{ label: "euros", symbol: "€" }}
                />
                <Field
                  defaultValue="4.000"
                  helperText="Ingresos atribuidos a la campaña."
                  id="preview-revenue"
                  inputMode="decimal"
                  label="Ingresos generados"
                  readOnly
                  type="text"
                  unit={{ label: "euros", symbol: "€" }}
                />
              </div>

              <Button disabled>Calcular ROAS</Button>
            </div>

            <div className="tool-preview__result">
              <p className="type-label">Resultado principal</p>
              <Metric
                description="Por cada 1 € invertido se generan 4 € de ingresos."
                id="preview-roas"
                label="ROAS"
                unit="x"
                value="4,00"
              />
              <p className="result-note">
                Los resultados futuros mostrarán fórmula, unidades y supuestos
                sin redondear valores intermedios.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="state-sample section-space site-container" aria-labelledby="states-title">
        <div className="state-sample__copy">
          <p className="eyebrow">Estados accesibles</p>
          <h2 id="states-title">Feedback junto al dato</h2>
          <p>
            Las unidades, ayudas y validaciones permanecen asociadas al campo y
            no dependen únicamente del color.
          </p>
        </div>
        <div className="state-sample__field">
          <Field
            defaultValue="0"
            error="El importe debe ser mayor que 0."
            helperText="Muestra estática del estado de error."
            id="preview-invalid-amount"
            inputMode="decimal"
            label="Importe de ejemplo"
            readOnly
            type="text"
            unit={{ label: "euros", symbol: "€" }}
          />
        </div>
      </section>
    </main>
  );
}
