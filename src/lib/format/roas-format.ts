const roasMultipleFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

export function formatRoasMultiple(ratio: number): string {
  return roasMultipleFormatter.format(ratio);
}
