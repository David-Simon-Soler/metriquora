import { expect, test } from "@playwright/test";

test("redirects the root route permanently to the Spanish landing page", async ({
  page,
  request,
}) => {
  const response = await request.get("/", { maxRedirects: 0 });

  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe("/es");

  await page.goto("/");

  await expect(page).toHaveURL(/\/es$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Entiende los números detrás de tus campañas.",
    }),
  ).toBeVisible();
});

test("renders the semantic shell and links to all calculators", async ({
  page,
  request,
}) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/es");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  const brandLink = page.getByRole("link", { name: "Metriquora", exact: true });
  await expect(brandLink).toHaveAttribute("href", "/es");
  await expect(brandLink.locator("img")).toHaveAttribute(
    "src",
    "/brand/metriquora-logo-horizontal.svg",
  );
  await expect(brandLink.locator("img")).toHaveAttribute("alt", "");
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    "href",
    /\/favicon\.ico/,
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    /\/apple-icon\.png/,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://metriquora.com/brand/metriquora-og.png",
  );
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
    "content",
    "1200",
  );
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
    "content",
    "630",
  );
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    "content",
    "Metriquora — Entiende los números detrás de tus campañas",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    "https://metriquora.com/brand/metriquora-og.png",
  );
  const socialImage = await request.get("/brand/metriquora-og.png");
  expect(socialImage.ok()).toBe(true);
  expect(socialImage.headers()["content-type"]).toBe("image/png");
  await expect(page.locator("head")).not.toContainText("MarketingCalc", {
    useInnerText: false,
  });
  await expect(
    page.getByRole("link", { name: "Simular rentabilidad" }),
  ).toHaveAttribute("href", "/es/campaign-profitability-simulator");
  await expect(
    page.getByRole("link", { name: "Ver calculadoras" }),
  ).toHaveAttribute("href", "#calculators");
  await expect(
    page.getByRole("link", { name: "Aviso legal" }),
  ).toHaveAttribute("href", "/es/aviso-legal");
  await expect(page.getByRole("link", { name: "Privacidad" })).toHaveAttribute(
    "href",
    "/es/privacidad",
  );
  await expect(page.getByRole("link", { name: "Cookies" })).toHaveAttribute(
    "href",
    "/es/cookies",
  );
  await expect(
    page.getByRole("link", { name: "Calcular ROAS" }),
  ).toHaveAttribute("href", "/es/roas-calculator");
  await expect(
    page.getByRole("link", { name: "Calcular CPA" }),
  ).toHaveAttribute("href", "/es/cpa-calculator");
  for (const [name, href] of [
    ["Calcular CPC", "/es/cpc-calculator"],
    ["Calcular CPM", "/es/cpm-calculator"],
    ["Calcular CTR", "/es/ctr-calculator"],
    ["Calcular tasa de conversión", "/es/conversion-rate-calculator"],
  ]) {
    await expect(page.getByRole("link", { name })).toHaveAttribute("href", href);
  }
  expect(browserErrors).toEqual([]);
});

test("navigates between important tools with normal links", async ({ page }) => {
  await page.goto("/es");

  await page.getByRole("link", { name: "Simular rentabilidad" }).click();
  await expect(page).toHaveURL(/\/es\/campaign-profitability-simulator$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Simulador de rentabilidad de campañas",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "ROAS", exact: true }).click();
  await expect(page).toHaveURL(/\/es\/roas-calculator$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Calculadora ROAS" }),
  ).toBeVisible();
});

test("serves an explicit crawl policy", async ({ request }) => {
  const response = await request.get("/robots.txt");

  expect(response.ok()).toBe(true);
  const robots = await response.text();

  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap: https://metriquora.com/sitemap.xml");
});

test("publishes every canonical tool in the sitemap", async ({ request }) => {
  const response = await request.get("/sitemap.xml");

  expect(response.ok()).toBe(true);
  const sitemap = await response.text();

  for (const path of [
    "/es",
    "/es/roas-calculator",
    "/es/cpa-calculator",
    "/es/cpc-calculator",
    "/es/cpm-calculator",
    "/es/ctr-calculator",
    "/es/conversion-rate-calculator",
    "/es/campaign-profitability-simulator",
  ]) {
    expect(sitemap).toContain(`<loc>https://metriquora.com${path}</loc>`);
  }

  expect(sitemap).not.toContain("/es/aviso-legal");
  expect(sitemap).not.toContain("/es/privacidad");
  expect(sitemap).not.toContain("/es/cookies");
});

test("serves accessible legal pages without indexing them", async ({ page }) => {
  const browserErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));
  await page.setViewportSize({ width: 320, height: 800 });

  for (const [path, heading] of [
    ["/es/aviso-legal", "Aviso legal"],
    ["/es/privacidad", "Política de privacidad"],
    ["/es/cookies", "Política de cookies"],
  ] as const) {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, follow",
    );
    await expect(
      page.getByRole("navigation", { name: "Información legal" }),
    ).toBeVisible();
    await expect(page.locator(".legal-placeholder")).toHaveCount(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }

  await page.goto("/es/aviso-legal");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Metriquora" })).toBeFocused();
  await expect(page.locator('main a[href^="mailto:"]')).toHaveCount(1);
  await expect(page.locator('main a[href^="tel:"]')).toHaveCount(1);

  expect(browserErrors).toEqual([]);
});

test("returns the production security baseline without application cookies", async ({
  request,
}) => {
  const response = await request.get("/es");
  const headers = response.headers();

  expect(response.ok()).toBe(true);
  expect(headers["content-security-policy"]).toBe(
    "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
  );
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toBe(
    "camera=(), geolocation=(), microphone=()",
  );
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(headers["set-cookie"]).toBeUndefined();
});

test("returns a real noindex 404 with a route back home", async ({
  page,
}) => {
  const response = await page.goto("/es/ruta-que-no-existe");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Esta página no existe." }),
  ).toBeVisible();
  const robotsMetadata = page.locator('meta[name="robots"]');
  await expect(robotsMetadata).toHaveCount(1);
  await expect(robotsMetadata).toHaveAttribute("content", "noindex");
  await expect(page.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute(
    "href",
    "/es",
  );
});
