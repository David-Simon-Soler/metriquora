const cpaFormatter = new Intl.NumberFormat("es-ES", {
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
  style: "currency",
});

export function formatCpaAmount(value: number): string {
  return cpaFormatter.format(value);
}
