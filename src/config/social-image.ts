import { getSiteUrl } from "@/config/site-url";

export const SOCIAL_IMAGE_ALT =
  "Metriquora — Entiende los números detrás de tus campañas";
export const SOCIAL_IMAGE_PATH = "/brand/metriquora-og.png";

const siteUrl = getSiteUrl();

export const socialImages = siteUrl
  ? [
      {
        alt: SOCIAL_IMAGE_ALT,
        height: 630,
        url: new URL(SOCIAL_IMAGE_PATH, siteUrl),
        width: 1200,
      },
    ]
  : undefined;
