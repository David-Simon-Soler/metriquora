const roasMultipleFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

const roasPercentageFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
  style: "percent",
});

const euroFormatter = new Intl.NumberFormat("es-ES", {
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
  style: "currency",
});

export function formatRoasMultiple(ratio: number): string {
  return roasMultipleFormatter.format(ratio);
}

export function formatRoasPercentage(ratio: number): string {
  return roasPercentageFormatter.format(ratio);
}

export function formatEuroAmount(amount: number): string {
  return euroFormatter.format(amount);
}
