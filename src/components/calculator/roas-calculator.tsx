"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Metric } from "@/components/ui/metric";
import { calculateRoas } from "@/domain/roas/calculate";
import type { RoasError } from "@/domain/roas/types";
import { formatEuroAmount, formatPercentage } from "@/lib/format/es-format";
import { formatRoasMultiple } from "@/lib/format/roas-format";
import { parseEsNumber } from "@/lib/parsing/parse-es-number";

type FormField = "adSpend" | "revenue";
type FormErrors = Partial<Record<FormField, string>>;

function parseErrorMessage(field: FormField, isEmpty: boolean): string {
  if (isEmpty) {
    return field === "adSpend"
      ? "Introduce la inversión publicitaria."
      : "Introduce los ingresos atribuibles.";
  }

  return "Introduce un importe válido.";
}

function calculationErrorMessage(error: RoasError): string {
  switch (error.code) {
    case "AD_SPEND_ZERO":
      return "Introduce una inversión publicitaria mayor que 0.";
    case "AD_SPEND_NEGATIVE":
      return "La inversión publicitaria no puede ser negativa.";
    case "REVENUE_NEGATIVE":
      return "Los ingresos no pueden ser negativos.";
    case "AD_SPEND_NOT_FINITE":
    case "REVENUE_NOT_FINITE":
      return "Introduce un importe válido.";
    case "RESULT_NOT_FINITE":
      return "No se puede calcular el ROAS con estos importes.";
  }
}

export function RoasCalculator() {
  const [adSpend, setAdSpend] = useState("");
  const [revenue, setRevenue] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string>();
  const [ratio, setRatio] = useState<number>();
  const adSpendRef = useRef<HTMLInputElement>(null);
  const revenueRef = useRef<HTMLInputElement>(null);

  function resetResult() {
    setRatio(undefined);
    setFormError(undefined);
  }

  function clearFieldError(field: FormField) {
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function focusFirstInvalidField(field: FormField) {
    requestAnimationFrame(() => {
      const input = field === "adSpend" ? adSpendRef.current : revenueRef.current;
      input?.focus();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAdSpend = parseEsNumber(adSpend);
    const parsedRevenue = parseEsNumber(revenue);
    const parsingErrors: FormErrors = {};

    if (!parsedAdSpend.ok) {
      parsingErrors.adSpend = parseErrorMessage(
        "adSpend",
        parsedAdSpend.error === "EMPTY",
      );
    }

    if (!parsedRevenue.ok) {
      parsingErrors.revenue = parseErrorMessage(
        "revenue",
        parsedRevenue.error === "EMPTY",
      );
    }

    if (!parsedAdSpend.ok || !parsedRevenue.ok) {
      setErrors(parsingErrors);
      setFormError(undefined);
      setRatio(undefined);
      focusFirstInvalidField(!parsedAdSpend.ok ? "adSpend" : "revenue");
      return;
    }

    const calculation = calculateRoas({
      adSpend: parsedAdSpend.value,
      revenue: parsedRevenue.value,
    });

    if (!calculation.ok) {
      const domainErrors: FormErrors = {};
      let nextFormError: string | undefined;

      for (const error of calculation.errors) {
        if (error.field === "form") {
          nextFormError = calculationErrorMessage(error);
        } else {
          domainErrors[error.field] = calculationErrorMessage(error);
        }
      }

      setErrors(domainErrors);
      setFormError(nextFormError);
      setRatio(undefined);

      if (domainErrors.adSpend || domainErrors.revenue) {
        const firstInvalidField = domainErrors.adSpend ? "adSpend" : "revenue";
        focusFirstInvalidField(firstInvalidField);
      }
      return;
    }

    setErrors({});
    setFormError(undefined);
    setRatio(calculation.value.ratio);
  }

  return (
    <div className="calculator-shell">
      <form className="calculator-form" noValidate onSubmit={handleSubmit}>
        <div className="panel-heading">
          <p className="type-label">Datos de campaña</p>
          <h2>Introduce tus importes</h2>
        </div>

        <div className="field-stack">
          <Field
            autoComplete="off"
            error={errors.adSpend}
            helperText="Acepta formatos como 1.000,50 o 1000,50."
            id="roas-ad-spend"
            inputMode="decimal"
            label="Inversión publicitaria"
            name="adSpend"
            onChange={(event) => {
              setAdSpend(event.target.value);
              clearFieldError("adSpend");
              resetResult();
            }}
            ref={adSpendRef}
            spellCheck={false}
            type="text"
            unit={{ label: "euros", symbol: "€" }}
            value={adSpend}
          />
          <Field
            autoComplete="off"
            error={errors.revenue}
            helperText="Ingresos que atribuyes a esa inversión publicitaria."
            id="roas-revenue"
            inputMode="decimal"
            label="Ingresos atribuibles a publicidad"
            name="revenue"
            onChange={(event) => {
              setRevenue(event.target.value);
              clearFieldError("revenue");
              resetResult();
            }}
            ref={revenueRef}
            spellCheck={false}
            type="text"
            unit={{ label: "euros", symbol: "€" }}
            value={revenue}
          />
        </div>

        <Button type="submit">Calcular ROAS</Button>
      </form>

      <section className="calculator-result" aria-labelledby="roas-result-title">
        <p className="type-label" id="roas-result-title">
          Resultado
        </p>

        {ratio === undefined ? (
          <div
            className="calculator-result__empty"
            role={formError ? "alert" : "status"}
          >
            <p>{formError ?? "Introduce ambos importes y pulsa «Calcular ROAS»."}</p>
            {Object.keys(errors).length > 0 ? (
              <p>Revisa los campos indicados para continuar.</p>
            ) : null}
          </div>
        ) : (
          <div className="calculator-result__value">
            <Metric
              description={`Por cada ${formatEuroAmount(1)} invertido en publicidad se generan ${formatEuroAmount(ratio)} en ingresos atribuibles.`}
              id="roas-result"
              label="ROAS"
              unit="x"
              value={formatRoasMultiple(ratio)}
            />
            <p className="metric-secondary">
              <span>Equivalencia porcentual</span>
              <strong>{formatPercentage(ratio)}</strong>
            </p>
          </div>
        )}

        <p className="result-note">
          El ROAS relaciona ingresos e inversión publicitaria. No incluye margen
          ni otros costes y no equivale al ROI.
        </p>
      </section>
    </div>
  );
}
