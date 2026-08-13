"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";

import { useCalculatorState } from "@/components/calculator/use-calculator-state";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Metric } from "@/components/ui/metric";
import { calculateConversionRate } from "@/domain/conversion-rate/calculate";
import type { ConversionRateError } from "@/domain/conversion-rate/types";
import { formatFixedPercentage } from "@/lib/format/es-format";
import { parseEsNumber } from "@/lib/parsing/parse-es-number";

type FormField = "conversions" | "clicks";
type FormErrors = Partial<Record<FormField, string>>;

function message(error: ConversionRateError): string {
  switch (error.code) {
    case "CONVERSIONS_EXCEED_CLICKS": return "Las conversiones no pueden superar los clics.";
    case "CONVERSIONS_NEGATIVE": return "Las conversiones no pueden ser negativas.";
    case "CLICKS_NEGATIVE": return "Los clics no pueden ser negativos.";
    case "CLICKS_ZERO": return "Introduce un número de clics mayor que 0.";
    case "CONVERSIONS_NOT_INTEGER": return "Las conversiones deben ser un número entero.";
    case "CLICKS_NOT_INTEGER": return "Los clics deben ser un número entero.";
    case "CONVERSIONS_NOT_FINITE": case "CLICKS_NOT_FINITE": return "Introduce un número entero válido.";
    case "RESULT_NOT_FINITE": return "No se puede calcular la tasa de conversión con estos datos.";
  }
}

export function ConversionRateCalculator() {
  const [conversions, setConversions] = useState(""); const [clicks, setClicks] = useState("");
  const state = useCalculatorState<FormField, number>();
  const conversionsRef = useRef<HTMLInputElement>(null); const clicksRef = useRef<HTMLInputElement>(null);
  function focus(field: FormField) { requestAnimationFrame(() => (field === "conversions" ? conversionsRef.current : clicksRef.current)?.focus()); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const conversionValue = parseEsNumber(conversions); const clickValue = parseEsNumber(clicks); const errors: FormErrors = {};
    if (!conversionValue.ok) errors.conversions = conversionValue.error === "EMPTY" ? "Introduce el número de conversiones." : "Introduce un número entero válido.";
    if (!clickValue.ok) errors.clicks = clickValue.error === "EMPTY" ? "Introduce el número de clics." : "Introduce un número entero válido.";
    if (!conversionValue.ok || !clickValue.ok) { state.showErrors(errors); focus(!conversionValue.ok ? "conversions" : "clicks"); return; }
    const result = calculateConversionRate({ conversions: conversionValue.value, clicks: clickValue.value });
    if (!result.ok) { const fieldErrors: FormErrors = {}; let formError: string | undefined; for (const error of result.errors) { if (error.field === "form") formError = message(error); else fieldErrors[error.field] = message(error); } state.showErrors(fieldErrors, formError); if (fieldErrors.conversions || fieldErrors.clicks) focus(fieldErrors.conversions ? "conversions" : "clicks"); return; }
    state.showResult(result.value.rate);
  }
  return <div className="calculator-shell">
    <form className="calculator-form" noValidate onSubmit={submit}><div className="panel-heading"><p className="type-label">Datos de campaña</p><h2>Introduce tus datos</h2></div><div className="field-stack">
      <Field autoComplete="off" error={state.errors.conversions} helperText="Número entero de acciones objetivo conseguidas." id="conversion-rate-conversions" inputMode="numeric" label="Conversiones" name="conversions" onChange={(e) => { setConversions(e.target.value); state.clearFieldError("conversions"); state.resetResult(); }} ref={conversionsRef} spellCheck={false} type="text" value={conversions} />
      <Field autoComplete="off" error={state.errors.clicks} helperText="Debe ser igual o mayor que el número de conversiones." id="conversion-rate-clicks" inputMode="numeric" label="Clics" name="clicks" onChange={(e) => { setClicks(e.target.value); state.clearFieldError("clicks"); state.resetResult(); }} ref={clicksRef} spellCheck={false} type="text" value={clicks} />
    </div><Button type="submit">Calcular tasa de conversión</Button></form>
    <section className="calculator-result" aria-labelledby="conversion-rate-result-title"><p className="type-label" id="conversion-rate-result-title">Resultado</p>{state.result === undefined ? <div className="calculator-result__empty" role={state.formError ? "alert" : "status"}><p>{state.formError ?? "Introduce conversiones y clics y pulsa «Calcular tasa de conversión»."}</p>{Object.keys(state.errors).length ? <p>Revisa los campos indicados para continuar.</p> : null}</div> : <div className="calculator-result__value"><Metric description={`El ${formatFixedPercentage(state.result)} de los clics terminaron en una conversión.`} id="conversion-rate-result" label="Tasa de conversión" value={formatFixedPercentage(state.result)} /></div>}<p className="result-note">Tasa de conversión = conversiones ÷ clics. Esta herramienta usa clics como denominador.</p></section>
  </div>;
}
