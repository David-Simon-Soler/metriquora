import { describe, expect, it } from "vitest";

import {
  CANONICAL_SITE_URL,
  getAbsoluteUrl,
  getCanonicalSiteUrl,
  normalizeSiteUrl,
  SiteUrlConfigurationError,
} from "@/config/site-url";

describe("canonical site URLs", () => {
  it("uses metriquora.com when SITE_URL is not configured", () => {
    expect(getCanonicalSiteUrl()).toBe(CANONICAL_SITE_URL);
    expect(getAbsoluteUrl("/es/roas-calculator")).toBe(
      "https://metriquora.com/es/roas-calculator",
    );
  });
});

describe("normalizeSiteUrl", () => {
  it.each([undefined, "", "   "])(
    "keeps development usable without configuration: %s",
    (value) => {
      expect(normalizeSiteUrl(value, "development")).toBeNull();
    },
  );

  it("normalizes the origin and trailing slashes", () => {
    expect(normalizeSiteUrl(" HTTPS://EXAMPLE.TEST/// ", "production")).toBe(
      "https://example.test",
    );
  });

  it("allows localhost over HTTP outside production", () => {
    expect(normalizeSiteUrl("http://localhost:3000/", "development")).toBe(
      "http://localhost:3000",
    );
  });

  it.each([
    ["not-a-url", "URL absoluta válida"],
    ["ftp://example.test", "HTTP o HTTPS"],
    ["https://example.test/es", "solo el origen"],
    ["https://example.test?source=test", "query string"],
    ["https://user:secret@example.test", "credenciales"],
  ])("rejects invalid configuration %s", (value, message) => {
    expect(() => normalizeSiteUrl(value, "production")).toThrowError(message);
  });

  it("requires HTTPS in production", () => {
    expect(() =>
      normalizeSiteUrl("http://example.test", "production"),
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
