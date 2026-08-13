"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Metric } from "@/components/ui/metric";
import { calculateCpa } from "@/domain/cpa/calculate";
import type { CpaError } from "@/domain/cpa/types";
import { formatCpaAmount } from "@/lib/format/cpa-format";
import { parseEsNumber } from "@/lib/parsing/parse-es-number";

type FormField = "adSpend" | "conversions";
type FormErrors = Partial<Record<FormField, string>>;

function parseErrorMessage(field: FormField, isEmpty: boolean): string {
  if (isEmpty) {
    return field === "adSpend"
      ? "Introduce la inversión publicitaria."
      : "Introduce el número de conversiones.";
  }

  return field === "adSpend"
    ? "Introduce un importe válido."
    : "Introduce un número entero válido.";
}

function calculationErrorMessage(error: CpaError): string {
  switch (error.code) {
    case "AD_SPEND_NEGATIVE":
      return "La inversión publicitaria no puede ser negativa.";
    case "CONVERSIONS_NEGATIVE":
      return "Las conversiones no pueden ser negativas.";
    case "CONVERSIONS_ZERO":
      return "Introduce un número de conversiones mayor que 0.";
    case "CONVERSIONS_NOT_INTEGER":
      return "Las conversiones deben ser un número entero.";
    case "AD_SPEND_NOT_FINITE":
      return "Introduce un importe válido.";
    case "CONVERSIONS_NOT_FINITE":
      return "Introduce un número entero válido.";
    case "RESULT_NOT_FINITE":
      return "No se puede calcular el CPA con estos datos.";
  }
}

export function CpaCalculator() {
  const [adSpend, setAdSpend] = useState("");
  const [conversions, setConversions] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string>();
  const [costPerAcquisition, setCostPerAcquisition] = useState<number>();
  const adSpendRef = useRef<HTMLInputElement>(null);
  const conversionsRef = useRef<HTMLInputElement>(null);

  function resetResult() {
    setCostPerAcquisition(undefined);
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
      const input =
        field === "adSpend" ? adSpendRef.current : conversionsRef.current;
      input?.focus();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAdSpend = parseEsNumber(adSpend);
    const parsedConversions = parseEsNumber(conversions);
    const parsingErrors: FormErrors = {};

    if (!parsedAdSpend.ok) {
      parsingErrors.adSpend = parseErrorMessage(
        "adSpend",
        parsedAdSpend.error === "EMPTY",
      );
    }

    if (!parsedConversions.ok) {
      parsingErrors.conversions = parseErrorMessage(
        "conversions",
        parsedConversions.error === "EMPTY",
      );
    }

    if (!parsedAdSpend.ok || !parsedConversions.ok) {
      setErrors(parsingErrors);
      setFormError(undefined);
      setCostPerAcquisition(undefined);
      focusFirstInvalidField(!parsedAdSpend.ok ? "adSpend" : "conversions");
      return;
    }

    const calculation = calculateCpa({
      adSpend: parsedAdSpend.value,
      conversions: parsedConversions.value,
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
      setCostPerAcquisition(undefined);

      if (domainErrors.adSpend || domainErrors.conversions) {
        focusFirstInvalidField(
          domainErrors.adSpend ? "adSpend" : "conversions",
        );
      }
      return;
    }

    setErrors({});
    setFormError(undefined);
    setCostPerAcquisition(calculation.value.costPerAcquisition);
  }

  return (
    <div className="calculator-shell">
      <form className="calculator-form" noValidate onSubmit={handleSubmit}>
        <div className="panel-heading">
          <p className="type-label">Datos de campaña</p>
          <h2>Introduce tus datos</h2>
        </div>

        <div className="field-stack">
          <Field
            autoComplete="off"
            error={errors.adSpend}
            helperText="Acepta formatos como 1.000,50 o 1000,50."
            id="cpa-ad-spend"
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
            error={errors.conversions}
            helperText="Introduce un número entero mayor que 0."
            id="cpa-conversions"
            inputMode="numeric"
            label="Conversiones"
            name="conversions"
            onChange={(event) => {
              setConversions(event.target.value);
              clearFieldError("conversions");
              resetResult();
            }}
            ref={conversionsRef}
            spellCheck={false}
            type="text"
            value={conversions}
          />
        </div>

        <Button type="submit">Calcular CPA</Button>
      </form>

      <section className="calculator-result" aria-labelledby="cpa-result-title">
        <p className="type-label" id="cpa-result-title">
          Resultado
        </p>

        {costPerAcquisition === undefined ? (
          <div
            className="calculator-result__empty"
            role={formError ? "alert" : "status"}
          >
            <p>
              {formError ??
                "Introduce la inversión y las conversiones y pulsa «Calcular CPA»."}
            </p>
            {Object.keys(errors).length > 0 ? (
              <p>Revisa los campos indicados para continuar.</p>
            ) : null}
          </div>
        ) : (
          <div className="calculator-result__value">
            <Metric
              description={`Cada conversión te cuesta ${formatCpaAmount(costPerAcquisition)} de media.`}
              id="cpa-result"
              label="CPA"
              value={formatCpaAmount(costPerAcquisition)}
            />
          </div>
        )}

        <p className="result-note">
          CPA = inversión publicitaria ÷ conversiones. Su interpretación depende
          de qué acción hayas definido como conversión.
        </p>
      </section>
    </div>
  );
}
