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

test("renders the provisional semantic shell", async ({ page }) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/es");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByLabel("Inversión publicitaria")).toHaveAttribute(
    "aria-describedby",
    /preview-ad-spend-unit.*preview-ad-spend-helper/,
  );
  await expect(page.getByLabel("Importe de ejemplo")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  expect(browserErrors).toEqual([]);
});
