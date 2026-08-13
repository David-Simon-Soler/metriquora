import { getAbsoluteUrl } from "@/config/site-url";

export const SOCIAL_IMAGE_ALT =
  "Metriquora — Entiende los números detrás de tus campañas";
export const SOCIAL_IMAGE_PATH = "/brand/metriquora-og.png";

export const socialImages = [
  {
    alt: SOCIAL_IMAGE_ALT,
    height: 630,
    url: getAbsoluteUrl(SOCIAL_IMAGE_PATH),
    width: 1200,
  },
];
