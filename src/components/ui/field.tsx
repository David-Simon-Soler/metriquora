import type { ComponentPropsWithoutRef } from "react";

type FieldUnit = {
  label: string;
  position?: "prefix" | "suffix";
  symbol: string;
};

type FieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "aria-describedby" | "aria-invalid" | "id"
> & {
  error?: string;
  helperText?: string;
  id: string;
  label: string;
  unit?: FieldUnit;
};

export function Field({
  error,
  helperText,
  id,
  label,
  unit,
  ...inputProps
}: FieldProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const unitId = unit ? `${id}-unit` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [unitId, helperId, errorId].filter(Boolean).join(" ");
  const unitPosition = unit?.position ?? "suffix";

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="field__control" data-invalid={error ? "true" : undefined}>
        {unit && unitPosition === "prefix" ? (
          <span className="field__affix" aria-hidden="true">
            {unit.symbol}
          </span>
        ) : null}
        <input
          {...inputProps}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? true : undefined}
          className="field__input"
          id={id}
        />
        {unit && unitPosition === "suffix" ? (
          <span className="field__affix" aria-hidden="true">
            {unit.symbol}
          </span>
        ) : null}
      </div>
      {unit ? (
        <span className="sr-only" id={unitId}>
          Unidad: {unit.label}.
        </span>
      ) : null}
      {helperText ? (
        <span className="field__helper" id={helperId}>
          {helperText}
        </span>
      ) : null}
      {error ? (
        <span className="field__error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
