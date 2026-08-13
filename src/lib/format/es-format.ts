const numberFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
});

const percentageFormatter = new Intl.NumberFormat("es-ES", {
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

export function formatEsNumber(value: number): string {
  return numberFormatter.format(value);
}

export function formatPercentage(value: number): string {
  return percentageFormatter.format(value);
}

export function formatEuroAmount(value: number): string {
  return euroFormatter.format(value);
}
