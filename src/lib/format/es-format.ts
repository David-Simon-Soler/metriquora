const numberFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
});

const percentageFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
  style: "percent",
});

const fixedPercentageFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
  style: "percent",
});

const euroFormatter = new Intl.NumberFormat("es-ES", {
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
  style: "currency",
});

const fixedEuroFormatter = new Intl.NumberFormat("es-ES", {
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
  style: "currency",
});

const expectedCountFormatter = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 2,
  useGrouping: "always",
});

function normalizeZero(value: number): number {
  return Object.is(value, -0) ? 0 : value;
}

export function formatEsNumber(value: number): string {
  return numberFormatter.format(normalizeZero(value));
}

export function formatPercentage(value: number): string {
  return percentageFormatter.format(normalizeZero(value));
}

export function formatFixedPercentage(value: number): string {
  return fixedPercentageFormatter.format(normalizeZero(value));
}

export function formatEuroAmount(value: number): string {
  return euroFormatter.format(normalizeZero(value));
}

export function formatFixedEuroAmount(value: number): string {
  return fixedEuroFormatter.format(normalizeZero(value));
}

export function formatExpectedCount(value: number): string {
  return expectedCountFormatter.format(normalizeZero(value));
}
