import { expect, test, type Page } from "@playwright/test";

function captureBrowserErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function fillCanonicalScenario(page: Page) {
  await page.getByLabel("Inversión publicitaria", { exact: true }).fill("1000");
  await page.getByLabel("CPC", { exact: true }).fill("0,50");
  await page.getByLabel("Tasa de conversión", { exact: true }).fill("5");
  await page.getByLabel("Ticket medio", { exact: true }).fill("50");
  await page.getByLabel("Margen bruto", { exact: true }).fill("40");
  await page.getByLabel("Costes adicionales", { exact: true }).fill("200");
}

test("simulates the canonical and an unprofitable campaign", async ({ page }) => {
  const browserErrors = captureBrowserErrors(page);
  await page.goto("/es/campaign-profitability-simulator");
  await fillCanonicalScenario(page);
  await page.getByRole("button", { name: "Simular campaña" }).click();

  await expect(page.locator("#simulator-profit")).toContainText(/800,00\s€/);
  await expect(page.locator("#simulator-profit")).toHaveAttribute("data-tone", "success");
  await expect(page.locator("#simulator-roas")).toContainText("5,00x");
  await expect(page.locator("#simulator-cpa")).toContainText(/10,00\s€/);
  await expect(page.locator("#simulator-roi")).toContainText(/66,67\s%/);
  await expect(page.locator("#simulator-break-even-roas")).toContainText("3,00x");
  await expect(page.locator("#simulator-clicks")).toContainText("2.000");
  await expect(page.locator("#simulator-conversions")).toContainText("100");

  await page.getByLabel("Ticket medio", { exact: true }).fill("20");
  await page.getByRole("button", { name: "Simular campaña" }).click();
  await expect(page.locator("#simulator-profit")).toContainText(/-400,00\s€/);
  await expect(page.locator("#simulator-profit")).toHaveAttribute("data-tone", "danger");

  await page.getByLabel("Ticket medio", { exact: true }).fill("30");
  await page.getByRole("button", { name: "Simular campaña" }).click();
  await expect(page.locator("#simulator-profit")).toContainText(/0,00\s€/);
  await expect(page.locator("#simulator-profit")).toHaveAttribute("data-tone", "neutral");
  expect(browserErrors).toEqual([]);
});

test("explains metrics that are not applicable", async ({ page }) => {
  const browserErrors = captureBrowserErrors(page);
  await page.goto("/es/campaign-profitability-simulator");
  await fillCanonicalScenario(page);
  await page.getByLabel("Inversión publicitaria", { exact: true }).fill("0");
  await page.getByRole("button", { name: "Simular campaña" }).click();

  await expect(page.locator("#simulator-roas")).toContainText("No aplicable");
  await expect(page.locator("#simulator-roas-description")).toHaveText(
    "ROAS requiere una inversión publicitaria mayor que 0.",
  );
  await expect(page.locator("#simulator-cpa")).toContainText("No aplicable");
  await expect(page.locator("#simulator-break-even-roas")).toContainText(
    "No aplicable",
  );
  expect(browserErrors).toEqual([]);
});

test("validates CPC and percentages, focuses the first error and submits with Enter", async ({
  page,
}) => {
  const browserErrors = captureBrowserErrors(page);
  await page.goto("/es/campaign-profitability-simulator");
  await fillCanonicalScenario(page);

  const cpc = page.getByLabel("CPC", { exact: true });
  const conversionRate = page.getByLabel("Tasa de conversión", { exact: true });
  await cpc.fill("0");
  await conversionRate.fill("101");
  await page.getByLabel("Costes adicionales", { exact: true }).press("Enter");

  await expect(cpc).toHaveAttribute("aria-invalid", "true");
  await expect(conversionRate).toHaveAttribute("aria-invalid", "true");
  await expect(cpc).toBeFocused();
  await expect(page.getByText("Introduce un CPC mayor que 0.")).toBeVisible();
  await expect(
    page.getByText("La tasa de conversión debe estar entre 0 % y 100 %."),
  ).toBeVisible();
  expect(browserErrors).toEqual([]);
});
