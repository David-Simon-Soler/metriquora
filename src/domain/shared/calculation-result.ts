export type CalculationResult<TValue, TError> =
  | { ok: true; value: TValue }
  | { errors: TError[]; ok: false };
