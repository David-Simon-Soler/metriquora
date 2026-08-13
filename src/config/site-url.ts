type RuntimeEnvironment = "development" | "production" | "test";

export const CANONICAL_SITE_URL = "https://metriquora.com";

const LOCAL_HOSTNAMES = new Set([
  "127.0.0.1",
  "0.0.0.0",
  "::1",
  "[::1]",
  "localhost",
]);

export class SiteUrlConfigurationError extends Error {
  constructor(message: string) {
    super(`SITE_URL ${message}`);
    this.name = "SiteUrlConfigurationError";
  }
}

export function normalizeSiteUrl(
  value: string | undefined,
  environment: RuntimeEnvironment = process.env.NODE_ENV,
): string | null {
  const candidate = value?.trim();

  if (!candidate) return null;

  let url: URL;

  try {
    url = new URL(candidate);
  } catch {
    throw new SiteUrlConfigurationError("debe ser una URL absoluta válida.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new SiteUrlConfigurationError("debe utilizar HTTP o HTTPS.");
  }

  if (url.username || url.password || url.search || url.hash) {
    throw new SiteUrlConfigurationError(
      "no puede incluir credenciales, query string ni fragmento.",
    );
  }

  if (!/^\/+$/u.test(url.pathname)) {
    throw new SiteUrlConfigurationError("debe contener solo el origen, sin ruta.");
  }

  if (environment === "production") {
    if (url.protocol !== "https:") {
      throw new SiteUrlConfigurationError("debe utilizar HTTPS en producción.");
    }

    const hostname = url.hostname.toLowerCase();
    if (LOCAL_HOSTNAMES.has(hostname) || hostname.endsWith(".localhost")) {
      throw new SiteUrlConfigurationError(
        "no puede apuntar a localhost en producción.",
      );
    }
  }

  return url.origin;
}

export function getSiteUrl(): string | null {
  return normalizeSiteUrl(process.env.SITE_URL);
}

export function getCanonicalSiteUrl(): string {
  return getSiteUrl() ?? CANONICAL_SITE_URL;
}

export function getAbsoluteUrl(pathname: string): string {
  return new URL(pathname, `${getCanonicalSiteUrl()}/`).toString();
}
