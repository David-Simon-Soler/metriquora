"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";

import { useCalculatorState } from "@/components/calculator/use-calculator-state";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Metric } from "@/components/ui/metric";
import { calculateCpm } from "@/domain/cpm/calculate";
import type { CpmError } from "@/domain/cpm/types";
import { formatFixedEuroAmount } from "@/lib/format/es-format";
import { parseEsNumber } from "@/lib/parsing/parse-es-number";

type FormField = "adSpend" | "impressions";
type FormErrors = Partial<Record<FormField, string>>;

function message(error: CpmError): string {
  switch (error.code) {
    case "AD_SPEND_NEGATIVE": return "La inversión publicitaria no puede ser negativa.";
    case "IMPRESSIONS_NEGATIVE": return "Las impresiones no pueden ser negativas.";
    case "IMPRESSIONS_ZERO": return "Introduce un número de impresiones mayor que 0.";
    case "IMPRESSIONS_NOT_INTEGER": return "Las impresiones deben ser un número entero.";
    case "AD_SPEND_NOT_FINITE": return "Introduce un importe válido.";
    case "IMPRESSIONS_NOT_FINITE": return "Introduce un número entero válido.";
    case "RESULT_NOT_FINITE": return "No se puede calcular el CPM con estos datos.";
  }
}

export function CpmCalculator() {
  const [adSpend, setAdSpend] = useState("");
  const [impressions, setImpressions] = useState("");
  const state = useCalculatorState<FormField, number>();
  const adSpendRef = useRef<HTMLInputElement>(null);
  const impressionsRef = useRef<HTMLInputElement>(null);
  function focus(field: FormField) { requestAnimationFrame(() => (field === "adSpend" ? adSpendRef.current : impressionsRef.current)?.focus()); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const spend = parseEsNumber(adSpend); const views = parseEsNumber(impressions); const errors: FormErrors = {};
    if (!spend.ok) errors.adSpend = spend.error === "EMPTY" ? "Introduce la inversión publicitaria." : "Introduce un importe válido.";
    if (!views.ok) errors.impressions = views.error === "EMPTY" ? "Introduce el número de impresiones." : "Introduce un número entero válido.";
    if (!spend.ok || !views.ok) { state.showErrors(errors); focus(!spend.ok ? "adSpend" : "impressions"); return; }
    const result = calculateCpm({ adSpend: spend.value, impressions: views.value });
    if (!result.ok) { const fieldErrors: FormErrors = {}; let formError: string | undefined; for (const error of result.errors) { if (error.field === "form") formError = message(error); else fieldErrors[error.field] = message(error); } state.showErrors(fieldErrors, formError); if (fieldErrors.adSpend || fieldErrors.impressions) focus(fieldErrors.adSpend ? "adSpend" : "impressions"); return; }
    state.showResult(result.value.costPerMille);
  }
  return <div className="calculator-shell">
    <form className="calculator-form" noValidate onSubmit={submit}>
      <div className="panel-heading"><p className="type-label">Datos de campaña</p><h2>Introduce tus datos</h2></div>
      <div className="field-stack">
        <Field autoComplete="off" error={state.errors.adSpend} helperText="Importe total invertido en publicidad." id="cpm-ad-spend" inputMode="decimal" label="Inversión publicitaria" name="adSpend" onChange={(e) => { setAdSpend(e.target.value); state.clearFieldError("adSpend"); state.resetResult(); }} ref={adSpendRef} spellCheck={false} type="text" unit={{ label: "euros", symbol: "€" }} value={adSpend} />
        <Field autoComplete="off" error={state.errors.impressions} helperText="Número entero de veces que se mostró el anuncio." id="cpm-impressions" inputMode="numeric" label="Impresiones" name="impressions" onChange={(e) => { setImpressions(e.target.value); state.clearFieldError("impressions"); state.resetResult(); }} ref={impressionsRef} spellCheck={false} type="text" value={impressions} />
      </div><Button type="submit">Calcular CPM</Button>
    </form>
    <section className="calculator-result" aria-labelledby="cpm-result-title"><p className="type-label" id="cpm-result-title">Resultado</p>
      {state.result === undefined ? <div className="calculator-result__empty" role={state.formError ? "alert" : "status"}><p>{state.formError ?? "Introduce la inversión y las impresiones y pulsa «Calcular CPM»."}</p>{Object.keys(state.errors).length ? <p>Revisa los campos indicados para continuar.</p> : null}</div> : <div className="calculator-result__value"><Metric description={`Cada 1.000 impresiones te cuestan ${formatFixedEuroAmount(state.result)} de media.`} id="cpm-result" label="CPM" value={formatFixedEuroAmount(state.result)} /></div>}
      <p className="result-note">CPM = (inversión publicitaria ÷ impresiones) × 1.000. Su unidad son mil impresiones.</p>
    </section>
  </div>;
}
