import { expect, test } from "@playwright/test";

test("calculates conversion rate and enforces its count invariant", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/es/conversion-rate-calculator");
  const conversions = page.getByLabel("Conversiones", { exact: true });
  const clicks = page.getByLabel("Clics", { exact: true });
  await conversions.fill("50"); await clicks.fill("1000"); await page.getByRole("button", { name: "Calcular tasa de conversión" }).click();
  await expect(page.locator("#conversion-rate-result")).toContainText(/5(?:,00)?\s%/);
  await expect(page.locator("#conversion-rate-result-description")).toContainText("de los clics terminaron en una conversión");
  await conversions.fill("101"); await clicks.fill("100"); await clicks.press("Enter");
  await expect(conversions).toHaveAttribute("aria-invalid", "true"); await expect(conversions).toBeFocused();
  expect(errors).toEqual([]);
});
