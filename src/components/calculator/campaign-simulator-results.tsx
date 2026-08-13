import { Metric } from "@/components/ui/metric";
import type {
  CampaignSimulatorValue,
  DefinedMetric,
} from "@/domain/campaign-simulator/types";
import {
  formatExpectedCount,
  formatFixedEuroAmount,
  formatFixedPercentage,
} from "@/lib/format/es-format";
import { formatRoasMultiple } from "@/lib/format/roas-format";

type CampaignSimulatorResultsProps = {
  result: CampaignSimulatorValue;
};

function formatRatio(metric: DefinedMetric): string {
  return `${formatRoasMultiple(metric.value)}x`;
}

export function CampaignSimulatorResults({
  result,
}: CampaignSimulatorResultsProps) {
  const profitTone =
    result.profit > 0 ? "success" : result.profit < 0 ? "danger" : "neutral";
  const profitDescription =
    result.profit > 0
      ? "El beneficio bruto supera la inversión publicitaria y los costes adicionales."
      : result.profit < 0
        ? "El beneficio bruto no cubre la inversión publicitaria y los costes adicionales."
        : "El beneficio bruto cubre exactamente la inversión y los costes adicionales.";

  return (
    <div className="simulator-results">
      <div className="simulator-results__primary">
        <Metric
          description={profitDescription}
          id="simulator-profit"
          label="Beneficio estimado"
          tone={profitTone}
          value={formatFixedEuroAmount(result.profit)}
        />
        <p className="simulator-results__primary-note">
          Incluye margen bruto, inversión publicitaria y costes adicionales.
        </p>
      </div>

      <section
        className="simulator-metric-group simulator-metric-group--profitability"
        aria-labelledby="profitability-metrics-title"
      >
        <h3 id="profitability-metrics-title">Métricas de rentabilidad</h3>
        <div className="simulator-metric-grid">
          {result.roas.status === "defined" ? (
            <Metric
              description="Ingresos estimados por cada euro de inversión publicitaria."
              id="simulator-roas"
              label="ROAS"
              value={formatRatio(result.roas)}
            />
          ) : (
            <Metric
              description="ROAS requiere una inversión publicitaria mayor que 0."
              id="simulator-roas"
              label="ROAS"
              value="No aplicable"
            />
          )}

          {result.roi.status === "defined" ? (
            <Metric
              description="Beneficio estimado dividido entre los costes totales."
              id="simulator-roi"
              label="ROI"
              value={formatFixedPercentage(result.roi.value)}
            />
          ) : (
            <Metric
              description="ROI requiere unos costes totales mayores que 0."
              id="simulator-roi"
              label="ROI"
              value="No aplicable"
            />
          )}

          {result.breakEvenRoas.status === "defined" ? (
            <Metric
              description="ROAS mínimo para cubrir los costes con este margen."
              id="simulator-break-even-roas"
              label="Break-even ROAS"
              value={formatRatio(result.breakEvenRoas)}
            />
          ) : (
            <Metric
              description={
                result.breakEvenRoas.reason === "AD_SPEND_ZERO"
                  ? "El break-even ROAS requiere una inversión publicitaria mayor que 0."
                  : "El break-even ROAS requiere un margen bruto mayor que 0."
              }
              id="simulator-break-even-roas"
              label="Break-even ROAS"
              value="No aplicable"
            />
          )}
        </div>
      </section>

      <section
        className="simulator-metric-group simulator-metric-group--funnel"
        aria-labelledby="funnel-metrics-title"
      >
        <h3 id="funnel-metrics-title">Embudo estimado</h3>
        <div className="simulator-metric-grid simulator-metric-grid--two">
          <Metric
            description="Volumen esperado según la inversión y el CPC."
            id="simulator-clicks"
            label="Clics estimados"
            value={formatExpectedCount(result.clicks)}
          />
          <Metric
            description="Valor esperado; puede contener decimales y no es un conteo observado."
            id="simulator-conversions"
            label="Conversiones esperadas"
            value={formatExpectedCount(result.expectedConversions)}
          />
        </div>
      </section>

      <section
        className="simulator-metric-group simulator-metric-group--economics"
        aria-labelledby="economics-metrics-title"
      >
        <h3 id="economics-metrics-title">Economía del escenario</h3>
        <div className="simulator-metric-grid simulator-metric-grid--two">
          <Metric
            description="Conversiones esperadas multiplicadas por el ticket medio."
            id="simulator-revenue"
            label="Ingresos estimados"
            value={formatFixedEuroAmount(result.revenue)}
          />
          <Metric
            description="Ingresos estimados después de aplicar el margen bruto."
            id="simulator-gross-profit"
            label="Beneficio bruto"
            value={formatFixedEuroAmount(result.grossProfit)}
          />
          <Metric
            description="Inversión publicitaria más costes adicionales."
            id="simulator-total-costs"
            label="Costes totales"
            value={formatFixedEuroAmount(result.totalCosts)}
          />
          {result.cpa.status === "defined" ? (
            <Metric
              description="Inversión publicitaria por conversión esperada."
              id="simulator-cpa"
              label="CPA"
              value={formatFixedEuroAmount(result.cpa.value)}
            />
          ) : (
            <Metric
              description="CPA requiere al menos una conversión esperada."
              id="simulator-cpa"
              label="CPA"
              value="No aplicable"
            />
          )}
        </div>
      </section>
    </div>
  );
}
