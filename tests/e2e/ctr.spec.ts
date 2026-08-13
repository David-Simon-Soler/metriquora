import { expect, test } from "@playwright/test";

test("calculates CTR and enforces its count invariant", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/es/ctr-calculator");
  const clicks = page.getByLabel("Clics", { exact: true });
  const impressions = page.getByLabel("Impresiones", { exact: true });
  await clicks.fill("2500"); await impressions.fill("100000"); await page.getByRole("button", { name: "Calcular CTR" }).click();
  await expect(page.locator("#ctr-result")).toContainText(/2,5(?:0)?\s%/);
  await expect(page.locator("#ctr-result-description")).toContainText("de las impresiones generaron un clic");
  await clicks.fill("101"); await impressions.fill("100"); await impressions.press("Enter");
  await expect(clicks).toHaveAttribute("aria-invalid", "true"); await expect(clicks).toBeFocused();
  expect(errors).toEqual([]);
});
