import { expect, test } from "@playwright/test";

test("redirects the root route to the Spanish landing page", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL(/\/es$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Métricas claras para decisiones mejores.",
    }),
  ).toBeVisible();
});

test("renders the semantic shell and links to both calculators", async ({ page }) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/es");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Calcular ROAS" }),
  ).toHaveAttribute("href", "/es/roas-calculator");
  await expect(
    page.getByRole("link", { name: "Calcular CPA" }),
  ).toHaveAttribute("href", "/es/cpa-calculator");
  expect(browserErrors).toEqual([]);
});
