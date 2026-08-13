"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useRef, useState } from "react";

import { CampaignSimulatorResults } from "@/components/calculator/campaign-simulator-results";
import { useCalculatorState } from "@/components/calculator/use-calculator-state";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { calculateCampaignScenario } from "@/domain/campaign-simulator/calculate";
import type {
  CampaignSimulatorError,
  CampaignSimulatorField,
  CampaignSimulatorValue,
} from "@/domain/campaign-simulator/types";
import { parseEsNumber } from "@/lib/parsing/parse-es-number";
import { parseEsPercentage } from "@/lib/parsing/parse-es-percentage";

type FormValues = Record<CampaignSimulatorField, string>;
type FormErrors = Partial<Record<CampaignSimulatorField, string>>;

const initialValues: FormValues = {
  adSpend: "",
  cpc: "",
  conversionRate: "",
  averageOrderValue: "",
  grossMargin: "",
  additionalCosts: "",
};

const fieldOrder: CampaignSimulatorField[] = [
  "adSpend",
  "cpc",
  "conversionRate",
  "averageOrderValue",
  "grossMargin",
  "additionalCosts",
];

const emptyMessages: Record<CampaignSimulatorField, string> = {
  adSpend: "Introduce la inversión publicitaria.",
  cpc: "Introduce el CPC esperado.",
  conversionRate: "Introduce la tasa de conversión esperada.",
  averageOrderValue: "Introduce el ticket medio.",
  grossMargin: "Introduce el margen bruto.",
  additionalCosts: "Introduce los costes adicionales; utiliza 0 si no existen.",
};

function calculationErrorMessage(error: CampaignSimulatorError): string {
  switch (error.code) {
    case "AD_SPEND_NEGATIVE":
      return "La inversión publicitaria no puede ser negativa.";
    case "AD_SPEND_NOT_FINITE":
      return "Introduce un importe válido.";
    case "CPC_NOT_POSITIVE":
      return "Introduce un CPC mayor que 0.";
    case "CPC_NOT_FINITE":
      return "Introduce un CPC válido.";
    case "CONVERSION_RATE_OUT_OF_RANGE":
      return "La tasa de conversión debe estar entre 0 % y 100 %.";
    case "CONVERSION_RATE_NOT_FINITE":
      return "Introduce un porcentaje válido.";
    case "AVERAGE_ORDER_VALUE_NEGATIVE":
      return "El ticket medio no puede ser negativo.";
    case "AVERAGE_ORDER_VALUE_NOT_FINITE":
      return "Introduce un ticket medio válido.";
    case "GROSS_MARGIN_OUT_OF_RANGE":
      return "El margen bruto debe estar entre 0 % y 100 %.";
    case "GROSS_MARGIN_NOT_FINITE":
      return "Introduce un porcentaje válido.";
    case "ADDITIONAL_COSTS_NEGATIVE":
      return "Los costes adicionales no pueden ser negativos.";
    case "ADDITIONAL_COSTS_NOT_FINITE":
      return "Introduce un importe válido.";
    case "RESULT_NOT_FINITE":
    case "RESULT_OUT_OF_RANGE":
      return "No se puede simular el escenario con magnitudes tan extremas.";
  }
}

