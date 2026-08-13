import { expect, test } from "@playwright/test";

test("redirects the root route to the Spanish landing page", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL(/\/es$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Decisiones más claras, números más útiles.",
    }),
  ).toBeVisible();
});

test("renders the provisional semantic shell", async ({ page }) => {
  await page.goto("/es");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});
