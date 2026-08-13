"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";

import { useCalculatorState } from "@/components/calculator/use-calculator-state";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Metric } from "@/components/ui/metric";
import { calculateCpc } from "@/domain/cpc/calculate";
import type { CpcError } from "@/domain/cpc/types";
import { formatFixedEuroAmount } from "@/lib/format/es-format";
import { parseEsNumber } from "@/lib/parsing/parse-es-number";

type FormField = "adSpend" | "clicks";
type FormErrors = Partial<Record<FormField, string>>;

function parseErrorMessage(field: FormField, empty: boolean) {
  if (empty) return field === "adSpend" ? "Introduce la inversión publicitaria." : "Introduce el número de clics.";
  return field === "adSpend" ? "Introduce un importe válido." : "Introduce un número entero válido.";
}

function calculationErrorMessage(error: CpcError): string {
  switch (error.code) {
    case "AD_SPEND_NEGATIVE": return "La inversión publicitaria no puede ser negativa.";
    case "CLICKS_NEGATIVE": return "Los clics no pueden ser negativos.";
    case "CLICKS_ZERO": return "Introduce un número de clics mayor que 0.";
    case "CLICKS_NOT_INTEGER": return "Los clics deben ser un número entero.";
    case "AD_SPEND_NOT_FINITE": return "Introduce un importe válido.";
    case "CLICKS_NOT_FINITE": return "Introduce un número entero válido.";
    case "RESULT_NOT_FINITE": return "No se puede calcular el CPC con estos datos.";
  }
}

export function CpcCalculator() {
  const [adSpend, setAdSpend] = useState("");
  const [clicks, setClicks] = useState("");
  const state = useCalculatorState<FormField, number>();
  const adSpendRef = useRef<HTMLInputElement>(null);
  const clicksRef = useRef<HTMLInputElement>(null);

  function focus(field: FormField) {
    requestAnimationFrame(() => (field === "adSpend" ? adSpendRef.current : clicksRef.current)?.focus());
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedAdSpend = parseEsNumber(adSpend);
    const parsedClicks = parseEsNumber(clicks);
    const parsingErrors: FormErrors = {};
    if (!parsedAdSpend.ok) parsingErrors.adSpend = parseErrorMessage("adSpend", parsedAdSpend.error === "EMPTY");
    if (!parsedClicks.ok) parsingErrors.clicks = parseErrorMessage("clicks", parsedClicks.error === "EMPTY");
    if (!parsedAdSpend.ok || !parsedClicks.ok) {
      state.showErrors(parsingErrors);
      focus(!parsedAdSpend.ok ? "adSpend" : "clicks");
      return;
    }
    const calculation = calculateCpc({ adSpend: parsedAdSpend.value, clicks: parsedClicks.value });
    if (!calculation.ok) {
      const domainErrors: FormErrors = {};
      let formError: string | undefined;
      for (const error of calculation.errors) {
        if (error.field === "form") formError = calculationErrorMessage(error);
        else domainErrors[error.field] = calculationErrorMessage(error);
      }
      state.showErrors(domainErrors, formError);
      if (domainErrors.adSpend || domainErrors.clicks) focus(domainErrors.adSpend ? "adSpend" : "clicks");
      return;
    }
    state.showResult(calculation.value.costPerClick);
  }

  return (
    <div className="calculator-shell">
      <form className="calculator-form" noValidate onSubmit={handleSubmit}>
        <div className="panel-heading"><p className="type-label">Datos de campaña</p><h2>Introduce tus datos</h2></div>
        <div className="field-stack">
          <Field autoComplete="off" error={state.errors.adSpend} helperText="Acepta formatos como 500,50 o 500.50." id="cpc-ad-spend" inputMode="decimal" label="Inversión publicitaria" name="adSpend" onChange={(event) => { setAdSpend(event.target.value); state.clearFieldError("adSpend"); state.resetResult(); }} ref={adSpendRef} spellCheck={false} type="text" unit={{ label: "euros", symbol: "€" }} value={adSpend} />
          <Field autoComplete="off" error={state.errors.clicks} helperText="Introduce un número entero mayor que 0." id="cpc-clicks" inputMode="numeric" label="Clics" name="clicks" onChange={(event) => { setClicks(event.target.value); state.clearFieldError("clicks"); state.resetResult(); }} ref={clicksRef} spellCheck={false} type="text" value={clicks} />
        </div>
        <Button type="submit">Calcular CPC</Button>
      </form>
      <section className="calculator-result" aria-labelledby="cpc-result-title">
        <p className="type-label" id="cpc-result-title">Resultado</p>
        {state.result === undefined ? (
          <div className="calculator-result__empty" role={state.formError ? "alert" : "status"}><p>{state.formError ?? "Introduce la inversión y los clics y pulsa «Calcular CPC»."}</p>{Object.keys(state.errors).length > 0 ? <p>Revisa los campos indicados para continuar.</p> : null}</div>
        ) : (
          <div className="calculator-result__value"><Metric description={`Cada clic te cuesta ${formatFixedEuroAmount(state.result)} de media.`} id="cpc-result" label="CPC" value={formatFixedEuroAmount(state.result)} /></div>
        )}
        <p className="result-note">CPC = inversión publicitaria ÷ clics. Mide coste por interacción, no coste por conversión.</p>
      </section>
    </div>
  );
}