export function CampaignProfitabilitySimulator() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const state = useCalculatorState<CampaignSimulatorField, CampaignSimulatorValue>();
  const adSpendRef = useRef<HTMLInputElement>(null);
  const cpcRef = useRef<HTMLInputElement>(null);
  const conversionRateRef = useRef<HTMLInputElement>(null);
  const averageOrderValueRef = useRef<HTMLInputElement>(null);
  const grossMarginRef = useRef<HTMLInputElement>(null);
  const additionalCostsRef = useRef<HTMLInputElement>(null);

  const refs = {
    adSpend: adSpendRef,
    cpc: cpcRef,
    conversionRate: conversionRateRef,
    averageOrderValue: averageOrderValueRef,
    grossMargin: grossMarginRef,
    additionalCosts: additionalCostsRef,
  };

  function focusField(field: CampaignSimulatorField) {
    requestAnimationFrame(() => refs[field].current?.focus());
  }

  function handleChange(
    field: CampaignSimulatorField,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    state.clearFieldError(field);
    state.resetResult();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = {
      adSpend: parseEsNumber(values.adSpend),
      cpc: parseEsNumber(values.cpc),
      conversionRate: parseEsPercentage(values.conversionRate),
      averageOrderValue: parseEsNumber(values.averageOrderValue),
      grossMargin: parseEsPercentage(values.grossMargin),
      additionalCosts: parseEsNumber(values.additionalCosts),
    };
    const parsingErrors: FormErrors = {};

    for (const field of fieldOrder) {
      const result = parsed[field];
      if (!result.ok) {
        parsingErrors[field] =
          result.error === "EMPTY"
            ? emptyMessages[field]
            : field === "conversionRate" || field === "grossMargin"
              ? "Introduce un porcentaje válido."
              : "Introduce un importe válido.";
      }
    }

    const firstParsingError = fieldOrder.find((field) => parsingErrors[field]);
    if (firstParsingError) {
      state.showErrors(parsingErrors);
      focusField(firstParsingError);
      return;
    }

    if (
      !parsed.adSpend.ok ||
      !parsed.cpc.ok ||
      !parsed.conversionRate.ok ||
      !parsed.averageOrderValue.ok ||
      !parsed.grossMargin.ok ||
      !parsed.additionalCosts.ok
    ) {
      return;
    }

    const calculation = calculateCampaignScenario({
      adSpend: parsed.adSpend.value,
      cpc: parsed.cpc.value,
      conversionRate: parsed.conversionRate.value,
      averageOrderValue: parsed.averageOrderValue.value,
      grossMargin: parsed.grossMargin.value,
      additionalCosts: parsed.additionalCosts.value,
    });

    if (!calculation.ok) {
      const domainErrors: FormErrors = {};
      let formError: string | undefined;

      for (const error of calculation.errors) {
        if (error.field === "form") {
          formError = calculationErrorMessage(error);
        } else {
          domainErrors[error.field] = calculationErrorMessage(error);
        }
      }

      state.showErrors(domainErrors, formError);
      const firstDomainError = fieldOrder.find((field) => domainErrors[field]);
      if (firstDomainError) focusField(firstDomainError);
      return;
    }

    state.showResult(calculation.value);
  }

  return (
    <div className="simulator-shell">
      <form className="simulator-form" noValidate onSubmit={handleSubmit}>
        <div className="panel-heading">
          <p className="type-label">Supuestos del escenario</p>
          <h2>Introduce tus estimaciones</h2>
          <p>Todos los campos son obligatorios. El cálculo se ejecuta al enviar.</p>
        </div>

        <div className="simulator-input-groups">
          <fieldset className="simulator-input-group">
            <legend>Adquisición</legend>
            <div className="simulator-field-grid">
              <Field
                autoComplete="off"
                error={state.errors.adSpend}
                helperText="Importe que destinarás a publicidad."
                id="simulator-ad-spend"
                inputMode="decimal"
                label="Inversión publicitaria"
                name="adSpend"
                onChange={(event) => handleChange("adSpend", event)}
                placeholder="Ej. 1.000"
                ref={adSpendRef}
                spellCheck={false}
                type="text"
                unit={{ label: "euros", symbol: "€" }}
                value={values.adSpend}
              />
              <Field
                autoComplete="off"
                error={state.errors.cpc}
                helperText="Coste medio esperado de cada clic."
                id="simulator-cpc"
                inputMode="decimal"
                label="CPC"
                name="cpc"
                onChange={(event) => handleChange("cpc", event)}
                placeholder="Ej. 0,50"
                ref={cpcRef}
                spellCheck={false}
                type="text"
                unit={{ label: "euros por clic", symbol: "€ / clic" }}
                value={values.cpc}
              />
              <Field
                autoComplete="off"
                error={state.errors.conversionRate}
                helperText="Escribe 5 para representar un 5 %."
                id="simulator-conversion-rate"
                inputMode="decimal"
                label="Tasa de conversión"
                name="conversionRate"
                onChange={(event) => handleChange("conversionRate", event)}
                placeholder="Ej. 5"
                ref={conversionRateRef}
                spellCheck={false}
                type="text"
                unit={{ label: "porcentaje", symbol: "%" }}
                value={values.conversionRate}
              />
            </div>
          </fieldset>

          <fieldset className="simulator-input-group">
            <legend>Economía</legend>
            <div className="simulator-field-grid">
              <Field
                autoComplete="off"
                error={state.errors.averageOrderValue}
                helperText="Ingreso medio atribuible por conversión."
                id="simulator-average-order-value"
                inputMode="decimal"
                label="Ticket medio"
                name="averageOrderValue"
                onChange={(event) => handleChange("averageOrderValue", event)}
                placeholder="Ej. 50"
                ref={averageOrderValueRef}
                spellCheck={false}
                type="text"
                unit={{ label: "euros por conversión", symbol: "€" }}
                value={values.averageOrderValue}
              />
              <Field
                autoComplete="off"
                error={state.errors.grossMargin}
                helperText="Escribe 40 para representar un margen del 40 %."
                id="simulator-gross-margin"
                inputMode="decimal"
                label="Margen bruto"
                name="grossMargin"
                onChange={(event) => handleChange("grossMargin", event)}
                placeholder="Ej. 40"
                ref={grossMarginRef}
                spellCheck={false}
                type="text"
                unit={{ label: "porcentaje", symbol: "%" }}
                value={values.grossMargin}
              />
              <Field
                autoComplete="off"
                error={state.errors.additionalCosts}
                helperText="Agencia, creatividades, herramientas u otros costes directamente asociados a la campaña."
                id="simulator-additional-costs"
                inputMode="decimal"
                label="Costes adicionales"
                name="additionalCosts"
                onChange={(event) => handleChange("additionalCosts", event)}
                placeholder="Ej. 200"
                ref={additionalCostsRef}
                spellCheck={false}
                type="text"
                unit={{ label: "euros", symbol: "€" }}
                value={values.additionalCosts}
              />
            </div>
          </fieldset>
        </div>

        <Button type="submit">Simular campaña</Button>
      </form>

      <section
        className="simulator-result-panel"
        aria-live="polite"
        aria-labelledby="simulator-result-title"
      >
        <p className="type-label" id="simulator-result-title">
          Resultado del escenario
        </p>
        {state.result === undefined ? (
          <div
            className="simulator-result-panel__empty"
            role={state.formError ? "alert" : "status"}
          >
            <p>
              {state.formError ??
                "Introduce tus seis estimaciones y pulsa «Simular campaña»."}
            </p>
            {Object.keys(state.errors).length > 0 ? (
              <p>Revisa los campos indicados para continuar.</p>
            ) : null}
          </div>
        ) : (
          <CampaignSimulatorResults result={state.result} />
        )}
      </section>
    </div>
  );
}
