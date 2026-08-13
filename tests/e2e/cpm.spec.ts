import { expect, test } from "@playwright/test";

test("calculates CPM and validates impressions", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/es/cpm-calculator");
  const spend = page.getByLabel("Inversión publicitaria", { exact: true });
  const impressions = page.getByLabel("Impresiones", { exact: true });
  await spend.fill("500"); await impressions.fill("100000"); await page.getByRole("button", { name: "Calcular CPM" }).click();
  await expect(page.locator("#cpm-result")).toContainText(/5,00\s€/);
  await expect(page.locator("#cpm-result-description")).toHaveText(/Cada 1.000 impresiones te cuestan 5,00\s€ de media\./);
  await impressions.fill("0"); await impressions.press("Enter");
  await expect(impressions).toHaveAttribute("aria-invalid", "true"); await expect(impressions).toBeFocused();
  expect(errors).toEqual([]);
});
