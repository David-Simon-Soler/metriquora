"use client";

import { useState } from "react";

export function useCalculatorState<TField extends string, TValue>() {
  const [errors, setErrors] = useState<Partial<Record<TField, string>>>({});
  const [formError, setFormError] = useState<string>();
  const [result, setResult] = useState<TValue>();

  function clearFieldError(field: TField) {
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function resetResult() {
    setResult(undefined);
    setFormError(undefined);
  }

  function showErrors(
    nextErrors: Partial<Record<TField, string>>,
    nextFormError?: string,
  ) {
    setErrors(nextErrors);
    setFormError(nextFormError);
    setResult(undefined);
  }

  function showResult(value: TValue) {
    setErrors({});
    setFormError(undefined);
    setResult(value);
  }

  return {
    clearFieldError,
    errors,
    formError,
    resetResult,
    result,
    showErrors,
    showResult,
  };
}
