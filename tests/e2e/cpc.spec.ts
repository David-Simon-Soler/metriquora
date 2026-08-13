import { expect, test } from "@playwright/test";

test("calculates CPC and validates clicks", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/es/cpc-calculator");
  const spend = page.getByLabel("Inversión publicitaria", { exact: true });
  const clicks = page.getByLabel("Clics", { exact: true });
  await spend.fill("500"); await clicks.fill("1000"); await page.getByRole("button", { name: "Calcular CPC" }).click();
  await expect(page.locator("#cpc-result")).toContainText(/0,50\s€/);
  await expect(page.locator("#cpc-result-description")).toHaveText(/Cada clic te cuesta 0,50\s€ de media\./);
  await clicks.fill("0"); await clicks.press("Enter");
  await expect(clicks).toHaveAttribute("aria-invalid", "true"); await expect(clicks).toBeFocused();
  expect(errors).toEqual([]);
});
