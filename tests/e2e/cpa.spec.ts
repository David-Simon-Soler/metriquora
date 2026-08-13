import { expect, test } from "@playwright/test";

test("calculates CPA and announces the formatted result", async ({ page }) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/es/cpa-calculator");

  const adSpend = page.getByLabel("Inversión publicitaria", { exact: true });
  const conversions = page.getByLabel("Conversiones", { exact: true });

  await adSpend.fill("1000");
  await conversions.fill("20");
  await page.getByRole("button", { name: "Calcular CPA" }).click();

  await expect(page.locator("#cpa-result")).toContainText(/50,00\s€/);
  await expect(
    page.locator("#cpa-result-description"),
  ).toHaveText(/Cada conversión te cuesta 50,00\s€ de media\./);
  expect(browserErrors).toEqual([]);
});

test("validates conversions and supports Enter submission", async ({ page }) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/es/cpa-calculator");

  const adSpend = page.getByLabel("Inversión publicitaria", { exact: true });
  const conversions = page.getByLabel("Conversiones", { exact: true });

  await adSpend.fill("1000");
  await conversions.fill("0");
  await conversions.press("Enter");

  await expect(conversions).toHaveAttribute("aria-invalid", "true");
  await expect(
    page.getByText("Introduce un número de conversiones mayor que 0."),
  ).toBeVisible();
  await expect(conversions).toBeFocused();
  expect(browserErrors).toEqual([]);
});
