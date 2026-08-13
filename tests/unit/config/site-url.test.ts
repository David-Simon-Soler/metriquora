import { describe, expect, it } from "vitest";

import {
  normalizeSiteUrl,
  SiteUrlConfigurationError,
} from "@/config/site-url";

describe("normalizeSiteUrl", () => {
  it.each([undefined, "", "   "])(
    "keeps development usable without configuration: %s",
    (value) => {
      expect(normalizeSiteUrl(value, "development")).toBeNull();
    },
  );

  it("normalizes the origin and trailing slashes", () => {
    expect(normalizeSiteUrl(" HTTPS://MarketingCalc.es/// ", "production")).toBe(
      "https://marketingcalc.es",
    );
  });

  it("allows localhost over HTTP outside production", () => {
    expect(normalizeSiteUrl("http://localhost:3000/", "development")).toBe(
      "http://localhost:3000",
    );
  });

  it.each([
    ["not-a-url", "URL absoluta válida"],
    ["ftp://marketingcalc.es", "HTTP o HTTPS"],
    ["https://marketingcalc.es/es", "solo el origen"],
    ["https://marketingcalc.es?source=test", "query string"],
    ["https://user:secret@marketingcalc.es", "credenciales"],
  ])("rejects invalid configuration %s", (value, message) => {
    expect(() => normalizeSiteUrl(value, "production")).toThrowError(message);
  });

  it("requires HTTPS in production", () => {
    expect(() =>
      normalizeSiteUrl("http://marketingcalc.es", "production"),
    ).toThrowError("HTTPS en producción");
  });

  it.each([
    "https://localhost",
    "https://app.localhost",
    "https://127.0.0.1",
    "https://[::1]",
  ])("rejects local hosts in production: %s", (value) => {
    expect(() => normalizeSiteUrl(value, "production")).toThrowError(
      SiteUrlConfigurationError,
    );
  });
});
