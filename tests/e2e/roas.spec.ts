import { expect, test } from "@playwright/test";

test("calculates ROAS and announces the formatted result", async ({ page }) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/es/roas-calculator");

  const adSpend = page.getByLabel("Inversión publicitaria", { exact: true });
  const revenue = page.getByLabel("Ingresos atribuibles a publicidad", {
    exact: true,
  });

  await adSpend.fill("1.000");
  await revenue.fill("4.000,00");
  await page.getByRole("button", { name: "Calcular ROAS" }).click();

  await expect(page.locator("#roas-result")).toContainText("4,00x");
  await expect(
    page.getByText(/Por cada 1.*€ invertido.*4.*€ en ingresos/),
  ).toBeVisible();
  await expect(page.getByText("400 %", { exact: true })).toBeVisible();
  expect(browserErrors).toEqual([]);
});

test("validates the denominator and supports Enter submission", async ({ page }) => {
  await page.goto("/es/roas-calculator");

  const adSpend = page.getByLabel("Inversión publicitaria", { exact: true });
  const revenue = page.getByLabel("Ingresos atribuibles a publicidad", {
    exact: true,
  });

  await adSpend.fill("0");
  await revenue.fill("4000");
  await revenue.press("Enter");

  await expect(adSpend).toHaveAttribute("aria-invalid", "true");
  await expect(
    page.getByText("Introduce una inversión publicitaria mayor que 0."),
  ).toBeVisible();
  await expect(adSpend).toBeFocused();
});
